import React, { useState } from 'react';
import { Stage, CourseId } from '@/types';
import { db } from '@/services/db';
import { useNavigation } from '@/context/NavigationContext';
import confetti from 'canvas-confetti';
import { ConceptGameHub, getStageGameInfo } from '@/components/games/ConceptGameHub';
import { HandsOnCodeLab } from '@/components/games/HandsOnCodeLab';
import { InteractiveOperatorLab } from '@/components/code-editor/InteractiveOperatorLab';
import { MockExamRunner } from '@/components/stages/MockExamRunner';
import { BackButton } from '@/components/common/BackButton';
import {
  X, CheckCircle2, ChevronLeft, ChevronRight, BookOpen,
  Code2, Terminal, Lightbulb, AlertCircle, Sparkles, Check,
  HelpCircle, ArrowRight, Award, Copy, Gamepad2, Play,
  Target, BrainCircuit, Table, AlertTriangle, FileText, GraduationCap
} from 'lucide-react';

interface StageModalReaderProps {
  stage: Stage;
  allStages: Stage[];
  courseId: CourseId;
  userId: string;
  onClose: () => void;
  onNavigateStage: (nextStage: Stage) => void;
  onProgressUpdated: () => void;
  onNavigateToStepLearn?: () => void;
}

export const StageModalReader: React.FC<StageModalReaderProps> = ({
  stage,
  allStages,
  courseId,
  userId,
  onClose,
  onNavigateStage,
  onProgressUpdated,
  onNavigateToStepLearn
}) => {
  const { location, replaceLocation, goBack } = useNavigation();
  const activeTab = location.stageTab || 'concept';
  const setActiveTab = (tab: 'concept' | 'exam' | 'game' | 'lab' | 'mock') => {
    replaceLocation({ ...location, stageTab: tab }, { preserveScroll: true });
  };
  const [selectedQuizOption, setSelectedQuizOption] = useState<number | null>(null);
  const [isQuizSubmitted, setIsQuizSubmitted] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  // Check completion
  const progress = db.getStudentStageProgress(userId, courseId);
  const isCompleted = progress.completedStageIds.includes(stage.id);

  // Sort stages by number
  const sortedStages = [...allStages].sort((a, b) => a.stageNumber - b.stageNumber);
  const currentIndex = sortedStages.findIndex(s => s.id === stage.id);
  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex < sortedStages.length - 1;
  const stageGame = React.useMemo(() => getStageGameInfo(stage), [stage]);

  const handleMarkCompleted = () => {
    db.markStageCompleted(userId, courseId, stage.id);
    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.6 }
    });
    onProgressUpdated();
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleNext = () => {
    if (hasNext) {
      const nextStage = sortedStages[currentIndex + 1];
      setSelectedQuizOption(null);
      setIsQuizSubmitted(false);
      onNavigateStage(nextStage);
    }
  };

  const handlePrev = () => {
    if (hasPrev) {
      const prevStage = sortedStages[currentIndex - 1];
      setSelectedQuizOption(null);
      setIsQuizSubmitted(false);
      onNavigateStage(prevStage);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-navy-950/80 backdrop-blur-sm animate-in fade-in duration-150">

      {/* Modal Card Container */}
      <div className="bg-white dark:bg-navy-900 border border-navy-100 dark:border-navy-800 rounded-3xl w-full max-w-4xl max-h-[92vh] flex flex-col shadow-soft-lg overflow-hidden animate-in zoom-in-95 duration-150">

        {/* Top Header Bar */}
        <div className="px-4 sm:px-6 py-3.5 border-b border-navy-100 dark:border-navy-800 flex items-center justify-between gap-2 bg-slate-50/50 dark:bg-navy-950/60">
          <div className="flex items-center gap-2 sm:gap-3">
            <BackButton
              onClick={() => goBack()}
              className="flex-shrink-0"
            />
            <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-teal-500/15 text-teal-700 dark:text-teal-300 border border-teal-500/30">
              Stage {stage.stageNumber} of {sortedStages.length}
            </span>
            {isCompleted && (
              <span className="hidden sm:flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Completed
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {onNavigateToStepLearn && (
              <button
                onClick={onNavigateToStepLearn}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs font-bold transition-all shadow-xs"
                title="Open freeCodeCamp-style step by step coding workspace"
              >
                <span>⚡ Step-by-Step Code Mode</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="p-1.5 rounded-xl text-slate-400 hover:text-navy-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Learning Modality Tab Navigation (Concept, Exam Notes, Game, Lab, Mock Exam) */}
        <div className="px-3 sm:px-6 py-2 sm:py-2.5 bg-slate-100 dark:bg-navy-950/80 border-b border-navy-100 dark:border-navy-800 flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar">
          <button
            onClick={() => setActiveTab('concept')}
            className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-[11px] sm:text-xs font-bold flex items-center gap-1.5 sm:gap-2 transition-all whitespace-nowrap flex-shrink-0 ${
              activeTab === 'concept'
                ? 'bg-white dark:bg-navy-800 text-teal-600 dark:text-teal-400 shadow-sm border border-navy-200 dark:border-navy-700'
                : 'text-slate-500 hover:text-navy-900 dark:hover:text-slate-200'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>📖 Theory & Notes</span>
          </button>

          {stage.content.examNotes && (
            <button
              onClick={() => setActiveTab('exam')}
              className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-[11px] sm:text-xs font-bold flex items-center gap-1.5 sm:gap-2 transition-all whitespace-nowrap flex-shrink-0 ${
                activeTab === 'exam'
                  ? 'bg-amber-500 text-slate-950 shadow-sm font-extrabold'
                  : 'text-slate-500 hover:text-amber-500 dark:hover:text-amber-300'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>📝 University Exam Bank</span>
            </button>
          )}

          <button
            onClick={() => setActiveTab('game')}
            className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-[11px] sm:text-xs font-bold flex items-center gap-1.5 sm:gap-2 transition-all relative whitespace-nowrap flex-shrink-0 ${
              activeTab === 'game'
                ? 'bg-teal-500 text-slate-950 shadow-sm font-extrabold'
                : 'text-slate-500 hover:text-teal-500 dark:hover:text-teal-300'
            }`}
          >
            <Gamepad2 className="w-3.5 h-3.5" />
            <span>🎮 Play Concept Game</span>
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping absolute -top-0.5 -right-0.5" />
          </button>

          <button
            onClick={() => setActiveTab('lab')}
            className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-[11px] sm:text-xs font-bold flex items-center gap-1.5 sm:gap-2 transition-all whitespace-nowrap flex-shrink-0 ${
              activeTab === 'lab'
                ? 'bg-white dark:bg-navy-800 text-emerald-600 dark:text-emerald-400 shadow-sm border border-navy-200 dark:border-navy-700'
                : 'text-slate-500 hover:text-navy-900 dark:hover:text-slate-200'
            }`}
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>⚡ C++ Code Lab</span>
          </button>

          {stage.content.mockExam && (
            <button
              onClick={() => setActiveTab('mock')}
              className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-[11px] sm:text-xs font-bold flex items-center gap-1.5 sm:gap-2 transition-all relative whitespace-nowrap flex-shrink-0 ${
                activeTab === 'mock'
                  ? 'bg-purple-600 text-white shadow-sm font-extrabold'
                  : 'text-slate-500 hover:text-purple-500 dark:hover:text-purple-300'
              }`}
            >
              <Award className="w-3.5 h-3.5 text-amber-300" />
              <span>🏆 50M Mock Exam</span>
              <span className="px-1.5 py-0.2 rounded-full bg-amber-400 text-navy-950 text-[9px] font-black">50M</span>
            </button>
          )}
        </div>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-6 space-y-7">

          {/* TAB 1: CONCEPT & THEORY */}
          {activeTab === 'concept' && (
            <>
              {/* 1. Stage Title & Subtitle */}
              <div className="space-y-1">
                {stage.subtitle && (
                  <span className="text-xs font-bold text-teal-600 dark:text-teal-400 uppercase tracking-wider">
                    {stage.subtitle}
                  </span>
                )}
                <h1 className="text-2xl sm:text-3xl font-extrabold text-navy-900 dark:text-white leading-tight">
                  {stage.title}
                </h1>
              </div>

              {/* 2. Learning Objectives */}
              {stage.content.learningObjectives && stage.content.learningObjectives.length > 0 && (
                <div className="p-4 rounded-2xl bg-teal-50/70 dark:bg-teal-950/25 border border-teal-200 dark:border-teal-800/60 space-y-2">
                  <div className="font-bold flex items-center gap-1.5 text-teal-900 dark:text-teal-200 text-xs uppercase tracking-wider">
                    <Target className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                    <span>Learning Objectives</span>
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {stage.content.learningObjectives.map((obj, idx) => (
                      <li key={idx} className="text-xs text-teal-950 dark:text-teal-200 flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-teal-500 flex-shrink-0 mt-0.5" />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* 3. Core Terminology & Concept Definitions */}
              {stage.content.terminology && stage.content.terminology.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <BrainCircuit className="w-3.5 h-3.5 text-purple-500" />
                    <span>Core Terminology & Technical Definitions</span>
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {stage.content.terminology.map((item, idx) => (
                      <div key={idx} className="p-3 rounded-xl bg-purple-50/60 dark:bg-purple-950/25 border border-purple-200/80 dark:border-purple-800/40 space-y-1">
                        <div className="font-bold text-xs text-purple-950 dark:text-purple-200 font-mono">
                          {item.term}
                        </div>
                        <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                          {item.definition}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 4. Main Theoretical Explanation */}
              <div className="p-5 rounded-2xl bg-white dark:bg-navy-950/60 border border-slate-200/80 dark:border-navy-800 space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-teal-500" />
                  <span>Theoretical Foundations</span>
                </h3>
                <div className="prose prose-slate dark:prose-invert max-w-none text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300 whitespace-pre-line">
                  {stage.content.explanation}
                </div>
              </div>

              {/* 5. Important Definitions */}
              {stage.content.definitions && stage.content.definitions.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                    <span>Important Definitions</span>
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {stage.content.definitions.map((def, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-xl bg-ivory-100 dark:bg-navy-950/80 border border-slate-200 dark:border-navy-800 text-xs text-navy-900 dark:text-slate-300 leading-relaxed"
                      >
                        📌 {def}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 6. Syntax Specification */}
              {stage.content.syntax && (
                <div className="space-y-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <Code2 className="w-3.5 h-3.5 text-teal-500" />
                    <span>Syntax & Grammar</span>
                  </h3>
                  <pre className="p-4 rounded-xl font-mono text-xs bg-navy-950 text-teal-300 border border-navy-800 overflow-x-auto leading-relaxed shadow-inner">
                    {stage.content.syntax}
                  </pre>
                </div>
              )}

              {/* 7. Real-Life Example / Analogy */}
              {stage.content.realLifeExample && (
                <div className="p-4 rounded-2xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/40 text-xs text-amber-900 dark:text-amber-300 space-y-1">
                  <div className="font-bold flex items-center gap-1.5">
                    <Lightbulb className="w-4 h-4 text-amber-500" />
                    <span>Real-World Engineering Analogy</span>
                  </div>
                  <p className="leading-relaxed">
                    {stage.content.realLifeExample}
                  </p>
                </div>
              )}

              {/* 8. Comparison Tables */}
              {stage.content.comparisonTables && stage.content.comparisonTables.map((tbl, idx) => (
                <div key={idx} className="space-y-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <Table className="w-3.5 h-3.5 text-cyan-500" />
                    <span>{tbl.title}</span>
                  </h3>
                  <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-navy-800 shadow-2xs">
                    <table className="w-full text-xs text-left">
                      <thead className="bg-slate-100 dark:bg-navy-950 text-slate-700 dark:text-slate-300 font-bold uppercase tracking-wider text-[10px]">
                        <tr>
                          {tbl.headers.map((h, hIdx) => (
                            <th key={hIdx} className="px-3 py-2 border-b border-slate-200 dark:border-navy-800">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-navy-800">
                        {tbl.rows.map((r, rIdx) => (
                          <tr key={rIdx} className="hover:bg-slate-50 dark:hover:bg-navy-800/50">
                            {r.map((cell, cIdx) => (
                              <td key={cIdx} className="px-3 py-2 text-slate-700 dark:text-slate-300 font-mono text-[11px]">{cell}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}

              {/* 9. Code Example */}
              {stage.content.codeSnippet && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                      <Terminal className="w-3.5 h-3.5 text-teal-500" />
                      <span>Code Implementation</span>
                    </h3>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setActiveTab('lab')}
                        className="flex items-center gap-1 text-[11px] font-semibold text-teal-600 dark:text-teal-400 hover:underline"
                      >
                        <Play className="w-3 h-3" />
                        <span>Run in Practice Lab</span>
                      </button>
                      <button
                        onClick={() => handleCopyCode(stage.content.codeSnippet || '')}
                        className="flex items-center gap-1 text-[11px] font-semibold text-slate-400 hover:text-teal-500 transition-colors"
                      >
                        <Copy className="w-3 h-3" />
                        <span>{copiedCode ? 'Copied!' : 'Copy Code'}</span>
                      </button>
                    </div>
                  </div>
                  <pre className="p-4 rounded-2xl font-mono text-xs bg-navy-950 text-emerald-300 border border-navy-800 overflow-x-auto leading-relaxed shadow-inner">
                    {stage.content.codeSnippet}
                  </pre>
                </div>
              )}

              {/* 10. Line-by-Line Code Explanation */}
              {stage.content.lineByLineExplanation && stage.content.lineByLineExplanation.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <Code2 className="w-3.5 h-3.5 text-teal-500" />
                    <span>Line-by-Line Breakdown</span>
                  </h3>
                  <div className="space-y-1.5">
                    {stage.content.lineByLineExplanation.map((item, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-navy-800 text-xs flex flex-col sm:flex-row gap-2"
                      >
                        <code className="font-mono text-teal-600 dark:text-teal-400 font-bold sm:w-1/3 flex-shrink-0">
                          {item.line}
                        </code>
                        <span className="text-slate-600 dark:text-slate-300 sm:w-2/3">
                          {item.explanation}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 11. Expected Terminal Output */}
              {stage.content.expectedOutput && (
                <div className="space-y-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5 text-teal-500" />
                    <span>Expected Output</span>
                  </h3>
                  <pre className="p-3.5 rounded-xl font-mono text-xs bg-navy-950 text-slate-200 border border-navy-800">
                    {stage.content.expectedOutput}
                  </pre>
                </div>
              )}

              {/* 12. Solved Step-by-Step Numerical Examples */}
              {stage.content.solvedExamples && stage.content.solvedExamples.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
                    <span>Step-by-Step Solved Numerical Examples</span>
                  </h3>
                  <div className="space-y-3">
                    {stage.content.solvedExamples.map((ex, idx) => (
                      <div key={idx} className="p-4 rounded-xl bg-amber-50/40 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-800/40 space-y-2">
                        <div className="font-bold text-xs text-amber-950 dark:text-amber-200 flex items-center gap-2">
                          <span className="w-5 h-5 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center font-bold text-[10px]">{idx + 1}</span>
                          <span>{ex.title}</span>
                        </div>
                        <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                          <strong>Problem:</strong> {ex.problem}
                        </p>
                        {ex.dryRunSteps && ex.dryRunSteps.length > 0 && (
                          <div className="p-2.5 rounded-lg bg-white dark:bg-navy-900 border border-amber-300/60 dark:border-amber-800/60 text-[11px] font-mono text-slate-700 dark:text-slate-300 space-y-1">
                            <strong>Step-by-Step Dry Run:</strong>
                            <ol className="list-decimal list-inside space-y-0.5">
                              {ex.dryRunSteps.map((step, sIdx) => (
                                <li key={sIdx}>{step}</li>
                              ))}
                            </ol>
                          </div>
                        )}
                        <p className="text-xs text-slate-800 dark:text-slate-200 font-bold">
                          <strong>Final Result:</strong> <span className="font-mono text-emerald-600 dark:text-emerald-400">{ex.result}</span>
                        </p>
                        {ex.explanation && (
                          <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                            💡 {ex.explanation}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 13. Common Mistakes & Traps */}
              {stage.content.commonMistakes && stage.content.commonMistakes.length > 0 && (
                <div className="p-4 rounded-2xl bg-rose-50/60 dark:bg-rose-950/25 border border-rose-200 dark:border-rose-800/60 space-y-2">
                  <div className="font-bold flex items-center gap-1.5 text-rose-900 dark:text-rose-200 text-xs uppercase tracking-wider">
                    <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                    <span>Common Student Mistakes & Traps</span>
                  </div>
                  <ul className="space-y-1.5">
                    {stage.content.commonMistakes.map((mistake, idx) => (
                      <li key={idx} className="text-xs text-rose-950 dark:text-rose-200 flex items-start gap-1.5">
                        <span className="text-rose-500 font-bold">⚠️</span>
                        <span>{mistake}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* 14. Important Points to Remember */}
              {stage.content.pointsToRemember && stage.content.pointsToRemember.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5 text-coral-500" />
                    <span>Important Points to Remember</span>
                  </h3>
                  <ul className="space-y-1.5">
                    {stage.content.pointsToRemember.map((point, idx) => (
                      <li
                        key={idx}
                        className="text-xs text-slate-700 dark:text-slate-300 flex items-start gap-2"
                      >
                        <span className="text-teal-500 font-bold">•</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* 15. Revision Notes (PUMA'S REBL TAC) */}
              {stage.content.revisionNotes && stage.content.revisionNotes.length > 0 && (
                <div className="p-4 rounded-2xl bg-blue-50/60 dark:bg-blue-950/25 border border-blue-200 dark:border-blue-800/60 space-y-2">
                  <div className="font-bold flex items-center gap-1.5 text-blue-900 dark:text-blue-200 text-xs uppercase tracking-wider">
                    <FileText className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    <span>Exam Quick Revision Summary</span>
                  </div>
                  <ul className="space-y-1">
                    {stage.content.revisionNotes.map((rev, idx) => (
                      <li key={idx} className="text-xs text-blue-950 dark:text-blue-200 flex items-start gap-1.5">
                        <span className="text-blue-500 font-bold">✓</span>
                        <span>{rev}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* 16. Short Knowledge-Check Question */}
              {stage.quiz && (
                <div className="p-5 rounded-2xl bg-teal-50/50 dark:bg-teal-950/20 border border-teal-200 dark:border-teal-800/60 space-y-3">
                  <div className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                    <h3 className="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300">
                      Stage Mastery Check
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm font-semibold text-navy-900 dark:text-white">
                    {stage.quiz.question}
                  </p>

                  <div className="space-y-2 pt-1">
                    {stage.quiz.options.map((opt, idx) => {
                      const isSelected = selectedQuizOption === idx;
                      const isCorrect = idx === stage.quiz?.correctIndex;

                      let optClass = 'bg-white dark:bg-navy-900 border-slate-200 dark:border-navy-700 text-slate-700 dark:text-slate-300';
                      if (isSelected) {
                        optClass = 'border-teal-500 ring-2 ring-teal-500/20 text-teal-900 dark:text-teal-200 font-bold';
                      }
                      if (isQuizSubmitted) {
                        if (isCorrect) {
                          optClass = 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 text-emerald-900 dark:text-emerald-200 font-bold';
                        } else if (isSelected && !isCorrect) {
                          optClass = 'bg-rose-50 dark:bg-rose-950/40 border-rose-500 text-rose-900 dark:text-rose-200 line-through';
                        }
                      }

                      return (
                        <button
                          key={idx}
                          disabled={isQuizSubmitted}
                          onClick={() => setSelectedQuizOption(idx)}
                          className={`w-full text-left p-3 rounded-xl border text-xs transition-all flex items-center justify-between ${optClass}`}
                        >
                          <span>{opt}</span>
                          {isQuizSubmitted && isCorrect && <Check className="w-4 h-4 text-emerald-500" />}
                        </button>
                      );
                    })}
                  </div>

                  {!isQuizSubmitted ? (
                    <button
                      disabled={selectedQuizOption === null}
                      onClick={() => setIsQuizSubmitted(true)}
                      className="mt-2 px-4 py-2 rounded-xl text-xs font-bold bg-teal-500 hover:bg-teal-600 disabled:opacity-40 text-navy-950 transition-all shadow-sm"
                    >
                      Verify Answer
                    </button>
                  ) : (
                    <div className="text-xs pt-1 text-slate-600 dark:text-slate-300">
                      💡 <strong>Explanation:</strong> {stage.quiz.explanation}
                    </div>
                  )}
                </div>
              )}
            </>
          )}

          {/* TAB 2: UNIVERSITY EXAM NOTES & BANK */}
          {activeTab === 'exam' && stage.content.examNotes && (
            <div className="space-y-6 animate-in fade-in">
              <div className="space-y-1">
                <span className="text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                  <GraduationCap className="w-4 h-4" />
                  <span>University Examination Preparation Bank</span>
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-navy-900 dark:text-white">
                  Exam Notes: {stage.title}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Comprehensive questions directly compiled from university past papers and syllabus requirements.
                </p>
              </div>

              {/* 1-Mark Questions */}
              {stage.content.examNotes.marks1Questions.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 pb-1 border-b border-slate-200 dark:border-navy-800">
                    <span className="px-2.5 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300 text-[11px] font-bold">1 Mark</span>
                    <h3 className="font-bold text-xs uppercase tracking-wider text-slate-700 dark:text-slate-300">
                      Short Definitions, Syntax & Rules
                    </h3>
                  </div>
                  <div className="space-y-2">
                    {stage.content.examNotes.marks1Questions.map((q, idx) => (
                      <div key={idx} className="p-3 rounded-xl bg-slate-50 dark:bg-navy-950/70 border border-slate-200/90 dark:border-navy-800 space-y-1 text-xs">
                        <div className="font-bold text-navy-950 dark:text-white flex items-start gap-2">
                          <span className="text-blue-500 font-mono font-bold">Q{idx + 1}.</span>
                          <span>{q.q}</span>
                        </div>
                        <div className="pl-5 text-slate-600 dark:text-slate-300 font-mono text-[11px]">
                          <strong>Ans:</strong> {q.a}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 2-Mark Questions */}
              {stage.content.examNotes.marks2Questions.length > 0 && (
                <div className="space-y-3 pt-2">
                  <div className="flex items-center gap-2 pb-1 border-b border-slate-200 dark:border-navy-800">
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-[11px] font-bold">2 Marks</span>
                    <h3 className="font-bold text-xs uppercase tracking-wider text-slate-700 dark:text-slate-300">
                      Conceptual Differentiations & Explanations
                    </h3>
                  </div>
                  <div className="space-y-2.5">
                    {stage.content.examNotes.marks2Questions.map((q, idx) => (
                      <div key={idx} className="p-3.5 rounded-xl bg-emerald-50/40 dark:bg-emerald-950/20 border border-emerald-200/80 dark:border-emerald-800/40 space-y-1.5 text-xs">
                        <div className="font-bold text-navy-950 dark:text-white flex items-start gap-2">
                          <span className="text-emerald-600 font-mono font-bold">Q{idx + 1}.</span>
                          <span>{q.q}</span>
                        </div>
                        <div className="pl-5 text-slate-700 dark:text-slate-300 leading-relaxed">
                          <strong>Ans:</strong> {q.a}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 4-Mark Questions */}
              {stage.content.examNotes.marks4Questions.length > 0 && (
                <div className="space-y-3 pt-2">
                  <div className="flex items-center gap-2 pb-1 border-b border-slate-200 dark:border-navy-800">
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 text-[11px] font-bold">4 Marks</span>
                    <h3 className="font-bold text-xs uppercase tracking-wider text-slate-700 dark:text-slate-300">
                      Evaluations, Precedence Tracing & Dry Runs
                    </h3>
                  </div>
                  <div className="space-y-3">
                    {stage.content.examNotes.marks4Questions.map((q, idx) => (
                      <div key={idx} className="p-4 rounded-xl bg-amber-50/40 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-800/40 space-y-2 text-xs">
                        <div className="font-bold text-navy-950 dark:text-white flex items-start gap-2">
                          <span className="text-amber-600 font-mono font-bold">Q{idx + 1}.</span>
                          <span>{q.q}</span>
                        </div>
                        <div className="pl-5 text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-wrap">
                          <strong>Solution:</strong><br />{q.a}
                        </div>
                        {q.code && (
                          <pre className="p-3 rounded-lg font-mono text-[11px] bg-navy-950 text-emerald-300 border border-navy-800 overflow-x-auto">
                            {q.code}
                          </pre>
                        )}
                        {q.dryRun && (
                          <div className="p-2.5 rounded-lg bg-white dark:bg-navy-900 border border-amber-300/60 dark:border-amber-800/60 text-[11px] font-mono text-slate-700 dark:text-slate-300 whitespace-pre-wrap">
                            <strong>Execution Trace / Dry-Run Table:</strong><br />{q.dryRun}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 6-Mark Questions */}
              {stage.content.examNotes.marks6Questions.length > 0 && (
                <div className="space-y-3 pt-2">
                  <div className="flex items-center gap-2 pb-1 border-b border-slate-200 dark:border-navy-800">
                    <span className="px-2.5 py-0.5 rounded-full bg-purple-100 dark:bg-purple-950 text-purple-800 dark:text-purple-300 text-[11px] font-bold">6 Marks</span>
                    <h3 className="font-bold text-xs uppercase tracking-wider text-slate-700 dark:text-slate-300">
                      Full Engineering Problems (Theory, Algorithm & Complete Code)
                    </h3>
                  </div>
                  <div className="space-y-4">
                    {stage.content.examNotes.marks6Questions.map((q, idx) => (
                      <div key={idx} className="p-4 rounded-2xl bg-purple-50/40 dark:bg-purple-950/20 border border-purple-200/80 dark:border-purple-800/40 space-y-3 text-xs">
                        <div className="font-bold text-navy-950 dark:text-white flex items-start gap-2 text-sm">
                          <span className="text-purple-600 font-mono font-bold">Q{idx + 1}.</span>
                          <span>{q.q}</span>
                        </div>

                        {q.theory && (
                          <div className="p-3 rounded-xl bg-white dark:bg-navy-900 border border-purple-200 dark:border-purple-800/40 space-y-1">
                            <span className="font-bold text-purple-900 dark:text-purple-200 uppercase text-[10px] tracking-wider">
                              Theoretical Principle
                            </span>
                            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                              {q.theory}
                            </p>
                          </div>
                        )}

                        {q.algorithm && q.algorithm.length > 0 && (
                          <div className="p-3 rounded-xl bg-white dark:bg-navy-900 border border-purple-200 dark:border-purple-800/40 space-y-1">
                            <span className="font-bold text-purple-900 dark:text-purple-200 uppercase text-[10px] tracking-wider">
                              Step-by-Step Algorithm
                            </span>
                            <ol className="list-decimal list-inside space-y-1 text-slate-700 dark:text-slate-300">
                              {q.algorithm.map((step, sIdx) => (
                                <li key={sIdx}>{step}</li>
                              ))}
                            </ol>
                          </div>
                        )}

                        <div className="space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-purple-900 dark:text-purple-200 uppercase text-[10px] tracking-wider">
                              Complete Source Code
                            </span>
                            <button
                              onClick={() => handleCopyCode(q.sourceCode)}
                              className="text-[10px] text-slate-400 hover:text-purple-500 font-bold flex items-center gap-1"
                            >
                              <Copy className="w-3 h-3" />
                              <span>Copy</span>
                            </button>
                          </div>
                          <pre className="p-3.5 rounded-xl font-mono text-xs bg-navy-950 text-emerald-300 border border-navy-800 overflow-x-auto leading-relaxed">
                            {q.sourceCode}
                          </pre>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 font-mono text-[11px]">
                          <div className="p-2.5 rounded-lg bg-slate-100 dark:bg-navy-950 border border-slate-200 dark:border-navy-800">
                            <strong>Sample Input:</strong><br />{q.sampleInput}
                          </div>
                          <div className="p-2.5 rounded-lg bg-slate-100 dark:bg-navy-950 border border-slate-200 dark:border-navy-800">
                            <strong>Expected Output:</strong><br />{q.expectedOutput}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: PLAY CONCEPT GAME */}
          {activeTab === 'game' && (
            <div className="space-y-4 animate-in fade-in">
              <div className="space-y-1">
                <span className="text-xs font-bold text-teal-600 dark:text-teal-400 uppercase tracking-wider">
                  Interactive Game Learning Mode
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-navy-900 dark:text-white">
                  Learn "{stage.title}" by Playing
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Select a mini-game below to explore the concept interactively. Complete the challenge to earn XP!
                </p>
              </div>

              <ConceptGameHub stage={stage} courseId={courseId} />
            </div>
          )}

          {/* TAB 4: HANDS-ON PRACTICE LAB */}
          {activeTab === 'lab' && (
            <div className="space-y-4 animate-in fade-in">
              <div className="space-y-1">
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
                  Live Code Experiment Sandbox (Judge0 CE Compiler)
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-navy-900 dark:text-white">
                  Hands-on Code Lab: {stage.title}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Modify the source code, test custom inputs, and compile with GCC in real time!
                </p>
              </div>

              {stage.topicId === 'cpp-u2-t4' || stage.id.startsWith('cpp-u2-t4') || stage.topicId === 'c-u2-t1' || stage.id.startsWith('c-u2-t1') ? (
                <InteractiveOperatorLab
                  initialCode={stage.content.codeSnippet}
                  expectedOutput={stage.content.expectedOutput}
                  title={stage.title}
                  lessonExplanation={stage.content.explanation}
                  hints={stage.content.pointsToRemember}
                  defaultStdin="10\n3"
                  onPassedTests={() => handleMarkCompleted()}
                />
              ) : (
                <HandsOnCodeLab
                  initialCodeSnippet={stage.content.codeSnippet}
                  expectedOutput={stage.content.expectedOutput}
                  conceptTitle={stage.title}
                />
              )}
            </div>
          )}

          {/* TAB 5: FINAL 50-MARK MOCK EXAMINATION */}
          {activeTab === 'mock' && stage.content.mockExam && (
            <div className="space-y-4 animate-in fade-in">
              <MockExamRunner
                examData={stage.content.mockExam}
                onExamCompleted={(score, maxMarks) => {
                  if (score / maxMarks >= 0.7) {
                    handleMarkCompleted();
                  }
                }}
              />
            </div>
          )}

        </div>

        {/* Bottom Navigation & Completion Bar */}
        <div className="px-6 py-4 border-t border-navy-100 dark:border-navy-800 flex items-center justify-between bg-slate-50/50 dark:bg-navy-950/60">

          <button
            disabled={!hasPrev}
            onClick={handlePrev}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-navy-800 disabled:opacity-40 disabled:pointer-events-none flex items-center gap-1.5 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Previous Stage</span>
          </button>

          <button
            onClick={handleMarkCompleted}
            className={`px-5 py-2 rounded-xl text-xs font-bold transition-all shadow-soft flex items-center gap-1.5 ${
              isCompleted
                ? 'bg-emerald-600 text-white'
                : 'bg-teal-500 hover:bg-teal-600 text-navy-950'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{isCompleted ? 'Completed ✓' : 'Mark as Completed'}</span>
          </button>

          <button
            disabled={!hasNext}
            onClick={handleNext}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-navy-800 disabled:opacity-40 disabled:pointer-events-none flex items-center gap-1.5 transition-colors"
          >
            <span className="hidden sm:inline">Next Stage</span>
            <ChevronRight className="w-4 h-4" />
          </button>

        </div>

      </div>

    </div>
  );
};