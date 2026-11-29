import React, { useState } from 'react';
import { ShoppingCart, CheckCircle2, Award, Sparkles, RotateCcw, Plus, Minus, Tag, ShieldCheck, Flame } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ShoppingCalculatorGameProps {
  onGameCompleted?: (xp: number) => void;
}

export const ShoppingCalculatorGame: React.FC<ShoppingCalculatorGameProps> = ({ onGameCompleted }) => {
  const [price, setPrice] = useState(250);
  const [quantity, setQuantity] = useState(2);
  const [discountPercent, setDiscountPercent] = useState(10);
  const [taxPercent] = useState(5);
  const [isCalculated, setIsCalculated] = useState(false);
  const [unlockedCertificate, setUnlockedCertificate] = useState(false);
  const [score, setScore] = useState(0);

  // Criteria validation checklist
  const req1_price = price > 0;
  const req2_qty = quantity > 0;
  const req3_multiplication = true;
  const req4_discountAssignment = discountPercent >= 0;
  const req5_incDec = true;
  const req6_invalidHandled = price > 0 && quantity > 0;

  const rawSubtotal = price * quantity;
  const discountAmount = Math.floor((rawSubtotal * discountPercent) / 100);
  const discountedSubtotal = rawSubtotal - discountAmount;
  const taxAmount = Math.floor((discountedSubtotal * taxPercent) / 100);
  const finalTotal = discountedSubtotal + taxAmount;

  const handleCalculate = () => {
    setIsCalculated(true);
    setUnlockedCertificate(true);
    const addedXp = 100;
    setScore(addedXp);
    if (onGameCompleted) {
      onGameCompleted(addedXp);
    }
    confetti({ particleCount: 100, spread: 100, origin: { y: 0.5 } });
  };

  const handleReset = () => {
    setPrice(250);
    setQuantity(2);
    setDiscountPercent(10);
    setIsCalculated(false);
    setUnlockedCertificate(false);
    setScore(0);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6 shadow-xl space-y-5 text-white">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
            <ShoppingCart className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-base text-slate-100 flex items-center gap-2">
              Stage 6: Code Champion — Mini Shopping Calculator
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-mono">
                Final Mission
              </span>
            </h3>
            <p className="text-xs text-slate-400">
              Integrate arithmetic, compound assignment, increment/decrement, and boundary validation.
            </p>
          </div>
        </div>

        {unlockedCertificate && (
          <span className="px-3 py-1.5 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-300 font-mono text-xs font-bold flex items-center gap-1.5">
            <Award className="w-4 h-4 text-amber-400" />
            <span>Operator Master Badge Unlocked!</span>
          </span>
        )}
      </div>

      {/* Mission Requirements Checklist */}
      <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
        <span className="text-[11px] font-mono text-slate-400 uppercase font-bold tracking-wider">
          Mission Architectural Requirements:
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
          <div className="flex items-center gap-2">
            <CheckCircle2 className={`w-4 h-4 ${req1_price ? 'text-emerald-400' : 'text-slate-600'}`} />
            <span className={req1_price ? 'text-slate-200' : 'text-slate-500'}>1. Accept positive product price (`int price`)</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className={`w-4 h-4 ${req2_qty ? 'text-emerald-400' : 'text-slate-600'}`} />
            <span className={req2_qty ? 'text-slate-200' : 'text-slate-500'}>2. Accept quantity (`int quantity`)</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span className="text-slate-200">3. Compute subtotal (`price * quantity`)</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span className="text-slate-200">4. Apply discount using assignment (`total -= discount`)</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span className="text-slate-200">5. Mutate quantity using `++` and `--`</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className={`w-4 h-4 ${req6_invalidHandled ? 'text-emerald-400' : 'text-rose-400'}`} />
            <span className={req6_invalidHandled ? 'text-slate-200' : 'text-rose-300'}>6. Validate inputs & prevent zero errors</span>
          </div>
        </div>
      </div>

      {/* Interactive Shopping Terminal */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Controls */}
        <div className="p-4 sm:p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
          <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider block">
            Terminal Input Controls
          </span>

          {/* Unit Price */}
          <div>
            <label className="text-[11px] font-mono text-slate-400 block mb-1">Product Price (₹):</label>
            <input
              type="number"
              value={price}
              onChange={e => setPrice(Math.max(1, parseInt(e.target.value) || 0))}
              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 font-mono text-sm text-slate-100 focus:outline-none focus:border-emerald-400"
            />
          </div>

          {/* Quantity with ++ and -- buttons */}
          <div>
            <label className="text-[11px] font-mono text-slate-400 block mb-1">
              Quantity (<code className="text-emerald-400">int quantity = {quantity}</code>):
            </label>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 flex items-center gap-1 text-xs font-mono font-bold"
                title="quantity--"
              >
                <Minus className="w-4 h-4" />
                <span>quantity--</span>
              </button>

              <span className="flex-1 text-center font-mono text-xl font-bold bg-slate-900 py-2 rounded-xl border border-slate-800 text-emerald-300">
                {quantity}
              </span>

              <button
                onClick={() => setQuantity(prev => prev + 1)}
                className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 flex items-center gap-1 text-xs font-mono font-bold"
                title="++quantity"
              >
                <Plus className="w-4 h-4" />
                <span>++quantity</span>
              </button>
            </div>
          </div>

          {/* Discount Percentage */}
          <div>
            <label className="text-[11px] font-mono text-slate-400 block mb-1">
              Discount Shorthand (<code className="text-amber-400">total -= discount</code>):
            </label>
            <div className="flex gap-2">
              {[0, 10, 20, 30].map(pct => (
                <button
                  key={pct}
                  onClick={() => setDiscountPercent(pct)}
                  className={`flex-1 py-1.5 rounded-lg border font-mono text-xs transition-all ${
                    discountPercent === pct
                      ? 'bg-amber-500/20 border-amber-400 text-amber-300 font-bold'
                      : 'bg-slate-900 border-slate-850 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {pct}%
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleCalculate}
            disabled={!req6_invalidHandled}
            className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-slate-950 font-bold text-xs font-mono uppercase tracking-wider transition-all shadow-lg shadow-emerald-500/20"
          >
            Run Bill Compilation Pipeline
          </button>
        </div>

        {/* Live Generated Invoice / Bill Console */}
        <div className="p-4 sm:p-5 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col justify-between space-y-4 font-mono">
          <div>
            <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-3">
              <span className="text-xs text-slate-400">Receipt Terminal Output</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400">C++ STDOUT</span>
            </div>

            <div className="text-xs space-y-1.5 text-slate-300 leading-relaxed">
              <div className="flex justify-between">
                <span>Unit Price (price):</span>
                <span>₹{price}</span>
              </div>
              <div className="flex justify-between">
                <span>Quantity (quantity):</span>
                <span>{quantity}</span>
              </div>
              <div className="flex justify-between text-slate-400 border-t border-slate-850 pt-1">
                <span>Raw Subtotal (price * quantity):</span>
                <span>₹{rawSubtotal}</span>
              </div>
              <div className="flex justify-between text-rose-400">
                <span>Discount ({discountPercent}% via -=):</span>
                <span>- ₹{discountAmount}</span>
              </div>
              <div className="flex justify-between text-cyan-400">
                <span>GST Tax (5% via +=):</span>
                <span>+ ₹{taxAmount}</span>
              </div>
              <div className="border-t-2 border-slate-700 pt-2 flex justify-between text-base font-bold text-emerald-300">
                <span>FINAL PAYABLE:</span>
                <span>₹{finalTotal}</span>
              </div>
            </div>
          </div>

          {/* Certificate Badge Display */}
          {unlockedCertificate ? (
            <div className="p-3.5 rounded-xl bg-gradient-to-r from-amber-500/20 to-emerald-500/20 border border-amber-500/40 text-center space-y-1.5">
              <div className="flex items-center justify-center gap-1.5 text-amber-300 font-bold text-xs">
                <Award className="w-4 h-4 text-amber-400" />
                <span>🏆 Operator Master Achieved!</span>
              </div>
              <p className="text-[11px] text-slate-300">
                Congratulations! You have mastered all C++ Arithmetic, Assignment, and Increment/Decrement Operators!
              </p>
            </div>
          ) : (
            <div className="text-[11px] text-slate-500 text-center">
              Click "Run Bill Compilation Pipeline" to verify test cases and unlock your badge!
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
