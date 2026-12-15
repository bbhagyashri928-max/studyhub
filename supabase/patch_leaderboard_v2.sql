-- CodeViva Incremental Migration: Division + Course (C & C++) Dual Leaderboard
-- Ranks toppers by Correct Answers, Timed Test Score, and Overall Course Performance.
-- Run once in Supabase Dashboard -> SQL Editor -> New query -> Run.

CREATE INDEX IF NOT EXISTS idx_quiz_attempts_user_course
  ON public.quiz_attempts (user_id, course_id);

CREATE INDEX IF NOT EXISTS idx_xp_transactions_user_course
  ON public.xp_transactions (user_id, course_id);

CREATE INDEX IF NOT EXISTS idx_stage_progress_user_course_status
  ON public.stage_progress (user_id, course_id, status);

CREATE OR REPLACE FUNCTION public.rpc_get_leaderboard(
  p_token TEXT,
  p_limit INTEGER DEFAULT 100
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

  WITH xp_agg AS (
    SELECT
      user_id,
      COALESCE(SUM(xp_amount), 0)::INTEGER AS total_xp,
      COALESCE(SUM(xp_amount) FILTER (WHERE course_id = 'c'), 0)::INTEGER AS c_xp,
      COALESCE(SUM(xp_amount) FILTER (WHERE course_id = 'cpp'), 0)::INTEGER AS cpp_xp
    FROM public.xp_transactions
    GROUP BY user_id
  ),
  stage_agg AS (
    SELECT
      user_id,
      COUNT(*) FILTER (WHERE status = 'COMPLETED')::INTEGER AS completed_stages,
      COUNT(*) FILTER (WHERE status = 'COMPLETED' AND course_id = 'c')::INTEGER AS c_stages,
      COUNT(*) FILTER (WHERE status = 'COMPLETED' AND course_id = 'cpp')::INTEGER AS cpp_stages
    FROM public.stage_progress
    GROUP BY user_id
  ),
  best_quiz_per_quiz AS (
    SELECT
      user_id,
      course_id,
      quiz_id,
      MAX(score)::INTEGER AS best_score
    FROM public.quiz_attempts
    GROUP BY user_id, course_id, quiz_id
  ),
  quiz_agg AS (
    SELECT
      user_id,
      COALESCE(SUM(best_score), 0)::INTEGER AS quiz_correct,
      COALESCE(SUM(best_score) FILTER (WHERE course_id = 'c'), 0)::INTEGER AS c_quiz_correct,
      COALESCE(SUM(best_score) FILTER (WHERE course_id = 'cpp'), 0)::INTEGER AS cpp_quiz_correct
    FROM best_quiz_per_quiz
    GROUP BY user_id
  ),
  test_agg AS (
    SELECT
      user_id,
      COALESCE(SUM(score), 0)::INTEGER AS test_score,
      COALESCE(SUM(correct_count), 0)::INTEGER AS test_correct,
      COUNT(*)::INTEGER AS tests_taken
    FROM public.test_submissions
    GROUP BY user_id
  ),
  prog_agg AS (
    SELECT
      user_id,
      COALESCE(SUM(jsonb_array_length(COALESCE(completed_topic_ids, '[]'::jsonb))) FILTER (WHERE course_id = 'c'), 0)::INTEGER AS c_topics,
      COALESCE(SUM(jsonb_array_length(COALESCE(completed_topic_ids, '[]'::jsonb))) FILTER (WHERE course_id = 'cpp'), 0)::INTEGER AS cpp_topics,
      COALESCE(SUM(jsonb_array_length(COALESCE(completed_practical_ids, '[]'::jsonb))) FILTER (WHERE course_id = 'c'), 0)::INTEGER AS c_practicals,
      COALESCE(SUM(jsonb_array_length(COALESCE(completed_practical_ids, '[]'::jsonb))) FILTER (WHERE course_id = 'cpp'), 0)::INTEGER AS cpp_practicals
    FROM public.student_progress
    GROUP BY user_id
  ),
  badge_agg AS (
    SELECT
      user_id,
      COUNT(*)::INTEGER AS badges_count
    FROM public.student_badges
    GROUP BY user_id
  ),
  scored AS (
    SELECT
      s.id,
      s.full_name AS "fullName",
      s.roll_number AS "studentId",
      COALESCE(s.division, '') AS division,
      COALESCE(s.avatar_url, '') AS "avatarUrl",
      COALESCE(s.streak_days, 1) AS "streakDays",
      COALESCE(x.total_xp, 0) AS xp,
      COALESCE(st.completed_stages, 0) AS "completedStages",
      COALESCE(st.c_stages, 0) AS "cStagesCompleted",
      COALESCE(st.cpp_stages, 0) AS "cppStagesCompleted",
      COALESCE(b.badges_count, 0) AS "badgesCount",
      COALESCE(t.test_score, 0) AS "testScore",
      COALESCE(t.test_correct, 0) AS "testCorrect",
      COALESCE(t.tests_taken, 0) AS "testsTaken",
      COALESCE(q.quiz_correct, 0) AS "quizCorrect",
      COALESCE(q.c_quiz_correct, 0) AS "cQuizCorrect",
      COALESCE(q.cpp_quiz_correct, 0) AS "cppQuizCorrect",
      (COALESCE(t.test_correct, 0) + COALESCE(q.quiz_correct, 0))::INTEGER AS "correctAnswers",
      (COALESCE(p.c_topics, 0) + COALESCE(p.cpp_topics, 0))::INTEGER AS "completedTopics",
      (COALESCE(p.c_practicals, 0) + COALESCE(p.cpp_practicals, 0))::INTEGER AS "completedPracticals",
      (
        (COALESCE(q.c_quiz_correct, 0) * 15) +
        (COALESCE(st.c_stages, 0) * 20) +
        (COALESCE(p.c_topics, 0) * 10) +
        (COALESCE(p.c_practicals, 0) * 25) +
        COALESCE(x.c_xp, 0)
      )::INTEGER AS "cScore",
      (
        (COALESCE(q.cpp_quiz_correct, 0) * 15) +
        (COALESCE(st.cpp_stages, 0) * 20) +
        (COALESCE(p.cpp_topics, 0) * 10) +
        (COALESCE(p.cpp_practicals, 0) * 25) +
        COALESCE(x.cpp_xp, 0)
      )::INTEGER AS "cppScore",
      (
        (COALESCE(t.test_score, 0) * 20) +
        ((COALESCE(t.test_correct, 0) + COALESCE(q.quiz_correct, 0)) * 10) +
        COALESCE(x.total_xp, 0) +
        (COALESCE(st.completed_stages, 0) * 15) +
        ((COALESCE(p.c_topics, 0) + COALESCE(p.cpp_topics, 0)) * 10) +
        ((COALESCE(p.c_practicals, 0) + COALESCE(p.cpp_practicals, 0)) * 20) +
        (COALESCE(s.streak_days, 1) * 5)
      )::INTEGER AS "overallScore",
      (s.id = v_sess.user_id) AS "isCurrentUser",
      s.created_at
    FROM public.students s
    LEFT JOIN xp_agg x ON x.user_id = s.id
    LEFT JOIN stage_agg st ON st.user_id = s.id
    LEFT JOIN quiz_agg q ON q.user_id = s.id
    LEFT JOIN test_agg t ON t.user_id = s.id
    LEFT JOIN prog_agg p ON p.user_id = s.id
    LEFT JOIN badge_agg b ON b.user_id = s.id
    WHERE s.status = 'ACTIVE'
  )
  SELECT COALESCE(jsonb_agg(row_to_json(final_rows)), '[]'::jsonb)
  INTO v_entries
  FROM (
    SELECT
      id,
      "fullName",
      "studentId",
      division,
      "avatarUrl",
      "streakDays",
      xp,
      "completedStages",
      "cStagesCompleted",
      "cppStagesCompleted",
      "badgesCount",
      "testScore",
      "testCorrect",
      "testsTaken",
      "quizCorrect",
      "cQuizCorrect",
      "cppQuizCorrect",
      "correctAnswers",
      "completedTopics",
      "completedPracticals",
      "cScore",
      "cppScore",
      "overallScore",
      "isCurrentUser"
    FROM scored
    ORDER BY "overallScore" DESC, "testScore" DESC, "correctAnswers" DESC, xp DESC, "streakDays" DESC, created_at ASC
    LIMIT GREATEST(1, LEAST(COALESCE(p_limit, 100), 500))
  ) final_rows;

  RETURN jsonb_build_object('ok', true, 'entries', v_entries);
END;
$$;

GRANT EXECUTE ON FUNCTION public.rpc_get_leaderboard(TEXT, INTEGER) TO anon, authenticated;

NOTIFY pgrst, 'reload schema';
