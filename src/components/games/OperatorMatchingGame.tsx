import React, { useState } from 'react';
import { Layers, CheckCircle2, XCircle, RotateCcw, Wallet, ArrowRight, Award, Sparkles, Flame } from 'lucide-react';
import confetti from 'canvas-confetti';

interface OperatorMatchingGameProps {
  onGameCompleted?: (xp: number) => void;
}

interface MatchingPair {
  id: string;
  compound: string;
  expanded: string;
  explanation: string;
}

const PAIRS: MatchingPair[] = [
  { id: 'add', compound: 'money += 100;', expanded: 'money = money + 100;', explanation: 'Adds 100 to the current money variable.' },
  { id: 'sub', compound: 'money -= 50;', expanded: 'money = money - 50;', explanation: 'Subtracts 50 from the current money variable.' },
  { id: 'mul', compound: 'money *= 2;', expanded: 'money = money * 2;', explanation: 'Doubles the current value of money.' },
  { id: 'div', compound: 'money /= 4;', expanded: 'money = money / 4;', explanation: 'Divides money by 4 with integer truncation.' },
  { id: 'mod', compound: 'money %= 300;', expanded: 'money = money % 300;', explanation: 'Assigns remainder of money divided by 300.' },
  { id: 'assign', compound: 'money = 500;', expanded: 'money = 500;', explanation: 'Basic assignment sets money to a fresh initial value.' }
];

export const OperatorMatchingGame: React.FC<OperatorMatchingGameProps> = ({ onGameCompleted }) => {
  const [tab, setTab] = useState<'matching' | 'wallet'>('matching');
  const [selectedCompound, setSelectedCompound] = useState<string | null>(null);
  const [selectedExpanded, setSelectedExpanded] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [wrongPair, setWrongPair] = useState<boolean>(false);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);

  // Live Wallet Simulation State
  const [wallet, setWallet] = useState(500);
  const [lastStatement, setLastStatement] = useState('int money = 500;');
  const [history, setHistory] = useState<string[]>(['int money = 500; // initial balance = 500']);

  // Shuffled right column
  const [shuffledExpanded] = useState(() => {
    return [...PAIRS].sort(() => Math.random() - 0.5);
  });

  const handleSelectCompound = (id: string) => {
    if (matchedIds.includes(id)) return;
    setSelectedCompound(id);
    setWrongPair(false);

    if (selectedExpanded) {
      checkMatch(id, selectedExpanded);
    }
  };

  const handleSelectExpanded = (id: string) => {
    if (matchedIds.includes(id)) return;
    setSelectedExpanded(id);
    setWrongPair(false);

    if (selectedCompound) {
      checkMatch(selectedCompound, id);
    }
  };

  const checkMatch = (compoundId: string, expandedId: string) => {
    if (compoundId === expandedId) {
      // Match!
      const newMatched = [...matchedIds, compoundId];
      setMatchedIds(newMatched);
      setSelectedCompound(null);
      setSelectedExpanded(null);
      setStreak(prev => prev + 1);
      const points = 25 + streak * 5;
      setScore(prev => prev + points);
      confetti({ particleCount: 25, spread: 50, origin: { y: 0.8 } });

      if (newMatched.length === PAIRS.length) {
        if (onGameCompleted) {
          onGameCompleted(score + 60);
        }
        confetti({ particleCount: 70, spread: 90, origin: { y: 0.6 } });
      }
    } else {
      // Mismatch
      setWrongPair(true);
      setStreak(0);
      setTimeout(() => {
        setSelectedCompound(null);
        setSelectedExpanded(null);
        setWrongPair(false);
      }, 700);
    }
  };

  const handleReset = () => {
    setMatchedIds([]);
    setSelectedCompound(null);
    setSelectedExpanded(null);
    setScore(0);
    setStreak(0);
  };

  // Wallet actions
  const applyWalletOp = (op: string, amount: number, code: string) => {
    let nextVal = wallet;
    switch (op) {
      case '+=': nextVal += amount; break;
      case '-=': nextVal -= amount; break;
      case '*=': nextVal *= amount; break;
      case '/=': nextVal = Math.floor(nextVal / amount); break;
      case '%=': nextVal %= amount; break;
      case '=': nextVal = amount; break;
    }
    setWallet(nextVal);
    setLastStatement(code);
    setHistory(prev => [code + ` // balance is now ₹${nextVal}`, ...prev.slice(0, 4)]);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6 shadow-xl space-y-5 text-white">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/20 border border-indigo-500/40 flex items-center justify-center text-indigo-400">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-base text-slate-100 flex items-center gap-2">
              Stage 2: Assignment Master — Operator Matching
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 font-mono">
                {matchedIds.length}/{PAIRS.length} Matched
              </span>
            </h3>
            <p className="text-xs text-slate-400">Match compound assignment shorthand expressions with their equivalent longhand forms.</p>
          </div>
        </div>

        {/* Tab switch */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setTab('matching')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              tab === 'matching' ? 'bg-indigo-500 text-slate-950 font-bold' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            🧩 Pair Matcher
          </button>
          <button
            onClick={() => setTab('wallet')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              tab === 'wallet' ? 'bg-indigo-500 text-slate-950 font-bold' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            💳 Wallet Simulator
          </button>
        </div>
      </div>

      {tab === 'matching' ? (
        <div className="space-y-5">
          {/* Stats Bar */}
          <div className="flex items-center justify-between text-xs px-3 py-2 rounded-xl bg-slate-950 border border-slate-800">
            <div className="flex items-center gap-4">
              <span className="text-slate-400">Score: <strong className="text-indigo-400 font-mono text-sm">{score} XP</strong></span>
              <span className="flex items-center gap-1 text-slate-400">
                <Flame className="w-3.5 h-3.5 text-amber-400" />
                Streak: <strong className="text-amber-400 font-mono text-sm">{streak}</strong>
              </span>
            </div>
            {matchedIds.length === PAIRS.length && (
              <span className="text-emerald-400 font-bold flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" /> All Pairs Completed!
              </span>
            )}
          </div>

          {matchedIds.length < PAIRS.length ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Left Column: Shorthand Compound */}
              <div className="space-y-2.5">
                <div className="text-[11px] font-mono font-bold text-slate-400 uppercase tracking-wider px-1">
                  1. Compound Shorthand (Click One)
                </div>
                {PAIRS.map(pair => {
                  const isMatched = matchedIds.includes(pair.id);
                  const isSelected = selectedCompound === pair.id;

                  return (
                    <button
                      key={pair.id}
                      disabled={isMatched}
                      onClick={() => handleSelectCompound(pair.id)}
                      className={`w-full p-3.5 rounded-xl border text-left font-mono text-sm transition-all flex items-center justify-between ${
                        isMatched
                          ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 line-through opacity-60 cursor-not-allowed'
                          : isSelected
                          ? wrongPair
                            ? 'bg-rose-500/20 border-rose-500 text-rose-300 ring-2 ring-rose-500/30'
                            : 'bg-indigo-500/20 border-indigo-400 text-indigo-300 ring-2 ring-indigo-500/30'
                          : 'bg-slate-950 border-slate-800 text-slate-200 hover:border-slate-700 hover:bg-slate-850'
                      }`}
                    >
                      <span>{pair.compound}</span>
                      {isMatched && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                    </button>
                  );
                })}
              </div>

              {/* Right Column: Expanded Full Form */}
              <div className="space-y-2.5">
                <div className="text-[11px] font-mono font-bold text-slate-400 uppercase tracking-wider px-1">
                  2. Equivalent Longhand (Click Match)
                </div>
                {shuffledExpanded.map(pair => {
                  const isMatched = matchedIds.includes(pair.id);
                  const isSelected = selectedExpanded === pair.id;

                  return (
                    <button
                      key={pair.id}
                      disabled={isMatched}
                      onClick={() => handleSelectExpanded(pair.id)}
                      className={`w-full p-3.5 rounded-xl border text-left font-mono text-sm transition-all flex items-center justify-between ${
                        isMatched
                          ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 line-through opacity-60 cursor-not-allowed'
                          : isSelected
                          ? wrongPair
                            ? 'bg-rose-500/20 border-rose-500 text-rose-300 ring-2 ring-rose-500/30'
                            : 'bg-indigo-500/20 border-indigo-400 text-indigo-300 ring-2 ring-indigo-500/30'
                          : 'bg-slate-950 border-slate-800 text-slate-200 hover:border-slate-700 hover:bg-slate-850'
                      }`}
                    >
                      <span>{pair.expanded}</span>
                      {isMatched && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-indigo-500/20 border border-indigo-500/40 text-indigo-400 flex items-center justify-center mx-auto">
                <Award className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-extrabold text-slate-100">Assignment Master Cleared!</h4>
              <p className="text-sm text-slate-300 max-w-md mx-auto">
                You perfectly matched all compound assignment operators (=, +=, -=, *=, /=, %=) with their expanded counterparts!
              </p>
              <div className="text-indigo-400 font-mono font-bold text-lg">+{score + 60} XP Earned</div>
              <button
                onClick={handleReset}
                className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold inline-flex items-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Play Again</span>
              </button>
            </div>
          )}
        </div>
      ) : (
        /* Real-Life Wallet Balance Interactive Simulator */
        <div className="space-y-4">
          <div className="p-5 rounded-2xl bg-gradient-to-r from-indigo-950/60 to-slate-950 border border-indigo-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/20 border border-indigo-500/40 flex items-center justify-center text-indigo-400">
                <Wallet className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs text-slate-400 block font-mono">Current Variable: int money</span>
                <span className="text-3xl font-extrabold font-mono text-indigo-300">₹{wallet}</span>
              </div>
            </div>

            <div className="text-right">
              <span className="text-[11px] text-slate-400 block">Active C++ Statement:</span>
              <code className="text-xs font-mono font-bold text-emerald-400 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800">
                {lastStatement}
              </code>
            </div>
          </div>

          <div className="text-xs text-slate-400">
            Click any compound assignment button below to see the in-memory update step-by-step:
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            <button
              onClick={() => applyWalletOp('+=', 100, 'money += 100;')}
              className="p-3 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-left transition-all"
            >
              <span className="text-xs font-mono text-teal-400 font-bold block">money += 100;</span>
              <span className="text-[11px] text-slate-400">+₹100 (Add bonus)</span>
            </button>

            <button
              onClick={() => applyWalletOp('-=', 50, 'money -= 50;')}
              className="p-3 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-left transition-all"
            >
              <span className="text-xs font-mono text-rose-400 font-bold block">money -= 50;</span>
              <span className="text-[11px] text-slate-400">-₹50 (Spend cash)</span>
            </button>

            <button
              onClick={() => applyWalletOp('*=', 2, 'money *= 2;')}
              className="p-3 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-left transition-all"
            >
              <span className="text-xs font-mono text-amber-400 font-bold block">money *= 2;</span>
              <span className="text-[11px] text-slate-400">* 2 (Double savings)</span>
            </button>

            <button
              onClick={() => applyWalletOp('/=', 2, 'money /= 2;')}
              className="p-3 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-left transition-all"
            >
              <span className="text-xs font-mono text-cyan-400 font-bold block">money /= 2;</span>
              <span className="text-[11px] text-slate-400">/ 2 (Split with friend)</span>
            </button>

            <button
              onClick={() => applyWalletOp('%=', 300, 'money %= 300;')}
              className="p-3 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-left transition-all"
            >
              <span className="text-xs font-mono text-purple-400 font-bold block">money %= 300;</span>
              <span className="text-[11px] text-slate-400">% 300 (Remainder)</span>
            </button>

            <button
              onClick={() => applyWalletOp('=', 500, 'money = 500;')}
              className="p-3 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-left transition-all"
            >
              <span className="text-xs font-mono text-slate-300 font-bold block">money = 500;</span>
              <span className="text-[11px] text-slate-400">Reset to ₹500</span>
            </button>
          </div>

          {/* Statement execution trace */}
          <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5">
            <span className="text-[11px] font-mono text-slate-400 block uppercase font-bold">Execution History:</span>
            {history.map((line, idx) => (
              <div key={idx} className="font-mono text-xs text-slate-300 flex items-center gap-2">
                <span className="text-indigo-400">›</span>
                <code>{line}</code>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
