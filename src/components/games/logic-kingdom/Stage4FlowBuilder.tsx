import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { 
  CheckCircle2, ArrowRight, RotateCcw, Lightbulb, 
  Award, AlertTriangle, BookOpen, Sparkles, Play, Cpu
} from 'lucide-react';
import { 
  TerminalNode, InputOutputNode, ProcessNode, 
  DecisionNode, FlowArrow 
} from './FlowchartShapes';

interface StageProps {
  onComplete: (stars: number, xp: number) => void;
  onEarnXp?: (amount: number) => void;
}

export const Stage4FlowBuilder: React.FC<StageProps> = ({ onComplete, onEarnXp }) => {
  const [currentPuzzle, setCurrentPuzzle] = useState<number>(1);
  const [showLearningCards, setShowLearningCards] = useState<boolean>(true);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [stars, setStars] = useState<number>(3);
  const [earnedXp, setEarnedXp] = useState<number>(0);

  // Puzzle 1 State: Build the Flow
  interface FlowBlock {
    id: string;
    label: string;
    subLabel: string;
    shape: 'terminal' | 'io' | 'process';
    correctStep: number;
  }
  const flowBlocksPool: FlowBlock[] = [
    { id: 'b3', label: 'A = 3.14 * R * R', subLabel: 'Process: Multiply', shape: 'process', correctStep: 3 },
    { id: 'b1', label: 'Start', subLabel: 'Terminal: Begin', shape: 'terminal', correctStep: 1 },
    { id: 'b5', label: 'End', subLabel: 'Terminal: Finish', shape: 'terminal', correctStep: 5 },
    { id: 'b2', label: 'Input radius R', subLabel: 'Input: Accept R', shape: 'io', correctStep: 2 },
    { id: 'b4', label: 'Display Area A', subLabel: 'Output: Print A', shape: 'io', correctStep: 4 },
  ];
  const [assembledFlow, setAssembledFlow] = useState<FlowBlock[]>([]);
  const [p1Feedback, setP1Feedback] = useState<'idle' | 'correct' | 'wrong'>('idle');

  // Puzzle 2 State: Formula Builder
  const formulaTokens = ['A', '=', '3.14', '*', 'R', '*', 'R'];
  const [availableFormulaTokens, setAvailableFormulaTokens] = useState<string[]>([
    '*', 'R', '3.14', 'A', 'R', '=', '*'
  ]);
  const [selectedFormulaTokens, setSelectedFormulaTokens] = useState<string[]>([]);
  const [p2Feedback, setP2Feedback] = useState<'idle' | 'correct' | 'wrong'>('idle');

  // Puzzle 3 State: Flowchart Completion
  const [slot2Answer, setSlot2Answer] = useState<string | null>(null);
  const [slot4Answer, setSlot4Answer] = useState<string | null>(null);
  const [p3Feedback, setP3Feedback] = useState<'idle' | 'correct' | 'wrong'>('idle');

  // Puzzle 4 State: Trace the Flow (Interactive Calculation)
  const [traceStep, setTraceStep] = useState<number>(1);
  const [userCalculatedArea, setUserCalculatedArea] = useState<string>('');
  const [p4Feedback, setP4Feedback] = useState<'idle' | 'correct' | 'wrong'>('idle');

  const addXp = (amount: number) => {
    setEarnedXp(prev => prev + amount);
    if (onEarnXp) onEarnXp(amount);
  };

  // Puzzle 1 Handlers
  const handleAddFlowBlock = (block: FlowBlock) => {
    if (assembledFlow.some(b => b.id === block.id)) return;
    setAssembledFlow([...assembledFlow, block]);
    setP1Feedback('idle');
  };

  const handleRemoveFlowBlock = (index: number) => {
    const nextList = [...assembledFlow];
    nextList.splice(index, 1);
    setAssembledFlow(nextList);
    setP1Feedback('idle');
  };

  const handleCheckP1 = () => {
    if (assembledFlow.length !== 5) {
      setP1Feedback('wrong');
      return;
    }
    const isCorrect = assembledFlow.every((b, idx) => b.correctStep === idx + 1);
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
  const handleAddFormulaToken = (token: string, idx: number) => {
    setSelectedFormulaTokens([...selectedFormulaTokens, token]);
    const nextAvail = [...availableFormulaTokens];
    nextAvail.splice(idx, 1);
    setAvailableFormulaTokens(nextAvail);
    setP2Feedback('idle');
  };

  const handleRemoveFormulaToken = (idx: number) => {
    const token = selectedFormulaTokens[idx];
    const nextSel = [...selectedFormulaTokens];
    nextSel.splice(idx, 1);
    setSelectedFormulaTokens(nextSel);
    setAvailableFormulaTokens([...availableFormulaTokens, token]);
    setP2Feedback('idle');
  };

  const handleCheckP2 = () => {
    const str = selectedFormulaTokens.join('');
    if (str === 'A=3.14*R*R' || str === 'A=R*R*3.14' || str === 'A=3.14*(R*R)') {
      setP2Feedback('correct');
      addXp(40);
      confetti({ particleCount: 30, spread: 60, origin: { y: 0.7 } });
    } else {
      setP2Feedback('wrong');
    }
  };

  // Puzzle 3 Handlers
  const handleCheckP3 = () => {
    if (slot2Answer === 'inputR' && slot4Answer === 'displayA') {
      setP3Feedback('correct');
      addXp(50);
      confetti({ particleCount: 40, spread: 70, origin: { y: 0.6 } });
    } else {
      setP3Feedback('wrong');
      setStars(Math.max(1, stars - 1));
    }
  };

  // Puzzle 4 Handlers: Step Through Simulation
  const handleAdvanceTrace = () => {
    if (traceStep < 3) {
      setTraceStep(traceStep + 1);
    }
  };

  const handleVerifyCalculation = () => {
    const val = parseFloat(userCalculatedArea.trim());
    if (Math.abs(val - 78.5) < 0.01) {
      setP4Feedback('correct');
      setTraceStep(5);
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
      <div className="rounded-3xl bg-gradient-to-r from-[#B45309] via-[#D97706] to-[#F59E0B] p-6 text-white shadow-lg relative overflow-hidden">
        <div className="absolute right-0 top-0 w-64 h-64 bg-amber-200/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 text-amber-100 text-xs font-bold uppercase tracking-wider mb-2">
              <span>⚡</span>
              Stage 4 of 6: Construction
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Flow Builder
            </h2>
            <p className="text-amber-100/90 text-xs sm:text-sm mt-1 max-w-xl">
              Construct the textbook Area of a Circle flowchart, assemble mathematical formulas, and trace real numerical outputs.
            </p>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 bg-black/20 backdrop-blur-md p-2.5 rounded-2xl border border-white/10">
            <button
              onClick={() => setShowLearningCards(!showLearningCards)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/30 hover:bg-amber-500/50 text-xs font-bold transition-all"
            >
              <BookOpen className="w-4 h-4 text-amber-200" />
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

      {/* Learning Cards (Area of Circle from PDF) */}
      {showLearningCards && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl p-5 border border-amber-100 shadow-sm space-y-2">
            <span className="text-2xl">📐</span>
            <h3 className="font-bold text-navy-900 text-sm">1. Mathematical Formula</h3>
            <p className="text-xs text-slate-600 leading-relaxed font-mono">
              Area = π × R² ≈ 3.14 × R × R
            </p>
            <p className="text-[11px] text-slate-500">
              Where R is the user-supplied radius, and 3.14 is the constant approximation for pi (π).
            </p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-amber-100 shadow-sm space-y-2">
            <span className="text-2xl">⚡</span>
            <h3 className="font-bold text-navy-900 text-sm">2. Five Sequential Steps</h3>
            <ol className="text-xs text-slate-600 space-y-0.5 list-decimal list-inside">
              <li><strong>Start</strong> (Oval Terminal)</li>
              <li><strong>Input radius R</strong> (Parallelogram)</li>
              <li><strong>A = 3.14 * R * R</strong> (Rectangle Process)</li>
              <li><strong>Display A</strong> (Parallelogram)</li>
              <li><strong>End</strong> (Oval Terminal)</li>
            </ol>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-amber-100 shadow-sm space-y-2">
            <span className="text-2xl">🎯</span>
            <h3 className="font-bold text-navy-900 text-sm">3. Sample Trace (R = 5)</h3>
            <p className="text-xs text-slate-600 leading-relaxed font-mono">
              A = 3.14 × 5 × 5<br/>
              A = 3.14 × 25<br/>
              A = 78.5
            </p>
            <p className="text-[11px] text-slate-500">
              The output displayed in the terminal will be <strong>78.5</strong>.
            </p>
          </div>
        </div>
      )}

      {/* Hint Alert */}
      {showHint && (
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start gap-3">
          <Lightbulb className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div>
            <span className="font-bold">Stage 4 Clue: </span>
            {currentPuzzle === 1 && 'Order: Start -> Input radius R -> A = 3.14 * R * R -> Display Area A -> End.'}
            {currentPuzzle === 2 && 'Tokens must form: A = 3.14 * R * R.'}
            {currentPuzzle === 3 && 'Slot 2 needs Input radius R (Parallelogram) and Slot 4 needs Display Area A (Parallelogram).'}
            {currentPuzzle === 4 && 'When R = 5, calculate: 3.14 * 5 * 5 = 78.5.'}
          </div>
        </div>
      )}

      {/* Puzzle Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-3 overflow-x-auto">
        {[
          { id: 1, title: 'Puzzle 1: Build the Flow', icon: '🏗️' },
          { id: 2, title: 'Puzzle 2: Formula Builder', icon: '🧮' },
          { id: 3, title: 'Puzzle 3: Complete Flowchart', icon: '🧩' },
          { id: 4, title: 'Puzzle 4: Trace Execution', icon: '🔍' },
        ].map((p) => (
          <button
            key={p.id}
            onClick={() => setCurrentPuzzle(p.id)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap ${
              currentPuzzle === p.id
                ? 'bg-[#D97706] text-white shadow-md'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            <span>{p.icon}</span>
            <span>{p.title}</span>
          </button>
        ))}
      </div>

      {/* PUZZLE 1: BUILD THE FLOW */}
      {currentPuzzle === 1 && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          <div className="space-y-1">
            <div className="text-xs font-bold uppercase tracking-wider text-amber-700">Puzzle 1: Diagram Assembler</div>
            <h3 className="text-lg sm:text-xl font-extrabold text-navy-950">
              Assemble the Area of a Circle Flowchart in Sequential Order
            </h3>
            <p className="text-xs text-slate-500">
              Click the flowchart symbol blocks from the pool below to place them in order from Start to End onto the diagram canvas.
            </p>
          </div>

          {/* Diagram Canvas */}
          <div className="min-h-[300px] p-6 rounded-2xl bg-[#FDFBF7] border-2 border-dashed border-amber-200 flex flex-col items-center justify-center gap-2 max-w-md mx-auto">
            {assembledFlow.length === 0 ? (
              <span className="text-xs text-slate-400 italic">Click blocks from the pool below to add to this flowchart...</span>
            ) : (
              assembledFlow.map((block, idx) => (
                <React.Fragment key={block.id}>
                  <div
                    onClick={() => handleRemoveFlowBlock(idx)}
                    className="cursor-pointer group relative"
                    title="Click to remove block"
                  >
                    {block.shape === 'terminal' && <TerminalNode label={block.label} subLabel={block.subLabel} />}
                    {block.shape === 'io' && <InputOutputNode label={block.label} subLabel={block.subLabel} />}
                    {block.shape === 'process' && <ProcessNode label={block.label} subLabel={block.subLabel} />}

                    <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-slate-200 text-slate-600 font-bold text-[10px] flex items-center justify-center group-hover:bg-rose-500 group-hover:text-white transition-colors">
                      ✕
                    </span>
                  </div>
                  {idx < assembledFlow.length - 1 && <FlowArrow direction="down" length={22} />}
                </React.Fragment>
              ))
            )}
          </div>

          {/* Block Pool */}
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase text-slate-400">Available Symbol Blocks:</span>
            <div className="flex flex-wrap gap-3">
              {flowBlocksPool.map((b) => {
                const isUsed = assembledFlow.some(x => x.id === b.id);
                return (
                  <button
                    key={b.id}
                    onClick={() => handleAddFlowBlock(b)}
                    disabled={isUsed}
                    className={`p-3 rounded-2xl border text-xs font-bold transition-all flex flex-col items-center gap-1 ${
                      isUsed
                        ? 'opacity-40 border-slate-200 bg-slate-50 cursor-default'
                        : 'border-slate-200 bg-white hover:border-amber-400 hover:bg-amber-50/50 shadow-xs active:scale-95'
                    }`}
                  >
                    <span>{b.label}</span>
                    <span className="text-[10px] text-slate-400">{b.subLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            <button
              onClick={handleCheckP1}
              disabled={assembledFlow.length === 0}
              className="px-6 py-2.5 rounded-xl bg-[#D97706] hover:bg-amber-700 disabled:opacity-50 text-white font-bold text-xs shadow-md transition-all flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Validate Flowchart Structure</span>
            </button>

            {p1Feedback === 'correct' && (
              <div className="p-3 rounded-xl bg-emerald-100 text-emerald-900 font-bold text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Perfect diagram construction! +50 XP. Proceed to Puzzle 2.</span>
              </div>
            )}
            {p1Feedback === 'wrong' && (
              <div className="p-3 rounded-xl bg-rose-100 text-rose-900 font-bold text-xs flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-600" />
                <span>Check the step order. Start &gt; Input &gt; Process &gt; Output &gt; End!</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* PUZZLE 2: FORMULA BUILDER */}
      {currentPuzzle === 2 && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          <div className="space-y-1">
            <div className="text-xs font-bold uppercase tracking-wider text-amber-700">Puzzle 2: Formula Builder</div>
            <h3 className="text-lg sm:text-xl font-extrabold text-navy-950">
              Construct the Area of a Circle Formula Pieces
            </h3>
            <p className="text-xs text-slate-500">
              Click tokens to build the exact computation expression used inside the Process Rectangle symbol: <code>A = 3.14 * R * R</code>
            </p>
          </div>

          {/* Constructed Token Expression */}
          <div className="min-h-[80px] p-4 rounded-2xl border-2 border-dashed border-amber-300 bg-amber-50/40 flex items-center gap-2 font-mono text-base font-bold">
            {selectedFormulaTokens.length === 0 ? (
              <span className="text-xs text-slate-400 italic">Click tokens below to build the formula expression...</span>
            ) : (
              selectedFormulaTokens.map((t, idx) => (
                <button
                  key={idx}
                  onClick={() => handleRemoveFormulaToken(idx)}
                  className="px-3.5 py-2 rounded-xl bg-[#D97706] text-white shadow-xs hover:bg-amber-700 transition-all flex items-center gap-1"
                >
                  <span>{t}</span>
                  <span className="text-[10px] text-amber-200">✕</span>
                </button>
              ))
            )}
          </div>

          {/* Available Tokens */}
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase text-slate-400">Available Formula Tokens:</span>
            <div className="flex flex-wrap gap-2">
              {availableFormulaTokens.map((t, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAddFormulaToken(t, idx)}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-amber-100 text-slate-800 border border-slate-200 font-mono text-sm font-black transition-all shadow-xs active:scale-95"
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            <button
              onClick={handleCheckP2}
              disabled={selectedFormulaTokens.length === 0}
              className="px-6 py-2.5 rounded-xl bg-[#D97706] hover:bg-amber-700 disabled:opacity-50 text-white font-bold text-xs shadow-md transition-all flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Verify Mathematical Formula</span>
            </button>

            {p2Feedback === 'correct' && (
              <div className="p-3 rounded-xl bg-emerald-100 text-emerald-900 font-bold text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Exact formula match! +40 XP. Proceed to Puzzle 3.</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* PUZZLE 3: FLOWCHART COMPLETION */}
      {currentPuzzle === 3 && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          <div className="space-y-1">
            <div className="text-xs font-bold uppercase tracking-wider text-amber-700">Puzzle 3: Incomplete Diagram Completion</div>
            <h3 className="text-lg sm:text-xl font-extrabold text-navy-950">
              Fill the Two Missing Flowchart Steps
            </h3>
            <p className="text-xs text-slate-500">
              Select the correct symbol and instruction for Slot 2 and Slot 4 in the diagram below.
            </p>
          </div>

          {/* Diagram with 2 missing slots */}
          <div className="p-6 rounded-2xl bg-[#FDFBF7] border border-slate-200 flex flex-col items-center gap-2 max-w-md mx-auto">
            <TerminalNode label="Start" />
            <FlowArrow direction="down" length={20} />

            {/* Slot 2 */}
            <div className="w-full text-center">
              {slot2Answer === 'inputR' ? (
                <InputOutputNode label="Input radius R" isCorrect />
              ) : (
                <div className="p-3 rounded-2xl border-2 border-dashed border-amber-400 bg-amber-50/70 text-xs font-bold text-amber-800">
                  [ Slot 2: Missing Step ]
                </div>
              )}
            </div>
            <FlowArrow direction="down" length={20} />

            <ProcessNode label="A = 3.14 * R * R" />
            <FlowArrow direction="down" length={20} />

            {/* Slot 4 */}
            <div className="w-full text-center">
              {slot4Answer === 'displayA' ? (
                <InputOutputNode label="Display Area A" isCorrect />
              ) : (
                <div className="p-3 rounded-2xl border-2 border-dashed border-amber-400 bg-amber-50/70 text-xs font-bold text-amber-800">
                  [ Slot 4: Missing Step ]
                </div>
              )}
            </div>
            <FlowArrow direction="down" length={20} />

            <TerminalNode label="End" />
          </div>

          {/* Dropdown Options for Slots */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase text-slate-500">Choose for Slot 2:</span>
              <div className="space-y-1.5">
                {[
                  { id: 'inputR', label: 'Input radius R (Parallelogram)' },
                  { id: 'calcR', label: 'R = R * 2 (Rectangle)' },
                  { id: 'stopEarly', label: 'Stop (Oval)' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setSlot2Answer(opt.id)}
                    className={`w-full text-left p-3 rounded-xl border text-xs font-bold transition-all ${
                      slot2Answer === opt.id
                        ? 'border-amber-500 bg-amber-50 text-amber-900 shadow-xs'
                        : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold uppercase text-slate-500">Choose for Slot 4:</span>
              <div className="space-y-1.5">
                {[
                  { id: 'displayA', label: 'Display Area A (Parallelogram)' },
                  { id: 'loopR', label: 'Go to Step 2 (Arrow)' },
                  { id: 'checkA', label: 'Is A > 0 ? (Diamond)' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setSlot4Answer(opt.id)}
                    className={`w-full text-left p-3 rounded-xl border text-xs font-bold transition-all ${
                      slot4Answer === opt.id
                        ? 'border-amber-500 bg-amber-50 text-amber-900 shadow-xs'
                        : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            <button
              onClick={handleCheckP3}
              disabled={!slot2Answer || !slot4Answer}
              className="px-6 py-2.5 rounded-xl bg-[#D97706] hover:bg-amber-700 disabled:opacity-50 text-white font-bold text-xs shadow-md transition-all flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Verify Completed Slots</span>
            </button>

            {p3Feedback === 'correct' && (
              <div className="p-3 rounded-xl bg-emerald-100 text-emerald-900 font-bold text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Both slots filled accurately! +50 XP. Proceed to Trace Execution.</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* PUZZLE 4: TRACE THE FLOW */}
      {currentPuzzle === 4 && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          <div className="space-y-1">
            <div className="text-xs font-bold uppercase tracking-wider text-amber-700">Puzzle 4: Execution Tracer</div>
            <h3 className="text-lg sm:text-xl font-extrabold text-navy-950">
              Trace Execution with Given Input: Radius R = 5
            </h3>
            <p className="text-xs text-slate-500">
              Follow the execution state as the flow pulses through each node. Calculate the exact numeric output produced!
            </p>
          </div>

          {/* Interactive Tracer Display */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            {/* Visual Node Flow */}
            <div className="p-6 rounded-2xl bg-[#FDFBF7] border border-slate-200 flex flex-col items-center gap-1.5">
              <TerminalNode label="Start" isSelected={traceStep === 1} isCorrect={traceStep > 1} />
              <FlowArrow direction="down" length={18} />

              <InputOutputNode label="Input radius R = 5" isSelected={traceStep === 2} isCorrect={traceStep > 2} />
              <FlowArrow direction="down" length={18} />

              <ProcessNode label="A = 3.14 * 5 * 5" isSelected={traceStep === 3} isCorrect={traceStep > 3} />
              <FlowArrow direction="down" length={18} />

              <InputOutputNode 
                label={traceStep >= 4 ? `Display A = ${userCalculatedArea || '78.5'}` : 'Display Area A'} 
                isSelected={traceStep === 4} 
                isCorrect={traceStep === 5} 
              />
              <FlowArrow direction="down" length={18} />

              <TerminalNode label="End" isSelected={traceStep === 5} isCorrect={traceStep === 5} />
            </div>

            {/* Step Walkthrough & Computation Box */}
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 space-y-2">
                <span className="text-[11px] font-bold uppercase text-amber-800">Current Execution Phase:</span>
                {traceStep === 1 && (
                  <p className="text-xs text-navy-900 leading-relaxed">
                    Execution begins at the <strong>Start</strong> terminal symbol. Registers are cleared.
                  </p>
                )}
                {traceStep === 2 && (
                  <p className="text-xs text-navy-900 leading-relaxed">
                    The user enters <code>R = 5</code> through standard input. Variable R now holds 5.
                  </p>
                )}
                {traceStep === 3 && (
                  <p className="text-xs text-navy-900 leading-relaxed">
                    The processor evaluates: <code>A = 3.14 × 5 × 5 = 3.14 × 25</code>. What is the value of A?
                  </p>
                )}
                {traceStep >= 4 && (
                  <p className="text-xs text-navy-900 leading-relaxed">
                    Area computed: <strong>78.5</strong>. Flow advances to standard output and ends cleanly.
                  </p>
                )}
              </div>

              {traceStep < 3 && (
                <button
                  onClick={handleAdvanceTrace}
                  className="w-full py-3 rounded-xl bg-[#D97706] hover:bg-amber-700 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <Play className="w-4 h-4" />
                  <span>Execute Next Step</span>
                </button>
              )}

              {traceStep === 3 && (
                <div className="space-y-3">
                  <span className="text-xs font-bold text-navy-900">Enter the calculated value of A:</span>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="e.g. 78.5"
                      value={userCalculatedArea}
                      onChange={(e) => setUserCalculatedArea(e.target.value)}
                      className="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                    <button
                      onClick={handleVerifyCalculation}
                      className="px-5 py-2.5 rounded-xl bg-[#047857] hover:bg-emerald-800 text-white font-bold text-xs shadow-md transition-all"
                    >
                      Verify Area
                    </button>
                  </div>
                </div>
              )}

              {p4Feedback === 'correct' && (
                <div className="p-3 rounded-xl bg-emerald-100 text-emerald-900 font-bold text-xs flex items-center gap-2 animate-in fade-in">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Correct! 3.14 * 25 = 78.5. Stage 4 Complete. Awarding Flow Builder Badge!</span>
                </div>
              )}
              {p4Feedback === 'wrong' && (
                <div className="p-3 rounded-xl bg-rose-100 text-rose-900 font-bold text-xs flex items-center gap-2 animate-in fade-in">
                  <AlertTriangle className="w-4 h-4 text-rose-600" />
                  <span>3.14 × 25 = 78.5. Check your calculation!</span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
