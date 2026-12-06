export type UserRole = 'STUDENT' | 'ADMIN';
export type CourseId = 'c' | 'cpp';

export interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  studentId?: string;
  rollNumber?: string;
  role: UserRole;
  avatarUrl?: string;
  bio?: string;
  status: 'ACTIVE' | 'INACTIVE';
  streakDays: number;
  lastActiveDate: string;
  enrolledCourses: CourseId[];
  hasPrivatePassword?: boolean;
  createdAt: string;
  updatedAt?: string;
}

export interface Course {
  id: CourseId;
  title: string;
  subtitle: string;
  description: string;
  badge: string;
  icon: string;
  accentColor: string;
  totalUnits: number;
  totalPracticals: number;
}

export interface TopicLineExplanation {
  line: string;
  explanation: string;
}

export interface TopicContent {
  definition: string;
  syntax?: string;
  codeSnippet?: string;
  lineByLineExplanation?: TopicLineExplanation[];
  keyConcepts: string[];
  commonMistakes?: string[];
  quickRevision: string[];
  practicalLink?: string;
}

export interface Topic {
  id: string;
  unitId: string;
  courseId: CourseId;
  order: number;
  title: string;
  summary: string;
  content: TopicContent;
}

export interface Unit {
  id: string;
  courseId: CourseId;
  unitNumber: number;
  title: string;
  description: string;
  estimatedHours: number;
  topics: Topic[];
  quizId: string;
  published: boolean;
}

export interface PracticalProgram {
  id: string;
  courseId: CourseId;
  category: string;
  title: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  problemStatement: string;
  sourceCode: string;
  explanation: string[];
  sampleInput: string;
  expectedOutput: string;
  keyConcepts: string[];
  published: boolean;
}

export interface QuizQuestion {
  id: string;
  question: string;
  codeSnippet?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Quiz {
  id: string;
  unitId: string;
  courseId: CourseId;
  unitTitle: string;
  title: string;
  passingScorePercent: number;
  questions: QuizQuestion[];
}

export interface QuizAttempt {
  id: string;
  userId: string;
  quizId: string;
  unitId: string;
  courseId: CourseId;
  score: number;
  totalQuestions: number;
  passed: boolean;
  completedAt: string;
}

export interface StudentProgress {
  userId: string;
  courseId: CourseId;
  completedTopicIds: string[];
  completedUnitIds: string[];
  completedPracticalIds: string[];
  lastVisitedTopicId?: string;
  lastVisitedUnitId?: string;
  lastVisitedCourseId?: CourseId;
  streakDays: number;
  lastActiveDate: string;
}

export interface Bookmark {
  id: string;
  userId: string;
  type: 'topic';
  itemId: string;
  itemTitle: string;
  courseId: CourseId;
  subtitle?: string;
  category?: string;
  createdAt: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  category: 'academic' | 'feature' | 'urgent' | 'tip';
  author: string;
  targetCourse: 'all' | 'c' | 'cpp';
  createdAt: string;
  isImportant?: boolean;
}

export interface ActivityLog {
  id: string;
  userId: string;
  userName: string;
  action: string;
  details: string;
  timestamp: string;
}

export interface ExecutionResult {
  stdout: string;
  stderr?: string;
  executionTimeMs?: number;
  exitCode: number;
}

// Stage Learning System Types
export interface StageLineExplanation {
  line: string;
  explanation: string;
}

export interface StageQuiz {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface SolvedExample {
  title: string;
  problem: string;
  dryRunSteps: string[];
  result: string;
  explanation?: string;
}

export interface ComparisonTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface ExamNotesSection {
  marks1Questions: Array<{ q: string; a: string; type?: 'definition' | 'syntax' | 'mcq' | 'true_false' }>;
  marks2Questions: Array<{ q: string; a: string }>;
  marks4Questions: Array<{ q: string; a: string; code?: string; dryRun?: string }>;
  marks6Questions: Array<{
    q: string;
    theory: string;
    algorithm: string[];
    sourceCode: string;
    sampleInput?: string;
    expectedOutput: string;
    explanation: string;
  }>;
}

export interface MockExamQuestion {
  id: string;
  question: string;
  codeSnippet?: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
  conceptCategory: string;
  marks: number;
}

export interface MockExamData {
  title: string;
  totalMarks: number;
  durationMinutes: number;
  questions: MockExamQuestion[];
}

export interface StageContent {
  explanation: string;
  definitions?: string[];
  syntax?: string;
  realLifeExample?: string;
  codeSnippet?: string;
  lineByLineExplanation?: StageLineExplanation[];
  expectedOutput?: string;
  pointsToRemember: string[];
  learningObjectives?: string[];
  terminology?: Array<{ term: string; definition: string }>;
  solvedExamples?: SolvedExample[];
  comparisonTables?: ComparisonTable[];
  commonMistakes?: string[];
  revisionNotes?: string[];
  examNotes?: ExamNotesSection;
  mockExam?: MockExamData;
}

export interface Stage {
  id: string; // e.g. "c-u1-t1-s1"
  topicId: string;
  unitId: string;
  courseId: CourseId;
  stageNumber: number;
  title: string;
  subtitle?: string;
  content: StageContent;
  quiz?: StageQuiz;
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface StudentStageProgress {
  userId: string;
  courseId: CourseId;
  completedStageIds: string[];
  lastVisitedStageId?: string;
  updatedAt: string;
}

export interface StageSettings {
  sequentialLockEnabled: boolean;
}

