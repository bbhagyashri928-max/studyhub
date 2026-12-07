-- =============================================================================
-- CodeViva Academy — Complete Supabase (PostgreSQL) Schema & Secure Auth RPCs
-- Run this entire script once in your Supabase Dashboard -> SQL Editor -> Run
-- =============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto WITH SCHEMA extensions;

-- -----------------------------------------------------------------------------
-- 1. TABLES
-- -----------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS public.admin_accounts (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL,
  credential_hash TEXT NOT NULL,
  avatar_url TEXT NOT NULL DEFAULT '',
  bio TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_admin_accounts_email_lower
  ON public.admin_accounts (lower(email));

CREATE TABLE IF NOT EXISTS public.students (
  id TEXT PRIMARY KEY,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  roll_number TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE', 'INACTIVE')),
  credential_hash TEXT NOT NULL,
  has_private_password BOOLEAN NOT NULL DEFAULT false,
  reset_token_hash TEXT,
  reset_token_expires_at TIMESTAMPTZ,
  avatar_url TEXT NOT NULL DEFAULT '',
  bio TEXT NOT NULL DEFAULT '',
  streak_days INTEGER NOT NULL DEFAULT 1,
  last_active_date DATE NOT NULL DEFAULT CURRENT_DATE,
  enrolled_courses JSONB NOT NULL DEFAULT '["c","cpp"]'::jsonb,
  created_by_admin_id TEXT REFERENCES public.admin_accounts(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_students_email_lower
  ON public.students (lower(email));

CREATE UNIQUE INDEX IF NOT EXISTS idx_students_roll_lower
  ON public.students (lower(roll_number));

CREATE TABLE IF NOT EXISTS public.sessions (
  token_hash TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('STUDENT', 'ADMIN')),
  expires_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_sessions_user_id ON public.sessions (user_id);

CREATE TABLE IF NOT EXISTS public.student_progress (
  user_id TEXT NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  course_id TEXT NOT NULL CHECK (course_id IN ('c', 'cpp')),
  completed_topic_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  completed_unit_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  completed_practical_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  last_visited_topic_id TEXT,
  last_visited_unit_id TEXT,
  last_visited_course_id TEXT,
  streak_days INTEGER NOT NULL DEFAULT 1,
  last_active_date DATE NOT NULL DEFAULT CURRENT_DATE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, course_id)
);

CREATE TABLE IF NOT EXISTS public.quiz_attempts (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  quiz_id TEXT NOT NULL,
  unit_id TEXT NOT NULL,
  course_id TEXT NOT NULL CHECK (course_id IN ('c', 'cpp')),
  score INTEGER NOT NULL,
  total_questions INTEGER NOT NULL,
  passed BOOLEAN NOT NULL,
  completed_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_quiz_attempts_user_id ON public.quiz_attempts (user_id);

-- -----------------------------------------------------------------------------
-- 2. LOCK DOWN DIRECT PUBLIC TABLE ACCESS (ALL ACCESS GOES THROUGH VERIFIED RPCs)
-- -----------------------------------------------------------------------------

ALTER TABLE public.admin_accounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.students ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.student_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quiz_attempts ENABLE ROW LEVEL SECURITY;

-- -----------------------------------------------------------------------------
-- 3. SEED DEFAULT ADMIN ACCOUNT (admin2026@gmail.com / 2026)
-- -----------------------------------------------------------------------------

INSERT INTO public.admin_accounts (id, email, full_name, credential_hash, avatar_url, bio)
VALUES (
  'admin-primary-2026',
  'admin2026@gmail.com',
  'CodeViva Administrator',
  extensions.crypt('2026', extensions.gen_salt('bf')),
  '',
  'System Administrator for CodeViva C & C++ Academy.'
)
ON CONFLICT (id) DO NOTHING;

-- -----------------------------------------------------------------------------
-- 4. INTERNAL HELPER FUNCTIONS
-- -----------------------------------------------------------------------------

CREATE OR REPLACE FUNCTION public._cv_sanitize_admin(r public.admin_accounts)
RETURNS JSONB
LANGUAGE sql
STABLE
AS $$
  SELECT jsonb_build_object(
    'id', r.id,
    'email', r.email,
    'fullName', r.full_name,
    'role', 'ADMIN',
    'avatarUrl', COALESCE(r.avatar_url, ''),
    'bio', COALESCE(r.bio, 'System Administrator'),
    'status', 'ACTIVE',
    'streakDays', 1,
    'lastActiveDate', to_char(CURRENT_DATE, 'YYYY-MM-DD'),
    'enrolledCourses', jsonb_build_array('c', 'cpp'),
    'hasPrivatePassword', true,
    'createdAt', r.created_at
  );
$$;

CREATE OR REPLACE FUNCTION public._cv_sanitize_student(r public.students)
RETURNS JSONB
LANGUAGE sql
STABLE
AS $$
  SELECT jsonb_build_object(
    'id', r.id,
    'email', r.email,
    'fullName', r.full_name,
    'studentId', r.roll_number,
    'rollNumber', r.roll_number,
    'role', 'STUDENT',
    'avatarUrl', COALESCE(r.avatar_url, ''),
    'bio', COALESCE(r.bio, ''),
    'status', r.status,
    'streakDays', COALESCE(r.streak_days, 1),
    'lastActiveDate', to_char(r.last_active_date, 'YYYY-MM-DD'),
    'enrolledCourses', COALESCE(r.enrolled_courses, '["c","cpp"]'::jsonb),
    'hasPrivatePassword', COALESCE(r.has_private_password, false),
    'createdAt', r.created_at,
    'updatedAt', r.updated_at
  );
$$;

CREATE OR REPLACE FUNCTION public._cv_validate_session(p_token TEXT)
RETURNS TABLE(user_id TEXT, role TEXT)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_hash TEXT;
BEGIN
  DELETE FROM public.sessions WHERE expires_at <= now();

  IF p_token IS NULL OR length(trim(p_token)) = 0 THEN
    RETURN;
  END IF;

  v_hash := encode(extensions.digest(trim(p_token), 'sha256'), 'hex');
  RETURN QUERY
    SELECT s.user_id, s.role
    FROM public.sessions s
    WHERE s.token_hash = v_hash AND s.expires_at > now()
    LIMIT 1;
END;
$$;

-- -----------------------------------------------------------------------------
-- 5. AUTHENTICATION RPCs
-- -----------------------------------------------------------------------------

CREATE OR REPLACE FUNCTION public.rpc_login(p_email TEXT, p_credential TEXT)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_email TEXT := lower(trim(COALESCE(p_email, '')));
  v_cred TEXT := trim(COALESCE(p_credential, ''));
  v_admin public.admin_accounts;
  v_student public.students;
  v_raw_token TEXT;
  v_token_hash TEXT;
  v_today DATE := CURRENT_DATE;
  v_next_streak INTEGER;
BEGIN
  DELETE FROM public.sessions WHERE expires_at <= now();

  IF v_email = '' OR v_cred = '' THEN
    RETURN jsonb_build_object('ok', false, 'status', 400, 'message', 'Email address and roll number are required.');
  END IF;

  SELECT * INTO v_admin FROM public.admin_accounts WHERE lower(email) = v_email LIMIT 1;
  IF FOUND THEN
    IF v_admin.credential_hash <> extensions.crypt(v_cred, v_admin.credential_hash) THEN
      RETURN jsonb_build_object('ok', false, 'status', 401, 'message', 'Invalid email or roll number. Please check your credentials.');
    END IF;

    v_raw_token := encode(extensions.gen_random_bytes(32), 'hex');
    v_token_hash := encode(extensions.digest(v_raw_token, 'sha256'), 'hex');
    INSERT INTO public.sessions (token_hash, user_id, role, expires_at)
    VALUES (v_token_hash, v_admin.id, 'ADMIN', now() + interval '7 days');

    RETURN jsonb_build_object('ok', true, 'token', v_raw_token, 'user', public._cv_sanitize_admin(v_admin));
  END IF;

  SELECT * INTO v_student FROM public.students WHERE lower(email) = v_email LIMIT 1;
  IF NOT FOUND THEN
    RETURN jsonb_build_object('ok', false, 'status', 401, 'message', 'Invalid email or roll number. Please check your credentials.');
  END IF;

  IF v_student.credential_hash <> extensions.crypt(v_cred, v_student.credential_hash) THEN
    RETURN jsonb_build_object(
      'ok', false,
      'status', 401,
      'message', CASE
        WHEN v_student.has_private_password THEN 'Invalid credentials. Please enter the private password you configured (or contact admin to reset access).'
        ELSE 'Invalid email or roll number. Please check your credentials.'
      END
    );
  END IF;

  IF v_student.status <> 'ACTIVE' THEN
    RETURN jsonb_build_object('ok', false, 'status', 403, 'message', 'Your account is currently inactive. Please contact the administrator.');
  END IF;

  IF v_student.last_active_date < v_today THEN
    v_next_streak := CASE
      WHEN (v_today - v_student.last_active_date) = 1 THEN COALESCE(v_student.streak_days, 1) + 1
      ELSE 1
    END;
    UPDATE public.students
    SET streak_days = v_next_streak, last_active_date = v_today, updated_at = now()
    WHERE id = v_student.id
    RETURNING * INTO v_student;
  END IF;

  v_raw_token := encode(extensions.gen_random_bytes(32), 'hex');
  v_token_hash := encode(extensions.digest(v_raw_token, 'sha256'), 'hex');
  INSERT INTO public.sessions (token_hash, user_id, role, expires_at)
  VALUES (v_token_hash, v_student.id, 'STUDENT', now() + interval '7 days');

  RETURN jsonb_build_object('ok', true, 'token', v_raw_token, 'user', public._cv_sanitize_student(v_student));
END;
$$;

CREATE OR REPLACE FUNCTION public.rpc_get_session_user(p_token TEXT)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_sess RECORD;
  v_admin public.admin_accounts;
  v_student public.students;
BEGIN
  SELECT * INTO v_sess FROM public._cv_validate_session(p_token);
  IF NOT FOUND THEN
    RETURN jsonb_build_object('ok', false, 'user', NULL);
  END IF;

  IF v_sess.role = 'ADMIN' THEN
    SELECT * INTO v_admin FROM public.admin_accounts WHERE id = v_sess.user_id;
    IF NOT FOUND THEN
      RETURN jsonb_build_object('ok', false, 'user', NULL);
    END IF;
    RETURN jsonb_build_object('ok', true, 'user', public._cv_sanitize_admin(v_admin));
  END IF;

  SELECT * INTO v_student FROM public.students WHERE id = v_sess.user_id;
  IF NOT FOUND OR v_student.status <> 'ACTIVE' THEN
    RETURN jsonb_build_object('ok', false, 'user', NULL);
  END IF;
  RETURN jsonb_build_object('ok', true, 'user', public._cv_sanitize_student(v_student));
END;
$$;

CREATE OR REPLACE FUNCTION public.rpc_logout(p_token TEXT)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_hash TEXT;
BEGIN
  IF p_token IS NOT NULL AND length(trim(p_token)) > 0 THEN
    v_hash := encode(extensions.digest(trim(p_token), 'sha256'), 'hex');
    DELETE FROM public.sessions WHERE token_hash = v_hash;
  END IF;
  RETURN jsonb_build_object('ok', true);
END;
$$;

CREATE OR REPLACE FUNCTION public.rpc_set_private_password(
  p_token TEXT,
  p_current_credential TEXT,
  p_new_password TEXT
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_sess RECORD;
  v_admin public.admin_accounts;
  v_student public.students;
  v_curr TEXT := trim(COALESCE(p_current_credential, ''));
  v_new TEXT := trim(COALESCE(p_new_password, ''));
BEGIN
  SELECT * INTO v_sess FROM public._cv_validate_session(p_token);
  IF NOT FOUND THEN
    RETURN jsonb_build_object('ok', false, 'status', 401, 'message', 'Authentication required. Please log in.');
  END IF;

  IF v_curr = '' OR v_new = '' THEN
    RETURN jsonb_build_object('ok', false, 'status', 400, 'message', 'Current credential and new private password are required.');
  END IF;

  IF length(v_new) < 6 THEN
    RETURN jsonb_build_object('ok', false, 'status', 400, 'message', 'New private password must be at least 6 characters long.');
  END IF;

  IF v_sess.role = 'ADMIN' THEN
    SELECT * INTO v_admin FROM public.admin_accounts WHERE id = v_sess.user_id;
    IF NOT FOUND OR v_admin.credential_hash <> extensions.crypt(v_curr, v_admin.credential_hash) THEN
      RETURN jsonb_build_object('ok', false, 'status', 400, 'message', 'Current password is incorrect.');
    END IF;
    UPDATE public.admin_accounts
    SET credential_hash = extensions.crypt(v_new, extensions.gen_salt('bf'))
    WHERE id = v_admin.id
    RETURNING * INTO v_admin;
    RETURN jsonb_build_object('ok', true, 'user', public._cv_sanitize_admin(v_admin), 'message', 'Admin password updated successfully!');
  END IF;

  SELECT * INTO v_student FROM public.students WHERE id = v_sess.user_id;
  IF NOT FOUND OR v_student.credential_hash <> extensions.crypt(v_curr, v_student.credential_hash) THEN
    RETURN jsonb_build_object(
      'ok', false,
      'status', 400,
      'message', CASE
        WHEN COALESCE(v_student.has_private_password, false) THEN 'Current private password is incorrect.'
        ELSE 'Entered roll number does not match your assigned credential.'
      END
    );
  END IF;

  IF lower(v_new) = lower(trim(v_student.roll_number)) THEN
    RETURN jsonb_build_object('ok', false, 'status', 400, 'message', 'For your security, your private password cannot be identical to your roll number.');
  END IF;

  UPDATE public.students
  SET credential_hash = extensions.crypt(v_new, extensions.gen_salt('bf')),
      has_private_password = true,
      reset_token_hash = NULL,
      reset_token_expires_at = NULL,
      updated_at = now()
  WHERE id = v_student.id
  RETURNING * INTO v_student;

  RETURN jsonb_build_object('ok', true, 'user', public._cv_sanitize_student(v_student), 'message', 'Private password established successfully!');
END;
$$;

CREATE OR REPLACE FUNCTION public.rpc_reset_password_with_code(
  p_email TEXT,
  p_reset_code TEXT,
  p_new_password TEXT
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_email TEXT := lower(trim(COALESCE(p_email, '')));
  v_code TEXT := upper(trim(COALESCE(p_reset_code, '')));
  v_new TEXT := trim(COALESCE(p_new_password, ''));
  v_student public.students;
BEGIN
  IF v_email = '' OR v_code = '' OR v_new = '' THEN
    RETURN jsonb_build_object('ok', false, 'status', 400, 'message', 'Email address, admin reset code, and new password are required.');
  END IF;

  IF length(v_new) < 6 THEN
    RETURN jsonb_build_object('ok', false, 'status', 400, 'message', 'New private password must be at least 6 characters long.');
  END IF;

  SELECT * INTO v_student FROM public.students WHERE lower(email) = v_email LIMIT 1;
  IF NOT FOUND OR v_student.status <> 'ACTIVE' OR v_student.reset_token_hash IS NULL OR v_student.reset_token_expires_at IS NULL THEN
    RETURN jsonb_build_object('ok', false, 'status', 400, 'message', 'Invalid or expired reset code. Please request a reset code from your admin.');
  END IF;

  IF v_student.reset_token_expires_at <= now() THEN
    RETURN jsonb_build_object('ok', false, 'status', 400, 'message', 'Reset code has expired. Please request a new reset code from your admin.');
  END IF;

  IF v_student.reset_token_hash <> extensions.crypt(v_code, v_student.reset_token_hash) THEN
    RETURN jsonb_build_object('ok', false, 'status', 400, 'message', 'Invalid or expired reset code. Please check with your administrator.');
  END IF;

  IF lower(v_new) = lower(trim(v_student.roll_number)) THEN
    RETURN jsonb_build_object('ok', false, 'status', 400, 'message', 'Private password cannot be the same as your roll number.');
  END IF;

  UPDATE public.students
  SET credential_hash = extensions.crypt(v_new, extensions.gen_salt('bf')),
      has_private_password = true,
      reset_token_hash = NULL,
      reset_token_expires_at = NULL,
      updated_at = now()
  WHERE id = v_student.id;

  DELETE FROM public.sessions WHERE user_id = v_student.id;
  RETURN jsonb_build_object('ok', true, 'message', 'Private password reset successfully! You can now log in.');
END;
$$;

CREATE OR REPLACE FUNCTION public.rpc_update_profile(
  p_token TEXT,
  p_full_name TEXT,
  p_bio TEXT,
  p_avatar_url TEXT
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_sess RECORD;
  v_admin public.admin_accounts;
  v_student public.students;
  v_name TEXT := trim(COALESCE(p_full_name, ''));
BEGIN
  SELECT * INTO v_sess FROM public._cv_validate_session(p_token);
  IF NOT FOUND THEN
    RETURN jsonb_build_object('ok', false, 'status', 401, 'message', 'Authentication required.');
  END IF;

  IF v_name = '' THEN
    RETURN jsonb_build_object('ok', false, 'status', 400, 'message', 'Full name cannot be empty.');
  END IF;

  IF v_sess.role = 'ADMIN' THEN
    UPDATE public.admin_accounts
    SET full_name = v_name, bio = COALESCE(p_bio, ''), avatar_url = COALESCE(p_avatar_url, '')
    WHERE id = v_sess.user_id
    RETURNING * INTO v_admin;
    RETURN jsonb_build_object('ok', true, 'user', public._cv_sanitize_admin(v_admin));
  END IF;

  UPDATE public.students
  SET full_name = v_name, bio = COALESCE(p_bio, ''), avatar_url = COALESCE(p_avatar_url, ''), updated_at = now()
  WHERE id = v_sess.user_id
  RETURNING * INTO v_student;
  RETURN jsonb_build_object('ok', true, 'user', public._cv_sanitize_student(v_student));
END;
$$;

-- -----------------------------------------------------------------------------
-- 6. ADMIN STUDENT MANAGEMENT RPCs
-- -----------------------------------------------------------------------------

CREATE OR REPLACE FUNCTION public.rpc_admin_overview(p_token TEXT)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_sess RECORD;
  v_total INTEGER;
  v_active INTEGER;
  v_inactive INTEGER;
  v_recent JSONB;
BEGIN
  SELECT * INTO v_sess FROM public._cv_validate_session(p_token);
  IF NOT FOUND OR v_sess.role <> 'ADMIN' THEN
    RETURN jsonb_build_object('ok', false, 'status', 403, 'message', 'Administrator privileges required.');
  END IF;

  SELECT
    COUNT(*)::INTEGER,
    COALESCE(SUM(CASE WHEN status = 'ACTIVE' THEN 1 ELSE 0 END), 0)::INTEGER,
    COALESCE(SUM(CASE WHEN status = 'INACTIVE' THEN 1 ELSE 0 END), 0)::INTEGER
  INTO v_total, v_active, v_inactive
  FROM public.students;

  SELECT COALESCE(jsonb_agg(public._cv_sanitize_student(s)), '[]'::jsonb)
  INTO v_recent
  FROM (
    SELECT * FROM public.students ORDER BY created_at DESC LIMIT 5
  ) s;

  RETURN jsonb_build_object(
    'ok', true,
    'totalStudents', v_total,
    'activeStudents', v_active,
    'inactiveStudents', v_inactive,
    'recentStudents', v_recent
  );
END;
$$;

CREATE OR REPLACE FUNCTION public.rpc_admin_list_students(
  p_token TEXT,
  p_query TEXT DEFAULT '',
  p_status TEXT DEFAULT 'all'
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_sess RECORD;
  v_q TEXT := lower(trim(COALESCE(p_query, '')));
  v_status TEXT := upper(trim(COALESCE(p_status, 'all')));
  v_students JSONB;
BEGIN
  SELECT * INTO v_sess FROM public._cv_validate_session(p_token);
  IF NOT FOUND OR v_sess.role <> 'ADMIN' THEN
    RETURN jsonb_build_object('ok', false, 'status', 403, 'message', 'Administrator privileges required.');
  END IF;

  SELECT COALESCE(jsonb_agg(public._cv_sanitize_student(s)), '[]'::jsonb)
  INTO v_students
  FROM (
    SELECT * FROM public.students
    WHERE (v_status NOT IN ('ACTIVE', 'INACTIVE') OR status = v_status)
      AND (
        v_q = '' OR
        lower(full_name) LIKE '%' || v_q || '%' OR
        lower(email) LIKE '%' || v_q || '%' OR
        lower(roll_number) LIKE '%' || v_q || '%'
      )
    ORDER BY created_at DESC
  ) s;

  RETURN jsonb_build_object('ok', true, 'students', v_students);
END;
$$;

CREATE OR REPLACE FUNCTION public.rpc_admin_create_student(
  p_token TEXT,
  p_full_name TEXT,
  p_email TEXT,
  p_roll_number TEXT,
  p_status TEXT DEFAULT 'ACTIVE'
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_sess RECORD;
  v_name TEXT := trim(COALESCE(p_full_name, ''));
  v_email TEXT := lower(trim(COALESCE(p_email, '')));
  v_roll TEXT := trim(COALESCE(p_roll_number, ''));
  v_status TEXT := upper(trim(COALESCE(p_status, 'ACTIVE')));
  v_id TEXT;
  v_student public.students;
BEGIN
  SELECT * INTO v_sess FROM public._cv_validate_session(p_token);
  IF NOT FOUND OR v_sess.role <> 'ADMIN' THEN
    RETURN jsonb_build_object('ok', false, 'status', 403, 'message', 'Administrator privileges required.');
  END IF;

  IF v_name = '' OR v_email = '' OR v_roll = '' THEN
    RETURN jsonb_build_object('ok', false, 'status', 400, 'message', 'Full name, email address, and roll number are required.');
  END IF;

  IF v_status NOT IN ('ACTIVE', 'INACTIVE') THEN
    RETURN jsonb_build_object('ok', false, 'status', 400, 'message', 'Account status must be ACTIVE or INACTIVE.');
  END IF;

  IF EXISTS (SELECT 1 FROM public.admin_accounts WHERE lower(email) = v_email) THEN
    RETURN jsonb_build_object('ok', false, 'status', 409, 'message', 'This email address is reserved and cannot be used for a student account.');
  END IF;

  IF EXISTS (SELECT 1 FROM public.students WHERE lower(email) = v_email) THEN
    RETURN jsonb_build_object('ok', false, 'status', 409, 'message', 'A student account with this email address already exists.');
  END IF;

  IF EXISTS (SELECT 1 FROM public.students WHERE lower(roll_number) = lower(v_roll)) THEN
    RETURN jsonb_build_object('ok', false, 'status', 409, 'message', 'A student account with this roll number already exists.');
  END IF;

  v_id := 'stu-' || extensions.gen_random_uuid()::TEXT;

  INSERT INTO public.students (
    id, full_name, email, roll_number, status,
    credential_hash, has_private_password, bio, created_by_admin_id
  )
  VALUES (
    v_id, v_name, v_email, v_roll, v_status,
    extensions.crypt(v_roll, extensions.gen_salt('bf')),
    false,
    'Student enrolled in CodeViva C & C++ Academy.',
    v_sess.user_id
  )
  RETURNING * INTO v_student;

  INSERT INTO public.student_progress (user_id, course_id)
  VALUES (v_id, 'c'), (v_id, 'cpp')
  ON CONFLICT DO NOTHING;

  RETURN jsonb_build_object(
    'ok', true,
    'student', public._cv_sanitize_student(v_student),
    'message', 'Student account created successfully!'
  );
END;
$$;

CREATE OR REPLACE FUNCTION public.rpc_admin_update_student(
  p_token TEXT,
  p_student_id TEXT,
  p_full_name TEXT DEFAULT NULL,
  p_email TEXT DEFAULT NULL,
  p_roll_number TEXT DEFAULT NULL,
  p_status TEXT DEFAULT NULL
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_sess RECORD;
  v_existing public.students;
  v_name TEXT;
  v_email TEXT;
  v_roll TEXT;
  v_status TEXT;
  v_cred_hash TEXT;
BEGIN
  SELECT * INTO v_sess FROM public._cv_validate_session(p_token);
  IF NOT FOUND OR v_sess.role <> 'ADMIN' THEN
    RETURN jsonb_build_object('ok', false, 'status', 403, 'message', 'Administrator privileges required.');
  END IF;

  SELECT * INTO v_existing FROM public.students WHERE id = p_student_id;
  IF NOT FOUND THEN
    RETURN jsonb_build_object('ok', false, 'status', 404, 'message', 'Student account not found.');
  END IF;

  v_name := COALESCE(NULLIF(trim(p_full_name), ''), v_existing.full_name);
  v_email := lower(COALESCE(NULLIF(trim(p_email), ''), v_existing.email));
  v_roll := COALESCE(NULLIF(trim(p_roll_number), ''), v_existing.roll_number);
  v_status := upper(COALESCE(NULLIF(trim(p_status), ''), v_existing.status));

  IF v_status NOT IN ('ACTIVE', 'INACTIVE') THEN
    RETURN jsonb_build_object('ok', false, 'status', 400, 'message', 'Status must be ACTIVE or INACTIVE.');
  END IF;

  IF EXISTS (SELECT 1 FROM public.admin_accounts WHERE lower(email) = v_email) THEN
    RETURN jsonb_build_object('ok', false, 'status', 409, 'message', 'This email address is reserved.');
  END IF;

  IF EXISTS (SELECT 1 FROM public.students WHERE lower(email) = v_email AND id <> p_student_id) THEN
    RETURN jsonb_build_object('ok', false, 'status', 409, 'message', 'Another student account already uses this email address.');
  END IF;

  IF EXISTS (SELECT 1 FROM public.students WHERE lower(roll_number) = lower(v_roll) AND id <> p_student_id) THEN
    RETURN jsonb_build_object('ok', false, 'status', 409, 'message', 'Another student account already uses this roll number.');
  END IF;

  v_cred_hash := v_existing.credential_hash;
  IF v_roll <> v_existing.roll_number AND NOT v_existing.has_private_password THEN
    v_cred_hash := extensions.crypt(v_roll, extensions.gen_salt('bf'));
  END IF;

  UPDATE public.students
  SET full_name = v_name,
      email = v_email,
      roll_number = v_roll,
      status = v_status,
      credential_hash = v_cred_hash,
      updated_at = now()
  WHERE id = p_student_id
  RETURNING * INTO v_existing;

  IF v_status = 'INACTIVE' THEN
    DELETE FROM public.sessions WHERE user_id = p_student_id;
  END IF;

  RETURN jsonb_build_object(
    'ok', true,
    'student', public._cv_sanitize_student(v_existing),
    'message', 'Student account updated successfully.'
  );
END;
$$;

CREATE OR REPLACE FUNCTION public.rpc_admin_delete_student(p_token TEXT, p_student_id TEXT)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_sess RECORD;
BEGIN
  SELECT * INTO v_sess FROM public._cv_validate_session(p_token);
  IF NOT FOUND OR v_sess.role <> 'ADMIN' THEN
    RETURN jsonb_build_object('ok', false, 'status', 403, 'message', 'Administrator privileges required.');
  END IF;

  IF NOT EXISTS (SELECT 1 FROM public.students WHERE id = p_student_id) THEN
    RETURN jsonb_build_object('ok', false, 'status', 404, 'message', 'Student account not found.');
  END IF;

  DELETE FROM public.sessions WHERE user_id = p_student_id;
  DELETE FROM public.students WHERE id = p_student_id;

  RETURN jsonb_build_object('ok', true, 'message', 'Student account deleted successfully.');
END;
$$;

CREATE OR REPLACE FUNCTION public.rpc_admin_reset_student_password(
  p_token TEXT,
  p_student_id TEXT,
  p_mode TEXT DEFAULT 'reset-code'
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_sess RECORD;
  v_student public.students;
  v_code TEXT;
  v_expires TIMESTAMPTZ;
BEGIN
  SELECT * INTO v_sess FROM public._cv_validate_session(p_token);
  IF NOT FOUND OR v_sess.role <> 'ADMIN' THEN
    RETURN jsonb_build_object('ok', false, 'status', 403, 'message', 'Administrator privileges required.');
  END IF;

  SELECT * INTO v_student FROM public.students WHERE id = p_student_id;
  IF NOT FOUND THEN
    RETURN jsonb_build_object('ok', false, 'status', 404, 'message', 'Student account not found.');
  END IF;

  IF p_mode = 'roll-number' THEN
    UPDATE public.students
    SET credential_hash = extensions.crypt(v_student.roll_number, extensions.gen_salt('bf')),
        has_private_password = false,
        reset_token_hash = NULL,
        reset_token_expires_at = NULL,
        updated_at = now()
    WHERE id = p_student_id
    RETURNING * INTO v_student;

    DELETE FROM public.sessions WHERE user_id = p_student_id;
    RETURN jsonb_build_object(
      'ok', true,
      'student', public._cv_sanitize_student(v_student),
      'message', 'Account credential reset to assigned Roll Number.'
    );
  END IF;

  v_code := upper(encode(extensions.gen_random_bytes(4), 'hex'));
  v_expires := now() + interval '24 hours';

  UPDATE public.students
  SET reset_token_hash = extensions.crypt(v_code, extensions.gen_salt('bf')),
      reset_token_expires_at = v_expires,
      updated_at = now()
  WHERE id = p_student_id;

  RETURN jsonb_build_object(
    'ok', true,
    'resetCode', v_code,
    'expiresAt', v_expires,
    'message', 'One-time password reset code generated (valid 24 hours).'
  );
END;
$$;

-- -----------------------------------------------------------------------------
-- 7. STUDENT PROGRESS & QUIZ ATTEMPTS SYNC RPCs
-- -----------------------------------------------------------------------------

CREATE OR REPLACE FUNCTION public.rpc_student_get_progress(p_token TEXT)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_sess RECORD;
  v_progress JSONB;
  v_attempts JSONB;
BEGIN
  SELECT * INTO v_sess FROM public._cv_validate_session(p_token);
  IF NOT FOUND THEN
    RETURN jsonb_build_object('ok', false, 'status', 401, 'message', 'Authentication required.');
  END IF;

  IF v_sess.role <> 'STUDENT' THEN
    RETURN jsonb_build_object('ok', true, 'progress', '[]'::jsonb, 'quizAttempts', '[]'::jsonb);
  END IF;

  SELECT COALESCE(jsonb_agg(jsonb_build_object(
    'userId', r.user_id,
    'courseId', r.course_id,
    'completedTopicIds', r.completed_topic_ids,
    'completedUnitIds', r.completed_unit_ids,
    'completedPracticalIds', r.completed_practical_ids,
    'lastVisitedTopicId', r.last_visited_topic_id,
    'lastVisitedUnitId', r.last_visited_unit_id,
    'lastVisitedCourseId', r.last_visited_course_id,
    'streakDays', r.streak_days,
    'lastActiveDate', to_char(r.last_active_date, 'YYYY-MM-DD')
  )), '[]'::jsonb)
  INTO v_progress
  FROM public.student_progress r
  WHERE r.user_id = v_sess.user_id;

  SELECT COALESCE(jsonb_agg(jsonb_build_object(
    'id', a.id,
    'userId', a.user_id,
    'quizId', a.quiz_id,
    'unitId', a.unit_id,
    'courseId', a.course_id,
    'score', a.score,
    'totalQuestions', a.total_questions,
    'passed', a.passed,
    'completedAt', a.completed_at
  )), '[]'::jsonb)
  INTO v_attempts
  FROM (
    SELECT * FROM public.quiz_attempts WHERE user_id = v_sess.user_id ORDER BY completed_at DESC
  ) a;

  RETURN jsonb_build_object('ok', true, 'progress', v_progress, 'quizAttempts', v_attempts);
END;
$$;

CREATE OR REPLACE FUNCTION public.rpc_student_upsert_progress(
  p_token TEXT,
  p_course_id TEXT,
  p_progress JSONB
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_sess RECORD;
BEGIN
  SELECT * INTO v_sess FROM public._cv_validate_session(p_token);
  IF NOT FOUND OR v_sess.role <> 'STUDENT' THEN
    RETURN jsonb_build_object('ok', false, 'status', 403, 'message', 'Student authentication required.');
  END IF;

  IF p_course_id NOT IN ('c', 'cpp') THEN
    RETURN jsonb_build_object('ok', false, 'status', 400, 'message', 'Invalid courseId.');
  END IF;

  INSERT INTO public.student_progress (
    user_id, course_id, completed_topic_ids, completed_unit_ids, completed_practical_ids,
    last_visited_topic_id, last_visited_unit_id, last_visited_course_id,
    streak_days, last_active_date, updated_at
  )
  VALUES (
    v_sess.user_id,
    p_course_id,
    COALESCE(p_progress->'completedTopicIds', '[]'::jsonb),
    COALESCE(p_progress->'completedUnitIds', '[]'::jsonb),
    COALESCE(p_progress->'completedPracticalIds', '[]'::jsonb),
    p_progress->>'lastVisitedTopicId',
    p_progress->>'lastVisitedUnitId',
    p_progress->>'lastVisitedCourseId',
    GREATEST(1, COALESCE((p_progress->>'streakDays')::INTEGER, 1)),
    COALESCE(NULLIF(p_progress->>'lastActiveDate', '')::DATE, CURRENT_DATE),
    now()
  )
  ON CONFLICT (user_id, course_id) DO UPDATE SET
    completed_topic_ids = excluded.completed_topic_ids,
    completed_unit_ids = excluded.completed_unit_ids,
    completed_practical_ids = excluded.completed_practical_ids,
    last_visited_topic_id = excluded.last_visited_topic_id,
    last_visited_unit_id = excluded.last_visited_unit_id,
    last_visited_course_id = excluded.last_visited_course_id,
    streak_days = excluded.streak_days,
    last_active_date = excluded.last_active_date,
    updated_at = now();

  RETURN jsonb_build_object('ok', true);
END;
$$;

CREATE OR REPLACE FUNCTION public.rpc_student_record_quiz_attempt(
  p_token TEXT,
  p_attempt JSONB
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_sess RECORD;
  v_id TEXT := 'qa-' || extensions.gen_random_uuid()::TEXT;
  v_course TEXT := CASE WHEN p_attempt->>'courseId' = 'cpp' THEN 'cpp' ELSE 'c' END;
BEGIN
  SELECT * INTO v_sess FROM public._cv_validate_session(p_token);
  IF NOT FOUND OR v_sess.role <> 'STUDENT' THEN
    RETURN jsonb_build_object('ok', false, 'status', 403, 'message', 'Student authentication required.');
  END IF;

  INSERT INTO public.quiz_attempts (
    id, user_id, quiz_id, unit_id, course_id, score, total_questions, passed
  )
  VALUES (
    v_id,
    v_sess.user_id,
    COALESCE(p_attempt->>'quizId', ''),
    COALESCE(p_attempt->>'unitId', ''),
    v_course,
    COALESCE((p_attempt->>'score')::INTEGER, 0),
    COALESCE((p_attempt->>'totalQuestions')::INTEGER, 0),
    COALESCE((p_attempt->>'passed')::BOOLEAN, false)
  );

  RETURN jsonb_build_object('ok', true, 'id', v_id);
END;
$$;

-- Allow the Supabase anon key to invoke ONLY our validated RPC functions
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_login(TEXT, TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_get_session_user(TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_logout(TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_set_private_password(TEXT, TEXT, TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_reset_password_with_code(TEXT, TEXT, TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_update_profile(TEXT, TEXT, TEXT, TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_admin_overview(TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_admin_list_students(TEXT, TEXT, TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_admin_create_student(TEXT, TEXT, TEXT, TEXT, TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_admin_update_student(TEXT, TEXT, TEXT, TEXT, TEXT, TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_admin_delete_student(TEXT, TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_admin_reset_student_password(TEXT, TEXT, TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_student_get_progress(TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_student_upsert_progress(TEXT, TEXT, JSONB) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_student_record_quiz_attempt(TEXT, JSONB) TO anon, authenticated;
