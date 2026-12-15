import React, { useEffect, useMemo, useState } from 'react';
import { backendApi } from '@/services/backendApi';
import { LeaderboardEntry } from '@/types';
import {
  Award,
  Crown,
  Flame,
  Zap,
  CheckCircle2,
  ClipboardCheck,
  Layers,
  Code2,
  Terminal,
  RefreshCw,
} from 'lucide-react';

interface LeaderboardShowcaseProps {
  isAdminView?: boolean;
  currentUserDivision?: string;
}

function getTierLabel(score: number): string {
  if (score >= 2500) return 'Grandmaster';
  if (score >= 1500) return 'Master';
  if (score >= 800) return 'Diamond';
  if (score >= 300) return 'Platinum';
  return 'Gold';
}

export const LeaderboardShowcase: React.FC<LeaderboardShowcaseProps> = ({
  isAdminView = false,
  currentUserDivision = '',
}) => {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDivision, setSelectedDivision] = useState<string>('all');
  const [courseTab, setCourseTab] = useState<'c' | 'cpp'>('c');

  const loadLeaderboard = async () => {
    setLoading(true);
    try {
      const rows = await backendApi.getLeaderboard(200);
      if (isAdminView) {
        // Ensure division labels stay populated even before patch_leaderboard_v2.sql is run
        const needsDivision = rows.some((r) => !r.division);
        if (needsDivision) {
          const students = await backendApi.adminListStudents('', 'ACTIVE', 'all').catch(() => []);
          if (Array.isArray(students) && students.length > 0) {
            const divMap = new Map(students.map((s) => [s.id, s.division || '']));
            setEntries(
              rows.map((r) => ({
                ...r,
                division: r.division || divMap.get(r.id) || '',
              }))
            );
            setLoading(false);
            return;
          }
        }
      }
      setEntries(rows);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLeaderboard();
  }, [isAdminView]);

  const availableDivisions = useMemo(() => {
    const set = new Set<string>();
    if (currentUserDivision.trim()) set.add(currentUserDivision.trim());
    for (const row of entries) {
      if (row.division.trim()) set.add(row.division.trim());
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [entries, currentUserDivision]);

  const studentOwnDivision = useMemo(() => {
    const fromProp = currentUserDivision.trim();
    if (fromProp) return fromProp;
    const selfRow = entries.find((e) => e.isCurrentUser);
    return (selfRow?.division || '').trim();
  }, [currentUserDivision, entries]);

  const effectiveDivision = isAdminView
    ? selectedDivision
    : studentOwnDivision || '__unassigned__';

  // Leaderboard 1: Division / Overall Toppers
  const divisionRanked = useMemo(() => {
    const filtered =
      effectiveDivision === 'all'
        ? entries
        : effectiveDivision === '__unassigned__'
          ? entries.filter((e) => !e.division.trim())
          : entries.filter((e) => e.division.trim().toLowerCase() === effectiveDivision.toLowerCase());
    return [...filtered].sort(
      (a, b) =>
        b.overallScore - a.overallScore ||
        b.testScore - a.testScore ||
        b.correctAnswers - a.correctAnswers ||
        b.xp - a.xp ||
        b.streakDays - a.streakDays
    );
  }, [entries, effectiveDivision]);

  const divisionChampions = useMemo(() => {
    const byDiv = new Map<string, LeaderboardEntry>();
    const sorted = [...entries].sort(
      (a, b) =>
        b.overallScore - a.overallScore ||
        b.testScore - a.testScore ||
        b.correctAnswers - a.correctAnswers ||
        b.xp - a.xp
    );
    for (const item of sorted) {
      const divName = item.division.trim() || 'Unassigned';
      if (!byDiv.has(divName)) {
        byDiv.set(divName, item);
      }
    }
    return Array.from(byDiv.entries()).sort((a, b) => a[0].localeCompare(b[0]));
  }, [entries]);

  // Leaderboard 2: C Programming & C++ Programming Course Toppers
  const cRanked = useMemo(() => {
    return [...entries].sort(
      (a, b) =>
        b.cScore - a.cScore ||
        b.cQuizCorrect - a.cQuizCorrect ||
        b.cStagesCompleted - a.cStagesCompleted ||
        b.testScore - a.testScore ||
        b.overallScore - a.overallScore
    );
  }, [entries]);

  const cppRanked = useMemo(() => {
    return [...entries].sort(
      (a, b) =>
        b.cppScore - a.cppScore ||
        b.cppQuizCorrect - a.cppQuizCorrect ||
        b.cppStagesCompleted - a.cppStagesCompleted ||
        b.testScore - a.testScore ||
        b.overallScore - a.overallScore
    );
  }, [entries]);

  const cTopper = cRanked[0] || null;
  const cppTopper = cppRanked[0] || null;
  const activeCourseList = courseTab === 'c' ? cRanked : cppRanked;
  const topFiveSubjectToppers = activeCourseList.slice(0, 5);
  const currentUserCourseRank = activeCourseList.findIndex((s) => s.isCurrentUser) + 1;
  const divisionTopper = divisionRanked[0] || null;

  return (
    <div className="space-y-6">
      {/* Criteria Strip */}
      <div className="rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-800 px-4 py-3 flex flex-wrap items-center justify-between gap-3 shadow-soft-sm">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 font-bold">
            <Award className="w-3.5 h-3.5" />
            Topper Criteria
          </span>
          <span className="text-slate-600 dark:text-slate-300 font-medium">
            Decided by <strong>Correct Answers</strong> + <strong>Test Score</strong> + <strong>Overall Course Performance</strong> (XP, Stages, Labs &amp; Streak)
          </span>
        </div>

        <button
          type="button"
          onClick={loadLeaderboard}
          disabled={loading}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-navy-700 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-navy-800 transition-colors"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>
            {isAdminView
              ? `${entries.length} Active Students`
              : `${divisionRanked.length} in ${studentOwnDivision || 'Your Div'}`}
          </span>
        </button>
      </div>

      {loading && entries.length === 0 ? (
        <div className="p-10 text-center rounded-3xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-800 text-xs font-semibold text-slate-400">
          Loading live Division and Course Leaderboards...
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-start">
          {/* ===============================================================
              LEADERBOARD 1: DIVISION TOPPER LEADERBOARD
             =============================================================== */}
          <section className="rounded-3xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-800 shadow-soft overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100 dark:border-navy-800 bg-gradient-to-r from-emerald-950 via-[#0C223E] to-[#0A2E44] text-white space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-amber-400 text-navy-950 flex items-center justify-center shadow-sm">
                    <Layers className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-base font-extrabold tracking-tight">
                      {isAdminView
                        ? 'Division Topper Leaderboard'
                        : `${studentOwnDivision || 'Your Division'} Topper Leaderboard`}
                    </h2>
                    <p className="text-[11px] text-slate-300">
                      {isAdminView
                        ? 'Ranked by Overall Performance, Test Score & Correct Answers'
                        : `Showing toppers in ${studentOwnDivision || 'your assigned division'} only`}
                    </p>
                  </div>
                </div>

                {isAdminView && (
                  <select
                    value={selectedDivision}
                    onChange={(e) => setSelectedDivision(e.target.value)}
                    className="px-3 py-1.5 rounded-xl bg-white/10 border border-white/20 text-xs font-bold text-white outline-none"
                  >
                    <option value="all" className="text-navy-950">All Divisions</option>
                    {availableDivisions.map((div) => (
                      <option key={div} value={div} className="text-navy-950">
                        {div}
                      </option>
                    ))}
                  </select>
                )}
              </div>

              {/* Division Filter Chips (Admin Only) */}
              {isAdminView && availableDivisions.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => setSelectedDivision('all')}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors ${
                      selectedDivision === 'all'
                        ? 'bg-amber-400 text-navy-950'
                        : 'bg-white/10 text-slate-200 hover:bg-white/20'
                    }`}
                  >
                    All Divs
                  </button>
                  {availableDivisions.map((div) => (
                    <button
                      key={div}
                      type="button"
                      onClick={() => setSelectedDivision(div)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors ${
                        selectedDivision.toLowerCase() === div.toLowerCase()
                          ? 'bg-amber-400 text-navy-950'
                          : 'bg-white/10 text-slate-200 hover:bg-white/20'
                      }`}
                    >
                      {div}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="p-5 space-y-4">
              {/* Division #1 Champions Strip (Admin All-Divisions View Only) */}
              {isAdminView && selectedDivision === 'all' && divisionChampions.length > 0 && (
                <div className="space-y-2">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Current #1 Topper Per Division
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {divisionChampions.map(([divName, champ]) => (
                      <div
                        key={divName}
                        className="p-3 rounded-2xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-800/40 flex items-center justify-between gap-2"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <img
                            src={champ.avatarUrl || '/default-avatar.jpg'}
                            alt={champ.fullName}
                            className="w-9 h-9 rounded-xl object-cover ring-2 ring-amber-400 flex-shrink-0"
                          />
                          <div className="min-w-0">
                            <span className="inline-block px-2 py-0.5 rounded-full bg-amber-400 text-navy-950 text-[10px] font-black uppercase">
                              {divName} Topper
                            </span>
                            <p className="font-bold text-xs text-navy-900 dark:text-white truncate mt-0.5">
                              {champ.fullName}
                            </p>
                          </div>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <p className="text-xs font-black text-amber-600 dark:text-amber-400">
                            {champ.overallScore} pts
                          </p>
                          <p className="text-[10px] text-slate-500">
                            {champ.correctAnswers} ans • {champ.testScore} test
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Selected Division #1 Highlight */}
              {divisionTopper && (
                <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-500/10 via-emerald-500/5 to-transparent border border-amber-300/60 dark:border-amber-700/40 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="relative flex-shrink-0">
                      <img
                        src={divisionTopper.avatarUrl || '/default-avatar.jpg'}
                        alt={divisionTopper.fullName}
                        className="w-12 h-12 rounded-2xl object-cover ring-2 ring-amber-400"
                      />
                      <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-amber-400 text-navy-950 flex items-center justify-center text-[10px] font-black">
                        <Crown className="w-3 h-3" />
                      </span>
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-[10px] font-black uppercase tracking-wider text-amber-700 dark:text-amber-300">
                          🥇 {effectiveDivision === 'all' ? 'Overall' : studentOwnDivision || selectedDivision} Topper
                        </span>
                        {divisionTopper.division && (
                          <span className="px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold">
                            {divisionTopper.division}
                          </span>
                        )}
                      </div>
                      <p className="font-extrabold text-sm text-navy-900 dark:text-white truncate">
                        {divisionTopper.fullName}
                      </p>
                      <p className="text-[11px] font-mono text-slate-400">
                        Roll No: {divisionTopper.studentId} • {getTierLabel(divisionTopper.overallScore)}
                      </p>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className="text-lg font-black text-amber-600 dark:text-amber-400">
                      {divisionTopper.overallScore}
                    </div>
                    <div className="text-[10px] font-bold uppercase text-slate-400">Perf Score</div>
                  </div>
                </div>
              )}

              {/* Ranked Table */}
              <div className="divide-y divide-slate-100 dark:divide-navy-800 border border-slate-100 dark:border-navy-800 rounded-2xl overflow-hidden">
                {divisionRanked.length === 0 ? (
                  <div className="p-6 text-center text-xs text-slate-400">
                    No active students found in this division yet.
                  </div>
                ) : (
                  divisionRanked.map((student, idx) => (
                    <div
                      key={student.id}
                      className={`px-3.5 py-3 flex items-center justify-between gap-2 ${
                        student.isCurrentUser
                          ? 'bg-teal-50/70 dark:bg-teal-950/25 border-l-4 border-teal-500'
                          : 'hover:bg-slate-50 dark:hover:bg-navy-800/40'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="w-7 text-center font-black text-xs text-slate-500 flex-shrink-0">
                          {idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `#${idx + 1}`}
                        </span>
                        <img
                          src={student.avatarUrl || '/default-avatar.jpg'}
                          alt={student.fullName}
                          className="w-9 h-9 rounded-xl object-cover flex-shrink-0 ring-1 ring-slate-200 dark:ring-navy-700"
                        />
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="font-bold text-xs sm:text-sm text-navy-900 dark:text-white truncate">
                              {student.fullName}
                            </span>
                            {student.isCurrentUser && (
                              <span className="text-[9px] font-black uppercase px-1.5 py-0.5 rounded-full bg-teal-500 text-white">
                                You
                              </span>
                            )}
                          </div>
                          <div className="flex flex-wrap items-center gap-1.5 text-[10px] text-slate-400 font-mono">
                            <span>{student.studentId}</span>
                            {student.division && (
                              <span className="px-1.5 py-0.2 rounded bg-slate-100 dark:bg-navy-800 text-slate-600 dark:text-slate-300 font-sans font-bold">
                                {student.division}
                              </span>
                            )}
                            <span className="text-emerald-600 dark:text-teal-400 font-sans font-semibold">
                              • {student.correctAnswers} ans
                            </span>
                            <span className="text-cyan-600 dark:text-cyan-400 font-sans font-semibold">
                              • {student.testScore} test
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="text-right flex-shrink-0">
                        <div className="text-xs sm:text-sm font-black text-navy-900 dark:text-white">
                          {student.overallScore.toLocaleString()} pts
                        </div>
                        <div className="text-[10px] font-semibold text-amber-500 flex items-center justify-end gap-1">
                          <Zap className="w-3 h-3 fill-amber-500" />
                          {student.xp.toLocaleString()} XP
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </section>

          {/* ===============================================================
              LEADERBOARD 2: COURSE TOPPER LEADERBOARD (C & C++)
             =============================================================== */}
          <section className="rounded-3xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-800 shadow-soft overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100 dark:border-navy-800 bg-gradient-to-r from-[#0B1528] via-[#172554] to-[#311042] text-white space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-teal-400 text-navy-950 flex items-center justify-center shadow-sm">
                    <Code2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-base font-extrabold tracking-tight">
                      Top 5 Subject Toppers (C &amp; C++)
                    </h2>
                    <p className="text-[11px] text-slate-300">
                      Top 5 performers for C Programming &amp; C++ Programming
                    </p>
                  </div>
                </div>

                {/* C vs C++ Switch */}
                <div className="flex p-1 rounded-xl bg-white/10 border border-white/15 gap-1">
                  <button
                    type="button"
                    onClick={() => setCourseTab('c')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      courseTab === 'c'
                        ? 'bg-teal-400 text-navy-950 shadow-xs'
                        : 'text-slate-200 hover:bg-white/10'
                    }`}
                  >
                    C Programming
                  </button>
                  <button
                    type="button"
                    onClick={() => setCourseTab('cpp')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      courseTab === 'cpp'
                        ? 'bg-purple-400 text-navy-950 shadow-xs'
                        : 'text-slate-200 hover:bg-white/10'
                    }`}
                  >
                    C++ Programming
                  </button>
                </div>
              </div>
            </div>

            <div className="p-5 space-y-4">
              {/* Both Course Champions Side-by-Side */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* C Programming Topper Card */}
                <div
                  onClick={() => setCourseTab('c')}
                  className={`cursor-pointer p-4 rounded-2xl border transition-all ${
                    courseTab === 'c'
                      ? 'bg-teal-50/80 dark:bg-teal-950/30 border-teal-400 shadow-xs'
                      : 'bg-slate-50/70 dark:bg-navy-950/60 border-slate-200 dark:border-navy-800 hover:border-teal-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-teal-500 text-navy-950 text-[10px] font-black uppercase">
                      <Terminal className="w-3 h-3" /> C Topper
                    </span>
                    <span className="text-xs font-black text-teal-700 dark:text-teal-300">
                      {cTopper ? `${cTopper.cScore} pts` : '—'}
                    </span>
                  </div>
                  {cTopper ? (
                    <div className="flex items-center gap-2.5 min-w-0">
                      <img
                        src={cTopper.avatarUrl || '/default-avatar.jpg'}
                        alt={cTopper.fullName}
                        className="w-10 h-10 rounded-xl object-cover ring-2 ring-teal-500 flex-shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="font-extrabold text-xs text-navy-900 dark:text-white truncate">
                          🥇 {cTopper.fullName}
                        </p>
                        <p className="text-[10px] text-slate-500 truncate">
                          {cTopper.division || '—'} • {cTopper.cQuizCorrect} C quiz ans • {cTopper.cStagesCompleted} stages
                        </p>
                      </div>
                    </div>
                  ) : (
                    <p className="text-xs text-slate-400">No C rankings yet</p>
                  )}
                </div>

                {/* C++ Programming Topper Card */}
                <div
                  onClick={() => setCourseTab('cpp')}
                  className={`cursor-pointer p-4 rounded-2xl border transition-all ${
                    courseTab === 'cpp'
                      ? 'bg-purple-50/80 dark:bg-purple-950/30 border-purple-400 shadow-xs'
                      : 'bg-slate-50/70 dark:bg-navy-950/60 border-slate-200 dark:border-navy-800 hover:border-purple-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-purple-600 text-white text-[10px] font-black uppercase">
                      <Code2 className="w-3 h-3" /> C++ Topper
                    </span>
                    <span className="text-xs font-black text-purple-700 dark:text-purple-300">
                      {cppTopper ? `${cppTopper.cppScore} pts` : '—'}
                    </span>
                  </div>
                  {cppTopper ? (
                    <div className="flex items-center gap-2.5 min-w-0">
                      <img
                        src={cppTopper.avatarUrl || '/default-avatar.jpg'}
                        alt={cppTopper.fullName}
                        className="w-10 h-10 rounded-xl object-cover ring-2 ring-purple-500 flex-shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="font-extrabold text-xs text-navy-900 dark:text-white truncate">
                          🥇 {cppTopper.fullName}
                        </p>
                        <p className="text-[10px] text-slate-500 truncate">
                          {cppTopper.division || '—'} • {cppTopper.cppQuizCorrect} C++ quiz ans • {cppTopper.cppStagesCompleted} stages
                        </p>
                      </div>
                    </div>
                  ) : (
                    <p className="text-xs text-slate-400">No C++ rankings yet</p>
                  )}
                </div>
              </div>

              {/* Top 5 Subject Toppers List for Selected Course (C or C++) */}
              <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-400">
                <span>
                  Top 5 {courseTab === 'c' ? 'C Programming' : 'C++ Programming'} Toppers
                </span>
                <span>Top {topFiveSubjectToppers.length}</span>
              </div>

              <div className="divide-y divide-slate-100 dark:divide-navy-800 border border-slate-100 dark:border-navy-800 rounded-2xl overflow-hidden">
                {topFiveSubjectToppers.length === 0 ? (
                  <div className="p-6 text-center text-xs text-slate-400">
                    No student performance records yet.
                  </div>
                ) : (
                  topFiveSubjectToppers.map((student, idx) => {
                    const courseScore = courseTab === 'c' ? student.cScore : student.cppScore;
                    const courseCorrect = courseTab === 'c' ? student.cQuizCorrect : student.cppQuizCorrect;
                    const courseStages = courseTab === 'c' ? student.cStagesCompleted : student.cppStagesCompleted;

                    return (
                      <div
                        key={student.id}
                        className={`px-3.5 py-3 flex items-center justify-between gap-2 ${
                          student.isCurrentUser
                            ? 'bg-teal-50/70 dark:bg-teal-950/25 border-l-4 border-teal-500'
                            : 'hover:bg-slate-50 dark:hover:bg-navy-800/40'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="w-7 text-center font-black text-xs text-slate-500 flex-shrink-0">
                            {idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `#${idx + 1}`}
                          </span>
                          <img
                            src={student.avatarUrl || '/default-avatar.jpg'}
                            alt={student.fullName}
                            className="w-9 h-9 rounded-xl object-cover flex-shrink-0 ring-1 ring-slate-200 dark:ring-navy-700"
                          />
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span className="font-bold text-xs sm:text-sm text-navy-900 dark:text-white truncate">
                                {student.fullName}
                              </span>
                              {student.isCurrentUser && (
                                <span className="text-[9px] font-black uppercase px-1.5 py-0.5 rounded-full bg-teal-500 text-white">
                                  You
                                </span>
                              )}
                            </div>
                            <div className="flex flex-wrap items-center gap-2 text-[10px] text-slate-400">
                              <span className="font-mono">{student.studentId}</span>
                              {student.division && (
                                <span className="px-1.5 rounded bg-slate-100 dark:bg-navy-800 text-slate-600 dark:text-slate-300 font-bold">
                                  {student.division}
                                </span>
                              )}
                              <span className="inline-flex items-center gap-0.5 text-emerald-600 dark:text-teal-400 font-semibold">
                                <CheckCircle2 className="w-3 h-3" /> {courseCorrect} quiz ans
                              </span>
                              <span className="inline-flex items-center gap-0.5 text-cyan-600 dark:text-cyan-400 font-semibold">
                                <ClipboardCheck className="w-3 h-3" /> {student.testScore} test
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="text-right flex-shrink-0">
                          <div
                            className={`text-xs sm:text-sm font-black ${
                              courseTab === 'c'
                                ? 'text-teal-600 dark:text-teal-400'
                                : 'text-purple-600 dark:text-purple-400'
                            }`}
                          >
                            {courseScore.toLocaleString()} pts
                          </div>
                          <div className="text-[10px] font-semibold text-slate-400 flex items-center justify-end gap-1">
                            <Flame className="w-3 h-3 text-orange-400" />
                            {courseStages} stages • {student.streakDays}d
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {!isAdminView && currentUserCourseRank > 5 && (
                <div className="px-3.5 py-2.5 rounded-xl bg-teal-50/70 dark:bg-teal-950/25 border border-teal-200/80 dark:border-teal-900/50 text-xs font-bold text-teal-800 dark:text-teal-200 flex items-center justify-between">
                  <span>
                    Your Rank in {courseTab === 'c' ? 'C Programming' : 'C++ Programming'}
                  </span>
                  <span>#{currentUserCourseRank}</span>
                </div>
              )}
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
