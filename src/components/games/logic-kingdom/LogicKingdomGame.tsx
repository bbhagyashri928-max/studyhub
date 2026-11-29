import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { 
  Trophy, Award, Crown, Star, Flame, Sparkles, 
  ArrowLeft, CheckCircle2, Lock, Play, RotateCcw, 
  BookOpen, ChevronRight, Layers, ShieldCheck
} from 'lucide-react';
import { 
  StageId, LogicKingdomGameState, STAGES_CONFIG, StageInfo 
} from './types';
import { Stage1AlgorithmExplorer } from './Stage1AlgorithmExplorer';
import { Stage2AlgorithmArchitect } from './Stage2AlgorithmArchitect';
import { Stage3SymbolMaster } from './Stage3SymbolMaster';
import { Stage4FlowBuilder } from './Stage4FlowBuilder';
import { Stage5DecisionDetective } from './Stage5DecisionDetective';
import { Stage6LogicChampion } from './Stage6LogicChampion';

interface LogicKingdomGameProps {
  onNavigate?: (route: string) => void;
  onClose?: () => void;
}

const STORAGE_KEY = 'codeviva_logic_kingdom_v1';

export const LogicKingdomGame: React.FC<LogicKingdomGameProps> = ({ 
  onNavigate, 
  onClose 
}) => {
  // Load saved state or default
  const [gameState, setGameState] = useState<LogicKingdomGameState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return {
      unlockedStage: 1,
      completedStages: [],
      stageScores: {},
      totalXp: 0,
      earnedBadges: [],
    };
  });

  const [activeStageId, setActiveStageId] = useState<StageId | null>(null);

  // Save to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(gameState));
    } catch {
      // ignore
    }
  }, [gameState]);

  const handleStageComplete = (stageId: StageId, stars: number, xp: number) => {
    const stageConfig = STAGES_CONFIG.find(s => s.id === stageId);
    const badgeName = stageConfig ? stageConfig.badge : `Stage ${stageId} Badge`;

    const nextCompleted = Array.from(new Set([...gameState.completedStages, stageId]));
    const nextUnlocked = Math.min(6, Math.max(gameState.unlockedStage, (stageId + 1) as StageId)) as StageId;
    const nextBadges = Array.from(new Set([...gameState.earnedBadges, badgeName]));

    setGameState(prev => ({
      ...prev,
      completedStages: nextCompleted,
      unlockedStage: nextUnlocked,
      stageScores: {
        ...prev.stageScores,
        [stageId]: {
          stars,
          xp,
          completedAt: new Date().toISOString(),
        }
      },
      totalXp: prev.totalXp + xp,
      earnedBadges: nextBadges,
    }));

    confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 } });
  };

  const handleEarnXp = (amount: number) => {
    setGameState(prev => ({
      ...prev,
      totalXp: prev.totalXp + amount
    }));
  };

  const handleResetProgress = () => {
    if (window.confirm('Are you sure you want to restart your journey in The Logic Kingdom?')) {
      const initial: LogicKingdomGameState = {
        unlockedStage: 1,
        completedStages: [],
        stageScores: {},
        totalXp: 0,
        earnedBadges: [],
      };
      setGameState(initial);
      localStorage.removeItem(STORAGE_KEY);
      setActiveStageId(null);
    }
  };

  const returnToCurriculum = () => {
    if (onNavigate) {
      onNavigate('course-c?unit=c-unit-1');
    } else if (onClose) {
      onClose();
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F6F0] text-slate-800 font-sans pb-28">
      {/* Top Navbar / Breadcrumb */}
      <div className="bg-white/90 backdrop-blur-md border-b border-stone-200 sticky top-0 z-30 px-4 sm:px-8 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {activeStageId ? (
            <button
              onClick={() => setActiveStageId(null)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-xs font-bold text-slate-700 transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Kingdom Map</span>
            </button>
          ) : (
            <button
              onClick={returnToCurriculum}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-xs font-bold text-slate-700 transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Unit 1</span>
            </button>
          )}

          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <h1 className="font-extrabold text-sm sm:text-base text-navy-950 tracking-tight">
              The Logic Kingdom
            </h1>
          </div>
        </div>

        {/* Player Stats Ribbon */}
        <div className="flex items-center gap-3 sm:gap-6 text-xs font-bold">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 shadow-2xs">
            <Sparkles className="w-4 h-4 text-amber-500 fill-amber-500" />
            <span>{gameState.totalXp.toLocaleString()} XP</span>
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 shadow-2xs">
            <Award className="w-4 h-4 text-emerald-600" />
            <span>{gameState.completedStages.length} / 6 Stages</span>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
        
        {/* =========================================================================
            MAP VIEW: When no stage is currently active
           ========================================================================= */}
        {!activeStageId && (
          <div className="space-y-8 animate-in fade-in duration-200">
            {/* Story & Lore Banner */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#044E39] via-[#065F46] to-[#0A3D2E] p-6 sm:p-10 text-white shadow-xl border border-emerald-900/40">
              <div className="absolute right-0 top-0 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute left-1/3 -bottom-10 w-72 h-72 bg-teal-400/10 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10 max-w-2xl space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-black uppercase tracking-wider">
                  <Crown className="w-3.5 h-3.5" />
                  CodeViva Royal Puzzle Quest
                </div>
                <h2 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
                  Master the Art of Program Design
                </h2>
                <p className="text-emerald-100 text-xs sm:text-sm leading-relaxed">
                  Welcome to the Logic Kingdom! Six mystical gates stand between you and the title of <strong>Logic Champion</strong>. Understand program design, craft algorithms, recognize flowchart symbols, construct diagrams, and solve logical challenges based on your Unit 1 syllabus.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-semibold text-emerald-200">
                  <span>Syllabus: Fundamentals of Programming (Unit 1, pp. 1–5)</span>
                  <span>•</span>
                  <span>Interactive Drag &amp; Drop, Ordering, Trace &amp; Fix</span>
                </div>
              </div>
            </div>

            {/* Badges Shelf */}
            <div className="bg-white rounded-3xl p-6 border border-stone-200/90 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-navy-950 text-sm flex items-center gap-2">
                  <Award className="w-4 h-4 text-emerald-600" />
                  Your Royal Badges Shelf
                </h3>
                <span className="text-xs text-slate-500 font-semibold">
                  {gameState.earnedBadges.length} / 6 Badges Collected
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {STAGES_CONFIG.map((stage) => {
                  const isEarned = gameState.earnedBadges.includes(stage.badge);
                  return (
                    <div
                      key={stage.id}
                      className={`p-3.5 rounded-2xl border text-center flex flex-col items-center justify-center transition-all ${
                        isEarned
                          ? 'bg-emerald-50/80 border-emerald-300 shadow-2xs'
                          : 'bg-stone-50 border-stone-200/60 opacity-50'
                      }`}
                    >
                      <span className="text-3xl mb-1">{stage.badgeIcon}</span>
                      <span className="font-extrabold text-[11px] text-navy-950 leading-tight">
                        {stage.badge}
                      </span>
                      <span className="text-[9px] font-bold text-emerald-700 mt-1">
                        {isEarned ? 'Unlocked ★★★' : 'Locked'}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* The Six Stages Grid */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-navy-950 text-base flex items-center gap-2">
                  <Layers className="w-5 h-5 text-emerald-600" />
                  The Six Kingdom Gates
                </h3>
                <span className="text-xs text-slate-500">Click any unlocked stage to begin its puzzles</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {STAGES_CONFIG.map((stage) => {
                  const isUnlocked = stage.id <= gameState.unlockedStage;
                  const isCompleted = gameState.completedStages.includes(stage.id);
                  const score = gameState.stageScores[stage.id];

                  return (
                    <div
                      key={stage.id}
                      onClick={() => isUnlocked && setActiveStageId(stage.id)}
                      className={`rounded-3xl p-6 border transition-all duration-300 flex flex-col justify-between relative overflow-hidden ${
                        !isUnlocked
                          ? 'bg-stone-100/70 border-stone-200 opacity-60 cursor-not-allowed'
                          : isCompleted
                          ? 'bg-white border-emerald-300 shadow-md hover:shadow-lg hover:border-emerald-500 cursor-pointer group'
                          : 'bg-white border-stone-200 shadow-md hover:shadow-lg hover:border-emerald-500 cursor-pointer group'
                      }`}
                    >
                      {/* Top Accent Strip */}
                      <div 
                        className="absolute top-0 left-0 right-0 h-1.5 transition-all"
                        style={{ backgroundColor: isUnlocked ? stage.color : '#CBD5E1' }}
                      />

                      <div className="space-y-3 pt-2">
                        <div className="flex items-center justify-between">
                          <span className="w-12 h-12 rounded-2xl bg-stone-100 text-2xl flex items-center justify-center shadow-xs">
                            {stage.badgeIcon}
                          </span>

                          <div className="flex items-center gap-1">
                            {isCompleted ? (
                              <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-extrabold uppercase flex items-center gap-1">
                                <CheckCircle2 className="w-3.5 h-3.5" /> Complete
                              </span>
                            ) : isUnlocked ? (
                              <span className="px-2.5 py-1 rounded-full bg-sky-100 text-sky-800 text-[10px] font-extrabold uppercase">
                                Unlocked
                              </span>
                            ) : (
                              <span className="px-2.5 py-1 rounded-full bg-stone-200 text-stone-600 text-[10px] font-extrabold uppercase flex items-center gap-1">
                                <Lock className="w-3 h-3" /> Locked
                              </span>
                            )}
                          </div>
                        </div>

                        <div>
                          <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                            Stage {stage.id}
                          </div>
                          <h4 className="font-black text-lg text-navy-950 group-hover:text-emerald-700 transition-colors">
                            {stage.title.split('– ')[1] || stage.title}
                          </h4>
                          <p className="text-xs text-slate-500 leading-relaxed mt-1">
                            {stage.desc}
                          </p>
                        </div>
                      </div>

                      <div className="pt-6 mt-4 border-t border-stone-100 flex items-center justify-between text-xs">
                        <span className="text-slate-400 font-semibold">
                          {stage.puzzlesCount} Interactive Puzzles
                        </span>

                        {isUnlocked && (
                          <div className="flex items-center gap-1 font-bold text-emerald-700 group-hover:translate-x-1 transition-transform">
                            <span>{isCompleted ? 'Replay' : 'Enter Gate'}</span>
                            <ChevronRight className="w-4 h-4" />
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Footer Reset & Curriculum Actions */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 border-t border-stone-200">
              <button
                onClick={handleResetProgress}
                className="flex items-center gap-1.5 text-slate-400 hover:text-rose-600 font-semibold transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Game Progress</span>
              </button>

              <button
                onClick={returnToCurriculum}
                className="px-5 py-2.5 rounded-xl bg-stone-200 hover:bg-stone-300 text-navy-950 font-bold transition-all"
              >
                Return to Unit 1 Curriculum
              </button>
            </div>
          </div>
        )}

        {/* =========================================================================
            ACTIVE STAGE PLAYGROUND: When a stage is selected
           ========================================================================= */}
        {activeStageId === 1 && (
          <Stage1AlgorithmExplorer 
            onComplete={(stars, xp) => handleStageComplete(1, stars, xp)}
            onEarnXp={handleEarnXp}
          />
        )}

        {activeStageId === 2 && (
          <Stage2AlgorithmArchitect 
            onComplete={(stars, xp) => handleStageComplete(2, stars, xp)}
            onEarnXp={handleEarnXp}
          />
        )}

        {activeStageId === 3 && (
          <Stage3SymbolMaster 
            onComplete={(stars, xp) => handleStageComplete(3, stars, xp)}
            onEarnXp={handleEarnXp}
          />
        )}

        {activeStageId === 4 && (
          <Stage4FlowBuilder 
            onComplete={(stars, xp) => handleStageComplete(4, stars, xp)}
            onEarnXp={handleEarnXp}
          />
        )}

        {activeStageId === 5 && (
          <Stage5DecisionDetective 
            onComplete={(stars, xp) => handleStageComplete(5, stars, xp)}
            onEarnXp={handleEarnXp}
          />
        )}

        {activeStageId === 6 && (
          <Stage6LogicChampion 
            onComplete={(stars, xp) => handleStageComplete(6, stars, xp)}
            onEarnXp={handleEarnXp}
            onReturnToCurriculum={returnToCurriculum}
          />
        )}

      </div>
    </div>
  );
};

export default LogicKingdomGame;
