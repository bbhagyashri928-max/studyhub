import React, { useState, useEffect, useMemo } from 'react';
import { Stage, CourseId, StageActivityKey, StageProgressRecord } from '@/types';
import { db } from '@/services/db';
import { backendApi } from '@/services/backendApi';
import { compilerService } from '@/services/compiler';
import { StageVisualDemo } from './StageVisualDemo';
import { StageInteractiveExplorer } from './StageInteractiveExplorer';
import { StageMiniGame } from './StageMiniGame';
import { BackButton } from '@/components/common/BackButton';
import confetti from 'canvas-confetti';
import {
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  XCircle,
  Play,
  RotateCcw,
  Copy,
  Check,
  Lightbulb,
  Sparkles,
  Zap,
  Award,
  Terminal,
  BookOpen,
  AlertTriangle,
  HelpCircle,
  Lock,
} from 'lucide-react';

const VISUAL_DEMO_STAGES = new Set([
  'c-u1-t1-s4', // 6 SVG Flowchart Shapes Gallery
  'c-u1-t2-s5', // Compile -> Link -> Run Pipeline
  'c-u1-t4-s5', // RAM Memory Box Assignment Trace
  'c-u1-t5-s1', // Stack vs Data Segment Memory Snapshot
  'c-u2-t4-s4', // Pointer & Address (& and *) Memory Boxes
  'c-u3-t1-s1', // Control Flow Flowchart Overview
  'c-u3-t3-s1', // Entry-Controlled vs Exit-Controlled Flowcharts
  'c-u4-t1-s1', // Contiguous 1D Array Memory Lockers
  'c-u4-t2-s1', // 2D Matrix Grid Coordinates
  'c-u4-t3-s1', // Character Array & '\0' Terminator
  'c-u5-t1-s1', // Mixed-Type Structure Student Record
  'c-u5-t2-s1', // Template vs Allocated Variables in RAM
  'c-u5-t5-s1', // Compile-Time Structure Initialization Mapping
]);

interface Unit1StageWorkspaceProps {
  stage: Stage;
  allStages: Stage[];
  courseId: CourseId;
  userId: string;
  onClose: () => void;
  onNavigateStage: (nextStage: Stage) => void;
  onProgressUpdated: () => void;
}

interface UnifiedCheckQuestion {
  id: string;
  difficulty?: 'Easy' | 'Medium' | 'Difficult';
  question: string;
  codeSnippet?: string;
  options: string[];
  correctAnswer: string;
  hint?: string;
  explanation: string;
}

/**
 * Render inline markdown (**bold**, *italic*, `code`) cleanly without leaking raw syntax.
 */
function renderCleanInline(text: string): React.ReactNode {
  const tokens = text.split(/(\*\*[^*]+\*\*|\*[^*\n]+\*|`[^`]+`)/g);
  return tokens.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-bold text-navy-950 dark:text-white">
          {renderCleanInline(part.slice(2, -2))}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return (
        <em key={idx} className="italic text-slate-800 dark:text-slate-100">
          {part.slice(1, -1)}
        </em>
      );
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code
          key={idx}
          className="px-1.5 py-0.5 mx-0.5 rounded bg-slate-100 dark:bg-navy-800 text-teal-700 dark:text-teal-300 font-mono text-[0.88em] border border-slate-200/70 dark:border-navy-700"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

/**
 * Render multi-block explanation markdown (headings, fenced code blocks, lists, paragraphs).
 */
function renderRichExplanation(raw: string): React.ReactNode {
  if (!raw) return null;
  const blocks: React.ReactNode[] = [];
  const fenceSplit = raw.split(/(```[\s\S]*?```)/g);

  fenceSplit.forEach((segment, segIdx) => {
    if (segment.startsWith('```') && segment.endsWith('```')) {
      const codeBody = segment.replace(/^```[a-zA-Z]*\n?/, '').replace(/```$/, '').trim();
      blocks.push(
        <pre
          key={`code-${segIdx}`}
          className="my-3 p-4 rounded-xl bg-navy-950 text-emerald-300 font-mono text-xs sm:text-sm overflow-x-auto border border-navy-800 leading-relaxed"
        >
          {codeBody}
        </pre>
      );
      return;
    }

    const lines = segment.split('\n');
    let listItems: Array<{ ordered: boolean; text: string }> = [];
    let paragraphLines: string[] = [];

    const flushParagraph = (keyPrefix: string) => {
      if (paragraphLines.length === 0) return;
      const joined = paragraphLines.join(' ').trim();
      if (joined) {
        blocks.push(
          <p key={keyPrefix} className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-200 leading-relaxed">
            {renderCleanInline(joined)}
          </p>
        );
      }
      paragraphLines = [];
    };

    const flushList = (keyPrefix: string) => {
      if (listItems.length === 0) return;
      const isOrdered = listItems[0].ordered;
      const Tag = isOrdered ? 'ol' : 'ul';
      blocks.push(
        <Tag
          key={keyPrefix}
          className={`space-y-2 my-2 pl-5 ${isOrdered ? 'list-decimal' : 'list-disc'} text-sm sm:text-[15px] text-slate-700 dark:text-slate-200`}
        >
          {listItems.map((item, i) => (
            <li key={i} className="leading-relaxed pl-1">
              {renderCleanInline(item.text)}
            </li>
          ))}
        </Tag>
      );
      listItems = [];
    };

    lines.forEach((line, lineIdx) => {
      const trimmed = line.trim();
      if (!trimmed) {
        flushParagraph(`p-${segIdx}-${lineIdx}`);
        flushList(`l-${segIdx}-${lineIdx}`);
        return;
      }

      if (trimmed.startsWith('### ') || trimmed.startsWith('## ')) {
        flushParagraph(`p-${segIdx}-${lineIdx}`);
        flushList(`l-${segIdx}-${lineIdx}`);
        const headingText = trimmed.replace(/^#{2,3}\s+/, '');
        blocks.push(
          <h4
            key={`h-${segIdx}-${lineIdx}`}
            className="text-sm sm:text-base font-extrabold text-navy-950 dark:text-white pt-2 flex items-center gap-2"
          >
            <span className="w-1.5 h-4 rounded-full bg-teal-500 inline-block flex-shrink-0" />
            <span>{renderCleanInline(headingText)}</span>
          </h4>
        );
        return;
      }

      const orderedMatch = trimmed.match(/^\d+\.\s+(.*)$/);
      const bulletMatch = trimmed.match(/^[-•*]\s+(.*)$/);
      if (orderedMatch || bulletMatch) {
        flushParagraph(`p-${segIdx}-${lineIdx}`);
        const ordered = Boolean(orderedMatch);
        const itemText = (orderedMatch ? orderedMatch[1] : bulletMatch![1]).trim();
        if (listItems.length > 0 && listItems[0].ordered !== ordered) {
          flushList(`l-${segIdx}-${lineIdx}-switch`);
        }
        listItems.push({ ordered, text: itemText });
        return;
      }

      flushList(`l-${segIdx}-${lineIdx}`);
      paragraphLines.push(trimmed);
    });

    flushParagraph(`p-${segIdx}-end`);
    flushList(`l-${segIdx}-end`);
  });

  return <div className="space-y-2.5">{blocks}</div>;
}

const PointBadge: React.FC<{ number: number; title: string; badgeColor?: string }> = ({
  number,
  title,
  badgeColor = 'bg-teal-500 text-navy-950',
}) => (
  <div className="flex items-center gap-3 pb-3 border-b border-slate-100 dark:border-navy-800/80">
    <span
      className={`px-2.5 py-1 rounded-lg text-xs font-extrabold tracking-wide flex-shrink-0 ${badgeColor}`}
    >
      Point {number}
    </span>
    <h2 className="text-base sm:text-lg font-extrabold text-navy-950 dark:text-white leading-snug">
      {title}
    </h2>
  </div>
);

export const Unit1StageWorkspace: React.FC<Unit1StageWorkspaceProps> = ({
  stage,
  allStages,
  courseId,
  userId,
  onClose,
  onNavigateStage,
  onProgressUpdated,
}) => {
  const [totalXp, setTotalXp] = useState<number>(0);
  const [newBadgeBanner, setNewBadgeBanner] = useState<string | null>(null);

  // Hands-on live C code editor state
  const initialCode = stage.content.codingLab?.starterCode || stage.content.codeSnippet || '';
  const [codeValue, setCodeValue] = useState<string>(initialCode);
  const [stdinValue, setStdinValue] = useState<string>(stage.content.codingLab?.stdin || '');
  const [runOutput, setRunOutput] = useState<string | null>(null);
  const [runError, setRunError] = useState<string | null>(null);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [codeCopied, setCodeCopied] = useState<boolean>(false);
  const [labPassed, setLabPassed] = useState<boolean>(false);
  const [showLabHints, setShowLabHints] = useState<boolean>(false);

  // Fun task completion state
  const [activityPassed, setActivityPassed] = useState<boolean>(false);

  // Unified Check Your Understanding state
  const [checkAnswers, setCheckAnswers] = useState<Record<string, string>>({});
  const [revealedHints, setRevealedHints] = useState<Record<string, boolean>>({});
  const [checkSubmitted, setCheckSubmitted] = useState<boolean>(false);
  const [stageQuestionLocked, setStageQuestionLocked] = useState<boolean>(false);
  const [checkResult, setCheckResult] = useState<{
    passed: boolean;
    score: number;
    total: number;
  } | null>(null);

  const sortedStages = useMemo(
    () => [...allStages].sort((a, b) => a.stageNumber - b.stageNumber),
    [allStages]
  );
  const currentStageIdx = sortedStages.findIndex((s) => s.id === stage.id);
  const prevStage = currentStageIdx > 0 ? sortedStages[currentStageIdx - 1] : null;
  const nextStage =
    currentStageIdx >= 0 && currentStageIdx < sortedStages.length - 1
      ? sortedStages[currentStageIdx + 1]
      : null;

  const isStageAlreadyCleared = db
    .getStudentStageProgress(userId, courseId)
    .completedStageIds.includes(stage.id);

  // Build ONE crisp, progressive question set (no duplicate quiz fatigue)
  const checkQuestions = useMemo<UnifiedCheckQuestion[]>(() => {
    if (stage.content.practiceQuestions && stage.content.practiceQuestions.length > 0) {
      return stage.content.practiceQuestions.map((pq) => ({
        id: pq.id,
        difficulty: pq.difficulty,
        question: pq.question,
        codeSnippet: pq.codeSnippet,
        options: pq.options,
        correctAnswer: pq.options[pq.correctIndex] ?? pq.options[0],
        hint: pq.hint,
        explanation: pq.explanation,
      }));
    }
    if (stage.content.mockExam?.questions && stage.content.mockExam.questions.length > 0) {
      return stage.content.mockExam.questions.map((mq) => ({
        id: mq.id,
        question: mq.question,
        codeSnippet: mq.codeSnippet,
        options: mq.options || [],
        correctAnswer: mq.correctAnswer,
        explanation: mq.explanation,
      }));
    }
    if (stage.quiz) {
      return [
        {
          id: `${stage.id}-quiz`,
          question: stage.quiz.question,
          options: stage.quiz.options,
          correctAnswer: stage.quiz.options[stage.quiz.correctIndex] ?? stage.quiz.options[0],
          explanation: stage.quiz.explanation,
        },
      ];
    }
    return [];
  }, [stage]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    const nextCode = stage.content.codingLab?.starterCode || stage.content.codeSnippet || '';
    setCodeValue(nextCode);
    setStdinValue(stage.content.codingLab?.stdin || '');
    setRunOutput(null);
    setRunError(null);
    setIsRunning(false);
    setCodeCopied(false);
    setShowLabHints(false);

    const stageRecord = db.getUnit1StageRecord(userId, stage.id);
    const cleared = db.getStudentStageProgress(userId, courseId).completedStageIds.includes(stage.id);
    setActivityPassed(cleared || Boolean(stageRecord?.completedSections.includes('activity')));
    setLabPassed(cleared || Boolean(stageRecord?.completedSections.includes('practice')));

    const passThreshold = stage.passingScorePercent ?? 60;
    const isAlreadyAttempted =
      Boolean(stageRecord && (stageRecord.attemptsCount >= 1 || stageRecord.status === 'COMPLETED')) ||
      (cleared && checkQuestions.length > 0);

    if (isAlreadyAttempted && checkQuestions.length > 0) {
      const savedTotal =
        stageRecord?.bossMaxScore && stageRecord.bossMaxScore > 0
          ? stageRecord.bossMaxScore
          : checkQuestions.length;
      const savedScore =
        stageRecord && stageRecord.attemptsCount >= 1
          ? stageRecord.bossScore
          : cleared
            ? savedTotal
            : 0;
      const savedAnswers: Record<string, string> = {};
      if (stageRecord?.bossAnswers) {
        Object.entries(stageRecord.bossAnswers).forEach(([k, v]) => {
          savedAnswers[k] = String(v);
        });
      }
      setCheckAnswers(savedAnswers);
      setCheckSubmitted(true);
      setStageQuestionLocked(true);
      setCheckResult({
        passed:
          stageRecord?.status === 'COMPLETED' ||
          cleared ||
          (savedTotal > 0 && (savedScore / savedTotal) * 100 >= passThreshold),
        score: savedScore,
        total: savedTotal,
      });
    } else {
      setCheckAnswers({});
      setCheckSubmitted(false);
      setStageQuestionLocked(false);
      setCheckResult(null);
    }

    setRevealedHints({});
    setNewBadgeBanner(null);
    setTotalXp(db.getUnit1TotalXp(userId));

    backendApi
      .getGamifiedState(courseId)
      .then((remote) => {
        if (!remote) return;
        db.syncGamifiedStateFromServer(userId, courseId, remote);
        setTotalXp(remote.totalXp);
        const syncedStage = remote.stageProgress.find((sp) => sp.stageId === stage.id);
        if (
          syncedStage &&
          (syncedStage.attemptsCount >= 1 || syncedStage.status === 'COMPLETED') &&
          checkQuestions.length > 0
        ) {
          const syncedMax =
            syncedStage.bossMaxScore > 0 ? syncedStage.bossMaxScore : checkQuestions.length;
          const syncedScore = syncedStage.bossScore;
          if (syncedStage.status === 'COMPLETED') {
            setActivityPassed(true);
            setLabPassed(true);
          }
          setCheckSubmitted(true);
          setStageQuestionLocked(true);
          setCheckResult({
            passed:
              syncedStage.status === 'COMPLETED' ||
              (syncedMax > 0 && (syncedScore / syncedMax) * 100 >= passThreshold),
            score: syncedScore,
            total: syncedMax,
          });
        }
      })
      .catch(() => {});
  }, [stage.id, stage.content.codingLab, stage.content.codeSnippet, stage.passingScorePercent, checkQuestions.length, courseId, userId]);

  const recordMilestone = async (
    activityKey: StageActivityKey,
    score: number = 1,
    maxScore: number = 1,
    passed: boolean = true,
    bossAnswers?: Record<string, string | number>
  ) => {
    const localRes = db.recordUnit1SectionLocally(
      userId,
      courseId,
      stage.unitId,
      stage.topicId,
      stage.id,
      activityKey,
      score,
      maxScore,
      passed,
      stage.xpReward || 100,
      bossAnswers
    );
    setTotalXp(localRes.totalXp);

    try {
      const serverRes = await backendApi.submitStageActivity({
        courseId,
        unitId: stage.unitId,
        topicId: stage.topicId,
        stageId: stage.id,
        activityKey,
        score,
        maxScore,
        passed,
      });

      if (serverRes.ok) {
        setTotalXp(serverRes.totalXp);
        if (serverRes.stageProgress) {
          db.upsertUnit1StageRecord(userId, {
            ...(serverRes.stageProgress as StageProgressRecord),
            bossAnswers: db.getUnit1StageRecord(userId, stage.id)?.bossAnswers ?? bossAnswers,
          });
        }
        if (serverRes.newBadges && serverRes.newBadges.length > 0) {
          const b = serverRes.newBadges[0];
          setNewBadgeBanner(`${b.icon} ${b.title}`);
        }
      }
    } catch {
      // Offline / local fallback already persisted in localStorage
    }
  };

  const handleRunCode = async () => {
    if (!codeValue.trim()) return;
    setIsRunning(true);
    setRunError(null);
    setRunOutput('Compiling & running with GCC...');

    const res = await compilerService.executeCode({
      code: codeValue,
      language: courseId,
      stdin: stdinValue,
    });
    setIsRunning(false);

    if (res.exitCode !== 0 || res.stderr) {
      setRunError(res.stderr || `Process exited with code ${res.exitCode}`);
      setRunOutput(res.stdout || null);
      return;
    }

    const stdoutText = res.stdout || '(Program finished with no output)';
    setRunOutput(stdoutText);

    const keywords = stage.content.codingLab?.validationKeywords || [];
    const matched =
      keywords.length === 0 ||
      keywords.every((kw) => stdoutText.toLowerCase().includes(kw.toLowerCase()));

    if (matched) {
      setLabPassed(true);
      await recordMilestone('practice', 1, 1, true);
      onProgressUpdated();
    }
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(codeValue);
    setCodeCopied(true);
    setTimeout(() => setCodeCopied(false), 1800);
  };

  const handleResetCode = () => {
    setCodeValue(stage.content.codingLab?.starterCode || stage.content.codeSnippet || '');
    setStdinValue(stage.content.codingLab?.stdin || '');
    setRunOutput(null);
    setRunError(null);
  };

  const handleVerifyStep = async () => {
    if (checkQuestions.length === 0) {
      db.markStageCompleted(userId, courseId, stage.id);
      await recordMilestone('concept');
      await recordMilestone('activity');
      await recordMilestone('practice');
      await recordMilestone('exam');
      await recordMilestone('boss');
      confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
      onProgressUpdated();
      return;
    }

    if (stageQuestionLocked) {
      return;
    }

    let correctCount = 0;
    checkQuestions.forEach((q) => {
      if (checkAnswers[q.id] === q.correctAnswer) {
        correctCount += 1;
      }
    });

    const passThreshold = stage.passingScorePercent ?? 60;
    const pct = Math.round((correctCount / checkQuestions.length) * 100);
    const passed = pct >= passThreshold;

    setStageQuestionLocked(true);
    setCheckSubmitted(true);
    setCheckResult({
      passed,
      score: correctCount,
      total: checkQuestions.length,
    });

    if (passed) {
      db.markStageCompleted(userId, courseId, stage.id);
      confetti({ particleCount: 85, spread: 75, origin: { y: 0.6 } });
      await recordMilestone('concept', 1, 1, true);
      await recordMilestone('activity', 1, 1, true);
      await recordMilestone('practice', correctCount, checkQuestions.length, true);
      await recordMilestone('exam', 1, 1, true);
      await recordMilestone('boss', correctCount, checkQuestions.length, true, checkAnswers);
      onProgressUpdated();
    } else {
      await recordMilestone('boss', correctCount, checkQuestions.length, false, checkAnswers);
      onProgressUpdated();
    }
  };

  const hasInteractiveCode = Boolean(stage.content.codingLab || stage.content.codeSnippet);
  const needsStdinInput = Boolean(
    stage.content.codingLab?.stdin || codeValue.includes('scanf(') || codeValue.includes('getchar(')
  );
  const hasLongExplanation = (stage.content.explanation || '').trim().length >= 120;

  let pointCounter = 0;
  const nextPoint = () => {
    pointCounter += 1;
    return pointCounter;
  };

  const p1Concept = nextPoint();
  const p2Breakdown = nextPoint();
  const p3Tables =
    (stage.content.comparisonTables?.length || 0) > 0 ||
    (stage.content.solvedExamples?.length || 0) > 0
      ? nextPoint()
      : null;
  const p4HandsOn = hasInteractiveCode ? nextPoint() : null;
  const p5Check = nextPoint();

  const isCompletedNow = isStageAlreadyCleared || Boolean(checkResult?.passed);

  const difficultyBadge = (diff?: UnifiedCheckQuestion['difficulty']) => {
    if (!diff) return null;
    switch (diff) {
      case 'Easy':
        return 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30';
      case 'Medium':
        return 'bg-amber-500/15 text-amber-300 border-amber-400/30';
      case 'Difficult':
        return 'bg-rose-500/15 text-rose-300 border-rose-400/30';
    }
  };

  return (
    <div className="max-w-4xl w-full mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6 space-y-6 animate-in fade-in duration-200">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200/80 dark:border-navy-800">
        <BackButton
          onClick={onClose}
          contextText={`Step ${stage.stageNumber} of ${sortedStages.length}`}
        />

        <div className="flex items-center gap-2">
          {isCompletedNow && (
            <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Completed</span>
            </span>
          )}
          <span className="px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-700 dark:text-amber-300 text-xs font-bold flex items-center gap-1">
            <Zap className="w-3.5 h-3.5 fill-current" />
            <span>{totalXp} XP</span>
          </span>
        </div>
      </div>

      {/* Hero Header & Story Hook */}
      <section className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#09152B] via-[#0E1F3D] to-[#122A52] border border-[#1C3A6B] text-white p-5 sm:p-7 shadow-lg space-y-4">
        <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
          <span className="px-2.5 py-1 rounded-full bg-teal-500/20 text-teal-300 border border-teal-400/30 uppercase tracking-wider">
            Step {stage.stageNumber} of {sortedStages.length}
          </span>
          {stage.content.textbookNotes?.sectionRef && (
            <span className="px-2.5 py-1 rounded-full bg-white/10 text-slate-200 border border-white/15">
              {stage.content.textbookNotes.sectionRef}
            </span>
          )}
        </div>

        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-white leading-tight">
            {stage.title}
          </h1>
          {stage.subtitle && (
            <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed">
              {stage.subtitle}
            </p>
          )}
        </div>

        {stage.content.storyIntro && (
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-300">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{stage.content.storyIntro.title}</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              {renderCleanInline(stage.content.storyIntro.scenario)}
            </p>
            <p className="pt-0.5 text-xs text-teal-200">
              <span className="font-bold text-teal-300">Think About It: </span>
              {renderCleanInline(stage.content.storyIntro.hookQuestion)}
            </p>
          </div>
        )}
      </section>

      {/* POINT 1: Core Concept & Key Terms */}
      <section className="rounded-2xl bg-white dark:bg-[#0B1528] border border-slate-200/90 dark:border-navy-800 p-5 sm:p-6 shadow-soft-sm space-y-4">
        <PointBadge number={p1Concept} title="Core Concept" />

        {stage.content.textbookNotes?.definition && (
          <div className="p-4 rounded-xl bg-teal-50/70 dark:bg-teal-950/30 border border-teal-200/80 dark:border-teal-800/50 space-y-1.5">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-teal-700 dark:text-teal-300 flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Definition</span>
            </span>
            <p className="text-sm sm:text-base font-medium text-navy-950 dark:text-slate-100 leading-relaxed">
              {renderCleanInline(stage.content.textbookNotes.definition)}
            </p>
          </div>
        )}

        {stage.content.terminology && stage.content.terminology.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {stage.content.terminology.map((item, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-slate-50/90 dark:bg-navy-900/60 border border-slate-200/80 dark:border-navy-800"
              >
                <span className="text-xs font-extrabold text-teal-700 dark:text-teal-300 block">
                  {item.term}
                </span>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                  {renderCleanInline(item.definition)}
                </p>
              </div>
            ))}
          </div>
        )}

        {stage.content.textbookNotes?.accuracyNote && (
          <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-300/70 dark:border-amber-700/50 text-xs text-amber-950 dark:text-amber-200 space-y-1">
            <div className="font-extrabold flex items-center gap-1.5 text-amber-700 dark:text-amber-300">
              <AlertTriangle className="w-4 h-4 flex-shrink-0" />
              <span>Watch Out — Textbook vs Real Compiler</span>
            </div>
            <p className="leading-relaxed whitespace-pre-line">
              {renderCleanInline(stage.content.textbookNotes.accuracyNote)}
            </p>
          </div>
        )}
      </section>

      {/* POINT 2: Step-by-Step Breakdown & Real-Life Connection */}
      <section className="rounded-2xl bg-white dark:bg-[#0B1528] border border-slate-200/90 dark:border-navy-800 p-5 sm:p-6 shadow-soft-sm space-y-5">
        <PointBadge number={p2Breakdown} title="How It Works (Point by Point)" />

        {stage.content.explanation && renderRichExplanation(stage.content.explanation)}

        {/* Only show textbook keyPoints when explanation is short, to avoid repeating the same bullets twice */}
        {!hasLongExplanation &&
          stage.content.textbookNotes?.keyPoints &&
          stage.content.textbookNotes.keyPoints.length > 0 && (
            <div className="space-y-2 pt-1">
              {stage.content.textbookNotes.keyPoints.map((kp, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-slate-50 dark:bg-navy-900/70 border border-slate-200/80 dark:border-navy-800 flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200"
                >
                  <span className="w-5 h-5 rounded-full bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 font-bold text-[11px] flex items-center justify-center flex-shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span className="leading-relaxed">{renderCleanInline(kp)}</span>
                </div>
              ))}
            </div>
          )}

        {stage.content.syntax && (
          <div className="space-y-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Syntax
            </span>
            <pre className="p-3.5 rounded-xl bg-navy-950 text-teal-300 font-mono text-xs overflow-x-auto border border-navy-800 leading-relaxed">
              {stage.content.syntax}
            </pre>
          </div>
        )}

        {stage.content.realLifeExample && (
          <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200/80 dark:border-amber-800/40 space-y-1">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-700 dark:text-amber-300 flex items-center gap-1.5">
              <Lightbulb className="w-3.5 h-3.5" />
              <span>Real-Life Example</span>
            </span>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
              {renderCleanInline(stage.content.realLifeExample)}
            </p>
          </div>
        )}
      </section>

      {/* TAILORED INTERACTIVE EXPLORER OR TARGETED VISUAL TRACE (Only where genuinely helpful) */}
      <StageInteractiveExplorer stageId={stage.id} />

      {VISUAL_DEMO_STAGES.has(stage.id) &&
        stage.content.visualDemo &&
        stage.content.visualDemo.steps.length > 0 && (
          <StageVisualDemo demo={stage.content.visualDemo} />
        )}

      {/* POINT 3: Comparison Tables & Solved Examples (when present) */}
      {p3Tables !== null && (
        <section className="rounded-2xl bg-white dark:bg-[#0B1528] border border-slate-200/90 dark:border-navy-800 p-5 sm:p-6 shadow-soft-sm space-y-5">
          <PointBadge number={p3Tables} title="Quick Reference &amp; Comparison" />

          {stage.content.comparisonTables?.map((table, tIdx) => (
            <div key={tIdx} className="space-y-2">
              <h3 className="text-sm font-extrabold text-navy-950 dark:text-white">
                {table.title}
              </h3>
              <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-navy-800">
                <table className="w-full text-xs sm:text-sm text-left">
                  <thead className="bg-slate-100 dark:bg-navy-950 text-[11px] font-bold uppercase text-slate-600 dark:text-slate-300">
                    <tr>
                      {table.headers.map((h, hIdx) => (
                        <th
                          key={hIdx}
                          className="px-3.5 py-2.5 border-b border-slate-200 dark:border-navy-800 whitespace-nowrap"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-navy-800">
                    {table.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-slate-50/60 dark:hover:bg-navy-900/40">
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className="px-3.5 py-2.5 text-xs text-slate-700 dark:text-slate-200 whitespace-pre-line"
                          >
                            {renderCleanInline(cell)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}

          {stage.content.solvedExamples?.map((ex, eIdx) => (
            <div
              key={eIdx}
              className="p-4 rounded-xl bg-slate-50 dark:bg-navy-900/70 border border-slate-200 dark:border-navy-800 space-y-2"
            >
              <h4 className="text-xs sm:text-sm font-extrabold text-navy-950 dark:text-white">
                {ex.title}
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-300">{ex.problem}</p>
              <ol className="list-decimal pl-5 space-y-1 text-xs text-slate-700 dark:text-slate-200">
                {ex.dryRunSteps.map((step, sIdx) => (
                  <li key={sIdx}>{renderCleanInline(step)}</li>
                ))}
              </ol>
              <div className="text-xs font-bold text-teal-700 dark:text-teal-300 pt-1">
                Result: {ex.result}
              </div>
            </div>
          ))}
        </section>
      )}

      {/* INLINE FUN TASK (Woven naturally where it reinforces the concept) */}
      {stage.content.gameConfig && (
        <StageMiniGame
          config={stage.content.gameConfig}
          simpleMode
          isAlreadyCompleted={activityPassed}
          onGameCompleted={() => {
            setActivityPassed(true);
            void recordMilestone('activity', 1, 1, true);
            onProgressUpdated();
          }}
        />
      )}

      {/* POINT 4: Hands-On Practical & Live C Code Lab */}
      {p4HandsOn !== null && (
        <section className="rounded-2xl bg-white dark:bg-[#0B1528] border border-slate-200/90 dark:border-navy-800 p-5 sm:p-6 shadow-soft-sm space-y-4">
          <PointBadge
            number={p4HandsOn}
            title={stage.content.codingLab?.title || 'Hands-On Practical: Try It in C'}
            badgeColor="bg-indigo-500 text-white"
          />

          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
            {stage.content.codingLab
              ? renderCleanInline(stage.content.codingLab.challenge)
              : 'Run this C code live, then tweak a value or printf() line and run it again to see what changes!'}
          </p>

          {stage.content.lineByLineExplanation && stage.content.lineByLineExplanation.length > 0 && (
            <div className="space-y-1.5">
              {stage.content.lineByLineExplanation.map((item, idx) => (
                <div
                  key={idx}
                  className="p-2.5 rounded-xl bg-slate-50 dark:bg-navy-900/70 border border-slate-200/80 dark:border-navy-800 flex flex-col sm:flex-row sm:items-center gap-2 text-xs"
                >
                  <code className="font-mono text-teal-700 dark:text-teal-300 font-semibold bg-teal-50 dark:bg-teal-950/60 px-2 py-1 rounded sm:w-2/5 overflow-x-auto">
                    {item.line}
                  </code>
                  <span className="text-slate-600 dark:text-slate-300 flex-1">
                    {renderCleanInline(item.explanation)}
                  </span>
                </div>
              ))}
            </div>
          )}

          <div className="rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden shadow-md">
            <div className="px-4 py-2.5 bg-slate-950 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-200">
                <Terminal className="w-4 h-4 text-teal-400" />
                <span>Live C Editor (GCC)</span>
                {labPassed && (
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">
                    ✓ Practical Verified
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                {stage.content.codingLab?.hints && stage.content.codingLab.hints.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setShowLabHints((h) => !h)}
                    className="px-2.5 py-1 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 text-[11px] font-bold flex items-center gap-1"
                  >
                    <Lightbulb className="w-3.5 h-3.5" />
                    <span>{showLabHints ? 'Hide Hint' : 'Hint'}</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] font-semibold flex items-center gap-1"
                >
                  {codeCopied ? <Check className="w-3.5 h-3.5 text-teal-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{codeCopied ? 'Copied' : 'Copy'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleResetCode}
                  className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] font-semibold flex items-center gap-1"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              </div>
            </div>

            {showLabHints && stage.content.codingLab?.hints && (
              <div className="px-4 py-2.5 bg-amber-950/40 border-b border-amber-500/30 text-xs text-amber-200 space-y-1">
                {stage.content.codingLab.hints.map((hint, idx) => (
                  <p key={idx}>💡 {renderCleanInline(hint)}</p>
                ))}
              </div>
            )}

            <textarea
              value={codeValue}
              onChange={(e) => setCodeValue(e.target.value)}
              spellCheck={false}
              rows={Math.min(16, Math.max(7, codeValue.split('\n').length + 1))}
              aria-label="C source code editor"
              className="w-full p-4 bg-navy-950 text-emerald-300 font-mono text-xs sm:text-sm leading-relaxed focus:outline-none resize-y"
            />

            {needsStdinInput && (
              <div className="px-4 py-2.5 bg-slate-950/90 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center gap-2">
                <label className="text-[11px] font-bold text-slate-400 whitespace-nowrap">
                  Input (stdin):
                </label>
                <input
                  type="text"
                  value={stdinValue}
                  onChange={(e) => setStdinValue(e.target.value)}
                  placeholder="Type keyboard input for scanf() here, e.g. 54"
                  className="flex-1 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs font-mono text-white focus:outline-none focus:border-teal-400"
                />
              </div>
            )}

            <div className="px-4 py-3 bg-slate-950 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
              {(stage.content.codingLab?.expectedOutput || stage.content.expectedOutput) && (
                <div className="text-[11px] font-mono text-slate-400">
                  Expected:{' '}
                  <span className="text-slate-200">
                    {(stage.content.codingLab?.expectedOutput || stage.content.expectedOutput || '').replace(/\n/g, ' | ')}
                  </span>
                </div>
              )}
              <button
                type="button"
                disabled={isRunning}
                onClick={handleRunCode}
                className="ml-auto px-4 py-2 rounded-xl bg-teal-500 hover:bg-teal-400 text-navy-950 text-xs font-extrabold flex items-center gap-1.5 disabled:opacity-50 transition-all"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>{isRunning ? 'Compiling & Running...' : 'Compile & Run C Code'}</span>
              </button>
            </div>

            {(runOutput || runError) && (
              <div
                className={`p-4 border-t font-mono text-xs whitespace-pre-wrap ${
                  runError
                    ? 'bg-rose-950/70 border-rose-500/40 text-rose-200'
                    : 'bg-slate-900 border-slate-800 text-emerald-200'
                }`}
              >
                <span className="block text-[10px] uppercase tracking-wider opacity-75 mb-1">
                  {runError ? 'Compiler / Runtime Output' : 'Program Output'}
                </span>
                {runError ? runError : runOutput}
              </div>
            )}
          </div>
        </section>
      )}

      {/* POINT 5: Key Takeaways & Unified Step Check */}
      <section className="rounded-2xl bg-gradient-to-br from-slate-900 to-[#0B172B] border border-slate-800 text-white p-5 sm:p-6 shadow-lg space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/10">
          <div className="flex items-center gap-3">
            <span className="px-2.5 py-1 rounded-lg text-xs font-extrabold tracking-wide bg-teal-500 text-navy-950">
              Point {p5Check}
            </span>
            <h2 className="text-base sm:text-lg font-extrabold text-white">
              Quick Check &amp; Key Takeaways
            </h2>
          </div>
          {isCompletedNow && (
            <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-bold">
              ✓ Step Cleared
            </span>
          )}
        </div>

        {/* Crisp Key Takeaways */}
        {stage.content.pointsToRemember && stage.content.pointsToRemember.length > 0 && (
          <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-400/25 space-y-2">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-300 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Remember These Key Points</span>
            </span>
            <ul className="space-y-1.5 text-xs sm:text-sm text-slate-200">
              {stage.content.pointsToRemember.map((pt, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-emerald-400 font-bold">✓</span>
                  <span>{renderCleanInline(pt)}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {stage.content.commonMistakes && stage.content.commonMistakes.length > 0 && (
          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-400/25 space-y-1.5">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-rose-300 flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>Mistakes to Avoid</span>
            </span>
            <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-slate-200">
              {stage.content.commonMistakes.map((m, idx) => (
                <li key={idx}>{renderCleanInline(m)}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Unified Interactive Questions (with Hints & Explanations) */}
        {checkQuestions.length > 0 && (
          <div className="space-y-3.5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-300">
              <HelpCircle className="w-4 h-4" />
              <span>Check Your Understanding ({checkQuestions.length} Quick Questions)</span>
            </div>

            {checkQuestions.map((q, qIdx) => {
              const picked = checkAnswers[q.id];
              const isRight = picked === q.correctAnswer;
              const showHint = Boolean(revealedHints[q.id]);
              const badgeCls = difficultyBadge(q.difficulty);

              return (
                <div
                  key={q.id}
                  className="p-4 rounded-xl bg-slate-950/75 border border-slate-800 space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    {q.difficulty && badgeCls ? (
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${badgeCls}`}>
                        {q.difficulty}
                      </span>
                    ) : (
                      <span />
                    )}
                    {q.hint && (
                      <button
                        type="button"
                        onClick={() =>
                          setRevealedHints((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                        }
                        className="text-[11px] font-bold text-amber-300 hover:underline flex items-center gap-1"
                      >
                        <Lightbulb className="w-3.5 h-3.5" />
                        <span>{showHint ? 'Hide Hint' : 'Show Hint'}</span>
                      </button>
                    )}
                  </div>

                  <p className="text-xs sm:text-sm font-bold text-white leading-snug">
                    <span className="text-teal-400 font-mono mr-1.5">Q{qIdx + 1}.</span>
                    {q.question}
                  </p>

                  {q.codeSnippet && (
                    <pre className="p-3 rounded-lg bg-slate-900 text-emerald-300 font-mono text-xs overflow-x-auto border border-slate-800">
                      {q.codeSnippet}
                    </pre>
                  )}

                  {showHint && q.hint && (
                    <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-400/25 text-xs text-amber-200">
                      💡 Hint: {q.hint}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((opt, oIdx) => {
                      const isPicked = picked === opt;
                      const showRight = checkSubmitted && opt === q.correctAnswer;
                      const showWrong = checkSubmitted && isPicked && opt !== q.correctAnswer;

                      let cls = stageQuestionLocked
                        ? 'bg-slate-900/70 border-slate-800 text-slate-400 cursor-not-allowed'
                        : 'bg-slate-900 border-slate-800 text-slate-200 hover:border-teal-400/50';
                      if (showRight) {
                        cls = 'bg-emerald-500/20 border-emerald-400 text-emerald-200 font-bold';
                      } else if (showWrong) {
                        cls = 'bg-rose-500/20 border-rose-400 text-rose-200';
                      } else if (isPicked) {
                        cls = 'bg-teal-500/20 border-teal-400 text-teal-200 font-bold';
                      }

                      return (
                        <button
                          key={oIdx}
                          type="button"
                          disabled={stageQuestionLocked}
                          onClick={() => {
                            if (stageQuestionLocked) return;
                            setCheckAnswers((prev) => ({ ...prev, [q.id]: opt }));
                          }}
                          className={`text-left px-3.5 py-2.5 rounded-xl border text-xs transition-all flex items-center justify-between gap-2 ${cls}`}
                        >
                          <span>{opt}</span>
                          {showRight && <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />}
                          {showWrong && <XCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />}
                        </button>
                      );
                    })}
                  </div>

                  {checkSubmitted && (
                    <p
                      className={`text-xs leading-relaxed pt-1 ${
                        isRight ? 'text-emerald-300' : 'text-amber-300'
                      }`}
                    >
                      {isRight ? '✓ ' : '💡 '}
                      {q.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {checkResult && (
          <div
            className={`p-3.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 ${
              checkResult.passed
                ? 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-200'
                : 'bg-amber-500/20 border border-amber-500/40 text-amber-200'
            }`}
          >
            {checkResult.passed ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
            ) : (
              <Lock className="w-4 h-4 text-amber-400 flex-shrink-0" />
            )}
            <span>
              {checkResult.passed
                ? `Completed! Permanent Mark: ${checkResult.score}/${checkResult.total} (${checkResult.total > 0 ? Math.round((checkResult.score / checkResult.total) * 100) : 100}%). Stage questions are now locked.`
                : `Attempt Locked! Permanent Mark: ${checkResult.score}/${checkResult.total} (${checkResult.total > 0 ? Math.round((checkResult.score / checkResult.total) * 100) : 0}%). Retries are disabled on stage questions.`}
            </span>
          </div>
        )}

        {newBadgeBanner && (
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-200 text-xs font-bold">
            <Award className="w-4 h-4 text-amber-300" />
            <span>Badge Unlocked: {newBadgeBanner}</span>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <span className="text-xs text-slate-400">
            {stageQuestionLocked || isCompletedNow
              ? 'Stage questions attempted & locked — calculated marks are permanent.'
              : nextStage
                ? `Answer all ${checkQuestions.length} quick questions to submit (one attempt only, marks are permanent).`
                : 'Answer all quick questions to submit (one attempt only, marks are permanent)!'}
          </span>

          {checkQuestions.length > 0 && stageQuestionLocked ? (
            <div className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-300 font-bold text-xs sm:text-sm">
              <Lock className="w-3.5 h-3.5 text-teal-400" />
              <span>
                Marks Permanent ({checkResult ? `${checkResult.score}/${checkResult.total}` : 'Locked'})
              </span>
            </div>
          ) : (
            <button
              type="button"
              disabled={
                checkQuestions.length > 0 &&
                Object.keys(checkAnswers).length < checkQuestions.length
              }
              onClick={handleVerifyStep}
              className="px-5 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-navy-950 font-extrabold text-xs sm:text-sm shadow-sm disabled:opacity-40 transition-all"
            >
              {isCompletedNow ? 'Completed' : 'Verify & Lock Answers'}
            </button>
          )}
        </div>
      </section>

      {/* Bottom Step Navigation Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 pb-4 border-t border-slate-200/80 dark:border-navy-800">
        {prevStage ? (
          <button
            type="button"
            onClick={() => onNavigateStage(prevStage)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-navy-800 bg-white dark:bg-navy-900 text-xs font-bold text-navy-950 dark:text-white hover:bg-slate-50 dark:hover:bg-navy-800 transition-all"
          >
            <ChevronLeft className="w-4 h-4 text-teal-600" />
            <span>Previous: {prevStage.title}</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={onClose}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-navy-800 bg-white dark:bg-navy-900 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-navy-800 transition-all"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Back to Topics</span>
          </button>
        )}

        {nextStage ? (
          <button
            type="button"
            disabled={!isCompletedNow && db.getStageSettings().sequentialLockEnabled && !nextStage.forceUnlocked}
            onClick={() => onNavigateStage(nextStage)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-navy-950 text-xs sm:text-sm font-extrabold shadow-sm disabled:opacity-40 disabled:cursor-not-allowed transition-all"
          >
            <span>Next Step: {nextStage.title}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onClose}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white text-xs sm:text-sm font-extrabold shadow-sm transition-all"
          >
            <span>Finish Topic ✓</span>
          </button>
        )}
      </div>
    </div>
  );
};
