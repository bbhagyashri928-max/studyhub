import React, { useState } from 'react';
import { Bug, CheckCircle2, XCircle, Lightbulb, Play, RotateCcw, Award, Flame, ArrowRight, Wrench } from 'lucide-react';
import confetti from 'canvas-confetti';

interface OperatorBugHunterGameProps {
  onGameCompleted?: (xp: number) => void;
}

interface BugChallenge {
  id: number;
  title: string;
  bugCategory: string;
  brokenCode: string;
  bugLineNum: number;
  bugDescription: string;
  hint: string;
  options: { label: string; fixedSnippet: string; isCorrect: boolean }[];
  fixExplanation: string;
}

const BUG_CHALLENGES: BugChallenge[] = [
  {
    id: 1,
    title: 'Trap 1: The Accidental Assignment in Condition',
    bugCategory: 'Assignment (=) vs Equality (==)',
    brokenCode: `#include <iostream>
using namespace std;

int main() {
    int balance = 0;
    // Bug: assigning 100 instead of comparing!
    if (balance = 100) {
        cout << "Access Granted!";
    }
    return 0;
}`,
    bugLineNum: 7,
    bugDescription: '`if (balance = 100)` uses single `=` (assignment operator), which sets balance to 100 and evaluates to true (non-zero), accidentally granting access!',
    hint: 'Single `=` stores a value. Double `==` checks for equality.',
    options: [
      { label: 'Replace `balance = 100` with `balance == 100`', fixedSnippet: 'if (balance == 100)', isCorrect: true },
      { label: 'Replace `balance = 100` with `balance += 100`', fixedSnippet: 'if (balance += 100)', isCorrect: false },
      { label: 'Change `int balance = 0;` to `const balance = 0;`', fixedSnippet: 'const int balance = 0;', isCorrect: false }
    ],
    fixExplanation: 'Using `==` compares whether balance equals 100 without modifying balance. Always use `==` in boolean conditional checks!'
  },
  {
    id: 2,
    title: 'Trap 2: The Floating-Point Modulus Illegal Operand',
    bugCategory: 'Modulus (%) on Non-Integer Types',
    brokenCode: `#include <iostream>
using namespace std;

int main() {
    float price = 19.99;
    // Compile error: % is only defined for integer types!
    float remainder = price % 5;
    cout << remainder;
    return 0;
}`,
    bugLineNum: 7,
    bugDescription: 'C++ error: invalid operands of types \'float\' and \'int\' to binary \'operator%\'. Modulus `%` cannot be applied to floating-point numbers in C++!',
    hint: 'Modulus `%` requires integer operands (int, long, short). For floats, use fmod() from <cmath> or cast to int.',
    options: [
      { label: 'Use `(int)price % 5` or use integers for modulus arithmetic', fixedSnippet: 'int remainder = (int)price % 5;', isCorrect: true },
      { label: 'Change `float remainder` to `double remainder`', fixedSnippet: 'double remainder = price % 5;', isCorrect: false },
      { label: 'Change `%` to `%%`', fixedSnippet: 'float remainder = price %% 5;', isCorrect: false }
    ],
    fixExplanation: 'Modulus `%` is an integer remainder operator. To find remainder of floating-point numbers, use std::fmod from <cmath> or cast to integers.'
  },
  {
    id: 3,
    title: 'Trap 3: Fatal Division by Zero Runtime Crash',
    bugCategory: 'Division by Zero (SIGFPE)',
    brokenCode: `#include <iostream>
using namespace std;

int main() {
    int total = 50;
    int students = 0;
    // Fatal runtime crash: floating point exception / division by zero!
    int perStudent = total / students;
    cout << perStudent;
    return 0;
}`,
    bugLineNum: 7,
    bugDescription: 'Dividing any number by 0 causes undefined behavior and triggers an immediate OS SIGFPE (arithmetic exception) program termination!',
    hint: 'Always validate that the divisor is non-zero before attempting `/` or `%`.',
    options: [
      { label: 'Add a check: `if (students != 0) { perStudent = total / students; }`', fixedSnippet: 'if (students != 0) perStudent = total / students;', isCorrect: true },
      { label: 'Change `int perStudent` to `float perStudent`', fixedSnippet: 'float perStudent = total / students;', isCorrect: false },
      { label: 'Replace `/` with `*`', fixedSnippet: 'int perStudent = total * students;', isCorrect: false }
    ],
    fixExplanation: 'Guard division operations with `if (divisor != 0)`. Never divide by zero!'
  },
  {
    id: 4,
    title: 'Trap 4: Compound Operator Syntax Spacing',
    bugCategory: 'Compound Operator Tokenization',
    brokenCode: `#include <iostream>
using namespace std;

int main() {
    int score = 50;
    // Syntax error: space between + and = breaks the single token!
    score + = 10;
    cout << score;
    return 0;
}`,
    bugLineNum: 7,
    bugDescription: 'Compound assignment operators `+=`, `-=`, `*=`, `/=`, `%=` must be written without spaces! `+ =` is treated as two invalid separate tokens.',
    hint: 'Never put spaces between the arithmetic symbol and equals sign.',
    options: [
      { label: 'Remove the space: `score += 10;`', fixedSnippet: 'score += 10;', isCorrect: true },
      { label: 'Change to `score =+ 10;`', fixedSnippet: 'score =+ 10;', isCorrect: false },
      { label: 'Change to `score++ = 10;`', fixedSnippet: 'score++ = 10;', isCorrect: false }
    ],
    fixExplanation: 'Compound operators like `+=` are single atomic tokens in C++. Removing the whitespace restores correct compilation!'
  },
  {
    id: 5,
    title: 'Trap 5: Uninitialized Variable in Compound Assignment',
    bugCategory: 'Garbage Value Accumulation',
    brokenCode: `#include <iostream>
using namespace std;

int main() {
    int runningTotal; // Uninitialized! Contains garbage memory value
    runningTotal += 25;
    cout << "Total: " << runningTotal;
    return 0;
}`,
    bugLineNum: 6,
    bugDescription: '`runningTotal += 25` expands to `runningTotal = runningTotal + 25`. Since runningTotal was not initialized, adding 25 to garbage produces garbage!',
    hint: 'Always initialize accumulators with 0 before using compound operators.',
    options: [
      { label: 'Initialize with zero: `int runningTotal = 0;`', fixedSnippet: 'int runningTotal = 0;', isCorrect: true },
      { label: 'Change to `runningTotal = 25;` without initialization', fixedSnippet: 'runningTotal = 25;', isCorrect: false },
      { label: 'Change to `int runningTotal = -1;`', fixedSnippet: 'int runningTotal = -1;', isCorrect: false }
    ],
    fixExplanation: 'Compound assignment reads the previous value before writing. Initializing with `int runningTotal = 0;` guarantees a predictable calculation.'
  }
];

export const OperatorBugHunterGame: React.FC<OperatorBugHunterGameProps> = ({ onGameCompleted }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [fixedBugs, setFixedBugs] = useState<number[]>([]);

  const challenge = BUG_CHALLENGES[currentIdx];

  const handleFix = (optIdx: number) => {
    setSelectedOption(optIdx);
    const chosen = challenge.options[optIdx];

    if (chosen.isCorrect) {
      const added = (showHint ? 25 : 40) + streak * 5;
      setScore(prev => prev + added);
      setStreak(prev => prev + 1);
      setFixedBugs(prev => [...prev, challenge.id]);
      setFeedback({
        isCorrect: true,
        message: `Bug Fixed! ${challenge.fixExplanation}`
      });
      confetti({ particleCount: 30, spread: 60, origin: { y: 0.8 } });
    } else {
      setStreak(0);
      setFeedback({
        isCorrect: false,
        message: 'That fix didn\'t resolve the compilation or runtime flaw. Try again or check the hint!'
      });
    }
  };

  const handleNext = () => {
    setSelectedOption(null);
    setShowHint(false);
    setFeedback(null);

    if (currentIdx < BUG_CHALLENGES.length - 1) {
      setCurrentIdx(prev => prev + 1);
    } else {
      if (onGameCompleted) {
        onGameCompleted(score + 60);
      }
      confetti({ particleCount: 75, spread: 80, origin: { y: 0.6 } });
    }
  };

  const handleReset = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setShowHint(false);
    setFeedback(null);
    setScore(0);
    setStreak(0);
    setFixedBugs([]);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6 shadow-xl space-y-5 text-white">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-rose-500/20 border border-rose-500/40 flex items-center justify-center text-rose-400">
            <Bug className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-base text-slate-100 flex items-center gap-2">
              Stage 5: Bug Hunter — Find and Fix Operator Traps
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 font-mono">
                Bug {currentIdx + 1}/{BUG_CHALLENGES.length}
              </span>
            </h3>
            <p className="text-xs text-slate-400">
              Debug common pitfalls: `=` vs `==`, syntax spacing, division by zero, float modulus, and uninitialized accumulators.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs">
          <span className="text-slate-400">Score: <strong className="text-rose-400 font-mono">{score} XP</strong></span>
          <span className="flex items-center gap-1 text-slate-400">
            <Flame className="w-3.5 h-3.5 text-amber-400" />
            <strong className="text-amber-400 font-mono">{streak}</strong>
          </span>
        </div>
      </div>

      {/* Broken Code Inspection Card */}
      <div className="p-4 sm:p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
        <div className="flex items-center justify-between text-xs border-b border-slate-850 pb-2">
          <div className="flex items-center gap-2">
            <span className="text-rose-400 font-bold font-mono">{challenge.title}</span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 font-mono">
              {challenge.bugCategory}
            </span>
          </div>
          <button
            onClick={() => setShowHint(prev => !prev)}
            className="text-amber-400 hover:text-amber-300 flex items-center gap-1 font-mono text-[11px]"
          >
            <Lightbulb className="w-3.5 h-3.5" />
            <span>{showHint ? 'Hide Hint' : 'Show Hint'}</span>
          </button>
        </div>

        {/* Code display with highlighted bug line */}
        <pre className="font-mono text-xs sm:text-sm text-slate-300 overflow-x-auto leading-relaxed p-3 rounded-xl bg-slate-900 border border-slate-800">
          {challenge.brokenCode}
        </pre>

        {/* Bug Diagnostics Box */}
        <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300 flex items-start gap-2.5">
          <Bug className="w-4 h-4 flex-shrink-0 mt-0.5" />
          <div>
            <strong>Diagnostic Error Report (Line {challenge.bugLineNum}): </strong>
            <span>{challenge.bugDescription}</span>
          </div>
        </div>

        {showHint && (
          <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-300 flex items-start gap-2">
            <Lightbulb className="w-4 h-4 flex-shrink-0 mt-0.5 text-amber-400" />
            <div>
              <strong>Debugging Hint: </strong>
              <span>{challenge.hint}</span>
            </div>
          </div>
        )}
      </div>

      {/* Interactive Repair Options */}
      {!feedback?.isCorrect ? (
        <div className="space-y-3">
          <span className="text-xs font-bold text-slate-300 block">
            Choose the correct patch to fix this program:
          </span>

          <div className="space-y-2">
            {challenge.options.map((opt, i) => (
              <button
                key={i}
                onClick={() => handleFix(i)}
                className={`w-full p-3 rounded-xl border text-left font-mono text-xs sm:text-sm transition-all flex items-center justify-between ${
                  selectedOption === i
                    ? 'bg-rose-500/20 border-rose-400 text-rose-200'
                    : 'bg-slate-950 border-slate-800 text-slate-200 hover:bg-slate-850 hover:border-slate-700'
                }`}
              >
                <span>{opt.label}</span>
                <Wrench className="w-3.5 h-3.5 text-slate-500" />
              </button>
            ))}
          </div>
        </div>
      ) : (
        /* Victory & Next Step */
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <div className="text-sm">
              <p className="font-bold">Patch Verified Successfully!</p>
              <p className="text-xs mt-1 text-slate-300 leading-relaxed">{feedback.message}</p>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              onClick={handleNext}
              className="px-6 py-2.5 rounded-xl bg-rose-500 hover:bg-rose-400 text-slate-950 font-bold text-xs flex items-center gap-2 transition-all shadow-md"
            >
              <span>{currentIdx < BUG_CHALLENGES.length - 1 ? 'Next Bug Challenge' : 'Complete Bug Hunter'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
