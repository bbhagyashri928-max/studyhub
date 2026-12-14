import React, { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useNavigation, useBackInterceptor } from '@/context/NavigationContext';
import { db } from '@/services/db';

// Components
import { Header } from '@/components/common/Header';
import { Sidebar } from '@/components/navigation/Sidebar';
import { BottomNav } from '@/components/navigation/BottomNav';
import { TopicReader } from '@/components/learning/TopicReader';
import { NotFoundView } from '@/components/common/NotFoundView';
import { ExitConfirmDialog } from '@/components/common/ExitConfirmDialog';

// Pages
import { Login } from '@/pages/auth/Login';
import { Dashboard } from '@/pages/user/Dashboard';
import { CourseView } from '@/pages/user/CourseView';
import { PracticalLab } from '@/pages/user/PracticalLab';
import { Bookmarks } from '@/pages/user/Bookmarks';
import { Progress } from '@/pages/user/Progress';
import { Profile } from '@/pages/user/Profile';
import { Settings } from '@/pages/user/Settings';
import { Leaderboard } from '@/pages/user/Leaderboard';
import { StudentTests } from '@/pages/user/StudentTests';
import { CGameView } from '@/pages/user/CGameView';
import { CppGameView } from '@/pages/user/CppGameView';
import { FccStepWorkspace } from '@/components/fcc-learn/FccStepWorkspace';

// Admin Pages
import { AdminOverview } from '@/pages/admin/AdminOverview';
import { StudentsManagement } from '@/pages/admin/StudentsManagement';
import { CourseManagement } from '@/pages/admin/CourseManagement';
import { PracticalManagement } from '@/pages/admin/PracticalManagement';
import { QuizManagement } from '@/pages/admin/QuizManagement';
import { TestManagement } from '@/pages/admin/TestManagement';
import { AnnouncementsManagement } from '@/pages/admin/AnnouncementsManagement';
import { AnalyticsReports } from '@/pages/admin/AnalyticsReports';
import { StageManagement } from '@/pages/admin/StageManagement';
import { MediaManagement } from '@/pages/admin/MediaManagement';

export const AppContent: React.FC = () => {
  const { isAuthenticated, isAdmin, isLoading } = useAuth();
  const { location, currentRoute, navigate, replaceLocation, goBack } = useNavigation();

  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  // Close mobile drawer on hardware back press before navigating routes
  useBackInterceptor(isMobileNavOpen, () => setIsMobileNavOpen(false));

  // Route guard: students never access admin-* routes; admins start at admin-overview
  useEffect(() => {
    if (!isAuthenticated) return;
    if (!isAdmin && location.page.startsWith('admin-')) {
      replaceLocation({ page: 'dashboard' });
    } else if (isAdmin && location.page === 'dashboard') {
      replaceLocation({ page: 'admin-overview' });
    }
  }, [isAuthenticated, isAdmin, location.page, replaceLocation]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-ivory-200 dark:bg-navy-950 flex flex-col items-center justify-center p-6">
        <div className="w-12 h-12 rounded-2xl bg-emerald-700/10 border border-emerald-600/30 flex items-center justify-center mb-3 animate-pulse">
          <div className="w-5 h-5 rounded-full border-2 border-emerald-700 border-t-transparent animate-spin" />
        </div>
        <p className="text-xs font-bold uppercase tracking-widest text-emerald-800 dark:text-teal-400">
          Verifying Session...
        </p>
      </div>
    );
  }

  // If user is not logged in, render Login page only (no public registration)
  if (!isAuthenticated) {
    return (
      <Login
        onLoginSuccess={(user) => {
          if (user.role === 'ADMIN') {
            replaceLocation({ page: 'admin-overview' });
          } else {
            replaceLocation({ page: 'dashboard' });
          }
        }}
      />
    );
  }

  // Handle generic string or deep-link navigation
  const handleNavigate = (route: string) => {
    setIsMobileNavOpen(false);
    navigate(route);
  };

  const handleOpenUnit = (unitId: string, topicId?: string) => {
    const unit = db.getUnit(unitId);
    navigate({
      page: 'unit-reader',
      courseId: unit?.courseId,
      unitId,
      topicId,
    });
  };

  // Render current active screen
  const renderCurrentView = () => {
    if (currentRoute === 'not-found') {
      return <NotFoundView invalidPath={location.invalidPath} />;
    }

    // Full-screen distraction-free step learning mode (freeCodeCamp style)
    if (currentRoute === 'step-learn') {
      return (
        <FccStepWorkspace
          initialProjectId={location.stepProjectId}
          initialStepNumber={location.stepNumber}
          onNavigateBack={() => goBack()}
        />
      );
    }

    // 1. Interactive Topic Reader for specific Unit
    if (currentRoute === 'unit-reader') {
      const unit = location.unitId ? db.getUnit(location.unitId) : undefined;
      if (!unit) {
        return <NotFoundView invalidPath={location.unitId || 'unit-reader'} />;
      }
      return (
        <TopicReader
          key={unit.id}
          unit={unit}
          initialTopicId={location.topicId}
          onNavigateBack={() =>
            goBack({
              page: unit.courseId === 'cpp' ? 'course-cpp' : 'course-c',
              courseId: unit.courseId,
              courseTab: 'unit-detail',
              unitId: unit.id,
            })
          }
        />
      );
    }

    // 2. Admin Views (Protected)
    if (isAdmin) {
      switch (currentRoute) {
        case 'admin-overview':
          return <AdminOverview onNavigate={handleNavigate} />;
        case 'admin-students':
          return <StudentsManagement />;
        case 'admin-courses':
          return <CourseManagement />;
        case 'admin-stages':
          return <StageManagement />;
        case 'admin-practicals':
          return <PracticalManagement />;
        case 'admin-quizzes':
          return <QuizManagement />;
        case 'admin-tests':
          return <TestManagement />;
        case 'admin-media':
          return <MediaManagement />;
        case 'admin-announcements':
          return <AnnouncementsManagement />;
        case 'admin-analytics':
          return <AnalyticsReports />;
      }
    }

    // 3. Student & Shared Views
    switch (currentRoute) {
      case 'dashboard':
        return <Dashboard onNavigate={handleNavigate} />;
      case 'c-game':
        return (
          <CGameView
            onNavigateToCourse={() => handleNavigate('course-c')}
            onNavigateToUnit={(unitId) => handleOpenUnit(unitId)}
          />
        );
      case 'cpp-game':
        return (
          <CppGameView
            onNavigateToCourse={() => handleNavigate('course-cpp')}
            onNavigateToUnit={(unitId) => handleOpenUnit(unitId)}
          />
        );
      case 'course-c':
        return (
          <CourseView
            key="c"
            courseId="c"
            initialUnitId={location.unitId}
            onNavigate={handleNavigate}
            onOpenUnit={handleOpenUnit}
          />
        );
      case 'course-cpp':
        return (
          <CourseView
            key="cpp"
            courseId="cpp"
            initialUnitId={location.unitId}
            onNavigate={handleNavigate}
            onOpenUnit={handleOpenUnit}
          />
        );
      case 'practical-lab':
        return (
          <PracticalLab
            initialCourseId={location.courseId || 'c'}
            onNavigate={handleNavigate}
          />
        );
      case 'progress':
        return <Progress />;
      case 'bookmarks':
        return <Bookmarks onNavigate={handleNavigate} selectedCourse={null} />;
      case 'notes-c':
        return <Bookmarks onNavigate={handleNavigate} selectedCourse="c" />;
      case 'notes-cpp':
        return <Bookmarks onNavigate={handleNavigate} selectedCourse="cpp" />;
      case 'profile':
        return <Profile />;
      case 'settings':
        return <Settings />;
      case 'leaderboard':
        return <Leaderboard onNavigate={handleNavigate} />;
      case 'student-tests':
        return <StudentTests />;
      default:
        return <NotFoundView invalidPath={currentRoute} />;
    }
  };

  return (
    <div className="min-h-screen min-h-[100dvh] w-full max-w-full overflow-x-hidden bg-ivory-200 dark:bg-navy-950 flex transition-colors">
      
      {/* Permanent / Drawer Sidebar */}
      <Sidebar
        currentRoute={currentRoute}
        onNavigate={handleNavigate}
        isOpenMobile={isMobileNavOpen}
        onCloseMobile={() => setIsMobileNavOpen(false)}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 w-full max-w-full overflow-x-hidden lg:pl-64">
        {/* Header Bar */}
        <Header
          onToggleMobileNav={() => setIsMobileNavOpen(!isMobileNavOpen)}
          onNavigate={handleNavigate}
        />

        {/* Scrollable Page Body with generous bottom margin to clear the bottom dock */}
        <main className="flex-1 w-full max-w-full overflow-x-hidden pb-[calc(7rem+env(safe-area-inset-bottom,0px))] sm:pb-32">
          {renderCurrentView()}
        </main>

        {/* Attractive Single-Row 5-Option Horizontal Bottom Navigation Dock */}
        <BottomNav
          currentRoute={currentRoute}
          onNavigate={handleNavigate}
        />
      </div>

    </div>
  );
};

export default function App() {
  const { showExitConfirm, confirmExitApp, cancelExitApp } = useNavigation();
  return (
    <>
      <AppContent />
      <ExitConfirmDialog
        isOpen={showExitConfirm}
        onConfirm={confirmExitApp}
        onCancel={cancelExitApp}
      />
    </>
  );
}
