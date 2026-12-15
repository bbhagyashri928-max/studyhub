import {
  CourseId,
  CourseMediaItem,
  CourseMediaStorageProvider,
  CourseMediaType,
  LeaderboardEntry,
  QuizAttempt,
  ScheduledTest,
  ScheduledTestQuestion,
  StudentProgress,
  TestAdminSubmissionRow,
  TestSubmissionResult,
  UserProfile,
} from '@/types';
import { isSupabaseConfigured, supabase } from './supabaseClient';

const SESSION_TOKEN_KEY = 'codeviva_cloud_session_token';
const MEDIA_CACHE_TTL_MS = 3 * 60 * 1000;
const mediaCache = new Map<string, { expiresAt: number; items: CourseMediaItem[] }>();
const mediaInFlight = new Map<string, Promise<CourseMediaItem[]>>();
let liveTestsInFlight: Promise<{
  serverTime: string;
  liveTests: ScheduledTest[];
  completedHistory: TestSubmissionResult[];
}> | null = null;

function clearClientCaches(): void {
  mediaCache.clear();
  mediaInFlight.clear();
  liveTestsInFlight = null;
}

function getStoredToken(): string | null {
  try {
    return localStorage.getItem(SESSION_TOKEN_KEY);
  } catch {
    return null;
  }
}

function setStoredToken(token: string | null): void {
  try {
    if (token) {
      localStorage.setItem(SESSION_TOKEN_KEY, token);
    } else {
      localStorage.removeItem(SESSION_TOKEN_KEY);
    }
  } catch {
    // ignore storage restriction errors
  }
}

async function callRpc<T extends { ok?: boolean; message?: string }>(
  fnName: string,
  params: Record<string, unknown>
): Promise<T | null> {
  if (!supabase) return null;
  const { data, error } = await supabase.rpc(fnName, params);
  if (error) {
    return { ok: false, message: error.message } as T;
  }
  return (data ?? null) as T | null;
}

export interface ApiResult<T = unknown> {
  ok: boolean;
  message?: string;
  data?: T;
}

export interface AdminOverviewStats {
  totalStudents: number;
  activeStudents: number;
  inactiveStudents: number;
  recentStudents: UserProfile[];
}

export interface ResetCredentialResponse {
  ok: boolean;
  message?: string;
  resetCode?: string;
  expiresAt?: string;
}

export interface StudentProgressPayload {
  progress: StudentProgress[];
  quizAttempts: QuizAttempt[];
}

export const backendApi = {
  isCloudMode(): boolean {
    return isSupabaseConfigured && supabase !== null;
  },

  async getSessionUser(): Promise<UserProfile | null> {
    if (this.isCloudMode()) {
      const token = getStoredToken();
      if (!token) return null;
      const res = await callRpc<{ ok: boolean; user?: UserProfile | null }>('rpc_get_session_user', {
        p_token: token,
      });
      if (!res?.ok || !res.user) {
        setStoredToken(null);
        return null;
      }
      return res.user;
    }

    const res = await fetch('/api/auth/me', {
      method: 'GET',
      credentials: 'include',
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) return null;
    const data = await res.json();
    return (data.user as UserProfile) || null;
  },

  async login(
    email: string,
    credential: string
  ): Promise<{ ok: boolean; user?: UserProfile; message?: string }> {
    const cleanEmail = email.trim();
    const cleanCred = credential.trim();

    if (this.isCloudMode()) {
      const res = await callRpc<{
        ok: boolean;
        token?: string;
        user?: UserProfile;
        message?: string;
      }>('rpc_login', {
        p_email: cleanEmail,
        p_credential: cleanCred,
      });

      if (!res?.ok || !res.user || !res.token) {
        return {
          ok: false,
          message: res?.message || 'Invalid email or roll number. Please check your credentials.',
        };
      }

      setStoredToken(res.token);
      return { ok: true, user: res.user };
    }

    const res = await fetch('/api/auth/login', {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: cleanEmail, credential: cleanCred }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.user) {
      return {
        ok: false,
        message: data.message || 'Invalid email or roll number. Please check your credentials.',
      };
    }
    return { ok: true, user: data.user as UserProfile };
  },

  async logout(): Promise<void> {
    clearClientCaches();
    if (this.isCloudMode()) {
      const token = getStoredToken();
      setStoredToken(null);
      if (token) {
        await callRpc('rpc_logout', { p_token: token }).catch(() => null);
      }
      return;
    }

    await fetch('/api/auth/logout', {
      method: 'POST',
      credentials: 'include',
    });
  },

  async setPrivatePassword(
    currentCredential: string,
    newPassword: string
  ): Promise<{ ok: boolean; user?: UserProfile; message?: string }> {
    if (this.isCloudMode()) {
      const token = getStoredToken();
      if (!token) {
        return { ok: false, message: 'Authentication required. Please log in.' };
      }
      const res = await callRpc<{ ok: boolean; user?: UserProfile; message?: string }>(
        'rpc_set_private_password',
        {
          p_token: token,
          p_current_credential: currentCredential,
          p_new_password: newPassword,
        }
      );
      if (!res?.ok) {
        return { ok: false, message: res?.message || 'Failed to update private password.' };
      }
      return { ok: true, user: res.user, message: res.message };
    }

    const res = await fetch('/api/auth/set-password', {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ currentCredential, newPassword }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return { ok: false, message: data.message || 'Failed to update private password.' };
    }
    return { ok: true, user: data.user as UserProfile | undefined, message: data.message };
  },

  async resetPasswordWithCode(
    email: string,
    resetCode: string,
    newPassword: string
  ): Promise<{ ok: boolean; message?: string }> {
    if (this.isCloudMode()) {
      const res = await callRpc<{ ok: boolean; message?: string }>('rpc_reset_password_with_code', {
        p_email: email,
        p_reset_code: resetCode,
        p_new_password: newPassword,
      });
      if (!res?.ok) {
        return { ok: false, message: res?.message || 'Failed to reset password.' };
      }
      return { ok: true, message: res.message };
    }

    const res = await fetch('/api/auth/reset-password', {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, resetCode, newPassword }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return { ok: false, message: data.message || 'Failed to reset password.' };
    }
    return { ok: true, message: data.message };
  },

  async updateProfile(
    currentUser: UserProfile,
    updates: Partial<Pick<UserProfile, 'fullName' | 'bio' | 'avatarUrl'>>
  ): Promise<{ ok: boolean; user?: UserProfile }> {
    if (this.isCloudMode()) {
      const token = getStoredToken();
      if (!token) return { ok: false };
      const res = await callRpc<{ ok: boolean; user?: UserProfile }>('rpc_update_profile', {
        p_token: token,
        p_full_name: updates.fullName ?? currentUser.fullName,
        p_bio: updates.bio ?? currentUser.bio ?? '',
        p_avatar_url: updates.avatarUrl ?? currentUser.avatarUrl ?? '',
      });
      if (!res?.ok || !res.user) return { ok: false };
      return { ok: true, user: res.user };
    }

    const res = await fetch('/api/auth/profile', {
      method: 'PATCH',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
    });
    if (!res.ok) return { ok: false };
    const data = await res.json();
    if (!data.user) return { ok: false };
    return { ok: true, user: data.user as UserProfile };
  },

  async adminGetOverview(): Promise<AdminOverviewStats | null> {
    if (this.isCloudMode()) {
      const token = getStoredToken();
      if (!token) return null;
      const res = await callRpc<AdminOverviewStats & { ok: boolean }>('rpc_admin_overview', {
        p_token: token,
      });
      if (!res?.ok) return null;
      return {
        totalStudents: res.totalStudents ?? 0,
        activeStudents: res.activeStudents ?? 0,
        inactiveStudents: res.inactiveStudents ?? 0,
        recentStudents: Array.isArray(res.recentStudents) ? res.recentStudents : [],
      };
    }

    const res = await fetch('/api/admin/overview', { credentials: 'include' });
    if (!res.ok) return null;
    return (await res.json()) as AdminOverviewStats;
  },

  async adminListStudents(
    query: string,
    statusFilter: 'all' | 'ACTIVE' | 'INACTIVE',
    divisionFilter = 'all'
  ): Promise<UserProfile[]> {
    if (this.isCloudMode()) {
      const token = getStoredToken();
      if (!token) return [];
      let res = await callRpc<{ ok: boolean; students?: UserProfile[]; message?: string }>(
        'rpc_admin_list_students',
        {
          p_token: token,
          p_query: query.trim(),
          p_status: statusFilter,
          p_division: divisionFilter,
        }
      );
      if (!res?.ok && String(res?.message || '').includes('Could not find the function')) {
        res = await callRpc<{ ok: boolean; students?: UserProfile[]; message?: string }>(
          'rpc_admin_list_students',
          {
            p_token: token,
            p_query: query.trim(),
            p_status: statusFilter,
          }
        );
      }
      const list = res?.ok && Array.isArray(res.students) ? res.students : [];
      if (divisionFilter !== 'all') {
        return list.filter(
          (s) => (s.division || '').trim().toLowerCase() === divisionFilter.trim().toLowerCase()
        );
      }
      return list;
    }

    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    if (statusFilter !== 'all') params.set('status', statusFilter);
    if (divisionFilter !== 'all') params.set('division', divisionFilter);

    const res = await fetch(`/api/admin/students?${params.toString()}`, {
      credentials: 'include',
    });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data.students) ? (data.students as UserProfile[]) : [];
  },

  async adminCreateStudent(payload: {
    fullName: string;
    email: string;
    rollNumber: string;
    division?: string;
    status: 'ACTIVE' | 'INACTIVE';
  }): Promise<{ ok: boolean; student?: UserProfile; message?: string; warning?: string }> {
    if (this.isCloudMode()) {
      const token = getStoredToken();
      if (!token) return { ok: false, message: 'Administrator session expired.' };
      let res = await callRpc<{ ok: boolean; student?: UserProfile; message?: string }>(
        'rpc_admin_create_student',
        {
          p_token: token,
          p_full_name: payload.fullName,
          p_email: payload.email,
          p_roll_number: payload.rollNumber,
          p_status: payload.status,
          p_division: payload.division ?? '',
        }
      );
      let usedLegacyFallback = false;
      if (!res?.ok && String(res?.message || '').includes('Could not find the function')) {
        res = await callRpc<{ ok: boolean; student?: UserProfile; message?: string }>(
          'rpc_admin_create_student',
          {
            p_token: token,
            p_full_name: payload.fullName,
            p_email: payload.email,
            p_roll_number: payload.rollNumber,
            p_status: payload.status,
          }
        );
        usedLegacyFallback = Boolean(res?.ok);
      }
      if (!res?.ok) {
        return { ok: false, message: res?.message || 'Unable to create student account.' };
      }
      return {
        ok: true,
        student: res.student,
        message: res.message,
        warning: usedLegacyFallback
          ? 'Account created, but Student Division was NOT saved. Run supabase/patch_division_and_tests.sql in Supabase SQL Editor first.'
          : undefined,
      };
    }

    const res = await fetch('/api/admin/students', {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return { ok: false, message: data.message || 'Unable to create student account.' };
    }
    return {
      ok: true,
      student: data.student as UserProfile | undefined,
      message: data.message,
    };
  },

  async adminUpdateStudent(
    studentId: string,
    payload: {
      fullName?: string;
      email?: string;
      rollNumber?: string;
      division?: string;
      status?: 'ACTIVE' | 'INACTIVE';
    }
  ): Promise<{ ok: boolean; student?: UserProfile; message?: string; warning?: string }> {
    if (this.isCloudMode()) {
      const token = getStoredToken();
      if (!token) return { ok: false, message: 'Administrator session expired.' };
      let res = await callRpc<{ ok: boolean; student?: UserProfile; message?: string }>(
        'rpc_admin_update_student',
        {
          p_token: token,
          p_student_id: studentId,
          p_full_name: payload.fullName ?? null,
          p_email: payload.email ?? null,
          p_roll_number: payload.rollNumber ?? null,
          p_status: payload.status ?? null,
          p_division: payload.division ?? null,
        }
      );
      let usedLegacyFallback = false;
      if (!res?.ok && String(res?.message || '').includes('Could not find the function')) {
        res = await callRpc<{ ok: boolean; student?: UserProfile; message?: string }>(
          'rpc_admin_update_student',
          {
            p_token: token,
            p_student_id: studentId,
            p_full_name: payload.fullName ?? null,
            p_email: payload.email ?? null,
            p_roll_number: payload.rollNumber ?? null,
            p_status: payload.status ?? null,
          }
        );
        usedLegacyFallback = Boolean(res?.ok) && payload.division !== undefined;
      }
      if (!res?.ok) {
        return { ok: false, message: res?.message || 'Failed to update student account.' };
      }
      return {
        ok: true,
        student: res.student,
        message: res.message,
        warning: usedLegacyFallback
          ? 'Account updated, but Student Division was NOT saved. Run supabase/patch_division_and_tests.sql in Supabase SQL Editor first.'
          : undefined,
      };
    }

    const res = await fetch(`/api/admin/students/${encodeURIComponent(studentId)}`, {
      method: 'PATCH',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return { ok: false, message: data.message || 'Failed to update student account.' };
    }
    return { ok: true, student: data.student as UserProfile | undefined, message: data.message };
  },

  async adminDeleteStudent(studentId: string): Promise<{ ok: boolean; message?: string }> {
    if (this.isCloudMode()) {
      const token = getStoredToken();
      if (!token) return { ok: false, message: 'Administrator session expired.' };
      const res = await callRpc<{ ok: boolean; message?: string }>('rpc_admin_delete_student', {
        p_token: token,
        p_student_id: studentId,
      });
      if (!res?.ok) {
        return { ok: false, message: res?.message || 'Failed to delete student account.' };
      }
      return { ok: true, message: res.message };
    }

    const res = await fetch(`/api/admin/students/${encodeURIComponent(studentId)}`, {
      method: 'DELETE',
      credentials: 'include',
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return { ok: false, message: data.message || 'Failed to delete student account.' };
    }
    return { ok: true, message: data.message };
  },

  async adminResetStudentPassword(
    studentId: string,
    mode: 'reset-code' | 'roll-number'
  ): Promise<ResetCredentialResponse> {
    if (this.isCloudMode()) {
      const token = getStoredToken();
      if (!token) return { ok: false, message: 'Administrator session expired.' };
      const res = await callRpc<ResetCredentialResponse>('rpc_admin_reset_student_password', {
        p_token: token,
        p_student_id: studentId,
        p_mode: mode,
      });
      if (!res?.ok) {
        return { ok: false, message: res?.message || 'Failed to reset credentials.' };
      }
      return {
        ok: true,
        resetCode: res.resetCode,
        expiresAt: res.expiresAt,
        message: res.message,
      };
    }

    const res = await fetch(
      `/api/admin/students/${encodeURIComponent(studentId)}/reset-password`,
      {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode }),
      }
    );
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return { ok: false, message: data.message || 'Failed to reset credentials.' };
    }
    return {
      ok: true,
      resetCode: data.resetCode,
      expiresAt: data.expiresAt,
      message: data.message,
    };
  },

  async studentGetProgress(): Promise<StudentProgressPayload | null> {
    if (this.isCloudMode()) {
      const token = getStoredToken();
      if (!token) return null;
      const res = await callRpc<{
        ok: boolean;
        progress?: StudentProgress[];
        quizAttempts?: QuizAttempt[];
      }>('rpc_student_get_progress', {
        p_token: token,
      });
      if (!res?.ok) return null;
      return {
        progress: Array.isArray(res.progress) ? res.progress : [],
        quizAttempts: Array.isArray(res.quizAttempts) ? res.quizAttempts : [],
      };
    }

    const res = await fetch('/api/student/progress', { credentials: 'include' });
    if (!res.ok) return null;
    return (await res.json()) as StudentProgressPayload;
  },

  async studentUpsertProgress(courseId: CourseId, prog: StudentProgress): Promise<void> {
    if (this.isCloudMode()) {
      const token = getStoredToken();
      if (!token) return;
      await callRpc('rpc_student_upsert_progress', {
        p_token: token,
        p_course_id: courseId,
        p_progress: prog,
      });
      return;
    }

    await fetch(`/api/student/progress/${courseId}`, {
      method: 'PUT',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(prog),
    });
  },

  async studentRecordQuizAttempt(attempt: QuizAttempt): Promise<void> {
    if (this.isCloudMode()) {
      const token = getStoredToken();
      if (!token) return;
      await callRpc('rpc_student_record_quiz_attempt', {
        p_token: token,
        p_attempt: attempt,
      });
      return;
    }

    await fetch('/api/student/quiz-attempt', {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(attempt),
    });
  },

  async getGamifiedState(courseId: CourseId = 'c'): Promise<{
    stageProgress: Array<{
      userId: string;
      courseId: CourseId;
      unitId: string;
      topicId: string;
      stageId: string;
      status: 'LOCKED' | 'UNLOCKED' | 'IN_PROGRESS' | 'COMPLETED';
      completedSections: string[];
      bossScore: number;
      bossMaxScore: number;
      attemptsCount: number;
      xpEarned: number;
      completedAt?: string | null;
      updatedAt: string;
    }>;
    totalXp: number;
    xpTransactions: Array<{
      id: string;
      courseId: CourseId;
      unitId: string;
      stageId: string;
      activityKey: string;
      xpAmount: number;
      reason: string;
      createdAt: string;
    }>;
    badges: Array<{
      id: string;
      badgeCode: string;
      title: string;
      description: string;
      icon: string;
      earnedAt: string;
    }>;
    stageConfigs: Array<{
      stageId: string;
      topicId: string;
      unitId: string;
      courseId: CourseId;
      stageNumber: number;
      title: string;
      subtitle: string;
      passingPercent: number;
      xpPerStage: number;
      published: boolean;
      forceUnlocked: boolean;
      customPayload?: Record<string, unknown>;
      updatedAt: string;
    }>;
    settings: { sequentialLockEnabled: boolean };
  } | null> {
    if (this.isCloudMode()) {
      const token = getStoredToken();
      if (!token) return null;
      const res = await callRpc<{
        ok: boolean;
        stageProgress?: any[];
        totalXp?: number;
        xpTransactions?: any[];
        badges?: any[];
        stageConfigs?: any[];
        settings?: { sequentialLockEnabled: boolean };
      }>('rpc_student_get_gamified_state', {
        p_token: token,
        p_course_id: courseId,
      });
      if (!res?.ok) return null;
      return {
        stageProgress: Array.isArray(res.stageProgress) ? res.stageProgress : [],
        totalXp: Number(res.totalXp || 0),
        xpTransactions: Array.isArray(res.xpTransactions) ? res.xpTransactions : [],
        badges: Array.isArray(res.badges) ? res.badges : [],
        stageConfigs: Array.isArray(res.stageConfigs) ? res.stageConfigs : [],
        settings: res.settings || { sequentialLockEnabled: true },
      };
    }

    const res = await fetch(`/api/student/gamified-state?courseId=${encodeURIComponent(courseId)}`, {
      credentials: 'include',
    });
    if (!res.ok) return null;
    const data = await res.json().catch(() => null);
    if (!data?.ok) return null;
    return data;
  },

  async submitStageActivity(payload: {
    courseId: CourseId;
    unitId: string;
    topicId: string;
    stageId: string;
    activityKey: 'concept' | 'activity' | 'practice' | 'exam' | 'boss';
    score?: number;
    maxScore?: number;
    passed?: boolean;
  }): Promise<{
    ok: boolean;
    passed?: boolean;
    awardedXp: number;
    alreadyClaimed?: boolean;
    totalXp: number;
    newBadges: Array<{ badgeCode: string; title: string; icon: string }>;
    stageProgress?: any;
  }> {
    if (this.isCloudMode()) {
      const token = getStoredToken();
      if (!token) {
        return { ok: false, awardedXp: 0, totalXp: 0, newBadges: [] };
      }
      const res = await callRpc<any>('rpc_student_submit_stage_activity', {
        p_token: token,
        p_course_id: payload.courseId,
        p_unit_id: payload.unitId,
        p_topic_id: payload.topicId,
        p_stage_id: payload.stageId,
        p_activity_key: payload.activityKey,
        p_score: payload.score ?? 0,
        p_max_score: payload.maxScore ?? 0,
        p_passed: payload.passed ?? true,
      });
      if (!res?.ok) {
        return { ok: false, awardedXp: 0, totalXp: 0, newBadges: [] };
      }
      return {
        ok: true,
        passed: Boolean(res.passed),
        awardedXp: Number(res.awardedXp || 0),
        alreadyClaimed: Boolean(res.alreadyClaimed),
        totalXp: Number(res.totalXp || 0),
        newBadges: Array.isArray(res.newBadges) ? res.newBadges : [],
        stageProgress: res.stageProgress,
      };
    }

    const res = await fetch('/api/student/stage-activity', {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => null);
    if (!res.ok || !data?.ok) {
      return { ok: false, awardedXp: 0, totalXp: 0, newBadges: [] };
    }
    return {
      ok: true,
      passed: Boolean(data.passed),
      awardedXp: Number(data.awardedXp || 0),
      alreadyClaimed: Boolean(data.alreadyClaimed),
      totalXp: Number(data.totalXp || 0),
      newBadges: Array.isArray(data.newBadges) ? data.newBadges : [],
      stageProgress: data.stageProgress,
    };
  },

  async getLeaderboard(limit: number = 100): Promise<LeaderboardEntry[]> {
    const normalize = (row: any): LeaderboardEntry => {
      const xp = Number(row.xp || 0);
      const completedStages = Number(row.completedStages || 0);
      const streakDays = Number(row.streakDays || 1);
      const testScore = Number(row.testScore || 0);
      const testCorrect = Number(row.testCorrect || 0);
      const quizCorrect = Number(row.quizCorrect || 0);
      const correctAnswers = Number(
        row.correctAnswers !== undefined ? row.correctAnswers : testCorrect + quizCorrect
      );
      const cStagesCompleted = Number(row.cStagesCompleted || 0);
      const cppStagesCompleted = Number(row.cppStagesCompleted || 0);
      const cQuizCorrect = Number(row.cQuizCorrect || 0);
      const cppQuizCorrect = Number(row.cppQuizCorrect || 0);
      const completedTopics = Number(row.completedTopics || 0);
      const completedPracticals = Number(row.completedPracticals || 0);
      const overallScore = Number(
        row.overallScore !== undefined
          ? row.overallScore
          : testScore * 20 +
              correctAnswers * 10 +
              xp +
              completedStages * 15 +
              completedTopics * 10 +
              completedPracticals * 20 +
              streakDays * 5
      );
      return {
        id: String(row.id || ''),
        fullName: String(row.fullName || 'Student'),
        studentId: String(row.studentId || ''),
        division: String(row.division || ''),
        avatarUrl: String(row.avatarUrl || ''),
        streakDays,
        xp,
        completedStages,
        cStagesCompleted,
        cppStagesCompleted,
        badgesCount: Number(row.badgesCount || 0),
        testScore,
        testCorrect,
        testsTaken: Number(row.testsTaken || 0),
        quizCorrect,
        cQuizCorrect,
        cppQuizCorrect,
        correctAnswers,
        completedTopics,
        completedPracticals,
        cScore: Number(row.cScore || 0),
        cppScore: Number(row.cppScore || 0),
        overallScore,
        isCurrentUser: Boolean(row.isCurrentUser),
      };
    };

    if (this.isCloudMode()) {
      const token = getStoredToken();
      if (!token) return [];
      const res = await callRpc<{ ok: boolean; entries?: any[] }>('rpc_get_leaderboard', {
        p_token: token,
        p_limit: limit,
      });
      return res?.ok && Array.isArray(res.entries) ? res.entries.map(normalize) : [];
    }

    const res = await fetch(`/api/leaderboard?limit=${limit}`, { credentials: 'include' });
    if (!res.ok) return [];
    const data = await res.json().catch(() => null);
    return data?.ok && Array.isArray(data.entries) ? data.entries.map(normalize) : [];
  },

  async adminUpsertStageConfig(config: {
    stageId: string;
    topicId: string;
    unitId: string;
    courseId: CourseId;
    stageNumber: number;
    title: string;
    subtitle?: string;
    passingPercent?: number;
    xpPerStage?: number;
    published?: boolean;
    forceUnlocked?: boolean;
    customPayload?: Record<string, unknown>;
  }): Promise<boolean> {
    if (this.isCloudMode()) {
      const token = getStoredToken();
      if (!token) return false;
      const res = await callRpc<{ ok: boolean }>('rpc_admin_upsert_stage_config', {
        p_token: token,
        p_config: config,
      });
      return Boolean(res?.ok);
    }

    const res = await fetch('/api/admin/stage-config', {
      method: 'PUT',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(config),
    });
    return res.ok;
  },

  async adminUpdateLearningSettings(settings: { sequentialLockEnabled: boolean }): Promise<boolean> {
    if (this.isCloudMode()) {
      const token = getStoredToken();
      if (!token) return false;
      const res = await callRpc<{ ok: boolean }>('rpc_admin_update_learning_settings', {
        p_token: token,
        p_settings: settings,
      });
      return Boolean(res?.ok);
    }

    const res = await fetch('/api/admin/learning-settings', {
      method: 'PUT',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(settings),
    });
    return res.ok;
  },

  async adminGetUnit1Analytics(): Promise<{
    students: Array<{
      id: string;
      fullName: string;
      email: string;
      rollNumber: string;
      status: string;
      streakDays: number;
      totalXp: number;
      unit1CompletedStages: number;
      badgesCount: number;
    }>;
    recentQuizzes: Array<{
      id: string;
      studentName: string;
      rollNumber: string;
      quizId: string;
      unitId: string;
      score: number;
      totalQuestions: number;
      passed: boolean;
      timeTakenSeconds?: number;
      completedAt: string;
    }>;
  } | null> {
    if (this.isCloudMode()) {
      const token = getStoredToken();
      if (!token) return null;
      const res = await callRpc<any>('rpc_admin_get_unit1_analytics', {
        p_token: token,
      });
      if (!res?.ok) return null;
      return {
        students: Array.isArray(res.students) ? res.students : [],
        recentQuizzes: Array.isArray(res.recentQuizzes) ? res.recentQuizzes : [],
      };
    }

    const res = await fetch('/api/admin/unit1-analytics', { credentials: 'include' });
    if (!res.ok) return null;
    const data = await res.json().catch(() => null);
    if (!data?.ok) return null;
    return {
      students: Array.isArray(data.students) ? data.students : [],
      recentQuizzes: Array.isArray(data.recentQuizzes) ? data.recentQuizzes : [],
    };
  },

  async adminGetStudentsProgress(): Promise<Array<{
    id: string;
    fullName: string;
    email: string;
    rollNumber: string;
    division: string;
    status: string;
    streakDays: number;
    lastActiveDate: string;
    totalXp: number;
    badgesCount: number;
    cCompletedTopicIds: string[];
    cCompletedUnitIds: string[];
    cCompletedPracticalIds: string[];
    cppCompletedTopicIds: string[];
    cppCompletedUnitIds: string[];
    cppCompletedPracticalIds: string[];
    lastVisitedCourseId?: string | null;
    lastVisitedUnitId?: string | null;
    lastVisitedTopicId?: string | null;
    unitStageSummaries: Array<{
      courseId: CourseId;
      unitId: string;
      completedStages: number;
      attemptedStages: number;
      bossScore: number;
      bossMaxScore: number;
      xpEarned: number;
    }>;
    quizAttempts: Array<{
      id: string;
      quizId: string;
      unitId: string;
      courseId: CourseId;
      score: number;
      totalQuestions: number;
      passed: boolean;
      timeTakenSeconds: number;
      completedAt: string;
    }>;
    testSubmissions: Array<{
      id: string;
      testId: string;
      testTitle: string;
      score: number;
      maxScore: number;
      correctCount: number;
      totalQuestions: number;
      timeTakenSeconds: number;
      submittedAt: string;
    }>;
  }>> {
    if (this.isCloudMode()) {
      const token = getStoredToken();
      if (!token) return [];
      try {
        const res = await callRpc<{ ok: boolean; students?: any[] }>('rpc_admin_get_students_progress', {
          p_token: token,
        });
        if (res?.ok && Array.isArray(res.students)) {
          return res.students;
        }
      } catch {
        // Fallback below if rpc_admin_get_students_progress hasn't been deployed yet
      }

      const [analytics, lb] = await Promise.all([
        this.adminGetUnit1Analytics().catch(() => null),
        this.getLeaderboard(200).catch(() => []),
      ]);
      const lbMap = new Map(lb.map((e) => [e.id, e]));
      const baseList = analytics?.students || [];
      return baseList.map((s) => {
        const l = lbMap.get(s.id);
        return {
          id: s.id,
          fullName: s.fullName,
          email: s.email,
          rollNumber: s.rollNumber,
          division: l?.division || '',
          status: s.status,
          streakDays: s.streakDays,
          lastActiveDate: '',
          totalXp: s.totalXp,
          badgesCount: s.badgesCount,
          cCompletedTopicIds: [],
          cCompletedUnitIds: [],
          cCompletedPracticalIds: [],
          cppCompletedTopicIds: [],
          cppCompletedUnitIds: [],
          cppCompletedPracticalIds: [],
          lastVisitedCourseId: null,
          lastVisitedUnitId: null,
          lastVisitedTopicId: null,
          unitStageSummaries:
            s.unit1CompletedStages > 0
              ? [
                  {
                    courseId: 'c' as CourseId,
                    unitId: 'c-unit-1',
                    completedStages: s.unit1CompletedStages,
                    attemptedStages: s.unit1CompletedStages,
                    bossScore: 0,
                    bossMaxScore: 0,
                    xpEarned: s.totalXp,
                  },
                ]
              : [],
          quizAttempts: [],
          testSubmissions: [],
        };
      });
    }

    const res = await fetch('/api/admin/students-progress', { credentials: 'include' });
    if (!res.ok) return [];
    const data = await res.json().catch(() => null);
    return data?.ok && Array.isArray(data.students) ? data.students : [];
  },

  async adminListTests(): Promise<ScheduledTest[]> {
    if (this.isCloudMode()) {
      const token = getStoredToken();
      if (!token) return [];
      const res = await callRpc<{ ok: boolean; tests?: ScheduledTest[] }>('rpc_admin_list_tests', {
        p_token: token,
      });
      return res?.ok && Array.isArray(res.tests) ? res.tests : [];
    }

    const res = await fetch('/api/admin/tests', { credentials: 'include' });
    if (!res.ok) return [];
    const data = await res.json().catch(() => null);
    return Array.isArray(data?.tests) ? (data.tests as ScheduledTest[]) : [];
  },

  async adminSaveTest(payload: {
    id?: string;
    title: string;
    description: string;
    targetDivision: string;
    questions: ScheduledTestQuestion[];
    startsAt: string;
    endsAt: string;
    durationMinutes: number;
    isActive: boolean;
  }): Promise<{ ok: boolean; test?: ScheduledTest; message?: string }> {
    if (this.isCloudMode()) {
      const token = getStoredToken();
      if (!token) return { ok: false, message: 'Administrator session expired.' };
      const res = await callRpc<{ ok: boolean; test?: ScheduledTest; message?: string }>(
        'rpc_admin_save_test',
        { p_token: token, p_test: payload }
      );
      if (!res?.ok) {
        return { ok: false, message: res?.message || 'Failed to save test.' };
      }
      return { ok: true, test: res.test, message: res.message };
    }

    const res = await fetch('/api/admin/tests', {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return { ok: false, message: data.message || 'Failed to save test.' };
    }
    return { ok: true, test: data.test as ScheduledTest, message: data.message };
  },

  async adminDeleteTest(testId: string): Promise<{ ok: boolean; message?: string }> {
    if (this.isCloudMode()) {
      const token = getStoredToken();
      if (!token) return { ok: false, message: 'Administrator session expired.' };
      const res = await callRpc<{ ok: boolean; message?: string }>('rpc_admin_delete_test', {
        p_token: token,
        p_test_id: testId,
      });
      return res?.ok ? { ok: true } : { ok: false, message: res?.message || 'Failed to delete test.' };
    }

    const res = await fetch(`/api/admin/tests/${encodeURIComponent(testId)}`, {
      method: 'DELETE',
      credentials: 'include',
    });
    const data = await res.json().catch(() => ({}));
    return res.ok ? { ok: true } : { ok: false, message: data.message || 'Failed to delete test.' };
  },

  async adminGetTestSubmissions(testId: string): Promise<TestAdminSubmissionRow[]> {
    if (this.isCloudMode()) {
      const token = getStoredToken();
      if (!token) return [];
      const res = await callRpc<{ ok: boolean; submissions?: TestAdminSubmissionRow[] }>(
        'rpc_admin_get_test_submissions',
        { p_token: token, p_test_id: testId }
      );
      return res?.ok && Array.isArray(res.submissions) ? res.submissions : [];
    }

    const res = await fetch(`/api/admin/tests/${encodeURIComponent(testId)}/submissions`, {
      credentials: 'include',
    });
    if (!res.ok) return [];
    const data = await res.json().catch(() => null);
    return Array.isArray(data?.submissions) ? (data.submissions as TestAdminSubmissionRow[]) : [];
  },

  async getLiveStudentTests(): Promise<{
    serverTime: string;
    liveTests: ScheduledTest[];
    completedHistory: TestSubmissionResult[];
  }> {
    if (liveTestsInFlight) return liveTestsInFlight;

    const runFetch = async () => {
      if (this.isCloudMode()) {
        const token = getStoredToken();
        if (!token) {
          return { serverTime: new Date().toISOString(), liveTests: [], completedHistory: [] };
        }
        const res = await callRpc<{
          ok: boolean;
          serverTime?: string;
          liveTests?: ScheduledTest[];
          completedHistory?: TestSubmissionResult[];
        }>('rpc_student_get_live_tests', { p_token: token });
        if (!res?.ok) {
          return { serverTime: new Date().toISOString(), liveTests: [], completedHistory: [] };
        }
        return {
          serverTime: res.serverTime || new Date().toISOString(),
          liveTests: Array.isArray(res.liveTests) ? res.liveTests : [],
          completedHistory: Array.isArray(res.completedHistory) ? res.completedHistory : [],
        };
      }

      const res = await fetch('/api/student/tests/live', { credentials: 'include' });
      if (!res.ok) {
        return { serverTime: new Date().toISOString(), liveTests: [], completedHistory: [] };
      }
      const data = await res.json().catch(() => null);
      return {
        serverTime: data?.serverTime || new Date().toISOString(),
        liveTests: Array.isArray(data?.liveTests) ? data.liveTests : [],
        completedHistory: Array.isArray(data?.completedHistory) ? data.completedHistory : [],
      };
    };

    liveTestsInFlight = runFetch().finally(() => {
      liveTestsInFlight = null;
    });
    return liveTestsInFlight;
  },

  async submitStudentTest(
    testId: string,
    answers: Record<string, number>,
    timeTakenSeconds: number
  ): Promise<{ ok: boolean; submission?: TestSubmissionResult; message?: string }> {
    if (this.isCloudMode()) {
      const token = getStoredToken();
      if (!token) return { ok: false, message: 'Session expired. Please sign in again.' };
      const res = await callRpc<{
        ok: boolean;
        submission?: TestSubmissionResult;
        message?: string;
      }>('rpc_student_submit_test', {
        p_token: token,
        p_test_id: testId,
        p_answers: answers,
        p_time_taken_seconds: timeTakenSeconds,
      });
      if (!res?.ok || !res.submission) {
        return { ok: false, message: res?.message || 'Unable to submit test.' };
      }
      return { ok: true, submission: res.submission };
    }

    const res = await fetch(`/api/student/tests/${encodeURIComponent(testId)}/submit`, {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ answers, timeTakenSeconds }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data?.submission) {
      return { ok: false, message: data.message || 'Unable to submit test.' };
    }
    return { ok: true, submission: data.submission as TestSubmissionResult };
  },

  async listCourseMedia(
    mediaType?: CourseMediaType,
    courseId?: CourseId
  ): Promise<CourseMediaItem[]> {
    if (!this.isCloudMode()) return [];
    const token = getStoredToken();
    if (!token) return [];

    const cacheKey = `${mediaType || 'all'}:${courseId || 'all'}`;
    const cached = mediaCache.get(cacheKey);
    if (cached && cached.expiresAt > Date.now()) {
      return cached.items;
    }

    const existingPromise = mediaInFlight.get(cacheKey);
    if (existingPromise) return existingPromise;

    const reqPromise = callRpc<{ ok: boolean; items?: CourseMediaItem[] }>('rpc_list_course_media', {
      p_token: token,
      p_media_type: mediaType ?? null,
      p_course_id: courseId ?? null,
    })
      .then((res) => {
        const items = res?.ok && Array.isArray(res.items) ? res.items : [];
        if (res?.ok) {
          mediaCache.set(cacheKey, {
            expiresAt: Date.now() + MEDIA_CACHE_TTL_MS,
            items,
          });
        }
        return items;
      })
      .finally(() => {
        mediaInFlight.delete(cacheKey);
      });

    mediaInFlight.set(cacheKey, reqPromise);
    return reqPromise;
  },

  async adminListCourseMedia(): Promise<{ ok: boolean; items: CourseMediaItem[]; message?: string }> {
    if (this.isCloudMode()) {
      const token = getStoredToken();
      if (!token) return { ok: false, items: [], message: 'Administrator session expired.' };
      const res = await callRpc<{ ok: boolean; items?: CourseMediaItem[]; message?: string }>(
        'rpc_admin_list_course_media',
        { p_token: token }
      );
      if (!res?.ok) {
        return { ok: false, items: [], message: res?.message || 'Run supabase/patch_media_storage.sql in Supabase first.' };
      }
      return { ok: true, items: Array.isArray(res.items) ? res.items : [] };
    }
    return { ok: false, items: [], message: 'Cloud database mode (Supabase) is required for Media Storage.' };
  },

  async adminSaveCourseMedia(payload: {
    id?: string;
    mediaType: CourseMediaType;
    courseId: CourseId;
    unitId: string;
    title: string;
    fileName: string;
    fileSizeBytes: number;
    storageProvider: CourseMediaStorageProvider;
    mediaUrl: string;
    sortOrder: number;
    isActive: boolean;
  }): Promise<{ ok: boolean; item?: CourseMediaItem; message?: string }> {
    if (this.isCloudMode()) {
      const token = getStoredToken();
      if (!token) return { ok: false, message: 'Administrator session expired.' };
      const res = await callRpc<{ ok: boolean; item?: CourseMediaItem; message?: string }>(
        'rpc_admin_upsert_course_media',
        { p_token: token, p_item: payload }
      );
      if (!res?.ok || !res.item) {
        return { ok: false, message: res?.message || 'Unable to save media item.' };
      }
      mediaCache.clear();
      return { ok: true, item: res.item, message: res.message };
    }
    return { ok: false, message: 'Cloud database mode (Supabase) is required for Media Storage.' };
  },

  async adminDeleteCourseMedia(mediaId: string): Promise<{ ok: boolean; message?: string }> {
    if (this.isCloudMode()) {
      const token = getStoredToken();
      if (!token) return { ok: false, message: 'Administrator session expired.' };
      const res = await callRpc<{ ok: boolean; message?: string }>(
        'rpc_admin_delete_course_media',
        { p_token: token, p_media_id: mediaId }
      );
      if (res?.ok) {
        mediaCache.clear();
        return { ok: true, message: res.message };
      }
      return { ok: false, message: res?.message || 'Unable to delete media item.' };
    }
    return { ok: false, message: 'Cloud database mode (Supabase) is required.' };
  },

  async uploadMediaToSupabaseBucket(
    file: File,
    folderPrefix: string
  ): Promise<{ ok: boolean; publicUrl?: string; message?: string }> {
    if (!supabase || !this.isCloudMode()) {
      return { ok: false, message: 'Supabase client is not configured.' };
    }
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
    const objectPath = `${folderPrefix}/${Date.now()}_${safeName}`;
    const { error } = await supabase.storage
      .from('codeviva-media')
      .upload(objectPath, file, {
        cacheControl: '604800',
        upsert: false,
        contentType: file.type || undefined,
      });

    if (error) {
      return {
        ok: false,
        message: `${error.message} — Upload the file to Cloudflare R2 or Supabase Storage ("codeviva-media" bucket) and paste its public URL below.`,
      };
    }

    const { data } = supabase.storage.from('codeviva-media').getPublicUrl(objectPath);
    return { ok: true, publicUrl: data.publicUrl };
  },

  async adminChangePassword(
    currentPassword: string,
    newPassword: string
  ): Promise<{ ok: boolean; message?: string }> {
    if (this.isCloudMode()) {
      const token = getStoredToken();
      if (!token) return { ok: false, message: 'Administrator session expired.' };
      const res = await callRpc<{ ok: boolean; message?: string }>(
        'rpc_admin_change_password',
        {
          p_token: token,
          p_current_password: currentPassword,
          p_new_password: newPassword,
        }
      );
      return res?.ok
        ? { ok: true, message: res.message }
        : { ok: false, message: res?.message || 'Unable to update admin password.' };
    }
    return { ok: false, message: 'Password change is supported in Supabase cloud mode.' };
  },
};
