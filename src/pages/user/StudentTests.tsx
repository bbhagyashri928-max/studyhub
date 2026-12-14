import React, { useState, useEffect, useCallback, useRef } from 'react';
import { ScheduledTest, TestSubmissionResult } from '@/types';
import { useAuth } from '@/context/AuthContext';
import { backendApi } from '@/services/backendApi';
import { BackButton } from '@/components/common/BackButton';
import {
  ClipboardCheck,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Award,
  ArrowRight,
  Timer,
} from 'lucide-react';

function formatCountdown(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return hrs > 0 ? `${hrs}:${pad(mins)}:${pad(secs)}` : `${pad(mins)}:${pad(secs)}`;
}

export const StudentTests: React.FC = () => {
  const { currentUser } = useAuth();
  const [liveTests, setLiveTests] = useState<ScheduledTest[]>([]);
  const [completedHistory, setCompletedHistory] = useState<TestSubmissionResult[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [nowMs, setNowMs] = useState(Date.now());

  // Active attempt state
  const [activeTest, setActiveTest] = useState<ScheduledTest | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [secondsLeft, setSecondsLeft] = useState<number>(0);
  const [attemptStartedAt, setAttemptStartedAt] = useState<number>(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  // Score result view
  const [resultView, setResultView] = useState<TestSubmissionResult | null>(null);

  const answersRef = useRef(answers);
  answersRef.current = answers;

  const loadTests = useCallback(async () => {
    try {
      const payload = await backendApi.getLiveStudentTests();
      setLiveTests(payload.liveTests);
      setCompletedHistory(payload.completedHistory);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTests();
    const pollMs = 60000 + Math.floor(Math.random() * 15000);
    const poll = setInterval(() => {
      if (document.visibilityState === 'hidden' || activeTest) return;
      loadTests();
    }, pollMs);
    const handleVisibility = () => {
      if (document.visibilityState === 'visible' && !activeTest) {
        loadTests();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      clearInterval(poll);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [loadTests, activeTest]);

  useEffect(() => {
    if (liveTests.length === 0 || activeTest) return;
    const clock = setInterval(() => setNowMs(Date.now()), 1000);
    return () => clearInterval(clock);
  }, [liveTests.length, activeTest]);

  const handleSubmitAttempt = useCallback(
    async (test: ScheduledTest, answerMap: Record<string, number>) => {
      if (isSubmitting) return;
      setIsSubmitting(true);
      setSubmitError('');
      try {
        const elapsed = Math.max(1, Math.round((Date.now() - attemptStartedAt) / 1000));
        const res = await backendApi.submitStudentTest(test.id, answerMap, elapsed);
        if (!res.ok || !res.submission) {
          setSubmitError(res.message || 'Could not submit test.');
          return;
        }
        setActiveTest(null);
        setResultView(res.submission);
        await loadTests();
      } finally {
        setIsSubmitting(false);
      }
    },
    [attemptStartedAt, isSubmitting, loadTests]
  );

  // Per-second countdown during active test attempt
  useEffect(() => {
    if (!activeTest) return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          handleSubmitAttempt(activeTest, answersRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [activeTest, handleSubmitAttempt]);

  const startTest = (test: ScheduledTest) => {
    if (test.submission) {
      setResultView(test.submission);
      return;
    }
    const windowSecs = Math.max(1, Math.floor((Date.parse(test.endsAt) - Date.now()) / 1000));
    const timerSecs = (test.durationMinutes || 15) * 60;
    setActiveTest(test);
    setAnswers({});
    setSubmitError('');
    setAttemptStartedAt(Date.now());
    setSecondsLeft(Math.min(windowSecs, timerSecs));
  };

  // Keep visible tests strictly filtered to active time window on client tick as well
  const visibleLiveTests = liveTests.filter((t) => {
    const start = Date.parse(t.startsAt);
    const end = Date.parse(t.endsAt);
    return t.isActive && nowMs >= start && nowMs <= end;
  });

  // 1. SCORE / REVIEW SCREEN AFTER COMPLETION
  if (resultView) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6 animate-in fade-in duration-200">
        <button
          type="button"
          onClick={() => setResultView(null)}
          className="text-xs font-bold text-emerald-700 dark:text-teal-400 hover:underline"
        >
          &larr; Back to Live Tests
        </button>

        {/* Score Summary Card (Google Form Result Banner) */}
        <div className="bg-white dark:bg-navy-900 rounded-3xl border border-slate-200 dark:border-navy-800 border-t-8 border-t-emerald-700 p-6 sm:p-8 shadow-soft-lg text-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-teal-300 flex items-center justify-center mx-auto">
            <Award className="w-8 h-8" />
          </div>
          <div>
            <span className="px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-teal-300 text-[11px] font-extrabold uppercase tracking-wider">
              Test Completed &bull; Score Recorded
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-navy-950 dark:text-white mt-2">
              {resultView.testTitle || 'Timed Test Result'}
            </h1>
          </div>

          <div className="grid grid-cols-3 gap-3 max-w-lg mx-auto pt-2">
            <div className="p-4 rounded-2xl bg-ivory-100 dark:bg-navy-950 border border-slate-200/80 dark:border-navy-800">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Your Score</p>
              <p className="text-2xl font-black text-emerald-700 dark:text-teal-400 mt-1">
                {resultView.score}/{resultView.maxScore}
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-ivory-100 dark:bg-navy-950 border border-slate-200/80 dark:border-navy-800">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Percentage</p>
              <p className="text-2xl font-black text-navy-950 dark:text-white mt-1">
                {resultView.percentage}%
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-ivory-100 dark:bg-navy-950 border border-slate-200/80 dark:border-navy-800">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Correct</p>
              <p className="text-2xl font-black text-navy-950 dark:text-white mt-1">
                {resultView.correctCount}/{resultView.totalQuestions}
              </p>
            </div>
          </div>
        </div>

        {/* Question-by-Question Review */}
        <div className="space-y-3">
          {resultView.breakdown.map((item, idx) => (
            <div
              key={item.questionId}
              className={`bg-white dark:bg-navy-900 rounded-2xl border p-5 space-y-3 shadow-2xs ${
                item.isCorrect
                  ? 'border-emerald-200 dark:border-emerald-800/60'
                  : 'border-rose-200 dark:border-rose-800/60'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <p className="text-sm font-bold text-navy-950 dark:text-white">
                  {idx + 1}. {item.question}
                </p>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-extrabold flex-shrink-0 inline-flex items-center gap-1 ${
                    item.isCorrect
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                      : 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                  }`}
                >
                  {item.isCorrect ? (
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  ) : (
                    <XCircle className="w-3.5 h-3.5" />
                  )}
                  {item.marksEarned}/{item.marks}
                </span>
              </div>

              <div className="space-y-1.5 text-xs">
                {item.options.map((opt, optIdx) => {
                  const isChosen = item.selectedIndex === optIdx;
                  const isCorrectOpt = item.correctIndex === optIdx;
                  return (
                    <div
                      key={optIdx}
                      className={`px-3.5 py-2 rounded-xl border flex items-center justify-between gap-2 ${
                        isCorrectOpt
                          ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 text-emerald-900 dark:text-emerald-200 font-bold'
                          : isChosen
                            ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 text-rose-800 dark:text-rose-300 font-semibold'
                            : 'bg-slate-50/70 dark:bg-navy-950 border-slate-200 dark:border-navy-800 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      <span>{opt}</span>
                      {isCorrectOpt && <span className="text-[10px] font-extrabold">Correct Answer</span>}
                      {!isCorrectOpt && isChosen && (
                        <span className="text-[10px] font-extrabold">Your Answer</span>
                      )}
                    </div>
                  );
                })}
              </div>

              {item.explanation && (
                <p className="text-xs text-slate-500 dark:text-slate-400 bg-ivory-100 dark:bg-navy-950 px-3 py-2 rounded-xl">
                  <strong>Explanation:</strong> {item.explanation}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 2. GOOGLE-FORM STYLE TEST RUNNER SCREEN
  if (activeTest) {
    const answeredCount = Object.keys(answers).length;
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-5 animate-in fade-in duration-200">
        {/* Sticky Google-Form Header & Timer */}
        <div className="sticky top-16 z-20 bg-white/95 dark:bg-navy-900/95 backdrop-blur-md rounded-2xl border border-slate-200 dark:border-navy-800 border-t-8 border-t-emerald-700 p-4 sm:p-5 shadow-soft flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <h1 className="text-lg sm:text-xl font-extrabold text-navy-950 dark:text-white truncate">
              {activeTest.title}
            </h1>
            <p className="text-[11px] text-slate-500">
              {currentUser?.fullName} &bull; Roll No: {currentUser?.rollNumber} &bull; Answered{' '}
              {answeredCount}/{activeTest.questions.length}
            </p>
          </div>

          <div
            className={`px-3.5 py-2 rounded-xl font-mono text-sm font-black inline-flex items-center gap-2 border ${
              secondsLeft <= 60
                ? 'bg-rose-50 dark:bg-rose-950/60 border-rose-300 text-rose-700 dark:text-rose-300 animate-pulse'
                : 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-300 text-emerald-800 dark:text-teal-300'
            }`}
          >
            <Timer className="w-4 h-4" />
            <span>{formatCountdown(secondsLeft)}</span>
          </div>
        </div>

        {activeTest.description && (
          <div className="bg-white dark:bg-navy-900 rounded-2xl border border-slate-200 dark:border-navy-800 p-4 text-xs text-slate-600 dark:text-slate-300">
            {activeTest.description}
          </div>
        )}

        {submitError && (
          <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 text-rose-700 text-xs font-bold flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{submitError}</span>
          </div>
        )}

        {/* Questions Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSubmitAttempt(activeTest, answers);
          }}
          className="space-y-4"
        >
          {activeTest.questions.map((q, idx) => (
            <div
              key={q.id}
              className="bg-white dark:bg-navy-900 rounded-2xl border border-slate-200 dark:border-navy-800 p-5 space-y-3.5 shadow-2xs"
            >
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-bold text-navy-950 dark:text-white">
                  {idx + 1}. {q.question}
                </p>
                <span className="px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-navy-800 text-[10px] font-bold text-slate-500 flex-shrink-0">
                  {q.marks} {q.marks === 1 ? 'mark' : 'marks'}
                </span>
              </div>

              <div className="space-y-2 text-xs">
                {q.options.map((opt, optIdx) => {
                  const isChecked = answers[q.id] === optIdx;
                  return (
                    <label
                      key={optIdx}
                      className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                        isChecked
                          ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 text-emerald-950 dark:text-white font-bold shadow-2xs'
                          : 'bg-slate-50/70 dark:bg-navy-950/70 border-slate-200 dark:border-navy-800 text-navy-900 dark:text-slate-200 hover:border-emerald-400'
                      }`}
                    >
                      <input
                        type="radio"
                        name={`q-${q.id}`}
                        checked={isChecked}
                        onChange={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                        className="w-4 h-4 accent-emerald-700"
                      />
                      <span>{opt}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          ))}

          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={() => {
                if (window.confirm('Exit this test without submitting?')) {
                  setActiveTest(null);
                }
              }}
              className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-navy-700 text-xs font-bold text-slate-600 dark:text-slate-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-7 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-sm shadow-sm inline-flex items-center gap-2 disabled:opacity-50"
            >
              <span>{isSubmitting ? 'Submitting...' : 'Submit Test'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>
    );
  }

  // 3. LIVE TESTS OVERVIEW + COMPLETED SCORES
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6 animate-in fade-in duration-200">
      <div className="flex items-center justify-between">
        <BackButton contextText="Live Tests" />
      </div>

      <div className="pb-5 border-b border-navy-100 dark:border-navy-800">
        <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-teal-400">
          Timed Assessment Portal
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy-900 dark:text-white mt-1">
          Live Tests &amp; Scores
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          Tests assigned by your academy administrator appear here only during their scheduled live time window.
        </p>
      </div>

      {/* Currently Live Tests */}
      <section className="space-y-3">
        <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-2">
          <Clock className="w-4 h-4 text-emerald-600" />
          <span>Currently Live Tests ({visibleLiveTests.length})</span>
        </h2>

        {isLoading ? (
          <div className="p-8 text-center text-xs text-slate-400">Checking live tests...</div>
        ) : visibleLiveTests.length === 0 ? (
          <div className="p-8 rounded-3xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-800 text-center space-y-2 shadow-soft">
            <ClipboardCheck className="w-8 h-8 text-slate-400 mx-auto" />
            <h3 className="text-sm font-extrabold text-navy-950 dark:text-white">
              No Test Is Live Right Now
            </h3>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              When your administrator schedules a test for your division, it will automatically become live here and on your dashboard for that exact duration.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {visibleLiveTests.map((test) => {
              const remainingSecs = Math.max(0, Math.floor((Date.parse(test.endsAt) - nowMs) / 1000));
              const done = test.submission;
              return (
                <div
                  key={test.id}
                  className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-navy-900 border-2 border-emerald-500/60 shadow-soft flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-[10px] font-black uppercase">
                        ● LIVE NOW &bull; Ends in {formatCountdown(remainingSecs)}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-navy-800 text-slate-600 dark:text-slate-300 text-[10px] font-bold">
                        {test.questionCount} Questions &bull; {test.totalMarks} Marks &bull;{' '}
                        {test.durationMinutes} min
                      </span>
                    </div>
                    <h3 className="text-lg font-extrabold text-navy-950 dark:text-white">
                      {test.title}
                    </h3>
                    {test.description && (
                      <p className="text-xs text-slate-500 dark:text-slate-400">{test.description}</p>
                    )}
                  </div>

                  {done ? (
                    <button
                      type="button"
                      onClick={() => setResultView(done)}
                      className="px-5 py-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 text-emerald-800 dark:text-teal-300 font-extrabold text-xs inline-flex items-center gap-2 flex-shrink-0"
                    >
                      <Award className="w-4 h-4" />
                      <span>
                        Score: {done.score}/{done.maxScore} ({done.percentage}%) &bull; View Review
                      </span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => startTest(test)}
                      className="px-6 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 active:scale-95 text-white font-extrabold text-xs shadow-sm inline-flex items-center gap-2 flex-shrink-0"
                    >
                      <span>Start Test</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Past Completed Scores */}
      {completedHistory.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-2">
            <Award className="w-4 h-4 text-amber-500" />
            <span>Your Completed Test Scores</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {completedHistory.map((item) => (
              <div
                key={item.id}
                onClick={() => setResultView(item)}
                className="p-4 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-800 hover:border-emerald-400 cursor-pointer transition-all flex items-center justify-between gap-3 shadow-2xs"
              >
                <div className="min-w-0">
                  <p className="text-sm font-extrabold text-navy-950 dark:text-white truncate">
                    {item.testTitle || 'Completed Test'}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {item.correctCount}/{item.totalQuestions} Correct &bull;{' '}
                    {new Date(item.submittedAt).toLocaleDateString()}
                  </p>
                </div>
                <span className="px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-teal-300 font-black text-xs flex-shrink-0">
                  {item.score}/{item.maxScore} ({item.percentage}%)
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
