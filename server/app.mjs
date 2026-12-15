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

function requireStudent(req, res, db) {
  const auth = requireAuth(req, res, db);
  if (!auth) return null;
  if (auth.role !== 'STUDENT') {
    sendJson(res, 403, { message: 'Student account required.' });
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
        const division = (urlObj.searchParams.get('division') || '').trim();

        let sql = 'SELECT * FROM students WHERE 1=1';
        const args = [];

        if (status === 'ACTIVE' || status === 'INACTIVE') {
          sql += ' AND status = ?';
          args.push(status);
        }

        if (division && division.toLowerCase() !== 'all') {
          sql += ' AND LOWER(COALESCE(division, \'\')) = LOWER(?)';
          args.push(division);
        }

        if (q) {
          sql += ' AND (LOWER(full_name) LIKE ? OR LOWER(email) LIKE ? OR LOWER(roll_number) LIKE ? OR LOWER(COALESCE(division, \'\')) LIKE ?)';
          const pattern = `%${q}%`;
          args.push(pattern, pattern, pattern, pattern);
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
        const division = String(body.division || '').trim();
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
              id, full_name, email, roll_number, division, status,
              credential_hash, credential_salt, has_private_password,
              avatar_url, bio, streak_days, last_active_date,
              enrolled_courses, created_by_admin_id, created_at, updated_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?, 1, ?, '["c","cpp"]', ?, ?, ?)
          `).run(
            id,
            fullName,
            email,
            rollNumber,
            division,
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
        const division = body.division !== undefined ? String(body.division).trim() : existing.division || '';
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
          SET full_name = ?, email = ?, roll_number = ?, division = ?, status = ?,
              credential_hash = ?, credential_salt = ?, updated_at = ?
          WHERE id = ?
        `).run(fullName, email, rollNumber, division, status, credentialHash, credentialSalt, now, studentId);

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
            timeTakenSeconds: Number(a.time_taken_seconds || 0),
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
        const timeTakenSeconds = Math.max(0, Math.round(Number(body.timeTakenSeconds || 0)));

        db.prepare(`
          INSERT INTO quiz_attempts (id, user_id, quiz_id, unit_id, course_id, score, total_questions, passed, time_taken_seconds, completed_at)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `).run(
          id,
          auth.user.id,
          String(body.quizId || ''),
          String(body.unitId || ''),
          courseId,
          Number(body.score || 0),
          Number(body.totalQuestions || 0),
          body.passed ? 1 : 0,
          timeTakenSeconds,
          completedAt
        );

        sendJson(res, 201, { ok: true, id });
        return true;
      }

      // ============================================================
      // 4. GAMIFIED STAGE PROGRESS, XP, BADGES, LEADERBOARD & ADMIN CONFIGS
      // ============================================================

      if (pathname === '/api/student/gamified-state' && method === 'GET') {
        const auth = requireAuth(req, res, db);
        if (!auth) return true;
        const courseId = urlObj.searchParams.get('courseId') === 'cpp' ? 'cpp' : 'c';

        const spRows = db.prepare('SELECT * FROM stage_progress WHERE user_id = ? AND course_id = ?').all(auth.user.id, courseId);
        const xpRow = db.prepare('SELECT COALESCE(SUM(xp_amount), 0) AS totalXp FROM xp_transactions WHERE user_id = ?').get(auth.user.id);
        const txRows = db.prepare('SELECT * FROM xp_transactions WHERE user_id = ? ORDER BY datetime(created_at) DESC LIMIT 100').all(auth.user.id);
        const badgeRows = db.prepare('SELECT * FROM student_badges WHERE user_id = ? ORDER BY datetime(earned_at) DESC').all(auth.user.id);
        const cfgRows = db.prepare('SELECT * FROM stage_configs WHERE course_id = ?').all(courseId);
        const lockRow = db.prepare("SELECT value FROM learning_settings WHERE key = 'stage_lock'").get();

        let parsedLock = { sequentialLockEnabled: true };
        try {
          if (lockRow?.value) parsedLock = JSON.parse(lockRow.value);
        } catch {
          parsedLock = { sequentialLockEnabled: true };
        }

        sendJson(res, 200, {
          ok: true,
          stageProgress: spRows.map((sp) => ({
            userId: sp.user_id,
            courseId: sp.course_id,
            unitId: sp.unit_id,
            topicId: sp.topic_id,
            stageId: sp.stage_id,
            status: sp.status,
            completedSections: JSON.parse(sp.completed_sections || '[]'),
            bossScore: sp.boss_score,
            bossMaxScore: sp.boss_max_score,
            attemptsCount: sp.attempts_count,
            xpEarned: sp.xp_earned,
            completedAt: sp.completed_at,
            updatedAt: sp.updated_at,
          })),
          totalXp: Number(xpRow?.totalXp || 0),
          xpTransactions: txRows.map((x) => ({
            id: x.id,
            courseId: x.course_id,
            unitId: x.unit_id,
            stageId: x.stage_id,
            activityKey: x.activity_key,
            xpAmount: x.xp_amount,
            reason: x.reason,
            createdAt: x.created_at,
          })),
          badges: badgeRows.map((b) => ({
            id: b.id,
            badgeCode: b.badge_code,
            title: b.title,
            description: b.description,
            icon: b.icon,
            earnedAt: b.earned_at,
          })),
          stageConfigs: cfgRows.map((sc) => ({
            stageId: sc.stage_id,
            topicId: sc.topic_id,
            unitId: sc.unit_id,
            courseId: sc.course_id,
            stageNumber: sc.stage_number,
            title: sc.title,
            subtitle: sc.subtitle,
            passingPercent: sc.passing_percent,
            xpPerStage: sc.xp_per_stage,
            published: Boolean(sc.published),
            forceUnlocked: Boolean(sc.force_unlocked),
            customPayload: sc.custom_payload ? JSON.parse(sc.custom_payload) : undefined,
            updatedAt: sc.updated_at,
          })),
          settings: parsedLock,
        });
        return true;
      }

      if (pathname === '/api/student/stage-activity' && method === 'POST') {
        const auth = requireAuth(req, res, db);
        if (!auth) return true;

        const body = await readJsonBody(req);
        const activityKey = String(body.activityKey || '');
        if (!['concept', 'activity', 'practice', 'exam', 'boss'].includes(activityKey)) {
          sendJson(res, 400, { ok: false, message: 'Invalid activity key.' });
          return true;
        }

        if (auth.role !== 'STUDENT') {
          sendJson(res, 200, {
            ok: true,
            passed: true,
            awardedXp: 0,
            alreadyClaimed: true,
            totalXp: 0,
            newBadges: [],
          });
          return true;
        }

        const courseId = body.courseId === 'cpp' ? 'cpp' : 'c';
        const unitId = String(body.unitId || 'c-unit-1');
        const topicId = String(body.topicId || '');
        const stageId = String(body.stageId || '');
        const score = Number(body.score || 0);
        const maxScore = Number(body.maxScore || 0);

        const cfg = db.prepare('SELECT passing_percent, xp_per_stage FROM stage_configs WHERE stage_id = ?').get(stageId);
        const passingPercent = Number(cfg?.passing_percent || 60);
        const sectionXp = Math.max(5, Math.floor(Number(cfg?.xp_per_stage || 100) / 5));

        let passed = body.passed !== false;
        if (activityKey === 'boss' && maxScore > 0) {
          passed = (score * 100) / maxScore >= passingPercent;
        }

        const existing = db
          .prepare('SELECT * FROM stage_progress WHERE user_id = ? AND course_id = ? AND stage_id = ?')
          .get(auth.user.id, courseId, stageId);

        let sections = [];
        try {
          sections = existing?.completed_sections ? JSON.parse(existing.completed_sections) : [];
        } catch {
          sections = [];
        }

        const now = new Date().toISOString();
        const isBossAlreadyCompleted = activityKey === 'boss' && existing?.status === 'COMPLETED';
        const isBossLockedAttempt =
          activityKey === 'boss' &&
          Boolean(existing && (existing.status === 'COMPLETED' || existing.attempts_count >= 1));

        let awardedXp = 0;
        let alreadyClaimed = false;

        if (passed && !isBossAlreadyCompleted) {
          if (!sections.includes(activityKey)) {
            sections.push(activityKey);
          }
          const txInsert = db.prepare(`
            INSERT OR IGNORE INTO xp_transactions (id, user_id, course_id, unit_id, stage_id, activity_key, xp_amount, reason, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
          `).run(
            `xp-${crypto.randomUUID()}`,
            auth.user.id,
            courseId,
            unitId,
            stageId,
            activityKey,
            sectionXp,
            `Completed ${activityKey} in ${stageId}`,
            now
          );

          if (txInsert.changes > 0) {
            awardedXp = sectionXp;
            alreadyClaimed = false;
          } else {
            alreadyClaimed = true;
          }
        } else if (isBossAlreadyCompleted) {
          alreadyClaimed = true;
        }

        const nextStatus =
          existing?.status === 'COMPLETED'
            ? 'COMPLETED'
            : activityKey === 'boss' && passed
              ? 'COMPLETED'
              : 'IN_PROGRESS';

        const nextBossScore =
          activityKey === 'boss' && isBossLockedAttempt && existing?.status === 'COMPLETED'
            ? Number(existing.boss_score || 0)
            : activityKey === 'boss'
              ? score
              : Number(existing?.boss_score || 0);
        const nextBossMax =
          activityKey === 'boss' && isBossLockedAttempt && existing?.status === 'COMPLETED'
            ? Number(existing.boss_max_score || 0)
            : activityKey === 'boss'
              ? maxScore
              : Number(existing?.boss_max_score || 0);
        const nextAttempts =
          isBossAlreadyCompleted
            ? Number(existing.attempts_count || 1)
            : Number(existing?.attempts_count || 0) + (activityKey === 'boss' ? 1 : 0);
        const nextStageXp = Number(existing?.xp_earned || 0) + awardedXp;
        const completedAt = existing?.completed_at || (nextStatus === 'COMPLETED' ? now : null);

        db.prepare(`
          INSERT INTO stage_progress (
            user_id, course_id, unit_id, topic_id, stage_id, status, completed_sections,
            boss_score, boss_max_score, attempts_count, xp_earned, completed_at, updated_at
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
          ON CONFLICT(user_id, course_id, stage_id) DO UPDATE SET
            status = excluded.status,
            completed_sections = excluded.completed_sections,
            boss_score = excluded.boss_score,
            boss_max_score = excluded.boss_max_score,
            attempts_count = excluded.attempts_count,
            xp_earned = excluded.xp_earned,
            completed_at = excluded.completed_at,
            updated_at = excluded.updated_at
        `).run(
          auth.user.id,
          courseId,
          unitId,
          topicId,
          stageId,
          nextStatus,
          JSON.stringify(sections),
          nextBossScore,
          nextBossMax,
          nextAttempts,
          nextStageXp,
          completedAt,
          now
        );

        if (activityKey === 'boss' && passed && maxScore > 0 && !isBossAlreadyCompleted) {
          db.prepare(`
            INSERT INTO quiz_attempts (id, user_id, quiz_id, unit_id, course_id, score, total_questions, passed, time_taken_seconds, completed_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, 1, 0, ?)
          `).run(`qa-${crypto.randomUUID()}`, auth.user.id, `${stageId}-boss`, unitId, courseId, score, maxScore, now);
        }

        const newBadges = [];
        if (nextStatus === 'COMPLETED') {
          const b1 = db.prepare(`
            INSERT OR IGNORE INTO student_badges (id, user_id, badge_code, title, description, icon, earned_at)
            VALUES (?, ?, 'first_stage_clear', 'CodeViva Pathfinder', 'Passed your very first interactive stage Boss Challenge!', '🚀', ?)
          `).run(`bdg-${crypto.randomUUID()}`, auth.user.id, now);
          if (b1.changes > 0) {
            newBadges.push({ badgeCode: 'first_stage_clear', title: 'CodeViva Pathfinder', icon: '🚀' });
          }

          const topicCountRow = db
            .prepare("SELECT COUNT(*) AS cnt FROM stage_progress WHERE user_id = ? AND course_id = ? AND topic_id = ? AND status = 'COMPLETED'")
            .get(auth.user.id, courseId, topicId);

          if (Number(topicCountRow?.cnt || 0) >= 6) {
            const bTopic = db.prepare(`
              INSERT OR IGNORE INTO student_badges (id, user_id, badge_code, title, description, icon, earned_at)
              VALUES (?, ?, ?, ?, ?, '🏅', ?)
            `).run(
              `bdg-${crypto.randomUUID()}`,
              auth.user.id,
              `topic_master_${topicId}`,
              `Topic Champion (${topicId.toUpperCase()})`,
              `Completed all 6 gamified learning stages in ${topicId}.`,
              now
            );
            if (bTopic.changes > 0) {
              newBadges.push({ badgeCode: `topic_master_${topicId}`, title: 'Topic Champion', icon: '🏅' });
            }

            const tBonus = db.prepare(`
              INSERT OR IGNORE INTO xp_transactions (id, user_id, course_id, unit_id, stage_id, activity_key, xp_amount, reason, created_at)
              VALUES (?, ?, ?, ?, ?, 'topic_bonus', 50, ?, ?)
            `).run(`xp-${crypto.randomUUID()}`, auth.user.id, courseId, unitId, topicId, `Topic Mastery Bonus: ${topicId}`, now);
            if (tBonus.changes > 0) awardedXp += 50;
          }

          if (unitId === 'c-unit-1') {
            const uCountRow = db
              .prepare("SELECT COUNT(*) AS cnt FROM stage_progress WHERE user_id = ? AND course_id = 'c' AND unit_id = 'c-unit-1' AND status = 'COMPLETED'")
              .get(auth.user.id);
            if (Number(uCountRow?.cnt || 0) >= 30) {
              const bUnit = db.prepare(`
                INSERT OR IGNORE INTO student_badges (id, user_id, badge_code, title, description, icon, earned_at)
                VALUES (?, ?, 'unit1_certificate', 'Unit 1 Master Certificate', 'Conquered all 5 Topics and 30 Stages of Unit 1: Program Planning & C Programming!', '🎓', ?)
              `).run(`bdg-${crypto.randomUUID()}`, auth.user.id, now);
              if (bUnit.changes > 0) {
                newBadges.push({ badgeCode: 'unit1_certificate', title: 'Unit 1 Master Certificate', icon: '🎓' });
              }

              const uBonus = db.prepare(`
                INSERT OR IGNORE INTO xp_transactions (id, user_id, course_id, unit_id, stage_id, activity_key, xp_amount, reason, created_at)
                VALUES (?, ?, 'c', 'c-unit-1', 'c-unit-1', 'unit_bonus', 200, 'Unit 1 Championship Graduation Bonus', ?)
              `).run(`xp-${crypto.randomUUID()}`, auth.user.id, now);
              if (uBonus.changes > 0) awardedXp += 200;
            }
          }
        }

        const totalXpRow = db.prepare('SELECT COALESCE(SUM(xp_amount), 0) AS totalXp FROM xp_transactions WHERE user_id = ?').get(auth.user.id);
        const updatedRow = db.prepare('SELECT * FROM stage_progress WHERE user_id = ? AND course_id = ? AND stage_id = ?').get(auth.user.id, courseId, stageId);

        sendJson(res, 200, {
          ok: true,
          passed,
          awardedXp,
          alreadyClaimed,
          totalXp: Number(totalXpRow?.totalXp || 0),
          newBadges,
          stageProgress: {
            userId: updatedRow.user_id,
            courseId: updatedRow.course_id,
            unitId: updatedRow.unit_id,
            topicId: updatedRow.topic_id,
            stageId: updatedRow.stage_id,
            status: updatedRow.status,
            completedSections: sections,
            bossScore: updatedRow.boss_score,
            bossMaxScore: updatedRow.boss_max_score,
            attemptsCount: updatedRow.attempts_count,
            xpEarned: updatedRow.xp_earned,
            completedAt: updatedRow.completed_at,
            updatedAt: updatedRow.updated_at,
          },
        });
        return true;
      }

      if (pathname === '/api/leaderboard' && method === 'GET') {
        const auth = requireAuth(req, res, db);
        if (!auth) return true;
        const limit = Math.max(1, Math.min(500, Number(urlObj.searchParams.get('limit') || 100)));
        const studentsRows = db.prepare(`
          SELECT
            s.id,
            s.full_name AS fullName,
            s.roll_number AS studentId,
            COALESCE(s.division, '') AS division,
            COALESCE(s.avatar_url, '') AS avatarUrl,
            COALESCE(s.streak_days, 1) AS streakDays,
            s.created_at AS createdAt
          FROM students s
          WHERE s.status = 'ACTIVE'
        `).all();

        const entries = studentsRows.map((s) => {
          const xpRow = db.prepare(`
            SELECT
              COALESCE(SUM(xp_amount), 0) AS totalXp,
              COALESCE(SUM(CASE WHEN course_id = 'c' THEN xp_amount ELSE 0 END), 0) AS cXp,
              COALESCE(SUM(CASE WHEN course_id = 'cpp' THEN xp_amount ELSE 0 END), 0) AS cppXp
            FROM xp_transactions WHERE user_id = ?
          `).get(s.id);
          const stageRow = db.prepare(`
            SELECT
              COALESCE(SUM(CASE WHEN status = 'COMPLETED' THEN 1 ELSE 0 END), 0) AS completedStages,
              COALESCE(SUM(CASE WHEN status = 'COMPLETED' AND course_id = 'c' THEN 1 ELSE 0 END), 0) AS cStagesCompleted,
              COALESCE(SUM(CASE WHEN status = 'COMPLETED' AND course_id = 'cpp' THEN 1 ELSE 0 END), 0) AS cppStagesCompleted
            FROM stage_progress WHERE user_id = ?
          `).get(s.id);
          const quizRow = db.prepare(`
            SELECT
              COALESCE(SUM(bestScore), 0) AS quizCorrect,
              COALESCE(SUM(CASE WHEN course_id = 'c' THEN bestScore ELSE 0 END), 0) AS cQuizCorrect,
              COALESCE(SUM(CASE WHEN course_id = 'cpp' THEN bestScore ELSE 0 END), 0) AS cppQuizCorrect
            FROM (
              SELECT course_id, quiz_id, MAX(score) AS bestScore
              FROM quiz_attempts WHERE user_id = ?
              GROUP BY course_id, quiz_id
            )
          `).get(s.id);
          const testRow = db.prepare(`
            SELECT
              COALESCE(SUM(score), 0) AS testScore,
              COALESCE(SUM(correct_count), 0) AS testCorrect,
              COUNT(*) AS testsTaken
            FROM test_submissions WHERE user_id = ?
          `).get(s.id);
          const badgeRow = db.prepare(`SELECT COUNT(*) AS badgesCount FROM student_badges WHERE user_id = ?`).get(s.id);
          const progRows = db.prepare(`
            SELECT course_id, completed_topic_ids, completed_practical_ids
            FROM student_progress WHERE user_id = ?
          `).all(s.id);

          const parseJsonArr = (raw) => {
            try {
              const parsed = JSON.parse(raw || '[]');
              return Array.isArray(parsed) ? parsed : [];
            } catch {
              return [];
            }
          };

          let cTopics = 0;
          let cppTopics = 0;
          let cPracticals = 0;
          let cppPracticals = 0;
          for (const p of progRows) {
            const topicsLen = parseJsonArr(p.completed_topic_ids).length;
            const practLen = parseJsonArr(p.completed_practical_ids).length;
            if (p.course_id === 'c') {
              cTopics += topicsLen;
              cPracticals += practLen;
            } else if (p.course_id === 'cpp') {
              cppTopics += topicsLen;
              cppPracticals += practLen;
            }
          }

          const xp = Number(xpRow?.totalXp || 0);
          const cXp = Number(xpRow?.cXp || 0);
          const cppXp = Number(xpRow?.cppXp || 0);
          const completedStages = Number(stageRow?.completedStages || 0);
          const cStagesCompleted = Number(stageRow?.cStagesCompleted || 0);
          const cppStagesCompleted = Number(stageRow?.cppStagesCompleted || 0);
          const quizCorrect = Number(quizRow?.quizCorrect || 0);
          const cQuizCorrect = Number(quizRow?.cQuizCorrect || 0);
          const cppQuizCorrect = Number(quizRow?.cppQuizCorrect || 0);
          const testScore = Number(testRow?.testScore || 0);
          const testCorrect = Number(testRow?.testCorrect || 0);
          const testsTaken = Number(testRow?.testsTaken || 0);
          const correctAnswers = testCorrect + quizCorrect;
          const completedTopics = cTopics + cppTopics;
          const completedPracticals = cPracticals + cppPracticals;
          const cScore = cQuizCorrect * 15 + cStagesCompleted * 20 + cTopics * 10 + cPracticals * 25 + cXp;
          const cppScore = cppQuizCorrect * 15 + cppStagesCompleted * 20 + cppTopics * 10 + cppPracticals * 25 + cppXp;
          const overallScore =
            testScore * 20 +
            correctAnswers * 10 +
            xp +
            completedStages * 15 +
            completedTopics * 10 +
            completedPracticals * 20 +
            Number(s.streakDays || 1) * 5;

          return {
            id: s.id,
            fullName: s.fullName,
            studentId: s.studentId,
            division: s.division || '',
            avatarUrl: s.avatarUrl || '',
            streakDays: Number(s.streakDays || 1),
            xp,
            completedStages,
            cStagesCompleted,
            cppStagesCompleted,
            badgesCount: Number(badgeRow?.badgesCount || 0),
            testScore,
            testCorrect,
            testsTaken,
            quizCorrect,
            cQuizCorrect,
            cppQuizCorrect,
            correctAnswers,
            completedTopics,
            completedPracticals,
            cScore,
            cppScore,
            overallScore,
            createdAt: s.createdAt,
            isCurrentUser: s.id === auth.user.id,
          };
        })
          .sort(
            (a, b) =>
              b.overallScore - a.overallScore ||
              b.testScore - a.testScore ||
              b.correctAnswers - a.correctAnswers ||
              b.xp - a.xp ||
              b.streakDays - a.streakDays ||
              String(a.createdAt || '').localeCompare(String(b.createdAt || ''))
          )
          .slice(0, limit)
          .map(({ createdAt: _createdAt, ...rest }) => rest);

        sendJson(res, 200, { ok: true, entries });
        return true;
      }

      if (pathname === '/api/admin/stage-config' && method === 'PUT') {
        const auth = requireAdmin(req, res, db);
        if (!auth) return true;
        const body = await readJsonBody(req);
        const stageId = String(body.stageId || '').trim();
        if (!stageId) {
          sendJson(res, 400, { ok: false, message: 'stageId is required.' });
          return true;
        }
        const now = new Date().toISOString();
        db.prepare(`
          INSERT INTO stage_configs (
            stage_id, topic_id, unit_id, course_id, stage_number, title, subtitle,
            passing_percent, xp_per_stage, published, force_unlocked, custom_payload, updated_at
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
          ON CONFLICT(stage_id) DO UPDATE SET
            title = excluded.title,
            subtitle = excluded.subtitle,
            passing_percent = excluded.passing_percent,
            xp_per_stage = excluded.xp_per_stage,
            published = excluded.published,
            force_unlocked = excluded.force_unlocked,
            custom_payload = COALESCE(excluded.custom_payload, stage_configs.custom_payload),
            updated_at = excluded.updated_at
        `).run(
          stageId,
          String(body.topicId || ''),
          String(body.unitId || 'c-unit-1'),
          body.courseId === 'cpp' ? 'cpp' : 'c',
          Math.max(1, Number(body.stageNumber || 1)),
          String(body.title || ''),
          String(body.subtitle || ''),
          Math.min(100, Math.max(1, Number(body.passingPercent || 60))),
          Math.max(10, Number(body.xpPerStage || 100)),
          body.published !== false ? 1 : 0,
          body.forceUnlocked ? 1 : 0,
          body.customPayload ? JSON.stringify(body.customPayload) : null,
          now
        );
        sendJson(res, 200, { ok: true, stageId });
        return true;
      }

      if (pathname === '/api/admin/learning-settings' && method === 'PUT') {
        const auth = requireAdmin(req, res, db);
        if (!auth) return true;
        const body = await readJsonBody(req);
        const now = new Date().toISOString();
        db.prepare(`
          INSERT INTO learning_settings (key, value, updated_at)
          VALUES ('stage_lock', ?, ?)
          ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at
        `).run(JSON.stringify(body || { sequentialLockEnabled: true }), now);
        sendJson(res, 200, { ok: true, settings: body });
        return true;
      }

      if (pathname === '/api/admin/unit1-analytics' && method === 'GET') {
        const auth = requireAdmin(req, res, db);
        if (!auth) return true;
        const students = db.prepare(`
          SELECT
            s.id,
            s.full_name AS fullName,
            s.email,
            s.roll_number AS rollNumber,
            s.status,
            COALESCE(s.streak_days, 1) AS streakDays,
            COALESCE((SELECT SUM(x.xp_amount) FROM xp_transactions x WHERE x.user_id = s.id), 0) AS totalXp,
            COALESCE((SELECT COUNT(*) FROM stage_progress sp WHERE sp.user_id = s.id AND sp.unit_id = 'c-unit-1' AND sp.status = 'COMPLETED'), 0) AS unit1CompletedStages,
            COALESCE((SELECT COUNT(*) FROM student_badges sb WHERE sb.user_id = s.id), 0) AS badgesCount
          FROM students s
          ORDER BY totalXp DESC, datetime(s.created_at) DESC
        `).all();

        const recentQuizzes = db.prepare(`
          SELECT
            qa.id,
            s.full_name AS studentName,
            s.roll_number AS rollNumber,
            qa.quiz_id AS quizId,
            qa.unit_id AS unitId,
            qa.score,
            qa.total_questions AS totalQuestions,
            qa.passed,
            qa.time_taken_seconds AS timeTakenSeconds,
            qa.completed_at AS completedAt
          FROM quiz_attempts qa
          JOIN students s ON s.id = qa.user_id
          ORDER BY datetime(qa.completed_at) DESC
          LIMIT 25
        `).all().map((q) => ({ ...q, passed: Boolean(q.passed) }));

        sendJson(res, 200, { ok: true, students, recentQuizzes });
        return true;
      }

      if (pathname === '/api/admin/students-progress' && method === 'GET') {
        const auth = requireAdmin(req, res, db);
        if (!auth) return true;

        const studentRows = db
          .prepare('SELECT * FROM students ORDER BY datetime(created_at) DESC')
          .all();

        const progRows = db.prepare('SELECT * FROM student_progress').all();
        const xpRows = db
          .prepare('SELECT user_id, COALESCE(SUM(xp_amount), 0) AS totalXp FROM xp_transactions GROUP BY user_id')
          .all();
        const badgeRows = db
          .prepare('SELECT user_id, COUNT(*) AS badgesCount FROM student_badges GROUP BY user_id')
          .all();
        const stageSummaryRows = db
          .prepare(`
            SELECT
              user_id,
              course_id,
              unit_id,
              SUM(CASE WHEN status = 'COMPLETED' THEN 1 ELSE 0 END) AS completedStages,
              SUM(CASE WHEN attempts_count >= 1 OR status = 'COMPLETED' THEN 1 ELSE 0 END) AS attemptedStages,
              COALESCE(SUM(boss_score), 0) AS bossScore,
              COALESCE(SUM(boss_max_score), 0) AS bossMaxScore,
              COALESCE(SUM(xp_earned), 0) AS xpEarned
            FROM stage_progress
            GROUP BY user_id, course_id, unit_id
          `)
          .all();
        const quizRows = db
          .prepare(`
            SELECT id, user_id, quiz_id, unit_id, course_id, score, total_questions, passed,
                   COALESCE(time_taken_seconds, 0) AS timeTakenSeconds, completed_at
            FROM quiz_attempts
            ORDER BY datetime(completed_at) DESC
          `)
          .all();
        const testSubRows = db
          .prepare(`
            SELECT ts.id, ts.user_id, ts.test_id, COALESCE(st.title, 'Scheduled Test') AS testTitle,
                   ts.score, ts.max_score, ts.correct_count, ts.total_questions,
                   COALESCE(ts.time_taken_seconds, 0) AS timeTakenSeconds, ts.submitted_at
            FROM test_submissions ts
            LEFT JOIN scheduled_tests st ON st.id = ts.test_id
            ORDER BY datetime(ts.submitted_at) DESC
          `)
          .all();

        const xpMap = new Map(xpRows.map((r) => [r.user_id, Number(r.totalXp || 0)]));
        const badgeMap = new Map(badgeRows.map((r) => [r.user_id, Number(r.badgesCount || 0)]));

        const parseArr = (raw) => {
          try {
            const parsed = JSON.parse(raw || '[]');
            return Array.isArray(parsed) ? parsed : [];
          } catch {
            return [];
          }
        };

        const students = studentRows.map((s) => {
          const sProg = progRows.filter((p) => p.user_id === s.id);
          const cProg = sProg.find((p) => p.course_id === 'c');
          const cppProg = sProg.find((p) => p.course_id === 'cpp');
          const latestProg = [...sProg].sort((a, b) =>
            String(b.updated_at || '').localeCompare(String(a.updated_at || ''))
          )[0];

          return {
            id: s.id,
            fullName: s.full_name,
            email: s.email,
            rollNumber: s.roll_number,
            division: s.division || '',
            status: s.status,
            streakDays: Number(s.streak_days || 1),
            lastActiveDate: s.last_active_date || '',
            totalXp: xpMap.get(s.id) || 0,
            badgesCount: badgeMap.get(s.id) || 0,
            cCompletedTopicIds: parseArr(cProg?.completed_topic_ids),
            cCompletedUnitIds: parseArr(cProg?.completed_unit_ids),
            cCompletedPracticalIds: parseArr(cProg?.completed_practical_ids),
            cppCompletedTopicIds: parseArr(cppProg?.completed_topic_ids),
            cppCompletedUnitIds: parseArr(cppProg?.completed_unit_ids),
            cppCompletedPracticalIds: parseArr(cppProg?.completed_practical_ids),
            lastVisitedCourseId: latestProg?.last_visited_course_id || null,
            lastVisitedUnitId: latestProg?.last_visited_unit_id || null,
            lastVisitedTopicId: latestProg?.last_visited_topic_id || null,
            unitStageSummaries: stageSummaryRows
              .filter((r) => r.user_id === s.id)
              .map((r) => ({
                courseId: r.course_id === 'cpp' ? 'cpp' : 'c',
                unitId: r.unit_id,
                completedStages: Number(r.completedStages || 0),
                attemptedStages: Number(r.attemptedStages || 0),
                bossScore: Number(r.bossScore || 0),
                bossMaxScore: Number(r.bossMaxScore || 0),
                xpEarned: Number(r.xpEarned || 0),
              })),
            quizAttempts: quizRows
              .filter((q) => q.user_id === s.id)
              .map((q) => ({
                id: q.id,
                quizId: q.quiz_id,
                unitId: q.unit_id,
                courseId: q.course_id === 'cpp' ? 'cpp' : 'c',
                score: Number(q.score || 0),
                totalQuestions: Number(q.total_questions || 0),
                passed: Boolean(q.passed),
                timeTakenSeconds: Number(q.timeTakenSeconds || 0),
                completedAt: q.completed_at,
              })),
            testSubmissions: testSubRows
              .filter((t) => t.user_id === s.id)
              .map((t) => ({
                id: t.id,
                testId: t.test_id,
                testTitle: t.testTitle || 'Scheduled Test',
                score: Number(t.score || 0),
                maxScore: Number(t.max_score || 0),
                correctCount: Number(t.correct_count || 0),
                totalQuestions: Number(t.total_questions || 0),
                timeTakenSeconds: Number(t.timeTakenSeconds || 0),
                submittedAt: t.submitted_at,
              })),
          };
        });

        sendJson(res, 200, { ok: true, students });
        return true;
      }

      // -----------------------------------------------------------------------
      // SCHEDULED GOOGLE-FORM STYLE TESTS (ADMIN & STUDENT)
      // -----------------------------------------------------------------------
      const parseTestQuestions = (rawJson) => {
        try {
          const parsed = typeof rawJson === 'string' ? JSON.parse(rawJson) : rawJson;
          if (!Array.isArray(parsed)) return [];
          return parsed.map((q, idx) => {
            const options = Array.isArray(q?.options)
              ? q.options.map((opt) => String(opt || '').trim()).filter(Boolean)
              : [];
            const maxOptIdx = Math.max(0, options.length - 1);
            const rawCorrect = Number(q?.correctIndex ?? 0);
            const correctIndex = Number.isInteger(rawCorrect)
              ? Math.min(maxOptIdx, Math.max(0, rawCorrect))
              : 0;
            const marks = Math.max(1, Number(q?.marks || 1));
            return {
              id: String(q?.id || `tq-${idx + 1}`),
              question: String(q?.question || '').trim(),
              options,
              correctIndex,
              marks,
              explanation: String(q?.explanation || '').trim(),
            };
          });
        } catch {
          return [];
        }
      };

      const computeTestLiveStatus = (row, nowMs = Date.now()) => {
        if (!row.is_active) return 'PAUSED';
        const startMs = Date.parse(row.starts_at);
        const endMs = Date.parse(row.ends_at);
        if (!Number.isFinite(startMs) || !Number.isFinite(endMs)) return 'PAUSED';
        if (nowMs < startMs) return 'SCHEDULED';
        if (nowMs > endMs) return 'ENDED';
        return 'LIVE';
      };

      const formatTestRow = (row, { includeAnswerKey = false, submission = null, submissionCount = 0 } = {}) => {
        const questions = parseTestQuestions(row.questions_json);
        const totalMarks = questions.reduce((sum, q) => sum + (q.marks || 1), 0);
        const mappedQuestions = questions.map((q) => {
          const base = {
            id: q.id,
            question: q.question,
            options: q.options,
            marks: q.marks,
          };
          if (includeAnswerKey || submission) {
            base.correctIndex = q.correctIndex;
            base.explanation = q.explanation;
          }
          return base;
        });

        return {
          id: row.id,
          title: row.title,
          description: row.description || '',
          targetDivision: row.target_division || 'all',
          questions: mappedQuestions,
          startsAt: row.starts_at,
          endsAt: row.ends_at,
          durationMinutes: Number(row.duration_minutes || 15),
          isActive: Boolean(row.is_active),
          totalMarks,
          questionCount: questions.length,
          submissionCount: Number(submissionCount || 0),
          liveStatus: computeTestLiveStatus(row),
          submission,
          createdAt: row.created_at,
          updatedAt: row.updated_at,
        };
      };

      const buildSubmissionResult = (testRow, subRow) => {
        if (!subRow) return null;
        const questions = parseTestQuestions(testRow.questions_json);
        let answers = {};
        try {
          answers = JSON.parse(subRow.answers_json || '{}') || {};
        } catch {
          answers = {};
        }
        const breakdown = questions.map((q) => {
          const rawSel = answers[q.id];
          const selectedIndex = rawSel === undefined || rawSel === null ? -1 : Number(rawSel);
          const isCorrect = selectedIndex === q.correctIndex;
          return {
            questionId: q.id,
            question: q.question,
            options: q.options,
            selectedIndex,
            correctIndex: q.correctIndex,
            isCorrect,
            marks: q.marks,
            marksEarned: isCorrect ? q.marks : 0,
            explanation: q.explanation || '',
          };
        });
        const maxScore = Number(subRow.max_score || 0);
        const score = Number(subRow.score || 0);
        return {
          id: subRow.id,
          testId: subRow.test_id,
          testTitle: testRow.title,
          score,
          maxScore,
          correctCount: Number(subRow.correct_count || 0),
          totalQuestions: Number(subRow.total_questions || questions.length),
          percentage: maxScore > 0 ? Math.round((score / maxScore) * 100) : 0,
          timeTakenSeconds: Number(subRow.time_taken_seconds || 0),
          submittedAt: subRow.submitted_at,
          breakdown,
        };
      };

      if (pathname === '/api/admin/tests' && method === 'GET') {
        const auth = requireAdmin(req, res, db);
        if (!auth) return true;

        const rows = db
          .prepare(`
            SELECT t.*,
              (SELECT COUNT(*) FROM test_submissions s WHERE s.test_id = t.id) AS submission_count
            FROM scheduled_tests t
            ORDER BY datetime(t.starts_at) DESC, datetime(t.created_at) DESC
          `)
          .all();

        sendJson(res, 200, {
          ok: true,
          tests: rows.map((row) =>
            formatTestRow(row, { includeAnswerKey: true, submissionCount: row.submission_count })
          ),
        });
        return true;
      }

      if (pathname === '/api/admin/tests' && method === 'POST') {
        const auth = requireAdmin(req, res, db);
        if (!auth) return true;

        const body = await readJsonBody(req);
        const title = String(body.title || '').trim();
        const description = String(body.description || '').trim();
        const targetDivision = String(body.targetDivision || 'all').trim() || 'all';
        const startsAt = String(body.startsAt || '').trim();
        const endsAt = String(body.endsAt || '').trim();
        const durationMinutes = Math.max(1, Math.min(240, Number(body.durationMinutes || 15)));
        const isActive = body.isActive !== false ? 1 : 0;
        const questions = parseTestQuestions(body.questions);

        if (!title) {
          sendJson(res, 400, { message: 'Test title is required.' });
          return true;
        }
        const startMs = Date.parse(startsAt);
        const endMs = Date.parse(endsAt);
        if (!Number.isFinite(startMs) || !Number.isFinite(endMs) || endMs <= startMs) {
          sendJson(res, 400, { message: 'End time must be after start time.' });
          return true;
        }
        if (questions.length === 0 || questions.some((q) => !q.question || q.options.length < 2)) {
          sendJson(res, 400, {
            message: 'Add at least 1 valid question with 2+ options and a selected answer.',
          });
          return true;
        }

        const now = new Date().toISOString();
        const id = body.id ? String(body.id).trim() : `test-${crypto.randomUUID()}`;
        const existing = db.prepare('SELECT id, created_at FROM scheduled_tests WHERE id = ?').get(id);

        if (existing) {
          db.prepare(`
            UPDATE scheduled_tests
            SET title = ?, description = ?, target_division = ?, questions_json = ?,
                starts_at = ?, ends_at = ?, duration_minutes = ?, is_active = ?, updated_at = ?
            WHERE id = ?
          `).run(
            title,
            description,
            targetDivision,
            JSON.stringify(questions),
            new Date(startMs).toISOString(),
            new Date(endMs).toISOString(),
            durationMinutes,
            isActive,
            now,
            id
          );
        } else {
          db.prepare(`
            INSERT INTO scheduled_tests (
              id, title, description, target_division, questions_json,
              starts_at, ends_at, duration_minutes, is_active, created_by_admin_id, created_at, updated_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
          `).run(
            id,
            title,
            description,
            targetDivision,
            JSON.stringify(questions),
            new Date(startMs).toISOString(),
            new Date(endMs).toISOString(),
            durationMinutes,
            isActive,
            auth.row.id,
            now,
            now
          );
        }

        const saved = db.prepare('SELECT * FROM scheduled_tests WHERE id = ?').get(id);
        sendJson(res, existing ? 200 : 201, {
          ok: true,
          test: formatTestRow(saved, { includeAnswerKey: true }),
          message: existing ? 'Test updated successfully!' : 'Test scheduled successfully!',
        });
        return true;
      }

      const adminTestSubMatch = pathname.match(/^\/api\/admin\/tests\/([^/]+)\/submissions$/);
      if (adminTestSubMatch && method === 'GET') {
        const auth = requireAdmin(req, res, db);
        if (!auth) return true;
        const testId = decodeURIComponent(adminTestSubMatch[1]);
        const rows = db
          .prepare(`
            SELECT ts.*, s.full_name, s.roll_number, s.division, s.email
            FROM test_submissions ts
            JOIN students s ON s.id = ts.user_id
            WHERE ts.test_id = ?
            ORDER BY ts.score DESC, datetime(ts.submitted_at) ASC
          `)
          .all(testId);

        sendJson(res, 200, {
          ok: true,
          submissions: rows.map((r) => {
            const maxScore = Number(r.max_score || 0);
            const score = Number(r.score || 0);
            return {
              id: r.id,
              studentId: r.user_id,
              studentName: r.full_name,
              rollNumber: r.roll_number,
              division: r.division || '',
              email: r.email,
              score,
              maxScore,
              correctCount: Number(r.correct_count || 0),
              totalQuestions: Number(r.total_questions || 0),
              percentage: maxScore > 0 ? Math.round((score / maxScore) * 100) : 0,
              timeTakenSeconds: Number(r.time_taken_seconds || 0),
              submittedAt: r.submitted_at,
            };
          }),
        });
        return true;
      }

      const adminTestMatch = pathname.match(/^\/api\/admin\/tests\/([^/]+)$/);
      if (adminTestMatch && method === 'DELETE') {
        const auth = requireAdmin(req, res, db);
        if (!auth) return true;
        const testId = decodeURIComponent(adminTestMatch[1]);
        const info = db.prepare('DELETE FROM scheduled_tests WHERE id = ?').run(testId);
        if (!info.changes) {
          sendJson(res, 404, { message: 'Test not found.' });
          return true;
        }
        sendJson(res, 200, { ok: true, message: 'Test deleted.' });
        return true;
      }

      if (pathname === '/api/student/tests/live' && method === 'GET') {
        const auth = requireStudent(req, res, db);
        if (!auth) return true;

        const nowMs = Date.now();
        const studentDiv = (auth.row.division || '').trim().toLowerCase();
        const allTests = db
          .prepare('SELECT * FROM scheduled_tests ORDER BY datetime(starts_at) ASC')
          .all();

        const submissions = db
          .prepare('SELECT * FROM test_submissions WHERE user_id = ?')
          .all(auth.row.id);
        const subMap = new Map(submissions.map((s) => [s.test_id, s]));

        const liveTests = [];
        const completedHistory = [];

        for (const row of allTests) {
          const targetDiv = (row.target_division || 'all').trim().toLowerCase();
          const divisionMatches = targetDiv === 'all' || targetDiv === '' || targetDiv === studentDiv;
          const existingSub = subMap.get(row.id) || null;
          const status = computeTestLiveStatus(row, nowMs);

          if (divisionMatches && status === 'LIVE') {
            liveTests.push(
              formatTestRow(row, {
                includeAnswerKey: Boolean(existingSub),
                submission: buildSubmissionResult(row, existingSub),
              })
            );
          }

          if (existingSub) {
            completedHistory.push(buildSubmissionResult(row, existingSub));
          }
        }

        completedHistory.sort(
          (a, b) => Date.parse(b.submittedAt) - Date.parse(a.submittedAt)
        );

        sendJson(res, 200, {
          ok: true,
          serverTime: new Date(nowMs).toISOString(),
          liveTests,
          completedHistory,
        });
        return true;
      }

      const submitTestMatch = pathname.match(/^\/api\/student\/tests\/([^/]+)\/submit$/);
      if (submitTestMatch && method === 'POST') {
        const auth = requireStudent(req, res, db);
        if (!auth) return true;
        const testId = decodeURIComponent(submitTestMatch[1]);
        const row = db.prepare('SELECT * FROM scheduled_tests WHERE id = ?').get(testId);
        if (!row) {
          sendJson(res, 404, { message: 'Test not found.' });
          return true;
        }

        const existingSub = db
          .prepare('SELECT * FROM test_submissions WHERE test_id = ? AND user_id = ?')
          .get(testId, auth.row.id);
        if (existingSub) {
          sendJson(res, 200, {
            ok: true,
            alreadySubmitted: true,
            submission: buildSubmissionResult(row, existingSub),
          });
          return true;
        }

        const nowMs = Date.now();
        const startMs = Date.parse(row.starts_at);
        const endMs = Date.parse(row.ends_at);
        // Allow 30s clock/network grace after endMs for timer auto-submission
        if (!row.is_active || nowMs < startMs || nowMs > endMs + 30000) {
          sendJson(res, 403, { message: 'This test is no longer live for submissions.' });
          return true;
        }

        const studentDiv = (auth.row.division || '').trim().toLowerCase();
        const targetDiv = (row.target_division || 'all').trim().toLowerCase();
        if (targetDiv !== 'all' && targetDiv !== '' && targetDiv !== studentDiv) {
          sendJson(res, 403, { message: 'This test is assigned to another division.' });
          return true;
        }

        const body = await readJsonBody(req);
        const rawAnswers = body.answers && typeof body.answers === 'object' ? body.answers : {};
        const timeTakenSeconds = Math.max(0, Number(body.timeTakenSeconds || 0));
        const questions = parseTestQuestions(row.questions_json);

        let score = 0;
        let maxScore = 0;
        let correctCount = 0;
        const cleanAnswers = {};

        for (const q of questions) {
          maxScore += q.marks;
          const rawSel = rawAnswers[q.id];
          const selectedIndex = rawSel === undefined || rawSel === null ? -1 : Number(rawSel);
          cleanAnswers[q.id] = selectedIndex;
          if (selectedIndex === q.correctIndex) {
            score += q.marks;
            correctCount += 1;
          }
        }

        const subId = `tsub-${crypto.randomUUID()}`;
        const submittedAt = new Date().toISOString();

        db.prepare(`
          INSERT INTO test_submissions (
            id, test_id, user_id, answers_json, score, max_score,
            correct_count, total_questions, time_taken_seconds, submitted_at
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `).run(
          subId,
          testId,
          auth.row.id,
          JSON.stringify(cleanAnswers),
          score,
          maxScore,
          correctCount,
          questions.length,
          timeTakenSeconds,
          submittedAt
        );

        const savedSub = db.prepare('SELECT * FROM test_submissions WHERE id = ?').get(subId);
        sendJson(res, 200, {
          ok: true,
          alreadySubmitted: false,
          submission: buildSubmissionResult(row, savedSub),
        });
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
