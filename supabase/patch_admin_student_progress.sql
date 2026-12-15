-- CodeViva Incremental Migration: Admin Full Student Unit-by-Unit Progress & Scores RPC
-- Run this once in Supabase Dashboard -> SQL Editor -> New query -> Run.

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
