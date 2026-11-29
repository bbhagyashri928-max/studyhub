import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { 
  CheckCircle2, ArrowRight, RotateCcw, Lightbulb, 
  Layers, ArrowDown, Award, AlertTriangle, BookOpen, 
  ArrowLeftRight, Play, Sparkles
} from 'lucide-react';

interface StageProps {
  onComplete: (stars: number, xp: number) => void;
  onEarnXp?: (amount: number) => void;
}

export const Stage2AlgorithmArchitect: React.FC<StageProps> = ({ onComplete, onEarnXp }) => {
  const [currentPuzzle, setCurrentPuzzle] = useState<number>(1);
  const [showLearningCards, setShowLearningCards] = useState<boolean>(true);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [stars, setStars] = useState<number>(3);
  const [earnedXp, setEarnedXp] = useState<number>(0);

  // Puzzle 1 State: Step Sequencer (Addition Algorithm)
  interface AlgorithmStep {
    id: string;
    text: string;
    correctOrder: number;
  }
  const initialSteps: AlgorithmStep[] = [
    { id: 's4', text: 'Calculate sum = num1 + num2', correctOrder: 4 },
    { id: 's1', text: 'Start', correctOrder: 1 },
    { id: 's5', text: 'Display sum', correctOrder: 5 },
    { id: 's2', text: 'Declare variables num1, num2 and sum', correctOrder: 2 },
    { id: 's6', text: 'Stop', correctOrder: 6 },
    { id: 's3', text: 'Read num1 and num2', correctOrder: 3 },
  ];
  const [sequencerList, setSequencerList] = useState<AlgorithmStep[]>(initialSteps);
  const [p1Feedback, setP1Feedback] = useState<'idle' | 'correct' | 'wrong'>('idle');

  // Puzzle 2 State: Missing Instruction
  const [p2Selection, setP2Selection] = useState<string | null>(null);
  const [p2Feedback, setP2Feedback] = useState<'idle' | 'correct' | 'wrong'>('idle');

  // Puzzle 3 State: Swap Machine
  const [containerNum1, setContainerNum1] = useState<number>(10);
  const [containerNum2, setContainerNum2] = useState<number>(20);
  const [containerTemp, setContainerTemp] = useState<number | null>(null);
  const [swapHistory, setSwapHistory] = useState<string[]>([]);
  const [swapError, setSwapError] = useState<string | null>(null);
  const [swapSuccess, setSwapSuccess] = useState<boolean>(false);

  // Puzzle 4 State: Algorithm Error Repair
  const [repairSteps, setRepairSteps] = useState<string[]>([
    'num1 = num2',
    'temp = num1',
    'num2 = temp',
  ]);
  const [p4Feedback, setP4Feedback] = useState<'idle' | 'correct' | 'wrong'>('idle');

  const addXp = (amount: number) => {
    setEarnedXp(prev => prev + amount);
    if (onEarnXp) onEarnXp(amount);
  };

  // Puzzle 1 Handlers: Move Step Up / Down
  const moveStep = (index: number, direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= sequencerList.length) return;
    const nextList = [...sequencerList];
    const temp = nextList[index];
    nextList[index] = nextList[targetIndex];
    nextList[targetIndex] = temp;
    setSequencerList(nextList);
    setP1Feedback('idle');
  };

  const handleCheckP1 = () => {
    const isCorrect = sequencerList.every((step, idx) => step.correctOrder === idx + 1);
    if (isCorrect) {
      setP1Feedback('correct');
      addXp(50);
      confetti({ particleCount: 35, spread: 65, origin: { y: 0.7 } });
    } else {
      setP1Feedback('wrong');
      setStars(Math.max(1, stars - 1));
    }
  };

  // Puzzle 2 Handlers
  const handleCheckP2 = () => {
    if (p2Selection === 'calc') {
      setP2Feedback('correct');
      addXp(40);
      confetti({ particleCount: 30, spread: 60, origin: { y: 0.7 } });
    } else {
      setP2Feedback('wrong');
    }
  };

  // Puzzle 3 Handlers: Interactive Swap Machine
  const executeSwapAction = (action: 'temp=num1' | 'num1=num2' | 'num2=temp') => {
    setSwapError(null);

    if (action === 'temp=num1') {
      setContainerTemp(containerNum1);
      setSwapHistory([...swapHistory, 'temp = num1 (Copied ' + containerNum1 + ' into temp)']);
    } else if (action === 'num1=num2') {
      if (containerTemp === null) {
        setSwapError('CRITICAL LOGIC ERROR! If you overwrite num1 with num2 before saving it into temp, num1\'s original value (10) will be destroyed forever!');
        return;
      }
      setContainerNum1(containerNum2);
      setSwapHistory([...swapHistory, 'num1 = num2 (Copied ' + containerNum2 + ' into num1)']);
    } else if (action === 'num2=temp') {
      if (containerTemp === null) {
        setSwapError('Error: temp is currently empty! You must first store num1 in temp.');
        return;
      }
      setContainerNum2(containerTemp);
      setSwapHistory([...swapHistory, 'num2 = temp (Restored ' + containerTemp + ' into num2)']);
      
      // Check if swap complete
      if (containerNum1 === 20 && containerTemp === 10) {
        setSwapSuccess(true);
        addXp(60);
        confetti({ particleCount: 50, spread: 80, origin: { y: 0.6 } });
      }
    }
  };

  const resetSwapMachine = () => {
    setContainerNum1(10);
    setContainerNum2(20);
    setContainerTemp(null);
    setSwapHistory([]);
    setSwapError(null);
    setSwapSuccess(false);
  };

  // Puzzle 4 Handlers: Swap Repair
  const moveRepairStep = (index: number, direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= repairSteps.length) return;
    const nextSteps = [...repairSteps];
    const temp = nextSteps[index];
    nextSteps[index] = nextSteps[targetIndex];
    nextSteps[targetIndex] = temp;
    setRepairSteps(nextSteps);
  };

  const handleCheckP4 = () => {
    const isCorrect = 
      repairSteps[0] === 'temp = num1' && 
      repairSteps[1] === 'num1 = num2' && 
      repairSteps[2] === 'num2 = temp';

    if (isCorrect) {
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
      <div className="rounded-3xl bg-gradient-to-r from-[#0369A1] via-[#0284C7] to-[#0D9488] p-6 text-white shadow-lg relative overflow-hidden">
        <div className="absolute right-0 top-0 w-64 h-64 bg-cyan-300/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-300/20 text-cyan-100 text-xs font-bold uppercase tracking-wider mb-2">
              <Layers className="w-3.5 h-3.5" />
              Stage 2 of 6: Ordering & Logic
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Algorithm Architect
            </h2>
            <p className="text-cyan-100/90 text-xs sm:text-sm mt-1 max-w-xl">
              Construct logical program sequences, insert missing operations, and operate the interactive variable swapping machine.
            </p>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 bg-black/20 backdrop-blur-md p-2.5 rounded-2xl border border-white/10">
            <button
              onClick={() => setShowLearningCards(!showLearningCards)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-500/30 hover:bg-cyan-500/50 text-xs font-bold transition-all"
            >
              <BookOpen className="w-4 h-4 text-cyan-200" />
              <span>{showLearningCards ? 'Hide Guide' : 'Study Guide'}</span>
            </button>
            <button
              onClick={() => setShowHint(!showHint)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/30 hover:bg-amber-500/50 text-xs font-bold text-amber-200 transition-all"
            >
              <Lightbulb className="w-4 h-4 text-amber-300" />
              <span>Hint</span>
            </button>
          </div>
        </div>
      </div>

      {/* Learning Cards (Collapsible Overview from PDF) */}
      {showLearningCards && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl p-5 border border-cyan-100 shadow-sm space-y-2">
            <span className="text-2xl">📐</span>
            <h3 className="font-bold text-navy-900 text-sm">1. Basic Algorithm Structure</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Every correct algorithm begins with <strong>Start</strong>, proceeds with ordered instructions in sequence, and concludes with <strong>Stop</strong>.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-cyan-100 shadow-sm space-y-2">
            <span className="text-2xl">➕</span>
            <h3 className="font-bold text-navy-900 text-sm">2. Addition Algorithm</h3>
            <ol className="text-xs text-slate-600 space-y-0.5 list-decimal list-inside font-mono">
              <li>Start</li>
              <li>Declare num1, num2, sum</li>
              <li>Read num1, num2</li>
              <li>sum = num1 + num2</li>
              <li>Display sum</li>
              <li>Stop</li>
            </ol>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-cyan-100 shadow-sm space-y-2">
            <span className="text-2xl">🔄</span>
            <h3 className="font-bold text-navy-900 text-sm">3. Why a Temp Variable?</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              To swap liquid between two full glasses, you need a 3rd empty glass (<code>temp</code>). If you pour glass 2 directly into glass 1, glass 1’s original liquid is lost!
            </p>
          </div>
        </div>
      )}

      {/* Hint Alert */}
      {showHint && (
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start gap-3">
          <Lightbulb className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div>
            <span className="font-bold">Stage 2 Clue: </span>
            {currentPuzzle === 1 && "Start must be #1, Declare #2, Read #3, Calculate #4, Display #5, and Stop #6."}
            {currentPuzzle === 2 && 'Before you can display the sum, you must calculate: sum = num1 + num2.'}
            {currentPuzzle === 3 && 'First backup num1 in temp (temp = num1), then copy num2 into num1 (num1 = num2), then restore temp into num2 (num2 = temp).'}
            {currentPuzzle === 4 && 'temp = num1 must come first to preserve the value!'}
          </div>
        </div>
      )}

      {/* Puzzle Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-3 overflow-x-auto">
        {[
          { id: 1, title: 'Puzzle 1: Step Sequencer', icon: '🔢' },
          { id: 2, title: 'Puzzle 2: Missing Instruction', icon: '🧩' },
          { id: 3, title: 'Puzzle 3: The Swap Machine', icon: '⚗️' },
          { id: 4, title: 'Puzzle 4: Error Repair', icon: '🛠️' },
        ].map((p) => (
          <button
            key={p.id}
            onClick={() => setCurrentPuzzle(p.id)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap ${
              currentPuzzle === p.id
                ? 'bg-[#0284C7] text-white shadow-md'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            <span>{p.icon}</span>
            <span>{p.title}</span>
          </button>
        ))}
      </div>

      {/* PUZZLE 1: STEP SEQUENCER */}
      {currentPuzzle === 1 && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          <div className="space-y-1">
            <div className="text-xs font-bold uppercase tracking-wider text-sky-700">Puzzle 1: Step Sequencer</div>
            <h3 className="text-lg sm:text-xl font-extrabold text-navy-950">
              Arrange the Scrambled Steps into the Valid Addition Algorithm
            </h3>
            <p className="text-xs text-slate-500">
              Use the Up (▲) and Down (▼) buttons on each step to arrange them in sequence from Step 1 to Step 6.
            </p>
          </div>

          <div className="space-y-2.5 max-w-2xl">
            {sequencerList.map((step, idx) => (
              <div
                key={step.id}
                className="p-3.5 sm:p-4 rounded-2xl border border-slate-200 bg-white hover:border-sky-300 shadow-xs flex items-center justify-between gap-3 transition-all"
              >
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-full bg-sky-100 text-sky-800 font-extrabold text-xs flex items-center justify-center flex-shrink-0">
                    {idx + 1}
                  </span>
                  <span className="font-bold text-xs sm:text-sm text-navy-900 font-mono">
                    {step.text}
                  </span>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => moveStep(idx, 'up')}
                    disabled={idx === 0}
                    className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-sky-100 disabled:opacity-30 text-slate-700 text-xs font-bold flex items-center justify-center transition-all"
                    title="Move Up"
                  >
                    ▲
                  </button>
                  <button
                    onClick={() => moveStep(idx, 'down')}
                    disabled={idx === sequencerList.length - 1}
                    className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-sky-100 disabled:opacity-30 text-slate-700 text-xs font-bold flex items-center justify-center transition-all"
                    title="Move Down"
                  >
                    ▼
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <button
              onClick={handleCheckP1}
              className="px-6 py-2.5 rounded-xl bg-[#0284C7] hover:bg-sky-800 text-white font-bold text-xs shadow-md transition-all flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Validate Step Order</span>
            </button>

            {p1Feedback === 'correct' && (
              <div className="p-3 rounded-xl bg-emerald-100 text-emerald-900 font-bold text-xs flex items-center gap-2 animate-in fade-in">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Perfect sequence! +50 XP. Proceed to Puzzle 2.</span>
              </div>
            )}
            {p1Feedback === 'wrong' && (
              <div className="p-3 rounded-xl bg-rose-100 text-rose-900 font-bold text-xs flex items-center gap-2 animate-in fade-in">
                <AlertTriangle className="w-4 h-4 text-rose-600" />
                <span>Sequence is not quite right. Remember: Start &gt; Declare &gt; Read &gt; Calculate &gt; Display &gt; Stop.</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* PUZZLE 2: MISSING INSTRUCTION */}
      {currentPuzzle === 2 && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          <div className="space-y-1">
            <div className="text-xs font-bold uppercase tracking-wider text-sky-700">Puzzle 2: Missing Instruction</div>
            <h3 className="text-lg sm:text-xl font-extrabold text-navy-950">
              Find and Insert the Missing Operation
            </h3>
            <p className="text-xs text-slate-500">
              An addition algorithm is incomplete. Which instruction must be placed in Step 4?
            </p>
          </div>

          {/* Code Viewer with Missing Slot */}
          <div className="p-5 rounded-2xl bg-[#0B1528] text-white font-mono text-xs space-y-2 border border-slate-700">
            <div className="text-slate-400 font-bold">// Algorithm: Two Number Addition</div>
            <div>Step 1: Start</div>
            <div>Step 2: Declare variables num1, num2, and sum</div>
            <div>Step 3: Read num1 and num2</div>
            <div className="p-3 rounded-xl bg-sky-950/80 border-2 border-dashed border-sky-400 text-sky-300 font-bold flex items-center justify-between">
              <span>Step 4: {p2Selection ? (p2Selection === 'calc' ? 'Calculate sum = num1 + num2' : 'Selected instruction') : '[ ??? MISSING INSTRUCTION ??? ]'}</span>
              <span className="text-[10px] uppercase bg-sky-500/20 px-2 py-0.5 rounded">Slot 4</span>
            </div>
            <div>Step 5: Display sum</div>
            <div>Step 6: Stop</div>
          </div>

          {/* Options */}
          <div className="space-y-3">
            <span className="text-xs font-bold uppercase text-slate-400">Select the Missing Operation:</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { id: 'calc', label: 'Calculate sum = num1 + num2', desc: 'Computes arithmetic addition and assigns value to sum' },
                { id: 'temp', label: 'temp = num1', desc: 'Swaps variable values' },
                { id: 'stop', label: 'Stop', desc: 'Concludes execution prematurely' },
                { id: 'read', label: 'Read sum', desc: 'Asks user to enter the sum' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setP2Selection(opt.id)}
                  className={`text-left p-4 rounded-2xl border transition-all ${
                    p2Selection === opt.id
                      ? 'border-sky-600 bg-sky-50 shadow-sm'
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                  }`}
                >
                  <div className="font-bold text-xs text-navy-900 font-mono">{opt.label}</div>
                  <div className="text-[11px] text-slate-500 mt-1">{opt.desc}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            <button
              onClick={handleCheckP2}
              disabled={!p2Selection}
              className="px-6 py-2.5 rounded-xl bg-[#0284C7] hover:bg-sky-800 disabled:opacity-50 text-white font-bold text-xs shadow-md transition-all flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Verify Missing Step</span>
            </button>

            {p2Feedback === 'correct' && (
              <div className="p-3 rounded-xl bg-emerald-100 text-emerald-900 font-bold text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Exact match! +40 XP. Proceed to the Swap Machine.</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* PUZZLE 3: THE SWAP MACHINE (INTERACTIVE VISUAL BEAKERS) */}
      {currentPuzzle === 3 && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          <div className="space-y-1">
            <div className="text-xs font-bold uppercase tracking-wider text-sky-700">Puzzle 3: The Swap Machine</div>
            <h3 className="text-lg sm:text-xl font-extrabold text-navy-950">
              Operate the Variable Containers to Swap Values (num1 = 10, num2 = 20)
            </h3>
            <p className="text-xs text-slate-500">
              Click the transfer operations in the exact logical order so that num1 ends with 20 and num2 ends with 10 without data loss!
            </p>
          </div>

          {/* Visual Containers Display */}
          <div className="grid grid-cols-3 gap-4 max-w-xl mx-auto py-4">
            {/* Container num1 */}
            <div className="flex flex-col items-center">
              <span className="text-xs font-bold text-teal-800 mb-1">Variable: num1</span>
              <div className="w-28 h-36 rounded-2xl border-4 border-teal-500 bg-teal-50/70 flex flex-col items-center justify-center relative shadow-md">
                <span className="text-3xl font-black text-teal-800 animate-in zoom-in duration-300">
                  {containerNum1}
                </span>
                <span className="text-[10px] font-bold text-teal-600 uppercase mt-1">Value</span>
              </div>
            </div>

            {/* Container temp */}
            <div className="flex flex-col items-center">
              <span className="text-xs font-bold text-amber-800 mb-1">Variable: temp</span>
              <div className="w-28 h-36 rounded-2xl border-4 border-dashed border-amber-400 bg-amber-50/50 flex flex-col items-center justify-center relative shadow-sm">
                {containerTemp !== null ? (
                  <span className="text-3xl font-black text-amber-800 animate-in zoom-in duration-300">
                    {containerTemp}
                  </span>
                ) : (
                  <span className="text-xs font-bold text-slate-400 italic">[ Empty ]</span>
                )}
                <span className="text-[10px] font-bold text-amber-600 uppercase mt-1">Backup</span>
              </div>
            </div>

            {/* Container num2 */}
            <div className="flex flex-col items-center">
              <span className="text-xs font-bold text-rose-800 mb-1">Variable: num2</span>
              <div className="w-28 h-36 rounded-2xl border-4 border-rose-500 bg-rose-50/70 flex flex-col items-center justify-center relative shadow-md">
                <span className="text-3xl font-black text-rose-800 animate-in zoom-in duration-300">
                  {containerNum2}
                </span>
                <span className="text-[10px] font-bold text-rose-600 uppercase mt-1">Value</span>
              </div>
            </div>
          </div>

          {/* Interactive Transfer Buttons */}
          <div className="space-y-3">
            <span className="text-xs font-bold uppercase text-slate-400">Available Machine Operations:</span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                onClick={() => executeSwapAction('temp=num1')}
                disabled={swapSuccess}
                className="p-3.5 rounded-2xl bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-navy-950 font-extrabold text-xs shadow-md transition-all flex items-center justify-center gap-1.5 active:scale-95"
              >
                <span>temp = num1</span>
              </button>

              <button
                onClick={() => executeSwapAction('num1=num2')}
                disabled={swapSuccess}
                className="p-3.5 rounded-2xl bg-teal-600 hover:bg-teal-700 disabled:opacity-50 text-white font-extrabold text-xs shadow-md transition-all flex items-center justify-center gap-1.5 active:scale-95"
              >
                <span>num1 = num2</span>
              </button>

              <button
                onClick={() => executeSwapAction('num2=temp')}
                disabled={swapSuccess}
                className="p-3.5 rounded-2xl bg-rose-600 hover:bg-rose-700 disabled:opacity-50 text-white font-extrabold text-xs shadow-md transition-all flex items-center justify-center gap-1.5 active:scale-95"
              >
                <span>num2 = temp</span>
              </button>
            </div>
          </div>

          {/* Warnings & History */}
          {swapError && (
            <div className="p-4 rounded-2xl bg-rose-100 border border-rose-300 text-rose-900 text-xs font-bold flex items-start gap-2.5 animate-in fade-in">
              <AlertTriangle className="w-5 h-5 text-rose-600 flex-shrink-0 mt-0.5" />
              <span>{swapError}</span>
            </div>
          )}

          {swapSuccess && (
            <div className="p-4 rounded-2xl bg-emerald-100 border border-emerald-300 text-emerald-900 text-xs font-bold flex items-center justify-between animate-in fade-in">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <span>Success! num1 is now 20 and num2 is now 10 without data loss! (+60 XP)</span>
              </div>
              <button
                onClick={() => setCurrentPuzzle(4)}
                className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold flex items-center gap-1.5"
              >
                <span>Next Puzzle</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
            <span>Steps executed: {swapHistory.length}</span>
            <button
              onClick={resetSwapMachine}
              className="flex items-center gap-1 text-slate-600 hover:text-slate-900 font-bold"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Swap Machine</span>
            </button>
          </div>
        </div>
      )}

      {/* PUZZLE 4: ALGORITHM ERROR REPAIR */}
      {currentPuzzle === 4 && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          <div className="space-y-1">
            <div className="text-xs font-bold uppercase tracking-wider text-sky-700">Puzzle 4: Algorithm Error Repair</div>
            <h3 className="text-lg sm:text-xl font-extrabold text-navy-950">
              Repair the Buggy Variable Swapping Sequence
            </h3>
            <p className="text-xs text-slate-500">
              The 3 swapping lines below are currently in the wrong order, causing num1 to be overwritten before its value is saved. Reorder them into the correct sequence!
            </p>
          </div>

          <div className="space-y-2.5 max-w-xl">
            {repairSteps.map((step, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl border border-slate-200 bg-white hover:border-sky-300 shadow-xs flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-slate-100 text-slate-700 font-bold text-xs flex items-center justify-center">
                    {idx + 3}
                  </span>
                  <span className="font-mono font-bold text-sm text-navy-900">{step}</span>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => moveRepairStep(idx, 'up')}
                    disabled={idx === 0}
                    className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-sky-100 disabled:opacity-30 text-xs font-bold"
                  >
                    ▲
                  </button>
                  <button
                    onClick={() => moveRepairStep(idx, 'down')}
                    disabled={idx === repairSteps.length - 1}
                    className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-sky-100 disabled:opacity-30 text-xs font-bold"
                  >
                    ▼
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            <button
              onClick={handleCheckP4}
              className="px-6 py-3 rounded-xl bg-[#0284C7] hover:bg-sky-800 text-white font-extrabold text-xs shadow-md transition-all flex items-center gap-2"
            >
              <Award className="w-4 h-4" />
              <span>Validate Fix & Complete Stage 2</span>
            </button>

            {p4Feedback === 'correct' && (
              <div className="p-3 rounded-xl bg-emerald-100 text-emerald-900 font-bold text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Excellent repair! Awarding Algorithm Architect Badge!</span>
              </div>
            )}
            {p4Feedback === 'wrong' && (
              <div className="p-3 rounded-xl bg-rose-100 text-rose-900 font-bold text-xs flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-600" />
                <span>Incorrect order. Remember: first save in temp, then overwrite num1, then copy temp to num2!</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
