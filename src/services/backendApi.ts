import { CourseId, QuizAttempt, StudentProgress, UserProfile } from '@/types';
import { isSupabaseConfigured, supabase } from './supabaseClient';

const SESSION_TOKEN_KEY = 'codeviva_cloud_session_token';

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
    statusFilter: 'all' | 'ACTIVE' | 'INACTIVE'
  ): Promise<UserProfile[]> {
    if (this.isCloudMode()) {
      const token = getStoredToken();
      if (!token) return [];
      const res = await callRpc<{ ok: boolean; students?: UserProfile[] }>(
        'rpc_admin_list_students',
        {
          p_token: token,
          p_query: query.trim(),
          p_status: statusFilter,
        }
      );
      return res?.ok && Array.isArray(res.students) ? res.students : [];
    }

    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    if (statusFilter !== 'all') params.set('status', statusFilter);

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
    status: 'ACTIVE' | 'INACTIVE';
  }): Promise<{ ok: boolean; student?: UserProfile; message?: string }> {
    if (this.isCloudMode()) {
      const token = getStoredToken();
      if (!token) return { ok: false, message: 'Administrator session expired.' };
      const res = await callRpc<{ ok: boolean; student?: UserProfile; message?: string }>(
        'rpc_admin_create_student',
        {
          p_token: token,
          p_full_name: payload.fullName,
          p_email: payload.email,
          p_roll_number: payload.rollNumber,
          p_status: payload.status,
        }
      );
      if (!res?.ok) {
        return { ok: false, message: res?.message || 'Unable to create student account.' };
      }
      return { ok: true, student: res.student, message: res.message };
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
      status?: 'ACTIVE' | 'INACTIVE';
    }
  ): Promise<{ ok: boolean; student?: UserProfile; message?: string }> {
    if (this.isCloudMode()) {
      const token = getStoredToken();
      if (!token) return { ok: false, message: 'Administrator session expired.' };
      const res = await callRpc<{ ok: boolean; student?: UserProfile; message?: string }>(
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
      if (!res?.ok) {
        return { ok: false, message: res?.message || 'Failed to update student account.' };
      }
      return { ok: true, student: res.student, message: res.message };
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
};
