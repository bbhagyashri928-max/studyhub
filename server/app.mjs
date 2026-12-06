import crypto from 'node:crypto';
import {
  SESSION_COOKIE_NAME,
  SESSION_TTL_MS,
  getSessionSecret,
  hashCredential,
  verifyCredential,
  generateSessionToken,
  hashToken,
  signSessionCookieValue,
  verifySessionCookieValue,
  parseCookies,
  buildSessionCookie,
} from './auth.mjs';
import {
  getDatabase,
  getDataDir,
  purgeExpiredSessions,
  sanitizeAdmin,
  sanitizeStudent,
} from './db.mjs';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sendJson(res, statusCode, payload, extraHeaders = {}) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    ...extraHeaders,
  });
  res.end(body);
}

function readJsonBody(req, maxBytes = 1024 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > maxBytes) {
        reject(new Error('PAYLOAD_TOO_LARGE'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      if (chunks.length === 0) {
        resolve({});
        return;
      }
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw.trim() ? JSON.parse(raw) : {});
      } catch {
        reject(new Error('INVALID_JSON'));
      }
    });
    req.on('error', reject);
  });
}

function syncStudentStreak(db, studentRow) {
  const today = new Date().toISOString().split('T')[0];
  if (studentRow.last_active_date === today) {
    return studentRow;
  }

  const lastDate = new Date(studentRow.last_active_date);
  const currDate = new Date(today);
  const diffDays = Math.round((currDate.getTime() - lastDate.getTime()) / (1000 * 3600 * 24));

  let nextStreak = studentRow.streak_days || 1;
  if (diffDays === 1) {
    nextStreak += 1;
  } else if (diffDays > 1 || Number.isNaN(diffDays)) {
    nextStreak = 1;
  }

  const now = new Date().toISOString();
  db.prepare(`
    UPDATE students
    SET streak_days = ?, last_active_date = ?, updated_at = ?
    WHERE id = ?
  `).run(nextStreak, today, now, studentRow.id);

  return db.prepare('SELECT * FROM students WHERE id = ?').get(studentRow.id);
}

function createSessionForUser(db, userId, role) {
  const secret = getSessionSecret(getDataDir());
  const rawToken = generateSessionToken();
  const tokenHash = hashToken(rawToken);
  const now = new Date();
  const expiresAt = new Date(now.getTime() + SESSION_TTL_MS).toISOString();

  db.prepare(`
    INSERT INTO sessions (token_hash, user_id, role, expires_at, created_at)
    VALUES (?, ?, ?, ?, ?)
  `).run(tokenHash, userId, role, expiresAt, now.toISOString());

  const cookieVal = signSessionCookieValue(rawToken, secret);
  return buildSessionCookie(cookieVal, Math.floor(SESSION_TTL_MS / 1000));
}

function authenticateRequest(req, db) {
  const secret = getSessionSecret(getDataDir());
  const cookies = parseCookies(req.headers.cookie);
  const rawCookieVal = cookies[SESSION_COOKIE_NAME];
  const rawToken = verifySessionCookieValue(rawCookieVal, secret);
  if (!rawToken) return null;

  const tokenHash = hashToken(rawToken);
  const session = db.prepare('SELECT * FROM sessions WHERE token_hash = ?').get(tokenHash);
  if (!session) return null;

  if (session.expires_at <= new Date().toISOString()) {
    db.prepare('DELETE FROM sessions WHERE token_hash = ?').run(tokenHash);
    return null;
  }

  if (session.role === 'ADMIN') {
    const admin = db.prepare('SELECT * FROM admin_accounts WHERE id = ?').get(session.user_id);
    if (!admin) {
      db.prepare('DELETE FROM sessions WHERE token_hash = ?').run(tokenHash);
      return null;
    }
    return { tokenHash, role: 'ADMIN', row: admin, user: sanitizeAdmin(admin) };
  }

  const student = db.prepare('SELECT * FROM students WHERE id = ?').get(session.user_id);
  if (!student || student.status !== 'ACTIVE') {
    db.prepare('DELETE FROM sessions WHERE token_hash = ?').run(tokenHash);
    return null;
  }
  return { tokenHash, role: 'STUDENT', row: student, user: sanitizeStudent(student) };
}

function requireAuth(req, res, db) {
  const auth = authenticateRequest(req, db);
  if (!auth) {
    const expiredCookie = buildSessionCookie('', 0);
    sendJson(res, 401, { message: 'Authentication required. Please log in.' }, { 'Set-Cookie': expiredCookie });
    return null;
  }
  return auth;
}

function requireAdmin(req, res, db) {
  const auth = requireAuth(req, res, db);
  if (!auth) return null;
  if (auth.role !== 'ADMIN') {
    sendJson(res, 403, { message: 'Access denied. Administrator privileges required.' });
    return null;
  }
  return auth;
}

export function createApiHandler() {
  const db = getDatabase();

  return async function handleApiRequest(req, res) {
    const urlObj = new URL(req.url || '/', 'http://localhost');
    const pathname = urlObj.pathname;
    const method = (req.method || 'GET').toUpperCase();

    if (!pathname.startsWith('/api/')) {
      return false;
    }

    purgeExpiredSessions(db);

    try {
      // ============================================================
      // 1. AUTHENTICATION ENDPOINTS
      // ============================================================

      if (pathname === '/api/auth/login' && method === 'POST') {
        const body = await readJsonBody(req);
        const email = String(body.email || '').trim().toLowerCase();
        const credential = String(body.credential ?? body.rollNumber ?? '').trim();

        if (!email || !credential) {
          sendJson(res, 400, { message: 'Email address and roll number are required.' });
          return true;
        }

        // Separate Admin Authentication Path
        const adminRow = db.prepare('SELECT * FROM admin_accounts WHERE email = ?').get(email);
        if (adminRow) {
          const validAdmin = verifyCredential(credential, adminRow.credential_hash, adminRow.credential_salt);
          if (!validAdmin) {
            sendJson(res, 401, { message: 'Invalid email or roll number. Please check your credentials.' });
            return true;
          }
          const cookie = createSessionForUser(db, adminRow.id, 'ADMIN');
          sendJson(res, 200, { user: sanitizeAdmin(adminRow) }, { 'Set-Cookie': cookie });
          return true;
        }

        // Student Authentication Path (Admin-created accounts only)
        const studentRow = db.prepare('SELECT * FROM students WHERE email = ?').get(email);
        if (!studentRow) {
          sendJson(res, 401, { message: 'Invalid email or roll number. Please check your credentials.' });
          return true;
        }

        const validCred = verifyCredential(credential, studentRow.credential_hash, studentRow.credential_salt);
        if (!validCred) {
          const msg = studentRow.has_private_password
            ? 'Invalid credentials. Please enter the private password you configured (or contact admin to reset access).'
            : 'Invalid email or roll number. Please check your credentials.';
          sendJson(res, 401, { message: msg });
          return true;
        }

        if (studentRow.status !== 'ACTIVE') {
          sendJson(res, 403, {
            message: 'Your account is currently inactive. Please contact the administrator.',
          });
          return true;
        }

        const updatedStudent = syncStudentStreak(db, studentRow);
        const cookie = createSessionForUser(db, updatedStudent.id, 'STUDENT');
        sendJson(res, 200, { user: sanitizeStudent(updatedStudent) }, { 'Set-Cookie': cookie });
        return true;
      }

      if (pathname === '/api/auth/me' && method === 'GET') {
        const auth = authenticateRequest(req, db);
        if (!auth) {
          sendJson(res, 401, { user: null }, { 'Set-Cookie': buildSessionCookie('', 0) });
          return true;
        }
        sendJson(res, 200, { user: auth.user });
        return true;
      }

      if (pathname === '/api/auth/logout' && method === 'POST') {
        const auth = authenticateRequest(req, db);
        if (auth) {
          db.prepare('DELETE FROM sessions WHERE token_hash = ?').run(auth.tokenHash);
        }
        sendJson(res, 200, { ok: true }, { 'Set-Cookie': buildSessionCookie('', 0) });
        return true;
      }

      if (pathname === '/api/auth/set-password' && method === 'POST') {
        const auth = requireAuth(req, res, db);
        if (!auth) return true;

        const body = await readJsonBody(req);
        const currentCredential = String(body.currentCredential || '').trim();
        const newPassword = String(body.newPassword || '').trim();

        if (!currentCredential || !newPassword) {
          sendJson(res, 400, { message: 'Current credential and new private password are required.' });
          return true;
        }

        if (newPassword.length < 6) {
          sendJson(res, 400, { message: 'New private password must be at least 6 characters long.' });
          return true;
        }

        if (auth.role === 'ADMIN') {
          const valid = verifyCredential(currentCredential, auth.row.credential_hash, auth.row.credential_salt);
          if (!valid) {
            sendJson(res, 400, { message: 'Current password is incorrect.' });
            return true;
          }
          const { hash, salt } = hashCredential(newPassword);
          db.prepare('UPDATE admin_accounts SET credential_hash = ?, credential_salt = ? WHERE id = ?').run(
            hash,
            salt,
            auth.row.id
          );
          const refreshed = db.prepare('SELECT * FROM admin_accounts WHERE id = ?').get(auth.row.id);
          sendJson(res, 200, {
            user: sanitizeAdmin(refreshed),
            message: 'Admin password updated successfully!',
          });
          return true;
        }

        const valid = verifyCredential(currentCredential, auth.row.credential_hash, auth.row.credential_salt);
        if (!valid) {
          sendJson(res, 400, {
            message: auth.row.has_private_password
              ? 'Current private password is incorrect.'
              : 'Entered roll number does not match your assigned credential.',
          });
          return true;
        }

        if (newPassword.toLowerCase() === String(auth.row.roll_number).trim().toLowerCase()) {
          sendJson(res, 400, {
            message: 'For your security, your private password cannot be identical to your roll number.',
          });
          return true;
        }

        const { hash, salt } = hashCredential(newPassword);
        const now = new Date().toISOString();
        db.prepare(`
          UPDATE students
          SET credential_hash = ?, credential_salt = ?, has_private_password = 1,
              reset_token_hash = NULL, reset_token_expires_at = NULL, updated_at = ?
          WHERE id = ?
        `).run(hash, salt, now, auth.row.id);

        const refreshed = db.prepare('SELECT * FROM students WHERE id = ?').get(auth.row.id);
        sendJson(res, 200, {
          user: sanitizeStudent(refreshed),
          message: 'Private password established successfully!',
        });
        return true;
      }

      if (pathname === '/api/auth/reset-password' && method === 'POST') {
        const body = await readJsonBody(req);
        const email = String(body.email || '').trim().toLowerCase();
        const resetCode = String(body.resetCode || '').trim().toUpperCase();
        const newPassword = String(body.newPassword || '').trim();

        if (!email || !resetCode || !newPassword) {
          sendJson(res, 400, { message: 'Email address, admin reset code, and new password are required.' });
          return true;
        }

        if (newPassword.length < 6) {
          sendJson(res, 400, { message: 'New private password must be at least 6 characters long.' });
          return true;
        }

        const student = db.prepare('SELECT * FROM students WHERE email = ?').get(email);
        if (!student || student.status !== 'ACTIVE' || !student.reset_token_hash || !student.reset_token_expires_at) {
          sendJson(res, 400, { message: 'Invalid or expired reset code. Please request a reset code from your admin.' });
          return true;
        }

        if (student.reset_token_expires_at <= new Date().toISOString()) {
          sendJson(res, 400, { message: 'Reset code has expired. Please request a new reset code from your admin.' });
          return true;
        }

        const [storedSalt, storedHash] = String(student.reset_token_hash).split(':');
        if (!verifyCredential(resetCode, storedHash, storedSalt)) {
          sendJson(res, 400, { message: 'Invalid or expired reset code. Please check with your administrator.' });
          return true;
        }

        if (newPassword.toLowerCase() === String(student.roll_number).trim().toLowerCase()) {
          sendJson(res, 400, { message: 'Private password cannot be the same as your roll number.' });
          return true;
        }

        const { hash, salt } = hashCredential(newPassword);
        const now = new Date().toISOString();
        db.prepare(`
          UPDATE students
          SET credential_hash = ?, credential_salt = ?, has_private_password = 1,
              reset_token_hash = NULL, reset_token_expires_at = NULL, updated_at = ?
          WHERE id = ?
        `).run(hash, salt, now, student.id);

        db.prepare('DELETE FROM sessions WHERE user_id = ?').run(student.id);
        sendJson(res, 200, { message: 'Private password reset successfully! You can now log in.' });
        return true;
      }

      if (pathname === '/api/auth/profile' && method === 'PATCH') {
        const auth = requireAuth(req, res, db);
        if (!auth) return true;

        const body = await readJsonBody(req);
        const fullName = body.fullName !== undefined ? String(body.fullName).trim() : auth.row.full_name;
        const bio = body.bio !== undefined ? String(body.bio).trim() : auth.row.bio || '';
        const avatarUrl = body.avatarUrl !== undefined ? String(body.avatarUrl).trim() : auth.row.avatar_url || '';

        if (!fullName) {
          sendJson(res, 400, { message: 'Full name cannot be empty.' });
          return true;
        }

        if (auth.role === 'ADMIN') {
          db.prepare('UPDATE admin_accounts SET full_name = ?, bio = ?, avatar_url = ? WHERE id = ?').run(
            fullName,
            bio,
            avatarUrl,
            auth.row.id
          );
          const refreshed = db.prepare('SELECT * FROM admin_accounts WHERE id = ?').get(auth.row.id);
          sendJson(res, 200, { user: sanitizeAdmin(refreshed) });
          return true;
        }

        const now = new Date().toISOString();
        db.prepare('UPDATE students SET full_name = ?, bio = ?, avatar_url = ?, updated_at = ? WHERE id = ?').run(
          fullName,
          bio,
          avatarUrl,
          now,
          auth.row.id
        );
        const refreshed = db.prepare('SELECT * FROM students WHERE id = ?').get(auth.row.id);
        sendJson(res, 200, { user: sanitizeStudent(refreshed) });
        return true;
      }

      // ============================================================
      // 2. ADMIN-ONLY ACCOUNT MANAGEMENT APIs
      // ============================================================

      if (pathname === '/api/admin/overview' && method === 'GET') {
        const admin = requireAdmin(req, res, db);
        if (!admin) return true;

        const totals = db
          .prepare(`
            SELECT
              COUNT(*) AS total,
              COALESCE(SUM(CASE WHEN status = 'ACTIVE' THEN 1 ELSE 0 END), 0) AS active,
              COALESCE(SUM(CASE WHEN status = 'INACTIVE' THEN 1 ELSE 0 END), 0) AS inactive
            FROM students
          `)
          .get();

        const recentRows = db
          .prepare('SELECT * FROM students ORDER BY datetime(created_at) DESC LIMIT 5')
          .all();

        sendJson(res, 200, {
          totalStudents: Number(totals?.total || 0),
          activeStudents: Number(totals?.active || 0),
          inactiveStudents: Number(totals?.inactive || 0),
          recentStudents: recentRows.map(sanitizeStudent),
        });
        return true;
      }

      if (pathname === '/api/admin/students' && method === 'GET') {
        const admin = requireAdmin(req, res, db);
        if (!admin) return true;

        const q = (urlObj.searchParams.get('q') || '').trim().toLowerCase();
        const status = (urlObj.searchParams.get('status') || '').trim().toUpperCase();

        let sql = 'SELECT * FROM students WHERE 1=1';
        const args = [];

        if (status === 'ACTIVE' || status === 'INACTIVE') {
          sql += ' AND status = ?';
          args.push(status);
        }

        if (q) {
          sql += ' AND (LOWER(full_name) LIKE ? OR LOWER(email) LIKE ? OR LOWER(roll_number) LIKE ?)';
          const pattern = `%${q}%`;
          args.push(pattern, pattern, pattern);
        }

        sql += ' ORDER BY datetime(created_at) DESC';
        const rows = db.prepare(sql).all(...args);
        sendJson(res, 200, { students: rows.map(sanitizeStudent) });
        return true;
      }

      if (pathname === '/api/admin/students' && method === 'POST') {
        const admin = requireAdmin(req, res, db);
        if (!admin) return true;

        const body = await readJsonBody(req);
        const fullName = String(body.fullName || '').trim();
        const email = String(body.email || '').trim().toLowerCase();
        const rollNumber = String(body.rollNumber || '').trim();
        const status = String(body.status || 'ACTIVE').trim().toUpperCase();

        if (!fullName || !email || !rollNumber) {
          sendJson(res, 400, { message: 'Full name, email address, and roll number are required.' });
          return true;
        }

        if (!EMAIL_REGEX.test(email)) {
          sendJson(res, 400, { message: 'Please enter a valid email address.' });
          return true;
        }

        if (status !== 'ACTIVE' && status !== 'INACTIVE') {
          sendJson(res, 400, { message: 'Account status must be ACTIVE or INACTIVE.' });
          return true;
        }

        // Prevent using the reserved admin email
        const existingAdmin = db.prepare('SELECT id FROM admin_accounts WHERE email = ?').get(email);
        if (existingAdmin) {
          sendJson(res, 409, { message: 'This email address is reserved and cannot be used for a student account.' });
          return true;
        }

        const dupEmail = db.prepare('SELECT id FROM students WHERE email = ?').get(email);
        if (dupEmail) {
          sendJson(res, 409, { message: 'A student account with this email address already exists.' });
          return true;
        }

        const dupRoll = db.prepare('SELECT id FROM students WHERE roll_number = ?').get(rollNumber);
        if (dupRoll) {
          sendJson(res, 409, { message: 'A student account with this roll number already exists.' });
          return true;
        }

        const id = `stu-${crypto.randomUUID()}`;
        const now = new Date().toISOString();
        const today = now.split('T')[0];
        const { hash, salt } = hashCredential(rollNumber);

        try {
          db.prepare(`
            INSERT INTO students (
              id, full_name, email, roll_number, status,
              credential_hash, credential_salt, has_private_password,
              avatar_url, bio, streak_days, last_active_date,
              enrolled_courses, created_by_admin_id, created_at, updated_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, 0, ?, ?, 1, ?, '["c","cpp"]', ?, ?, ?)
          `).run(
            id,
            fullName,
            email,
            rollNumber,
            status,
            hash,
            salt,
            '',
            'Student enrolled in CodeViva C & C++ Academy.',
            today,
            admin.row.id,
            now,
            now
          );

          for (const courseId of ['c', 'cpp']) {
            db.prepare(`
              INSERT INTO student_progress (
                user_id, course_id, completed_topic_ids, completed_unit_ids, completed_practical_ids,
                streak_days, last_active_date, updated_at
              ) VALUES (?, ?, '[]', '[]', '[]', 1, ?, ?)
            `).run(id, courseId, today, now);
          }
        } catch (err) {
          if (String(err?.message || '').includes('UNIQUE')) {
            sendJson(res, 409, { message: 'Duplicate email address or roll number detected.' });
            return true;
          }
          throw err;
        }

        const created = db.prepare('SELECT * FROM students WHERE id = ?').get(id);
        sendJson(res, 201, {
          student: sanitizeStudent(created),
          message: 'Student account created successfully!',
        });
        return true;
      }

      const studentMatch = pathname.match(/^\/api\/admin\/students\/([^/]+)$/);
      if (studentMatch && method === 'PATCH') {
        const admin = requireAdmin(req, res, db);
        if (!admin) return true;

        const studentId = decodeURIComponent(studentMatch[1]);
        const existing = db.prepare('SELECT * FROM students WHERE id = ?').get(studentId);
        if (!existing) {
          sendJson(res, 404, { message: 'Student account not found.' });
          return true;
        }

        const body = await readJsonBody(req);
        const fullName = body.fullName !== undefined ? String(body.fullName).trim() : existing.full_name;
        const email = body.email !== undefined ? String(body.email).trim().toLowerCase() : existing.email;
        const rollNumber = body.rollNumber !== undefined ? String(body.rollNumber).trim() : existing.roll_number;
        const status = body.status !== undefined ? String(body.status).trim().toUpperCase() : existing.status;

        if (!fullName || !email || !rollNumber) {
          sendJson(res, 400, { message: 'Full name, email address, and roll number are required.' });
          return true;
        }

        if (!EMAIL_REGEX.test(email)) {
          sendJson(res, 400, { message: 'Please enter a valid email address.' });
          return true;
        }

        if (status !== 'ACTIVE' && status !== 'INACTIVE') {
          sendJson(res, 400, { message: 'Status must be ACTIVE or INACTIVE.' });
          return true;
        }

        const reservedAdmin = db.prepare('SELECT id FROM admin_accounts WHERE email = ?').get(email);
        if (reservedAdmin) {
          sendJson(res, 409, { message: 'This email address is reserved.' });
          return true;
        }

        const dupEmail = db.prepare('SELECT id FROM students WHERE email = ? AND id != ?').get(email, studentId);
        if (dupEmail) {
          sendJson(res, 409, { message: 'Another student account already uses this email address.' });
          return true;
        }

        const dupRoll = db.prepare('SELECT id FROM students WHERE roll_number = ? AND id != ?').get(rollNumber, studentId);
        if (dupRoll) {
          sendJson(res, 409, { message: 'Another student account already uses this roll number.' });
          return true;
        }

        let credentialHash = existing.credential_hash;
        let credentialSalt = existing.credential_salt;
        if (rollNumber !== existing.roll_number && !existing.has_private_password) {
          const nextCred = hashCredential(rollNumber);
          credentialHash = nextCred.hash;
          credentialSalt = nextCred.salt;
        }

        const now = new Date().toISOString();
        db.prepare(`
          UPDATE students
          SET full_name = ?, email = ?, roll_number = ?, status = ?,
              credential_hash = ?, credential_salt = ?, updated_at = ?
          WHERE id = ?
        `).run(fullName, email, rollNumber, status, credentialHash, credentialSalt, now, studentId);

        if (status === 'INACTIVE') {
          db.prepare('DELETE FROM sessions WHERE user_id = ?').run(studentId);
        }

        const updated = db.prepare('SELECT * FROM students WHERE id = ?').get(studentId);
        sendJson(res, 200, {
          student: sanitizeStudent(updated),
          message: 'Student account updated successfully.',
        });
        return true;
      }

      if (studentMatch && method === 'DELETE') {
        const admin = requireAdmin(req, res, db);
        if (!admin) return true;

        const studentId = decodeURIComponent(studentMatch[1]);
        const existing = db.prepare('SELECT id FROM students WHERE id = ?').get(studentId);
        if (!existing) {
          sendJson(res, 404, { message: 'Student account not found.' });
          return true;
        }

        db.prepare('DELETE FROM sessions WHERE user_id = ?').run(studentId);
        db.prepare('DELETE FROM students WHERE id = ?').run(studentId);
        sendJson(res, 200, { ok: true, message: 'Student account deleted successfully.' });
        return true;
      }

      const resetMatch = pathname.match(/^\/api\/admin\/students\/([^/]+)\/reset-password$/);
      if (resetMatch && method === 'POST') {
        const admin = requireAdmin(req, res, db);
        if (!admin) return true;

        const studentId = decodeURIComponent(resetMatch[1]);
        const student = db.prepare('SELECT * FROM students WHERE id = ?').get(studentId);
        if (!student) {
          sendJson(res, 404, { message: 'Student account not found.' });
          return true;
        }

        const body = await readJsonBody(req);
        const mode = body.mode === 'roll-number' ? 'roll-number' : 'reset-code';
        const now = new Date().toISOString();

        if (mode === 'roll-number') {
          const { hash, salt } = hashCredential(student.roll_number);
          db.prepare(`
            UPDATE students
            SET credential_hash = ?, credential_salt = ?, has_private_password = 0,
                reset_token_hash = NULL, reset_token_expires_at = NULL, updated_at = ?
            WHERE id = ?
          `).run(hash, salt, now, studentId);
          db.prepare('DELETE FROM sessions WHERE user_id = ?').run(studentId);

          const updated = db.prepare('SELECT * FROM students WHERE id = ?').get(studentId);
          sendJson(res, 200, {
            student: sanitizeStudent(updated),
            message: 'Account credential reset to assigned Roll Number.',
          });
          return true;
        }

        // Generate secure 8-character one-time reset code
        const resetCode = crypto.randomBytes(4).toString('hex').toUpperCase();
        const { hash, salt } = hashCredential(resetCode);
        const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();

        db.prepare(`
          UPDATE students
          SET reset_token_hash = ?, reset_token_expires_at = ?, updated_at = ?
          WHERE id = ?
        `).run(`${salt}:${hash}`, expiresAt, now, studentId);

        sendJson(res, 200, {
          resetCode,
          expiresAt,
          message: 'One-time password reset code generated (valid 24 hours).',
        });
        return true;
      }

      // ============================================================
      // 3. AUTHENTICATED STUDENT PROGRESS SYNC APIs
      // ============================================================

      if (pathname === '/api/student/progress' && method === 'GET') {
        const auth = requireAuth(req, res, db);
        if (!auth) return true;
        if (auth.role !== 'STUDENT') {
          sendJson(res, 200, { progress: [], quizAttempts: [] });
          return true;
        }

        const rows = db.prepare('SELECT * FROM student_progress WHERE user_id = ?').all(auth.user.id);
        const attempts = db
          .prepare('SELECT * FROM quiz_attempts WHERE user_id = ? ORDER BY datetime(completed_at) DESC')
          .all(auth.user.id);

        const progress = rows.map((r) => ({
          userId: r.user_id,
          courseId: r.course_id,
          completedTopicIds: JSON.parse(r.completed_topic_ids || '[]'),
          completedUnitIds: JSON.parse(r.completed_unit_ids || '[]'),
          completedPracticalIds: JSON.parse(r.completed_practical_ids || '[]'),
          lastVisitedTopicId: r.last_visited_topic_id || undefined,
          lastVisitedUnitId: r.last_visited_unit_id || undefined,
          lastVisitedCourseId: r.last_visited_course_id || undefined,
          streakDays: r.streak_days,
          lastActiveDate: r.last_active_date,
        }));

        sendJson(res, 200, {
          progress,
          quizAttempts: attempts.map((a) => ({
            id: a.id,
            userId: a.user_id,
            quizId: a.quiz_id,
            unitId: a.unit_id,
            courseId: a.course_id,
            score: a.score,
            totalQuestions: a.total_questions,
            passed: Boolean(a.passed),
            completedAt: a.completed_at,
          })),
        });
        return true;
      }

      const progressMatch = pathname.match(/^\/api\/student\/progress\/(c|cpp)$/);
      if (progressMatch && method === 'PUT') {
        const auth = requireAuth(req, res, db);
        if (!auth) return true;
        if (auth.role !== 'STUDENT') {
          sendJson(res, 403, { message: 'Only student accounts store learning progress.' });
          return true;
        }

        const courseId = progressMatch[1];
        const body = await readJsonBody(req);
        const now = new Date().toISOString();
        const today = now.split('T')[0];

        db.prepare(`
          INSERT INTO student_progress (
            user_id, course_id, completed_topic_ids, completed_unit_ids, completed_practical_ids,
            last_visited_topic_id, last_visited_unit_id, last_visited_course_id,
            streak_days, last_active_date, updated_at
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
          ON CONFLICT(user_id, course_id) DO UPDATE SET
            completed_topic_ids = excluded.completed_topic_ids,
            completed_unit_ids = excluded.completed_unit_ids,
            completed_practical_ids = excluded.completed_practical_ids,
            last_visited_topic_id = excluded.last_visited_topic_id,
            last_visited_unit_id = excluded.last_visited_unit_id,
            last_visited_course_id = excluded.last_visited_course_id,
            streak_days = excluded.streak_days,
            last_active_date = excluded.last_active_date,
            updated_at = excluded.updated_at
        `).run(
          auth.user.id,
          courseId,
          JSON.stringify(Array.isArray(body.completedTopicIds) ? body.completedTopicIds : []),
          JSON.stringify(Array.isArray(body.completedUnitIds) ? body.completedUnitIds : []),
          JSON.stringify(Array.isArray(body.completedPracticalIds) ? body.completedPracticalIds : []),
          body.lastVisitedTopicId || null,
          body.lastVisitedUnitId || null,
          body.lastVisitedCourseId || null,
          Number(body.streakDays || auth.user.streakDays || 1),
          body.lastActiveDate || today,
          now
        );

        sendJson(res, 200, { ok: true });
        return true;
      }

      if (pathname === '/api/student/quiz-attempt' && method === 'POST') {
        const auth = requireAuth(req, res, db);
        if (!auth) return true;
        if (auth.role !== 'STUDENT') {
          sendJson(res, 403, { message: 'Only student accounts record quiz attempts.' });
          return true;
        }

        const body = await readJsonBody(req);
        const id = `qa-${crypto.randomUUID()}`;
        const completedAt = new Date().toISOString();
        const courseId = body.courseId === 'cpp' ? 'cpp' : 'c';

        db.prepare(`
          INSERT INTO quiz_attempts (id, user_id, quiz_id, unit_id, course_id, score, total_questions, passed, completed_at)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        `).run(
          id,
          auth.user.id,
          String(body.quizId || ''),
          String(body.unitId || ''),
          courseId,
          Number(body.score || 0),
          Number(body.totalQuestions || 0),
          body.passed ? 1 : 0,
          completedAt
        );

        sendJson(res, 201, { ok: true, id });
        return true;
      }

      sendJson(res, 404, { message: 'API route not found.' });
      return true;
    } catch (err) {
      if (err?.message === 'INVALID_JSON') {
        sendJson(res, 400, { message: 'Invalid JSON request body.' });
        return true;
      }
      if (err?.message === 'PAYLOAD_TOO_LARGE') {
        sendJson(res, 413, { message: 'Request payload is too large.' });
        return true;
      }
      console.error('[CodeViva API Error]', err);
      sendJson(res, 500, { message: 'Internal server error.' });
      return true;
    }
  };
}
