import React, { useState } from 'react';
import { useTheme } from '@/context/ThemeContext';
import { useAuth } from '@/context/AuthContext';
import { backendApi } from '@/services/backendApi';
import { BackButton } from '@/components/common/BackButton';
import { DeveloperCredit } from '@/components/common/DeveloperCredit';
import { Sun, Moon, Check, HelpCircle, Info, LogOut, ChevronDown, ShieldCheck } from 'lucide-react';

export const Settings: React.FC = () => {
  const { theme, setTheme } = useTheme();
  const { isAdmin, logout } = useAuth();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [currentAdminPwd, setCurrentAdminPwd] = useState('');
  const [newAdminPwd, setNewAdminPwd] = useState('');
  const [confirmAdminPwd, setConfirmAdminPwd] = useState('');
  const [pwdSaving, setPwdSaving] = useState(false);
  const [pwdFeedback, setPwdFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const handleAdminPasswordUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwdFeedback(null);
    if (newAdminPwd.trim().length < 8) {
      setPwdFeedback({ ok: false, text: 'New password must be at least 8 characters.' });
      return;
    }
    if (newAdminPwd !== confirmAdminPwd) {
      setPwdFeedback({ ok: false, text: 'New password and confirmation do not match.' });
      return;
    }
    setPwdSaving(true);
    const res = await backendApi.adminChangePassword(currentAdminPwd, newAdminPwd);
    setPwdSaving(false);
    if (res.ok) {
      setCurrentAdminPwd('');
      setNewAdminPwd('');
      setConfirmAdminPwd('');
      setPwdFeedback({ ok: true, text: res.message || 'Admin password updated successfully.' });
    } else {
      setPwdFeedback({ ok: false, text: res.message || 'Failed to update password.' });
    }
  };

  const supportItems = [
    {
      question: 'Login & Assigned Roll Number Issues',
      answer:
        'Use the registered email address and roll number assigned by your academy administrator. If your credentials do not match or your account needs updates, contact your administrator.',
    },
    {
      question: 'Courses, Units & Practical Lab',
      answer:
        'Explore C and C++ syllabus units, interactive game stages, PDF study notes, and live coding practicals from the sidebar or dashboard.',
    },
    {
      question: 'Theme & Display Preferences',
      answer:
        'Switch anytime between Soft Ivory (Default Light) and Midnight Navy (Dark) above. Your selected theme is saved automatically.',
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6 sm:space-y-8 animate-in fade-in duration-200">
      
      {/* Top Back Navigation Bar */}
      <div className="flex items-center justify-between">
        <BackButton contextText="Settings & Preferences" />
      </div>

      {/* Header */}
      <div className="pb-6 border-b border-navy-100 dark:border-navy-800">
        <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-teal-100 dark:bg-teal-950 text-teal-700 dark:text-teal-400">
          Platform Configuration
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy-900 dark:text-white mt-1">
          Settings & Preferences
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          Configure appearance theme, help resources, and account preferences.
        </p>
      </div>

      <div className="space-y-6">
        
        {/* Appearance Section */}
        <div className="p-6 rounded-3xl bg-white dark:bg-navy-900 border border-navy-100 dark:border-navy-800 shadow-soft">
          <div className="flex items-center gap-2 mb-4">
            <Sun className="w-5 h-5 text-amber-500" />
            <h3 className="font-bold text-base text-navy-900 dark:text-white">Appearance & Theme</h3>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
            CodeViva defaults to a clean, high-contrast Soft Ivory academic light theme, with optional Dark Mode.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button
              onClick={() => setTheme('light')}
              className={`p-4 rounded-2xl border text-left flex items-center justify-between transition-all ${
                theme === 'light'
                  ? 'border-teal-500 bg-teal-50/60 dark:bg-teal-950/40 text-navy-900 font-bold shadow-sm'
                  : 'border-slate-200 dark:border-navy-800 bg-slate-50 dark:bg-navy-950 text-slate-600'
              }`}
            >
              <div className="flex items-center gap-3">
                <Sun className="w-5 h-5 text-amber-500" />
                <div>
                  <p className="text-sm font-bold">Soft Ivory (Default Light)</p>
                </div>
              </div>
              {theme === 'light' && <Check className="w-4 h-4 text-teal-600" />}
            </button>

            <button
              onClick={() => setTheme('dark')}
              className={`p-4 rounded-2xl border text-left flex items-center justify-between transition-all ${
                theme === 'dark'
                  ? 'border-teal-500 bg-teal-50/60 dark:bg-teal-950/40 text-white font-bold shadow-sm'
                  : 'border-slate-200 dark:border-navy-800 bg-slate-50 dark:bg-navy-950 text-slate-600'
              }`}
            >
              <div className="flex items-center gap-3">
                <Moon className="w-5 h-5 text-indigo-400" />
                <div>
                  <p className="text-sm font-bold">Midnight Navy (Dark)</p>
                </div>
              </div>
              {theme === 'dark' && <Check className="w-4 h-4 text-teal-600" />}
            </button>
          </div>
        </div>

        {/* Admin Security Section (Visible to Admin Only) */}
        {isAdmin && (
          <div className="p-6 rounded-3xl bg-white dark:bg-navy-900 border border-emerald-200/80 dark:border-emerald-900/50 shadow-soft space-y-4">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-teal-400" />
              <h3 className="font-bold text-base text-navy-900 dark:text-white">Admin Password &amp; Security</h3>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Replace the default seeded admin credential with a strong private password (minimum 8 characters) before publishing to students.
            </p>

            {pwdFeedback && (
              <div
                className={`p-3 rounded-xl text-xs font-semibold border ${
                  pwdFeedback.ok
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-200'
                    : 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-200'
                }`}
              >
                {pwdFeedback.text}
              </div>
            )}

            <form onSubmit={handleAdminPasswordUpdate} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="password"
                required
                value={currentAdminPwd}
                onChange={(e) => setCurrentAdminPwd(e.target.value)}
                placeholder="Current password"
                className="px-3.5 py-2.5 text-xs rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-navy-700 text-navy-900 dark:text-white outline-none focus:border-teal-500"
              />
              <input
                type="password"
                required
                minLength={8}
                value={newAdminPwd}
                onChange={(e) => setNewAdminPwd(e.target.value)}
                placeholder="New strong password (8+ chars)"
                className="px-3.5 py-2.5 text-xs rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-navy-700 text-navy-900 dark:text-white outline-none focus:border-teal-500"
              />
              <input
                type="password"
                required
                minLength={8}
                value={confirmAdminPwd}
                onChange={(e) => setConfirmAdminPwd(e.target.value)}
                placeholder="Confirm new password"
                className="px-3.5 py-2.5 text-xs rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-navy-700 text-navy-900 dark:text-white outline-none focus:border-teal-500"
              />
              <div className="sm:col-span-3 flex justify-end">
                <button
                  type="submit"
                  disabled={pwdSaving}
                  className="px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 text-white text-xs font-bold transition-colors"
                >
                  {pwdSaving ? 'Updating...' : 'Update Admin Password'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Help & Support Section */}
        <div className="p-6 rounded-3xl bg-white dark:bg-navy-900 border border-navy-100 dark:border-navy-800 shadow-soft">
          <div className="flex items-center gap-2 mb-2">
            <HelpCircle className="w-5 h-5 text-teal-600 dark:text-teal-400" />
            <h3 className="font-bold text-base text-navy-900 dark:text-white">Help & Support</h3>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
            Quick guidance for common questions or reaching out to your CodeViva academy administrator.
          </p>

          <div className="space-y-2.5">
            {supportItems.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={item.question}
                  className="rounded-2xl border border-slate-200/80 dark:border-navy-800 bg-slate-50/70 dark:bg-navy-950/60 overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full px-4 py-3 flex items-center justify-between text-left text-xs font-bold text-navy-900 dark:text-white hover:bg-slate-100/70 dark:hover:bg-navy-900/60 transition-colors"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-teal-600' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-3 pt-0.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* About CodeViva Section */}
        <div className="p-6 rounded-3xl bg-white dark:bg-navy-900 border border-navy-100 dark:border-navy-800 shadow-soft">
          <div className="flex items-center gap-2 mb-3">
            <Info className="w-5 h-5 text-emerald-600 dark:text-teal-400" />
            <h3 className="font-bold text-base text-navy-900 dark:text-white">About CodeViva</h3>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
            CodeViva is an interactive C and C++ programming study platform designed to help students master core concepts through structured units, visual game quests, practical lab exercises, and unit quizzes.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-navy-950 border border-slate-200/80 dark:border-navy-800">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Platform</p>
              <p className="font-bold text-navy-900 dark:text-white mt-0.5">CodeViva Academy</p>
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-navy-950 border border-slate-200/80 dark:border-navy-800">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Version</p>
              <p className="font-bold text-navy-900 dark:text-white mt-0.5">v1.0.0</p>
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-navy-950 border border-slate-200/80 dark:border-navy-800">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Tracks</p>
              <p className="font-bold text-navy-900 dark:text-white mt-0.5">C & C++ Programming</p>
            </div>
          </div>

          <DeveloperCredit variant="card" />
        </div>

        {/* Logout Section */}
        <div className="pt-2">
          <button
            type="button"
            onClick={() => logout()}
            className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/40 dark:hover:bg-rose-950/70 border border-rose-200 dark:border-rose-900/60 text-rose-600 dark:text-rose-400 font-bold text-sm shadow-2xs transition-all active:scale-[0.99]"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>

      </div>

    </div>
  );
};
