import React, { useState } from 'react';
import { useTheme } from '@/context/ThemeContext';
import { useAuth } from '@/context/AuthContext';
import { BackButton } from '@/components/common/BackButton';
import { Sun, Moon, Bell, Lock, ShieldCheck, Check, AlertCircle } from 'lucide-react';

export const Settings: React.FC = () => {
  const { theme, setTheme } = useTheme();
  const { currentUser, isAdmin, setPrivatePassword } = useAuth();

  const [emailAlerts, setEmailAlerts] = useState(true);
  const [labReminders, setLabReminders] = useState(true);
  const [currentCred, setCurrentCred] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordStatus, setPasswordStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [isUpdating, setIsUpdating] = useState(false);

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordStatus(null);

    if (newPassword.length < 6) {
      setPasswordStatus({ type: 'error', text: 'Private password must be at least 6 characters long.' });
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordStatus({ type: 'error', text: 'New password and confirmation do not match.' });
      return;
    }

    setIsUpdating(true);
    try {
      const res = await setPrivatePassword(currentCred, newPassword);
      if (res.success) {
        setPasswordStatus({
          type: 'success',
          text: res.message || 'Private password saved! Use it on your next login.',
        });
        setCurrentCred('');
        setNewPassword('');
        setConfirmPassword('');
      } else {
        setPasswordStatus({
          type: 'error',
          text: res.message || 'Could not update password. Please verify your current credential.',
        });
      }
    } finally {
      setIsUpdating(false);
    }
  };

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
          Configure appearance theme, study notifications, and security credentials.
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
                  <p className="text-[11px] text-slate-400">#F8F6F0 study-friendly palette</p>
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
                  <p className="text-[11px] text-slate-400">#14243A deep focus mode</p>
                </div>
              </div>
              {theme === 'dark' && <Check className="w-4 h-4 text-teal-600" />}
            </button>
          </div>
        </div>

        {/* Notifications */}
        <div className="p-6 rounded-3xl bg-white dark:bg-navy-900 border border-navy-100 dark:border-navy-800 shadow-soft">
          <div className="flex items-center gap-2 mb-4">
            <Bell className="w-5 h-5 text-teal-500" />
            <h3 className="font-bold text-base text-navy-900 dark:text-white">Study Notifications</h3>
          </div>

          <div className="space-y-4 divide-y divide-navy-100 dark:divide-navy-800 text-xs">
            <div className="flex items-center justify-between pt-2">
              <div>
                <p className="font-bold text-navy-900 dark:text-white">Academy Announcements</p>
                <p className="text-slate-400">Receive alerts when instructors post course updates or new practicals.</p>
              </div>
              <input
                type="checkbox"
                checked={emailAlerts}
                onChange={e => setEmailAlerts(e.target.checked)}
                className="w-4 h-4 accent-teal-500 rounded"
              />
            </div>

            <div className="flex items-center justify-between pt-4">
              <div>
                <p className="font-bold text-navy-900 dark:text-white">Daily Streak Reminders</p>
                <p className="text-slate-400">Get gentle study notifications to preserve your active learning streak.</p>
              </div>
              <input
                type="checkbox"
                checked={labReminders}
                onChange={e => setLabReminders(e.target.checked)}
                className="w-4 h-4 accent-teal-500 rounded"
              />
            </div>
          </div>
        </div>

        {/* Private Password Security Setup / Change */}
        <div className="p-6 rounded-3xl bg-white dark:bg-navy-900 border border-navy-100 dark:border-navy-800 shadow-soft space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <Lock className="w-5 h-5 text-emerald-600 dark:text-teal-400" />
                <h3 className="font-bold text-base text-navy-900 dark:text-white">
                  {currentUser?.hasPrivatePassword || isAdmin
                    ? 'Change Private Password'
                    : 'Set Up Private Password'}
                </h3>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {currentUser?.hasPrivatePassword || isAdmin
                  ? 'Update your private account password.'
                  : 'For stronger security, establish a private password instead of relying only on your roll number.'}
              </p>
            </div>
            <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 flex-shrink-0 ${
              currentUser?.hasPrivatePassword || isAdmin
                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                : 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
            }`}>
              <ShieldCheck className="w-3 h-3" />
              <span>{currentUser?.hasPrivatePassword || isAdmin ? 'Private Password Active' : 'Initial Roll Login'}</span>
            </span>
          </div>

          {passwordStatus && (
            <div className={`p-3 rounded-xl border text-xs font-medium flex items-center gap-2 ${
              passwordStatus.type === 'success'
                ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300'
                : 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300'
            }`}>
              {passwordStatus.type === 'success' ? (
                <Check className="w-4 h-4 flex-shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
              )}
              <span>{passwordStatus.text}</span>
            </div>
          )}

          <form onSubmit={handlePasswordSubmit} className="space-y-4 max-w-md text-xs">
            <div>
              <label className="block text-slate-500 font-bold uppercase tracking-wider mb-1">
                {currentUser?.hasPrivatePassword || isAdmin
                  ? 'Current Password'
                  : 'Assigned Roll Number (Current Credential)'}
              </label>
              <input
                type="password"
                required
                value={currentCred}
                onChange={e => setCurrentCred(e.target.value)}
                placeholder={
                  currentUser?.hasPrivatePassword || isAdmin
                    ? 'Enter current password'
                    : 'Enter your assigned roll number'
                }
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-navy-700 outline-none focus:border-emerald-600 text-navy-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-slate-500 font-bold uppercase tracking-wider mb-1">
                New Private Password
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={newPassword}
                onChange={e => setNewPassword(e.target.value)}
                placeholder="At least 6 characters (not your roll number)"
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-navy-700 outline-none focus:border-emerald-600 text-navy-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-slate-500 font-bold uppercase tracking-wider mb-1">
                Confirm New Private Password
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={confirmPassword}
                onChange={e => setConfirmPassword(e.target.value)}
                placeholder="Re-enter new private password"
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-navy-700 outline-none focus:border-emerald-600 text-navy-900 dark:text-white"
              />
            </div>

            <div className="flex items-center justify-end pt-2">
              <button
                type="submit"
                disabled={isUpdating}
                className="px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold transition-all shadow-sm disabled:opacity-50"
              >
                {isUpdating ? 'Saving...' : 'Save Private Password'}
              </button>
            </div>
          </form>
        </div>

      </div>

    </div>
  );
};
