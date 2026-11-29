import React, { useState } from 'react';
import { Calculator, CheckCircle2, XCircle, RotateCcw, Sparkles, Award, Flame, ShoppingBag, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';

interface CalculatorChallengeGameProps {
  onGameCompleted?: (xp: number) => void;
}

type TabMode = 'game' | 'shopping_sim';

interface ChallengeItem {
  id: number;
  num1: number;
  num2: number;
  op: '+' | '-' | '*' | '/' | '%';
  expected: number;
  explanation: string;
}

const GENERATE_CHALLENGES: ChallengeItem[] = [
  {
    id: 1,
    num1: 100,
    num2: 30,
    op: '-',
    expected: 70,
    explanation: '₹100 - ₹30 = ₹70. Subtraction calculates the remaining balance after shopping!'
  },
  {
    id: 2,
    num1: 15,
    num2: 4,
    op: '*',
    expected: 60,
    explanation: '15 * 4 = 60. Multiplication computes total cost for 4 items priced ₹15 each.'
  },
  {
    id: 3,
    num1: 17,
    num2: 5,
    op: '/',
    expected: 3,
    explanation: '17 / 5 = 3 in C++ integer division! Fractional part 0.4 is completely discarded (truncated towards zero).'
  },
  {
    id: 4,
    num1: 17,
    num2: 5,
    op: '%',
    expected: 2,
    explanation: '17 % 5 = 2. Modulus calculates the integer remainder: 17 = (5 * 3) + 2.'
  },
  {
    id: 5,
    num1: 45,
    num2: 55,
    op: '+',
    expected: 100,
    explanation: '45 + 55 = 100. Addition computes the sum of two integer values.'
  },
  {
    id: 6,
    num1: 28,
    num2: 7,
    op: '%',
    expected: 0,
    explanation: '28 % 7 = 0. Since 28 is perfectly divisible by 7, the remainder is 0!'
  }
];

export const CalculatorChallengeGame: React.FC<CalculatorChallengeGameProps> = ({ onGameCompleted }) => {
  const [tab, setTab] = useState<TabMode>('game');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [selectedOp, setSelectedOp] = useState<'+' | '-' | '*' | '/' | '%' | null>(null);
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  // Shopping Simulator State
  const [walletBalance, setWalletBalance] = useState(100);
  const [itemPrice, setItemPrice] = useState(30);
  const [itemQuantity, setItemQuantity] = useState(1);
  const [simFeedback, setSimFeedback] = useState<string | null>(null);

  const currentChallenge = GENERATE_CHALLENGES[currentIndex];

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userAnswer.trim()) return;

    const parsed = parseInt(userAnswer.trim(), 10);
    const isCorrect = parsed === currentChallenge.expected;

    if (isCorrect) {
      const addedXp = 25 + streak * 5;
      setScore(prev => prev + addedXp);
      setStreak(prev => prev + 1);
      setFeedback({
        isCorrect: true,
        message: `Correct! ${currentChallenge.num1} ${currentChallenge.op} ${currentChallenge.num2} = ${currentChallenge.expected}. ${currentChallenge.explanation}`
      });
      confetti({ particleCount: 30, spread: 60, origin: { y: 0.8 } });
    } else {
      setStreak(0);
      setFeedback({
        isCorrect: false,
        message: `Incorrect. You answered ${parsed}, but expected ${currentChallenge.expected}. Note: ${currentChallenge.explanation}`
      });
    }
  };

  const handleNext = () => {
    setUserAnswer('');
    setSelectedOp(null);
    setFeedback(null);

    if (currentIndex < GENERATE_CHALLENGES.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setIsCompleted(true);
      if (onGameCompleted) {
        onGameCompleted(score + 50);
      }
      confetti({ particleCount: 80, spread: 90, origin: { y: 0.6 } });
    }
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setUserAnswer('');
    setSelectedOp(null);
    setFeedback(null);
    setScore(0);
    setStreak(0);
    setIsCompleted(false);
  };

  const handleSimCalculate = () => {
    const totalCost = itemPrice * itemQuantity;
    if (totalCost > walletBalance) {
      setSimFeedback(`❌ Insufficient funds! Total cost ₹${totalCost} exceeds wallet balance ₹${walletBalance}.`);
    } else {
      const remaining = walletBalance - totalCost;
      setSimFeedback(`✅ Transaction Successful!\n• Total Cost: ₹${itemPrice} * ${itemQuantity} = ₹${totalCost}\n• Remaining Balance: ₹${walletBalance} - ₹${totalCost} = ₹${remaining}`);
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6 shadow-xl space-y-5 text-white">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-teal-500/20 border border-teal-500/40 flex items-center justify-center text-teal-400">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-base text-slate-100 flex items-center gap-2">
              Stage 1: Number Ninja — Calculator Challenge
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-teal-500/20 text-teal-300 font-mono">
                Round {currentIndex + 1}/{GENERATE_CHALLENGES.length}
              </span>
            </h3>
            <p className="text-xs text-slate-400">Master arithmetic operations (+, -, *, /, %) with integer truncation & modulus rules.</p>
          </div>
        </div>

        {/* Mode Switcher */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setTab('game')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              tab === 'game' ? 'bg-teal-500 text-slate-950 font-bold' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            🎮 Speed Challenge
          </button>
          <button
            onClick={() => setTab('shopping_sim')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              tab === 'shopping_sim' ? 'bg-teal-500 text-slate-950 font-bold' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            🛍️ Shopping Sim
          </button>
        </div>
      </div>

      {/* Main Game Mode */}
      {tab === 'game' ? (
        !isCompleted ? (
          <div className="space-y-5">
            {/* Stats Row */}
            <div className="flex items-center justify-between text-xs px-3 py-2 rounded-xl bg-slate-950 border border-slate-800">
              <div className="flex items-center gap-4">
                <span className="text-slate-400">Score: <strong className="text-teal-400 font-mono text-sm">{score} XP</strong></span>
                <span className="flex items-center gap-1 text-slate-400">
                  <Flame className="w-3.5 h-3.5 text-amber-400" />
                  Streak: <strong className="text-amber-400 font-mono text-sm">{streak}</strong>
                </span>
              </div>
              <span className="text-slate-400">Difficulty: <span className="text-emerald-400 font-bold">Progressive</span></span>
            </div>

            {/* Arithmetic Expression Card */}
            <div className="p-6 rounded-2xl bg-gradient-to-b from-slate-950 to-slate-900 border border-slate-800 text-center space-y-4">
              <div className="text-xs font-mono text-teal-400 font-semibold tracking-wider uppercase">
                Evaluate C++ Integer Expression
              </div>

              <div className="flex items-center justify-center gap-4 font-mono text-3xl sm:text-4xl font-extrabold text-slate-100">
                <span className="px-4 py-2 rounded-xl bg-slate-800/80 border border-slate-700">{currentChallenge.num1}</span>
                <span className="px-3 py-2 rounded-xl bg-teal-500/20 text-teal-300 border border-teal-500/40">
                  {currentChallenge.op}
                </span>
                <span className="px-4 py-2 rounded-xl bg-slate-800/80 border border-slate-700">{currentChallenge.num2}</span>
                <span className="text-slate-500">=</span>
                <span className="text-teal-400">?</span>
              </div>

              {/* Operator explanation pill */}
              <div className="inline-block px-3 py-1 rounded-full bg-slate-800/60 text-slate-300 text-xs font-medium">
                {currentChallenge.op === '/' && '⚠️ Note: Integer division discards any decimal fraction!'}
                {currentChallenge.op === '%' && '💡 Modulus returns the remainder of integer division!'}
                {currentChallenge.op === '*' && 'Multiplication multiplies both numbers.'}
                {currentChallenge.op === '-' && 'Subtraction subtracts second number from first.'}
                {currentChallenge.op === '+' && 'Addition calculates the sum.'}
              </div>
            </div>

            {/* Input Form */}
            {!feedback ? (
              <form onSubmit={handleVerify} className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <input
                  type="number"
                  value={userAnswer}
                  onChange={e => setUserAnswer(e.target.value)}
                  placeholder="Type integer answer..."
                  autoFocus
                  className="w-full sm:w-64 px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 focus:border-teal-400 focus:outline-none text-center font-mono text-lg font-bold text-slate-100"
                />
                <button
                  type="submit"
                  disabled={!userAnswer.trim()}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-teal-500 hover:bg-teal-400 disabled:opacity-50 text-slate-950 font-bold transition-all shadow-lg shadow-teal-500/20"
                >
                  Verify Answer
                </button>
              </form>
            ) : (
              <div className="space-y-4">
                <div className={`p-4 rounded-xl border flex items-start gap-3 ${
                  feedback.isCorrect ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300' : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
                }`}>
                  {feedback.isCorrect ? <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" /> : <XCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />}
                  <div className="text-sm">
                    <p className="font-bold">{feedback.isCorrect ? 'Outstanding!' : 'Keep Learning'}</p>
                    <p className="text-xs mt-1 text-slate-300">{feedback.message}</p>
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    onClick={handleNext}
                    className="px-6 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold flex items-center gap-2 transition-all"
                  >
                    <span>{currentIndex < GENERATE_CHALLENGES.length - 1 ? 'Next Challenge' : 'Complete Stage'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          /* Victory Screen */
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-teal-500/20 border border-teal-500/40 text-teal-400 flex items-center justify-center mx-auto">
              <Award className="w-8 h-8" />
            </div>
            <h4 className="text-xl font-extrabold text-slate-100">Number Ninja Completed!</h4>
            <p className="text-sm text-slate-300 max-w-md mx-auto">
              You mastered all 5 C++ arithmetic operators (+, -, *, /, %) with integer truncation and modulus logic!
            </p>
            <div className="text-teal-400 font-mono font-bold text-lg">+{score + 50} Total XP Awarded</div>
            <button
              onClick={handleReset}
              className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold inline-flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Play Again</span>
            </button>
          </div>
        )
      ) : (
        /* Real-Life Shopping Simulator */
        <div className="space-y-5">
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
            <h4 className="font-bold text-sm text-slate-200 flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-teal-400" />
              Real-Life Real World Shopping Calculator Example
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Suppose you start with ₹100 in your wallet and buy notebooks costing ₹30 each. 
              Experiment with values below to observe how C++ operators calculate total cost and remaining balance!
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div>
                <label className="text-[11px] font-mono text-slate-400 block mb-1">Wallet (int money):</label>
                <input
                  type="number"
                  value={walletBalance}
                  onChange={e => setWalletBalance(Math.max(0, parseInt(e.target.value) || 0))}
                  className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 font-mono text-sm text-slate-100 focus:outline-none focus:border-teal-400"
                />
              </div>

              <div>
                <label className="text-[11px] font-mono text-slate-400 block mb-1">Item Price (int price):</label>
                <input
                  type="number"
                  value={itemPrice}
                  onChange={e => setItemPrice(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 font-mono text-sm text-slate-100 focus:outline-none focus:border-teal-400"
                />
              </div>

              <div>
                <label className="text-[11px] font-mono text-slate-400 block mb-1">Quantity (int qty):</label>
                <input
                  type="number"
                  value={itemQuantity}
                  onChange={e => setItemQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 font-mono text-sm text-slate-100 focus:outline-none focus:border-teal-400"
                />
              </div>
            </div>

            <button
              onClick={handleSimCalculate}
              className="w-full mt-2 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs transition-all shadow-md"
            >
              Simulate C++ Calculation
            </button>
          </div>

          {simFeedback && (
            <div className="p-4 rounded-xl bg-slate-950 border border-teal-500/30 text-xs font-mono text-slate-200 whitespace-pre-line leading-relaxed">
              {simFeedback}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
