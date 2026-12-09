-- CodeViva Incremental Migration: Student Division + Timed Google-Form Tests
-- Run this once in Supabase Dashboard -> SQL Editor -> New query -> Run.

ALTER TABLE public.students
  ADD COLUMN IF NOT EXISTS division TEXT NOT NULL DEFAULT '';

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

GRANT EXECUTE ON FUNCTION public.rpc_admin_list_students(TEXT, TEXT, TEXT, TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_admin_create_student(TEXT, TEXT, TEXT, TEXT, TEXT, TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_admin_update_student(TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, TEXT) TO anon, authenticated;

NOTIFY pgrst, 'reload schema';
