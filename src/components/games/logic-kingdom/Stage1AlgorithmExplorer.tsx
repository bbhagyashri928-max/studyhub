import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { 
  Sparkles, CheckCircle2, ArrowRight, RotateCcw, Lightbulb, 
  HelpCircle, Compass, ShieldCheck, Award, AlertTriangle, BookOpen
} from 'lucide-react';

interface StageProps {
  onComplete: (stars: number, xp: number) => void;
  onEarnXp?: (amount: number) => void;
}

export const Stage1AlgorithmExplorer: React.FC<StageProps> = ({ onComplete, onEarnXp }) => {
  const [currentPuzzle, setCurrentPuzzle] = useState<number>(1);
  const [showLearningCards, setShowLearningCards] = useState<boolean>(true);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [stars, setStars] = useState<number>(3);
  const [earnedXp, setEarnedXp] = useState<number>(0);

  // Puzzle 1 State: Unlock the Definition
  const targetWords = ['An', 'algorithm', 'is', 'a', 'step-by-step', 'set', 'of', 'instructions', 'for', 'solving', 'a', 'computational', 'problem.'];
  const [availableWords, setAvailableWords] = useState<string[]>([
    'instructions', 'computational', 'An', 'set', 'algorithm', 'problem.', 'is', 'step-by-step', 'for', 'a', 'of', 'a', 'solving'
  ]);
  const [selectedWords, setSelectedWords] = useState<string[]>([]);
  const [p1Feedback, setP1Feedback] = useState<'idle' | 'correct' | 'wrong'>('idle');

  // Puzzle 2 State: Match the Characteristics
  interface CharacteristicPair {
    id: string;
    name: string;
    description: string;
    explanation: string;
  }
  const characteristicsData: CharacteristicPair[] = [
    {
      id: 'finiteness',
      name: 'Finiteness',
      description: 'The algorithm must terminate after a finite number of steps and never loop infinitely.',
      explanation: 'Every algorithm must eventually reach an End/Stop state. Infinite loops are fatal bugs.'
    },
    {
      id: 'definiteness',
      name: 'Definiteness',
      description: 'Each step must be unambiguously and precisely stated with only one clear meaning.',
      explanation: 'Instructions cannot be vague (e.g., "add some numbers" is invalid; "sum = a + b" is definite).'
    },
    {
      id: 'effectiveness',
      name: 'Effectiveness',
      description: 'Every operation must be basic, practical, and executable within a finite amount of time.',
      explanation: 'Steps cannot demand impossible calculations like division by zero or infinite precision.'
    },
    {
      id: 'generality',
      name: 'Generality',
      description: 'The logic must apply to all valid inputs of that problem type, not just one single case.',
      explanation: 'An addition algorithm should add ANY two valid numbers, not just specifically 2 + 3.'
    },
    {
      id: 'io',
      name: 'Input / Output',
      description: 'Accepts zero or more valid inputs and must produce at least one defined output.',
      explanation: 'Computations must yield observable results; an algorithm without output serves no purpose.'
    }
  ];

  const [selectedCharId, setSelectedCharId] = useState<string | null>(null);
  const [selectedDescId, setSelectedDescId] = useState<string | null>(null);
  const [matchedPairs, setMatchedPairs] = useState<string[]>([]);
  const [lastMatchExplanation, setLastMatchExplanation] = useState<string>('');

  // Puzzle 3 State: Identify the Characteristic
  const scenarioQuestions = [
    {
      situation: 'A flight navigation algorithm contains a while loop without an exit condition. The computer hangs and never terminates.',
      violated: 'finiteness',
      options: [
        { id: 'finiteness', label: 'Finiteness' },
        { id: 'generality', label: 'Generality' },
        { id: 'io', label: 'Input / Output' }
      ],
      explanation: 'Because it never terminates in finite steps, Finiteness is violated.'
    },
    {
      situation: 'A cooking robotic algorithm says: "Sprinkle some sugar or whatever spice feels right to you."',
      violated: 'definiteness',
      options: [
        { id: 'definiteness', label: 'Definiteness' },
        { id: 'effectiveness', label: 'Effectiveness' },
        { id: 'finiteness', label: 'Finiteness' }
      ],
      explanation: 'The instruction is vague and subjective rather than clearly and unambiguously defined.'
    },
    {
      situation: 'Step 4 of a calculation algorithm states: "Divide number N by 0 and store the result."',
      violated: 'effectiveness',
      options: [
        { id: 'generality', label: 'Generality' },
        { id: 'effectiveness', label: 'Effectiveness' },
        { id: 'definiteness', label: 'Definiteness' }
      ],
      explanation: 'Division by zero is mathematically undefined and cannot be practically executed.'
    },
    {
      situation: 'A student writes a program that correctly multiplies 4 × 5 = 20, but crashes when given 7 × 8.',
      violated: 'generality',
      options: [
        { id: 'generality', label: 'Generality' },
        { id: 'io', label: 'Input / Output' },
        { id: 'finiteness', label: 'Finiteness' }
      ],
      explanation: 'An algorithm must solve all general problems of that type, not just a hardcoded instance.'
    },
    {
      situation: 'An image enhancement algorithm processes 10,000 pixels for 15 seconds, but produces no image and displays nothing.',
      violated: 'io',
      options: [
        { id: 'io', label: 'Input / Output' },
        { id: 'definiteness', label: 'Definiteness' },
        { id: 'effectiveness', label: 'Effectiveness' }
      ],
      explanation: 'Algorithms must generate at least one observable output representing the result.'
    }
  ];
  const [scenarioIndex, setScenarioIndex] = useState<number>(0);
  const [scenarioFeedback, setScenarioFeedback] = useState<'idle' | 'correct' | 'wrong'>('idle');

  // Puzzle 4 State: Logic Detective
  const [detectiveSelected, setDetectiveSelected] = useState<string | null>(null);
  const [detectiveFeedback, setDetectiveFeedback] = useState<'idle' | 'correct' | 'wrong'>('idle');

  // Helpers
  const addXp = (amount: number) => {
    setEarnedXp(prev => prev + amount);
    if (onEarnXp) onEarnXp(amount);
  };

  // Puzzle 1 Handlers
  const handleWordClick = (word: string, index: number) => {
    setSelectedWords([...selectedWords, word]);
    const nextAvail = [...availableWords];
    nextAvail.splice(index, 1);
    setAvailableWords(nextAvail);
  };

  const handleRemoveSelectedWord = (index: number) => {
    const word = selectedWords[index];
    const nextSel = [...selectedWords];
    nextSel.splice(index, 1);
    setSelectedWords(nextSel);
    setAvailableWords([...availableWords, word]);
  };

  const handleCheckP1 = () => {
    const isCorrect = selectedWords.join(' ') === targetWords.join(' ');
    if (isCorrect) {
      setP1Feedback('correct');
      addXp(50);
      confetti({ particleCount: 30, spread: 60, origin: { y: 0.7 } });
    } else {
      setP1Feedback('wrong');
    }
  };

  const handleResetP1 = () => {
    setAvailableWords(['instructions', 'computational', 'An', 'set', 'algorithm', 'problem.', 'is', 'step-by-step', 'for', 'a', 'of', 'a', 'solving']);
    setSelectedWords([]);
    setP1Feedback('idle');
  };

  // Puzzle 2 Handlers
  const handleCharClick = (id: string) => {
    if (matchedPairs.includes(id)) return;
    setSelectedCharId(id);
    if (selectedDescId) {
      checkP2Match(id, selectedDescId);
    }
  };

  const handleDescClick = (id: string) => {
    if (matchedPairs.includes(id)) return;
    setSelectedDescId(id);
    if (selectedCharId) {
      checkP2Match(selectedCharId, id);
    }
  };

  const checkP2Match = (charId: string, descId: string) => {
    if (charId === descId) {
      const nextMatched = [...matchedPairs, charId];
      setMatchedPairs(nextMatched);
      const matchedItem = characteristicsData.find(c => c.id === charId);
      setLastMatchExplanation(matchedItem?.explanation || 'Great match!');
      addXp(30);
      setSelectedCharId(null);
      setSelectedDescId(null);
      if (nextMatched.length === 5) {
        confetti({ particleCount: 40, spread: 70, origin: { y: 0.6 } });
      }
    } else {
      setLastMatchExplanation('Not quite! Re-read the definition carefully.');
      setSelectedCharId(null);
      setSelectedDescId(null);
    }
  };

  // Puzzle 3 Handlers
  const handleScenarioAnswer = (optionId: string) => {
    const curr = scenarioQuestions[scenarioIndex];
    if (optionId === curr.violated) {
      setScenarioFeedback('correct');
      addXp(25);
      setTimeout(() => {
        if (scenarioIndex + 1 < scenarioQuestions.length) {
          setScenarioIndex(scenarioIndex + 1);
          setScenarioFeedback('idle');
        } else {
          setScenarioFeedback('correct');
        }
      }, 1400);
    } else {
      setScenarioFeedback('wrong');
      setStars(Math.max(1, stars - 1));
    }
  };

  // Puzzle 4 Handlers
  const handleCheckDetective = () => {
    if (detectiveSelected === 'finiteness') {
      setDetectiveFeedback('correct');
      addXp(60);
      confetti({ particleCount: 70, spread: 80, origin: { y: 0.6 } });
      setTimeout(() => {
        onComplete(stars, earnedXp + 60);
      }, 1800);
    } else {
      setDetectiveFeedback('wrong');
      setStars(Math.max(1, stars - 1));
    }
  };

  return (
    <div className="space-y-6">
      {/* Stage Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-[#044E39] via-[#065F46] to-[#0D9488] p-6 text-white shadow-lg relative overflow-hidden">
        <div className="absolute right-0 top-0 w-64 h-64 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-300/20 text-emerald-200 text-xs font-bold uppercase tracking-wider mb-2">
              <Compass className="w-3.5 h-3.5" />
              Stage 1 of 6: Foundations
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Algorithm Explorer
            </h2>
            <p className="text-emerald-100/90 text-xs sm:text-sm mt-1 max-w-xl">
              Master the definition of program design and discover the 5 vital characteristics of all valid algorithms.
            </p>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 bg-black/20 backdrop-blur-md p-2.5 rounded-2xl border border-white/10">
            <button
              onClick={() => setShowLearningCards(!showLearningCards)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/30 hover:bg-emerald-500/50 text-xs font-bold transition-all"
            >
              <BookOpen className="w-4 h-4 text-emerald-300" />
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
          <div className="bg-white rounded-2xl p-5 border border-emerald-100 shadow-sm space-y-2">
            <span className="text-2xl">📋</span>
            <h3 className="font-bold text-navy-900 text-sm">1. Program Design</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Program design is the process of creating a structured plan or set of instructions to solve a computational problem before writing any actual code.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-emerald-100 shadow-sm space-y-2">
            <span className="text-2xl">⚡</span>
            <h3 className="font-bold text-navy-900 text-sm">2. What is an Algorithm?</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              A precise, step-by-step set of instructions written in simple English for solving a specific task. It allows programmers to validate problem logic early.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-emerald-100 shadow-sm space-y-2">
            <span className="text-2xl">🛡️</span>
            <h3 className="font-bold text-navy-900 text-sm">3. The 5 Golden Characteristics</h3>
            <ul className="text-xs text-slate-600 space-y-1">
              <li>• <strong>Finiteness:</strong> Must terminate in finite steps.</li>
              <li>• <strong>Definiteness:</strong> Every step crystal clear.</li>
              <li>• <strong>Effectiveness:</strong> Feasible and practical.</li>
              <li>• <strong>Generality:</strong> Works for all valid inputs.</li>
              <li>• <strong>Input/Output:</strong> Produces defined results.</li>
            </ul>
          </div>
        </div>
      )}

      {/* Hint Alert */}
      {showHint && (
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start gap-3">
          <Lightbulb className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div>
            <span className="font-bold">Stage 1 Clue: </span>
            {currentPuzzle === 1 && "Start with 'An algorithm is a step-by-step set of instructions...'"}
            {currentPuzzle === 2 && 'Connect each characteristic name with its core rule. Finiteness prevents endless execution.'}
            {currentPuzzle === 3 && 'Analyze what goes wrong in each story. Endless loop = Finiteness; Vague words = Definiteness.'}
            {currentPuzzle === 4 && 'Look at Step 3: it jumps backward to Step 1 without any conditional exit!'}
          </div>
        </div>
      )}

      {/* Puzzle Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-3 overflow-x-auto">
        {[
          { id: 1, title: 'Puzzle 1: Unlock Definition', icon: '🔑' },
          { id: 2, title: 'Puzzle 2: Match Characteristics', icon: '🔗' },
          { id: 3, title: 'Puzzle 3: Identify Violations', icon: '🕵️' },
          { id: 4, title: 'Puzzle 4: Logic Detective', icon: '🔍' },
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

      {/* PUZZLE 1: UNLOCK THE DEFINITION */}
      {currentPuzzle === 1 && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          <div className="space-y-1">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-700">Puzzle 1: Word Scramble Challenge</div>
            <h3 className="text-lg sm:text-xl font-extrabold text-navy-950">
              Arrange the Scrambled Words into the True Definition of an Algorithm
            </h3>
            <p className="text-xs text-slate-500">
              Click the words in the correct sequence to build the definition from Unit 1 syllabus.
            </p>
          </div>

          {/* Constructed Sentence Box */}
          <div className="min-h-[90px] p-4 rounded-2xl border-2 border-dashed border-emerald-300 bg-emerald-50/40 flex flex-wrap items-center gap-2">
            {selectedWords.length === 0 ? (
              <span className="text-xs text-slate-400 italic">Click words below to assemble the algorithm definition...</span>
            ) : (
              selectedWords.map((word, idx) => (
                <button
                  key={idx}
                  onClick={() => handleRemoveSelectedWord(idx)}
                  className="px-3 py-1.5 rounded-xl bg-[#047857] text-white font-bold text-xs shadow-xs hover:bg-emerald-700 transition-all flex items-center gap-1.5"
                >
                  <span>{word}</span>
                  <span className="text-emerald-200 text-[10px]">✕</span>
                </button>
              ))
            )}
          </div>

          {/* Available Words Pool */}
          <div className="space-y-2">
            <span className="text-[11px] font-bold uppercase text-slate-400">Available Word Blocks:</span>
            <div className="flex flex-wrap gap-2">
              {availableWords.map((word, idx) => (
                <button
                  key={idx}
                  onClick={() => handleWordClick(word, idx)}
                  className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-emerald-100 text-slate-800 hover:text-emerald-900 border border-slate-200 text-xs font-bold transition-all shadow-xs active:scale-95"
                >
                  {word}
                </button>
              ))}
            </div>
          </div>

          {/* Feedback & Actions */}
          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                onClick={handleCheckP1}
                disabled={selectedWords.length === 0}
                className="px-5 py-2.5 rounded-xl bg-[#047857] hover:bg-emerald-800 disabled:opacity-50 text-white font-bold text-xs shadow-md transition-all flex items-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Validate Definition</span>
              </button>
              <button
                onClick={handleResetP1}
                className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold text-xs transition-all flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>

            {p1Feedback === 'correct' && (
              <div className="p-3 rounded-xl bg-emerald-100 text-emerald-900 font-bold text-xs flex items-center gap-2 animate-in fade-in">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Perfect! +50 XP Earned. Click Puzzle 2 to continue!</span>
              </div>
            )}
            {p1Feedback === 'wrong' && (
              <div className="p-3 rounded-xl bg-rose-100 text-rose-900 font-bold text-xs flex items-center gap-2 animate-in fade-in">
                <AlertTriangle className="w-4 h-4 text-rose-600" />
                <span>Not quite in the right order yet. Click a word block to remove it or try reset!</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* PUZZLE 2: MATCH THE CHARACTERISTICS */}
      {currentPuzzle === 2 && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          <div className="space-y-1">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-700">Puzzle 2: Characteristic Matcher</div>
            <h3 className="text-lg sm:text-xl font-extrabold text-navy-950">
              Connect Each Characteristic with Its Accurate Definition
            </h3>
            <p className="text-xs text-slate-500">
              Click a characteristic name on the left, then click its corresponding definition on the right.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left: Names */}
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase text-slate-400">Characteristic Name</span>
              {characteristicsData.map((item) => {
                const isMatched = matchedPairs.includes(item.id);
                const isSelected = selectedCharId === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleCharClick(item.id)}
                    disabled={isMatched}
                    className={`w-full text-left p-4 rounded-2xl border font-bold text-xs transition-all flex items-center justify-between ${
                      isMatched
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-800 opacity-80 cursor-default'
                        : isSelected
                        ? 'bg-emerald-600 text-white border-emerald-700 shadow-md scale-[1.02]'
                        : 'bg-white hover:bg-slate-50 border-slate-200 text-navy-900 shadow-xs'
                    }`}
                  >
                    <span>{item.name}</span>
                    {isMatched && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
                  </button>
                );
              })}
            </div>

            {/* Right: Descriptions (Scrambled) */}
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase text-slate-400">Description / Rule</span>
              {[
                characteristicsData[3], // Generality
                characteristicsData[0], // Finiteness
                characteristicsData[4], // I/O
                characteristicsData[1], // Definiteness
                characteristicsData[2], // Effectiveness
              ].map((item) => {
                const isMatched = matchedPairs.includes(item.id);
                const isSelected = selectedDescId === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleDescClick(item.id)}
                    disabled={isMatched}
                    className={`w-full text-left p-4 rounded-2xl border text-xs leading-relaxed transition-all ${
                      isMatched
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-800 opacity-80 cursor-default'
                        : isSelected
                        ? 'bg-emerald-600 text-white border-emerald-700 shadow-md scale-[1.02]'
                        : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-700 shadow-xs'
                    }`}
                  >
                    {item.description}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Explanation Banner */}
          {lastMatchExplanation && (
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-center gap-3">
              <Sparkles className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <span><strong>Concept Note: </strong>{lastMatchExplanation}</span>
            </div>
          )}

          {matchedPairs.length === 5 && (
            <div className="p-4 rounded-2xl bg-emerald-600 text-white text-xs font-bold flex items-center justify-between">
              <span>All 5 characteristics mastered! (+150 XP total). Continue to Puzzle 3!</span>
              <button
                onClick={() => setCurrentPuzzle(3)}
                className="px-4 py-2 rounded-xl bg-white text-emerald-900 font-extrabold hover:bg-emerald-50 transition-all flex items-center gap-1.5"
              >
                <span>Next Puzzle</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* PUZZLE 3: IDENTIFY THE CHARACTERISTIC VIOLATION */}
      {currentPuzzle === 3 && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-700">Puzzle 3: Real-World Scenario Inspector</div>
              <h3 className="text-lg sm:text-xl font-extrabold text-navy-950">
                Which Algorithm Characteristic is Violated?
              </h3>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
              Case {scenarioIndex + 1} of {scenarioQuestions.length}
            </span>
          </div>

          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <span className="text-[11px] font-bold uppercase text-slate-400">Situation Brief:</span>
            <p className="text-sm font-semibold text-navy-900 leading-relaxed">
              "{scenarioQuestions[scenarioIndex].situation}"
            </p>
          </div>

          <div className="space-y-2">
            <span className="text-xs font-bold uppercase text-slate-400">Select the Broken Characteristic:</span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {scenarioQuestions[scenarioIndex].options.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => handleScenarioAnswer(opt.id)}
                  className="p-4 rounded-2xl border border-slate-200 bg-white hover:border-emerald-500 hover:bg-emerald-50/50 text-slate-800 font-bold text-xs transition-all shadow-xs text-center active:scale-95"
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {scenarioFeedback === 'correct' && (
            <div className="p-4 rounded-2xl bg-emerald-100 border border-emerald-200 text-emerald-900 text-xs font-bold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <span>Correct! {scenarioQuestions[scenarioIndex].explanation}</span>
            </div>
          )}
          {scenarioFeedback === 'wrong' && (
            <div className="p-4 rounded-2xl bg-rose-100 border border-rose-200 text-rose-900 text-xs font-bold flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-600 flex-shrink-0" />
              <span>Incorrect choice. Review the 5 characteristics in the study guide above and try again!</span>
            </div>
          )}

          {scenarioIndex === scenarioQuestions.length - 1 && scenarioFeedback === 'correct' && (
            <div className="pt-4 flex justify-end">
              <button
                onClick={() => setCurrentPuzzle(4)}
                className="px-5 py-2.5 rounded-xl bg-[#047857] hover:bg-emerald-800 text-white font-bold text-xs shadow-md transition-all flex items-center gap-2"
              >
                <span>Proceed to Final Logic Detective</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* PUZZLE 4: LOGIC DETECTIVE */}
      {currentPuzzle === 4 && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          <div className="space-y-1">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-700">Puzzle 4: The Logic Detective Case</div>
            <h3 className="text-lg sm:text-xl font-extrabold text-navy-950">
              Inspect the Algorithm and Diagnose the Critical Flaw
            </h3>
            <p className="text-xs text-slate-500">
              Examine the line-by-line algorithm below. One vital rule from your syllabus is violated.
            </p>
          </div>

          {/* Algorithm Code Box */}
          <div className="p-5 rounded-2xl bg-[#0B1528] text-white font-mono text-xs space-y-1.5 shadow-md border border-slate-700">
            <div className="text-slate-400 font-bold mb-2">// Algorithm: Read and Print X</div>
            <div className="text-emerald-400">Step 1: Start</div>
            <div className="text-cyan-300">Step 2: Read number X</div>
            <div className="text-amber-400 font-bold bg-amber-400/10 px-2 py-1 rounded border border-amber-400/30">
              Step 3: Go back to Step 1 &nbsp;&nbsp;&nbsp;&nbsp;&lt;-- Inspect this step!
            </div>
            <div className="text-cyan-300">Step 4: Display X</div>
            <div className="text-emerald-400">Step 5: Stop</div>
          </div>

          <div className="space-y-3">
            <span className="text-xs font-bold uppercase text-slate-500">Select the Correct Diagnosis:</span>
            {[
              {
                id: 'finiteness',
                title: 'Finiteness is Violated',
                desc: 'Step 3 unconditionally jumps backward to Step 1, creating an infinite loop that can never reach Step 5 (Stop).'
              },
              {
                id: 'io',
                title: 'Input / Output is Violated',
                desc: 'The algorithm takes too many inputs and produces negative outputs.'
              },
              {
                id: 'definiteness',
                title: 'Definiteness is Violated',
                desc: 'The word "Read" is not an allowed mathematical term.'
              },
              {
                id: 'generality',
                title: 'Generality is Violated',
                desc: 'The algorithm only works when X is an odd number.'
              }
            ].map((option) => (
              <div
                key={option.id}
                onClick={() => setDetectiveSelected(option.id)}
                className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                  detectiveSelected === option.id
                    ? 'border-emerald-600 bg-emerald-50/60 shadow-sm'
                    : 'border-slate-200 hover:border-slate-300 bg-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="detective"
                    checked={detectiveSelected === option.id}
                    onChange={() => setDetectiveSelected(option.id)}
                    className="accent-emerald-600"
                  />
                  <div>
                    <h4 className="font-extrabold text-navy-950 text-xs">{option.title}</h4>
                    <p className="text-xs text-slate-500 mt-0.5">{option.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            <button
              onClick={handleCheckDetective}
              disabled={!detectiveSelected}
              className="px-6 py-3 rounded-xl bg-[#047857] hover:bg-emerald-800 disabled:opacity-50 text-white font-extrabold text-xs shadow-md transition-all flex items-center gap-2"
            >
              <Award className="w-4 h-4" />
              <span>Submit Verdict & Complete Stage 1</span>
            </button>

            {detectiveFeedback === 'correct' && (
              <div className="p-3 rounded-xl bg-emerald-100 text-emerald-900 font-bold text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Brilliant deduction! Stage 1 Complete. Awarding Algorithm Explorer Badge!</span>
              </div>
            )}
            {detectiveFeedback === 'wrong' && (
              <div className="p-3 rounded-xl bg-rose-100 text-rose-900 font-bold text-xs flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-600" />
                <span>Incorrect deduction. Think about what happens when the computer executes Step 3!</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
