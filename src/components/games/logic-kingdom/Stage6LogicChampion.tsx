import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { 
  Trophy, Award, Crown, CheckCircle2, ArrowRight, RotateCcw, 
  Lightbulb, AlertTriangle, BookOpen, Bug, Play, Sparkles, Check
} from 'lucide-react';
import { 
  TerminalNode, InputOutputNode, ProcessNode, 
  DecisionNode, FlowArrow 
} from './FlowchartShapes';

interface StageProps {
  onComplete: (stars: number, xp: number) => void;
  onEarnXp?: (amount: number) => void;
  onReturnToCurriculum?: () => void;
}

export const Stage6LogicChampion: React.FC<StageProps> = ({ 
  onComplete, 
  onEarnXp, 
  onReturnToCurriculum 
}) => {
  const [currentPuzzle, setCurrentPuzzle] = useState<number>(1);
  const [showLearningCards, setShowLearningCards] = useState<boolean>(true);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [stars, setStars] = useState<number>(3);
  const [earnedXp, setEarnedXp] = useState<number>(0);
  const [isGrandFinale, setIsGrandFinale] = useState<boolean>(false);

  // Puzzle 1 State: Algorithm to Flowchart
  // Map 5 algorithm lines to symbols: 1->oval, 2->io, 3->process, 4->io, 5->oval
  const [p1Mappings, setP1Mappings] = useState<Record<number, string>>({});
  const [p1Feedback, setP1Feedback] = useState<'idle' | 'correct' | 'wrong'>('idle');

  // Puzzle 2 State: Find the 3 Logic Bugs
  interface BugItem {
    id: number;
    title: string;
    desc: string;
    isFixed: boolean;
  }
  const [bugs, setBugs] = useState<BugItem[]>([
    { id: 1, title: 'Bug 1: Start Shape Mismatch', desc: 'Start is mistakenly placed in a sharp Process Rectangle instead of an Oval Terminal.', isFixed: false },
    { id: 2, title: 'Bug 2: Input Symbol Mismatch', desc: 'Read A, B is placed in a Diamond Decision instead of a slanted Parallelogram I/O.', isFixed: false },
    { id: 3, title: 'Bug 3: Inverted Flow Line', desc: 'The arrow between sum and print points backward (upward), breaking top-to-bottom sequence.', isFixed: false },
  ]);

  // Puzzle 3 State: The Complete Mission (Accept two numbers 12 and 8, find sum 20)
  const [missionStep, setMissionStep] = useState<'build' | 'test'>('build');
  const [missionSimValue1, setMissionSimValue1] = useState<number>(12);
  const [missionSimValue2, setMissionSimValue2] = useState<number>(8);
  const [missionSimState, setMissionSimState] = useState<number>(0);
  const [missionSumResult, setMissionSumResult] = useState<number | null>(null);

  // Puzzle 4 State: Final Master Test (5 Synthesis questions)
  const masterQuestions = [
    {
      q: 'Which characteristic ensures that an algorithm never runs in an infinite loop?',
      options: ['Finiteness', 'Generality', 'Effectiveness', 'Definiteness'],
      correct: 0,
      exp: 'Finiteness mandates that execution must conclude after a finite number of steps.'
    },
    {
      q: 'When swapping two variable values (a and b), what is the function of temp?',
      options: [
        'To hold a backup of the first value so it is not destroyed during assignment',
        'To calculate the square root of both numbers',
        'To terminate the algorithm early',
        'To convert integers into characters'
      ],
      correct: 0,
      exp: 'Without temp, assigning b to a overwrites and destroys a\'s original value.'
    },
    {
      q: 'Which standard flowchart symbol represents accepting radius R from standard input?',
      options: ['Parallelogram', 'Rectangle', 'Diamond', 'Oval'],
      correct: 0,
      exp: 'Parallelogram is the designated symbol for all Input and Output operations.'
    },
    {
      q: 'In the formula Area = 3.14 * R * R, which flowchart symbol houses this calculation?',
      options: ['Process Rectangle', 'Terminal Oval', 'Decision Diamond', 'Connector Circle'],
      correct: 0,
      exp: 'All arithmetic operations and calculations are placed inside a Process Rectangle.'
    },
    {
      q: 'A diamond symbol in a flowchart always evaluates a condition and branches into:',
      options: [
        'Two alternative paths (such as Yes/No or True/False)',
        'An infinite loop',
        'Ten different simultaneous outputs',
        'A stop terminal immediately'
      ],
      correct: 0,
      exp: 'Decision diamonds have one entry line and exactly two mutually exclusive exits (Yes/No).'
    }
  ];
  const [masterAnswers, setMasterAnswers] = useState<Record<number, number>>({});
  const [masterTestSubmitted, setMasterTestSubmitted] = useState<boolean>(false);
  const [masterScore, setMasterScore] = useState<number>(0);

  const addXp = (amount: number) => {
    setEarnedXp(prev => prev + amount);
    if (onEarnXp) onEarnXp(amount);
  };

  // Puzzle 1 Handlers
  const handleSetP1Mapping = (stepNum: number, shape: string) => {
    setP1Mappings({ ...p1Mappings, [stepNum]: shape });
  };

  const handleCheckP1 = () => {
    const isCorrect = 
      p1Mappings[1] === 'oval' &&
      p1Mappings[2] === 'io' &&
      p1Mappings[3] === 'process' &&
      p1Mappings[4] === 'io' &&
      p1Mappings[5] === 'oval';

    if (isCorrect) {
      setP1Feedback('correct');
      addXp(50);
      confetti({ particleCount: 35, spread: 65, origin: { y: 0.7 } });
    } else {
      setP1Feedback('wrong');
    }
  };

  // Puzzle 2 Handlers
  const handleFixBug = (bugId: number) => {
    const nextBugs = bugs.map(b => b.id === bugId ? { ...b, isFixed: true } : b);
    setBugs(nextBugs);
    addXp(25);
    if (nextBugs.every(b => b.isFixed)) {
      confetti({ particleCount: 45, spread: 75, origin: { y: 0.6 } });
    }
  };

  // Puzzle 3 Handlers: Run Live Addition Simulation
  const handleRunMissionSimulation = () => {
    setMissionSimState(1); // Start
    setTimeout(() => {
      setMissionSimState(2); // Read
      setTimeout(() => {
        setMissionSimState(3); // Sum
        const sum = missionSimValue1 + missionSimValue2;
        setMissionSumResult(sum);
        setTimeout(() => {
          setMissionSimState(4); // Display
          setTimeout(() => {
            setMissionSimState(5); // Stop
            addXp(75);
            confetti({ particleCount: 50, spread: 80, origin: { y: 0.6 } });
          }, 800);
        }, 800);
      }, 800);
    }, 800);
  };

  // Puzzle 4 Handlers: Submit Master Test
  const handleSubmitMasterTest = () => {
    let score = 0;
    masterQuestions.forEach((q, idx) => {
      if (masterAnswers[idx] === q.correct) score++;
    });
    setMasterScore(score);
    setMasterTestSubmitted(true);

    if (score >= 4) {
      addXp(100);
      confetti({ particleCount: 100, spread: 90, origin: { y: 0.5 } });
      setTimeout(() => {
        setIsGrandFinale(true);
        onComplete(stars, earnedXp + 100);
      }, 1500);
    }
  };

  return (
    <div className="space-y-6">
      {/* Stage Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-[#064E3B] via-[#047857] to-[#059669] p-6 text-white shadow-lg relative overflow-hidden">
        <div className="absolute right-0 top-0 w-64 h-64 bg-amber-400/15 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-400/20 text-emerald-100 text-xs font-bold uppercase tracking-wider mb-2">
              <Crown className="w-3.5 h-3.5 text-amber-300" />
              Stage 6 of 6: The Grand Finale
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Logic Champion
            </h2>
            <p className="text-emerald-100/90 text-xs sm:text-sm mt-1 max-w-xl">
              Synthesize everything you have learned: convert algorithms to diagrams, patch logic bugs, simulate execution, and take the Master Test.
            </p>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 bg-black/20 backdrop-blur-md p-2.5 rounded-2xl border border-white/10">
            <button
              onClick={() => setShowLearningCards(!showLearningCards)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/30 hover:bg-emerald-500/50 text-xs font-bold transition-all"
            >
              <BookOpen className="w-4 h-4 text-emerald-200" />
              <span>{showLearningCards ? 'Hide Guide' : 'Syllabus Recap'}</span>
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

      {/* Comprehensive Syllabus Recap Card */}
      {showLearningCards && (
        <div className="bg-white rounded-3xl p-6 border border-emerald-100 shadow-sm space-y-3 animate-in fade-in">
          <h3 className="font-extrabold text-navy-950 text-sm flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-600" />
            Unit 1 Program Design Tools: Master Revision Summary
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-slate-600">
            <div className="p-3.5 rounded-2xl bg-emerald-50/50 border border-emerald-100 space-y-1">
              <strong className="text-emerald-950 block">Algorithm Core</strong>
              <span>Step-by-step instructions in simple English. Pre-coding planning to validate logic.</span>
            </div>
            <div className="p-3.5 rounded-2xl bg-emerald-50/50 border border-emerald-100 space-y-1">
              <strong className="text-emerald-950 block">5 Golden Rules</strong>
              <span>Finiteness, Definiteness, Effectiveness, Generality, and Input/Output.</span>
            </div>
            <div className="p-3.5 rounded-2xl bg-emerald-50/50 border border-emerald-100 space-y-1">
              <strong className="text-emerald-950 block">6 Flowchart Symbols</strong>
              <span>Oval (Terminal), Parallelogram (I/O), Rectangle (Process), Diamond (Decision), Circle (Connector), Arrow (Flow line).</span>
            </div>
          </div>
        </div>
      )}

      {/* Hint Alert */}
      {showHint && (
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start gap-3">
          <Lightbulb className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div>
            <span className="font-bold">Stage 6 Clue: </span>
            {currentPuzzle === 1 && 'Start/Stop = Oval; Read/Print = Parallelogram; Sum = Rectangle.'}
            {currentPuzzle === 2 && 'Inspect the 3 bug alerts and click Fix to correct each geometry and arrow flaw.'}
            {currentPuzzle === 3 && 'Input values are 12 and 8. The expected calculated sum is exactly 20!'}
            {currentPuzzle === 4 && 'Review the 5 characteristics and 6 symbols before finalizing your answers.'}
          </div>
        </div>
      )}

      {/* GRAND FINALE SCREEN (Appears on Stage 6 completion) */}
      {isGrandFinale ? (
        <div className="bg-white rounded-3xl p-8 sm:p-12 border-2 border-emerald-400 shadow-2xl text-center space-y-8 animate-in zoom-in duration-300">
          <div className="relative inline-block">
            <div className="w-28 h-28 rounded-full bg-gradient-to-tr from-amber-400 via-yellow-300 to-amber-500 flex items-center justify-center text-5xl shadow-xl mx-auto ring-4 ring-amber-300/40 animate-bounce">
              🏆
            </div>
            <span className="absolute -bottom-2 inset-x-0 mx-auto px-3 py-0.5 rounded-full bg-[#064E3B] text-white font-extrabold text-[10px] uppercase tracking-wider w-max shadow-md">
              Logic Champion
            </span>
          </div>

          <div className="space-y-2 max-w-xl mx-auto">
            <h2 className="text-2xl sm:text-4xl font-black text-navy-950">
              The Logic Kingdom is Conquered!
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Congratulations! You have completed all six stages of <strong>Program Design Tools: Algorithms & Flowcharts</strong> with mastery. You are officially awarded the royal title:
            </p>
            <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 font-extrabold text-sm flex items-center justify-center gap-2">
              <Award className="w-5 h-5 text-amber-600" />
              <span>Master of Algorithms & Flowcharts</span>
            </div>
          </div>

          {/* 6 Stage Clear Checklist */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 max-w-4xl mx-auto pt-2">
            {[
              { id: 1, name: 'Algorithm Explorer', icon: '🧭' },
              { id: 2, name: 'Algorithm Architect', icon: '📐' },
              { id: 3, name: 'Symbol Master', icon: '💠' },
              { id: 4, name: 'Flow Builder', icon: '⚡' },
              { id: 5, name: 'Decision Detective', icon: '🔍' },
              { id: 6, name: 'Logic Champion', icon: '👑' },
            ].map((s) => (
              <div key={s.id} className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 flex flex-col items-center text-center">
                <span className="text-2xl mb-1">{s.icon}</span>
                <span className="text-[11px] font-bold text-navy-950">Stage {s.id}</span>
                <span className="text-[10px] text-emerald-700 font-bold flex items-center gap-1 mt-0.5">
                  <Check className="w-3 h-3 stroke-[3]" /> Mastered
                </span>
              </div>
            ))}
          </div>

          {/* Key Concepts Mastered */}
          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 max-w-2xl mx-auto text-left space-y-2">
            <span className="text-xs font-bold text-navy-950 uppercase tracking-wide block">Competencies Verified:</span>
            <ul className="text-xs text-slate-600 space-y-1 grid grid-cols-1 sm:grid-cols-2 gap-1">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Program Design & Problem Formulations</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>5 Algorithm Characteristics</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Temporary Variable Swapping Logic</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>All 6 Universal Flowchart Symbols</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Area of Circle Flowchart ($A = 3.14 \times R^2$)</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Even/Odd Modulo & Largest of Three Logic</span>
              </li>
            </ul>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            {onReturnToCurriculum && (
              <button
                onClick={onReturnToCurriculum}
                className="px-8 py-3.5 rounded-2xl bg-[#064E3B] hover:bg-emerald-900 text-white font-extrabold text-sm shadow-xl transition-all flex items-center gap-2"
              >
                <span>Return to Unit 1 Curriculum</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
            <button
              onClick={() => setIsGrandFinale(false)}
              className="px-6 py-3.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-all flex items-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Review Puzzles</span>
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* Puzzle Navigation Tabs */}
          <div className="flex items-center gap-2 border-b border-slate-200 pb-3 overflow-x-auto">
            {[
              { id: 1, title: 'Puzzle 1: Algorithm to Flowchart', icon: '🔄' },
              { id: 2, title: 'Puzzle 2: Find Logic Bugs', icon: '🐛' },
              { id: 3, title: 'Puzzle 3: The Complete Mission', icon: '🚀' },
              { id: 4, title: 'Puzzle 4: Final Master Test', icon: '👑' },
            ].map((p) => (
              <button
                key={p.id}
                onClick={() => setCurrentPuzzle(p.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap ${
                  currentPuzzle === p.id
                    ? 'bg-[#047857] text-white shadow-md'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                }`}
              >
                <span>{p.icon}</span>
                <span>{p.title}</span>
              </button>
            ))}
          </div>

          {/* PUZZLE 1: ALGORITHM TO FLOWCHART */}
          {currentPuzzle === 1 && (
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
              <div className="space-y-1">
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-700">Puzzle 1: Translation Challenge</div>
                <h3 className="text-lg sm:text-xl font-extrabold text-navy-950">
                  Convert the Addition Algorithm Lines into Flowchart Symbols
                </h3>
                <p className="text-xs text-slate-500">
                  For each line of the addition algorithm, select which standard flowchart geometric symbol it maps to!
                </p>
              </div>

              <div className="space-y-3 max-w-2xl">
                {[
                  { step: 1, text: 'Step 1: Start', correct: 'oval' },
                  { step: 2, text: 'Step 2: Read num1 and num2', correct: 'io' },
                  { step: 3, text: 'Step 3: sum = num1 + num2', correct: 'process' },
                  { step: 4, text: 'Step 4: Display sum', correct: 'io' },
                  { step: 5, text: 'Step 5: Stop', correct: 'oval' },
                ].map((item) => (
                  <div
                    key={item.step}
                    className="p-4 rounded-2xl border border-slate-200 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs"
                  >
                    <span className="font-mono font-bold text-xs sm:text-sm text-navy-900">
                      {item.text}
                    </span>

                    <div className="flex items-center gap-1.5">
                      {[
                        { id: 'oval', label: 'Oval (Terminal)' },
                        { id: 'io', label: 'Parallelogram (I/O)' },
                        { id: 'process', label: 'Rectangle (Process)' },
                      ].map((shape) => (
                        <button
                          key={shape.id}
                          onClick={() => handleSetP1Mapping(item.step, shape.id)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                            p1Mappings[item.step] === shape.id
                              ? 'bg-emerald-600 text-white shadow-xs'
                              : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                          }`}
                        >
                          {shape.label}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <button
                  onClick={handleCheckP1}
                  disabled={Object.keys(p1Mappings).length < 5}
                  className="px-6 py-2.5 rounded-xl bg-[#047857] hover:bg-emerald-800 disabled:opacity-50 text-white font-bold text-xs shadow-md transition-all flex items-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Verify Symbol Mapping</span>
                </button>

                {p1Feedback === 'correct' && (
                  <div className="p-3 rounded-xl bg-emerald-100 text-emerald-900 font-bold text-xs flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Flawless symbol mapping! +50 XP. Proceed to Puzzle 2.</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* PUZZLE 2: FIND THE LOGIC BUGS */}
          {currentPuzzle === 2 && (
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
              <div className="space-y-1">
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-700">Puzzle 2: Logic Bug Hunter</div>
                <h3 className="text-lg sm:text-xl font-extrabold text-navy-950">
                  Detect and Patch the 3 Fatal Flowchart Bugs
                </h3>
                <p className="text-xs text-slate-500">
                  Three distinct errors violate the official textbook standards. Read the diagnostic cards and click "Fix" to patch each one!
                </p>
              </div>

              <div className="space-y-3 max-w-2xl">
                {bugs.map((b) => (
                  <div
                    key={b.id}
                    className={`p-5 rounded-2xl border transition-all flex items-start justify-between gap-4 ${
                      b.isFixed
                        ? 'border-emerald-300 bg-emerald-50/60'
                        : 'border-rose-200 bg-rose-50/40 shadow-xs'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        {b.isFixed ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        ) : (
                          <Bug className="w-4 h-4 text-rose-600" />
                        )}
                        <h4 className="font-extrabold text-xs text-navy-950">{b.title}</h4>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">{b.desc}</p>
                    </div>

                    <button
                      onClick={() => handleFixBug(b.id)}
                      disabled={b.isFixed}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex-shrink-0 ${
                        b.isFixed
                          ? 'bg-emerald-200 text-emerald-800 cursor-default'
                          : 'bg-rose-600 hover:bg-rose-700 text-white shadow-xs'
                      }`}
                    >
                      {b.isFixed ? 'Patched ✓' : 'Fix Bug'}
                    </button>
                  </div>
                ))}
              </div>

              {bugs.every(b => b.isFixed) && (
                <div className="p-4 rounded-2xl bg-emerald-100 text-emerald-900 text-xs font-bold flex items-center justify-between">
                  <span>All 3 logic bugs eliminated! (+75 XP). Proceed to The Complete Mission!</span>
                  <button
                    onClick={() => setCurrentPuzzle(3)}
                    className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold flex items-center gap-1.5"
                  >
                    <span>Launch Mission</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          )}

          {/* PUZZLE 3: THE COMPLETE MISSION */}
          {currentPuzzle === 3 && (
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
              <div className="space-y-1">
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-700">Puzzle 3: The Complete Mission</div>
                <h3 className="text-lg sm:text-xl font-extrabold text-navy-950">
                  Accept Two Numbers (12 and 8), Find Their Sum, and Execute
                </h3>
                <p className="text-xs text-slate-500">
                  Run the live flowchart simulation with sample inputs 12 and 8 to verify that the final output equals 20.
                </p>
              </div>

              {/* Live Flowchart Simulation Engine */}
              <div className="p-6 rounded-2xl bg-[#FDFBF7] border border-slate-200 flex flex-col items-center gap-2 max-w-md mx-auto">
                <TerminalNode label="Start" isSelected={missionSimState === 1} isCorrect={missionSimState > 1} />
                <FlowArrow direction="down" length={18} />

                <InputOutputNode label="Read num1=12, num2=8" isSelected={missionSimState === 2} isCorrect={missionSimState > 2} />
                <FlowArrow direction="down" length={18} />

                <ProcessNode 
                  label={missionSumResult ? `sum = 12 + 8 = ${missionSumResult}` : 'sum = num1 + num2'} 
                  isSelected={missionSimState === 3} 
                  isCorrect={missionSimState > 3} 
                />
                <FlowArrow direction="down" length={18} />

                <InputOutputNode 
                  label={missionSumResult ? `Display sum = ${missionSumResult}` : 'Display sum'} 
                  isSelected={missionSimState === 4} 
                  isCorrect={missionSimState === 5} 
                />
                <FlowArrow direction="down" length={18} />

                <TerminalNode label="Stop" isSelected={missionSimState === 5} isCorrect={missionSimState === 5} />
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                <button
                  onClick={handleRunMissionSimulation}
                  disabled={missionSimState > 0 && missionSimState < 5}
                  className="px-6 py-3 rounded-xl bg-[#047857] hover:bg-emerald-800 disabled:opacity-50 text-white font-extrabold text-xs shadow-md transition-all flex items-center gap-2"
                >
                  <Play className="w-4 h-4" />
                  <span>Execute Flowchart (Inputs: 12 &amp; 8)</span>
                </button>

                {missionSimState === 5 && (
                  <div className="p-3.5 rounded-xl bg-emerald-100 text-emerald-900 font-bold text-xs flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Execution Verified! 12 + 8 = 20. (+75 XP). Proceed to Master Test.</span>
                  </div>
                )}
              </div>

              {missionSimState === 5 && (
                <div className="pt-2 flex justify-end">
                  <button
                    onClick={() => setCurrentPuzzle(4)}
                    className="px-5 py-2.5 rounded-xl bg-[#064E3B] hover:bg-emerald-950 text-white font-bold text-xs shadow-md transition-all flex items-center gap-2"
                  >
                    <span>Proceed to Final Master Test</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          )}

          {/* PUZZLE 4: FINAL MASTER TEST */}
          {currentPuzzle === 4 && (
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
              <div className="space-y-1">
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-700">Puzzle 4: The Final Master Test</div>
                <h3 className="text-lg sm:text-xl font-extrabold text-navy-950">
                  Comprehensive Synthesis Test Across All 6 Stages
                </h3>
                <p className="text-xs text-slate-500">
                  Answer the 5 curriculum review questions below to earn your Logic Champion crown!
                </p>
              </div>

              <div className="space-y-6 max-w-2xl">
                {masterQuestions.map((q, qIdx) => (
                  <div key={qIdx} className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                    <span className="font-extrabold text-xs text-navy-950 block">
                      {qIdx + 1}. {q.q}
                    </span>

                    <div className="space-y-2">
                      {q.options.map((opt, optIdx) => {
                        const isSelected = masterAnswers[qIdx] === optIdx;
                        const isSubmitted = masterTestSubmitted;
                        const isCorrectOpt = q.correct === optIdx;

                        return (
                          <button
                            key={optIdx}
                            onClick={() => !isSubmitted && setMasterAnswers({ ...masterAnswers, [qIdx]: optIdx })}
                            disabled={isSubmitted}
                            className={`w-full text-left p-3 rounded-xl border text-xs font-semibold transition-all flex items-center justify-between ${
                              isSubmitted
                                ? isCorrectOpt
                                  ? 'bg-emerald-100 border-emerald-400 text-emerald-950'
                                  : isSelected
                                  ? 'bg-rose-100 border-rose-300 text-rose-950'
                                  : 'bg-white border-slate-200 opacity-60'
                                : isSelected
                                ? 'bg-emerald-600 text-white border-emerald-700 shadow-xs'
                                : 'bg-white hover:bg-slate-100 border-slate-200 text-slate-700'
                            }`}
                          >
                            <span>{opt}</span>
                            {isSubmitted && isCorrectOpt && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
                          </button>
                        );
                      })}
                    </div>

                    {masterTestSubmitted && (
                      <p className="text-[11px] text-slate-600 italic pt-1 border-t border-slate-200">
                        Explanation: {q.exp}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <button
                  onClick={handleSubmitMasterTest}
                  disabled={Object.keys(masterAnswers).length < 5 || masterTestSubmitted}
                  className="px-6 py-3 rounded-xl bg-[#064E3B] hover:bg-emerald-950 disabled:opacity-50 text-white font-black text-xs shadow-md transition-all flex items-center gap-2"
                >
                  <Trophy className="w-4 h-4 text-amber-300" />
                  <span>Submit Master Test & Claim Crown</span>
                </button>

                {masterTestSubmitted && (
                  <div className="p-3 rounded-xl bg-emerald-100 text-emerald-900 font-extrabold text-xs">
                    Score: {masterScore} / 5! Opening Crown Ceremony...
                  </div>
                )}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};
