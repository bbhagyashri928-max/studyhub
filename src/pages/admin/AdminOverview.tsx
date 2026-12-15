import React from 'react';
import { StudentAccountsManager } from '@/components/admin/StudentAccountsManager';
import { LeaderboardShowcase } from '@/components/common/LeaderboardShowcase';
import { Award } from 'lucide-react';

interface AdminOverviewProps {
  onNavigate?: (route: string) => void;
}

export const AdminOverview: React.FC<AdminOverviewProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-24 sm:py-8 space-y-8 animate-in fade-in duration-200">
      <StudentAccountsManager showOverviewCards={true} onNavigate={onNavigate} />

      {/* Live Division & Course Topper Leaderboards on Admin Dashboard */}
      <section className="space-y-4 pt-2">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 text-[10px] font-bold uppercase tracking-wider">
              <Award className="w-3 h-3" />
              Academic Toppers Overview
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-navy-900 dark:text-white mt-1">
              Division &amp; Course Leaderboards
            </h2>
          </div>
        </div>

        <LeaderboardShowcase isAdminView={true} />
      </section>
    </div>
  );
};
