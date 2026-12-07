import React, { useState, useEffect } from 'react';
import { StageGameConfig } from '@/types';
import confetti from 'canvas-confetti';
import {
  Gamepad2,
  GripVertical,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Clock,
  Sparkles,
  Flame,
  X,
} from 'lucide-react';

interface StageMiniGameProps {
  config: StageGameConfig;
  isAlreadyCompleted?: boolean;
  simpleMode?: boolean;
  onGameCompleted: () => void;
}

export const StageMiniGame: React.FC<StageMiniGameProps> = ({
  config,
  isAlreadyCompleted = false,
  simpleMode = false,
  onGameCompleted,
}) => {
  const [completed, setCompleted] = useState<boolean>(isAlreadyCompleted);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [streak, setStreak] = useState(0);
  const [timeLeft, setTimeLeft] = useState<number>(config.timedSeconds || 0);

  // Sequence / Timeline / Flowchart ordering state (Empty drop slots + Bottom option tray)
  type SequenceItem = NonNullable<StageGameConfig['sequenceItems']>[number];
  const [placedSlots, setPlacedSlots] = useState<Array<SequenceItem | null>>([]);
  const [trayItems, setTrayItems] = useState<SequenceItem[]>([]);
  const [dragPayload, setDragPayload] = useState<{ source: 'tray' | 'slot'; index: number } | null>(null);
  const [dragOverSlot, setDragOverSlot] = useState<number | null>(null);
  const [selectedTrayIndex, setSelectedTrayIndex] = useState<number | null>(null);

  // Matching / Memory Cards state
  const [shuffledRights, setShuffledRights] = useState<Array<{ id: string; text: string }>>([]);
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);

  // Classify state
  const [classifyIdx, setClassifyIdx] = useState(0);

  // Mistake-Finder / Predict-Output state
  const [challengeIdx, setChallengeIdx] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [challengeSubmitted, setChallengeSubmitted] = useState(false);
  const [challengeScore, setChallengeScore] = useState(0);

  const resetGame = () => {
    setFeedback(null);
    setStreak(0);
    setTimeLeft(config.timedSeconds || 0);

    if (config.sequenceItems) {
      const copy = [...config.sequenceItems];
      const shuffled = copy.length > 2 ? [...copy].reverse() : copy;
      setPlacedSlots(new Array(copy.length).fill(null));
      setTrayItems(shuffled);
      setDragPayload(null);
      setDragOverSlot(null);
      setSelectedTrayIndex(null);
    }

    if (config.pairs) {
      setShuffledRights(
        config.pairs
          .map((p) => ({ id: p.id, text: p.right }))
          .sort(() => 0.5 - Math.random())
      );
      setSelectedLeft(null);
      setMatchedIds([]);
    }

    setClassifyIdx(0);
    setChallengeIdx(0);
    setSelectedChoice(null);
    setChallengeSubmitted(false);
    setChallengeScore(0);
  };

  useEffect(() => {
    resetGame();
    setCompleted(isAlreadyCompleted);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [config.title, config.mode, isAlreadyCompleted]);

  // Timed challenge countdown
  useEffect(() => {
    if (!config.timedSeconds || completed || timeLeft <= 0) return;
    const id = window.setInterval(() => {
      setTimeLeft((t) => (t > 0 ? t - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [config.timedSeconds, completed, timeLeft]);

  const markSuccess = (msg: string) => {
    setCompleted(true);
    setFeedback({ ok: true, text: msg });
    confetti({ particleCount: 75, spread: 65, origin: { y: 0.6 } });
    onGameCompleted();
  };

  // ---------------- RENDER: SEQUENCE / TIMELINE / FLOWCHART ----------------
  if (config.mode === 'sequence' || config.mode === 'timeline' || config.mode === 'flowchart-builder') {
    const expected = config.sequenceItems || [];
    const filledCount = placedSlots.filter(Boolean).length;

    const placeFromTrayToSlot = (trayIdx: number, slotIdx: number) => {
      const pickedItem = trayItems[trayIdx];
      if (!pickedItem) return;
      const nextSlots = [...placedSlots];
      const previousInSlot = nextSlots[slotIdx];
      nextSlots[slotIdx] = pickedItem;

      const nextTray = trayItems.filter((_, i) => i !== trayIdx);
      if (previousInSlot) {
        nextTray.push(previousInSlot);
      }
      setPlacedSlots(nextSlots);
      setTrayItems(nextTray);
      setSelectedTrayIndex(null);
      setFeedback(null);
    };

    const moveSlotToSlot = (fromSlot: number, toSlot: number) => {
      if (fromSlot === toSlot) return;
      const nextSlots = [...placedSlots];
      [nextSlots[fromSlot], nextSlots[toSlot]] = [nextSlots[toSlot], nextSlots[fromSlot]];
      setPlacedSlots(nextSlots);
      setFeedback(null);
    };

    const returnSlotToTray = (slotIdx: number) => {
      const item = placedSlots[slotIdx];
      if (!item) return;
      const nextSlots = [...placedSlots];
      nextSlots[slotIdx] = null;
      setPlacedSlots(nextSlots);
      setTrayItems((prev) => [...prev, item]);
      setFeedback(null);
    };

    const handleSlotClick = (slotIdx: number) => {
      if (selectedTrayIndex !== null) {
        placeFromTrayToSlot(selectedTrayIndex, slotIdx);
        return;
      }
      if (placedSlots[slotIdx]) {
        returnSlotToTray(slotIdx);
      }
    };

    const handleCheckOrder = () => {
      if (filledCount < expected.length) {
        setFeedback({
          ok: false,
          text: `Please fill all ${expected.length} boxes first (${filledCount}/${expected.length} filled).`,
        });
        return;
      }
      const correctCount = placedSlots.filter((item, idx) => item?.id === expected[idx]?.id).length;
      if (correctCount === expected.length) {
        markSuccess(simpleMode ? 'Great job! All steps are in the right order.' : 'All steps aligned in the exact order! (+20 XP unlocked)');
      } else {
        setFeedback({
          ok: false,
          text: `${correctCount} of ${expected.length} boxes are right. Tap a box to remove or drag to swap!`,
        });
      }
    };

    return (
      <div className="rounded-2xl bg-slate-900 border border-slate-800 p-4 sm:p-5 text-slate-100 space-y-4 shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-teal-400 flex items-center gap-1.5">
              <Gamepad2 className="w-3.5 h-3.5" />
              <span>Fun Task • Drag &amp; Drop Into Boxes</span>
            </span>
            <h4 className="text-sm sm:text-base font-extrabold text-white mt-0.5">{config.title}</h4>
            <p className="text-xs text-slate-400">{config.instructions}</p>
          </div>
          <button
            type="button"
            onClick={resetGame}
            className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs flex items-center gap-1"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>

        {/* Empty Drop Boxes (Slots 1..N) */}
        <div className="space-y-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
            1. Step Boxes ({filledCount}/{expected.length} Filled)
          </span>
          {placedSlots.map((item, slotIdx) => {
            const isOver = dragOverSlot === slotIdx;
            const canTapDrop = selectedTrayIndex !== null;

            return (
              <div
                key={`slot-${slotIdx}`}
                draggable={Boolean(item)}
                onDragStart={(e) => {
                  if (!item) return;
                  setDragPayload({ source: 'slot', index: slotIdx });
                  e.dataTransfer.effectAllowed = 'move';
                  e.dataTransfer.setData('text/plain', `slot:${slotIdx}`);
                }}
                onDragOver={(e) => {
                  e.preventDefault();
                  e.dataTransfer.dropEffect = 'move';
                  if (dragOverSlot !== slotIdx) setDragOverSlot(slotIdx);
                }}
                onDragLeave={() => {
                  if (dragOverSlot === slotIdx) setDragOverSlot(null);
                }}
                onDrop={(e) => {
                  e.preventDefault();
                  const payload = dragPayload || (() => {
                    const raw = e.dataTransfer.getData('text/plain');
                    const [src, idxStr] = raw.split(':');
                    const parsedIdx = Number.parseInt(idxStr, 10);
                    return (src === 'tray' || src === 'slot') && !Number.isNaN(parsedIdx)
                      ? { source: src as 'tray' | 'slot', index: parsedIdx }
                      : null;
                  })();
                  if (payload) {
                    if (payload.source === 'tray') {
                      placeFromTrayToSlot(payload.index, slotIdx);
                    } else {
                      moveSlotToSlot(payload.index, slotIdx);
                    }
                  }
                  setDragPayload(null);
                  setDragOverSlot(null);
                }}
                onDragEnd={() => {
                  setDragPayload(null);
                  setDragOverSlot(null);
                }}
                onClick={() => handleSlotClick(slotIdx)}
                className={`p-3 rounded-xl border-2 transition-all flex items-center justify-between gap-3 min-h-[56px] ${
                  isOver
                    ? 'bg-teal-500/20 border-dashed border-teal-400 scale-[1.01]'
                    : item
                    ? 'bg-slate-950 border-teal-500/40 cursor-grab active:cursor-grabbing'
                    : canTapDrop
                    ? 'bg-slate-950/70 border-dashed border-amber-400/70 hover:bg-amber-500/10 cursor-pointer'
                    : 'bg-slate-950/50 border-dashed border-slate-700'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <span className="w-7 h-7 rounded-lg bg-teal-500/20 text-teal-300 font-mono text-xs font-bold flex items-center justify-center flex-shrink-0">
                    {slotIdx + 1}
                  </span>
                  {item ? (
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        {item.shape && (
                          <span className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 text-[10px] font-bold uppercase">
                            {item.shape}
                          </span>
                        )}
                        <span className="text-xs sm:text-sm font-bold text-white">{item.label}</span>
                      </div>
                      {item.detail && <p className="text-[11px] text-slate-400">{item.detail}</p>}
                    </div>
                  ) : (
                    <span className="text-xs text-slate-500 italic">
                      {canTapDrop ? 'Tap here to drop the selected step' : `Drop Step ${slotIdx + 1} here`}
                    </span>
                  )}
                </div>

                {item && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      returnSlotToTray(slotIdx);
                    }}
                    aria-label="Remove step back to options"
                    className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 flex-shrink-0"
                    title="Move back to bottom options"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Option Tray */}
        {trayItems.length > 0 && (
          <div className="space-y-2 pt-2 border-t border-slate-800">
            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300 block">
              2. Pick &amp; Drag From Here (or Tap an Option, Then Tap a Box Above)
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {trayItems.map((item, trayIdx) => {
                const isSelected = selectedTrayIndex === trayIdx;
                return (
                  <div
                    key={item.id}
                    draggable
                    onDragStart={(e) => {
                      setDragPayload({ source: 'tray', index: trayIdx });
                      setSelectedTrayIndex(null);
                      e.dataTransfer.effectAllowed = 'move';
                      e.dataTransfer.setData('text/plain', `tray:${trayIdx}`);
                    }}
                    onDragEnd={() => {
                      setDragPayload(null);
                      setDragOverSlot(null);
                    }}
                    onClick={() =>
                      setSelectedTrayIndex((prev) => (prev === trayIdx ? null : trayIdx))
                    }
                    className={`p-3 rounded-xl border flex items-center justify-between gap-2.5 cursor-grab active:cursor-grabbing select-none transition-all ${
                      isSelected
                        ? 'bg-amber-500/20 border-2 border-amber-400 ring-2 ring-amber-400/25'
                        : 'bg-slate-950 border-slate-700 hover:border-teal-400/60'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {item.shape && (
                          <span className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 text-[10px] font-bold uppercase">
                            {item.shape}
                          </span>
                        )}
                        <span className="text-xs font-bold text-white">{item.label}</span>
                      </div>
                      {item.detail && <p className="text-[11px] text-slate-400 mt-0.5">{item.detail}</p>}
                    </div>
                    <GripVertical className="w-4 h-4 text-slate-400 flex-shrink-0" />
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {feedback && (
          <div
            className={`p-3 rounded-xl text-xs font-semibold flex items-start gap-2 ${
              feedback.ok
                ? 'bg-emerald-500/15 border border-emerald-500/40 text-emerald-300'
                : 'bg-rose-500/15 border border-rose-500/40 text-rose-300'
            }`}
          >
            {feedback.ok ? <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" /> : <XCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />}
            <span>{feedback.text}</span>
          </div>
        )}

        <div className="flex items-center justify-between pt-1">
          <span className="text-xs text-slate-400">
            {completed ? '✓ Fun Task Cleared' : 'Arrange steps in order and verify'}
          </span>
          <button
            type="button"
            onClick={handleCheckOrder}
            className="px-4 py-2 rounded-xl bg-teal-500 hover:bg-teal-400 text-navy-950 font-bold text-xs transition-all"
          >
            Check Sequence
          </button>
        </div>
      </div>
    );
  }

  // ---------------- RENDER: MATCHING & MEMORY CARDS ----------------
  if (config.mode === 'matching' || config.mode === 'memory-cards') {
    const pairs = config.pairs || [];

    const handleSelectRight = (rightId: string) => {
      if (!selectedLeft) {
        setFeedback({ ok: false, text: 'Select an item from the LEFT column first, then pick its match on the RIGHT.' });
        return;
      }
      const pairObj = pairs.find((p) => p.id === selectedLeft);
      if (selectedLeft === rightId) {
        const nextMatched = [...matchedIds, rightId];
        setMatchedIds(nextMatched);
        setSelectedLeft(null);
        setStreak((s) => s + 1);
        if (nextMatched.length === pairs.length) {
          markSuccess(simpleMode ? `Nice! Matched all ${pairs.length} pairs.` : `Awesome! Matched all ${pairs.length} pairs! (+20 XP unlocked)`);
        } else {
          setFeedback({ ok: true, text: `Matched! ${pairObj?.explanation || ''}` });
        }
      } else {
        setStreak(0);
        setSelectedLeft(null);
        setFeedback({ ok: false, text: 'Not a match yet — look closely at the definitions and try another pair.' });
      }
    };

    return (
      <div className="rounded-2xl bg-slate-900 border border-slate-800 p-4 sm:p-5 text-slate-100 space-y-4 shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{simpleMode ? 'Fun Task • Match Pairs' : `Fun Task • ${config.mode === 'memory-cards' ? 'Memory Card Pairs' : 'Concept Matcher'}`}</span>
            </span>
            <h4 className="text-sm sm:text-base font-extrabold text-white mt-0.5">{config.title}</h4>
            <p className="text-xs text-slate-400">{config.instructions}</p>
          </div>
          <div className="flex items-center gap-2 text-xs">
            {!simpleMode && (
              <span className="px-2.5 py-1 rounded-lg bg-amber-500/15 text-amber-300 font-bold flex items-center gap-1">
                <Flame className="w-3.5 h-3.5" /> Streak: {streak}
              </span>
            )}
            <span className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 font-mono">
              {matchedIds.length}/{pairs.length}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="space-y-2">
            <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">1. Pick Concept</span>
            {pairs.map((p) => {
              const isMatched = matchedIds.includes(p.id);
              const isSelected = selectedLeft === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  disabled={isMatched}
                  onClick={() => {
                    setSelectedLeft(p.id);
                    setFeedback(null);
                  }}
                  className={`w-full text-left p-3 rounded-xl border text-xs font-bold transition-all ${
                    isMatched
                      ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300 opacity-70'
                      : isSelected
                      ? 'bg-teal-500/20 border-teal-400 text-teal-200 ring-2 ring-teal-500/30'
                      : 'bg-slate-950 border-slate-800 text-white hover:border-teal-500/40'
                  }`}
                >
                  {p.left} {isMatched && '✓'}
                </button>
              );
            })}
          </div>

          <div className="space-y-2">
            <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">2. Pick Meaning</span>
            {shuffledRights.map((r) => {
              const isMatched = matchedIds.includes(r.id);
              return (
                <button
                  key={r.id}
                  type="button"
                  disabled={isMatched}
                  onClick={() => handleSelectRight(r.id)}
                  className={`w-full text-left p-3 rounded-xl border text-xs font-medium transition-all ${
                    isMatched
                      ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300 opacity-70'
                      : 'bg-slate-950 border-slate-800 text-slate-200 hover:border-amber-400/50 hover:bg-slate-900'
                  }`}
                >
                  {r.text}
                </button>
              );
            })}
          </div>
        </div>

        {completed && (
          <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center justify-between">
            <span>✓ Fun Task Cleared!</span>
            <button type="button" onClick={resetGame} className="underline text-emerald-200">
              Replay
            </button>
          </div>
        )}

        {feedback && (
          <div
            className={`p-3 rounded-xl text-xs font-semibold flex items-start gap-2 ${
              feedback.ok
                ? 'bg-emerald-500/15 border border-emerald-500/40 text-emerald-300'
                : 'bg-rose-500/15 border border-rose-500/40 text-rose-300'
            }`}
          >
            {feedback.ok ? <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" /> : <XCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />}
            <span>{feedback.text}</span>
          </div>
        )}
      </div>
    );
  }

  // ---------------- RENDER: CLASSIFY ----------------
  if (config.mode === 'classify') {
    const items = config.classifyItems || [];
    const buckets = config.buckets || [];
    const activeItem = items[classifyIdx];

    const handlePickBucket = (bucketId: string) => {
      if (!activeItem) return;
      const isOk = activeItem.correctBucketId === bucketId;
      if (isOk) {
        setStreak((s) => s + 1);
        if (classifyIdx + 1 >= items.length) {
          markSuccess(simpleMode ? `Well done! Sorted all ${items.length} items.` : `All ${items.length} items sorted accurately! (+20 XP unlocked)`);
          return;
        }
        setFeedback({ ok: true, text: `Correct! ${activeItem.explanation}` });
        setClassifyIdx((i) => i + 1);
      } else {
        setStreak(0);
        setFeedback({ ok: false, text: `Incorrect for "${activeItem.prompt}". ${activeItem.explanation}` });
      }
    };

    return (
      <div className="rounded-2xl bg-slate-900 border border-slate-800 p-4 sm:p-5 text-slate-100 space-y-4 shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-purple-400">
              {simpleMode ? 'Fun Task • Quick Sort' : 'Fun Task • Classification'}
            </span>
            <h4 className="text-sm sm:text-base font-extrabold text-white mt-0.5">{config.title}</h4>
            <p className="text-xs text-slate-400">{config.instructions}</p>
          </div>
          <div className="flex items-center gap-2 text-xs">
            {!simpleMode && (
              <span className="px-2.5 py-1 rounded-lg bg-amber-500/15 text-amber-300 font-bold">Streak: {streak}</span>
            )}
            <span className="px-2.5 py-1 rounded-lg bg-slate-800 font-mono">
              {Math.min(classifyIdx + (completed ? 1 : 0), items.length)}/{items.length}
            </span>
          </div>
        </div>

        {activeItem && !completed ? (
          <div className="space-y-4">
            <div className="p-5 rounded-xl bg-slate-950 border border-teal-500/30 text-center space-y-1">
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">
                Item {classifyIdx + 1} of {items.length}
              </span>
              <div className="text-lg sm:text-xl font-mono font-black text-teal-300">
                {activeItem.prompt}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {buckets.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => handlePickBucket(b.id)}
                  className="p-3 rounded-xl bg-slate-950 hover:bg-teal-500/15 border border-slate-700 hover:border-teal-400 text-xs font-bold text-white transition-all active:scale-[0.98]"
                >
                  {b.label}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="p-4 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center justify-between">
            <span>✓ Classification Mastered!</span>
            <button type="button" onClick={resetGame} className="underline text-emerald-200">
              Replay
            </button>
          </div>
        )}

        {feedback && (
          <div
            className={`p-3 rounded-xl text-xs font-semibold flex items-start gap-2 ${
              feedback.ok
                ? 'bg-emerald-500/15 border border-emerald-500/40 text-emerald-300'
                : 'bg-rose-500/15 border border-rose-500/40 text-rose-300'
            }`}
          >
            {feedback.ok ? <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" /> : <XCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />}
            <span>{feedback.text}</span>
          </div>
        )}
      </div>
    );
  }

  // ---------------- RENDER: MISTAKE FINDER & PREDICT OUTPUT ----------------
  const challenges = config.challenges || [];
  const activeChallenge = challenges[challengeIdx];

  const handleCheckChallenge = () => {
    if (selectedChoice === null || !activeChallenge) return;
    setChallengeSubmitted(true);
    const isRight = selectedChoice === activeChallenge.correctIndex;
    const nextScore = isRight ? challengeScore + 1 : challengeScore;
    if (isRight) {
      setChallengeScore(nextScore);
      setStreak((s) => s + 1);
      setFeedback({ ok: true, text: `Spot-on! ${activeChallenge.explanation}` });
    } else {
      setStreak(0);
      setFeedback({ ok: false, text: `Not quite: ${activeChallenge.explanation}` });
    }

    if (challengeIdx + 1 >= challenges.length && nextScore >= Math.ceil(challenges.length * 0.6)) {
      markSuccess(simpleMode ? 'Nice work! Check completed.' : `Challenge cleared (${nextScore}/${challenges.length})! (+20 XP unlocked)`);
    }
  };

  const handleNextChallenge = () => {
    if (challengeIdx + 1 < challenges.length) {
      setChallengeIdx((i) => i + 1);
      setSelectedChoice(null);
      setChallengeSubmitted(false);
      setFeedback(null);
    } else {
      resetGame();
    }
  };

  if (!activeChallenge) return null;

  return (
    <div className="rounded-2xl bg-slate-900 border border-slate-800 p-4 sm:p-5 text-slate-100 space-y-4 shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-rose-400">
            {simpleMode ? `Fun Task • ${config.mode === 'mistake-finder' ? 'Spot the Mistake' : 'Predict the Output'}` : `Fun Task • ${config.mode === 'mistake-finder' ? 'Spot the Mistake' : 'Predict the Output'}`}
          </span>
          <h4 className="text-sm sm:text-base font-extrabold text-white mt-0.5">{config.title}</h4>
          <p className="text-xs text-slate-400">{config.instructions}</p>
        </div>

        <div className="flex items-center gap-2 text-xs">
          {!simpleMode && Boolean(config.timedSeconds) && (
            <span className="px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-300 font-mono font-bold flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> {timeLeft}s
            </span>
          )}
          <span className="px-2.5 py-1 rounded-lg bg-slate-800 font-mono">
            {challengeIdx + 1}/{challenges.length}
          </span>
        </div>
      </div>

      <p className="text-xs font-bold text-slate-200">{activeChallenge.prompt}</p>
      <pre className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-emerald-300 overflow-x-auto leading-relaxed">
        {activeChallenge.code}
      </pre>

      <div className="space-y-2">
        {activeChallenge.options.map((opt, idx) => {
          const isSelected = selectedChoice === idx;
          const isCorrect = idx === activeChallenge.correctIndex;
          let cls = 'bg-slate-950 border-slate-800 text-slate-200 hover:border-teal-500/50';
          if (isSelected && !challengeSubmitted) {
            cls = 'bg-teal-500/20 border-teal-400 text-teal-200 font-bold';
          } else if (challengeSubmitted) {
            if (isCorrect) cls = 'bg-emerald-500/20 border-emerald-400 text-emerald-300 font-bold';
            else if (isSelected) cls = 'bg-rose-500/20 border-rose-400 text-rose-300';
          }
          return (
            <button
              key={idx}
              type="button"
              disabled={challengeSubmitted}
              onClick={() => setSelectedChoice(idx)}
              className={`w-full text-left p-3 rounded-xl border text-xs transition-all ${cls}`}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {feedback && (
        <div
          className={`p-3 rounded-xl text-xs font-semibold flex items-start gap-2 ${
            feedback.ok
              ? 'bg-emerald-500/15 border border-emerald-500/40 text-emerald-300'
              : 'bg-rose-500/15 border border-rose-500/40 text-rose-300'
          }`}
        >
          {feedback.ok ? <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" /> : <XCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />}
          <span>{feedback.text}</span>
        </div>
      )}

      <div className="flex items-center justify-between gap-2">
        {completed ? (
          <span className="text-xs font-bold text-emerald-300">✓ Fun Task Cleared!</span>
        ) : challengeSubmitted && challengeIdx + 1 >= challenges.length && !completed ? (
          <span className="text-xs font-semibold text-amber-300">
            Score {challengeScore}/{challenges.length} — try again to clear this task!
          </span>
        ) : (
          <span />
        )}

        <div className="flex justify-end gap-2">
          {!challengeSubmitted ? (
            <button
              type="button"
              disabled={selectedChoice === null}
              onClick={handleCheckChallenge}
              className="px-4 py-2 rounded-xl bg-teal-500 hover:bg-teal-400 text-navy-950 font-bold text-xs disabled:opacity-40"
            >
              Lock Answer
            </button>
          ) : (
            <button
              type="button"
              onClick={handleNextChallenge}
              className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-navy-950 font-bold text-xs"
            >
              {challengeIdx + 1 < challenges.length ? 'Next Challenge →' : 'Play Again'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
