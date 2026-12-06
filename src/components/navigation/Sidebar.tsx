import React, { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useNavigation } from '@/context/NavigationContext';
import { 
  Home, BarChart3, Bookmark, 
  User, Settings, LogOut, ChevronDown, 
  Terminal, Gamepad2, Trophy, Users, ShieldCheck, Layers, Award, Megaphone, BookOpen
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
  const [isCDropdownOpen, setIsCDropdownOpen] = useState(true);
  const [isCppDropdownOpen, setIsCppDropdownOpen] = useState(false);

  // Auto-open the matching course section when user enters C++ or C views
  useEffect(() => {
    if (location.courseId === 'cpp' || currentRoute === 'course-cpp' || currentRoute === 'cpp-game') {
      setIsCppDropdownOpen(true);
    } else if (location.courseId === 'c' || currentRoute === 'course-c' || currentRoute === 'c-game') {
      setIsCDropdownOpen(true);
    }
  }, [location.courseId, currentRoute]);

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
        className={`fixed top-0 left-0 bottom-0 z-40 w-64 max-w-[80vw] bg-[#0B1528] text-white flex flex-col border-r border-[#192A47] transition-transform duration-300 ease-in-out overflow-hidden lg:translate-x-0 ${
          isOpenMobile ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand / Logo Header (CodeViva) */}
        <div className="px-5 py-4 border-b border-[#1A2B49] flex items-center justify-between">
          <div
            onClick={() => handleItemClick(isAdmin ? 'admin-overview' : 'dashboard')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl overflow-hidden shadow-md flex-shrink-0 bg-navy-950 border border-slate-700/60 p-0.5">
              <img src="/logo-icon.jpg" alt="CodeViva Logo" className="w-full h-full object-contain rounded-lg" />
            </div>
            <div>
              <span className="font-extrabold text-lg tracking-wider text-white block leading-tight">
                Code<span className="text-cyan-400">Viva</span>
              </span>
              <span className="text-[10px] text-slate-400 tracking-wider font-semibold block">
                Learn • Practice • Grow
              </span>
            </div>
          </div>
        </div>

        {/* Authenticated Role Badge Strip */}
        <div className="px-6 py-2 bg-[#08101E] border-b border-[#15233C] flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className={`w-2 h-2 rounded-full ${isAdmin ? 'bg-amber-400' : 'bg-emerald-400'} animate-pulse`} />
            <span className="text-[10px] font-bold tracking-wider text-slate-300">
              {isAdmin ? 'ADMIN CONSOLE' : 'STUDENT PORTAL'}
            </span>
          </div>
          <span className="text-[10px] text-slate-400 font-mono truncate max-w-[100px]">
            {isAdmin ? 'VERIFIED' : currentUser?.rollNumber || currentUser?.studentId || ''}
          </span>
        </div>

        {/* Main Navigation List */}
        {isAdmin ? (
          <div className="flex-1 py-4 px-3 space-y-1.5 overflow-y-auto">
            {[
              { id: 'admin-overview', label: 'Admin Dashboard', icon: ShieldCheck },
              { id: 'admin-students', label: 'Student Accounts', icon: Users },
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
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30'
                      : 'text-slate-300 hover:bg-[#13223B] hover:text-white'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-400' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        ) : (
        <div className="flex-1 py-4 px-3 space-y-1.5 overflow-y-auto">
          
          {/* 1. Dashboard (Matches Golden highlight in Reference Mockup) */}
          <button
            onClick={() => handleItemClick('dashboard')}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
              isDashboardActive
                ? 'bg-[#FCEFD8] text-[#784606] font-bold shadow-sm'
                : 'text-slate-300 hover:bg-[#13223B] hover:text-white'
            }`}
          >
            <Home className={`w-4 h-4 ${isDashboardActive ? 'text-[#784606]' : 'text-slate-400'}`} />
            <span>Dashboard</span>
          </button>

          {/* Step-by-Step Code Projects (freeCodeCamp style) */}
          <button
            onClick={() => handleItemClick('step-learn')}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
              currentRoute === 'step-learn'
                ? 'bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30'
                : 'text-slate-300 hover:bg-[#13223B] hover:text-white'
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center font-black text-[10px]">
                ⚡
              </span>
              <span>Step-by-Step Coding</span>
            </div>
            <span className="text-[9px] font-bold uppercase bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 rounded border border-emerald-500/30">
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
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                isCDashboardActive
                  ? 'text-white bg-[#152745]'
                  : 'text-slate-300 hover:bg-[#13223B] hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="w-5 h-5 rounded-full bg-blue-600/30 text-blue-400 border border-blue-500/40 flex items-center justify-center font-bold text-[10px]">
                  C
                </span>
                <span>C Programming</span>
              </div>
              <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${isCDropdownOpen ? 'rotate-0' : '-rotate-90'}`} />
            </button>

            {/* Sub-menu with vertical guide line (Reference Layout) */}
            {isCDropdownOpen && (
              <div className="ml-5 pl-3 border-l-2 border-[#1E3356] space-y-1 py-0.5">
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
                      className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition-colors block ${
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
                  className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition-colors flex items-center gap-1.5 font-medium ${
                    currentRoute === 'practical-lab' && location.courseId === 'c'
                      ? 'bg-teal-500/20 text-teal-300 font-bold'
                      : 'text-teal-400 hover:text-teal-300 hover:bg-[#12233D]'
                  }`}
                >
                  <Terminal className="w-3 h-3" />
                  <span>Practical Lab</span>
                </button>
                <button
                  onClick={() => handleItemClick('c-game')}
                  className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition-colors flex items-center gap-1.5 font-bold ${
                    currentRoute === 'c-game'
                      ? 'bg-amber-500/20 text-amber-300'
                      : 'text-amber-400 hover:text-amber-300 hover:bg-[#12233D]'
                  }`}
                >
                  <Gamepad2 className="w-3 h-3 text-amber-400" />
                  <span>C Game Quest</span>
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
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                isCppDashboardActive
                  ? 'bg-[#192E52] text-white'
                  : 'text-slate-300 hover:bg-[#13223B] hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="w-5 h-5 rounded-full bg-purple-600/30 text-purple-400 border border-purple-500/40 flex items-center justify-center font-bold text-[9px]">
                  C++
                </span>
                <span>C++ Programming</span>
              </div>
              <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${isCppDropdownOpen ? 'rotate-0' : '-rotate-90'}`} />
            </button>

            {/* Sub-menu with vertical guide line */}
            {isCppDropdownOpen && (
              <div className="ml-5 pl-3 border-l-2 border-[#1E3356] space-y-1 py-0.5">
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
                      className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition-colors block ${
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
                  className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition-colors flex items-center gap-1.5 font-medium ${
                    currentRoute === 'practical-lab' && location.courseId === 'cpp'
                      ? 'bg-purple-500/20 text-purple-300 font-bold'
                      : 'text-purple-400 hover:text-purple-300 hover:bg-[#12233D]'
                  }`}
                >
                  <Terminal className="w-3 h-3" />
                  <span>Practical Lab</span>
                </button>
                <button
                  onClick={() => handleItemClick('cpp-game')}
                  className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition-colors flex items-center gap-1.5 font-bold ${
                    currentRoute === 'cpp-game'
                      ? 'bg-purple-500/20 text-purple-300'
                      : 'text-purple-400 hover:text-purple-300 hover:bg-[#12233D]'
                  }`}
                >
                  <Gamepad2 className="w-3 h-3 text-purple-400" />
                  <span>C++ Game Quest</span>
                </button>
              </div>
            )}
          </div>

          {/* 5. My Progress */}
          <button
            onClick={() => handleItemClick('progress')}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
              currentRoute === 'progress'
                ? 'bg-[#192E52] text-white font-bold'
                : 'text-slate-300 hover:bg-[#13223B] hover:text-white'
            }`}
          >
            <BarChart3 className="w-4 h-4 text-slate-400" />
            <span>My Progress</span>
          </button>

          {/* 6. Leaderboard */}
          <button
            onClick={() => handleItemClick('leaderboard')}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
              currentRoute === 'leaderboard'
                ? 'bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30'
                : 'text-slate-300 hover:bg-[#13223B] hover:text-white'
            }`}
          >
            <div className="flex items-center gap-3">
              <Trophy className={`w-4 h-4 ${currentRoute === 'leaderboard' ? 'text-amber-400' : 'text-slate-400'}`} />
              <span>Leaderboard</span>
            </div>
            <span className="text-[9px] font-bold uppercase bg-amber-500/20 text-amber-300 px-1.5 py-0.5 rounded border border-amber-500/30">
              XP
            </span>
          </button>

          {/* 6. Notes */}
          <button
            onClick={() => handleItemClick('bookmarks')}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
              currentRoute === 'bookmarks' || currentRoute === 'notes-c' || currentRoute === 'notes-cpp'
                ? 'bg-[#192E52] text-white font-bold'
                : 'text-slate-300 hover:bg-[#13223B] hover:text-white'
            }`}
          >
            <Bookmark className="w-4 h-4 text-slate-400" />
            <span>Notes</span>
          </button>

          {/* 7. Profile */}
          <button
            onClick={() => handleItemClick('profile')}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
              currentRoute === 'profile'
                ? 'bg-[#192E52] text-white font-bold'
                : 'text-slate-300 hover:bg-[#13223B] hover:text-white'
            }`}
          >
            <User className="w-4 h-4 text-slate-400" />
            <span>Profile</span>
          </button>

          {/* 8. Settings */}
          <button
            onClick={() => handleItemClick('settings')}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
              currentRoute === 'settings'
                ? 'bg-[#192E52] text-white font-bold'
                : 'text-slate-300 hover:bg-[#13223B] hover:text-white'
            }`}
          >
            <Settings className="w-4 h-4 text-slate-400" />
            <span>Settings</span>
          </button>
        </div>
        )}

        {/* Bottom Rocket Card (Exact Match to Reference Screenshot) */}
        <div className="p-3 mx-3 mb-2 rounded-2xl bg-gradient-to-br from-[#121E36] to-[#0A1325] border border-[#21355A]/60 relative overflow-hidden shadow-soft">
          <div className="absolute right-0 bottom-0 translate-x-2 translate-y-2 opacity-80 pointer-events-none">
            <span className="text-4xl">🚀</span>
          </div>
          <p className="text-[11px] font-bold text-white tracking-wide">
            Code Today...
          </p>
          <p className="text-[10px] text-amber-300/90 font-medium">
            Build Tomorrow...
          </p>
        </div>

        {/* Logout Button (Pill Button matching Reference) */}
        <div className="p-3 border-t border-[#162744]">
          <button
            onClick={logout}
            className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-full border border-slate-700/80 hover:border-rose-500/80 hover:bg-rose-500/10 text-slate-300 hover:text-rose-400 text-xs font-semibold transition-all shadow-2xs"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Logout</span>
          </button>
        </div>

      </aside>
    </>
  );
};
