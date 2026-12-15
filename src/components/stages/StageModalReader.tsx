import React, { useState, useEffect } from 'react';
import { Stage, CourseId } from '@/types';
import { db } from '@/services/db';
import { backendApi } from '@/services/backendApi';
import confetti from 'canvas-confetti';
import { ConceptGameHub } from '@/components/games/ConceptGameHub';
import { HandsOnCodeLab } from '@/components/games/HandsOnCodeLab';
import { InteractiveOperatorLab } from '@/components/code-editor/InteractiveOperatorLab';
import { MockExamRunner } from '@/components/stages/MockExamRunner';
import { Unit1StageWorkspace } from '@/components/unit1/Unit1StageWorkspace';
import { BackButton } from '@/components/common/BackButton';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  BookOpen,
  Code2,
  Terminal,
  Lightbulb,
  AlertCircle,
  Sparkles,
  Check,
  HelpCircle,
  Award,
  Copy,
  Target,
  BrainCircuit,
  Table,
  AlertTriangle,
  FileText,
  GraduationCap,
  Lock,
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
}) => {
  if (stage.content.storyIntro || stage.content.gameConfig) {
    return (
      <Unit1StageWorkspace
        stage={stage}
        allStages={allStages}
        courseId={courseId}
        userId={userId}
        onClose={onClose}
        onNavigateStage={onNavigateStage}
        onProgressUpdated={onProgressUpdated}
      />
    );
  }

  const [selectedQuizOption, setSelectedQuizOption] = useState<number | null>(null);
  const [isQuizSubmitted, setIsQuizSubmitted] = useState(false);
  const [savedQuizMark, setSavedQuizMark] = useState<{ score: number; maxScore: number } | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);
  const [showExamBank, setShowExamBank] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    const rec = db.getUnit1StageRecord(userId, stage.id);
    const cleared = db.getStudentStageProgress(userId, courseId).completedStageIds.includes(stage.id);
    const locked = Boolean(rec && (rec.attemptsCount >= 1 || rec.status === 'COMPLETED')) || (cleared && Boolean(stage.quiz));

    if (locked && stage.quiz) {
      const savedIdx = rec?.bossAnswers?.quiz !== undefined ? Number(rec.bossAnswers.quiz) : null;
      setSelectedQuizOption(savedIdx !== null && !Number.isNaN(savedIdx) && savedIdx >= 0 ? savedIdx : null);
      setIsQuizSubmitted(true);
      setSavedQuizMark({
        score: rec && rec.attemptsCount >= 1 ? rec.bossScore : (cleared ? 1 : 0),
        maxScore: rec?.bossMaxScore && rec.bossMaxScore > 0 ? rec.bossMaxScore : 1,
      });
    } else {
      setSelectedQuizOption(null);
      setIsQuizSubmitted(false);
      setSavedQuizMark(null);
    }
    setShowExamBank(false);
  }, [stage.id, stage.quiz, userId, courseId]);

  // Check completion
  const progress = db.getStudentStageProgress(userId, courseId);
  const isCompleted = progress.completedStageIds.includes(stage.id);

  // Sort stages by number
  const sortedStages = [...allStages].sort((a, b) => a.stageNumber - b.stageNumber);
  const currentIndex = sortedStages.findIndex((s) => s.id === stage.id);
  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex < sortedStages.length - 1;

  const handleMarkCompleted = () => {
    db.markStageCompleted(userId, courseId, stage.id);
    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.6 },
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
      onNavigateStage(sortedStages[currentIndex + 1]);
    }
  };

  const handlePrev = () => {
    if (hasPrev) {
      onNavigateStage(sortedStages[currentIndex - 1]);
    }
  };

  return (
    <div className="max-w-4xl w-full mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6 space-y-6 animate-in fade-in duration-200">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-navy-100 dark:border-navy-800">
        <div className="flex items-center gap-2 sm:gap-3">
          <BackButton
            onClick={onClose}
            contextText={`Step ${stage.stageNumber} of ${sortedStages.length}`}
            className="flex-shrink-0"
          />
        </div>

        {isCompleted && (
          <span className="flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Completed</span>
          </span>
        )}
      </div>

      {/* Unified Scrolling Content */}
      <div className="bg-white dark:bg-navy-900 border border-navy-100 dark:border-navy-800 rounded-2xl sm:rounded-3xl p-5 sm:p-8 shadow-soft space-y-7">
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
        <div className="p-5 rounded-2xl bg-slate-50/70 dark:bg-navy-950/60 border border-slate-200/80 dark:border-navy-800 space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5 text-teal-500" />
            <span>Concept &amp; Detailed Explanation</span>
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
                  {def}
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
              <span>Syntax &amp; Grammar</span>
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
              <span>Real-World Example</span>
            </div>
            <p className="leading-relaxed">{stage.content.realLifeExample}</p>
          </div>
        )}

        {/* 8. Comparison Tables */}
        {stage.content.comparisonTables &&
          stage.content.comparisonTables.map((tbl, idx) => (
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
                        <th key={hIdx} className="px-3 py-2 border-b border-slate-200 dark:border-navy-800">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-navy-800">
                    {tbl.rows.map((r, rIdx) => (
                      <tr key={rIdx} className="hover:bg-slate-50 dark:hover:bg-navy-800/50">
                        {r.map((cell, cIdx) => (
                          <td key={cIdx} className="px-3 py-2 text-slate-700 dark:text-slate-300 font-mono text-[11px]">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}

        {/* 9. Code Example & Line-by-Line */}
        {stage.content.codeSnippet && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-teal-500" />
                <span>Code Example</span>
              </h3>
              <button
                onClick={() => handleCopyCode(stage.content.codeSnippet || '')}
                className="flex items-center gap-1 text-[11px] font-semibold text-slate-400 hover:text-teal-500 transition-colors"
              >
                <Copy className="w-3 h-3" />
                <span>{copiedCode ? 'Copied!' : 'Copy Code'}</span>
              </button>
            </div>
            <pre className="p-4 rounded-2xl font-mono text-xs bg-navy-950 text-emerald-300 border border-navy-800 overflow-x-auto leading-relaxed shadow-inner">
              {stage.content.codeSnippet}
            </pre>

            {stage.content.lineByLineExplanation && stage.content.lineByLineExplanation.length > 0 && (
              <div className="space-y-1.5 pt-1">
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
            )}
          </div>
        )}

        {/* 10. Interactive Task (Mixed Inline) */}
        <div className="space-y-2">
          <ConceptGameHub stage={stage} courseId={courseId} />
        </div>

        {/* 11. Hands-On Practical Lab (Mixed Inline) */}
        <div className="space-y-2">
          {stage.topicId === 'cpp-u2-t4' ||
          stage.id.startsWith('cpp-u2-t4') ||
          stage.topicId === 'c-u2-t1' ||
          stage.id.startsWith('c-u2-t1') ? (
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

        {/* 12. Solved Step-by-Step Numerical Examples */}
        {stage.content.solvedExamples && stage.content.solvedExamples.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
              <span>Step-by-Step Solved Examples</span>
            </h3>
            <div className="space-y-3">
              {stage.content.solvedExamples.map((ex, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-amber-50/40 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-800/40 space-y-2">
                  <div className="font-bold text-xs text-amber-950 dark:text-amber-200 flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center font-bold text-[10px]">
                      {idx + 1}
                    </span>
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
                    <strong>Final Result:</strong>{' '}
                    <span className="font-mono text-emerald-600 dark:text-emerald-400">{ex.result}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 13. Common Mistakes & Points to Remember */}
        {stage.content.commonMistakes && stage.content.commonMistakes.length > 0 && (
          <div className="p-4 rounded-2xl bg-rose-50/60 dark:bg-rose-950/25 border border-rose-200 dark:border-rose-800/60 space-y-2">
            <div className="font-bold flex items-center gap-1.5 text-rose-900 dark:text-rose-200 text-xs uppercase tracking-wider">
              <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400" />
              <span>Common Mistakes &amp; Traps</span>
            </div>
            <ul className="space-y-1.5">
              {stage.content.commonMistakes.map((mistake, idx) => (
                <li key={idx} className="text-xs text-rose-950 dark:text-rose-200 flex items-start gap-1.5">
                  <span className="text-rose-500 font-bold">•</span>
                  <span>{mistake}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {stage.content.pointsToRemember && stage.content.pointsToRemember.length > 0 && (
          <div className="space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 text-coral-500" />
              <span>Important Points to Remember</span>
            </h3>
            <ul className="space-y-1.5">
              {stage.content.pointsToRemember.map((point, idx) => (
                <li key={idx} className="text-xs text-slate-700 dark:text-slate-300 flex items-start gap-2">
                  <span className="text-teal-500 font-bold">•</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {stage.content.revisionNotes && stage.content.revisionNotes.length > 0 && (
          <div className="p-4 rounded-2xl bg-blue-50/60 dark:bg-blue-950/25 border border-blue-200 dark:border-blue-800/60 space-y-2">
            <div className="font-bold flex items-center gap-1.5 text-blue-900 dark:text-blue-200 text-xs uppercase tracking-wider">
              <FileText className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <span>Quick Revision Summary</span>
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

        {/* Collapsible Exam Bank */}
        {stage.content.examNotes && (
          <div className="rounded-xl border border-slate-200 dark:border-navy-800 overflow-hidden">
            <button
              type="button"
              onClick={() => setShowExamBank((v) => !v)}
              className="w-full px-4 py-3 bg-slate-50 dark:bg-navy-950 flex items-center justify-between text-xs font-bold text-navy-950 dark:text-white"
            >
              <span className="flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-amber-500" />
                <span>Exam Questions &amp; Model Answers</span>
              </span>
              {showExamBank ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
            {showExamBank && (
              <div className="p-4 space-y-3 text-xs">
                {stage.content.examNotes.marks1Questions.map((q, idx) => (
                  <div key={`m1-${idx}`} className="p-3 rounded-lg bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-navy-800">
                    <p className="font-bold">{q.q}</p>
                    <p className="text-slate-600 dark:text-slate-300 mt-1">{q.a}</p>
                  </div>
                ))}
                {stage.content.examNotes.marks2Questions.map((q, idx) => (
                  <div key={`m2-${idx}`} className="p-3 rounded-lg bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-navy-800">
                    <p className="font-bold">{q.q}</p>
                    <p className="text-slate-600 dark:text-slate-300 mt-1">{q.a}</p>
                  </div>
                ))}
                {stage.content.examNotes.marks4Questions.map((q, idx) => (
                  <div key={`m4-${idx}`} className="p-3 rounded-lg bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-navy-800">
                    <p className="font-bold">{q.q}</p>
                    <p className="text-slate-600 dark:text-slate-300 mt-1 whitespace-pre-wrap">{q.a}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Knowledge Check Quiz */}
        {stage.quiz && (
          <div className="p-5 rounded-2xl bg-teal-50/50 dark:bg-teal-950/20 border border-teal-200 dark:border-teal-800/60 space-y-3">
            <div className="flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-teal-600 dark:text-teal-400" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300">
                Stage Check
              </h3>
            </div>
            <p className="text-xs sm:text-sm font-semibold text-navy-900 dark:text-white">
              {stage.quiz.question}
            </p>
            <div className="space-y-2 pt-1">
              {stage.quiz.options.map((opt, idx) => {
                const isSelected = selectedQuizOption === idx;
                const isCorrect = idx === stage.quiz?.correctIndex;
                let optClass =
                  'bg-white dark:bg-navy-900 border-slate-200 dark:border-navy-700 text-slate-700 dark:text-slate-300';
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
                onClick={async () => {
                  if (isQuizSubmitted || !stage.quiz || selectedQuizOption === null) return;
                  const isRight = selectedQuizOption === stage.quiz.correctIndex;
                  const score = isRight ? 1 : 0;
                  setIsQuizSubmitted(true);
                  setSavedQuizMark({ score, maxScore: 1 });
                  db.recordUnit1SectionLocally(
                    userId,
                    courseId,
                    stage.unitId,
                    stage.topicId,
                    stage.id,
                    'boss',
                    score,
                    1,
                    isRight,
                    stage.xpReward || 100,
                    { quiz: selectedQuizOption }
                  );
                  if (isRight) {
                    db.markStageCompleted(userId, courseId, stage.id);
                  }
                  backendApi
                    .submitStageActivity({
                      courseId,
                      unitId: stage.unitId,
                      topicId: stage.topicId,
                      stageId: stage.id,
                      activityKey: 'boss',
                      score,
                      maxScore: 1,
                      passed: isRight,
                    })
                    .catch(() => {});
                  onProgressUpdated();
                }}
                className="mt-2 px-4 py-2 rounded-xl text-xs font-bold bg-teal-500 hover:bg-teal-600 disabled:opacity-40 text-navy-950 transition-all shadow-sm"
              >
                Verify & Lock Answer
              </button>
            ) : (
              <div className="space-y-2 pt-1">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-100 dark:bg-navy-900 border border-slate-200 dark:border-navy-700 text-[11px] font-bold text-slate-700 dark:text-slate-300">
                  <Lock className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                  <span>
                    Attempt Locked • Permanent Mark:{' '}
                    {savedQuizMark ? `${savedQuizMark.score}/${savedQuizMark.maxScore}` : 'Recorded'}
                  </span>
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-300">
                  <strong>Explanation:</strong> {stage.quiz.explanation}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Inline Assessment if MockExam exists */}
        {stage.content.mockExam && (
          <div className="space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">
              <Award className="w-4 h-4" />
              <span>Final Assessment</span>
            </div>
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
      <div className="px-4 sm:px-6 py-4 rounded-2xl border border-navy-100 dark:border-navy-800 flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-navy-900 shadow-soft-sm">
        <button
          disabled={!hasPrev}
          onClick={handlePrev}
          className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800 disabled:opacity-40 disabled:pointer-events-none flex items-center gap-1.5 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Previous Stage</span>
        </button>

        <button
          onClick={handleMarkCompleted}
          className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-soft flex items-center gap-1.5 ${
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
          className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800 disabled:opacity-40 disabled:pointer-events-none flex items-center gap-1.5 transition-colors"
        >
          <span>Next Stage</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
