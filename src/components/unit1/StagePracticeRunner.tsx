import React, { useState, useEffect } from 'react';
import { StagePracticeQuestion } from '@/types';
import { HelpCircle, CheckCircle2, XCircle, Lightbulb, Sparkles, RotateCcw } from 'lucide-react';

interface StagePracticeRunnerProps {
  questions: StagePracticeQuestion[];
  isAlreadyCompleted?: boolean;
  onPracticeCompleted: (score: number, total: number) => void;
}

export const StagePracticeRunner: React.FC<StagePracticeRunnerProps> = ({
  questions,
  isAlreadyCompleted = false,
  onPracticeCompleted,
}) => {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [revealedHints, setRevealedHints] = useState<Record<string, boolean>>({});
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [notifiedDone, setNotifiedDone] = useState<boolean>(isAlreadyCompleted);

  useEffect(() => {
    setAnswers({});
    setRevealedHints({});
    setChecked({});
    setNotifiedDone(isAlreadyCompleted);
  }, [questions, isAlreadyCompleted]);

  const handleSelect = (qId: string, optionIdx: number) => {
    if (checked[qId]) return;
    setAnswers((prev) => ({ ...prev, [qId]: optionIdx }));
    const nextChecked = { ...checked, [qId]: true };
    setChecked(nextChecked);

    const allChecked = questions.every((q) => nextChecked[q.id]);
    if (allChecked && !notifiedDone) {
      const nextAnswers = { ...answers, [qId]: optionIdx };
      const score = questions.reduce(
        (acc, q) => (nextAnswers[q.id] === q.correctIndex ? acc + 1 : acc),
        0
      );
      setNotifiedDone(true);
      onPracticeCompleted(score, questions.length);
    }
  };

  const resetAll = () => {
    setAnswers({});
    setRevealedHints({});
    setChecked({});
  };

  const difficultyBadge = (diff: StagePracticeQuestion['difficulty']) => {
    switch (diff) {
      case 'Easy':
        return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border-emerald-300/60';
      case 'Medium':
        return 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 border-amber-300/60';
      case 'Difficult':
        return 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300 border-rose-300/60';
    }
  };

  const answeredCount = Object.keys(checked).length;
  const correctCount = questions.filter((q) => checked[q.id] && answers[q.id] === q.correctIndex).length;

  return (
    <div className="rounded-2xl bg-white dark:bg-navy-950/70 border border-slate-200 dark:border-navy-800 p-4 sm:p-5 space-y-4 shadow-soft">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-navy-800 pb-3">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Practice Yourself • Easy, Medium &amp; Difficult</span>
          </span>
          <h4 className="text-sm sm:text-base font-extrabold text-navy-950 dark:text-white mt-0.5">
            Guided Self-Practice ({answeredCount}/{questions.length} Answered • {correctCount} Correct)
          </h4>
        </div>

        <button
          type="button"
          onClick={resetAll}
          className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-navy-700 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800 flex items-center gap-1"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Practice</span>
        </button>
      </div>

      <div className="space-y-4">
        {questions.map((q, idx) => {
          const isSubmitted = Boolean(checked[q.id]);
          const selected = answers[q.id];
          const isCorrect = isSubmitted && selected === q.correctIndex;
          const showHint = Boolean(revealedHints[q.id]);

          return (
            <div
              key={q.id}
              className="p-4 rounded-xl bg-slate-50/70 dark:bg-navy-900/60 border border-slate-200/80 dark:border-navy-800 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${difficultyBadge(q.difficulty)}`}>
                  {q.difficulty}
                </span>
                <button
                  type="button"
                  onClick={() => setRevealedHints((prev) => ({ ...prev, [q.id]: !prev[q.id] }))}
                  className="text-[11px] font-bold text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1"
                >
                  <Lightbulb className="w-3.5 h-3.5" />
                  <span>{showHint ? 'Hide Hint' : 'Show Hint'}</span>
                </button>
              </div>

              <p className="text-xs sm:text-sm font-bold text-navy-900 dark:text-white flex items-start gap-2">
                <span className="text-teal-600 dark:text-teal-400 font-mono">Q{idx + 1}.</span>
                <span>{q.question}</span>
              </p>

              {q.codeSnippet && (
                <pre className="p-3 rounded-xl bg-navy-950 text-emerald-300 font-mono text-xs border border-navy-800 overflow-x-auto">
                  {q.codeSnippet}
                </pre>
              )}

              {showHint && (
                <div className="p-2.5 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-1.5">
                  <HelpCircle className="w-4 h-4 flex-shrink-0 mt-0.5 text-amber-500" />
                  <span><strong>Hint:</strong> {q.hint}</span>
                </div>
              )}

              <div className="space-y-1.5">
                {q.options.map((opt, optIdx) => {
                  const chosen = selected === optIdx;
                  const rightOpt = optIdx === q.correctIndex;
                  let cls = 'bg-white dark:bg-navy-950 border-slate-200 dark:border-navy-700 text-slate-700 dark:text-slate-200 hover:border-teal-400';
                  if (isSubmitted) {
                    if (rightOpt) cls = 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 text-emerald-900 dark:text-emerald-200 font-bold';
                    else if (chosen) cls = 'bg-rose-50 dark:bg-rose-950/40 border-rose-500 text-rose-900 dark:text-rose-200';
                  }
                  return (
                    <button
                      key={optIdx}
                      type="button"
                      disabled={isSubmitted}
                      onClick={() => handleSelect(q.id, optIdx)}
                      className={`w-full text-left px-3 py-2.5 rounded-xl border text-xs transition-all flex items-center justify-between gap-2 ${cls}`}
                    >
                      <span>{opt}</span>
                      {isSubmitted && rightOpt && <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />}
                      {isSubmitted && chosen && !rightOpt && <XCircle className="w-4 h-4 text-rose-500 flex-shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {isSubmitted && (
                <div
                  className={`p-3 rounded-xl text-xs leading-relaxed ${
                    isCorrect
                      ? 'bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
                      : 'bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 text-rose-900 dark:text-rose-200'
                  }`}
                >
                  <strong>{isCorrect ? '✓ Well done!' : '✗ Why this matters:'}</strong> {q.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
