import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { 
  CheckCircle2, ArrowRight, RotateCcw, Lightbulb, 
  Award, AlertTriangle, BookOpen, GitBranch, ArrowLeftRight, Play
} from 'lucide-react';
import { 
  TerminalNode, InputOutputNode, ProcessNode, 
  DecisionNode, FlowArrow 
} from './FlowchartShapes';

interface StageProps {
  onComplete: (stars: number, xp: number) => void;
  onEarnXp?: (amount: number) => void;
}

export const Stage5DecisionDetective: React.FC<StageProps> = ({ onComplete, onEarnXp }) => {
  const [currentPuzzle, setCurrentPuzzle] = useState<number>(1);
  const [showLearningCards, setShowLearningCards] = useState<boolean>(true);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [stars, setStars] = useState<number>(3);
  const [earnedXp, setEarnedXp] = useState<number>(0);

  // Puzzle 1 State: Yes or No Gate
  const [yesTarget, setYesTarget] = useState<string | null>(null);
  const [noTarget, setNoTarget] = useState<string | null>(null);
  const [p1Feedback, setP1Feedback] = useState<'idle' | 'correct' | 'wrong'>('idle');

  // Puzzle 2 State: Even or Odd Mission
  const evenOddTestNumbers = [
    { num: 8, isEven: true, mod: '8 % 2 = 0' },
    { num: 13, isEven: false, mod: '13 % 2 = 1' },
    { num: 24, isEven: true, mod: '24 % 2 = 0' },
    { num: 31, isEven: false, mod: '31 % 2 = 1' },
  ];
  const [evenOddIndex, setEvenOddIndex] = useState<number>(0);
  const [p2Feedback, setP2Feedback] = useState<'idle' | 'correct' | 'wrong'>('idle');

  // Puzzle 3 State: Branch Repair
  // Initial broken state: Yes points to Odd, No points to Even
  const [leftBranchLabel, setLeftBranchLabel] = useState<'Yes' | 'No'>('Yes');
  const [rightBranchLabel, setRightBranchLabel] = useState<'Yes' | 'No'>('No');
  const [p3Feedback, setP3Feedback] = useState<'idle' | 'correct' | 'wrong'>('idle');

  // Puzzle 4 State: Largest Number Challenge
  // Given: A = 25, B = 42, C = 18
  const [q1Answer, setQ1Answer] = useState<string | null>(null); // Is B > A? Yes
  const [q2Answer, setQ2Answer] = useState<string | null>(null); // Is B > C? Yes
  const [finalLargest, setFinalLargest] = useState<string | null>(null); // B (42)
  const [p4Feedback, setP4Feedback] = useState<'idle' | 'correct' | 'wrong'>('idle');

  const addXp = (amount: number) => {
    setEarnedXp(prev => prev + amount);
    if (onEarnXp) onEarnXp(amount);
  };

  // Puzzle 1 Handlers
  const handleCheckP1 = () => {
    if (yesTarget === 'pass' && noTarget === 'fail') {
      setP1Feedback('correct');
      addXp(40);
      confetti({ particleCount: 30, spread: 60, origin: { y: 0.7 } });
    } else {
      setP1Feedback('wrong');
      setStars(Math.max(1, stars - 1));
    }
  };

  // Puzzle 2 Handlers
  const handleSelectBranch = (selectedEven: boolean) => {
    const currentTest = evenOddTestNumbers[evenOddIndex];
    if (selectedEven === currentTest.isEven) {
      setP2Feedback('correct');
      addXp(25);
      setTimeout(() => {
        if (evenOddIndex + 1 < evenOddTestNumbers.length) {
          setEvenOddIndex(evenOddIndex + 1);
          setP2Feedback('idle');
        } else {
          setP2Feedback('correct');
        }
      }, 1200);
    } else {
      setP2Feedback('wrong');
      setStars(Math.max(1, stars - 1));
    }
  };

  // Puzzle 3 Handlers: Swap Branch Labels
  const handleSwapBranches = () => {
    const temp = leftBranchLabel;
    setLeftBranchLabel(rightBranchLabel);
    setRightBranchLabel(temp);
    setP3Feedback('idle');
  };

  const handleCheckP3 = () => {
    // If left target is "Display Even Number", left branch label MUST be "Yes"
    // In our UI layout below: Left block is "Display Even Number", Right block is "Display Odd Number"
    // So left branch must be 'Yes' and right branch must be 'No'
    if (leftBranchLabel === 'Yes' && rightBranchLabel === 'No') {
      setP3Feedback('correct');
      addXp(50);
      confetti({ particleCount: 40, spread: 70, origin: { y: 0.6 } });
    } else {
      setP3Feedback('wrong');
    }
  };

  // Puzzle 4 Handlers: Largest Number
  const handleCheckP4 = () => {
    if (q1Answer === 'yes' && q2Answer === 'yes' && finalLargest === 'B') {
      setP4Feedback('correct');
      addXp(60);
      confetti({ particleCount: 70, spread: 80, origin: { y: 0.6 } });
      setTimeout(() => {
        onComplete(stars, earnedXp + 60);
      }, 1800);
    } else {
      setP4Feedback('wrong');
      setStars(Math.max(1, stars - 1));
    }
  };

  return (
    <div className="space-y-6">
      {/* Stage Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-[#B91C1C] via-[#DC2626] to-[#E11D48] p-6 text-white shadow-lg relative overflow-hidden">
        <div className="absolute right-0 top-0 w-64 h-64 bg-rose-300/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-400/20 text-rose-100 text-xs font-bold uppercase tracking-wider mb-2">
              <GitBranch className="w-3.5 h-3.5" />
              Stage 5 of 6: Branching Logic
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Decision Detective
            </h2>
            <p className="text-rose-100/90 text-xs sm:text-sm mt-1 max-w-xl">
              Master the Decision Diamond, evaluate conditional branches (Yes/No), and diagnose logic routing in Even/Odd and Largest Number problems.
            </p>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 bg-black/20 backdrop-blur-md p-2.5 rounded-2xl border border-white/10">
            <button
              onClick={() => setShowLearningCards(!showLearningCards)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-500/30 hover:bg-rose-500/50 text-xs font-bold transition-all"
            >
              <BookOpen className="w-4 h-4 text-rose-200" />
              <span>{showLearningCards ? 'Hide Guide' : 'Study Guide'}</span>
            </button>
            <button
              onClick={() => setShowHint(!showHint)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-black/30 hover:bg-black/40 text-xs font-bold text-amber-200 transition-all"
            >
              <Lightbulb className="w-4 h-4 text-amber-300" />
              <span>Hint</span>
            </button>
          </div>
        </div>
      </div>

      {/* Learning Cards (Decision Diamond from PDF) */}
      {showLearningCards && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl p-5 border border-rose-100 shadow-sm space-y-2">
            <span className="text-2xl">💠</span>
            <h3 className="font-bold text-navy-900 text-sm">1. The Decision Diamond</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Creates alternative execution paths based on a logical question (e.g., <code>condition ?</code>). It has 1 input flow line and exactly 2 output branches: <strong>Yes</strong> (True) and <strong>No</strong> (False).
            </p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-rose-100 shadow-sm space-y-2">
            <span className="text-2xl">⚖️</span>
            <h3 className="font-bold text-navy-900 text-sm">2. Even or Odd Logic</h3>
            <p className="text-xs text-slate-600 leading-relaxed font-mono">
              number % 2 == 0 ?<br/>
              • Yes &rarr; Even Number<br/>
              • No &rarr; Odd Number
            </p>
            <p className="text-[11px] text-slate-500">
              The modulo operator (%) yields the remainder after division by 2.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-rose-100 shadow-sm space-y-2">
            <span className="text-2xl">🏆</span>
            <h3 className="font-bold text-navy-900 text-sm">3. Largest of Three</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              To find the largest among A, B, and C, comparisons like <code>A &gt; B</code> and <code>B &gt; C</code> allow the flowchart to isolate the maximal number.
            </p>
          </div>
        </div>
      )}

      {/* Hint Alert */}
      {showHint && (
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start gap-3">
          <Lightbulb className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div>
            <span className="font-bold">Stage 5 Clue: </span>
            {currentPuzzle === 1 && 'If Score >= 50 is Yes, connect to "Display: Pass". If No, connect to "Display: Fail".'}
            {currentPuzzle === 2 && 'Numbers with remainder 0 when divided by 2 are Even (8, 24); remainder 1 are Odd (13, 31).'}
            {currentPuzzle === 3 && 'Click Swap Branches so the Yes branch routes to the Even Number output!'}
            {currentPuzzle === 4 && '42 is greater than both 25 and 18, so B is the largest.'}
          </div>
        </div>
      )}

      {/* Puzzle Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-3 overflow-x-auto">
        {[
          { id: 1, title: 'Puzzle 1: Yes/No Gate', icon: '🚪' },
          { id: 2, title: 'Puzzle 2: Even or Odd Mission', icon: '⚖️' },
          { id: 3, title: 'Puzzle 3: Branch Repair', icon: '🛠️' },
          { id: 4, title: 'Puzzle 4: Largest of Three', icon: '👑' },
        ].map((p) => (
          <button
            key={p.id}
            onClick={() => setCurrentPuzzle(p.id)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap ${
              currentPuzzle === p.id
                ? 'bg-[#DC2626] text-white shadow-md'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            <span>{p.icon}</span>
            <span>{p.title}</span>
          </button>
        ))}
      </div>

      {/* PUZZLE 1: YES OR NO GATE */}
      {currentPuzzle === 1 && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          <div className="space-y-1">
            <div className="text-xs font-bold uppercase tracking-wider text-rose-700">Puzzle 1: Decision Branch Router</div>
            <h3 className="text-lg sm:text-xl font-extrabold text-navy-950">
              Route the Yes and No Exits of the Decision Diamond
            </h3>
            <p className="text-xs text-slate-500">
              Given condition: <code>Score &gt;= 50 ?</code>. Choose which output block connects to the "Yes" branch and the "No" branch.
            </p>
          </div>

          {/* Visual Decision Gate */}
          <div className="p-6 rounded-2xl bg-[#FDFBF7] border border-slate-200 flex flex-col items-center max-w-md mx-auto space-y-4">
            <DecisionNode label="Score >= 50 ?" />

            <div className="w-full grid grid-cols-2 gap-6 pt-2">
              <div className="flex flex-col items-center space-y-2">
                <span className="text-xs font-extrabold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                  ↓ YES Branch
                </span>
                <div className="w-full text-center p-3 rounded-xl border-2 border-dashed border-slate-300 bg-white text-xs font-bold text-navy-900">
                  {yesTarget === 'pass' && <InputOutputNode label="Display: Pass" isCorrect width={140} height={42} />}
                  {yesTarget === 'fail' && <InputOutputNode label="Display: Fail" isError width={140} height={42} />}
                  {!yesTarget && <span className="text-slate-400 italic">[ Drop Output ]</span>}
                </div>
              </div>

              <div className="flex flex-col items-center space-y-2">
                <span className="text-xs font-extrabold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">
                  ↓ NO Branch
                </span>
                <div className="w-full text-center p-3 rounded-xl border-2 border-dashed border-slate-300 bg-white text-xs font-bold text-navy-900">
                  {noTarget === 'fail' && <InputOutputNode label="Display: Fail" isCorrect width={140} height={42} />}
                  {noTarget === 'pass' && <InputOutputNode label="Display: Pass" isError width={140} height={42} />}
                  {!noTarget && <span className="text-slate-400 italic">[ Drop Output ]</span>}
                </div>
              </div>
            </div>
          </div>

          {/* Selection Controls */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-500 uppercase">Connect to YES (True) Branch:</span>
              <div className="flex gap-2">
                <button
                  onClick={() => setYesTarget('pass')}
                  className={`flex-1 p-3 rounded-xl border text-xs font-bold transition-all ${
                    yesTarget === 'pass' ? 'border-emerald-500 bg-emerald-50 text-emerald-900' : 'border-slate-200 bg-white'
                  }`}
                >
                  Display: Pass
                </button>
                <button
                  onClick={() => setYesTarget('fail')}
                  className={`flex-1 p-3 rounded-xl border text-xs font-bold transition-all ${
                    yesTarget === 'fail' ? 'border-rose-500 bg-rose-50 text-rose-900' : 'border-slate-200 bg-white'
                  }`}
                >
                  Display: Fail
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-500 uppercase">Connect to NO (False) Branch:</span>
              <div className="flex gap-2">
                <button
                  onClick={() => setNoTarget('fail')}
                  className={`flex-1 p-3 rounded-xl border text-xs font-bold transition-all ${
                    noTarget === 'fail' ? 'border-emerald-500 bg-emerald-50 text-emerald-900' : 'border-slate-200 bg-white'
                  }`}
                >
                  Display: Fail
                </button>
                <button
                  onClick={() => setNoTarget('pass')}
                  className={`flex-1 p-3 rounded-xl border text-xs font-bold transition-all ${
                    noTarget === 'pass' ? 'border-rose-500 bg-rose-50 text-rose-900' : 'border-slate-200 bg-white'
                  }`}
                >
                  Display: Pass
                </button>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            <button
              onClick={handleCheckP1}
              disabled={!yesTarget || !noTarget}
              className="px-6 py-2.5 rounded-xl bg-[#DC2626] hover:bg-rose-800 disabled:opacity-50 text-white font-bold text-xs shadow-md transition-all flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Validate Gate Routing</span>
            </button>

            {p1Feedback === 'correct' && (
              <div className="p-3 rounded-xl bg-emerald-100 text-emerald-900 font-bold text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Correct routing! +40 XP. Proceed to Puzzle 2.</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* PUZZLE 2: EVEN OR ODD MISSION */}
      {currentPuzzle === 2 && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-rose-700">Puzzle 2: Even vs Odd Classifier</div>
              <h3 className="text-lg sm:text-xl font-extrabold text-navy-950">
                Trace the Number Through the Modulo Condition
              </h3>
            </div>
            <span className="px-3 py-1 rounded-full bg-rose-100 text-rose-800 text-xs font-bold">
              Test {evenOddIndex + 1} of {evenOddTestNumbers.length}
            </span>
          </div>

          {/* Inspection Box */}
          <div className="p-6 rounded-2xl bg-[#0B1528] text-white flex flex-col items-center text-center space-y-3">
            <span className="text-xs font-bold text-rose-300 uppercase tracking-widest">Target Test Number</span>
            <div className="w-20 h-20 rounded-2xl bg-rose-500/20 border-2 border-rose-400 flex items-center justify-center text-4xl font-black text-rose-400">
              {evenOddTestNumbers[evenOddIndex].num}
            </div>
            <div className="p-2 rounded-xl bg-slate-800 font-mono text-xs text-cyan-300">
              Evaluating: {evenOddTestNumbers[evenOddIndex].num} % 2 == 0 ? &nbsp;&nbsp;({evenOddTestNumbers[evenOddIndex].mod})
            </div>
          </div>

          {/* Interactive Branch Selection */}
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase text-slate-400">Select the Flowchart Branch Outcome:</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                onClick={() => handleSelectBranch(true)}
                className="p-5 rounded-2xl border-2 border-emerald-300 bg-emerald-50/60 hover:bg-emerald-100/70 text-emerald-950 font-extrabold text-sm transition-all flex flex-col items-center gap-1 active:scale-95"
              >
                <span>YES &rarr; Even Number</span>
                <span className="text-[11px] font-normal text-emerald-700">Remainder is 0</span>
              </button>

              <button
                onClick={() => handleSelectBranch(false)}
                className="p-5 rounded-2xl border-2 border-rose-300 bg-rose-50/60 hover:bg-rose-100/70 text-rose-950 font-extrabold text-sm transition-all flex flex-col items-center gap-1 active:scale-95"
              >
                <span>NO &rarr; Odd Number</span>
                <span className="text-[11px] font-normal text-rose-700">Remainder is 1</span>
              </button>
            </div>
          </div>

          {p2Feedback === 'correct' && (
            <div className="p-4 rounded-2xl bg-emerald-100 text-emerald-900 font-bold text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Accurate evaluation! Flowing to next test case...</span>
            </div>
          )}

          {evenOddIndex === evenOddTestNumbers.length - 1 && p2Feedback === 'correct' && (
            <div className="pt-4 flex justify-end">
              <button
                onClick={() => setCurrentPuzzle(3)}
                className="px-5 py-2.5 rounded-xl bg-[#DC2626] hover:bg-rose-800 text-white font-bold text-xs shadow-md transition-all flex items-center gap-2"
              >
                <span>Proceed to Branch Repair</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* PUZZLE 3: BRANCH REPAIR */}
      {currentPuzzle === 3 && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          <div className="space-y-1">
            <div className="text-xs font-bold uppercase tracking-wider text-rose-700">Puzzle 3: Broken Branch Repair</div>
            <h3 className="text-lg sm:text-xl font-extrabold text-navy-950">
              Fix the Swapped Decision Branch Lines
            </h3>
            <p className="text-xs text-slate-500">
              In the diagram below, the condition is <code>num % 2 == 0 ?</code>. Currently, the branches lead to the WRONG output! Click "Swap Branches" to restore the correct mathematical logic.
            </p>
          </div>

          {/* Interactive Flowchart with Swapped Lines */}
          <div className="p-6 rounded-2xl bg-[#FDFBF7] border border-slate-200 flex flex-col items-center max-w-lg mx-auto space-y-4">
            <DecisionNode label="number % 2 == 0 ?" />

            <div className="w-full grid grid-cols-2 gap-8 pt-2">
              <div className="flex flex-col items-center space-y-2">
                <span className={`text-xs font-black px-3 py-1 rounded-full ${
                  leftBranchLabel === 'Yes' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                }`}>
                  &larr; Branch: {leftBranchLabel}
                </span>
                <InputOutputNode label="Display Even Number" isCorrect={leftBranchLabel === 'Yes'} isError={leftBranchLabel === 'No'} width={160} height={46} />
              </div>

              <div className="flex flex-col items-center space-y-2">
                <span className={`text-xs font-black px-3 py-1 rounded-full ${
                  rightBranchLabel === 'No' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                }`}>
                  Branch: {rightBranchLabel} &rarr;
                </span>
                <InputOutputNode label="Display Odd Number" isCorrect={rightBranchLabel === 'No'} isError={rightBranchLabel === 'Yes'} width={160} height={46} />
              </div>
            </div>

            <button
              onClick={handleSwapBranches}
              className="mt-4 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-navy-900 font-extrabold text-xs transition-all flex items-center gap-2 shadow-xs"
            >
              <ArrowLeftRight className="w-4 h-4 text-rose-600" />
              <span>Swap Branch Labels</span>
            </button>
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            <button
              onClick={handleCheckP3}
              className="px-6 py-2.5 rounded-xl bg-[#DC2626] hover:bg-rose-800 text-white font-bold text-xs shadow-md transition-all flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Verify Repaired Flow</span>
            </button>

            {p3Feedback === 'correct' && (
              <div className="p-3 rounded-xl bg-emerald-100 text-emerald-900 font-bold text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Branches perfectly restored! Yes &rarr; Even, No &rarr; Odd. Proceed to Puzzle 4.</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* PUZZLE 4: LARGEST NUMBER CHALLENGE */}
      {currentPuzzle === 4 && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          <div className="space-y-1">
            <div className="text-xs font-bold uppercase tracking-wider text-rose-700">Puzzle 4: Largest of Three Numbers</div>
            <h3 className="text-lg sm:text-xl font-extrabold text-navy-950">
              Traverse the Multi-Way Decision Tree (A = 25, B = 42, C = 18)
            </h3>
            <p className="text-xs text-slate-500">
              Answer the decision comparisons below to discover the maximal value according to the flowchart logic.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 max-w-sm mx-auto text-center font-mono">
            <div className="p-3 rounded-xl bg-slate-100 border border-slate-200 font-bold text-xs">
              A = 25
            </div>
            <div className="p-3 rounded-xl bg-rose-100 border border-rose-300 font-black text-xs text-rose-900">
              B = 42
            </div>
            <div className="p-3 rounded-xl bg-slate-100 border border-slate-200 font-bold text-xs">
              C = 18
            </div>
          </div>

          <div className="space-y-4 max-w-xl mx-auto">
            {/* Question 1 */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <span className="text-xs font-bold text-navy-900">1. Decision Diamond 1: Is B &gt; A? (42 &gt; 25)</span>
              <div className="flex gap-2">
                <button
                  onClick={() => setQ1Answer('yes')}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
                    q1Answer === 'yes' ? 'bg-emerald-600 text-white' : 'bg-white border text-slate-700'
                  }`}
                >
                  Yes (True)
                </button>
                <button
                  onClick={() => setQ1Answer('no')}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
                    q1Answer === 'no' ? 'bg-rose-600 text-white' : 'bg-white border text-slate-700'
                  }`}
                >
                  No (False)
                </button>
              </div>
            </div>

            {/* Question 2 */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <span className="text-xs font-bold text-navy-900">2. Decision Diamond 2: Is B &gt; C? (42 &gt; 18)</span>
              <div className="flex gap-2">
                <button
                  onClick={() => setQ2Answer('yes')}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
                    q2Answer === 'yes' ? 'bg-emerald-600 text-white' : 'bg-white border text-slate-700'
                  }`}
                >
                  Yes (True)
                </button>
                <button
                  onClick={() => setQ2Answer('no')}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
                    q2Answer === 'no' ? 'bg-rose-600 text-white' : 'bg-white border text-slate-700'
                  }`}
                >
                  No (False)
                </button>
              </div>
            </div>

            {/* Final Largest Output Selection */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <span className="text-xs font-bold text-navy-900">3. Final Output: Which is the Largest Number?</span>
              <div className="flex gap-2">
                {['A', 'B', 'C'].map((val) => (
                  <button
                    key={val}
                    onClick={() => setFinalLargest(val)}
                    className={`flex-1 py-2.5 rounded-xl font-black text-xs transition-all ${
                      finalLargest === val ? 'bg-rose-600 text-white shadow-sm' : 'bg-white border text-slate-700'
                    }`}
                  >
                    Variable {val}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            <button
              onClick={handleCheckP4}
              disabled={!q1Answer || !q2Answer || !finalLargest}
              className="px-6 py-3 rounded-xl bg-[#DC2626] hover:bg-rose-800 disabled:opacity-50 text-white font-extrabold text-xs shadow-md transition-all flex items-center gap-2"
            >
              <Award className="w-4 h-4" />
              <span>Submit Multi-Way Decision & Complete Stage 5</span>
            </button>

            {p4Feedback === 'correct' && (
              <div className="p-3 rounded-xl bg-emerald-100 text-emerald-900 font-bold text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Decision tree verified! Awarding Decision Detective Badge!</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
