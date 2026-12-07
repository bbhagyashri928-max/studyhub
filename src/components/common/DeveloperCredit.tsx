import React from 'react';

interface DeveloperCreditProps {
  variant?: 'login' | 'card' | 'footer';
}

const DEVELOPER_NAMES = 'Vighnesh Kulkarni & Bhagyashri Bhise';

export const DeveloperCredit: React.FC<DeveloperCreditProps> = ({ variant = 'footer' }) => {
  const logoSizeClass =
    variant === 'card'
      ? 'w-12 h-12 rounded-2xl'
      : variant === 'login'
        ? 'w-11 h-11 rounded-xl'
        : 'w-10 h-10 rounded-xl';

  const creditRow = (
    <div className="flex items-center gap-3 min-w-0">
      <div
        className={`${logoSizeClass} overflow-hidden bg-[#08132B] border border-slate-200/80 dark:border-navy-700 shadow-2xs flex-shrink-0`}
      >
        <img
          src="/vb-developers-logo.png"
          alt="VB Developers Logo"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="text-left min-w-0">
        <p className="text-xs font-extrabold text-navy-950 dark:text-white leading-tight">
          Developed by <span className="text-emerald-700 dark:text-teal-400">VB Developers</span>
        </p>
        <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mt-0.5 truncate">
          {DEVELOPER_NAMES}
        </p>
      </div>
    </div>
  );

  if (variant === 'card') {
    return (
      <div className="mt-4 pt-4 border-t border-slate-100 dark:border-navy-800">
        {creditRow}
      </div>
    );
  }

  if (variant === 'login') {
    return (
      <div className="mt-5 max-w-md w-full rounded-2xl bg-white/85 dark:bg-navy-900/85 border border-slate-200/90 dark:border-navy-800 px-4 py-3 shadow-soft flex items-center justify-center">
        {creditRow}
      </div>
    );
  }

  return (
    <footer className="pt-2">
      <div className="rounded-2xl bg-white/90 dark:bg-navy-900/90 border border-slate-200/80 dark:border-navy-800 px-4 py-3 shadow-2xs flex items-center justify-center sm:justify-between gap-3 flex-wrap">
        {creditRow}
        <span className="hidden sm:inline-block text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
          CodeViva • Building Your Digital Dreams
        </span>
      </div>
    </footer>
  );
};
