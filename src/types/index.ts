export type UserRole = 'STUDENT' | 'ADMIN';
export type CourseId = 'c' | 'cpp';

export interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  studentId?: string;
  rollNumber?: string;
  division?: string;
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
  starterCode?: string;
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
  timeTakenSeconds?: number;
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

export interface StageStoryIntro {
  title: string;
  scenario: string;
  hookQuestion: string;
  missionGoal: string;
}

export interface StageTextbookNotes {
  sectionRef: string;
  definition: string;
  keyPoints: string[];
  accuracyNote?: string;
}

export interface StageVisualStep {
  label: string;
  detail: string;
  codeHighlight?: string;
  memoryState?: Record<string, string>;
  symbolShape?: 'oval' | 'parallelogram' | 'rectangle' | 'diamond' | 'circle' | 'arrow';
}

export interface StageVisualDemo {
  visualType:
    | 'algorithm-trace'
    | 'flowchart-svg'
    | 'c-timeline'
    | 'program-anatomy'
    | 'compile-pipeline'
    | 'charset-map'
    | 'token-breakdown'
    | 'constant-tree'
    | 'datatype-memory'
    | 'memory-boxes'
    | 'storage-scope';
  title: string;
  caption: string;
  steps: StageVisualStep[];
}

export type Unit1GameMode =
  | 'sequence'
  | 'flowchart-builder'
  | 'timeline'
  | 'matching'
  | 'memory-cards'
  | 'classify'
  | 'mistake-finder'
  | 'predict-output';

export interface StageGameConfig {
  mode: Unit1GameMode;
  title: string;
  instructions: string;
  timedSeconds?: number;
  // For 'sequence', 'timeline', 'flowchart-builder'
  sequenceItems?: Array<{
    id: string;
    label: string;
    detail?: string;
    shape?: 'oval' | 'parallelogram' | 'rectangle' | 'diamond' | 'circle' | 'arrow';
    branchHint?: string;
  }>;
  // For 'matching', 'memory-cards'
  pairs?: Array<{
    id: string;
    left: string;
    right: string;
    explanation: string;
  }>;
  // For 'classify'
  buckets?: Array<{ id: string; label: string; color?: string }>;
  classifyItems?: Array<{
    id: string;
    prompt: string;
    correctBucketId: string;
    explanation: string;
  }>;
  // For 'mistake-finder' & 'predict-output'
  challenges?: Array<{
    id: string;
    prompt: string;
    code: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  }>;
}

export interface StagePracticeQuestion {
  id: string;
  difficulty: 'Easy' | 'Medium' | 'Difficult';
  question: string;
  codeSnippet?: string;
  options: string[];
  correctIndex: number;
  hint: string;
  explanation: string;
}

export interface StageCodingLabConfig {
  title: string;
  challenge: string;
  starterCode: string;
  expectedOutput: string;
  stdin?: string;
  validationKeywords: string[];
  hints: string[];
}

export interface StageContent {
  storyIntro?: StageStoryIntro;
  textbookNotes?: StageTextbookNotes;
  visualDemo?: StageVisualDemo;
  gameConfig?: StageGameConfig;
  practiceQuestions?: StagePracticeQuestion[];
  codingLab?: StageCodingLabConfig;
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
  passingScorePercent?: number;
  xpReward?: number;
  forceUnlocked?: boolean;
  content: StageContent;
  quiz?: StageQuiz;
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

export type StageActivityKey = 'concept' | 'activity' | 'practice' | 'exam' | 'boss';

export interface StageProgressRecord {
  userId: string;
  courseId: CourseId;
  unitId: string;
  topicId: string;
  stageId: string;
  status: 'LOCKED' | 'UNLOCKED' | 'IN_PROGRESS' | 'COMPLETED';
  completedSections: StageActivityKey[];
  bossScore: number;
  bossMaxScore: number;
  attemptsCount: number;
  xpEarned: number;
  bossAnswers?: Record<string, string | number>;
  completedAt?: string | null;
  updatedAt: string;
}

export interface StudentBadge {
  id: string;
  badgeCode: string;
  title: string;
  description: string;
  icon: string;
  earnedAt: string;
}

export interface XpTransaction {
  id: string;
  courseId: CourseId;
  unitId: string;
  stageId: string;
  activityKey: string;
  xpAmount: number;
  reason: string;
  createdAt: string;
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

export interface ScheduledTestQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex?: number;
  marks: number;
  explanation?: string;
}

export interface TestQuestionBreakdown {
  questionId: string;
  question: string;
  options: string[];
  selectedIndex: number;
  correctIndex: number;
  isCorrect: boolean;
  marks: number;
  marksEarned: number;
  explanation?: string;
}

export interface TestSubmissionResult {
  id: string;
  testId: string;
  testTitle?: string;
  score: number;
  maxScore: number;
  correctCount: number;
  totalQuestions: number;
  percentage: number;
  timeTakenSeconds: number;
  submittedAt: string;
  breakdown: TestQuestionBreakdown[];
}

export interface ScheduledTest {
  id: string;
  title: string;
  description: string;
  targetDivision: string;
  questions: ScheduledTestQuestion[];
  startsAt: string;
  endsAt: string;
  durationMinutes: number;
  isActive: boolean;
  totalMarks: number;
  questionCount: number;
  submissionCount?: number;
  liveStatus?: 'LIVE' | 'SCHEDULED' | 'ENDED' | 'PAUSED';
  submission?: TestSubmissionResult | null;
  createdAt: string;
  updatedAt: string;
}

export interface TestAdminSubmissionRow {
  id: string;
  studentId: string;
  studentName: string;
  rollNumber: string;
  division: string;
  email: string;
  score: number;
  maxScore: number;
  correctCount: number;
  totalQuestions: number;
  percentage: number;
  timeTakenSeconds: number;
  submittedAt: string;
}

export type CourseMediaType = 'note' | 'video';
export type CourseMediaStorageProvider = 'supabase' | 'r2' | 'external';

export interface CourseMediaItem {
  id: string;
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
  createdAt?: string;
  updatedAt?: string;
}

export interface LeaderboardEntry {
  id: string;
  fullName: string;
  studentId: string;
  division: string;
  avatarUrl: string;
  streakDays: number;
  xp: number;
  completedStages: number;
  cStagesCompleted: number;
  cppStagesCompleted: number;
  badgesCount: number;
  testScore: number;
  testCorrect: number;
  testsTaken: number;
  quizCorrect: number;
  cQuizCorrect: number;
  cppQuizCorrect: number;
  correctAnswers: number;
  completedTopics: number;
  completedPracticals: number;
  cScore: number;
  cppScore: number;
  overallScore: number;
  isCurrentUser: boolean;
}


