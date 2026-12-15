import React, { useMemo } from 'react';
import { backendApi } from '@/services/backendApi';
import { db } from '@/services/db';
import { CourseId, Unit } from '@/types';
import {
  X,
  MapPin,
  Award,
  Flame,
  CheckCircle2,
  Clock,
  Terminal,
  BookOpen,
  ClipboardCheck,
  Zap,
} from 'lucide-react';

export type AdminStudentFullProgress = Awaited<
  ReturnType<typeof backendApi.adminGetStudentsProgress>
>[number];

interface StudentProgressDetailModalProps {
  student: AdminStudentFullProgress | null;
  onClose: () => void;
}

function formatDuration(seconds: number): string {
  const safe = Math.max(0, Math.round(seconds));
  if (safe <= 0) return '—';
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}m ${String(secs).padStart(2, '0')}s`;
}

export const StudentProgressDetailModal: React.FC<StudentProgressDetailModalProps> = ({
  student,
  onClose,
}) => {
  const cUnits = useMemo(() => db.getUnits('c'), []);
  const cppUnits = useMemo(() => db.getUnits('cpp'), []);

  if (!student) return null;

  const allUnits = [...cUnits, ...cppUnits];
  const lastUnit = allUnits.find((u) => u.id === student.lastVisitedUnitId);
  const lastTopic = lastUnit?.topics.find((t) => t.id === student.lastVisitedTopicId);

  const summaryMap = new Map(
    student.unitStageSummaries.map((u) => [`${u.courseId}:${u.unitId}`, u])
  );

  const renderUnitRows = (courseId: CourseId, units: Unit[], title: string) => {
    const completedTopicsSet = new Set(
      courseId === 'c' ? student.cCompletedTopicIds : student.cppCompletedTopicIds
    );
    const completedUnitsSet = new Set(
      courseId === 'c' ? student.cCompletedUnitIds : student.cppCompletedUnitIds
    );

    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="font-extrabold text-sm text-navy-950 dark:text-white flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-teal-500" />
            <span>{title}</span>
          </h4>
          <span className="text-[11px] font-bold text-slate-400">
            {units.filter((u) => completedUnitsSet.has(u.id)).length} / {units.length} Units Certified
          </span>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-navy-800">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-ivory-100 dark:bg-navy-950 border-b border-slate-200 dark:border-navy-800 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                <th className="p-3">Unit</th>
                <th className="p-3">Topics</th>
                <th className="p-3">Stages</th>
                <th className="p-3">Stage Q&amp;A Score</th>
                <th className="p-3">Unit Quiz</th>
                <th className="p-3">XP</th>
                <th className="p-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-800">
              {units.map((unit) => {
                const totalTopics = unit.topics.length;
                const doneTopics = unit.topics.filter((t) => completedTopicsSet.has(t.id)).length;
                const totalStages = unit.topics.reduce(
                  (acc, t) => acc + db.getStages(t.id).filter((s) => s.published).length,
                  0
                );
                const stageSum = summaryMap.get(`${courseId}:${unit.id}`);
                const doneStages = stageSum?.completedStages || 0;
                const attemptedStages = stageSum?.attemptedStages || 0;
                const bossScore = stageSum?.bossScore || 0;
                const bossMaxScore = stageSum?.bossMaxScore || 0;
                const unitXp = stageSum?.xpEarned || 0;

                const unitQuizAttempts = student.quizAttempts.filter(
                  (q) =>
                    q.courseId === courseId &&
                    (q.quizId === unit.quizId || (q.unitId === unit.id && !q.quizId.endsWith('-boss')))
                );
                const bestUnitQuiz = unitQuizAttempts.reduce<typeof unitQuizAttempts[number] | null>(
                  (best, cur) => (!best || cur.score > best.score ? cur : best),
                  null
                );

                const isCertified =
                  completedUnitsSet.has(unit.id) ||
                  Boolean(bestUnitQuiz?.passed) ||
                  (totalStages > 0 && doneStages >= totalStages);
                const isInProgress =
                  !isCertified &&
                  (doneTopics > 0 ||
                    attemptedStages > 0 ||
                    doneStages > 0 ||
                    unitQuizAttempts.length > 0 ||
                    student.lastVisitedUnitId === unit.id);

                return (
                  <tr key={unit.id} className="hover:bg-slate-50/70 dark:hover:bg-navy-800/40">
                    <td className="p-3">
                      <div className="font-bold text-navy-950 dark:text-white">
                        Unit {unit.unitNumber}
                      </div>
                      <div className="text-[11px] text-slate-500 line-clamp-1 max-w-[200px]">
                        {unit.title}
                      </div>
                    </td>
                    <td className="p-3 font-semibold text-navy-900 dark:text-slate-200">
                      {doneTopics} / {totalTopics}
                    </td>
                    <td className="p-3 font-semibold text-teal-600 dark:text-teal-400">
                      {totalStages > 0 ? `${doneStages} / ${totalStages}` : `${doneStages}`}
                    </td>
                    <td className="p-3 font-mono font-bold text-navy-900 dark:text-slate-200">
                      {bossMaxScore > 0 ? `${bossScore} / ${bossMaxScore}` : '—'}
                    </td>
                    <td className="p-3">
                      {bestUnitQuiz ? (
                        <div>
                          <span className="font-bold text-navy-900 dark:text-white">
                            {bestUnitQuiz.score}/{bestUnitQuiz.totalQuestions}
                          </span>
                          <span className="ml-1.5 text-[10px] font-mono text-slate-400">
                            ({formatDuration(bestUnitQuiz.timeTakenSeconds)})
                          </span>
                        </div>
                      ) : (
                        <span className="text-slate-400">—</span>
                      )}
                    </td>
                    <td className="p-3 font-bold text-amber-600 dark:text-amber-400">
                      {unitXp > 0 ? `${unitXp} XP` : '0 XP'}
                    </td>
                    <td className="p-3 text-right">
                      {isCertified ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                          <CheckCircle2 className="w-3 h-3" />
                          Completed
                        </span>
                      ) : isInProgress ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-teal-100 text-teal-800 dark:bg-teal-950/60 dark:text-teal-300">
                          In Progress
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-500 dark:bg-navy-800 dark:text-slate-400">
                          Not Started
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-navy-950/75 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="bg-white dark:bg-navy-900 rounded-3xl shadow-soft-lg max-w-5xl w-full max-h-[90vh] flex flex-col overflow-hidden border border-slate-200 dark:border-navy-800">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 p-5 sm:p-6 border-b border-slate-100 dark:border-navy-800 bg-gradient-to-r from-[#0B1C2D] via-[#0F2A3E] to-[#134E4A] text-white">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-white/15 text-[10px] font-bold uppercase tracking-wider">
                Roll No: {student.rollNumber}
              </span>
              {student.division && (
                <span className="px-2.5 py-0.5 rounded-full bg-amber-400/20 text-amber-200 text-[10px] font-bold">
                  {student.division}
                </span>
              )}
              <span
                className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                  student.status === 'ACTIVE'
                    ? 'bg-emerald-400/20 text-emerald-200'
                    : 'bg-rose-400/20 text-rose-200'
                }`}
              >
                {student.status}
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold">{student.fullName}</h3>
            <p className="text-xs text-emerald-100/80">{student.email}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close progress detail"
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6 flex-1">
          {/* Current Location & Top Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            <div className="md:col-span-2 p-4 rounded-2xl bg-teal-50/70 dark:bg-teal-950/30 border border-teal-200 dark:border-teal-800/70 flex items-start gap-3">
              <MapPin className="w-5 h-5 text-teal-600 dark:text-teal-400 flex-shrink-0 mt-0.5" />
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                  Current Student Position
                </span>
                <p className="text-sm font-extrabold text-navy-950 dark:text-white mt-0.5">
                  {lastUnit
                    ? `${lastUnit.courseId.toUpperCase()} • Unit ${lastUnit.unitNumber}: ${lastUnit.title}`
                    : student.lastVisitedUnitId
                      ? `${(student.lastVisitedCourseId || '').toUpperCase()} • ${student.lastVisitedUnitId}`
                      : 'No unit visited yet'}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {lastTopic
                    ? `Current Topic: ${lastTopic.title}`
                    : student.lastActiveDate
                      ? `Last Active: ${student.lastActiveDate}`
                      : 'Awaiting first lesson'}
                </p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-navy-800">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 text-amber-500" />
                Total XP &amp; Badges
              </span>
              <p className="text-xl font-black text-navy-950 dark:text-white mt-1">
                {student.totalXp} XP
              </p>
              <p className="text-xs text-slate-500 mt-0.5">
                {student.badgesCount} Badges •{' '}
                <span className="inline-flex items-center gap-0.5 text-coral-500 font-semibold">
                  <Flame className="w-3 h-3" /> {student.streakDays}d streak
                </span>
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-navy-800">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                <Terminal className="w-3.5 h-3.5 text-teal-500" />
                Lab Practicals Done
              </span>
              <p className="text-xl font-black text-navy-950 dark:text-white mt-1">
                {student.cCompletedPracticalIds.length + student.cppCompletedPracticalIds.length}
              </p>
              <p className="text-xs text-slate-500 mt-0.5">
                C: {student.cCompletedPracticalIds.length} • C++: {student.cppCompletedPracticalIds.length}
              </p>
            </div>
          </div>

          {/* C Units 1-5 */}
          {renderUnitRows('c', cUnits, 'C Programming — Unit 1 to Unit 5 Progress')}

          {/* C++ Units 1-5 */}
          {renderUnitRows('cpp', cppUnits, 'C++ Modern Programming — Unit 1 to Unit 5 Progress')}

          {/* Completed Practical Coding Lab Programs */}
          <div className="space-y-3">
            <h4 className="font-extrabold text-sm text-navy-950 dark:text-white flex items-center gap-2">
              <Terminal className="w-4 h-4 text-teal-500" />
              <span>
                Practical Coding Lab Progress ({student.cCompletedPracticalIds.length + student.cppCompletedPracticalIds.length} Done)
              </span>
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {[
                {
                  label: 'C Practicals Completed',
                  all: db.getPracticals('c'),
                  doneIds: student.cCompletedPracticalIds,
                },
                {
                  label: 'C++ Practicals Completed',
                  all: db.getPracticals('cpp'),
                  doneIds: student.cppCompletedPracticalIds,
                },
              ].map((group) => (
                <div
                  key={group.label}
                  className="p-3.5 rounded-2xl border border-slate-200 dark:border-navy-800 bg-slate-50/70 dark:bg-navy-950 space-y-2"
                >
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-navy-950 dark:text-white">{group.label}</span>
                    <span className="text-teal-600 dark:text-teal-400">
                      {group.doneIds.length} / {group.all.length}
                    </span>
                  </div>
                  {group.doneIds.length === 0 ? (
                    <p className="text-[11px] text-slate-400">No practicals verified yet.</p>
                  ) : (
                    <div className="flex flex-wrap gap-1.5">
                      {group.doneIds.map((pid) => {
                        const match = group.all.find((p) => p.id === pid);
                        return (
                          <span
                            key={pid}
                            className="px-2 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700 text-[10px] font-bold"
                          >
                            ✓ {match?.title || pid}
                          </span>
                        );
                      })}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Scheduled Timed Tests */}
          <div className="space-y-3">
            <h4 className="font-extrabold text-sm text-navy-950 dark:text-white flex items-center gap-2">
              <ClipboardCheck className="w-4 h-4 text-amber-500" />
              <span>Timed Assessment Tests ({student.testSubmissions.length})</span>
            </h4>
            {student.testSubmissions.length === 0 ? (
              <p className="text-xs text-slate-400">No scheduled tests submitted by this student yet.</p>
            ) : (
              <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-navy-800">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="bg-ivory-100 dark:bg-navy-950 border-b border-slate-200 dark:border-navy-800 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      <th className="p-3">Test Title</th>
                      <th className="p-3">Score</th>
                      <th className="p-3">Correct</th>
                      <th className="p-3">Time Taken</th>
                      <th className="p-3 text-right">Submitted</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-navy-800">
                    {student.testSubmissions.map((t) => {
                      const pct = t.maxScore > 0 ? Math.round((t.score / t.maxScore) * 100) : 0;
                      return (
                        <tr key={t.id}>
                          <td className="p-3 font-bold text-navy-950 dark:text-white">{t.testTitle}</td>
                          <td className="p-3 font-bold text-teal-600 dark:text-teal-400">
                            {t.score} / {t.maxScore} ({pct}%)
                          </td>
                          <td className="p-3">{t.correctCount} / {t.totalQuestions}</td>
                          <td className="p-3 font-mono">{formatDuration(t.timeTakenSeconds)}</td>
                          <td className="p-3 text-right text-slate-400">
                            {new Date(t.submittedAt).toLocaleString()}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Quiz & Stage Q&A Submissions */}
          <div className="space-y-3">
            <h4 className="font-extrabold text-sm text-navy-950 dark:text-white flex items-center gap-2">
              <Award className="w-4 h-4 text-teal-500" />
              <span>All Quiz &amp; Stage Check Submissions ({student.quizAttempts.length})</span>
            </h4>
            {student.quizAttempts.length === 0 ? (
              <p className="text-xs text-slate-400">No unit quizzes or stage Q&amp;A checks submitted yet.</p>
            ) : (
              <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-navy-800">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="bg-ivory-100 dark:bg-navy-950 border-b border-slate-200 dark:border-navy-800 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      <th className="p-3">Course</th>
                      <th className="p-3">Quiz / Stage ID</th>
                      <th className="p-3">Score</th>
                      <th className="p-3">Time Taken</th>
                      <th className="p-3">Result</th>
                      <th className="p-3 text-right">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-navy-800">
                    {student.quizAttempts.slice(0, 25).map((q) => (
                      <tr key={q.id}>
                        <td className="p-3 font-bold uppercase text-teal-600">{q.courseId}</td>
                        <td className="p-3 font-semibold text-navy-900 dark:text-slate-200">
                          {q.quizId}
                        </td>
                        <td className="p-3 font-bold">
                          {q.score} / {q.totalQuestions}
                        </td>
                        <td className="p-3 font-mono text-slate-600 dark:text-slate-300">
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-3 h-3 text-slate-400" />
                            {formatDuration(q.timeTakenSeconds)}
                          </span>
                        </td>
                        <td className="p-3">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              q.passed
                                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                                : 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                            }`}
                          >
                            {q.passed ? 'Passed' : 'Attempted'}
                          </span>
                        </td>
                        <td className="p-3 text-right text-slate-400">
                          {new Date(q.completedAt).toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
