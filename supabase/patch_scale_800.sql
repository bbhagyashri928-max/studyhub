-- CodeViva Incremental Scale Patch: Indexes & High-Concurrency RPC Optimization (800+ Students)
-- Run once in Supabase Dashboard -> SQL Editor -> New query -> Run.

-- 1. Missing indexes for fast logins, session lookups, and live test windows
CREATE INDEX IF NOT EXISTS idx_sessions_expires_at
  ON public.sessions (expires_at);

CREATE INDEX IF NOT EXISTS idx_students_lower_email
  ON public.students (lower(email));

CREATE INDEX IF NOT EXISTS idx_students_lower_roll
  ON public.students (lower(roll_number));

CREATE INDEX IF NOT EXISTS idx_students_lower_division
  ON public.students (lower(division));

CREATE INDEX IF NOT EXISTS idx_scheduled_tests_active_window
  ON public.scheduled_tests (is_active, starts_at, ends_at);

CREATE INDEX IF NOT EXISTS idx_test_submissions_user_test
  ON public.test_submissions (user_id, test_id);

-- 2. Optimize rpc_login: prune expired sessions probabilistically (~5% of logins)
-- instead of scanning/locking sessions on every simultaneous student login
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
  IF random() < 0.05 THEN
    DELETE FROM public.sessions WHERE expires_at <= now();
  END IF;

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

-- 3. Optimize rpc_student_get_live_tests: single set-based LEFT JOIN instead of N+1 per-test loop
CREATE OR REPLACE FUNCTION public.rpc_student_get_live_tests(p_token TEXT)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_sess RECORD;
  v_student public.students;
  v_live JSONB := '[]'::jsonb;
  v_history JSONB := '[]'::jsonb;
  v_div TEXT;
BEGIN
  SELECT * INTO v_sess FROM public._cv_validate_session(p_token);
  IF NOT FOUND OR v_sess.role <> 'STUDENT' THEN
    RETURN jsonb_build_object('ok', false, 'status', 401, 'message', 'Student authentication required.');
  END IF;

  SELECT * INTO v_student FROM public.students WHERE id = v_sess.user_id;
  v_div := lower(trim(COALESCE(v_student.division, '')));

  SELECT COALESCE(
    jsonb_agg(public._cv_format_test(t, s.id IS NOT NULL, s, 0) ORDER BY t.starts_at ASC),
    '[]'::jsonb
  )
  INTO v_live
  FROM public.scheduled_tests t
  LEFT JOIN public.test_submissions s
    ON s.test_id = t.id AND s.user_id = v_student.id
  WHERE COALESCE(t.is_active, true)
    AND now() >= t.starts_at
    AND now() <= t.ends_at
    AND (
      lower(trim(COALESCE(t.target_division, 'all'))) IN ('all', '')
      OR lower(trim(COALESCE(t.target_division, 'all'))) = v_div
    );

  SELECT COALESCE(
    jsonb_agg(public._cv_build_test_submission(t, s) ORDER BY s.submitted_at DESC),
    '[]'::jsonb
  )
  INTO v_history
  FROM public.test_submissions s
  JOIN public.scheduled_tests t
    ON t.id = s.test_id
  WHERE s.user_id = v_student.id;

  RETURN jsonb_build_object(
    'ok', true,
    'serverTime', now(),
    'liveTests', v_live,
    'completedHistory', v_history
  );
END;
$$;

-- 4. Admin Password Update RPC (replaces default seeded password safely)
CREATE OR REPLACE FUNCTION public.rpc_admin_change_password(
  p_token TEXT,
  p_current_password TEXT,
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
  v_curr TEXT := trim(COALESCE(p_current_password, ''));
  v_next TEXT := trim(COALESCE(p_new_password, ''));
BEGIN
  SELECT * INTO v_sess FROM public._cv_validate_session(p_token);
  IF NOT FOUND OR v_sess.role <> 'ADMIN' THEN
    RETURN jsonb_build_object('ok', false, 'status', 403, 'message', 'Administrator privileges required.');
  END IF;

  IF length(v_next) < 8 THEN
    RETURN jsonb_build_object('ok', false, 'status', 400, 'message', 'New admin password must be at least 8 characters.');
  END IF;

  SELECT * INTO v_admin FROM public.admin_accounts WHERE id = v_sess.user_id;
  IF NOT FOUND OR v_admin.credential_hash <> extensions.crypt(v_curr, v_admin.credential_hash) THEN
    RETURN jsonb_build_object('ok', false, 'status', 401, 'message', 'Current password is incorrect.');
  END IF;

  UPDATE public.admin_accounts
  SET credential_hash = extensions.crypt(v_next, extensions.gen_salt('bf')),
      updated_at = now()
  WHERE id = v_admin.id;

  -- Invalidate other existing admin sessions after password rotation
  DELETE FROM public.sessions
  WHERE user_id = v_admin.id
    AND token_hash <> encode(extensions.digest(p_token, 'sha256'), 'hex');

  RETURN jsonb_build_object('ok', true, 'message', 'Admin password updated successfully.');
END;
$$;

GRANT EXECUTE ON FUNCTION public.rpc_login(TEXT, TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_student_get_live_tests(TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_admin_change_password(TEXT, TEXT, TEXT) TO anon, authenticated;

NOTIFY pgrst, 'reload schema';
