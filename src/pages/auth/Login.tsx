import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { UserProfile } from '@/types';
import { DeveloperCredit } from '@/components/common/DeveloperCredit';
import {
  Mail,
  Hash,
  ArrowRight,
  AlertCircle,
  ShieldCheck,
} from 'lucide-react';

interface LoginProps {
  onLoginSuccess: (user: UserProfile) => void;
}

export const Login: React.FC<LoginProps> = ({ onLoginSuccess }) => {
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [rollNumber, setRollNumber] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setIsLoading(true);

    try {
      const result = await login(email, rollNumber);
      if (result.success && result.user) {
        onLoginSuccess(result.user);
      } else {
        setErrorMsg(
          result.message || 'Invalid email or roll number. Please check your credentials.'
        );
      }
    } catch {
      setErrorMsg('An unexpected authentication error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-ivory-200 dark:bg-navy-950 flex flex-col justify-center items-center p-4 sm:p-6 transition-colors font-sans">
      {/* CodeViva Brand Header */}
      <div className="text-center mb-6">
        <div className="inline-block p-1.5 rounded-2xl bg-[#0B1528] border border-emerald-500/20 shadow-soft-lg mb-2.5">
          <img
            src="/logo.jpg"
            alt="CodeViva - Learn • Practice • Grow"
            className="w-48 sm:w-56 h-auto rounded-xl object-contain mx-auto"
          />
        </div>
        <p className="text-xs font-bold uppercase tracking-widest text-emerald-800 dark:text-teal-400">
          CodeViva • C &amp; C++ Programming Academy
        </p>
      </div>

      {/* Main Login Card */}
      <div className="bg-white dark:bg-navy-900 rounded-3xl border border-slate-200/90 dark:border-navy-800 p-6 sm:p-8 max-w-md w-full shadow-soft-lg space-y-5">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200/80 dark:border-emerald-800/60 text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-teal-300">
            <ShieldCheck className="w-3 h-3" />
            <span>Verified Academy Portal</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-navy-950 dark:text-white pt-1">
            Sign In to CodeViva
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Enter your registered email address and your assigned roll number.
          </p>
        </div>

        {errorMsg && (
          <div
            role="alert"
            className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs font-medium flex items-start gap-2.5 animate-in fade-in"
          >
            <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label
              htmlFor="login-email"
              className="block text-slate-600 dark:text-slate-300 font-bold uppercase tracking-wider mb-1.5"
            >
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                id="login-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-navy-700 text-navy-950 dark:text-white outline-none focus:border-emerald-600 dark:focus:border-teal-500 transition-colors"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="login-roll"
              className="block text-slate-600 dark:text-slate-300 font-bold uppercase tracking-wider mb-1.5"
            >
              Roll Number
            </label>
            <div className="relative">
              <Hash className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                id="login-roll"
                type="text"
                required
                autoComplete="off"
                value={rollNumber}
                onChange={(e) => setRollNumber(e.target.value)}
                placeholder="Enter your assigned roll number"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-navy-700 text-navy-950 dark:text-white outline-none focus:border-emerald-600 dark:focus:border-teal-500 transition-colors"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 active:scale-[0.98] text-white font-bold text-sm transition-all shadow-sm flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <span>{isLoading ? 'Verifying...' : 'Login'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="pt-3 border-t border-slate-100 dark:border-navy-800 text-center text-[11px]">
          <span className="text-slate-400">Accounts are managed by Academy Admin</span>
        </div>
      </div>

      {/* VB Developers Footer Credit */}
      <DeveloperCredit variant="login" />
    </div>
  );
};
