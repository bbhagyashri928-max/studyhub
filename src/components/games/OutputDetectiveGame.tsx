import React, { useState } from 'react';
import { Search, CheckCircle2, XCircle, Play, RotateCcw, Award, Flame, ArrowRight, Eye, HelpCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

interface OutputDetectiveGameProps {
  onGameCompleted?: (xp: number) => void;
}

interface StepLine {
  lineNum: number;
  code: string;
  vars: { [key: string]: number };
  explanation: string;
}

interface DetectiveChallenge {
  id: number;
  title: string;
  codeLines: string[];
  options: string[];
  correctAnswer: string;
  steps: StepLine[];
  deepExplanation: string;
}

const DETECTIVE_CHALLENGES: DetectiveChallenge[] = [
  {
    id: 1,
    title: 'The Postfix vs Prefix Sequential Investigation',
    codeLines: [
      'int a = 5;',
      'int b = a++;',
      'int c = ++a;',
      'cout << a << " " << b << " " << c;'
    ],
    options: ['7 5 7', '7 6 7', '6 5 6', '7 5 6'],
    correctAnswer: '7 5 7',
    steps: [
      {
        lineNum: 1,
        code: 'int a = 5;',
        vars: { a: 5, b: 0, c: 0 },
        explanation: 'Line 1: Variable `a` is allocated and initialized with 5.'
      },
      {
        lineNum: 2,
        code: 'int b = a++;',
        vars: { a: 6, b: 5, c: 0 },
        explanation: 'Line 2: Post-increment! The CURRENT value of `a` (5) is assigned to `b`. Immediately after assignment, `a` increments to 6.'
      },
      {
        lineNum: 3,
        code: 'int c = ++a;',
        vars: { a: 7, b: 5, c: 7 },
        explanation: 'Line 3: Pre-increment! Variable `a` is incremented FIRST from 6 to 7. Then the NEW value (7) is assigned to `c`.'
      },
      {
        lineNum: 4,
        code: 'cout << a << " " << b << " " << c;',
        vars: { a: 7, b: 5, c: 7 },
        explanation: 'Line 4: Output statement prints: 7 (a) 5 (b) 7 (c).'
      }
    ],
    deepExplanation: 'Remember: In `b = a++`, the old value (5) is stored in b, then a becomes 6. In `c = ++a`, a becomes 7 first, then 7 is stored in c. Final values: a = 7, b = 5, c = 7!'
  },
  {
    id: 2,
    title: 'Decrement Operations in Sequence',
    codeLines: [
      'int x = 10;',
      'int y = --x;',
      'int z = x--;',
      'cout << x << " " << y << " " << z;'
    ],
    options: ['8 9 9', '8 9 8', '9 9 9', '8 10 9'],
    correctAnswer: '8 9 9',
    steps: [
      {
        lineNum: 1,
        code: 'int x = 10;',
        vars: { x: 10, y: 0, z: 0 },
        explanation: 'Line 1: Variable `x` is initialized with 10.'
      },
      {
        lineNum: 2,
        code: 'int y = --x;',
        vars: { x: 9, y: 9, z: 0 },
        explanation: 'Line 2: Pre-decrement! `x` is decremented first to 9. Then 9 is assigned to `y`.'
      },
      {
        lineNum: 3,
        code: 'int z = x--;',
        vars: { x: 8, y: 9, z: 9 },
        explanation: 'Line 3: Post-decrement! `z` receives the current value of `x` (9), then `x` is decremented to 8.'
      },
      {
        lineNum: 4,
        code: 'cout << x << " " << y << " " << z;',
        vars: { x: 8, y: 9, z: 9 },
        explanation: 'Line 4: Outputs 8 9 9.'
      }
    ],
    deepExplanation: 'Pre-decrement `--x` changes x from 10 to 9 immediately. Post-decrement `x--` hands over 9 to z, then x decrements to 8.'
  },
  {
    id: 3,
    title: 'Standalone vs Expression Mechanics',
    codeLines: [
      'int score = 20;',
      'score++;',
      'int bonus = ++score * 2;',
      'cout << score << " " << bonus;'
    ],
    options: ['22 44', '21 42', '22 42', '21 44'],
    correctAnswer: '22 44',
    steps: [
      {
        lineNum: 1,
        code: 'int score = 20;',
        vars: { score: 20, bonus: 0 },
        explanation: 'Line 1: `score` initialized with 20.'
      },
      {
        lineNum: 2,
        code: 'score++;',
        vars: { score: 21, bonus: 0 },
        explanation: 'Line 2: Standalone statement! Standalone `score++` and `++score` have identical effects: score increments to 21.'
      },
      {
        lineNum: 3,
        code: 'int bonus = ++score * 2;',
        vars: { score: 22, bonus: 44 },
        explanation: 'Line 3: Pre-increment `++score` increments `score` to 22 first. Then 22 * 2 = 44 is assigned to `bonus`.'
      },
      {
        lineNum: 4,
        code: 'cout << score << " " << bonus;',
        vars: { score: 22, bonus: 44 },
        explanation: 'Line 4: Prints 22 44.'
      }
    ],
    deepExplanation: 'When used ALONE on a line (`score++;`), prefix vs postfix makes no difference. But when used INSIDE an expression (`++score * 2`), pre-increment evaluates the updated value first!'
  }
];

export const OutputDetectiveGame: React.FC<OutputDetectiveGameProps> = ({ onGameCompleted }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isLocked, setIsLocked] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);

  const challenge = DETECTIVE_CHALLENGES[currentIdx];

  const handleSelect = (option: string) => {
    if (isSubmitted) return;
    setSelectedAnswer(option);
    setIsLocked(true);
  };

  const handleSubmit = () => {
    if (!selectedAnswer || isSubmitted) return;
    setIsSubmitted(true);
    setActiveStep(1); // start execution step 1

    const isCorrect = selectedAnswer === challenge.correctAnswer;
    if (isCorrect) {
      const added = 35 + streak * 5;
      setScore(prev => prev + added);
      setStreak(prev => prev + 1);
      confetti({ particleCount: 30, spread: 60, origin: { y: 0.8 } });
    } else {
      setStreak(0);
    }
  };

  const handleStepForward = () => {
    if (activeStep < challenge.steps.length) {
      setActiveStep(prev => prev + 1);
    }
  };

  const handleNextChallenge = () => {
    if (currentIdx < DETECTIVE_CHALLENGES.length - 1) {
      setCurrentIdx(prev => prev + 1);
      setSelectedAnswer(null);
      setIsLocked(false);
      setIsSubmitted(false);
      setActiveStep(0);
    } else {
      if (onGameCompleted) {
        onGameCompleted(score + 50);
      }
      confetti({ particleCount: 75, spread: 80, origin: { y: 0.6 } });
    }
  };

  const handleReset = () => {
    setCurrentIdx(0);
    setSelectedAnswer(null);
    setIsLocked(false);
    setIsSubmitted(false);
    setActiveStep(0);
    setScore(0);
    setStreak(0);
  };

  const currentStepData = activeStep > 0 ? challenge.steps[activeStep - 1] : null;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6 shadow-xl space-y-5 text-white">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
            <Search className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-base text-slate-100 flex items-center gap-2">
              Stage 4: Output Detective — Pre vs Post Increment
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-mono">
                Case {currentIdx + 1}/{DETECTIVE_CHALLENGES.length}
              </span>
            </h3>
            <p className="text-xs text-slate-400">
              Lock your prediction, then execute statement-by-statement with active memory inspection.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="text-slate-400">Score: <strong className="text-amber-400 font-mono">{score} XP</strong></span>
          <span className="flex items-center gap-1 text-slate-400">
            <Flame className="w-3.5 h-3.5 text-amber-400" />
            <strong className="text-amber-400 font-mono">{streak}</strong>
          </span>
        </div>
      </div>

      {/* Code Snippet Investigation Box */}
      <div className="p-4 sm:p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
        <div className="flex items-center justify-between text-xs text-slate-400 border-b border-slate-850 pb-2">
          <span className="font-mono text-amber-400 font-bold">{challenge.title}</span>
          <span className="font-mono">C++ (GCC 9.2.0)</span>
        </div>

        {/* Code Lines with Step Highlighter */}
        <div className="font-mono text-sm space-y-1">
          {challenge.codeLines.map((line, idx) => {
            const lineNum = idx + 1;
            const isLineActive = isSubmitted && currentStepData?.lineNum === lineNum;
            const isExecuted = isSubmitted && activeStep >= lineNum;

            return (
              <div
                key={idx}
                className={`p-2 rounded-lg flex items-center gap-3 transition-all ${
                  isLineActive
                    ? 'bg-amber-500/20 border border-amber-500/50 text-amber-200 font-bold shadow-md'
                    : isExecuted
                    ? 'bg-slate-900/60 text-slate-200'
                    : 'text-slate-400'
                }`}
              >
                <span className="text-xs text-slate-600 select-none w-5 text-right">{lineNum}</span>
                <span className="flex-1">{line}</span>
                {isLineActive && (
                  <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/30 text-amber-300 font-mono font-bold animate-pulse">
                    ACTIVE STEP
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Live Variable Inspector & Stepper (Visible once submitted) */}
      {isSubmitted && currentStepData && (
        <div className="p-4 rounded-xl bg-slate-950 border border-amber-500/30 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-amber-400 flex items-center gap-1.5">
              <Eye className="w-3.5 h-3.5" />
              Memory State After Step {activeStep}/{challenge.steps.length}:
            </span>

            <div className="flex items-center gap-2">
              <button
                onClick={handleStepForward}
                disabled={activeStep >= challenge.steps.length}
                className="px-3 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 disabled:opacity-40 text-amber-300 text-xs font-bold font-mono transition-all flex items-center gap-1"
              >
                <span>Step Next</span>
                <Play className="w-3 h-3 fill-current" />
              </button>
            </div>
          </div>

          {/* Live Variable Value Chips */}
          <div className="flex flex-wrap gap-3">
            {Object.entries(currentStepData.vars).map(([vName, vVal]) => (
              <div key={vName} className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 font-mono text-xs flex items-center gap-2">
                <span className="text-slate-400">int {vName} =</span>
                <strong className="text-amber-300 text-sm">{vVal}</strong>
              </div>
            ))}
          </div>

          <div className="text-xs font-mono text-slate-300 bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
            {currentStepData.explanation}
          </div>
        </div>
      )}

      {/* Prediction Options */}
      {!isSubmitted ? (
        <div className="space-y-3">
          <div className="text-xs text-slate-300 font-medium">
            Predict what the program will output in the terminal:
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {challenge.options.map((opt, i) => {
              const isSelected = selectedAnswer === opt;
              return (
                <button
                  key={i}
                  onClick={() => handleSelect(opt)}
                  className={`p-3 rounded-xl border text-center font-mono text-sm font-bold transition-all ${
                    isSelected
                      ? 'bg-amber-500/20 border-amber-400 text-amber-300 ring-2 ring-amber-500/30 shadow-md'
                      : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-850'
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          <div className="flex justify-end pt-2">
            <button
              onClick={handleSubmit}
              disabled={!selectedAnswer}
              className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-slate-950 font-bold text-xs transition-all flex items-center gap-2 shadow-lg shadow-amber-500/20"
            >
              <span>Lock Prediction & Execute</span>
              <Play className="w-3.5 h-3.5 fill-current" />
            </button>
          </div>
        </div>
      ) : (
        /* Post-Submission Result & Deep Explanation */
        <div className="space-y-4">
          <div className={`p-4 rounded-xl border flex items-start gap-3 ${
            selectedAnswer === challenge.correctAnswer
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
              : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
          }`}>
            {selectedAnswer === challenge.correctAnswer ? (
              <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" />
            ) : (
              <XCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
            )}
            <div className="text-sm">
              <p className="font-bold">
                {selectedAnswer === challenge.correctAnswer ? 'Brilliant Deduction!' : 'Incorrect Prediction!'}
              </p>
              <p className="text-xs mt-1 text-slate-300 leading-relaxed">
                {challenge.deepExplanation}
              </p>
            </div>
          </div>

          <div className="flex justify-between items-center pt-2">
            <button
              onClick={handleReset}
              className="px-4 py-2 rounded-xl bg-slate-850 text-slate-400 hover:text-slate-200 text-xs flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Retry Case</span>
            </button>

            <button
              onClick={handleNextChallenge}
              className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center gap-2 transition-all shadow-md"
            >
              <span>{currentIdx < DETECTIVE_CHALLENGES.length - 1 ? 'Next Investigation' : 'Complete Detective Stage'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
