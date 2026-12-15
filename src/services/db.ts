import { 
  UserProfile, Course, Unit, Topic, PracticalProgram, Quiz, QuizAttempt, 
  StudentProgress, Bookmark, Announcement, ActivityLog, CourseId,
  Stage, StudentStageProgress, StageSettings,
  StageActivityKey, StageProgressRecord, StudentBadge 
} from '@/types';
import { cCourse, cUnits, cQuizzes, cPracticals } from '@/courses/c';
import { cppCourse, cppUnits, cppQuizzes, cppPracticals } from '@/courses/cpp';
import { buildMasterStageSeed } from './stageSeedData';

// Storage keys
const STORAGE_PREFIX = 'codeverse_';
const KEYS = {
  USERS: `${STORAGE_PREFIX}users`,
  COURSES: `${STORAGE_PREFIX}courses`,
  UNITS: `${STORAGE_PREFIX}units`,
  TOPICS: `${STORAGE_PREFIX}topics`,
  PRACTICALS: `${STORAGE_PREFIX}practicals`,
  QUIZZES: `${STORAGE_PREFIX}quizzes`,
  QUIZ_ATTEMPTS: `${STORAGE_PREFIX}quiz_attempts`,
  PROGRESS: `${STORAGE_PREFIX}progress`,
  BOOKMARKS: `${STORAGE_PREFIX}bookmarks`,
  ANNOUNCEMENTS: `${STORAGE_PREFIX}announcements`,
  ACTIVITY_LOGS: `${STORAGE_PREFIX}activity_logs`,
  CURRENT_USER: `${STORAGE_PREFIX}current_user`,
  STAGES: `${STORAGE_PREFIX}stages`,
  STAGE_PROGRESS: `${STORAGE_PREFIX}stage_progress`,
  STAGE_SETTINGS: `${STORAGE_PREFIX}stage_settings`,
  STAGE_RECORDS: `${STORAGE_PREFIX}unit1_stage_records`,
  TOTAL_XP: `${STORAGE_PREFIX}unit1_total_xp`,
  BADGES: `${STORAGE_PREFIX}unit1_badges`,
};

// Initial Seed Data (No dummy student accounts or hardcoded credentials)
export const SEED_USERS: (UserProfile & { passwordHash?: string })[] = [];

// Initial Seed Announcements
export const SEED_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'ann-1',
    title: 'Welcome to CodeViva Academy',
    content: 'All C and C++ curriculum modules, interactive practical labs, and unit certification quizzes are live.',
    category: 'academic',
    author: 'CodeViva Administration',
    targetCourse: 'all',
    isImportant: true,
    createdAt: '2026-01-10T09:00:00Z'
  },
  {
    id: 'ann-3',
    title: 'C Practical Lab: Unit 4 Pointers & Memory Safety',
    content: 'Review the line-by-line pointer dereferencing walkthroughs before tackling the Practical Lab exercises.',
    category: 'tip',
    author: 'Department of Systems Software',
    targetCourse: 'c',
    isImportant: false,
    createdAt: '2026-01-15T14:30:00Z'
  }
];

// Initial Seed Activity Logs (starts clean)
export const SEED_ACTIVITIES: ActivityLog[] = [];

// Helper to safely load or initialize storage
function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const item = localStorage.getItem(key);
    if (!item) {
      localStorage.setItem(key, JSON.stringify(fallback));
      return fallback;
    }
    return JSON.parse(item) as T;
  } catch (err) {
    console.error(`Error loading key "${key}" from localStorage:`, err);
    return fallback;
  }
}

function saveToStorage<T>(key: string, data: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    window.dispatchEvent(new Event('codeverse_db_change'));
  } catch (err) {
    console.error(`Error saving key "${key}" to localStorage:`, err);
  }
}

// Master DB Service
export const db = {
  // Initialization
  init: () => {
    const DB_VERSION = 'codeviva_unit1_gamified_v20';
    if (localStorage.getItem('codeverse_curriculum_version') !== DB_VERSION) {
      saveToStorage(KEYS.UNITS, [...cUnits, ...cppUnits]);
      saveToStorage(KEYS.QUIZZES, [...cQuizzes, ...cppQuizzes]);
      saveToStorage(KEYS.COURSES, [cCourse, cppCourse]);
      saveToStorage(KEYS.PRACTICALS, [...cPracticals, ...cppPracticals]);
      saveToStorage(KEYS.STAGES, buildMasterStageSeed());
      saveToStorage(KEYS.BOOKMARKS, []);
      saveToStorage(KEYS.USERS, []);
      saveToStorage(KEYS.ACTIVITY_LOGS, []);
      saveToStorage(KEYS.ANNOUNCEMENTS, SEED_ANNOUNCEMENTS);
      localStorage.removeItem(KEYS.CURRENT_USER);
      localStorage.removeItem('codeverse_current_user_id');
      localStorage.setItem('codeverse_curriculum_version', DB_VERSION);
    }

    // Non-destructive refresh of curriculum stages & units when code updates without logging out users
    const UNIT1_CONTENT_VERSION = 'codeviva_curriculum_content_v26';
    if (localStorage.getItem('codeverse_unit1_content_version') !== UNIT1_CONTENT_VERSION) {
      const freshStages = buildMasterStageSeed();
      const existingStages = loadFromStorage<Stage[]>(KEYS.STAGES, []);
      const freshMap = new Map(freshStages.map((s) => [s.id, s]));
      const mergedStages = [
        ...freshStages,
        ...existingStages.filter((s) => !freshMap.has(s.id)),
      ];
      saveToStorage(KEYS.STAGES, mergedStages);
      saveToStorage(KEYS.UNITS, [...cUnits, ...cppUnits]);
      localStorage.setItem('codeverse_unit1_content_version', UNIT1_CONTENT_VERSION);
    }

    // Check and seed stages
    if (!localStorage.getItem(KEYS.STAGES)) {
      saveToStorage(KEYS.STAGES, buildMasterStageSeed());
    }
    // Check and seed stage settings
    if (!localStorage.getItem(KEYS.STAGE_SETTINGS)) {
      saveToStorage(KEYS.STAGE_SETTINGS, { sequentialLockEnabled: true });
    }
    // Check and seed stage progress
    if (!localStorage.getItem(KEYS.STAGE_PROGRESS)) {
      saveToStorage(KEYS.STAGE_PROGRESS, []);
    }

    // Check and seed users
    if (!localStorage.getItem(KEYS.USERS)) {
      saveToStorage(KEYS.USERS, SEED_USERS);
    }
    // Check and seed courses
    if (!localStorage.getItem(KEYS.COURSES)) {
      saveToStorage(KEYS.COURSES, [cCourse, cppCourse]);
    }
    // Check and seed units
    if (!localStorage.getItem(KEYS.UNITS)) {
      saveToStorage(KEYS.UNITS, [...cUnits, ...cppUnits]);
    }
    // Check and seed practicals
    if (!localStorage.getItem(KEYS.PRACTICALS)) {
      saveToStorage(KEYS.PRACTICALS, [...cPracticals, ...cppPracticals]);
    }
    // Check and seed quizzes
    if (!localStorage.getItem(KEYS.QUIZZES)) {
      saveToStorage(KEYS.QUIZZES, [...cQuizzes, ...cppQuizzes]);
    }
    // Check and seed announcements
    if (!localStorage.getItem(KEYS.ANNOUNCEMENTS)) {
      saveToStorage(KEYS.ANNOUNCEMENTS, SEED_ANNOUNCEMENTS);
    }
    // Check and seed activities
    if (!localStorage.getItem(KEYS.ACTIVITY_LOGS)) {
      saveToStorage(KEYS.ACTIVITY_LOGS, SEED_ACTIVITIES);
    }
    // Check progress
    if (!localStorage.getItem(KEYS.PROGRESS)) {
      saveToStorage(KEYS.PROGRESS, []);
    }
    // Check bookmarks (start clean with no pre-seeded content)
    if (!localStorage.getItem(KEYS.BOOKMARKS)) {
      saveToStorage(KEYS.BOOKMARKS, []);
    }
  },

  // USERS
  getUsers: (): (UserProfile & { passwordHash?: string })[] => {
    return loadFromStorage(KEYS.USERS, SEED_USERS);
  },
  getUser: (id: string): UserProfile | undefined => {
    const users = db.getUsers();
    return users.find(u => u.id === id);
  },
  updateUser: (id: string, updates: Partial<UserProfile>): UserProfile | null => {
    const users = db.getUsers();
    const index = users.findIndex(u => u.id === id);
    if (index === -1) return null;
    users[index] = { ...users[index], ...updates };
    saveToStorage(KEYS.USERS, users);
    return users[index];
  },
  toggleUserStatus: (id: string): boolean => {
    const users = db.getUsers();
    const user = users.find(u => u.id === id);
    if (!user) return false;
    user.status = user.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';
    saveToStorage(KEYS.USERS, users);
    db.logActivity('system', 'System Admin', 'User Status Updated', `Account status for ${user.fullName} changed to ${user.status}`);
    return true;
  },
  createUser: (user: UserProfile & { passwordHash: string }): void => {
    const users = db.getUsers();
    users.push(user);
    saveToStorage(KEYS.USERS, users);
  },

  // COURSES
  getCourses: (): Course[] => {
    return loadFromStorage(KEYS.COURSES, [cCourse, cppCourse]);
  },
  getCourse: (id: CourseId): Course | undefined => {
    const courses = db.getCourses();
    return courses.find(c => c.id === id);
  },

  // UNITS
  getUnits: (courseId?: CourseId): Unit[] => {
    const units = loadFromStorage<Unit[]>(KEYS.UNITS, [...cUnits, ...cppUnits]);
    if (courseId) return units.filter(u => u.courseId === courseId);
    return units;
  },
  getUnit: (id: string): Unit | undefined => {
    const units = db.getUnits();
    return units.find(u => u.id === id);
  },
  saveUnit: (unit: Unit): void => {
    const units = db.getUnits();
    const index = units.findIndex(u => u.id === unit.id);
    if (index >= 0) {
      units[index] = unit;
    } else {
      units.push(unit);
    }
    saveToStorage(KEYS.UNITS, units);
  },
  deleteUnit: (id: string): void => {
    const units = db.getUnits().filter(u => u.id !== id);
    saveToStorage(KEYS.UNITS, units);
  },

  // TOPICS
  getTopic: (topicId: string): { topic: Topic; unit: Unit } | null => {
    const units = db.getUnits();
    for (const unit of units) {
      const topic = unit.topics.find(t => t.id === topicId);
      if (topic) return { topic, unit };
    }
    return null;
  },
  saveTopic: (unitId: string, topic: Topic): void => {
    const units = db.getUnits();
    const unit = units.find(u => u.id === unitId);
    if (!unit) return;
    const tIndex = unit.topics.findIndex(t => t.id === topic.id);
    if (tIndex >= 0) {
      unit.topics[tIndex] = topic;
    } else {
      unit.topics.push(topic);
    }
    saveToStorage(KEYS.UNITS, units);
  },
  deleteTopic: (unitId: string, topicId: string): void => {
    const units = db.getUnits();
    const unit = units.find(u => u.id === unitId);
    if (!unit) return;
    unit.topics = unit.topics.filter(t => t.id !== topicId);
    saveToStorage(KEYS.UNITS, units);
  },

  // PRACTICALS
  getPracticals: (courseId?: CourseId, category?: string): PracticalProgram[] => {
    let practicals = loadFromStorage<PracticalProgram[]>(KEYS.PRACTICALS, [...cPracticals, ...cppPracticals]);
    if (courseId) practicals = practicals.filter(p => p.courseId === courseId);
    if (category && category !== 'All') practicals = practicals.filter(p => p.category === category);
    return practicals;
  },
  getPractical: (id: string): PracticalProgram | undefined => {
    const practicals = db.getPracticals();
    return practicals.find(p => p.id === id);
  },
  savePractical: (practical: PracticalProgram): void => {
    const practicals = db.getPracticals();
    const index = practicals.findIndex(p => p.id === practical.id);
    if (index >= 0) {
      practicals[index] = practical;
    } else {
      practicals.push(practical);
    }
    saveToStorage(KEYS.PRACTICALS, practicals);
  },
  deletePractical: (id: string): void => {
    const practicals = db.getPracticals().filter(p => p.id !== id);
    saveToStorage(KEYS.PRACTICALS, practicals);
  },

  // QUIZZES
  getQuizzes: (courseId?: CourseId): Quiz[] => {
    const quizzes = loadFromStorage<Quiz[]>(KEYS.QUIZZES, [...cQuizzes, ...cppQuizzes]);
    if (courseId) return quizzes.filter(q => q.courseId === courseId);
    return quizzes;
  },
  getQuiz: (unitId: string): Quiz | undefined => {
    const quizzes = db.getQuizzes();
    return quizzes.find(q => q.unitId === unitId);
  },
  saveQuiz: (quiz: Quiz): void => {
    const quizzes = db.getQuizzes();
    const index = quizzes.findIndex(q => q.id === quiz.id);
    if (index >= 0) {
      quizzes[index] = quiz;
    } else {
      quizzes.push(quiz);
    }
    saveToStorage(KEYS.QUIZZES, quizzes);
  },

  // QUIZ ATTEMPTS
  getQuizAttempts: (userId: string): QuizAttempt[] => {
    const attempts = loadFromStorage<QuizAttempt[]>(KEYS.QUIZ_ATTEMPTS, []);
    return attempts.filter(a => a.userId === userId);
  },
  saveQuizAttempt: (attempt: QuizAttempt): void => {
    const attempts = loadFromStorage<QuizAttempt[]>(KEYS.QUIZ_ATTEMPTS, []);
    attempts.push(attempt);
    saveToStorage(KEYS.QUIZ_ATTEMPTS, attempts);
  },

  // PROGRESS
  getProgress: (userId: string, courseId: CourseId): StudentProgress => {
    const allProgress = loadFromStorage<StudentProgress[]>(KEYS.PROGRESS, []);
    let userCourseProg = allProgress.find(p => p.userId === userId && p.courseId === courseId);
    if (!userCourseProg) {
      userCourseProg = {
        userId,
        courseId,
        completedTopicIds: [],
        completedUnitIds: [],
        completedPracticalIds: [],
        streakDays: 1,
        lastActiveDate: new Date().toISOString().split('T')[0]
      };
      allProgress.push(userCourseProg);
      saveToStorage(KEYS.PROGRESS, allProgress);
    }
    return userCourseProg;
  },
  updateProgress: (progress: StudentProgress): void => {
    const allProgress = loadFromStorage<StudentProgress[]>(KEYS.PROGRESS, []);
    const index = allProgress.findIndex(p => p.userId === progress.userId && p.courseId === progress.courseId);
    if (index >= 0) {
      allProgress[index] = progress;
    } else {
      allProgress.push(progress);
    }
    saveToStorage(KEYS.PROGRESS, allProgress);
  },

  // BOOKMARKS (Notes: only C and C++ topic notes)
  getBookmarks: (userId: string): Bookmark[] => {
    const bookmarks = loadFromStorage<Bookmark[]>(KEYS.BOOKMARKS, []);
    return bookmarks.filter(
      b => b.userId === userId && (b.courseId === 'c' || b.courseId === 'cpp') && b.type === 'topic'
    );
  },
  toggleBookmark: (bookmark: Omit<Bookmark, 'id' | 'createdAt'>): boolean => {
    const bookmarks = loadFromStorage<Bookmark[]>(KEYS.BOOKMARKS, []);
    const existingIndex = bookmarks.findIndex(
      b => b.userId === bookmark.userId && b.itemId === bookmark.itemId && b.type === bookmark.type
    );
    if (existingIndex >= 0) {
      bookmarks.splice(existingIndex, 1);
      saveToStorage(KEYS.BOOKMARKS, bookmarks);
      return false;
    } else {
      const newBm: Bookmark = {
        ...bookmark,
        id: `bm-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
        createdAt: new Date().toISOString()
      };
      bookmarks.push(newBm);
      saveToStorage(KEYS.BOOKMARKS, bookmarks);
      return true;
    }
  },
  isBookmarked: (userId: string, itemId: string): boolean => {
    const bookmarks = db.getBookmarks(userId);
    return bookmarks.some(b => b.itemId === itemId);
  },

  // ANNOUNCEMENTS
  getAnnouncements: (courseFilter?: 'all' | CourseId): Announcement[] => {
    const announcements = loadFromStorage<Announcement[]>(KEYS.ANNOUNCEMENTS, SEED_ANNOUNCEMENTS);
    if (!courseFilter || courseFilter === 'all') return announcements;
    return announcements.filter(a => a.targetCourse === 'all' || a.targetCourse === courseFilter);
  },
  saveAnnouncement: (announcement: Announcement): void => {
    const announcements = loadFromStorage<Announcement[]>(KEYS.ANNOUNCEMENTS, SEED_ANNOUNCEMENTS);
    const index = announcements.findIndex(a => a.id === announcement.id);
    if (index >= 0) {
      announcements[index] = announcement;
    } else {
      announcements.unshift(announcement);
    }
    saveToStorage(KEYS.ANNOUNCEMENTS, announcements);
  },
  deleteAnnouncement: (id: string): void => {
    let announcements = loadFromStorage<Announcement[]>(KEYS.ANNOUNCEMENTS, SEED_ANNOUNCEMENTS);
    announcements = announcements.filter(a => a.id !== id);
    saveToStorage(KEYS.ANNOUNCEMENTS, announcements);
  },

  // ACTIVITY LOGS
  getActivityLogs: (limit: number = 20): ActivityLog[] => {
    const logs = loadFromStorage<ActivityLog[]>(KEYS.ACTIVITY_LOGS, SEED_ACTIVITIES);
    return logs.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()).slice(0, limit);
  },
  logActivity: (userId: string, userName: string, action: string, details: string): void => {
    const logs = loadFromStorage<ActivityLog[]>(KEYS.ACTIVITY_LOGS, SEED_ACTIVITIES);
    logs.unshift({
      id: `act-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      userId,
      userName,
      action,
      details,
      timestamp: new Date().toISOString()
    });
    saveToStorage(KEYS.ACTIVITY_LOGS, logs.slice(0, 100));
  },

  // OVERVIEW STATS
  getGlobalStats: () => {
    const users = db.getUsers();
    const students = users.filter(u => u.role === 'STUDENT');
    const activeStudents = students.filter(u => u.status === 'ACTIVE');
    const cUnitsCount = db.getUnits('c').length;
    const cppUnitsCount = db.getUnits('cpp').length;
    const cPracticalsCount = db.getPracticals('c').length;
    const cppPracticalsCount = db.getPracticals('cpp').length;
    const attempts = loadFromStorage<QuizAttempt[]>(KEYS.QUIZ_ATTEMPTS, []);
    const progressList = loadFromStorage<StudentProgress[]>(KEYS.PROGRESS, []);

    let totalPracticalCompletions = 0;
    progressList.forEach(p => {
      totalPracticalCompletions += p.completedPracticalIds.length;
    });

    return {
      totalStudents: students.length,
      activeStudents: activeStudents.length,
      cEnrollments: students.filter(s => s.enrolledCourses.includes('c')).length,
      cppEnrollments: students.filter(s => s.enrolledCourses.includes('cpp')).length,
      totalUnits: cUnitsCount + cppUnitsCount,
      totalPracticals: cPracticalsCount + cppPracticalsCount,
      totalPracticalCompletions,
      totalQuizAttempts: attempts.length,
      recentUsers: students.slice(-5).reverse(),
      recentActivities: db.getActivityLogs(8)
    };
  },

  // ================= STAGE LEARNING SYSTEM =================
  getStages: (topicId?: string): Stage[] => {
    const allStages = loadFromStorage<Stage[]>(KEYS.STAGES, []);
    if (!topicId) return allStages;
    return allStages
      .filter(s => s.topicId === topicId)
      .sort((a, b) => a.stageNumber - b.stageNumber);
  },

  getStage: (stageId: string): Stage | undefined => {
    const allStages = loadFromStorage<Stage[]>(KEYS.STAGES, []);
    return allStages.find(s => s.id === stageId);
  },

  saveStage: (stage: Stage): void => {
    const allStages = loadFromStorage<Stage[]>(KEYS.STAGES, []);
    const idx = allStages.findIndex(s => s.id === stage.id);
    if (idx >= 0) {
      allStages[idx] = { ...stage, updatedAt: new Date().toISOString() };
    } else {
      allStages.push({
        ...stage,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
    }
    saveToStorage(KEYS.STAGES, allStages);
  },

  deleteStage: (stageId: string): void => {
    const allStages = loadFromStorage<Stage[]>(KEYS.STAGES, []);
    const filtered = allStages.filter(s => s.id !== stageId);
    saveToStorage(KEYS.STAGES, filtered);
  },

  reorderStages: (topicId: string, orderedStageIds: string[]): void => {
    const allStages = loadFromStorage<Stage[]>(KEYS.STAGES, []);
    orderedStageIds.forEach((id, idx) => {
      const stage = allStages.find(s => s.id === id);
      if (stage) {
        stage.stageNumber = idx + 1;
        stage.updatedAt = new Date().toISOString();
      }
    });
    saveToStorage(KEYS.STAGES, allStages);
  },

  getStageSettings: (): StageSettings => {
    return loadFromStorage<StageSettings>(KEYS.STAGE_SETTINGS, { sequentialLockEnabled: true });
  },

  updateStageSettings: (settings: Partial<StageSettings>): void => {
    const current = db.getStageSettings();
    saveToStorage(KEYS.STAGE_SETTINGS, { ...current, ...settings });
  },

  getStudentStageProgress: (userId: string, courseId: CourseId): StudentStageProgress => {
    const allProgress = loadFromStorage<StudentStageProgress[]>(KEYS.STAGE_PROGRESS, []);
    let userProgress = allProgress.find(p => p.userId === userId && p.courseId === courseId);
    if (!userProgress) {
      userProgress = {
        userId,
        courseId,
        completedStageIds: [],
        updatedAt: new Date().toISOString()
      };
    }
    return userProgress;
  },

  markStageCompleted: (userId: string, courseId: CourseId, stageId: string): { success: boolean; progress: StudentStageProgress } => {
    const allProgress = loadFromStorage<StudentStageProgress[]>(KEYS.STAGE_PROGRESS, []);
    let userProgress = allProgress.find(p => p.userId === userId && p.courseId === courseId);
    if (!userProgress) {
      userProgress = {
        userId,
        courseId,
        completedStageIds: [stageId],
        lastVisitedStageId: stageId,
        updatedAt: new Date().toISOString()
      };
      allProgress.push(userProgress);
    } else {
      if (!userProgress.completedStageIds.includes(stageId)) {
        userProgress.completedStageIds.push(stageId);
      }
      userProgress.lastVisitedStageId = stageId;
      userProgress.updatedAt = new Date().toISOString();
    }
    saveToStorage(KEYS.STAGE_PROGRESS, allProgress);
    return { success: true, progress: userProgress };
  },

  isStageUnlocked: (userId: string, courseId: CourseId, stage: Stage, allTopicStages: Stage[]): boolean => {
    const settings = db.getStageSettings();
    if (!settings.sequentialLockEnabled) return true; // sequential lock disabled by admin
    if (stage.forceUnlocked) return true; // admin unlocked specific stage

    const progress = db.getStudentStageProgress(userId, courseId);
    if (progress.completedStageIds.includes(stage.id)) return true;

    const stageRecords =
      loadFromStorage<Record<string, StageProgressRecord[]>>(KEYS.STAGE_RECORDS, {})[userId] || [];
    const isStageAttemptedOrCompleted = (sid: string) =>
      progress.completedStageIds.includes(sid) ||
      stageRecords.some(
        (rec) => rec.stageId === sid && (rec.attemptsCount >= 1 || rec.status === 'COMPLETED')
      );

    // Enforce Topic-to-Topic unlocking within a Unit:
    // Topic N (order > 1) requires all stages of Topic N-1 in that unit to be completed/attempted
    const units = db.getUnits(courseId);
    const parentUnit = units.find(u => u.id === stage.unitId);
    if (parentUnit && parentUnit.topics.length > 0) {
      const sortedTopics = [...parentUnit.topics].sort((a, b) => a.order - b.order);
      const tIdx = sortedTopics.findIndex(t => t.id === stage.topicId);
      if (tIdx > 0) {
        const prevTopic = sortedTopics[tIdx - 1];
        const prevTopicStages = db.getStages(prevTopic.id).filter(s => s.published);
        if (
          prevTopicStages.length > 0 &&
          !prevTopicStages.every(ps => isStageAttemptedOrCompleted(ps.id))
        ) {
          return false;
        }
      }
    }

    // Stage 1 of an unlocked topic is unlocked
    if (stage.stageNumber === 1) return true;

    // Check if the immediately preceding stage in this topic is completed/attempted
    const sorted = [...allTopicStages].sort((a, b) => a.stageNumber - b.stageNumber);
    const stageIdx = sorted.findIndex(s => s.id === stage.id);
    if (stageIdx <= 0) return true;

    const prevStage = sorted[stageIdx - 1];
    return isStageAttemptedOrCompleted(prevStage.id);
  },

  getTopicStageStats: (topicId: string, userId: string, courseId: CourseId): { total: number; completed: number; percent: number } => {
    const stages = db.getStages(topicId).filter(s => s.published);
    if (stages.length === 0) return { total: 0, completed: 0, percent: 0 };
    const progress = db.getStudentStageProgress(userId, courseId);
    const completed = stages.filter(s => progress.completedStageIds.includes(s.id)).length;
    const percent = Math.round((completed / stages.length) * 100);
    return { total: stages.length, completed, percent };
  },

  // ================= UNIT 1 GAMIFIED XP, RECORDS & BADGES =================
  getUnit1StageRecord: (userId: string, stageId: string): StageProgressRecord | undefined => {
    const all = loadFromStorage<Record<string, StageProgressRecord[]>>(KEYS.STAGE_RECORDS, {});
    return (all[userId] || []).find(r => r.stageId === stageId);
  },

  upsertUnit1StageRecord: (userId: string, rec: StageProgressRecord): void => {
    const all = loadFromStorage<Record<string, StageProgressRecord[]>>(KEYS.STAGE_RECORDS, {});
    const userList = all[userId] || [];
    const idx = userList.findIndex(r => r.stageId === rec.stageId);
    if (idx >= 0) userList[idx] = rec;
    else userList.push(rec);
    all[userId] = userList;
    saveToStorage(KEYS.STAGE_RECORDS, all);
  },

  getUnit1TotalXp: (userId: string): number => {
    const map = loadFromStorage<Record<string, number>>(KEYS.TOTAL_XP, {});
    return Number(map[userId] || 0);
  },

  getUnit1Badges: (userId: string): StudentBadge[] => {
    const map = loadFromStorage<Record<string, StudentBadge[]>>(KEYS.BADGES, {});
    return map[userId] || [];
  },

  saveUnit1BossAnswers: (
    userId: string,
    stageId: string,
    answers: Record<string, string | number>
  ): void => {
    const all = loadFromStorage<Record<string, StageProgressRecord[]>>(KEYS.STAGE_RECORDS, {});
    const userList = all[userId] || [];
    const idx = userList.findIndex(r => r.stageId === stageId);
    if (idx >= 0) {
      if (userList[idx].bossAnswers && Object.keys(userList[idx].bossAnswers || {}).length > 0) {
        return; // Preserve first-attempt answers permanently
      }
      userList[idx] = { ...userList[idx], bossAnswers: answers };
      all[userId] = userList;
      saveToStorage(KEYS.STAGE_RECORDS, all);
    }
  },

  recordUnit1SectionLocally: (
    userId: string,
    courseId: CourseId,
    unitId: string,
    topicId: string,
    stageId: string,
    activityKey: StageActivityKey,
    score: number,
    maxScore: number,
    passed: boolean,
    xpPerStage: number = 100,
    bossAnswers?: Record<string, string | number>
  ): { awardedXp: number; totalXp: number; stageRecord: StageProgressRecord } => {
    const existing = db.getUnit1StageRecord(userId, stageId);
    if (activityKey === 'boss' && existing && (existing.attemptsCount >= 1 || existing.status === 'COMPLETED')) {
      return {
        awardedXp: 0,
        totalXp: db.getUnit1TotalXp(userId),
        stageRecord: existing,
      };
    }

    const completedSections: StageActivityKey[] = existing ? [...existing.completedSections] : [];
    let awardedXp = 0;
    const sectionXp = Math.max(5, Math.floor(xpPerStage / 5));

    if (passed && !completedSections.includes(activityKey)) {
      completedSections.push(activityKey);
      awardedXp = sectionXp;
    }

    const now = new Date().toISOString();
    const nextStatus: StageProgressRecord['status'] =
      existing?.status === 'COMPLETED'
        ? 'COMPLETED'
        : activityKey === 'boss' && passed
          ? 'COMPLETED'
          : 'IN_PROGRESS';

    const stageRecord: StageProgressRecord = {
      userId,
      courseId,
      unitId,
      topicId,
      stageId,
      status: nextStatus,
      completedSections,
      bossScore: activityKey === 'boss' ? score : (existing?.bossScore || 0),
      bossMaxScore: activityKey === 'boss' ? maxScore : (existing?.bossMaxScore || 0),
      attemptsCount: (existing?.attemptsCount || 0) + (activityKey === 'boss' ? 1 : 0),
      xpEarned: (existing?.xpEarned || 0) + awardedXp,
      bossAnswers:
        existing?.bossAnswers && Object.keys(existing.bossAnswers).length > 0
          ? existing.bossAnswers
          : bossAnswers,
      completedAt: existing?.completedAt || (nextStatus === 'COMPLETED' ? now : null),
      updatedAt: now,
    };

    db.upsertUnit1StageRecord(userId, stageRecord);
    if (nextStatus === 'COMPLETED') {
      db.markStageCompleted(userId, courseId, stageId);
    }

    const xpMap = loadFromStorage<Record<string, number>>(KEYS.TOTAL_XP, {});
    const totalXp = Number(xpMap[userId] || 0) + awardedXp;
    xpMap[userId] = totalXp;
    saveToStorage(KEYS.TOTAL_XP, xpMap);

    return { awardedXp, totalXp, stageRecord };
  },

  syncGamifiedStateFromServer: (
    userId: string,
    courseId: CourseId,
    remote: {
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
      badges: StudentBadge[];
      stageConfigs: Array<{
        stageId: string;
        passingPercent: number;
        xpPerStage: number;
        published: boolean;
        forceUnlocked: boolean;
        title?: string;
        subtitle?: string;
        customPayload?: Record<string, unknown>;
      }>;
      settings: { sequentialLockEnabled: boolean };
    }
  ): void => {
    const allRecs = loadFromStorage<Record<string, StageProgressRecord[]>>(KEYS.STAGE_RECORDS, {});
    const prevList = allRecs[userId] || [];
    const prevMap = new Map(prevList.map((r) => [r.stageId, r]));
    const otherCourseRecs = prevList.filter((r) => r.courseId !== courseId);
    allRecs[userId] = [
      ...otherCourseRecs,
      ...remote.stageProgress.map((sp) => ({
        ...sp,
        completedSections: sp.completedSections as StageActivityKey[],
        bossAnswers: prevMap.get(sp.stageId)?.bossAnswers,
      })),
    ];
    saveToStorage(KEYS.STAGE_RECORDS, allRecs);

    const xpMap = loadFromStorage<Record<string, number>>(KEYS.TOTAL_XP, {});
    xpMap[userId] = remote.totalXp;
    saveToStorage(KEYS.TOTAL_XP, xpMap);

    const bMap = loadFromStorage<Record<string, StudentBadge[]>>(KEYS.BADGES, {});
    bMap[userId] = remote.badges;
    saveToStorage(KEYS.BADGES, bMap);

    // Sync completed stage IDs into StudentStageProgress for UI lock/progress indicators
    remote.stageProgress
      .filter((sp) => sp.status === 'COMPLETED')
      .forEach((sp) => {
        db.markStageCompleted(userId, courseId, sp.stageId);
      });

    // Apply server stage configs & admin lesson/passing-mark edits
    if (remote.stageConfigs.length > 0) {
      const stages = loadFromStorage<Stage[]>(KEYS.STAGES, []);
      let changed = false;
      remote.stageConfigs.forEach((cfg) => {
        const s = stages.find((st) => st.id === cfg.stageId);
        if (s) {
          s.passingScorePercent = cfg.passingPercent;
          s.xpReward = cfg.xpPerStage;
          s.published = cfg.published;
          s.forceUnlocked = cfg.forceUnlocked;
          if (cfg.title) s.title = cfg.title;
          if (cfg.subtitle) s.subtitle = cfg.subtitle;
          if (cfg.customPayload) {
            s.content = { ...s.content, ...(cfg.customPayload as Partial<Stage['content']>) };
          }
          changed = true;
        }
      });
      if (changed) saveToStorage(KEYS.STAGES, stages);
    }

    if (remote.settings) {
      db.updateStageSettings(remote.settings);
    }
  }
};

// Initialize database schema on load
db.init();
