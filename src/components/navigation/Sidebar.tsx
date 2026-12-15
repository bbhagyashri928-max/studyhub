import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useNavigation } from '@/context/NavigationContext';
import { useProgress } from '@/context/ProgressContext';
import { db } from '@/services/db';
import { 
  Home, BarChart3, Bookmark, 
  User, Settings, LogOut, ChevronDown, 
  Terminal, Gamepad2, Users, ShieldCheck, Layers, Award, Megaphone, BookOpen, ClipboardCheck, Cloud
} from 'lucide-react';

interface SidebarProps {
  currentRoute: string;
  onNavigate: (route: string) => void;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
}


export const Sidebar: React.FC<SidebarProps> = ({
  currentRoute,
  onNavigate,
  isOpenMobile,
  onCloseMobile,
}) => {
  const { currentUser, isAdmin, logout } = useAuth();
  const { location } = useNavigation();
  const { cProgress, cppProgress } = useProgress();
  const [isCDropdownOpen, setIsCDropdownOpen] = useState(false);
  const [isCppDropdownOpen, setIsCppDropdownOpen] = useState(false);

  const totalPracticalsCount = db.getPracticals('c').length + db.getPracticals('cpp').length;
  const completedPracticalsCount =
    cProgress.completedPracticalIds.length + cppProgress.completedPracticalIds.length;

  const handleItemClick = (id: string) => {
    onNavigate(id);
    onCloseMobile();
  };

  const isCDashboardActive =
    currentRoute === 'course-c' ||
    (currentRoute === 'unit-reader' && location.courseId === 'c') ||
    currentRoute.startsWith('c-unit-');
  const isCppDashboardActive =
    currentRoute === 'course-cpp' ||
    (currentRoute === 'unit-reader' && location.courseId === 'cpp') ||
    currentRoute.startsWith('cpp-unit-');
  const isDashboardActive = currentRoute === 'dashboard';

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpenMobile && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-navy-950/70 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 left-0 z-40 h-[100dvh] max-h-[100dvh] w-64 max-w-[80vw] bg-[#0B1528] text-white flex flex-col border-r border-[#192A47] transition-transform duration-300 ease-in-out overflow-hidden overflow-x-hidden [@media(max-height:560px)]:overflow-y-auto lg:translate-x-0 ${
          isOpenMobile ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand / Logo Header (CodeViva) */}
        <div className="shrink-0 px-4 pt-[calc(1rem+env(safe-area-inset-top,0px))] pb-3.5 border-b border-[#1A2B49] flex items-center justify-between">
          <div
            onClick={() => handleItemClick(isAdmin ? 'admin-overview' : 'dashboard')}
            className="flex items-center gap-3 cursor-pointer group min-w-0"
          >
            <div className="w-10 h-10 rounded-xl overflow-hidden shadow-md flex-shrink-0 bg-navy-950 border border-slate-700/60 p-0.5">
              <img src="/logo-icon.jpg" alt="CodeViva Logo" className="w-full h-full object-contain rounded-lg" />
            </div>
            <div className="min-w-0">
              <span className="font-extrabold text-lg tracking-wider text-white block leading-tight truncate">
                Code<span className="text-cyan-400">Viva</span>
              </span>
              <span className="text-[10px] text-slate-400 tracking-wider font-semibold block truncate">
                Learn • Practice • Grow
              </span>
            </div>
          </div>
        </div>

        {/* Authenticated Role Badge Strip */}
        <div className="shrink-0 px-4 py-2 bg-[#08101E] border-b border-[#15233C] flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className={`w-2 h-2 rounded-full flex-shrink-0 ${isAdmin ? 'bg-amber-400' : 'bg-emerald-400'} animate-pulse`} />
            <span className="text-[10px] font-bold tracking-wider text-slate-300 truncate">
              {isAdmin ? 'ADMIN CONSOLE' : 'STUDENT PORTAL'}
            </span>
          </div>
          <span className="text-[10px] text-slate-400 font-mono truncate max-w-[96px] flex-shrink-0">
            {isAdmin ? 'VERIFIED' : currentUser?.rollNumber || currentUser?.studentId || ''}
          </span>
        </div>

        {/* Main Navigation List */}
        {isAdmin ? (
          <div className="flex-1 min-h-0 py-3 px-4 space-y-1.5 overflow-y-auto overflow-x-hidden overscroll-y-contain [@media(max-height:560px)]:flex-none [@media(max-height:560px)]:overflow-visible">
            {[
              { id: 'admin-overview', label: 'Admin Dashboard', icon: ShieldCheck },
              { id: 'admin-students', label: 'Student Accounts', icon: Users },
              { id: 'admin-tests', label: 'Tests (Timed Forms)', icon: ClipboardCheck },
              { id: 'admin-media', label: 'Cloud Notes & Videos', icon: Cloud },
              { id: 'admin-courses', label: 'Courses & Units', icon: BookOpen },
              { id: 'admin-stages', label: 'Learning Stages', icon: Layers },
              { id: 'admin-practicals', label: 'Practical Labs', icon: Terminal },
              { id: 'admin-quizzes', label: 'Unit Quizzes', icon: Award },
              { id: 'admin-announcements', label: 'Announcements', icon: Megaphone },
              { id: 'settings', label: 'Account Settings', icon: Settings },
            ].map((item) => {
              const Icon = item.icon;
              const isActive = currentRoute === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleItemClick(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all text-left ${
                    isActive
                      ? 'bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30'
                      : 'text-slate-300 hover:bg-[#13223B] hover:text-white'
                  }`}
                >
                  <span className="w-5 h-5 flex items-center justify-center flex-shrink-0">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-400' : 'text-slate-400'}`} />
                  </span>
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </div>
        ) : (
        <div className="flex-1 min-h-0 py-3 px-4 space-y-1.5 overflow-y-auto overflow-x-hidden overscroll-y-contain [@media(max-height:560px)]:flex-none [@media(max-height:560px)]:overflow-visible">
          
          {/* 1. Dashboard (Matches Golden highlight in Reference Mockup) */}
          <button
            onClick={() => handleItemClick('dashboard')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all text-left ${
              isDashboardActive
                ? 'bg-[#FCEFD8] text-[#784606] font-bold shadow-sm'
                : 'text-slate-300 hover:bg-[#13223B] hover:text-white'
            }`}
          >
            <span className="w-5 h-5 flex items-center justify-center flex-shrink-0">
              <Home className={`w-4 h-4 ${isDashboardActive ? 'text-[#784606]' : 'text-slate-400'}`} />
            </span>
            <span className="truncate">Dashboard</span>
          </button>

          {/* Step-by-Step Code Projects (freeCodeCamp style) */}
          <button
            onClick={() => handleItemClick('step-learn')}
            className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all text-left ${
              currentRoute === 'step-learn'
                ? 'bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30'
                : 'text-slate-300 hover:bg-[#13223B] hover:text-white'
            }`}
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center font-black text-[10px] flex-shrink-0">
                ⚡
              </span>
              <span className="truncate">Step-by-Step Coding</span>
            </div>
            <span className="text-[9px] font-bold uppercase bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 rounded border border-emerald-500/30 flex-shrink-0">
              fCC
            </span>
          </button>

          {/* 2. C Programming (Collapsible Dropdown matching Reference Screenshot) */}
          <div className="space-y-1">
            <button
              onClick={() => {
                handleItemClick('course-c');
                setIsCDropdownOpen(!isCDropdownOpen);
              }}
              className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all text-left ${
                isCDashboardActive
                  ? 'text-white bg-[#152745]'
                  : 'text-slate-300 hover:bg-[#13223B] hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-5 h-5 rounded-full bg-blue-600/30 text-blue-400 border border-blue-500/40 flex items-center justify-center font-bold text-[10px] flex-shrink-0">
                  C
                </span>
                <span className="truncate">C Programming</span>
              </div>
              <ChevronDown className={`w-4 h-4 text-slate-400 flex-shrink-0 transition-transform duration-200 ${isCDropdownOpen ? 'rotate-0' : '-rotate-90'}`} />
            </button>

            {/* Sub-menu with vertical guide line aligned under C circle */}
            {isCDropdownOpen && (
              <div className="ml-[21px] pl-3 border-l-2 border-[#1E3356] space-y-1 py-0.5">
                {[
                  { id: 'c-unit-1', label: 'Unit 1' },
                  { id: 'c-unit-2', label: 'Unit 2' },
                  { id: 'c-unit-3', label: 'Unit 3' },
                  { id: 'c-unit-4', label: 'Unit 4' },
                  { id: 'c-unit-5', label: 'Unit 5' },
                ].map((u) => {
                  const isActiveUnit = location.unitId === u.id && (currentRoute === 'course-c' || currentRoute === 'unit-reader');
                  return (
                    <button
                      key={u.id}
                      onClick={() => handleItemClick(`course-c?unit=${u.id}`)}
                      className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition-colors block truncate ${
                        isActiveUnit
                          ? 'bg-teal-500/20 text-teal-300 font-bold'
                          : 'text-slate-400 hover:text-teal-300 hover:bg-[#12233D]'
                      }`}
                    >
                      {u.label}
                    </button>
                  );
                })}
                <button
                  onClick={() => handleItemClick('practical-lab?course=c')}
                  className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition-colors flex items-center gap-2 font-medium ${
                    currentRoute === 'practical-lab' && location.courseId === 'c'
                      ? 'bg-teal-500/20 text-teal-300 font-bold'
                      : 'text-teal-400 hover:text-teal-300 hover:bg-[#12233D]'
                  }`}
                >
                  <span className="w-4 h-4 flex items-center justify-center flex-shrink-0">
                    <Terminal className="w-3.5 h-3.5" />
                  </span>
                  <span className="truncate">Practical Lab</span>
                </button>
                <button
                  onClick={() => handleItemClick('c-game')}
                  className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition-colors flex items-center gap-2 font-bold ${
                    currentRoute === 'c-game'
                      ? 'bg-amber-500/20 text-amber-300'
                      : 'text-amber-400 hover:text-amber-300 hover:bg-[#12233D]'
                  }`}
                >
                  <span className="w-4 h-4 flex items-center justify-center flex-shrink-0">
                    <Gamepad2 className="w-3.5 h-3.5 text-amber-400" />
                  </span>
                  <span className="truncate">C Game Quest</span>
                </button>
              </div>
            )}
          </div>

          {/* 4. C++ Programming */}
          <div className="space-y-1">
            <button
              onClick={() => {
                handleItemClick('course-cpp');
                setIsCppDropdownOpen(!isCppDropdownOpen);
              }}
              className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all text-left ${
                isCppDashboardActive
                  ? 'bg-[#192E52] text-white'
                  : 'text-slate-300 hover:bg-[#13223B] hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-5 h-5 rounded-full bg-purple-600/30 text-purple-400 border border-purple-500/40 flex items-center justify-center font-bold text-[9px] flex-shrink-0">
                  C++
                </span>
                <span className="truncate">C++ Programming</span>
              </div>
              <ChevronDown className={`w-4 h-4 text-slate-400 flex-shrink-0 transition-transform duration-200 ${isCppDropdownOpen ? 'rotate-0' : '-rotate-90'}`} />
            </button>

            {/* Sub-menu with vertical guide line aligned under C++ circle */}
            {isCppDropdownOpen && (
              <div className="ml-[21px] pl-3 border-l-2 border-[#1E3356] space-y-1 py-0.5">
                {[
                  { id: 'cpp-unit-1', label: 'Unit 1' },
                  { id: 'cpp-unit-2', label: 'Unit 2' },
                  { id: 'cpp-unit-3', label: 'Unit 3' },
                  { id: 'cpp-unit-4', label: 'Unit 4' },
                  { id: 'cpp-unit-5', label: 'Unit 5' },
                ].map((u) => {
                  const isActiveUnit = location.unitId === u.id && (currentRoute === 'course-cpp' || currentRoute === 'unit-reader');
                  return (
                    <button
                      key={u.id}
                      onClick={() => handleItemClick(`course-cpp?unit=${u.id}`)}
                      className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition-colors block truncate ${
                        isActiveUnit
                          ? 'bg-purple-500/20 text-purple-300 font-bold'
                          : 'text-slate-400 hover:text-purple-300 hover:bg-[#12233D]'
                      }`}
                    >
                      {u.label}
                    </button>
                  );
                })}
                <button
                  onClick={() => handleItemClick('practical-lab?course=cpp')}
                  className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition-colors flex items-center gap-2 font-medium ${
                    currentRoute === 'practical-lab' && location.courseId === 'cpp'
                      ? 'bg-purple-500/20 text-purple-300 font-bold'
                      : 'text-purple-400 hover:text-purple-300 hover:bg-[#12233D]'
                  }`}
                >
                  <span className="w-4 h-4 flex items-center justify-center flex-shrink-0">
                    <Terminal className="w-3.5 h-3.5" />
                  </span>
                  <span className="truncate">Practical Lab</span>
                </button>
                <button
                  onClick={() => handleItemClick('cpp-game')}
                  className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition-colors flex items-center gap-2 font-bold ${
                    currentRoute === 'cpp-game'
                      ? 'bg-purple-500/20 text-purple-300'
                      : 'text-purple-400 hover:text-purple-300 hover:bg-[#12233D]'
                  }`}
                >
                  <span className="w-4 h-4 flex items-center justify-center flex-shrink-0">
                    <Gamepad2 className="w-3.5 h-3.5 text-purple-400" />
                  </span>
                  <span className="truncate">C++ Game Quest</span>
                </button>
              </div>
            )}
          </div>

          {/* 4.5. Practical Coding Lab */}
          <button
            onClick={() => handleItemClick('practical-lab?course=c')}
            className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all text-left ${
              currentRoute === 'practical-lab'
                ? 'bg-teal-500/20 text-teal-300 font-bold border border-teal-500/30'
                : 'text-slate-300 hover:bg-[#13223B] hover:text-white'
            }`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-5 h-5 flex items-center justify-center flex-shrink-0">
                <Terminal className={`w-4 h-4 ${currentRoute === 'practical-lab' ? 'text-teal-400' : 'text-teal-400/80'}`} />
              </span>
              <span className="truncate">Practical Coding Lab</span>
            </div>
            <span
              className={`text-[9px] font-bold px-1.5 py-0.5 rounded border flex-shrink-0 ${
                completedPracticalsCount > 0
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                  : 'bg-slate-800 text-slate-400 border-slate-700'
              }`}
              title="Completed Practicals"
            >
              {completedPracticalsCount}/{totalPracticalsCount}
            </span>
          </button>

          {/* 5. My Progress */}
          <button
            onClick={() => handleItemClick('progress')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all text-left ${
              currentRoute === 'progress'
                ? 'bg-[#192E52] text-white font-bold'
                : 'text-slate-300 hover:bg-[#13223B] hover:text-white'
            }`}
          >
            <span className="w-5 h-5 flex items-center justify-center flex-shrink-0">
              <BarChart3 className="w-4 h-4 text-slate-400" />
            </span>
            <span className="truncate">My Progress</span>
          </button>

          {/* 6. Leaderboard */}
          <button
            onClick={() => handleItemClick('leaderboard')}
            className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all text-left ${
              currentRoute === 'leaderboard'
                ? 'bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30'
                : 'text-slate-300 hover:bg-[#13223B] hover:text-white'
            }`}
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-5 h-5 flex items-center justify-center flex-shrink-0">
                <Award className={`w-4 h-4 ${currentRoute === 'leaderboard' ? 'text-amber-400' : 'text-slate-400'}`} />
              </span>
              <span className="truncate">Leaderboard</span>
            </div>
            <span className="text-[9px] font-bold uppercase bg-amber-500/20 text-amber-300 px-1.5 py-0.5 rounded border border-amber-500/30 flex-shrink-0">
              XP
            </span>
          </button>

          {/* 6.5. Live Tests */}
          <button
            onClick={() => handleItemClick('student-tests')}
            className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all text-left ${
              currentRoute === 'student-tests'
                ? 'bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30'
                : 'text-slate-300 hover:bg-[#13223B] hover:text-white'
            }`}
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-5 h-5 flex items-center justify-center flex-shrink-0">
                <ClipboardCheck className={`w-4 h-4 ${currentRoute === 'student-tests' ? 'text-emerald-400' : 'text-slate-400'}`} />
              </span>
              <span className="truncate">Tests</span>
            </div>
          </button>

          {/* 7. Notes */}
          <button
            onClick={() => handleItemClick('bookmarks')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all text-left ${
              currentRoute === 'bookmarks' || currentRoute === 'notes-c' || currentRoute === 'notes-cpp'
                ? 'bg-[#192E52] text-white font-bold'
                : 'text-slate-300 hover:bg-[#13223B] hover:text-white'
            }`}
          >
            <span className="w-5 h-5 flex items-center justify-center flex-shrink-0">
              <Bookmark className="w-4 h-4 text-slate-400" />
            </span>
            <span className="truncate">Notes</span>
          </button>

          {/* 8. Profile */}
          <button
            onClick={() => handleItemClick('profile')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all text-left ${
              currentRoute === 'profile'
                ? 'bg-[#192E52] text-white font-bold'
                : 'text-slate-300 hover:bg-[#13223B] hover:text-white'
            }`}
          >
            <span className="w-5 h-5 flex items-center justify-center flex-shrink-0">
              <User className="w-4 h-4 text-slate-400" />
            </span>
            <span className="truncate">Profile</span>
          </button>

          {/* 9. Settings */}
          <button
            onClick={() => handleItemClick('settings')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all text-left ${
              currentRoute === 'settings'
                ? 'bg-[#192E52] text-white font-bold'
                : 'text-slate-300 hover:bg-[#13223B] hover:text-white'
            }`}
          >
            <span className="w-5 h-5 flex items-center justify-center flex-shrink-0">
              <Settings className="w-4 h-4 text-slate-400" />
            </span>
            <span className="truncate">Settings</span>
          </button>
        </div>
        )}

        {/* Sidebar Bottom Section (Clears Floating Mobile BottomNav & Safe-Area Inset) */}
        <div
          className={`shrink-0 pt-2 px-4 border-t border-[#162744]/80 bg-[#0B1528] space-y-2.5 ${
            !isAdmin
              ? 'pb-[calc(6.25rem+env(safe-area-inset-bottom,0px))] lg:pb-3'
              : 'pb-[calc(0.75rem+env(safe-area-inset-bottom,0px))] lg:pb-3'
          }`}
        >
          {/* Bottom Rocket Card (Exact Match to Reference Screenshot) */}
          <div className="p-3 rounded-2xl bg-gradient-to-br from-[#121E36] to-[#0A1325] border border-[#21355A]/60 relative overflow-hidden shadow-soft">
            <div className="absolute right-1 bottom-0 translate-y-1 opacity-85 pointer-events-none">
              <span className="text-3xl leading-none">🚀</span>
            </div>
            <p className="text-[11px] font-bold text-white tracking-wide pr-8">
              Code Today...
            </p>
            <p className="text-[10px] text-amber-300/90 font-medium pr-8">
              Build Tomorrow...
            </p>
          </div>

          {/* Logout Button (Pill Button matching Reference) */}
          <button
            onClick={logout}
            className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-full border border-slate-700/80 hover:border-rose-500/80 hover:bg-rose-500/10 text-slate-300 hover:text-rose-400 text-xs font-semibold transition-all shadow-2xs"
          >
            <LogOut className="w-3.5 h-3.5 flex-shrink-0" />
            <span>Logout</span>
          </button>
        </div>

      </aside>
    </>
  );
};
