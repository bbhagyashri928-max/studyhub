import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { 
  CheckCircle2, ArrowRight, RotateCcw, Lightbulb, 
  Award, AlertTriangle, BookOpen, Sparkles, Eye, EyeOff
} from 'lucide-react';
import { 
  TerminalNode, InputOutputNode, ProcessNode, 
  DecisionNode, ConnectorNode, FlowArrow 
} from './FlowchartShapes';

interface StageProps {
  onComplete: (stars: number, xp: number) => void;
  onEarnXp?: (amount: number) => void;
}

export const Stage3SymbolMaster: React.FC<StageProps> = ({ onComplete, onEarnXp }) => {
  const [currentPuzzle, setCurrentPuzzle] = useState<number>(1);
  const [showLearningCards, setShowLearningCards] = useState<boolean>(true);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [stars, setStars] = useState<number>(3);
  const [earnedXp, setEarnedXp] = useState<number>(0);

  // Puzzle 1 State: Symbol Matching
  interface SymbolMatchItem {
    id: string;
    shapeName: string;
    purpose: string;
    example: string;
  }
  const symbolsData: SymbolMatchItem[] = [
    { id: 'terminal', shapeName: 'Oval (Terminal)', purpose: 'Marks the Start, Stop, Begin or End of a flowchart.', example: 'Start / End' },
    { id: 'io', shapeName: 'Parallelogram (Input/Output)', purpose: 'Used for reading input data or displaying output results.', example: 'Read num / Print sum' },
    { id: 'process', shapeName: 'Rectangle (Process)', purpose: 'Used for calculations, data manipulation, and assignments.', example: 'sum = a + b' },
    { id: 'decision', shapeName: 'Diamond (Decision)', purpose: 'Evaluates conditions to branch into alternative paths (Yes/No).', example: 'num % 2 == 0 ?' },
    { id: 'connector', shapeName: 'Circle (Connector)', purpose: 'Connects different flow lines across sections without long messy lines.', example: 'Node A' },
    { id: 'arrow', shapeName: 'Arrow (Flow Line)', purpose: 'Connects symbols and indicates the exact direction of logic flow.', example: '↓ Downward flow' }
  ];

  const [selectedShapeId, setSelectedShapeId] = useState<string | null>(null);
  const [selectedPurposeId, setSelectedPurposeId] = useState<string | null>(null);
  const [matchedP1, setMatchedP1] = useState<string[]>([]);

  // Puzzle 2 State: Shape Detective
  const detectiveQuestions = [
    {
      action: 'Read radius R entered by the user.',
      correct: 'io',
      options: [
        { id: 'io', label: 'Parallelogram (Input/Output)' },
        { id: 'process', label: 'Rectangle (Process)' },
        { id: 'terminal', label: 'Oval (Terminal)' },
      ],
      explanation: 'Parallelogram is universally used to accept inputs or display outputs.'
    },
    {
      action: 'Calculate Area = 3.14 * R * R and assign to variable A.',
      correct: 'process',
      options: [
        { id: 'decision', label: 'Diamond (Decision)' },
        { id: 'process', label: 'Rectangle (Process)' },
        { id: 'io', label: 'Parallelogram (Input/Output)' },
      ],
      explanation: 'Calculations and variable updates belong exclusively in the Rectangle Process symbol.'
    },
    {
      action: 'Check whether the number is greater than 100 (Yes / No).',
      correct: 'decision',
      options: [
        { id: 'terminal', label: 'Oval (Terminal)' },
        { id: 'connector', label: 'Circle (Connector)' },
        { id: 'decision', label: 'Diamond (Decision)' },
      ],
      explanation: 'A condition that branches into Yes/No or True/False is drawn inside a Diamond.'
    },
    {
      action: 'Mark the final finishing point where the flowchart stops.',
      correct: 'terminal',
      options: [
        { id: 'terminal', label: 'Oval (Terminal)' },
        { id: 'process', label: 'Rectangle (Process)' },
        { id: 'io', label: 'Parallelogram (Input/Output)' },
      ],
      explanation: 'The Oval Terminal symbol starts and terminates the flowchart execution.'
    },
    {
      action: 'Join two flow lines coming from separate pages together.',
      correct: 'connector',
      options: [
        { id: 'connector', label: 'Circle (Connector)' },
        { id: 'decision', label: 'Diamond (Decision)' },
        { id: 'terminal', label: 'Oval (Terminal)' },
      ],
      explanation: 'A small Circle Connector joins branches cleanly without drawing tangled lines.'
    }
  ];
  const [detectiveIdx, setDetectiveIdx] = useState<number>(0);
  const [detectiveFeedback, setDetectiveFeedback] = useState<'idle' | 'correct' | 'wrong'>('idle');

  // Puzzle 3 State: Repair the Symbols
  interface BrokenNode {
    id: number;
    text: string;
    currentShape: 'rectangle' | 'oval' | 'diamond' | 'parallelogram';
    correctShape: 'rectangle' | 'oval' | 'diamond' | 'parallelogram';
    isFixed: boolean;
  }
  const [brokenNodes, setBrokenNodes] = useState<BrokenNode[]>([
    { id: 1, text: 'Start', currentShape: 'rectangle', correctShape: 'oval', isFixed: false },
    { id: 2, text: 'Read num1, num2', currentShape: 'oval', correctShape: 'parallelogram', isFixed: false },
    { id: 3, text: 'sum = num1 + num2', currentShape: 'diamond', correctShape: 'rectangle', isFixed: false },
    { id: 4, text: 'Display sum', currentShape: 'parallelogram', correctShape: 'parallelogram', isFixed: true },
    { id: 5, text: 'Stop', currentShape: 'oval', correctShape: 'oval', isFixed: true },
  ]);
  const [activeFixNodeId, setActiveFixNodeId] = useState<number | null>(null);

  // Puzzle 4 State: Symbol Memory Challenge
  const memorySequence: string[] = ['terminal', 'io', 'process', 'io', 'terminal'];
  const memoryLabels = ['Start (Oval)', 'Read A (Parallelogram)', 'Sum = A + B (Rectangle)', 'Print Sum (Parallelogram)', 'Stop (Oval)'];
  const [memoryRevealed, setMemoryRevealed] = useState<boolean>(true);
  const [countdown, setCountdown] = useState<number>(4);
  const [userMemoryChoice, setUserMemoryChoice] = useState<string[]>([]);
  const [memoryFeedback, setMemoryFeedback] = useState<'idle' | 'correct' | 'wrong'>('idle');

  const addXp = (amount: number) => {
    setEarnedXp(prev => prev + amount);
    if (onEarnXp) onEarnXp(amount);
  };

  // Puzzle 1 Match Logic
  const handleShapeSelect = (id: string) => {
    if (matchedP1.includes(id)) return;
    setSelectedShapeId(id);
    if (selectedPurposeId) checkP1Match(id, selectedPurposeId);
  };

  const handlePurposeSelect = (id: string) => {
    if (matchedP1.includes(id)) return;
    setSelectedPurposeId(id);
    if (selectedShapeId) checkP1Match(selectedShapeId, id);
  };

  const checkP1Match = (shapeId: string, purposeId: string) => {
    if (shapeId === purposeId) {
      const nextMatched = [...matchedP1, shapeId];
      setMatchedP1(nextMatched);
      addXp(25);
      setSelectedShapeId(null);
      setSelectedPurposeId(null);
      if (nextMatched.length === 6) {
        confetti({ particleCount: 40, spread: 70, origin: { y: 0.6 } });
      }
    } else {
      setSelectedShapeId(null);
      setSelectedPurposeId(null);
    }
  };

  // Puzzle 2 Detective Logic
  const handleDetectiveAnswer = (optionId: string) => {
    const curr = detectiveQuestions[detectiveIdx];
    if (optionId === curr.correct) {
      setDetectiveFeedback('correct');
      addXp(25);
      setTimeout(() => {
        if (detectiveIdx + 1 < detectiveQuestions.length) {
          setDetectiveIdx(detectiveIdx + 1);
          setDetectiveFeedback('idle');
        } else {
          setDetectiveFeedback('correct');
        }
      }, 1200);
    } else {
      setDetectiveFeedback('wrong');
      setStars(Math.max(1, stars - 1));
    }
  };

  // Puzzle 3 Repair Logic
  const handleApplyShapeFix = (shape: 'rectangle' | 'oval' | 'diamond' | 'parallelogram') => {
    if (activeFixNodeId === null) return;
    const nextNodes = brokenNodes.map(node => {
      if (node.id === activeFixNodeId) {
        const isNowCorrect = shape === node.correctShape;
        return {
          ...node,
          currentShape: shape,
          isFixed: isNowCorrect
        };
      }
      return node;
    });
    setBrokenNodes(nextNodes);
    setActiveFixNodeId(null);

    const allFixed = nextNodes.every(n => n.isFixed);
    if (allFixed) {
      addXp(60);
      confetti({ particleCount: 45, spread: 75, origin: { y: 0.6 } });
    }
  };

  // Puzzle 4 Memory Countdown
  useEffect(() => {
    if (currentPuzzle === 4 && memoryRevealed) {
      if (countdown > 0) {
        const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
        return () => clearTimeout(timer);
      } else {
        setMemoryRevealed(false);
      }
    }
  }, [currentPuzzle, memoryRevealed, countdown]);

  const handleAddMemoryStep = (shapeType: string) => {
    if (userMemoryChoice.length >= memorySequence.length) return;
    const nextList = [...userMemoryChoice, shapeType];
    setUserMemoryChoice(nextList);

    if (nextList.length === memorySequence.length) {
      const isCorrect = nextList.every((val, idx) => val === memorySequence[idx]);
      if (isCorrect) {
        setMemoryFeedback('correct');
        addXp(60);
        confetti({ particleCount: 70, spread: 80, origin: { y: 0.6 } });
        setTimeout(() => {
          onComplete(stars, earnedXp + 60);
        }, 1800);
      } else {
        setMemoryFeedback('wrong');
        setStars(Math.max(1, stars - 1));
      }
    }
  };

  const handleResetMemory = () => {
    setUserMemoryChoice([]);
    setMemoryFeedback('idle');
    setMemoryRevealed(true);
    setCountdown(4);
  };

  return (
    <div className="space-y-6">
      {/* Stage Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-[#6D28D9] via-[#7C3AED] to-[#9333EA] p-6 text-white shadow-lg relative overflow-hidden">
        <div className="absolute right-0 top-0 w-64 h-64 bg-fuchsia-300/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-300/20 text-purple-100 text-xs font-bold uppercase tracking-wider mb-2">
              <span>💠</span>
              Stage 3 of 6: Visual Syntax
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Symbol Master
            </h2>
            <p className="text-purple-100/90 text-xs sm:text-sm mt-1 max-w-xl">
              Discover the visual language of flowchart diagrams and learn when to use all 6 standard geometric symbols.
            </p>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 bg-black/20 backdrop-blur-md p-2.5 rounded-2xl border border-white/10">
            <button
              onClick={() => setShowLearningCards(!showLearningCards)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-500/30 hover:bg-purple-500/50 text-xs font-bold transition-all"
            >
              <BookOpen className="w-4 h-4 text-purple-200" />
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

      {/* Learning Cards (The 6 Flowchart Symbols from PDF) */}
      {showLearningCards && (
        <div className="bg-white rounded-3xl p-6 border border-purple-100 shadow-sm space-y-4 animate-in fade-in">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-navy-950 text-sm">
              The 6 Universal Flowchart Symbols (From Unit 1 Syllabus)
            </h3>
            <span className="text-xs text-purple-700 font-bold">Standard ISO / ANSI Shapes</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col items-center text-center">
              <TerminalNode label="Start" width={110} height={38} />
              <span className="font-bold text-xs text-navy-900 mt-2">Oval</span>
              <span className="text-[10px] text-slate-500">Terminal (Start / End)</span>
            </div>

            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col items-center text-center">
              <InputOutputNode label="Read N" width={115} height={38} />
              <span className="font-bold text-xs text-navy-900 mt-2">Parallelogram</span>
              <span className="text-[10px] text-slate-500">Input / Output</span>
            </div>

            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col items-center text-center">
              <ProcessNode label="X = A + B" width={115} height={38} />
              <span className="font-bold text-xs text-navy-900 mt-2">Rectangle</span>
              <span className="text-[10px] text-slate-500">Process / Compute</span>
            </div>

            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col items-center text-center">
              <DecisionNode label="N &gt; 0 ?" width={110} height={46} />
              <span className="font-bold text-xs text-navy-900 mt-1">Diamond</span>
              <span className="text-[10px] text-slate-500">Decision (Yes/No)</span>
            </div>

            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col items-center text-center">
              <ConnectorNode label="A" width={38} height={38} />
              <span className="font-bold text-xs text-navy-900 mt-2">Circle</span>
              <span className="text-[10px] text-slate-500">Connector</span>
            </div>

            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col items-center text-center">
              <FlowArrow direction="down" length={38} />
              <span className="font-bold text-xs text-navy-900 mt-2">Arrow</span>
              <span className="text-[10px] text-slate-500">Flow Line</span>
            </div>
          </div>
        </div>
      )}

      {/* Hint Alert */}
      {showHint && (
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start gap-3">
          <Lightbulb className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div>
            <span className="font-bold">Stage 3 Clue: </span>
            {currentPuzzle === 1 && 'Oval = Terminal (Start/Stop); Parallelogram = I/O; Rectangle = Calculations; Diamond = Condition.'}
            {currentPuzzle === 2 && 'Read/Print is Parallelogram; math calculation is Rectangle; question is Diamond.'}
            {currentPuzzle === 3 && 'Click any node with a red border and choose the correct shape.'}
            {currentPuzzle === 4 && 'The sequence is: Start (Oval) -> Read (Parallelogram) -> Sum (Rectangle) -> Print (Parallelogram) -> Stop (Oval).'}
          </div>
        </div>
      )}

      {/* Puzzle Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-3 overflow-x-auto">
        {[
          { id: 1, title: 'Puzzle 1: Match Shapes', icon: '🎨' },
          { id: 2, title: 'Puzzle 2: Shape Detective', icon: '🕵️' },
          { id: 3, title: 'Puzzle 3: Repair Diagram', icon: '🛠️' },
          { id: 4, title: 'Puzzle 4: Memory Challenge', icon: '🧠' },
        ].map((p) => (
          <button
            key={p.id}
            onClick={() => setCurrentPuzzle(p.id)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap ${
              currentPuzzle === p.id
                ? 'bg-[#7C3AED] text-white shadow-md'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            <span>{p.icon}</span>
            <span>{p.title}</span>
          </button>
        ))}
      </div>

      {/* PUZZLE 1: SYMBOL MATCHING */}
      {currentPuzzle === 1 && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          <div className="space-y-1">
            <div className="text-xs font-bold uppercase tracking-wider text-purple-700">Puzzle 1: Shape Matcher</div>
            <h3 className="text-lg sm:text-xl font-extrabold text-navy-950">
              Match Each Flowchart Shape with Its Correct Purpose
            </h3>
            <p className="text-xs text-slate-500">
              Click a shape on the left, then click its corresponding definition card on the right.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left: Shapes */}
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase text-slate-400">Flowchart Shape</span>
              {symbolsData.map((item) => {
                const isMatched = matchedP1.includes(item.id);
                const isSelected = selectedShapeId === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleShapeSelect(item.id)}
                    disabled={isMatched}
                    className={`w-full text-left p-3.5 rounded-2xl border font-bold text-xs transition-all flex items-center justify-between ${
                      isMatched
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-800 opacity-80 cursor-default'
                        : isSelected
                        ? 'bg-purple-600 text-white border-purple-700 shadow-md scale-[1.02]'
                        : 'bg-white hover:bg-slate-50 border-slate-200 text-navy-900 shadow-xs'
                    }`}
                  >
                    <span>{item.shapeName}</span>
                    {isMatched && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
                  </button>
                );
              })}
            </div>

            {/* Right: Purposes */}
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase text-slate-400">Function in Program Design</span>
              {[
                symbolsData[2], // Rectangle
                symbolsData[0], // Terminal
                symbolsData[5], // Arrow
                symbolsData[3], // Diamond
                symbolsData[1], // I/O
                symbolsData[4], // Connector
              ].map((item) => {
                const isMatched = matchedP1.includes(item.id);
                const isSelected = selectedPurposeId === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handlePurposeSelect(item.id)}
                    disabled={isMatched}
                    className={`w-full text-left p-3.5 rounded-2xl border text-xs leading-relaxed transition-all ${
                      isMatched
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-800 opacity-80 cursor-default'
                        : isSelected
                        ? 'bg-purple-600 text-white border-purple-700 shadow-md scale-[1.02]'
                        : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-700 shadow-xs'
                    }`}
                  >
                    {item.purpose}
                  </button>
                );
              })}
            </div>
          </div>

          {matchedP1.length === 6 && (
            <div className="p-4 rounded-2xl bg-purple-600 text-white text-xs font-bold flex items-center justify-between animate-in fade-in">
              <span>All 6 symbols identified correctly! (+150 XP total). Continue to Puzzle 2!</span>
              <button
                onClick={() => setCurrentPuzzle(2)}
                className="px-4 py-2 rounded-xl bg-white text-purple-900 font-extrabold hover:bg-purple-50 transition-all flex items-center gap-1.5"
              >
                <span>Next Puzzle</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* PUZZLE 2: SHAPE DETECTIVE */}
      {currentPuzzle === 2 && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-purple-700">Puzzle 2: Shape Detective</div>
              <h3 className="text-lg sm:text-xl font-extrabold text-navy-950">
                Identify the Correct Symbol for the Program Action
              </h3>
            </div>
            <span className="px-3 py-1 rounded-full bg-purple-100 text-purple-800 text-xs font-bold">
              Action {detectiveIdx + 1} of {detectiveQuestions.length}
            </span>
          </div>

          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <span className="text-[11px] font-bold uppercase text-slate-400">Programming Action:</span>
            <p className="text-base font-extrabold text-navy-900 font-mono">
              "{detectiveQuestions[detectiveIdx].action}"
            </p>
          </div>

          <div className="space-y-2">
            <span className="text-xs font-bold uppercase text-slate-400">Choose the Symbol to Use:</span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {detectiveQuestions[detectiveIdx].options.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => handleDetectiveAnswer(opt.id)}
                  className="p-4 rounded-2xl border border-slate-200 bg-white hover:border-purple-500 hover:bg-purple-50/50 text-slate-800 font-bold text-xs transition-all shadow-xs text-center active:scale-95"
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {detectiveFeedback === 'correct' && (
            <div className="p-4 rounded-2xl bg-emerald-100 border border-emerald-200 text-emerald-900 text-xs font-bold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <span>Correct! {detectiveQuestions[detectiveIdx].explanation}</span>
            </div>
          )}

          {detectiveIdx === detectiveQuestions.length - 1 && detectiveFeedback === 'correct' && (
            <div className="pt-4 flex justify-end">
              <button
                onClick={() => setCurrentPuzzle(3)}
                className="px-5 py-2.5 rounded-xl bg-[#7C3AED] hover:bg-purple-800 text-white font-bold text-xs shadow-md transition-all flex items-center gap-2"
              >
                <span>Proceed to Diagram Repair</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* PUZZLE 3: REPAIR THE SYMBOLS */}
      {currentPuzzle === 3 && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          <div className="space-y-1">
            <div className="text-xs font-bold uppercase tracking-wider text-purple-700">Puzzle 3: Diagram Repair</div>
            <h3 className="text-lg sm:text-xl font-extrabold text-navy-950">
              Replace the Incorrect Flowchart Symbols
            </h3>
            <p className="text-xs text-slate-500">
              In the flowchart below, three steps are placed inside the wrong geometric shapes. Click on a flawed node, then choose its proper shape!
            </p>
          </div>

          {/* Interactive Flowchart Diagram */}
          <div className="p-6 rounded-2xl bg-[#FDFBF7] border border-slate-200 flex flex-col items-center gap-2 max-w-md mx-auto">
            {brokenNodes.map((node, idx) => (
              <React.Fragment key={node.id}>
                <div
                  onClick={() => setActiveFixNodeId(node.id)}
                  className={`cursor-pointer transition-all p-1 rounded-xl relative ${
                    !node.isFixed ? 'ring-2 ring-rose-400 ring-offset-2 animate-pulse' : ''
                  }`}
                  title={node.isFixed ? 'Correct symbol' : 'Click to fix shape!'}
                >
                  {node.currentShape === 'oval' && <TerminalNode label={node.text} />}
                  {node.currentShape === 'parallelogram' && <InputOutputNode label={node.text} />}
                  {node.currentShape === 'rectangle' && <ProcessNode label={node.text} />}
                  {node.currentShape === 'diamond' && <DecisionNode label={node.text} />}

                  {!node.isFixed && (
                    <span className="absolute -top-2 -right-2 px-1.5 py-0.5 rounded-full bg-rose-500 text-white text-[9px] font-black uppercase">
                      Wrong Shape!
                    </span>
                  )}
                  {node.isFixed && (
                    <span className="absolute -top-2 -right-2 px-1.5 py-0.5 rounded-full bg-emerald-500 text-white text-[9px] font-black uppercase">
                      ✓
                    </span>
                  )}
                </div>

                {idx < brokenNodes.length - 1 && <FlowArrow direction="down" length={24} />}
              </React.Fragment>
            ))}
          </div>

          {/* Shape Picker (Active when a node is clicked) */}
          {activeFixNodeId !== null && (
            <div className="p-4 rounded-2xl bg-purple-50 border border-purple-200 space-y-3 animate-in fade-in">
              <span className="text-xs font-bold text-purple-900">
                Choose the correct symbol for Step {activeFixNodeId}: "{brokenNodes.find(n => n.id === activeFixNodeId)?.text}"
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <button
                  onClick={() => handleApplyShapeFix('oval')}
                  className="p-3 rounded-xl bg-white hover:bg-purple-100 border border-purple-200 text-xs font-bold text-navy-900 transition-all flex flex-col items-center gap-1"
                >
                  <TerminalNode label="Oval" width={90} height={32} />
                  <span>Oval (Terminal)</span>
                </button>
                <button
                  onClick={() => handleApplyShapeFix('parallelogram')}
                  className="p-3 rounded-xl bg-white hover:bg-purple-100 border border-purple-200 text-xs font-bold text-navy-900 transition-all flex flex-col items-center gap-1"
                >
                  <InputOutputNode label="Parallelogram" width={95} height={32} />
                  <span>Parallelogram (I/O)</span>
                </button>
                <button
                  onClick={() => handleApplyShapeFix('rectangle')}
                  className="p-3 rounded-xl bg-white hover:bg-purple-100 border border-purple-200 text-xs font-bold text-navy-900 transition-all flex flex-col items-center gap-1"
                >
                  <ProcessNode label="Rectangle" width={90} height={32} />
                  <span>Rectangle (Process)</span>
                </button>
                <button
                  onClick={() => handleApplyShapeFix('diamond')}
                  className="p-3 rounded-xl bg-white hover:bg-purple-100 border border-purple-200 text-xs font-bold text-navy-900 transition-all flex flex-col items-center gap-1"
                >
                  <DecisionNode label="Diamond" width={90} height={36} />
                  <span>Diamond (Decision)</span>
                </button>
              </div>
            </div>
          )}

          {brokenNodes.every(n => n.isFixed) && (
            <div className="p-4 rounded-2xl bg-emerald-100 text-emerald-900 text-xs font-bold flex items-center justify-between">
              <span>All 3 flawed shapes repaired with textbook precision! (+60 XP)</span>
              <button
                onClick={() => setCurrentPuzzle(4)}
                className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold flex items-center gap-1.5"
              >
                <span>Memory Challenge</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* PUZZLE 4: SYMBOL MEMORY CHALLENGE */}
      {currentPuzzle === 4 && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          <div className="space-y-1">
            <div className="text-xs font-bold uppercase tracking-wider text-purple-700">Puzzle 4: Symbol Memory Challenge</div>
            <h3 className="text-lg sm:text-xl font-extrabold text-navy-950">
              Observe and Reconstruct the Flowchart Symbol Chain
            </h3>
            <p className="text-xs text-slate-500">
              The 5-symbol chain is shown below for 4 seconds. Once it hides, reconstruct the exact sequence of symbols!
            </p>
          </div>

          {/* Flash Reveal Box */}
          {memoryRevealed ? (
            <div className="p-6 rounded-2xl bg-purple-50 border-2 border-purple-300 text-center space-y-4">
              <div className="flex items-center justify-center gap-2 text-purple-900 font-extrabold text-sm">
                <Eye className="w-5 h-5 text-purple-600 animate-pulse" />
                <span>Memorize this Sequence! Hiding in {countdown} seconds...</span>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3">
                {memoryLabels.map((label, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-2 rounded-xl bg-white border border-purple-200 text-xs font-mono font-bold text-purple-950 shadow-xs"
                  >
                    {idx + 1}. {label}
                  </span>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                  <EyeOff className="w-4 h-4" />
                  <span>Hidden! Reconstruct the 5 steps in order:</span>
                </div>
                <button
                  onClick={handleResetMemory}
                  className="text-xs font-bold text-purple-700 hover:text-purple-900 flex items-center gap-1"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Peek Again</span>
                </button>
              </div>

              {/* User Selection Slots */}
              <div className="min-h-[80px] p-4 rounded-2xl bg-slate-50 border-2 border-dashed border-slate-200 flex flex-wrap items-center gap-2">
                {userMemoryChoice.length === 0 ? (
                  <span className="text-xs text-slate-400 italic">Click the shape buttons below in order...</span>
                ) : (
                  userMemoryChoice.map((shape, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 rounded-xl bg-purple-700 text-white font-bold text-xs shadow-xs"
                    >
                      {idx + 1}. {shape === 'terminal' ? 'Oval (Terminal)' : shape === 'io' ? 'Parallelogram (I/O)' : 'Rectangle (Process)'}
                    </span>
                  ))
                )}
              </div>

              {/* Pool of Buttons */}
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => handleAddMemoryStep('terminal')}
                  className="px-4 py-2.5 rounded-xl bg-white hover:bg-purple-50 border border-slate-200 text-xs font-bold text-navy-900 shadow-xs active:scale-95"
                >
                  Oval (Terminal)
                </button>
                <button
                  onClick={() => handleAddMemoryStep('io')}
                  className="px-4 py-2.5 rounded-xl bg-white hover:bg-purple-50 border border-slate-200 text-xs font-bold text-navy-900 shadow-xs active:scale-95"
                >
                  Parallelogram (I/O)
                </button>
                <button
                  onClick={() => handleAddMemoryStep('process')}
                  className="px-4 py-2.5 rounded-xl bg-white hover:bg-purple-50 border border-slate-200 text-xs font-bold text-navy-900 shadow-xs active:scale-95"
                >
                  Rectangle (Process)
                </button>
              </div>
            </div>
          )}

          {memoryFeedback === 'correct' && (
            <div className="p-4 rounded-2xl bg-emerald-100 text-emerald-900 font-bold text-xs flex items-center gap-2 animate-in fade-in">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Flawless visual recall! Stage 3 Complete. Awarding Symbol Master Badge!</span>
            </div>
          )}
          {memoryFeedback === 'wrong' && (
            <div className="p-4 rounded-2xl bg-rose-100 text-rose-900 font-bold text-xs flex items-center gap-2 animate-in fade-in">
              <AlertTriangle className="w-4 h-4 text-rose-600" />
              <span>Sequence did not match. Click "Peek Again" to refresh your memory!</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
