import React from 'react';
import { Compass, Home } from 'lucide-react';
import { BackButton } from './BackButton';
import { useNavigation } from '@/context/NavigationContext';
import { useAuth } from '@/context/AuthContext';

interface NotFoundViewProps {
  invalidPath?: string;
}

export const NotFoundView: React.FC<NotFoundViewProps> = ({ invalidPath }) => {
  const { navigate } = useNavigation();
  const { isAdmin } = useAuth();

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-14 space-y-6 animate-in fade-in duration-200">
      <BackButton />

      <div className="bg-white dark:bg-navy-900 rounded-3xl border border-slate-200/90 dark:border-navy-800 p-8 sm:p-12 shadow-soft text-center space-y-5">
        <div className="w-16 h-16 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800/60 text-emerald-700 dark:text-teal-400 flex items-center justify-center mx-auto shadow-xs">
          <Compass className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300">
            Route Unavailable
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy-950 dark:text-white">
            Page Not Found
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
            The curriculum page or resource you requested could not be found or is no longer available.
          </p>
          {invalidPath && (
            <p className="text-[11px] font-mono text-slate-400 bg-slate-100 dark:bg-navy-950 px-3 py-1 rounded-lg inline-block">
              {invalidPath}
            </p>
          )}
        </div>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <BackButton />
          <button
            type="button"
            onClick={() => navigate(isAdmin ? 'admin-overview' : 'dashboard')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-navy-950 text-xs sm:text-sm font-bold shadow-sm transition-all active:scale-95"
          >
            <Home className="w-4 h-4" />
            <span>Return to Dashboard</span>
          </button>
        </div>
      </div>
    </div>
  );
};
