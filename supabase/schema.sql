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
  division TEXT NOT NULL DEFAULT '',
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

ALTER TABLE public.students
  ADD COLUMN IF NOT EXISTS division TEXT NOT NULL DEFAULT '';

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
  time_taken_seconds INTEGER NOT NULL DEFAULT 0,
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
    'division', COALESCE(r.division, ''),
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

DROP FUNCTION IF EXISTS public.rpc_admin_list_students(TEXT, TEXT, TEXT);
DROP FUNCTION IF EXISTS public.rpc_admin_create_student(TEXT, TEXT, TEXT, TEXT, TEXT);
DROP FUNCTION IF EXISTS public.rpc_admin_update_student(TEXT, TEXT, TEXT, TEXT, TEXT, TEXT);

CREATE OR REPLACE FUNCTION public.rpc_admin_list_students(
  p_token TEXT,
  p_query TEXT DEFAULT '',
  p_status TEXT DEFAULT 'all',
  p_division TEXT DEFAULT 'all'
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
  v_division TEXT := lower(trim(COALESCE(p_division, 'all')));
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
      AND (v_division = '' OR v_division = 'all' OR lower(COALESCE(division, '')) = v_division)
      AND (
        v_q = '' OR
        lower(full_name) LIKE '%' || v_q || '%' OR
        lower(email) LIKE '%' || v_q || '%' OR
        lower(roll_number) LIKE '%' || v_q || '%' OR
        lower(COALESCE(division, '')) LIKE '%' || v_q || '%'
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
  p_status TEXT DEFAULT 'ACTIVE',
  p_division TEXT DEFAULT ''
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
  v_division TEXT := trim(COALESCE(p_division, ''));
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
    id, full_name, email, roll_number, division, status,
    credential_hash, has_private_password, bio, created_by_admin_id
  )
  VALUES (
    v_id, v_name, v_email, v_roll, v_division, v_status,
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
  p_status TEXT DEFAULT NULL,
  p_division TEXT DEFAULT NULL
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
  v_division TEXT;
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
  v_division := CASE
    WHEN p_division IS NULL THEN COALESCE(v_existing.division, '')
    ELSE trim(p_division)
  END;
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
      division = v_division,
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
    'timeTakenSeconds', COALESCE(a.time_taken_seconds, 0),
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
    id, user_id, quiz_id, unit_id, course_id, score, total_questions, passed, time_taken_seconds
  )
  VALUES (
    v_id,
    v_sess.user_id,
    COALESCE(p_attempt->>'quizId', ''),
    COALESCE(p_attempt->>'unitId', ''),
    v_course,
    COALESCE((p_attempt->>'score')::INTEGER, 0),
    COALESCE((p_attempt->>'totalQuestions')::INTEGER, 0),
    COALESCE((p_attempt->>'passed')::BOOLEAN, false),
    GREATEST(0, COALESCE((p_attempt->>'timeTakenSeconds')::INTEGER, 0))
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
GRANT EXECUTE ON FUNCTION public.rpc_admin_list_students(TEXT, TEXT, TEXT, TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_admin_create_student(TEXT, TEXT, TEXT, TEXT, TEXT, TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_admin_update_student(TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_admin_delete_student(TEXT, TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_admin_reset_student_password(TEXT, TEXT, TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_student_get_progress(TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_student_upsert_progress(TEXT, TEXT, JSONB) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_student_record_quiz_attempt(TEXT, JSONB) TO anon, authenticated;

-- -----------------------------------------------------------------------------
-- 8. GAMIFIED UNIT 1 STAGE PROGRESS, XP TRANSACTIONS, BADGES & ADMIN CONFIGS
-- -----------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS public.stage_progress (
  user_id TEXT NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  course_id TEXT NOT NULL CHECK (course_id IN ('c', 'cpp')),
  unit_id TEXT NOT NULL,
  topic_id TEXT NOT NULL,
  stage_id TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'UNLOCKED' CHECK (status IN ('LOCKED', 'UNLOCKED', 'IN_PROGRESS', 'COMPLETED')),
  completed_sections JSONB NOT NULL DEFAULT '[]'::jsonb,
  boss_score INTEGER NOT NULL DEFAULT 0,
  boss_max_score INTEGER NOT NULL DEFAULT 0,
  attempts_count INTEGER NOT NULL DEFAULT 0,
  xp_earned INTEGER NOT NULL DEFAULT 0,
  completed_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, course_id, stage_id)
);

CREATE INDEX IF NOT EXISTS idx_stage_progress_user_unit
  ON public.stage_progress (user_id, unit_id);

CREATE TABLE IF NOT EXISTS public.xp_transactions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  course_id TEXT NOT NULL CHECK (course_id IN ('c', 'cpp')),
  unit_id TEXT NOT NULL,
  stage_id TEXT NOT NULL,
  activity_key TEXT NOT NULL CHECK (activity_key IN ('concept', 'activity', 'practice', 'exam', 'boss', 'topic_bonus', 'unit_bonus')),
  xp_amount INTEGER NOT NULL,
  reason TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_xp_transactions_unique
  ON public.xp_transactions (user_id, stage_id, activity_key);

CREATE INDEX IF NOT EXISTS idx_xp_transactions_user
  ON public.xp_transactions (user_id, created_at DESC);

CREATE TABLE IF NOT EXISTS public.student_badges (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  badge_code TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  icon TEXT NOT NULL DEFAULT '🏆',
  earned_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_student_badges_unique
  ON public.student_badges (user_id, badge_code);

CREATE TABLE IF NOT EXISTS public.stage_configs (
  stage_id TEXT PRIMARY KEY,
  topic_id TEXT NOT NULL,
  unit_id TEXT NOT NULL,
  course_id TEXT NOT NULL CHECK (course_id IN ('c', 'cpp')),
  stage_number INTEGER NOT NULL DEFAULT 1,
  title TEXT NOT NULL DEFAULT '',
  subtitle TEXT NOT NULL DEFAULT '',
  passing_percent INTEGER NOT NULL DEFAULT 60 CHECK (passing_percent BETWEEN 1 AND 100),
  xp_per_stage INTEGER NOT NULL DEFAULT 100,
  published BOOLEAN NOT NULL DEFAULT true,
  force_unlocked BOOLEAN NOT NULL DEFAULT false,
  custom_payload JSONB,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_stage_configs_topic
  ON public.stage_configs (course_id, unit_id, topic_id);

CREATE TABLE IF NOT EXISTS public.learning_settings (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

INSERT INTO public.learning_settings (key, value)
VALUES ('stage_lock', '{"sequentialLockEnabled": true}'::jsonb)
ON CONFLICT (key) DO NOTHING;

ALTER TABLE public.stage_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.xp_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.student_badges ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.stage_configs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.learning_settings ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.rpc_student_get_gamified_state(
  p_token TEXT,
  p_course_id TEXT DEFAULT 'c'
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_sess RECORD;
  v_course TEXT := CASE WHEN p_course_id = 'cpp' THEN 'cpp' ELSE 'c' END;
  v_stage_progress JSONB;
  v_total_xp INTEGER;
  v_tx JSONB;
  v_badges JSONB;
  v_configs JSONB;
  v_lock JSONB;
BEGIN
  SELECT * INTO v_sess FROM public._cv_validate_session(p_token);
  IF NOT FOUND THEN
    RETURN jsonb_build_object('ok', false, 'status', 401, 'message', 'Authentication required.');
  END IF;

  SELECT COALESCE(jsonb_agg(jsonb_build_object(
    'userId', sp.user_id,
    'courseId', sp.course_id,
    'unitId', sp.unit_id,
    'topicId', sp.topic_id,
    'stageId', sp.stage_id,
    'status', sp.status,
    'completedSections', sp.completed_sections,
    'bossScore', sp.boss_score,
    'bossMaxScore', sp.boss_max_score,
    'attemptsCount', sp.attempts_count,
    'xpEarned', sp.xp_earned,
    'completedAt', sp.completed_at,
    'updatedAt', sp.updated_at
  )), '[]'::jsonb)
  INTO v_stage_progress
  FROM public.stage_progress sp
  WHERE sp.user_id = v_sess.user_id AND sp.course_id = v_course;

  SELECT COALESCE(SUM(xp_amount), 0)::INTEGER
  INTO v_total_xp
  FROM public.xp_transactions
  WHERE user_id = v_sess.user_id;

  SELECT COALESCE(jsonb_agg(jsonb_build_object(
    'id', x.id,
    'courseId', x.course_id,
    'unitId', x.unit_id,
    'stageId', x.stage_id,
    'activityKey', x.activity_key,
    'xpAmount', x.xp_amount,
    'reason', x.reason,
    'createdAt', x.created_at
  )), '[]'::jsonb)
  INTO v_tx
  FROM (
    SELECT * FROM public.xp_transactions
    WHERE user_id = v_sess.user_id
    ORDER BY created_at DESC
    LIMIT 100
  ) x;

  SELECT COALESCE(jsonb_agg(jsonb_build_object(
    'id', b.id,
    'badgeCode', b.badge_code,
    'title', b.title,
    'description', b.description,
    'icon', b.icon,
    'earnedAt', b.earned_at
  )), '[]'::jsonb)
  INTO v_badges
  FROM public.student_badges b
  WHERE b.user_id = v_sess.user_id;

  SELECT COALESCE(jsonb_agg(jsonb_build_object(
    'stageId', sc.stage_id,
    'topicId', sc.topic_id,
    'unitId', sc.unit_id,
    'courseId', sc.course_id,
    'stageNumber', sc.stage_number,
    'title', sc.title,
    'subtitle', sc.subtitle,
    'passingPercent', sc.passing_percent,
    'xpPerStage', sc.xp_per_stage,
    'published', sc.published,
    'forceUnlocked', sc.force_unlocked,
    'customPayload', sc.custom_payload,
    'updatedAt', sc.updated_at
  )), '[]'::jsonb)
  INTO v_configs
  FROM public.stage_configs sc
  WHERE sc.course_id = v_course;

  SELECT value INTO v_lock FROM public.learning_settings WHERE key = 'stage_lock';

  RETURN jsonb_build_object(
    'ok', true,
    'stageProgress', v_stage_progress,
    'totalXp', v_total_xp,
    'xpTransactions', v_tx,
    'badges', v_badges,
    'stageConfigs', v_configs,
    'settings', COALESCE(v_lock, '{"sequentialLockEnabled": true}'::jsonb)
  );
END;
$$;

CREATE OR REPLACE FUNCTION public.rpc_student_submit_stage_activity(
  p_token TEXT,
  p_course_id TEXT,
  p_unit_id TEXT,
  p_topic_id TEXT,
  p_stage_id TEXT,
  p_activity_key TEXT,
  p_score INTEGER DEFAULT 0,
  p_max_score INTEGER DEFAULT 0,
  p_passed BOOLEAN DEFAULT true
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_sess RECORD;
  v_course TEXT := CASE WHEN p_course_id = 'cpp' THEN 'cpp' ELSE 'c' END;
  v_existing public.stage_progress;
  v_sections JSONB := '[]'::jsonb;
  v_passing INTEGER := 60;
  v_xp_per_stage INTEGER := 100;
  v_section_xp INTEGER := 20;
  v_passed BOOLEAN := COALESCE(p_passed, true);
  v_awarded INTEGER := 0;
  v_already_claimed BOOLEAN := false;
  v_tx_id TEXT;
  v_new_status TEXT;
  v_topic_completed INTEGER := 0;
  v_unit_completed INTEGER := 0;
  v_total_xp INTEGER := 0;
  v_new_badges JSONB := '[]'::jsonb;
  v_badge_id TEXT;
BEGIN
  SELECT * INTO v_sess FROM public._cv_validate_session(p_token);
  IF NOT FOUND THEN
    RETURN jsonb_build_object('ok', false, 'status', 401, 'message', 'Authentication required.');
  END IF;

  IF p_activity_key NOT IN ('concept', 'activity', 'practice', 'exam', 'boss') THEN
    RETURN jsonb_build_object('ok', false, 'status', 400, 'message', 'Invalid activity key.');
  END IF;

  IF v_sess.role <> 'STUDENT' THEN
    RETURN jsonb_build_object(
      'ok', true,
      'awardedXp', 0,
      'alreadyClaimed', true,
      'passed', true,
      'totalXp', 0,
      'newBadges', '[]'::jsonb
    );
  END IF;

  SELECT passing_percent, xp_per_stage
  INTO v_passing, v_xp_per_stage
  FROM public.stage_configs
  WHERE stage_id = p_stage_id;

  v_passing := COALESCE(v_passing, 60);
  v_section_xp := GREATEST(5, COALESCE(v_xp_per_stage, 100) / 5);

  IF p_activity_key = 'boss' AND COALESCE(p_max_score, 0) > 0 THEN
    v_passed := ((p_score * 100.0) / p_max_score) >= v_passing;
  END IF;

  SELECT * INTO v_existing
  FROM public.stage_progress
  WHERE user_id = v_sess.user_id AND course_id = v_course AND stage_id = p_stage_id;

  IF FOUND THEN
    v_sections := COALESCE(v_existing.completed_sections, '[]'::jsonb);
  END IF;

  IF v_passed AND NOT (p_activity_key = 'boss' AND COALESCE(v_existing.status, '') = 'COMPLETED') THEN
    IF NOT (v_sections ? p_activity_key) THEN
      v_sections := v_sections || to_jsonb(p_activity_key);
    END IF;

    v_tx_id := 'xp-' || extensions.gen_random_uuid()::TEXT;
    INSERT INTO public.xp_transactions (
      id, user_id, course_id, unit_id, stage_id, activity_key, xp_amount, reason
    )
    VALUES (
      v_tx_id,
      v_sess.user_id,
      v_course,
      p_unit_id,
      p_stage_id,
      p_activity_key,
      v_section_xp,
      'Completed ' || p_activity_key || ' in ' || p_stage_id
    )
    ON CONFLICT (user_id, stage_id, activity_key) DO NOTHING;

    IF FOUND THEN
      v_awarded := v_section_xp;
      v_already_claimed := false;
    ELSE
      v_awarded := 0;
      v_already_claimed := true;
    END IF;
  ELSIF p_activity_key = 'boss' AND COALESCE(v_existing.status, '') = 'COMPLETED' THEN
    v_already_claimed := true;
  END IF;

  v_new_status := CASE
    WHEN COALESCE(v_existing.status, 'UNLOCKED') = 'COMPLETED' THEN 'COMPLETED'
    WHEN p_activity_key = 'boss' AND v_passed THEN 'COMPLETED'
    ELSE 'IN_PROGRESS'
  END;

  INSERT INTO public.stage_progress (
    user_id, course_id, unit_id, topic_id, stage_id, status, completed_sections,
    boss_score, boss_max_score, attempts_count, xp_earned, completed_at, updated_at
  )
  VALUES (
    v_sess.user_id,
    v_course,
    p_unit_id,
    p_topic_id,
    p_stage_id,
    v_new_status,
    v_sections,
    CASE WHEN p_activity_key = 'boss' THEN GREATEST(0, COALESCE(p_score, 0)) ELSE 0 END,
    CASE WHEN p_activity_key = 'boss' THEN GREATEST(0, COALESCE(p_max_score, 0)) ELSE 0 END,
    CASE WHEN p_activity_key = 'boss' THEN 1 ELSE 0 END,
    v_awarded,
    CASE WHEN v_new_status = 'COMPLETED' THEN now() ELSE NULL END,
    now()
  )
  ON CONFLICT (user_id, course_id, stage_id) DO UPDATE SET
    status = CASE
      WHEN public.stage_progress.status = 'COMPLETED' THEN 'COMPLETED'
      WHEN v_new_status = 'COMPLETED' THEN 'COMPLETED'
      ELSE 'IN_PROGRESS'
    END,
    completed_sections = v_sections,
    boss_score = CASE
      WHEN p_activity_key = 'boss' AND public.stage_progress.status = 'COMPLETED' THEN public.stage_progress.boss_score
      WHEN p_activity_key = 'boss' THEN GREATEST(0, COALESCE(p_score, 0))
      ELSE public.stage_progress.boss_score
    END,
    boss_max_score = CASE
      WHEN p_activity_key = 'boss' AND public.stage_progress.status = 'COMPLETED' THEN public.stage_progress.boss_max_score
      WHEN p_activity_key = 'boss' THEN GREATEST(0, COALESCE(p_max_score, 0))
      ELSE public.stage_progress.boss_max_score
    END,
    attempts_count = CASE
      WHEN p_activity_key = 'boss' AND public.stage_progress.status = 'COMPLETED' THEN public.stage_progress.attempts_count
      ELSE public.stage_progress.attempts_count + CASE WHEN p_activity_key = 'boss' THEN 1 ELSE 0 END
    END,
    xp_earned = public.stage_progress.xp_earned + v_awarded,
    completed_at = COALESCE(public.stage_progress.completed_at, CASE WHEN v_new_status = 'COMPLETED' THEN now() ELSE NULL END),
    updated_at = now()
  RETURNING * INTO v_existing;

  IF p_activity_key = 'boss' AND v_passed AND COALESCE(p_max_score, 0) > 0 AND v_new_status = 'COMPLETED' AND NOT v_already_claimed THEN
    INSERT INTO public.quiz_attempts (
      id, user_id, quiz_id, unit_id, course_id, score, total_questions, passed, time_taken_seconds
    )
    VALUES (
      'qa-' || extensions.gen_random_uuid()::TEXT,
      v_sess.user_id,
      p_stage_id || '-boss',
      p_unit_id,
      v_course,
      p_score,
      p_max_score,
      true,
      0
    );
  END IF;

  IF v_new_status = 'COMPLETED' THEN
    v_badge_id := 'bdg-' || extensions.gen_random_uuid()::TEXT;
    INSERT INTO public.student_badges (id, user_id, badge_code, title, description, icon)
    VALUES (
      v_badge_id,
      v_sess.user_id,
      'first_stage_clear',
      'CodeViva Pathfinder',
      'Passed your very first interactive stage Boss Challenge!',
      '🚀'
    )
    ON CONFLICT (user_id, badge_code) DO NOTHING;
    IF FOUND THEN
      v_new_badges := v_new_badges || jsonb_build_object('badgeCode', 'first_stage_clear', 'title', 'CodeViva Pathfinder', 'icon', '🚀');
    END IF;

    SELECT COUNT(*)::INTEGER INTO v_topic_completed
    FROM public.stage_progress
    WHERE user_id = v_sess.user_id AND course_id = v_course AND topic_id = p_topic_id AND status = 'COMPLETED';

    IF v_topic_completed >= 6 THEN
      v_badge_id := 'bdg-' || extensions.gen_random_uuid()::TEXT;
      INSERT INTO public.student_badges (id, user_id, badge_code, title, description, icon)
      VALUES (
        v_badge_id,
        v_sess.user_id,
        'topic_master_' || p_topic_id,
        'Topic Champion (' || upper(p_topic_id) || ')',
        'Completed all 6 gamified learning stages in ' || p_topic_id || '.',
        '🏅'
      )
      ON CONFLICT (user_id, badge_code) DO NOTHING;
      IF FOUND THEN
        v_new_badges := v_new_badges || jsonb_build_object('badgeCode', 'topic_master_' || p_topic_id, 'title', 'Topic Champion', 'icon', '🏅');
      END IF;

      INSERT INTO public.xp_transactions (
        id, user_id, course_id, unit_id, stage_id, activity_key, xp_amount, reason
      )
      VALUES (
        'xp-' || extensions.gen_random_uuid()::TEXT,
        v_sess.user_id, v_course, p_unit_id, p_topic_id, 'topic_bonus', 50,
        'Topic Mastery Bonus: ' || p_topic_id
      )
      ON CONFLICT (user_id, stage_id, activity_key) DO NOTHING;
      IF FOUND THEN
        v_awarded := v_awarded + 50;
      END IF;
    END IF;

    IF p_unit_id = 'c-unit-1' THEN
      SELECT COUNT(*)::INTEGER INTO v_unit_completed
      FROM public.stage_progress
      WHERE user_id = v_sess.user_id AND course_id = 'c' AND unit_id = 'c-unit-1' AND status = 'COMPLETED';

      IF v_unit_completed >= 30 THEN
        INSERT INTO public.student_badges (id, user_id, badge_code, title, description, icon)
        VALUES (
          'bdg-' || extensions.gen_random_uuid()::TEXT,
          v_sess.user_id,
          'unit1_certificate',
          'Unit 1 Master Certificate',
          'Conquered all 5 Topics and 30 Stages of Unit 1: Program Planning & C Programming!',
          '🎓'
        )
        ON CONFLICT (user_id, badge_code) DO NOTHING;
        IF FOUND THEN
          v_new_badges := v_new_badges || jsonb_build_object('badgeCode', 'unit1_certificate', 'title', 'Unit 1 Master Certificate', 'icon', '🎓');
        END IF;

        INSERT INTO public.xp_transactions (
          id, user_id, course_id, unit_id, stage_id, activity_key, xp_amount, reason
        )
        VALUES (
          'xp-' || extensions.gen_random_uuid()::TEXT,
          v_sess.user_id, 'c', 'c-unit-1', 'c-unit-1', 'unit_bonus', 200,
          'Unit 1 Championship Graduation Bonus'
        )
        ON CONFLICT (user_id, stage_id, activity_key) DO NOTHING;
        IF FOUND THEN
          v_awarded := v_awarded + 200;
        END IF;
      END IF;
    END IF;
  END IF;

  SELECT COALESCE(SUM(xp_amount), 0)::INTEGER INTO v_total_xp
  FROM public.xp_transactions WHERE user_id = v_sess.user_id;

  RETURN jsonb_build_object(
    'ok', true,
    'passed', v_passed,
    'awardedXp', v_awarded,
    'alreadyClaimed', v_already_claimed,
    'totalXp', v_total_xp,
    'newBadges', v_new_badges,
    'stageProgress', jsonb_build_object(
      'userId', v_existing.user_id,
      'courseId', v_existing.course_id,
      'unitId', v_existing.unit_id,
      'topicId', v_existing.topic_id,
      'stageId', v_existing.stage_id,
      'status', v_existing.status,
      'completedSections', v_existing.completed_sections,
      'bossScore', v_existing.boss_score,
      'bossMaxScore', v_existing.boss_max_score,
      'attemptsCount', v_existing.attempts_count,
      'xpEarned', v_existing.xp_earned,
      'completedAt', v_existing.completed_at,
      'updatedAt', v_existing.updated_at
    )
  );
END;
$$;

CREATE OR REPLACE FUNCTION public.rpc_get_leaderboard(
  p_token TEXT,
  p_limit INTEGER DEFAULT 25
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_sess RECORD;
  v_entries JSONB;
BEGIN
  SELECT * INTO v_sess FROM public._cv_validate_session(p_token);
  IF NOT FOUND THEN
    RETURN jsonb_build_object('ok', false, 'status', 401, 'message', 'Authentication required.');
  END IF;

  SELECT COALESCE(jsonb_agg(row_to_json(t)), '[]'::jsonb)
  INTO v_entries
  FROM (
    SELECT
      s.id,
      s.full_name AS "fullName",
      s.roll_number AS "studentId",
      COALESCE(s.avatar_url, '') AS "avatarUrl",
      COALESCE(s.streak_days, 1) AS "streakDays",
      COALESCE((SELECT SUM(x.xp_amount) FROM public.xp_transactions x WHERE x.user_id = s.id), 0)::INTEGER AS xp,
      COALESCE((SELECT COUNT(*) FROM public.stage_progress sp WHERE sp.user_id = s.id AND sp.status = 'COMPLETED'), 0)::INTEGER AS "completedStages",
      COALESCE((SELECT COUNT(*) FROM public.student_badges sb WHERE sb.user_id = s.id), 0)::INTEGER AS "badgesCount",
      (s.id = v_sess.user_id) AS "isCurrentUser"
    FROM public.students s
    WHERE s.status = 'ACTIVE'
    ORDER BY xp DESC, "completedStages" DESC, "streakDays" DESC, s.created_at ASC
    LIMIT GREATEST(1, LEAST(COALESCE(p_limit, 25), 100))
  ) t;

  RETURN jsonb_build_object('ok', true, 'entries', v_entries);
END;
$$;

CREATE OR REPLACE FUNCTION public.rpc_admin_upsert_stage_config(
  p_token TEXT,
  p_config JSONB
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_sess RECORD;
  v_stage_id TEXT := trim(COALESCE(p_config->>'stageId', ''));
BEGIN
  SELECT * INTO v_sess FROM public._cv_validate_session(p_token);
  IF NOT FOUND OR v_sess.role <> 'ADMIN' THEN
    RETURN jsonb_build_object('ok', false, 'status', 403, 'message', 'Administrator privileges required.');
  END IF;

  IF v_stage_id = '' THEN
    RETURN jsonb_build_object('ok', false, 'status', 400, 'message', 'stageId is required.');
  END IF;

  INSERT INTO public.stage_configs (
    stage_id, topic_id, unit_id, course_id, stage_number, title, subtitle,
    passing_percent, xp_per_stage, published, force_unlocked, custom_payload, updated_at
  )
  VALUES (
    v_stage_id,
    COALESCE(p_config->>'topicId', ''),
    COALESCE(p_config->>'unitId', 'c-unit-1'),
    CASE WHEN p_config->>'courseId' = 'cpp' THEN 'cpp' ELSE 'c' END,
    GREATEST(1, COALESCE((p_config->>'stageNumber')::INTEGER, 1)),
    COALESCE(p_config->>'title', ''),
    COALESCE(p_config->>'subtitle', ''),
    LEAST(100, GREATEST(1, COALESCE((p_config->>'passingPercent')::INTEGER, 60))),
    GREATEST(10, COALESCE((p_config->>'xpPerStage')::INTEGER, 100)),
    COALESCE((p_config->>'published')::BOOLEAN, true),
    COALESCE((p_config->>'forceUnlocked')::BOOLEAN, false),
    p_config->'customPayload',
    now()
  )
  ON CONFLICT (stage_id) DO UPDATE SET
    title = COALESCE(NULLIF(excluded.title, ''), public.stage_configs.title),
    subtitle = excluded.subtitle,
    passing_percent = excluded.passing_percent,
    xp_per_stage = excluded.xp_per_stage,
    published = excluded.published,
    force_unlocked = excluded.force_unlocked,
    custom_payload = COALESCE(excluded.custom_payload, public.stage_configs.custom_payload),
    updated_at = now();

  RETURN jsonb_build_object('ok', true, 'stageId', v_stage_id);
END;
$$;

CREATE OR REPLACE FUNCTION public.rpc_admin_update_learning_settings(
  p_token TEXT,
  p_settings JSONB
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
  IF NOT FOUND OR v_sess.role <> 'ADMIN' THEN
    RETURN jsonb_build_object('ok', false, 'status', 403, 'message', 'Administrator privileges required.');
  END IF;

  INSERT INTO public.learning_settings (key, value, updated_at)
  VALUES ('stage_lock', COALESCE(p_settings, '{"sequentialLockEnabled": true}'::jsonb), now())
  ON CONFLICT (key) DO UPDATE SET
    value = excluded.value,
    updated_at = now();

  RETURN jsonb_build_object('ok', true, 'settings', p_settings);
END;
$$;

CREATE OR REPLACE FUNCTION public.rpc_admin_get_unit1_analytics(p_token TEXT)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_sess RECORD;
  v_students JSONB;
  v_recent_quizzes JSONB;
BEGIN
  SELECT * INTO v_sess FROM public._cv_validate_session(p_token);
  IF NOT FOUND OR v_sess.role <> 'ADMIN' THEN
    RETURN jsonb_build_object('ok', false, 'status', 403, 'message', 'Administrator privileges required.');
  END IF;

  SELECT COALESCE(jsonb_agg(row_to_json(t)), '[]'::jsonb)
  INTO v_students
  FROM (
    SELECT
      s.id,
      s.full_name AS "fullName",
      s.email,
      s.roll_number AS "rollNumber",
      s.status,
      COALESCE(s.streak_days, 1) AS "streakDays",
      COALESCE((SELECT SUM(x.xp_amount) FROM public.xp_transactions x WHERE x.user_id = s.id), 0)::INTEGER AS "totalXp",
      COALESCE((SELECT COUNT(*) FROM public.stage_progress sp WHERE sp.user_id = s.id AND sp.unit_id = 'c-unit-1' AND sp.status = 'COMPLETED'), 0)::INTEGER AS "unit1CompletedStages",
      COALESCE((SELECT COUNT(*) FROM public.student_badges sb WHERE sb.user_id = s.id), 0)::INTEGER AS "badgesCount"
    FROM public.students s
    ORDER BY "totalXp" DESC, s.created_at DESC
  ) t;

  SELECT COALESCE(jsonb_agg(row_to_json(q)), '[]'::jsonb)
  INTO v_recent_quizzes
  FROM (
    SELECT
      qa.id,
      s.full_name AS "studentName",
      s.roll_number AS "rollNumber",
      qa.quiz_id AS "quizId",
      qa.unit_id AS "unitId",
      qa.score,
      qa.total_questions AS "totalQuestions",
      qa.passed,
      COALESCE(qa.time_taken_seconds, 0)::INTEGER AS "timeTakenSeconds",
      qa.completed_at AS "completedAt"
    FROM public.quiz_attempts qa
    JOIN public.students s ON s.id = qa.user_id
    ORDER BY qa.completed_at DESC
    LIMIT 25
  ) q;

  RETURN jsonb_build_object('ok', true, 'students', v_students, 'recentQuizzes', v_recent_quizzes);
END;
$$;

GRANT EXECUTE ON FUNCTION public.rpc_student_get_gamified_state(TEXT, TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_student_submit_stage_activity(TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, INTEGER, INTEGER, BOOLEAN) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_get_leaderboard(TEXT, INTEGER) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_admin_upsert_stage_config(TEXT, JSONB) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_admin_update_learning_settings(TEXT, JSONB) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_admin_get_unit1_analytics(TEXT) TO anon, authenticated;

CREATE OR REPLACE FUNCTION public.rpc_admin_get_students_progress(p_token TEXT)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_sess RECORD;
  v_students JSONB;
BEGIN
  SELECT * INTO v_sess FROM public._cv_validate_session(p_token);
  IF NOT FOUND OR v_sess.role <> 'ADMIN' THEN
    RETURN jsonb_build_object('ok', false, 'status', 403, 'message', 'Administrator privileges required.');
  END IF;

  WITH xp_agg AS (
    SELECT user_id, COALESCE(SUM(xp_amount), 0)::INTEGER AS total_xp
    FROM public.xp_transactions
    GROUP BY user_id
  ),
  badge_agg AS (
    SELECT user_id, COUNT(*)::INTEGER AS badges_count
    FROM public.student_badges
    GROUP BY user_id
  ),
  unit_stage_agg AS (
    SELECT
      user_id,
      jsonb_agg(
        jsonb_build_object(
          'courseId', course_id,
          'unitId', unit_id,
          'completedStages', completed_stages,
          'attemptedStages', attempted_stages,
          'bossScore', boss_score,
          'bossMaxScore', boss_max_score,
          'xpEarned', xp_earned
        )
      ) AS summaries
    FROM (
      SELECT
        user_id,
        course_id,
        unit_id,
        COUNT(*) FILTER (WHERE status = 'COMPLETED')::INTEGER AS completed_stages,
        COUNT(*) FILTER (WHERE attempts_count >= 1 OR status = 'COMPLETED')::INTEGER AS attempted_stages,
        COALESCE(SUM(boss_score), 0)::INTEGER AS boss_score,
        COALESCE(SUM(boss_max_score), 0)::INTEGER AS boss_max_score,
        COALESCE(SUM(xp_earned), 0)::INTEGER AS xp_earned
      FROM public.stage_progress
      GROUP BY user_id, course_id, unit_id
    ) u
    GROUP BY user_id
  ),
  quiz_agg AS (
    SELECT
      user_id,
      jsonb_agg(
        jsonb_build_object(
          'id', id,
          'quizId', quiz_id,
          'unitId', unit_id,
          'courseId', course_id,
          'score', score,
          'totalQuestions', total_questions,
          'passed', passed,
          'timeTakenSeconds', COALESCE(time_taken_seconds, 0),
          'completedAt', completed_at
        )
        ORDER BY completed_at DESC
      ) AS attempts
    FROM public.quiz_attempts
    GROUP BY user_id
  ),
  test_agg AS (
    SELECT
      ts.user_id,
      jsonb_agg(
        jsonb_build_object(
          'id', ts.id,
          'testId', ts.test_id,
          'testTitle', COALESCE(st.title, 'Scheduled Test'),
          'score', ts.score,
          'maxScore', ts.max_score,
          'correctCount', ts.correct_count,
          'totalQuestions', ts.total_questions,
          'timeTakenSeconds', COALESCE(ts.time_taken_seconds, 0),
          'submittedAt', ts.submitted_at
        )
        ORDER BY ts.submitted_at DESC
      ) AS submissions
    FROM public.test_submissions ts
    LEFT JOIN public.scheduled_tests st ON st.id = ts.test_id
    GROUP BY ts.user_id
  )
  SELECT COALESCE(jsonb_agg(row_to_json(row_data)), '[]'::jsonb)
  INTO v_students
  FROM (
    SELECT
      s.id,
      s.full_name AS "fullName",
      s.email,
      s.roll_number AS "rollNumber",
      COALESCE(s.division, '') AS division,
      s.status,
      COALESCE(s.streak_days, 1) AS "streakDays",
      to_char(s.last_active_date, 'YYYY-MM-DD') AS "lastActiveDate",
      COALESCE(x.total_xp, 0) AS "totalXp",
      COALESCE(b.badges_count, 0) AS "badgesCount",
      COALESCE(cp.completed_topic_ids, '[]'::jsonb) AS "cCompletedTopicIds",
      COALESCE(cp.completed_unit_ids, '[]'::jsonb) AS "cCompletedUnitIds",
      COALESCE(cp.completed_practical_ids, '[]'::jsonb) AS "cCompletedPracticalIds",
      COALESCE(cppp.completed_topic_ids, '[]'::jsonb) AS "cppCompletedTopicIds",
      COALESCE(cppp.completed_unit_ids, '[]'::jsonb) AS "cppCompletedUnitIds",
      COALESCE(cppp.completed_practical_ids, '[]'::jsonb) AS "cppCompletedPracticalIds",
      COALESCE(lp.last_visited_course_id, NULL) AS "lastVisitedCourseId",
      COALESCE(lp.last_visited_unit_id, NULL) AS "lastVisitedUnitId",
      COALESCE(lp.last_visited_topic_id, NULL) AS "lastVisitedTopicId",
      COALESCE(us.summaries, '[]'::jsonb) AS "unitStageSummaries",
      COALESCE(qa.attempts, '[]'::jsonb) AS "quizAttempts",
      COALESCE(ta.submissions, '[]'::jsonb) AS "testSubmissions"
    FROM public.students s
    LEFT JOIN xp_agg x ON x.user_id = s.id
    LEFT JOIN badge_agg b ON b.user_id = s.id
    LEFT JOIN public.student_progress cp ON cp.user_id = s.id AND cp.course_id = 'c'
    LEFT JOIN public.student_progress cppp ON cppp.user_id = s.id AND cppp.course_id = 'cpp'
    LEFT JOIN LATERAL (
      SELECT last_visited_course_id, last_visited_unit_id, last_visited_topic_id
      FROM public.student_progress sp
      WHERE sp.user_id = s.id
      ORDER BY sp.updated_at DESC
      LIMIT 1
    ) lp ON true
    LEFT JOIN unit_stage_agg us ON us.user_id = s.id
    LEFT JOIN quiz_agg qa ON qa.user_id = s.id
    LEFT JOIN test_agg ta ON ta.user_id = s.id
    ORDER BY COALESCE(x.total_xp, 0) DESC, s.created_at DESC
  ) row_data;

  RETURN jsonb_build_object('ok', true, 'students', v_students);
END;
$$;

GRANT EXECUTE ON FUNCTION public.rpc_admin_get_students_progress(TEXT) TO anon, authenticated;

-- -----------------------------------------------------------------------------
-- 10. SCHEDULED GOOGLE-FORM STYLE TESTS
-- -----------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS public.scheduled_tests (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  target_division TEXT NOT NULL DEFAULT 'all',
  questions_json JSONB NOT NULL DEFAULT '[]'::jsonb,
  starts_at TIMESTAMPTZ NOT NULL,
  ends_at TIMESTAMPTZ NOT NULL,
  duration_minutes INTEGER NOT NULL DEFAULT 15,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_by_admin_id TEXT REFERENCES public.admin_accounts(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.test_submissions (
  id TEXT PRIMARY KEY,
  test_id TEXT NOT NULL REFERENCES public.scheduled_tests(id) ON DELETE CASCADE,
  user_id TEXT NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  answers_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  score INTEGER NOT NULL DEFAULT 0,
  max_score INTEGER NOT NULL DEFAULT 0,
  correct_count INTEGER NOT NULL DEFAULT 0,
  total_questions INTEGER NOT NULL DEFAULT 0,
  time_taken_seconds INTEGER NOT NULL DEFAULT 0,
  submitted_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (test_id, user_id)
);

ALTER TABLE public.scheduled_tests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.test_submissions ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public._cv_build_test_submission(p_test public.scheduled_tests, p_sub public.test_submissions)
RETURNS JSONB
LANGUAGE plpgsql
STABLE
AS $$
DECLARE
  v_q JSONB;
  v_breakdown JSONB := '[]'::jsonb;
  v_qid TEXT;
  v_sel INTEGER;
  v_corr INTEGER;
  v_marks INTEGER;
  v_is_correct BOOLEAN;
BEGIN
  IF p_sub IS NULL THEN
    RETURN NULL;
  END IF;

  FOR v_q IN SELECT * FROM jsonb_array_elements(COALESCE(p_test.questions_json, '[]'::jsonb))
  LOOP
    v_qid := v_q->>'id';
    v_sel := COALESCE((p_sub.answers_json->>v_qid)::INTEGER, -1);
    v_corr := COALESCE((v_q->>'correctIndex')::INTEGER, 0);
    v_marks := GREATEST(1, COALESCE((v_q->>'marks')::INTEGER, 1));
    v_is_correct := (v_sel = v_corr);
    v_breakdown := v_breakdown || jsonb_build_array(jsonb_build_object(
      'questionId', v_qid,
      'question', COALESCE(v_q->>'question', ''),
      'options', COALESCE(v_q->'options', '[]'::jsonb),
      'selectedIndex', v_sel,
      'correctIndex', v_corr,
      'isCorrect', v_is_correct,
      'marks', v_marks,
      'marksEarned', CASE WHEN v_is_correct THEN v_marks ELSE 0 END,
      'explanation', COALESCE(v_q->>'explanation', '')
    ));
  END LOOP;

  RETURN jsonb_build_object(
    'id', p_sub.id,
    'testId', p_sub.test_id,
    'testTitle', p_test.title,
    'score', p_sub.score,
    'maxScore', p_sub.max_score,
    'correctCount', p_sub.correct_count,
    'totalQuestions', p_sub.total_questions,
    'percentage', CASE WHEN p_sub.max_score > 0 THEN round((p_sub.score::NUMERIC / p_sub.max_score::NUMERIC) * 100)::INTEGER ELSE 0 END,
    'timeTakenSeconds', COALESCE(p_sub.time_taken_seconds, 0),
    'submittedAt', p_sub.submitted_at,
    'breakdown', v_breakdown
  );
END;
$$;

CREATE OR REPLACE FUNCTION public._cv_format_test(
  p_test public.scheduled_tests,
  p_include_key BOOLEAN,
  p_sub public.test_submissions,
  p_sub_count INTEGER DEFAULT 0
)
RETURNS JSONB
LANGUAGE plpgsql
STABLE
AS $$
DECLARE
  v_q JSONB;
  v_questions JSONB := '[]'::jsonb;
  v_total_marks INTEGER := 0;
  v_status TEXT;
BEGIN
  IF NOT COALESCE(p_test.is_active, true) THEN
    v_status := 'PAUSED';
  ELSIF now() < p_test.starts_at THEN
    v_status := 'SCHEDULED';
  ELSIF now() > p_test.ends_at THEN
    v_status := 'ENDED';
  ELSE
    v_status := 'LIVE';
  END IF;

  FOR v_q IN SELECT * FROM jsonb_array_elements(COALESCE(p_test.questions_json, '[]'::jsonb))
  LOOP
    v_total_marks := v_total_marks + GREATEST(1, COALESCE((v_q->>'marks')::INTEGER, 1));
    v_questions := v_questions || jsonb_build_array(
      CASE
        WHEN p_include_key OR p_sub IS NOT NULL THEN v_q
        ELSE v_q - 'correctIndex' - 'explanation'
      END
    );
  END LOOP;

  RETURN jsonb_build_object(
    'id', p_test.id,
    'title', p_test.title,
    'description', COALESCE(p_test.description, ''),
    'targetDivision', COALESCE(p_test.target_division, 'all'),
    'questions', v_questions,
    'startsAt', p_test.starts_at,
    'endsAt', p_test.ends_at,
    'durationMinutes', COALESCE(p_test.duration_minutes, 15),
    'isActive', COALESCE(p_test.is_active, true),
    'totalMarks', v_total_marks,
    'questionCount', jsonb_array_length(v_questions),
    'submissionCount', COALESCE(p_sub_count, 0),
    'liveStatus', v_status,
    'submission', public._cv_build_test_submission(p_test, p_sub),
    'createdAt', p_test.created_at,
    'updatedAt', p_test.updated_at
  );
END;
$$;

CREATE OR REPLACE FUNCTION public.rpc_admin_list_tests(p_token TEXT)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_sess RECORD;
  v_row RECORD;
  v_items JSONB := '[]'::jsonb;
BEGIN
  SELECT * INTO v_sess FROM public._cv_validate_session(p_token);
  IF NOT FOUND OR v_sess.role <> 'ADMIN' THEN
    RETURN jsonb_build_object('ok', false, 'status', 403, 'message', 'Administrator privileges required.');
  END IF;

  FOR v_row IN
    SELECT t.*, (SELECT COUNT(*) FROM public.test_submissions s WHERE s.test_id = t.id)::INTEGER AS sub_count
    FROM public.scheduled_tests t
    ORDER BY t.starts_at DESC, t.created_at DESC
  LOOP
    v_items := v_items || jsonb_build_array(public._cv_format_test(v_row, true, NULL, v_row.sub_count));
  END LOOP;

  RETURN jsonb_build_object('ok', true, 'tests', v_items);
END;
$$;

CREATE OR REPLACE FUNCTION public.rpc_admin_save_test(p_token TEXT, p_test JSONB)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_sess RECORD;
  v_id TEXT := NULLIF(trim(COALESCE(p_test->>'id', '')), '');
  v_title TEXT := trim(COALESCE(p_test->>'title', ''));
  v_starts TIMESTAMPTZ := (p_test->>'startsAt')::TIMESTAMPTZ;
  v_ends TIMESTAMPTZ := (p_test->>'endsAt')::TIMESTAMPTZ;
  v_saved public.scheduled_tests;
BEGIN
  SELECT * INTO v_sess FROM public._cv_validate_session(p_token);
  IF NOT FOUND OR v_sess.role <> 'ADMIN' THEN
    RETURN jsonb_build_object('ok', false, 'status', 403, 'message', 'Administrator privileges required.');
  END IF;

  IF v_title = '' OR v_ends <= v_starts THEN
    RETURN jsonb_build_object('ok', false, 'status', 400, 'message', 'Valid test title and start/end timing are required.');
  END IF;

  IF v_id IS NULL THEN
    v_id := 'test-' || extensions.gen_random_uuid()::TEXT;
  END IF;

  INSERT INTO public.scheduled_tests (
    id, title, description, target_division, questions_json,
    starts_at, ends_at, duration_minutes, is_active, created_by_admin_id, updated_at
  )
  VALUES (
    v_id,
    v_title,
    COALESCE(p_test->>'description', ''),
    COALESCE(NULLIF(trim(COALESCE(p_test->>'targetDivision', '')), ''), 'all'),
    COALESCE(p_test->'questions', '[]'::jsonb),
    v_starts,
    v_ends,
    GREATEST(1, LEAST(240, COALESCE((p_test->>'durationMinutes')::INTEGER, 15))),
    COALESCE((p_test->>'isActive')::BOOLEAN, true),
    v_sess.user_id,
    now()
  )
  ON CONFLICT (id) DO UPDATE SET
    title = excluded.title,
    description = excluded.description,
    target_division = excluded.target_division,
    questions_json = excluded.questions_json,
    starts_at = excluded.starts_at,
    ends_at = excluded.ends_at,
    duration_minutes = excluded.duration_minutes,
    is_active = excluded.is_active,
    updated_at = now()
  RETURNING * INTO v_saved;

  RETURN jsonb_build_object('ok', true, 'test', public._cv_format_test(v_saved, true, NULL, 0), 'message', 'Test saved successfully!');
END;
$$;

CREATE OR REPLACE FUNCTION public.rpc_admin_delete_test(p_token TEXT, p_test_id TEXT)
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
  DELETE FROM public.scheduled_tests WHERE id = p_test_id;
  RETURN jsonb_build_object('ok', true);
END;
$$;

CREATE OR REPLACE FUNCTION public.rpc_admin_get_test_submissions(p_token TEXT, p_test_id TEXT)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_sess RECORD;
  v_rows JSONB;
BEGIN
  SELECT * INTO v_sess FROM public._cv_validate_session(p_token);
  IF NOT FOUND OR v_sess.role <> 'ADMIN' THEN
    RETURN jsonb_build_object('ok', false, 'status', 403, 'message', 'Administrator privileges required.');
  END IF;

  SELECT COALESCE(jsonb_agg(row_to_json(r)), '[]'::jsonb)
  INTO v_rows
  FROM (
    SELECT
      ts.id,
      ts.user_id AS "studentId",
      s.full_name AS "studentName",
      s.roll_number AS "rollNumber",
      COALESCE(s.division, '') AS "division",
      s.email,
      ts.score,
      ts.max_score AS "maxScore",
      ts.correct_count AS "correctCount",
      ts.total_questions AS "totalQuestions",
      CASE WHEN ts.max_score > 0 THEN round((ts.score::NUMERIC / ts.max_score::NUMERIC) * 100)::INTEGER ELSE 0 END AS "percentage",
      COALESCE(ts.time_taken_seconds, 0) AS "timeTakenSeconds",
      ts.submitted_at AS "submittedAt"
    FROM public.test_submissions ts
    JOIN public.students s ON s.id = ts.user_id
    WHERE ts.test_id = p_test_id
    ORDER BY ts.score DESC, ts.submitted_at ASC
  ) r;

  RETURN jsonb_build_object('ok', true, 'submissions', v_rows);
END;
$$;

CREATE OR REPLACE FUNCTION public.rpc_student_get_live_tests(p_token TEXT)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_sess RECORD;
  v_student public.students;
  v_row public.scheduled_tests;
  v_sub public.test_submissions;
  v_live JSONB := '[]'::jsonb;
  v_history JSONB := '[]'::jsonb;
  v_target TEXT;
  v_div TEXT;
BEGIN
  SELECT * INTO v_sess FROM public._cv_validate_session(p_token);
  IF NOT FOUND OR v_sess.role <> 'STUDENT' THEN
    RETURN jsonb_build_object('ok', false, 'status', 401, 'message', 'Student authentication required.');
  END IF;

  SELECT * INTO v_student FROM public.students WHERE id = v_sess.user_id;
  v_div := lower(trim(COALESCE(v_student.division, '')));

  FOR v_row IN SELECT * FROM public.scheduled_tests ORDER BY starts_at ASC
  LOOP
    SELECT * INTO v_sub FROM public.test_submissions WHERE test_id = v_row.id AND user_id = v_student.id;
    v_target := lower(trim(COALESCE(v_row.target_division, 'all')));
    IF (v_target = 'all' OR v_target = '' OR v_target = v_div)
       AND COALESCE(v_row.is_active, true)
       AND now() >= v_row.starts_at
       AND now() <= v_row.ends_at THEN
      v_live := v_live || jsonb_build_array(public._cv_format_test(v_row, v_sub IS NOT NULL, v_sub, 0));
    END IF;
    IF v_sub IS NOT NULL THEN
      v_history := v_history || jsonb_build_array(public._cv_build_test_submission(v_row, v_sub));
    END IF;
  END LOOP;

  RETURN jsonb_build_object('ok', true, 'serverTime', now(), 'liveTests', v_live, 'completedHistory', v_history);
END;
$$;

CREATE OR REPLACE FUNCTION public.rpc_student_submit_test(
  p_token TEXT,
  p_test_id TEXT,
  p_answers JSONB,
  p_time_taken_seconds INTEGER DEFAULT 0
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_sess RECORD;
  v_student public.students;
  v_test public.scheduled_tests;
  v_sub public.test_submissions;
  v_q JSONB;
  v_qid TEXT;
  v_sel INTEGER;
  v_corr INTEGER;
  v_marks INTEGER;
  v_score INTEGER := 0;
  v_max INTEGER := 0;
  v_correct INTEGER := 0;
  v_count INTEGER := 0;
  v_sub_id TEXT;
BEGIN
  SELECT * INTO v_sess FROM public._cv_validate_session(p_token);
  IF NOT FOUND OR v_sess.role <> 'STUDENT' THEN
    RETURN jsonb_build_object('ok', false, 'status', 401, 'message', 'Student authentication required.');
  END IF;

  SELECT * INTO v_student FROM public.students WHERE id = v_sess.user_id;
  SELECT * INTO v_test FROM public.scheduled_tests WHERE id = p_test_id;
  IF NOT FOUND THEN
    RETURN jsonb_build_object('ok', false, 'status', 404, 'message', 'Test not found.');
  END IF;

  SELECT * INTO v_sub FROM public.test_submissions WHERE test_id = p_test_id AND user_id = v_student.id;
  IF FOUND THEN
    RETURN jsonb_build_object('ok', true, 'alreadySubmitted', true, 'submission', public._cv_build_test_submission(v_test, v_sub));
  END IF;

  IF NOT COALESCE(v_test.is_active, true) OR now() < v_test.starts_at OR now() > (v_test.ends_at + interval '30 seconds') THEN
    RETURN jsonb_build_object('ok', false, 'status', 403, 'message', 'This test is no longer live for submissions.');
  END IF;

  FOR v_q IN SELECT * FROM jsonb_array_elements(COALESCE(v_test.questions_json, '[]'::jsonb))
  LOOP
    v_count := v_count + 1;
    v_qid := v_q->>'id';
    v_sel := COALESCE((p_answers->>v_qid)::INTEGER, -1);
    v_corr := COALESCE((v_q->>'correctIndex')::INTEGER, 0);
    v_marks := GREATEST(1, COALESCE((v_q->>'marks')::INTEGER, 1));
    v_max := v_max + v_marks;
    IF v_sel = v_corr THEN
      v_score := v_score + v_marks;
      v_correct := v_correct + 1;
    END IF;
  END LOOP;

  v_sub_id := 'tsub-' || extensions.gen_random_uuid()::TEXT;
  INSERT INTO public.test_submissions (
    id, test_id, user_id, answers_json, score, max_score, correct_count, total_questions, time_taken_seconds
  )
  VALUES (
    v_sub_id, p_test_id, v_student.id, COALESCE(p_answers, '{}'::jsonb), v_score, v_max, v_correct, v_count, GREATEST(0, COALESCE(p_time_taken_seconds, 0))
  )
  RETURNING * INTO v_sub;

  RETURN jsonb_build_object('ok', true, 'alreadySubmitted', false, 'submission', public._cv_build_test_submission(v_test, v_sub));
END;
$$;

GRANT EXECUTE ON FUNCTION public.rpc_admin_list_tests(TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_admin_save_test(TEXT, JSONB) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_admin_delete_test(TEXT, TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_admin_get_test_submissions(TEXT, TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_student_get_live_tests(TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_student_submit_test(TEXT, TEXT, JSONB, INTEGER) TO anon, authenticated;

NOTIFY pgrst, 'reload schema';

