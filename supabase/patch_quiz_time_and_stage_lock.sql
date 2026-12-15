-- CodeViva Incremental Migration: Quiz Time Tracking & Permanent Stage Question Marks
-- Run this once in Supabase Dashboard -> SQL Editor -> New query -> Run.

ALTER TABLE public.quiz_attempts
  ADD COLUMN IF NOT EXISTS time_taken_seconds INTEGER NOT NULL DEFAULT 0;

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
  v_cfg RECORD;
  v_existing RECORD;
  v_passing INTEGER := 60;
  v_section_xp INTEGER := 20;
  v_passed BOOLEAN := COALESCE(p_passed, true);
  v_sections JSONB := '[]'::jsonb;
  v_tx_id TEXT;
  v_awarded INTEGER := 0;
  v_already_claimed BOOLEAN := false;
  v_new_status TEXT := 'IN_PROGRESS';
  v_new_badges JSONB := '[]'::jsonb;
  v_badge_id TEXT;
  v_topic_completed INTEGER := 0;
  v_unit_completed INTEGER := 0;
  v_total_xp INTEGER := 0;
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
      'passed', true,
      'awardedXp', 0,
      'alreadyClaimed', true,
      'totalXp', 0,
      'newBadges', '[]'::jsonb
    );
  END IF;

  SELECT passing_percent, xp_per_stage INTO v_cfg
  FROM public.stage_configs
  WHERE stage_id = p_stage_id;

  IF FOUND THEN
    v_passing := GREATEST(1, LEAST(100, COALESCE(v_cfg.passing_percent, 60)));
    v_section_xp := GREATEST(5, COALESCE(v_cfg.xp_per_stage, 100) / 5);
  END IF;

  IF p_activity_key = 'boss' AND COALESCE(p_max_score, 0) > 0 THEN
    v_passed := ((p_score::NUMERIC * 100.0) / p_max_score::NUMERIC) >= v_passing::NUMERIC;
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
