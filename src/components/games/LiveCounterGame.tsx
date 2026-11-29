import React, { useState } from 'react';
import { Gauge, CheckCircle2, RotateCcw, Award, Flame, ArrowUp, ArrowDown, ThumbsUp, Sparkles, Terminal } from 'lucide-react';
import confetti from 'canvas-confetti';

interface LiveCounterGameProps {
  onGameCompleted?: (xp: number) => void;
}

export const LiveCounterGame: React.FC<LiveCounterGameProps> = ({ onGameCompleted }) => {
  const [counter, setCounter] = useState(10);
  const [statement, setStatement] = useState('int score = 10;');
  const [returnedVal, setReturnedVal] = useState<number | null>(null);
  const [history, setHistory] = useState<{ op: string; expr: string; before: number; returned: number; after: number }[]>([]);
  const [target] = useState(25);
  const [score, setScore] = useState(0);
  const [targetReached, setTargetReached] = useState(false);

  // Voting counter simulator
  const [votes, setVotes] = useState(100);
  const [voteLog, setVoteLog] = useState<string[]>(['int votes = 100; // poll initialized']);

  const executeCounterOp = (type: 'pre_inc' | 'post_inc' | 'pre_dec' | 'post_dec') => {
    const before = counter;
    let after = counter;
    let returned = counter;
    let expr = '';

    switch (type) {
      case 'pre_inc':
        after = before + 1;
        returned = after; // ++score increments FIRST, then returns new value
        expr = 'int result = ++score;';
        break;
      case 'post_inc':
        after = before + 1;
        returned = before; // score++ returns OLD value first, then increments
        expr = 'int result = score++;';
        break;
      case 'pre_dec':
        after = before - 1;
        returned = after; // --score decrements FIRST, then returns new value
        expr = 'int result = --score;';
        break;
      case 'post_dec':
        after = before - 1;
        returned = before; // score-- returns OLD value first, then decrements
        expr = 'int result = score--;';
        break;
    }

    setCounter(after);
    setStatement(expr);
    setReturnedVal(returned);
    setHistory(prev => [{ op: type, expr, before, returned, after }, ...prev.slice(0, 4)]);

    // Check target achievement
    if (after === target && !targetReached) {
      setTargetReached(true);
      const earned = 75;
      setScore(prev => prev + earned);
      if (onGameCompleted) {
        onGameCompleted(earned);
      }
      confetti({ particleCount: 75, spread: 80, origin: { y: 0.6 } });
    }
  };

  const handleReset = () => {
    setCounter(10);
    setStatement('int score = 10;');
    setReturnedVal(null);
    setHistory([]);
    setTargetReached(false);
  };

  const handleVote = (type: 'up' | 'down') => {
    if (type === 'up') {
      const nextVotes = votes + 1;
      setVotes(nextVotes);
      setVoteLog(prev => [`votes++; // vote recorded, total = ${nextVotes}`, ...prev.slice(0, 3)]);
    } else {
      const nextVotes = votes - 1;
      setVotes(nextVotes);
      setVoteLog(prev => [`votes--; // vote retracted, total = ${nextVotes}`, ...prev.slice(0, 3)]);
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6 shadow-xl space-y-5 text-white">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
            <Gauge className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-base text-slate-100 flex items-center gap-2">
              Stage 3: Counter Wizard — Live Counter Challenge
            </h3>
            <p className="text-xs text-slate-400">
              Observe memory mutations vs evaluated expression return values in real-time.
            </p>
          </div>
        </div>

        <button
          onClick={handleReset}
          className="self-end sm:self-center px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold flex items-center gap-1.5"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>

      {/* Target Mission Banner */}
      <div className="p-3.5 rounded-xl bg-gradient-to-r from-cyan-950/40 to-slate-950 border border-cyan-500/30 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs">
          <span className="text-lg">🎯</span>
          <div>
            <span className="font-bold text-cyan-300">Target Mission: </span>
            <span className="text-slate-300">Manipulate the counter to hit exactly <strong className="text-cyan-400 font-mono text-sm">{target}</strong>!</span>
          </div>
        </div>
        {targetReached ? (
          <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 font-bold text-xs flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" /> Mission Accomplished!
          </span>
        ) : (
          <span className="text-xs font-mono text-slate-400">Current: {counter}</span>
        )}
      </div>

      {/* Live Variable & Memory Slot */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Variable In Memory */}
        <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 text-center space-y-2">
          <span className="text-[11px] font-mono uppercase text-slate-400 tracking-wider">RAM Variable Slot (score)</span>
          <div className="text-5xl font-black font-mono text-cyan-400">
            {counter}
          </div>
          <span className="text-xs text-slate-400 block font-mono">
            Location: 0x7ffd98b4c
          </span>
        </div>

        {/* Expression Evaluation Result */}
        <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 text-center space-y-2">
          <span className="text-[11px] font-mono uppercase text-slate-400 tracking-wider">Expression Return Value (result)</span>
          <div className="text-5xl font-black font-mono text-amber-400">
            {returnedVal !== null ? returnedVal : '--'}
          </div>
          <span className="text-xs text-slate-400 block font-mono">
            {statement}
          </span>
        </div>
      </div>

      {/* Interactive Operator Buttons */}
      <div className="space-y-2">
        <span className="text-[11px] font-mono text-slate-400 uppercase font-bold px-1">
          Select C++ Operator to Fire:
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {/* Pre-increment */}
          <button
            onClick={() => executeCounterOp('pre_inc')}
            className="p-3.5 rounded-xl bg-slate-950 hover:bg-slate-850 border border-slate-800 hover:border-cyan-500/40 text-left transition-all group"
          >
            <div className="flex items-center justify-between mb-1">
              <span className="font-mono text-sm font-bold text-cyan-400">++score</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-bold">PRE</span>
            </div>
            <p className="text-[11px] text-slate-400 group-hover:text-slate-300">
              Increments first (to {counter + 1}), then evaluates to {counter + 1}.
            </p>
          </button>

          {/* Post-increment */}
          <button
            onClick={() => executeCounterOp('post_inc')}
            className="p-3.5 rounded-xl bg-slate-950 hover:bg-slate-850 border border-slate-800 hover:border-teal-500/40 text-left transition-all group"
          >
            <div className="flex items-center justify-between mb-1">
              <span className="font-mono text-sm font-bold text-teal-400">score++</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-teal-500/20 text-teal-300 font-bold">POST</span>
            </div>
            <p className="text-[11px] text-slate-400 group-hover:text-slate-300">
              Evaluates to current {counter}, then increments to {counter + 1}.
            </p>
          </button>

          {/* Pre-decrement */}
          <button
            onClick={() => executeCounterOp('pre_dec')}
            className="p-3.5 rounded-xl bg-slate-950 hover:bg-slate-850 border border-slate-800 hover:border-rose-500/40 text-left transition-all group"
          >
            <div className="flex items-center justify-between mb-1">
              <span className="font-mono text-sm font-bold text-rose-400">--score</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 font-bold">PRE</span>
            </div>
            <p className="text-[11px] text-slate-400 group-hover:text-slate-300">
              Decrements first (to {counter - 1}), then evaluates to {counter - 1}.
            </p>
          </button>

          {/* Post-decrement */}
          <button
            onClick={() => executeCounterOp('post_dec')}
            className="p-3.5 rounded-xl bg-slate-950 hover:bg-slate-850 border border-slate-800 hover:border-amber-500/40 text-left transition-all group"
          >
            <div className="flex items-center justify-between mb-1">
              <span className="font-mono text-sm font-bold text-amber-400">score--</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold">POST</span>
            </div>
            <p className="text-[11px] text-slate-400 group-hover:text-slate-300">
              Evaluates to current {counter}, then decrements to {counter - 1}.
            </p>
          </button>
        </div>
      </div>

      {/* Execution Log Table */}
      {history.length > 0 && (
        <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
          <span className="text-[11px] font-mono text-slate-400 uppercase font-bold">
            Step-by-Step Operator Mutation Trace:
          </span>
          <div className="space-y-1.5">
            {history.map((step, idx) => (
              <div key={idx} className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono flex flex-wrap items-center justify-between gap-2">
                <span className="text-slate-300 font-bold">{step.expr}</span>
                <div className="flex items-center gap-3 text-slate-400 text-[11px]">
                  <span>Before: <strong className="text-slate-200">{step.before}</strong></span>
                  <span>Returned: <strong className="text-amber-400">{step.returned}</strong></span>
                  <span>After in RAM: <strong className="text-cyan-400">{step.after}</strong></span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Practical Voting Counter Simulator */}
      <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ThumbsUp className="w-4 h-4 text-cyan-400" />
            <span className="text-xs font-bold text-slate-200">Practical Application: Poll Voting Counter</span>
          </div>
          <span className="font-mono text-xs text-cyan-300 font-bold">int votes = {votes};</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => handleVote('up')}
            className="flex-1 py-2 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 text-xs font-bold font-mono flex items-center justify-center gap-1.5"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span>votes++ (Upvote)</span>
          </button>
          <button
            onClick={() => handleVote('down')}
            className="flex-1 py-2 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 text-rose-300 text-xs font-bold font-mono flex items-center justify-center gap-1.5"
          >
            <ArrowDown className="w-3.5 h-3.5" />
            <span>votes-- (Retract)</span>
          </button>
        </div>

        {voteLog.length > 0 && (
          <div className="text-[11px] font-mono text-slate-400 space-y-1">
            {voteLog.map((log, i) => (
              <div key={i}>› {log}</div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
