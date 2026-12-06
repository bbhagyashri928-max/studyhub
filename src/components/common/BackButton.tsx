import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useNavigation, AppLocation } from '@/context/NavigationContext';

interface BackButtonProps {
  onClick?: () => void;
  fallback?: AppLocation;
  label?: string;
  variant?: 'default' | 'dark' | 'subtle';
  className?: string;
  contextText?: string;
}

export const BackButton: React.FC<BackButtonProps> = ({
  onClick,
  fallback,
  label = 'Back',
  variant = 'default',
  className = '',
  contextText,
}) => {
  const { goBack } = useNavigation();

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (onClick) {
      onClick();
    } else {
      goBack(fallback);
    }
  };

  const variantClasses =
    variant === 'dark'
      ? 'bg-slate-800/90 hover:bg-slate-700 border-slate-700/80 hover:border-teal-400/60 text-slate-100'
      : variant === 'subtle'
      ? 'bg-transparent hover:bg-emerald-50/80 dark:hover:bg-navy-800 border-transparent hover:border-emerald-200 dark:hover:border-navy-700 text-navy-900 dark:text-slate-200'
      : 'bg-white dark:bg-navy-900 border-slate-200/90 dark:border-navy-800 hover:border-emerald-500/60 dark:hover:border-teal-500/60 hover:bg-emerald-50/70 dark:hover:bg-navy-800 text-navy-950 dark:text-white shadow-soft-sm hover:shadow-md';

  const iconClasses =
    variant === 'dark'
      ? 'text-teal-400'
      : 'text-emerald-700 dark:text-teal-400';

  return (
    <div className={`inline-flex items-center gap-2.5 flex-wrap ${className}`}>
      <button
        type="button"
        onClick={handleClick}
        aria-label={label}
        title="Go Back (Alt + Left Arrow)"
        className={`inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl border text-xs sm:text-sm font-bold transition-all duration-200 active:scale-95 group focus:outline-none focus:ring-2 focus:ring-emerald-500/40 ${variantClasses}`}
      >
        <ArrowLeft
          className={`w-4 h-4 ${iconClasses} group-hover:-translate-x-0.5 transition-transform duration-200 flex-shrink-0`}
        />
        <span>{label}</span>
      </button>

      {contextText && (
        <>
          <span className="text-slate-300 dark:text-slate-700 hidden sm:inline">|</span>
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 hidden sm:inline truncate max-w-xs md:max-w-md">
            {contextText}
          </span>
        </>
      )}
    </div>
  );
};
