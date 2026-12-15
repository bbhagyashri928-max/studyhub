import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { useProgress } from '@/context/ProgressContext';
import { db } from '@/services/db';
import { BackButton } from '@/components/common/BackButton';
import { LeaderboardShowcase } from '@/components/common/LeaderboardShowcase';
import {
  Flame,
  Zap,
  Award,
  Sparkles,
  CheckCircle2,
  Terminal,
  BookOpen,
} from 'lucide-react';

interface LeaderboardProps {
  onNavigate?: (route: string) => void;
}

export const Leaderboard: React.FC<LeaderboardProps> = ({ onNavigate }) => {
  const { currentUser } = useAuth();
  const { cProgress, cppProgress } = useProgress();

  const userCompletedPracticals = cProgress.completedPracticalIds.length + cppProgress.completedPracticalIds.length;
  const userCompletedUnits = cProgress.completedUnitIds.length + cppProgress.completedUnitIds.length;
  const localUnitXp = currentUser ? db.getUnit1TotalXp(currentUser.id) : 0;
  const userXP = localUnitXp + (userCompletedPracticals * 100) + (userCompletedUnits * 200);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-24 sm:py-8 space-y-6 sm:space-y-8 animate-in fade-in duration-200">

      {/* Top Back Navigation Bar */}
      <div className="flex items-center justify-between">
        <BackButton contextText="Hall of Fame Leaderboard" />
      </div>

      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#071325] via-[#0C223E] to-[#0A2E44] border border-[#19365F] p-6 sm:p-8 text-white shadow-xl">
        <div className="absolute right-0 top-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute left-10 -bottom-10 w-72 h-72 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-xs font-bold tracking-wide uppercase">
              <Award className="w-3.5 h-3.5 text-amber-400" />
              CodeViva Hall of Fame
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white flex items-center gap-3">
              Division &amp; Course Leaderboards
              <Sparkles className="w-6 h-6 text-amber-400 animate-pulse hidden sm:inline" />
            </h1>
            <p className="text-sm sm:text-base text-slate-300 max-w-2xl">
              Separate leaderboards for Division Toppers and C / C++ Programming Toppers — ranked by correct answers, timed test scores, and overall performance.
            </p>
          </div>

          {/* Current User Quick Stat Highlight */}
          <div className="flex-shrink-0 bg-white/10 dark:bg-navy-900/60 backdrop-blur-md border border-white/15 dark:border-navy-700/60 rounded-2xl p-4 sm:p-5 flex items-center gap-4 shadow-lg">
            <div className="relative">
              <div className="w-14 h-14 rounded-2xl overflow-hidden ring-2 ring-amber-400 shadow-md">
                <img
                  src={currentUser?.avatarUrl || '/default-avatar.jpg'}
                  alt="Your Profile"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div>
              <div className="text-[11px] font-bold text-amber-300 uppercase tracking-wider">
                {currentUser?.division ? `${currentUser.division} • Your Standing` : 'Your Standing'}
              </div>
              <div className="text-lg font-black text-white">{currentUser?.fullName || 'CodeViva Student'}</div>
              <div className="flex items-center gap-3 text-xs text-slate-300 mt-1">
                <span className="flex items-center gap-1 font-bold text-amber-400">
                  <Zap className="w-3.5 h-3.5 fill-amber-400" /> {userXP.toLocaleString()} XP
                </span>
                <span className="flex items-center gap-1 font-bold text-orange-400">
                  <Flame className="w-3.5 h-3.5 fill-orange-400" /> {currentUser?.streakDays || 1}d Streak
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Dual Leaderboards: Division Toppers + C & C++ Course Toppers */}
      <LeaderboardShowcase currentUserDivision={currentUser?.division || ''} />

      {/* Quick XP Earning Tips & Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-3xl bg-gradient-to-br from-teal-500/10 via-cyan-500/5 to-transparent border border-teal-500/20 p-6 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-teal-600 dark:text-teal-400 font-bold text-xs uppercase tracking-wider">
              <Zap className="w-4 h-4 fill-teal-500" />
              How to Earn More XP
            </div>
            <h3 className="text-lg font-extrabold text-navy-900 dark:text-white">
              Climb the Weekly Leaderboard Faster
            </h3>
            <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300 pt-2">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-500 flex-shrink-0" />
                <span><strong>+100 XP</strong> for each verified Lab Practical solved in the compiler.</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-500 flex-shrink-0" />
                <span><strong>+200 XP</strong> for finishing all 6 stages of a syllabus Unit.</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-500 flex-shrink-0" />
                <span><strong>+25 XP</strong> daily bonus for sustaining your daily study streak.</span>
              </li>
            </ul>
          </div>
          {onNavigate && (
            <div className="pt-4 mt-2">
              <button
                onClick={() => onNavigate('practical-lab')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-navy-950 font-bold text-xs shadow-md transition-all"
              >
                <Terminal className="w-4 h-4" />
                Open Practical Lab & Earn XP
              </button>
            </div>
          )}
        </div>

        <div className="rounded-3xl bg-gradient-to-br from-amber-500/10 via-orange-500/5 to-transparent border border-amber-500/20 p-6 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 font-bold text-xs uppercase tracking-wider">
              <Award className="w-4 h-4 fill-amber-500" />
              Upcoming Tournament
            </div>
            <h3 className="text-lg font-extrabold text-navy-900 dark:text-white">
              Monthly C/C++ Sprint Championship
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              The top 3 students at the end of each sprint receive verified Certificates of Excellence and Grandmaster badges on their profile.
            </p>
            <div className="flex items-center gap-4 text-xs font-semibold text-slate-500 dark:text-slate-400 pt-2">
              <span>Sprint Ends: <strong>In 3 Days</strong></span>
              <span>•</span>
              <span className="text-amber-500 font-bold">1st Place Bonus: 500 XP</span>
            </div>
          </div>
          {onNavigate && (
            <div className="pt-4 mt-2">
              <button
                onClick={() => onNavigate('course-c')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-navy-900 dark:bg-navy-800 hover:bg-navy-800 text-white font-bold text-xs border border-slate-700 shadow-md transition-all"
              >
                <BookOpen className="w-4 h-4 text-teal-400" />
                Continue Course Topics
              </button>
            </div>
          )}
        </div>
      </div>

    </div>
  );
};
