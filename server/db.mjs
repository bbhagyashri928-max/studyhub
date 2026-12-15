import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { hashCredential } from './auth.mjs';

let dbInstance = null;

export function getDataDir() {
  return process.env.CODEVIVA_DATA_DIR
    ? path.resolve(process.env.CODEVIVA_DATA_DIR)
    : path.resolve(process.cwd(), 'data');
}

export function resetDatabaseForTests() {
  if (dbInstance) {
    try {
      dbInstance.close();
    } catch {
      // ignore close errors
    }
    dbInstance = null;
  }
}

export function getDatabase() {
  if (dbInstance) return dbInstance;

  const dataDir = getDataDir();
  fs.mkdirSync(dataDir, { recursive: true });
  const dbPath = path.join(dataDir, 'codeviva.sqlite');

  const db = new DatabaseSync(dbPath);
  db.exec('PRAGMA journal_mode = WAL;');
  db.exec('PRAGMA foreign_keys = ON;');

  db.exec(`
    CREATE TABLE IF NOT EXISTS admin_accounts (
      id TEXT PRIMARY KEY,
      email TEXT NOT NULL UNIQUE COLLATE NOCASE,
      full_name TEXT NOT NULL,
      credential_hash TEXT NOT NULL,
      credential_salt TEXT NOT NULL,
      avatar_url TEXT,
      bio TEXT,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS students (
      id TEXT PRIMARY KEY,
      full_name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE COLLATE NOCASE,
      roll_number TEXT NOT NULL UNIQUE COLLATE NOCASE,
      division TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'ACTIVE' CHECK(status IN ('ACTIVE', 'INACTIVE')),
      credential_hash TEXT NOT NULL,
      credential_salt TEXT NOT NULL,
      has_private_password INTEGER NOT NULL DEFAULT 0,
      reset_token_hash TEXT,
      reset_token_expires_at TEXT,
      avatar_url TEXT,
      bio TEXT,
      streak_days INTEGER NOT NULL DEFAULT 1,
      last_active_date TEXT NOT NULL,
      enrolled_courses TEXT NOT NULL DEFAULT '["c","cpp"]',
      created_by_admin_id TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS sessions (
      token_hash TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      role TEXT NOT NULL CHECK(role IN ('STUDENT', 'ADMIN')),
      expires_at TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS student_progress (
      user_id TEXT NOT NULL,
      course_id TEXT NOT NULL CHECK(course_id IN ('c', 'cpp')),
      completed_topic_ids TEXT NOT NULL DEFAULT '[]',
      completed_unit_ids TEXT NOT NULL DEFAULT '[]',
      completed_practical_ids TEXT NOT NULL DEFAULT '[]',
      last_visited_topic_id TEXT,
      last_visited_unit_id TEXT,
      last_visited_course_id TEXT,
      streak_days INTEGER NOT NULL DEFAULT 1,
      last_active_date TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      PRIMARY KEY (user_id, course_id),
      FOREIGN KEY (user_id) REFERENCES students(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS quiz_attempts (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      quiz_id TEXT NOT NULL,
      unit_id TEXT NOT NULL,
      course_id TEXT NOT NULL CHECK(course_id IN ('c', 'cpp')),
      score INTEGER NOT NULL,
      total_questions INTEGER NOT NULL,
      passed INTEGER NOT NULL,
      time_taken_seconds INTEGER NOT NULL DEFAULT 0,
      completed_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES students(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS stage_progress (
      user_id TEXT NOT NULL,
      course_id TEXT NOT NULL CHECK(course_id IN ('c', 'cpp')),
      unit_id TEXT NOT NULL,
      topic_id TEXT NOT NULL,
      stage_id TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'UNLOCKED' CHECK(status IN ('LOCKED', 'UNLOCKED', 'IN_PROGRESS', 'COMPLETED')),
      completed_sections TEXT NOT NULL DEFAULT '[]',
      boss_score INTEGER NOT NULL DEFAULT 0,
      boss_max_score INTEGER NOT NULL DEFAULT 0,
      attempts_count INTEGER NOT NULL DEFAULT 0,
      xp_earned INTEGER NOT NULL DEFAULT 0,
      completed_at TEXT,
      updated_at TEXT NOT NULL,
      PRIMARY KEY (user_id, course_id, stage_id),
      FOREIGN KEY (user_id) REFERENCES students(id) ON DELETE CASCADE
    );

    CREATE INDEX IF NOT EXISTS idx_stage_progress_user_unit
      ON stage_progress (user_id, unit_id);

    CREATE TABLE IF NOT EXISTS xp_transactions (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      course_id TEXT NOT NULL CHECK(course_id IN ('c', 'cpp')),
      unit_id TEXT NOT NULL,
      stage_id TEXT NOT NULL,
      activity_key TEXT NOT NULL CHECK(activity_key IN ('concept', 'activity', 'practice', 'exam', 'boss', 'topic_bonus', 'unit_bonus')),
      xp_amount INTEGER NOT NULL,
      reason TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES students(id) ON DELETE CASCADE
    );

    CREATE UNIQUE INDEX IF NOT EXISTS idx_xp_transactions_unique
      ON xp_transactions (user_id, stage_id, activity_key);

    CREATE TABLE IF NOT EXISTS student_badges (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      badge_code TEXT NOT NULL,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      icon TEXT NOT NULL DEFAULT '🏆',
      earned_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES students(id) ON DELETE CASCADE
    );

    CREATE UNIQUE INDEX IF NOT EXISTS idx_student_badges_unique
      ON student_badges (user_id, badge_code);

    CREATE TABLE IF NOT EXISTS stage_configs (
      stage_id TEXT PRIMARY KEY,
      topic_id TEXT NOT NULL,
      unit_id TEXT NOT NULL,
      course_id TEXT NOT NULL CHECK(course_id IN ('c', 'cpp')),
      stage_number INTEGER NOT NULL DEFAULT 1,
      title TEXT NOT NULL DEFAULT '',
      subtitle TEXT NOT NULL DEFAULT '',
      passing_percent INTEGER NOT NULL DEFAULT 60,
      xp_per_stage INTEGER NOT NULL DEFAULT 100,
      published INTEGER NOT NULL DEFAULT 1,
      force_unlocked INTEGER NOT NULL DEFAULT 0,
      custom_payload TEXT,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS learning_settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    INSERT OR IGNORE INTO learning_settings (key, value, updated_at)
    VALUES ('stage_lock', '{"sequentialLockEnabled":true}', datetime('now'));

    CREATE TABLE IF NOT EXISTS scheduled_tests (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      description TEXT NOT NULL DEFAULT '',
      target_division TEXT NOT NULL DEFAULT 'all',
      questions_json TEXT NOT NULL DEFAULT '[]',
      starts_at TEXT NOT NULL,
      ends_at TEXT NOT NULL,
      duration_minutes INTEGER NOT NULL DEFAULT 15,
      is_active INTEGER NOT NULL DEFAULT 1,
      created_by_admin_id TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS test_submissions (
      id TEXT PRIMARY KEY,
      test_id TEXT NOT NULL,
      user_id TEXT NOT NULL,
      answers_json TEXT NOT NULL DEFAULT '{}',
      score INTEGER NOT NULL DEFAULT 0,
      max_score INTEGER NOT NULL DEFAULT 0,
      correct_count INTEGER NOT NULL DEFAULT 0,
      total_questions INTEGER NOT NULL DEFAULT 0,
      time_taken_seconds INTEGER NOT NULL DEFAULT 0,
      submitted_at TEXT NOT NULL,
      UNIQUE (test_id, user_id),
      FOREIGN KEY (test_id) REFERENCES scheduled_tests(id) ON DELETE CASCADE,
      FOREIGN KEY (user_id) REFERENCES students(id) ON DELETE CASCADE
    );

    CREATE INDEX IF NOT EXISTS idx_test_submissions_test_id
      ON test_submissions (test_id);
  `);

  seedDefaultAdmin(db);
  ensureStudentDivisionColumn(db);
  ensureQuizAttemptTimeColumn(db);
  purgeExpiredSessions(db);

  dbInstance = db;
  return dbInstance;
}

function ensureQuizAttemptTimeColumn(db) {
  try {
    const cols = db.prepare('PRAGMA table_info(quiz_attempts)').all();
    const hasTimeCol = cols.some((col) => col.name === 'time_taken_seconds');
    if (!hasTimeCol) {
      db.exec('ALTER TABLE quiz_attempts ADD COLUMN time_taken_seconds INTEGER NOT NULL DEFAULT 0;');
    }
  } catch {
    // ignore if table missing
  }
}

function ensureStudentDivisionColumn(db) {
  try {
    const cols = db.prepare('PRAGMA table_info(students)').all();
    const hasDivision = cols.some((col) => col.name === 'division');
    if (!hasDivision) {
      db.exec("ALTER TABLE students ADD COLUMN division TEXT NOT NULL DEFAULT '';");
    }
  } catch {
    // ignore if table missing
  }
}

function seedDefaultAdmin(db) {
  const adminEmail = (process.env.CODEVIVA_ADMIN_EMAIL || 'admin2026@gmail.com').trim().toLowerCase();
  const adminCode = process.env.CODEVIVA_ADMIN_CODE || '2026';
  const hasExplicitEnv = Boolean(process.env.CODEVIVA_ADMIN_EMAIL || process.env.CODEVIVA_ADMIN_CODE);

  const byId = db.prepare('SELECT id, email FROM admin_accounts WHERE id = ?').get('admin-primary-2026');
  if (!byId) {
    const existingByEmail = db.prepare('SELECT id FROM admin_accounts WHERE email = ?').get(adminEmail);
    if (!existingByEmail) {
      const { hash, salt } = hashCredential(adminCode);
      db.prepare(`
        INSERT INTO admin_accounts (id, email, full_name, credential_hash, credential_salt, avatar_url, bio, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        'admin-primary-2026',
        adminEmail,
        'CodeViva Administrator',
        hash,
        salt,
        '',
        'System Administrator for CodeViva C & C++ Academy.',
        new Date().toISOString()
      );
    }
    return;
  }

  if (hasExplicitEnv) {
    const { hash, salt } = hashCredential(adminCode);
    db.prepare(`
      UPDATE admin_accounts
      SET email = ?, credential_hash = ?, credential_salt = ?
      WHERE id = ?
    `).run(adminEmail, hash, salt, 'admin-primary-2026');
  }
}

export function purgeExpiredSessions(db) {
  try {
    db.prepare('DELETE FROM sessions WHERE expires_at <= ?').run(new Date().toISOString());
  } catch {
    // ignore cleanup failures
  }
}

export function sanitizeAdmin(row) {
  if (!row) return null;
  const today = new Date().toISOString().split('T')[0];
  return {
    id: row.id,
    email: row.email,
    fullName: row.full_name,
    role: 'ADMIN',
    avatarUrl: row.avatar_url || '',
    bio: row.bio || 'System Administrator',
    status: 'ACTIVE',
    streakDays: 1,
    lastActiveDate: today,
    enrolledCourses: ['c', 'cpp'],
    hasPrivatePassword: true,
    createdAt: row.created_at,
  };
}

export function sanitizeStudent(row) {
  if (!row) return null;
  let enrolledCourses = ['c', 'cpp'];
  try {
    const parsed = JSON.parse(row.enrolled_courses || '["c","cpp"]');
    if (Array.isArray(parsed)) enrolledCourses = parsed;
  } catch {
    enrolledCourses = ['c', 'cpp'];
  }

  return {
    id: row.id,
    email: row.email,
    fullName: row.full_name,
    studentId: row.roll_number,
    rollNumber: row.roll_number,
    division: row.division || '',
    role: 'STUDENT',
    avatarUrl: row.avatar_url || '',
    bio: row.bio || '',
    status: row.status,
    streakDays: row.streak_days || 1,
    lastActiveDate: row.last_active_date,
    enrolledCourses,
    hasPrivatePassword: Boolean(row.has_private_password),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}
