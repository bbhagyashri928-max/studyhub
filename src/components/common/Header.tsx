import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { useBackInterceptor } from '@/context/NavigationContext';
import { Menu, Search, Flame, Moon, Sun } from 'lucide-react';
import { GlobalSearchModal } from './GlobalSearchModal';

interface HeaderProps {
  onToggleMobileNav: () => void;
  onNavigate: (route: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ onToggleMobileNav, onNavigate }) => {
  const { currentUser, isAdmin } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useBackInterceptor(isSearchOpen, () => setIsSearchOpen(false));

  return (
    <>
      <header className="sticky top-0 z-30 pt-safe bg-white/95 dark:bg-navy-900/95 backdrop-blur-md border-b border-navy-100 dark:border-navy-800 px-3 sm:px-6 flex items-center justify-between transition-colors min-h-[4rem] w-full max-w-full overflow-hidden">
        
        {/* Left: Mobile hamburger & Search bar trigger */}
        <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0 pr-2">
          <button
            onClick={onToggleMobileNav}
            className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800 rounded-xl lg:hidden transition-colors flex-shrink-0"
            aria-label="Open navigation menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Global Search Button - Pill shaped to match reference */}
          <button
            onClick={() => setIsSearchOpen(true)}
            className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-slate-50/80 dark:bg-navy-950 border border-slate-200/90 dark:border-navy-700 text-xs text-slate-400 hover:text-navy-900 dark:hover:text-white hover:border-teal-500 transition-all flex-1 max-w-[190px] xs:max-w-[240px] sm:max-w-xs md:max-w-[420px] justify-between shadow-soft-sm min-w-0"
          >
            <div className="flex items-center gap-2 min-w-0">
              <Search className="w-4 h-4 text-slate-400 flex-shrink-0" />
              <span className="truncate text-[11px] sm:text-xs">Search topics...</span>
            </div>
            <kbd className="hidden sm:inline-flex items-center font-mono text-[10px] bg-white dark:bg-navy-800 px-2 py-0.5 rounded-md border border-slate-200 dark:border-navy-700 text-slate-500 shadow-2xs flex-shrink-0">
              Ctrl + K
            </kbd>
          </button>
        </div>

        {/* Right: Actions, Streaks & Profile */}
        <div className="flex items-center gap-1.5 sm:gap-3 flex-shrink-0">
          
          {/* Daily Streak Indicator (Students only) */}
          {!isAdmin && (
            <div
              className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-50 dark:bg-amber-950/40 border border-amber-200/80 dark:border-amber-800/60 text-amber-700 dark:text-amber-400"
              title={`${currentUser?.streakDays || 1} day learning streak! Study daily to keep the fire going.`}
            >
              <Flame className="w-3.5 h-3.5 fill-current text-amber-500 animate-bounce" />
              <span className="font-bold text-xs">{currentUser?.streakDays || 1}d</span>
            </div>
          )}

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full text-slate-500 hover:text-navy-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors"
            title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
          >
            {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4 text-amber-400" />}
          </button>

          {/* Top-right Profile Button - Opens Profile Section directly */}
          <button
            type="button"
            onClick={() => onNavigate('profile')}
            title="Open Profile"
            aria-label="Open Profile"
            className="flex items-center gap-2.5 p-1 sm:pl-2 sm:pr-2.5 rounded-full hover:bg-slate-100/80 dark:hover:bg-navy-800/80 active:scale-95 transition-all"
          >
            <img
              src={currentUser?.avatarUrl || '/default-avatar.jpg'}
              alt={currentUser?.fullName || 'User'}
              className="w-8 h-8 rounded-full object-cover border border-slate-200 dark:border-navy-700 shadow-2xs"
            />
            <div className="text-left hidden sm:block">
              <p className="text-xs font-bold text-navy-900 dark:text-white leading-tight">
                {currentUser?.fullName || (isAdmin ? 'Administrator' : 'Student')}
              </p>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium leading-none">
                {isAdmin ? 'Administrator' : currentUser?.rollNumber || currentUser?.studentId || 'Student'}
              </p>
            </div>
          </button>

        </div>

      </header>

      {/* Global Search Modal */}
      <GlobalSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onNavigate={onNavigate}
      />
    </>
  );
};
