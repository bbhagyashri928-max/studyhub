import React, { createContext, useContext, useState, useEffect, useCallback, useRef, useId } from 'react';
import { App as CapacitorApp } from '@capacitor/app';
import { Capacitor, PluginListenerHandle } from '@capacitor/core';
import { CourseId } from '@/types';
import { db } from '@/services/db';
import { useAuth } from './AuthContext';

export type AppPageId =
  | 'dashboard'
  | 'course-c'
  | 'course-cpp'
  | 'unit-reader'
  | 'practical-lab'
  | 'step-learn'
  | 'c-game'
  | 'cpp-game'
  | 'progress'
  | 'bookmarks'
  | 'notes-c'
  | 'notes-cpp'
  | 'leaderboard'
  | 'profile'
  | 'settings'
  | 'student-tests'
  | 'admin-overview'
  | 'admin-students'
  | 'admin-courses'
  | 'admin-stages'
  | 'admin-practicals'
  | 'admin-quizzes'
  | 'admin-tests'
  | 'admin-media'
  | 'admin-announcements'
  | 'admin-analytics'
  | 'not-found';

export type CourseTabType = 'units' | 'unit-detail' | 'overview' | 'achievements';
export type StageTabType = 'concept' | 'exam' | 'game' | 'lab' | 'mock';

export interface AppLocation {
  page: AppPageId;
  courseId?: CourseId;
  courseTab?: CourseTabType;
  unitId?: string;
  topicId?: string;
  stageId?: string;
  stageTopicId?: string;
  stageTab?: StageTabType;
  quizOpen?: boolean;
  programId?: string;
  gameStepId?: number;
  gameWorld?: number;
  stepProjectId?: string;
  stepNumber?: number;
  invalidPath?: string;
}

interface HistoryRecord {
  location: AppLocation;
  scrollY: number;
}

interface NavigateOptions {
  replace?: boolean;
  preserveScroll?: boolean;
}

interface BackInterceptorEntry {
  id: string;
  handler: () => void;
}

export type AuthViewType = 'login' | 'signup';

interface NavigationContextType {
  location: AppLocation;
  currentRoute: string;
  lastCourseId: CourseId;
  canGoBack: boolean;
  canGoForward: boolean;
  historyLength: number;
  historyIndex: number;
  authView: AuthViewType;
  setAuthView: (view: AuthViewType) => void;
  showExitConfirm: boolean;
  openExitConfirm: () => void;
  confirmExitApp: () => void;
  cancelExitApp: () => void;
  resetNavigation: (targetPage?: AppPageId) => void;
  registerBackInterceptor: (id: string, handler: () => void) => () => void;
  navigate: (target: string | AppLocation, options?: NavigateOptions) => void;
  replaceLocation: (target: string | AppLocation, options?: { preserveScroll?: boolean }) => void;
  goBack: (fallbackParent?: AppLocation) => void;
  goForward: () => void;
  getPageState: <T>(key: string, defaultValue: T) => T;
  setPageState: <T>(key: string, value: T) => void;
}

const SESSION_STORAGE_KEY = 'codeviva_nav_session_v1';
const VIEW_STATE_STORAGE_KEY = 'codeviva_view_state_v1';

const VALID_PAGES = new Set<AppPageId>([
  'dashboard',
  'course-c',
  'course-cpp',
  'unit-reader',
  'practical-lab',
  'step-learn',
  'c-game',
  'cpp-game',
  'progress',
  'bookmarks',
  'notes-c',
  'notes-cpp',
  'leaderboard',
  'profile',
  'settings',
  'student-tests',
  'admin-overview',
  'admin-students',
  'admin-courses',
  'admin-stages',
  'admin-practicals',
  'admin-quizzes',
  'admin-tests',
  'admin-media',
  'admin-announcements',
  'admin-analytics',
  'not-found',
]);

const normalizeLocation = (loc: AppLocation): AppLocation => {
  const clean: AppLocation = { page: loc.page };

  if (loc.courseId === 'c' || loc.courseId === 'cpp') {
    clean.courseId = loc.courseId;
  } else if (loc.page === 'course-c' || loc.page === 'c-game') {
    clean.courseId = 'c';
  } else if (loc.page === 'course-cpp' || loc.page === 'cpp-game') {
    clean.courseId = 'cpp';
  }

  if (clean.page === 'course-c' || clean.page === 'course-cpp') {
    clean.courseTab = loc.courseTab || (loc.unitId ? 'unit-detail' : 'units');
    if (clean.courseTab === 'unit-detail') {
      clean.unitId = loc.unitId || (clean.courseId === 'cpp' ? 'cpp-unit-1' : 'c-unit-1');
    } else if (loc.unitId) {
      clean.unitId = loc.unitId;
    }
  } else if (clean.page === 'unit-reader') {
    clean.unitId = loc.unitId;
    if (!clean.courseId && clean.unitId) {
      const unit = db.getUnit(clean.unitId);
      if (unit) clean.courseId = unit.courseId;
    }
    if (loc.topicId) clean.topicId = loc.topicId;
    if (loc.quizOpen) clean.quizOpen = true;
  } else if (clean.page === 'practical-lab') {
    clean.courseId = clean.courseId || 'c';
    if (loc.programId) clean.programId = loc.programId;
  } else if (clean.page === 'c-game' || clean.page === 'cpp-game') {
    if (typeof loc.gameWorld === 'number') clean.gameWorld = loc.gameWorld;
    if (typeof loc.gameStepId === 'number') clean.gameStepId = loc.gameStepId;
  } else if (clean.page === 'step-learn') {
    if (loc.stepProjectId) clean.stepProjectId = loc.stepProjectId;
    if (typeof loc.stepNumber === 'number') clean.stepNumber = loc.stepNumber;
  }

  if (loc.stageId) {
    clean.stageId = loc.stageId;
    if (loc.stageTopicId) clean.stageTopicId = loc.stageTopicId;
    clean.stageTab = loc.stageTab || 'concept';
  }

  if (clean.page === 'not-found' && loc.invalidPath) {
    clean.invalidPath = loc.invalidPath;
  }

  return clean;
};

export const areLocationsEqual = (a?: AppLocation, b?: AppLocation): boolean => {
  if (!a || !b) return false;
  return (
    a.page === b.page &&
    a.courseId === b.courseId &&
    a.courseTab === b.courseTab &&
    a.unitId === b.unitId &&
    a.topicId === b.topicId &&
    a.stageId === b.stageId &&
    a.stageTopicId === b.stageTopicId &&
    a.stageTab === b.stageTab &&
    Boolean(a.quizOpen) === Boolean(b.quizOpen) &&
    a.programId === b.programId &&
    a.gameStepId === b.gameStepId &&
    a.gameWorld === b.gameWorld &&
    a.stepProjectId === b.stepProjectId &&
    a.stepNumber === b.stepNumber
  );
};

export const parseRouteString = (rawRoute: string, currentCourseId: CourseId = 'c'): AppLocation => {
  const trimmed = rawRoute.trim();
  if (!trimmed || trimmed === '/' || trimmed === 'home') {
    return { page: 'dashboard' };
  }

  // Handle full or relative URLs with pathname and/or search
  let pathname = trimmed;
  let search = '';
  const qIdx = trimmed.indexOf('?');
  if (qIdx >= 0) {
    pathname = trimmed.slice(0, qIdx);
    search = trimmed.slice(qIdx + 1);
  }
  const params = new URLSearchParams(search);
  const cleanPath = pathname.replace(/^\/+|\/+$/g, '');

  // Handle path style: courses/c/unit/c-unit-1?topic=... or courses/cpp/practical?program=...
  if (cleanPath.startsWith('courses/')) {
    const segments = cleanPath.split('/');
    const cId = segments[1] as CourseId;
    if (cId !== 'c' && cId !== 'cpp') {
      return { page: 'not-found', invalidPath: trimmed };
    }
    if (segments[2] === 'unit' && segments[3]) {
      const unitId = segments[3];
      const unitExists = db.getUnit(unitId);
      if (!unitExists) {
        return { page: 'not-found', invalidPath: trimmed };
      }
      const topicParam = params.get('topic') || undefined;
      if (topicParam) {
        return normalizeLocation({
          page: 'unit-reader',
          courseId: cId,
          unitId,
          topicId: topicParam,
          quizOpen: params.get('quiz') === '1',
          stageId: params.get('stage') || undefined,
          stageTopicId: params.get('stageTopic') || undefined,
          stageTab: (params.get('stageTab') as StageTabType) || undefined,
        });
      }
      return normalizeLocation({
        page: cId === 'cpp' ? 'course-cpp' : 'course-c',
        courseId: cId,
        courseTab: 'unit-detail',
        unitId,
      });
    }
    if (segments[2] === 'practical') {
      return normalizeLocation({
        page: 'practical-lab',
        courseId: cId,
        programId: params.get('program') || undefined,
      });
    }
    if (segments.length === 2) {
      return normalizeLocation({
        page: cId === 'cpp' ? 'course-cpp' : 'course-c',
        courseId: cId,
        courseTab: 'units',
      });
    }
    return { page: 'not-found', invalidPath: trimmed };
  }

  // Handle legacy aliases
  if (cleanPath === 'courses') {
    return normalizeLocation({
      page: currentCourseId === 'cpp' ? 'course-cpp' : 'course-c',
      courseId: currentCourseId,
      courseTab: 'units',
    });
  }
  if (cleanPath === 'fcc-steps') {
    return normalizeLocation({
      page: 'step-learn',
      stepProjectId: params.get('project') || undefined,
      stepNumber: params.get('step') ? Number(params.get('step')) : undefined,
    });
  }
  if (cleanPath === 'game-c') {
    return normalizeLocation({
      page: 'c-game',
      courseId: 'c',
      gameWorld: params.get('world') ? Number(params.get('world')) : undefined,
      gameStepId: params.get('step') ? Number(params.get('step')) : undefined,
    });
  }
  if (cleanPath === 'game-cpp') {
    return normalizeLocation({
      page: 'cpp-game',
      courseId: 'cpp',
      gameWorld: params.get('world') ? Number(params.get('world')) : undefined,
      gameStepId: params.get('step') ? Number(params.get('step')) : undefined,
    });
  }

  // Redirect logic-kingdom gracefully if referenced anywhere stale
  if (cleanPath === 'logic-kingdom' || cleanPath === 'the-logic-kingdom' || cleanPath === 'flowchart-game') {
    return normalizeLocation({
      page: 'course-c',
      courseId: 'c',
      courseTab: 'unit-detail',
      unitId: 'c-unit-1',
    });
  }

  if (cleanPath === 'course-c' || cleanPath === 'course-cpp') {
    const cId: CourseId = cleanPath === 'course-cpp' ? 'cpp' : 'c';
    const unitParam = params.get('unit') || undefined;
    if (unitParam && !db.getUnit(unitParam)) {
      return { page: 'not-found', invalidPath: trimmed };
    }
    const tabParam = (params.get('tab') as CourseTabType) || (unitParam ? 'unit-detail' : 'units');
    return normalizeLocation({
      page: cleanPath,
      courseId: cId,
      courseTab: tabParam,
      unitId: unitParam,
      stageId: params.get('stage') || undefined,
      stageTopicId: params.get('stageTopic') || undefined,
      stageTab: (params.get('stageTab') as StageTabType) || undefined,
    });
  }

  if (cleanPath === 'practical-lab') {
    const cParam = params.get('course');
    const cId: CourseId = cParam === 'cpp' ? 'cpp' : cParam === 'c' ? 'c' : currentCourseId;
    return normalizeLocation({
      page: 'practical-lab',
      courseId: cId,
      programId: params.get('program') || undefined,
    });
  }

  if (cleanPath === 'unit-reader') {
    const unitId = params.get('unit') || undefined;
    if (!unitId || !db.getUnit(unitId)) {
      return { page: 'not-found', invalidPath: trimmed };
    }
    return normalizeLocation({
      page: 'unit-reader',
      courseId: (params.get('course') as CourseId) || undefined,
      unitId,
      topicId: params.get('topic') || undefined,
      quizOpen: params.get('quiz') === '1',
      stageId: params.get('stage') || undefined,
      stageTopicId: params.get('stageTopic') || undefined,
      stageTab: (params.get('stageTab') as StageTabType) || undefined,
    });
  }

  if (VALID_PAGES.has(cleanPath as AppPageId)) {
    return normalizeLocation({
      page: cleanPath as AppPageId,
      courseId: (params.get('course') as CourseId) || undefined,
      unitId: params.get('unit') || undefined,
      topicId: params.get('topic') || undefined,
      programId: params.get('program') || undefined,
      gameWorld: params.get('world') ? Number(params.get('world')) : undefined,
      gameStepId: params.get('step') ? Number(params.get('step')) : undefined,
      stepProjectId: params.get('project') || undefined,
      stepNumber: params.get('stepNum') ? Number(params.get('stepNum')) : undefined,
    });
  }

  return { page: 'not-found', invalidPath: trimmed };
};

export const parseBrowserUrlToLocation = (): AppLocation => {
  try {
    const pathname = window.location.pathname;
    const params = new URLSearchParams(window.location.search);

    const pageParam = params.get('page');
    const courseParam = params.get('course');
    const unitParam = params.get('unit');
    const topicParam = params.get('topic');
    const tabParam = params.get('tab') as CourseTabType | null;
    const stageParam = params.get('stage') || undefined;
    const stageTopicParam = params.get('stageTopic') || undefined;
    const stageTabParam = (params.get('stageTab') as StageTabType) || undefined;
    const quizParam = params.get('quiz') === '1';
    const programParam = params.get('program') || undefined;

    // 1. Explicit ?page= parameter (canonical format)
    if (pageParam) {
      if (!VALID_PAGES.has(pageParam as AppPageId)) {
        return { page: 'not-found', invalidPath: `${pathname}${window.location.search}` };
      }
      if (unitParam && !db.getUnit(unitParam)) {
        return { page: 'not-found', invalidPath: `${pathname}${window.location.search}` };
      }
      if (pageParam === 'unit-reader' && !unitParam) {
        return { page: 'not-found', invalidPath: `${pathname}${window.location.search}` };
      }
      return normalizeLocation({
        page: pageParam as AppPageId,
        courseId: courseParam === 'cpp' ? 'cpp' : courseParam === 'c' ? 'c' : undefined,
        courseTab: tabParam || undefined,
        unitId: unitParam || undefined,
        topicId: topicParam || undefined,
        stageId: stageParam,
        stageTopicId: stageTopicParam,
        stageTab: stageTabParam,
        quizOpen: quizParam,
        programId: programParam,
        gameWorld: params.get('world') ? Number(params.get('world')) : undefined,
        gameStepId: params.get('step') ? Number(params.get('step')) : undefined,
        stepProjectId: params.get('project') || undefined,
        stepNumber: params.get('stepNum') ? Number(params.get('stepNum')) : undefined,
      });
    }

    // 2. Clean pathnames like /courses/c/unit/c-unit-1 or /progress
    const cleanPath = pathname.replace(/^\/+|\/+$/g, '');
    if (cleanPath && cleanPath !== 'index.html') {
      return parseRouteString(`${pathname}${window.location.search}`);
    }

    // 3. Legacy ?course=c&unit=c-unit-1 query parameters (e.g. from Open in New Tab)
    if (unitParam) {
      if (!db.getUnit(unitParam)) {
        return { page: 'not-found', invalidPath: window.location.search };
      }
      const unitObj = db.getUnit(unitParam)!;
      const cId = courseParam === 'cpp' || courseParam === 'c' ? courseParam : unitObj.courseId;
      if (topicParam) {
        return normalizeLocation({
          page: 'unit-reader',
          courseId: cId,
          unitId: unitParam,
          topicId: topicParam,
          quizOpen: quizParam,
          stageId: stageParam,
          stageTopicId: stageTopicParam,
          stageTab: stageTabParam,
        });
      }
      return normalizeLocation({
        page: cId === 'cpp' ? 'course-cpp' : 'course-c',
        courseId: cId,
        courseTab: 'unit-detail',
        unitId: unitParam,
        stageId: stageParam,
        stageTopicId: stageTopicParam,
        stageTab: stageTabParam,
      });
    }

    if (courseParam === 'c' || courseParam === 'cpp') {
      return normalizeLocation({
        page: courseParam === 'cpp' ? 'course-cpp' : 'course-c',
        courseId: courseParam,
        courseTab: tabParam || 'units',
      });
    }

    return { page: 'dashboard' };
  } catch {
    return { page: 'dashboard' };
  }
};

export const locationToUrl = (loc: AppLocation): string => {
  const params = new URLSearchParams();
  if (loc.page !== 'dashboard') {
    params.set('page', loc.page);
  }
  if (loc.courseId && (loc.page === 'unit-reader' || loc.page === 'practical-lab')) {
    params.set('course', loc.courseId);
  }
  if ((loc.page === 'course-c' || loc.page === 'course-cpp') && loc.courseTab && loc.courseTab !== 'units') {
    params.set('tab', loc.courseTab);
  }
  if (loc.unitId) {
    params.set('unit', loc.unitId);
  }
  if (loc.topicId) {
    params.set('topic', loc.topicId);
  }
  if (loc.stageId) {
    params.set('stage', loc.stageId);
    if (loc.stageTopicId) params.set('stageTopic', loc.stageTopicId);
    if (loc.stageTab && loc.stageTab !== 'concept') params.set('stageTab', loc.stageTab);
  }
  if (loc.quizOpen) {
    params.set('quiz', '1');
  }
  if (loc.programId) {
    params.set('program', loc.programId);
  }
  if (typeof loc.gameWorld === 'number') {
    params.set('world', String(loc.gameWorld));
  }
  if (typeof loc.gameStepId === 'number') {
    params.set('step', String(loc.gameStepId));
  }
  if (loc.stepProjectId) {
    params.set('project', loc.stepProjectId);
  }
  if (typeof loc.stepNumber === 'number') {
    params.set('stepNum', String(loc.stepNumber));
  }

  const query = params.toString();
  return query ? `/?${query}` : '/';
};

export const getParentLocation = (loc: AppLocation, isAdmin: boolean = false): AppLocation => {
  // 1. Stage Modal open -> close Stage Modal back to same view
  if (loc.stageId) {
    return normalizeLocation({
      ...loc,
      stageId: undefined,
      stageTopicId: undefined,
      stageTab: undefined,
    });
  }

  // 2. Quiz Modal open -> close Quiz Modal back to Topic Reader
  if (loc.quizOpen) {
    return normalizeLocation({
      ...loc,
      quizOpen: false,
    });
  }

  // 3. Topic Reader -> return to the Unit's topic list
  if (loc.page === 'unit-reader') {
    const unit = loc.unitId ? db.getUnit(loc.unitId) : undefined;
    const cId: CourseId = loc.courseId || unit?.courseId || 'c';
    return normalizeLocation({
      page: cId === 'cpp' ? 'course-cpp' : 'course-c',
      courseId: cId,
      courseTab: loc.unitId ? 'unit-detail' : 'units',
      unitId: loc.unitId,
    });
  }

  // 4. Course sub-tabs -> Course Units Overview -> Dashboard
  if (loc.page === 'course-c' || loc.page === 'course-cpp') {
    if (loc.courseTab && loc.courseTab !== 'units') {
      return normalizeLocation({
        page: loc.page,
        courseId: loc.courseId,
        courseTab: 'units',
      });
    }
    return { page: 'dashboard' };
  }

  // 5. Practical Lab -> if inside specific program, return to practical section; else back to course/dashboard
  if (loc.page === 'practical-lab') {
    if (loc.programId) {
      return normalizeLocation({
        page: 'practical-lab',
        courseId: loc.courseId || 'c',
      });
    }
    return { page: 'dashboard' };
  }

  // 6. C / C++ Game -> Level map -> respective Course
  if (loc.page === 'c-game') {
    if (typeof loc.gameStepId === 'number') {
      return normalizeLocation({ page: 'c-game', courseId: 'c', gameWorld: loc.gameWorld });
    }
    return normalizeLocation({ page: 'course-c', courseId: 'c', courseTab: 'units' });
  }
  if (loc.page === 'cpp-game') {
    if (typeof loc.gameStepId === 'number') {
      return normalizeLocation({ page: 'cpp-game', courseId: 'cpp', gameWorld: loc.gameWorld });
    }
    return normalizeLocation({ page: 'course-cpp', courseId: 'cpp', courseTab: 'units' });
  }

  // 6b. Notes Course pages -> Notes selection page
  if (loc.page === 'notes-c' || loc.page === 'notes-cpp') {
    return { page: 'bookmarks' };
  }

  // 7. Admin inner pages -> Admin Overview
  if (loc.page.startsWith('admin-') && loc.page !== 'admin-overview') {
    return { page: 'admin-overview' };
  }

  // 8. Default fallback -> Dashboard (or Admin Overview)
  return { page: isAdmin ? 'admin-overview' : 'dashboard' };
};

const isAtRootHome = (loc: AppLocation, isAdmin: boolean): boolean => {
  const homePage: AppPageId = isAdmin ? 'admin-overview' : 'dashboard';
  return loc.page === homePage && !loc.stageId && !loc.quizOpen;
};

const NavigationContext = createContext<NavigationContextType | undefined>(undefined);

export const NavigationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, isAdmin, isLoading } = useAuth();
  const initialParsed = useRef<AppLocation | null>(null);
  if (initialParsed.current === null) {
    initialParsed.current = parseBrowserUrlToLocation();
  }

  const [authView, setAuthViewState] = useState<'login' | 'signup'>('login');
  const [showExitConfirm, setShowExitConfirm] = useState(false);

  const authViewRef = useRef(authView);
  authViewRef.current = authView;
  const showExitConfirmRef = useRef(showExitConfirm);
  showExitConfirmRef.current = showExitConfirm;
  const isAuthenticatedRef = useRef(isAuthenticated);
  isAuthenticatedRef.current = isAuthenticated;
  const isAdminRef = useRef(isAdmin);
  isAdminRef.current = isAdmin;

  const backInterceptorsRef = useRef<BackInterceptorEntry[]>([]);
  const pendingScrollRestoreRef = useRef<number | null>(null);

  // Initialize history stack: check if browser history already has our state (i.e., page refresh)
  const [historyState, setHistoryState] = useState<{
    stack: HistoryRecord[];
    index: number;
  }>(() => {
    const urlLoc = initialParsed.current!;
    try {
      const browserState = window.history.state;
      if (browserState && browserState.__codeviva && typeof browserState.navIndex === 'number') {
        const savedSession = sessionStorage.getItem(SESSION_STORAGE_KEY);
        if (savedSession) {
          const parsed = JSON.parse(savedSession) as { stack: HistoryRecord[]; index: number };
          if (
            Array.isArray(parsed.stack) &&
            parsed.stack.length > 0 &&
            browserState.navIndex >= 0 &&
            browserState.navIndex < parsed.stack.length
          ) {
            return {
              stack: parsed.stack,
              index: browserState.navIndex,
            };
          }
        }
      }
    } catch {
      // Ignore storage errors
    }
    return {
      stack: [{ location: urlLoc, scrollY: 0 }],
      index: 0,
    };
  });

  const historyRef = useRef(historyState);
  historyRef.current = historyState;

  const currentLocation = historyState.stack[historyState.index]?.location || { page: 'dashboard' };

  const [lastCourseId, setLastCourseId] = useState<CourseId>(() => {
    return currentLocation.courseId || 'c';
  });

  // Per-page UI state cache (preserved across Back/Forward and refresh)
  const viewStateRef = useRef<Record<string, unknown>>((() => {
    try {
      const saved = sessionStorage.getItem(VIEW_STATE_STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  })());

  // Persist history stack to sessionStorage whenever it updates
  useEffect(() => {
    try {
      sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(historyState));
    } catch {
      // Ignore quota errors
    }
  }, [historyState]);

  // Track last active courseId (C vs C++) so BottomNav & Back context never mix them up
  useEffect(() => {
    if (currentLocation.courseId === 'c' || currentLocation.courseId === 'cpp') {
      setLastCourseId(currentLocation.courseId);
    }
  }, [currentLocation.courseId]);

  // Configure manual scroll restoration & stamp initial browser history state once
  useEffect(() => {
    try {
      if ('scrollRestoration' in window.history) {
        window.history.scrollRestoration = 'manual';
      }
      const curr = historyRef.current;
      const loc = curr.stack[curr.index]?.location || { page: 'dashboard' };
      const targetUrl = locationToUrl(loc);
      const browserState = window.history.state;
      if (!browserState || !browserState.__codeviva) {
        window.history.replaceState(
          { __codeviva: true, navIndex: curr.index, location: loc },
          '',
          targetUrl
        );
      } else {
        // Restore saved scroll on refresh
        const savedScroll = curr.stack[curr.index]?.scrollY || 0;
        if (savedScroll > 0) {
          requestAnimationFrame(() => {
            window.scrollTo({ top: savedScroll, behavior: 'auto' });
          });
        }
      }
    } catch {
      // Ignore restricted history API environments
    }
  }, []);

  // Continuously track current scroll position on the active history record so browser Back restores it
  useEffect(() => {
    const handleScroll = () => {
      const curr = historyRef.current;
      const record = curr.stack[curr.index];
      if (record) {
        record.scrollY = window.scrollY;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Save sessionStorage before page unload so refresh restores latest scrollY too
  useEffect(() => {
    const handleBeforeUnload = () => {
      try {
        const curr = historyRef.current;
        if (curr.stack[curr.index]) {
          curr.stack[curr.index].scrollY = window.scrollY;
        }
        sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(curr));
      } catch {
        // ignore
      }
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, []);

  // Listen to browser Back / Forward (popstate)
  useEffect(() => {
    const handlePopState = (event: PopStateEvent) => {
      const state = event.state;
      const curr = historyRef.current;

      // Close open exit confirm dialog on popstate if any
      if (showExitConfirmRef.current) {
        setShowExitConfirm(false);
      }

      // Handle unauthenticated Login / Signup history transitions
      if (!isAuthenticatedRef.current) {
        if (state && state.__codeviva && (state.authView === 'login' || state.authView === 'signup')) {
          setAuthViewState(state.authView);
        } else {
          setAuthViewState('login');
        }
        return;
      }

      if (state && state.__codeviva && typeof state.navIndex === 'number') {
        const targetIndex = state.navIndex;
        const nextStack = [...curr.stack];
        let targetScroll = 0;

        if (targetIndex >= 0 && targetIndex < nextStack.length) {
          if (state.location && !areLocationsEqual(nextStack[targetIndex].location, state.location)) {
            nextStack[targetIndex] = { ...nextStack[targetIndex], location: state.location };
          }
          targetScroll = nextStack[targetIndex].scrollY || 0;
          pendingScrollRestoreRef.current = targetScroll;
          setHistoryState({ stack: nextStack, index: targetIndex });
        } else if (state.location) {
          const parsedLoc = normalizeLocation(state.location);
          pendingScrollRestoreRef.current = 0;
          setHistoryState({ stack: [{ location: parsedLoc, scrollY: 0 }], index: 0 });
        }
      } else {
        // External or non-stamped URL change
        const parsedLoc = parseBrowserUrlToLocation();
        pendingScrollRestoreRef.current = 0;
        setHistoryState({ stack: [{ location: parsedLoc, scrollY: 0 }], index: 0 });
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Apply restored scroll position AFTER React commits the restored screen
  useEffect(() => {
    if (pendingScrollRestoreRef.current !== null) {
      const targetScroll = pendingScrollRestoreRef.current;
      pendingScrollRestoreRef.current = null;
      requestAnimationFrame(() => {
        setTimeout(() => {
          window.scrollTo({ top: targetScroll, behavior: 'auto' });
        }, 16);
      });
    }
  }, [historyState]);

  const resetNavigation = useCallback(
    (targetPage?: AppPageId) => {
      const homePage: AppPageId = targetPage || (isAdminRef.current ? 'admin-overview' : 'dashboard');
      const rootLoc: AppLocation = normalizeLocation({ page: homePage });
      const targetUrl = locationToUrl(rootLoc);

      try {
        window.history.replaceState(
          { __codeviva: true, navIndex: 0, location: rootLoc },
          '',
          targetUrl
        );
      } catch {
        // ignore
      }

      pendingScrollRestoreRef.current = 0;
      setShowExitConfirm(false);
      setHistoryState({ stack: [{ location: rootLoc, scrollY: 0 }], index: 0 });
    },
    []
  );

  // Sync auth state changes cleanly so Login/Signup/Logout never cause back loops
  const hasAuthBootedRef = useRef(false);
  const prevAuthStateRef = useRef<{ isAuthenticated: boolean; isAdmin: boolean }>({
    isAuthenticated,
    isAdmin,
  });

  useEffect(() => {
    if (isLoading) return;

    if (!hasAuthBootedRef.current) {
      hasAuthBootedRef.current = true;
      prevAuthStateRef.current = { isAuthenticated, isAdmin };
      if (!isAuthenticated) {
        try {
          window.history.replaceState(
            { __codeviva: true, authView: 'login', navIndex: 0 },
            '',
            '/'
          );
        } catch {
          // ignore
        }
      }
      return;
    }

    const prev = prevAuthStateRef.current;
    prevAuthStateRef.current = { isAuthenticated, isAdmin };

    if (!prev.isAuthenticated && isAuthenticated) {
      // User just signed in or registered -> replace stack cleanly at role's home screen
      setAuthViewState('login');
      resetNavigation(isAdmin ? 'admin-overview' : 'dashboard');
    } else if (prev.isAuthenticated && !isAuthenticated) {
      // User signed out -> clear view state and return cleanly to Login root
      viewStateRef.current = {};
      try {
        sessionStorage.removeItem(VIEW_STATE_STORAGE_KEY);
        sessionStorage.removeItem(SESSION_STORAGE_KEY);
      } catch {
        // ignore
      }
      setAuthViewState('login');
      setShowExitConfirm(false);
      setHistoryState({ stack: [{ location: { page: 'dashboard' }, scrollY: 0 }], index: 0 });
      try {
        window.history.replaceState({ __codeviva: true, authView: 'login', navIndex: 0 }, '', '/');
      } catch {
        // ignore
      }
    } else if (isAuthenticated && prev.isAdmin !== isAdmin) {
      // Role switched between Student <-> Admin -> reset cleanly to new role home
      resetNavigation(isAdmin ? 'admin-overview' : 'dashboard');
    }
  }, [isLoading, isAuthenticated, isAdmin, resetNavigation]);

  const setAuthView = useCallback((view: AuthViewType) => {
    const prevView = authViewRef.current;
    if (prevView === view) return;

    setAuthViewState(view);
    try {
      if (view === 'signup') {
        window.history.pushState(
          { __codeviva: true, authView: 'signup', navIndex: 0 },
          '',
          window.location.pathname
        );
      } else {
        window.history.replaceState(
          { __codeviva: true, authView: 'login', navIndex: 0 },
          '',
          window.location.pathname
        );
      }
    } catch {
      // ignore
    }
  }, []);

  const registerBackInterceptor = useCallback((id: string, handler: () => void) => {
    backInterceptorsRef.current = [
      ...backInterceptorsRef.current.filter((entry) => entry.id !== id),
      { id, handler },
    ];
    return () => {
      backInterceptorsRef.current = backInterceptorsRef.current.filter((entry) => entry.id !== id);
    };
  }, []);

  const openExitConfirm = useCallback(() => setShowExitConfirm(true), []);
  const cancelExitApp = useCallback(() => setShowExitConfirm(false), []);
  const confirmExitApp = useCallback(() => {
    setShowExitConfirm(false);
    if (Capacitor.isNativePlatform()) {
      CapacitorApp.exitApp().catch(() => {});
    } else {
      window.close();
    }
  }, []);

  const commitNavigation = useCallback(
    (target: string | AppLocation, options: NavigateOptions = {}) => {
      const curr = historyRef.current;
      const activeLoc = curr.stack[curr.index]?.location || { page: 'dashboard' };
      let nextLoc =
        typeof target === 'string'
          ? parseRouteString(target, activeLoc.courseId || lastCourseId)
          : normalizeLocation(target);

      // Guard admin routes when not admin
      if (!isAdmin && nextLoc.page.startsWith('admin-')) {
        nextLoc = { page: 'dashboard' };
      }

      // Prevent duplicate history entries when already at target location
      if (areLocationsEqual(activeLoc, nextLoc)) {
        if (!options.preserveScroll) {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return;
      }

      // Save current scroll position before navigating away
      const updatedStack = [...curr.stack];
      if (updatedStack[curr.index]) {
        updatedStack[curr.index] = {
          ...updatedStack[curr.index],
          scrollY: window.scrollY,
        };
      }

      const targetUrl = locationToUrl(nextLoc);

      if (options.replace) {
        const preservedScroll = options.preserveScroll ? window.scrollY : 0;
        updatedStack[curr.index] = { location: nextLoc, scrollY: preservedScroll };
        try {
          window.history.replaceState(
            { __codeviva: true, navIndex: curr.index, location: nextLoc },
            '',
            targetUrl
          );
        } catch {
          // ignore
        }
        pendingScrollRestoreRef.current = options.preserveScroll ? null : 0;
        setHistoryState({ stack: updatedStack, index: curr.index });
        return;
      }

      // Truncate any forward history when pushing a new branch
      const truncated = updatedStack.slice(0, curr.index + 1);
      const nextIndex = truncated.length;
      truncated.push({ location: nextLoc, scrollY: options.preserveScroll ? window.scrollY : 0 });

      try {
        window.history.pushState(
          { __codeviva: true, navIndex: nextIndex, location: nextLoc },
          '',
          targetUrl
        );
      } catch {
        // ignore
      }

      pendingScrollRestoreRef.current = options.preserveScroll ? null : 0;
      setHistoryState({ stack: truncated, index: nextIndex });
    },
    [isAdmin, lastCourseId]
  );

  const navigate = useCallback(
    (target: string | AppLocation, options?: NavigateOptions) => {
      commitNavigation(target, options);
    },
    [commitNavigation]
  );

  const replaceLocation = useCallback(
    (target: string | AppLocation, options?: { preserveScroll?: boolean }) => {
      commitNavigation(target, { replace: true, preserveScroll: options?.preserveScroll });
    },
    [commitNavigation]
  );

  const goBack = useCallback(
    (fallbackParent?: AppLocation) => {
      // 1. If any overlay/modal/drawer is open, close the topmost one first
      if (backInterceptorsRef.current.length > 0) {
        const top = backInterceptorsRef.current[backInterceptorsRef.current.length - 1];
        top.handler();
        return;
      }

      // 2. Auth flow back (Signup -> Login)
      if (!isAuthenticatedRef.current) {
        if (authViewRef.current === 'signup') {
          setAuthView('login');
        }
        return;
      }

      const curr = historyRef.current;
      if (curr.index > 0) {
        const prevIndex = curr.index;
        const targetIndex = prevIndex - 1;
        const targetRecord = curr.stack[targetIndex];

        try {
          window.history.back();
        } catch {
          // ignore
        }

        // Safety fallback if WebView history did not emit popstate
        setTimeout(() => {
          if (historyRef.current.index === prevIndex && targetRecord) {
            pendingScrollRestoreRef.current = targetRecord.scrollY || 0;
            try {
              window.history.replaceState(
                { __codeviva: true, navIndex: targetIndex, location: targetRecord.location },
                '',
                locationToUrl(targetRecord.location)
              );
            } catch {
              // ignore
            }
            setHistoryState((prev) => ({ ...prev, index: targetIndex }));
          }
        }, 70);
        return;
      }

      // 3. No prior history entry in stack -> resolve logical parent (never exit from inner screens)
      const activeLoc = curr.stack[curr.index]?.location || { page: 'dashboard' };
      const parent = fallbackParent || getParentLocation(activeLoc, isAdmin);
      if (!areLocationsEqual(activeLoc, parent)) {
        commitNavigation(parent, { replace: true });
      }
    },
    [commitNavigation, isAdmin, setAuthView]
  );

  const goForward = useCallback(() => {
    const curr = historyRef.current;
    if (curr.index < curr.stack.length - 1) {
      window.history.forward();
    }
  }, []);

  // Single unified Android hardware/gesture back button listener via @capacitor/app
  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;

    let cancelled = false;
    let listenerHandle: PluginListenerHandle | null = null;

    CapacitorApp.addListener('backButton', () => {
      // 1. If exit confirmation is already open, dismiss it cleanly
      if (showExitConfirmRef.current) {
        setShowExitConfirm(false);
        return;
      }

      // 2. If any modal, drawer, or search overlay is open, close the topmost one
      if (backInterceptorsRef.current.length > 0) {
        const top = backInterceptorsRef.current[backInterceptorsRef.current.length - 1];
        top.handler();
        return;
      }

      // 3. Unauthenticated flows: Signup -> Login, Login -> Exit Confirmation
      if (!isAuthenticatedRef.current) {
        if (authViewRef.current === 'signup') {
          setAuthView('login');
        } else {
          setShowExitConfirm(true);
        }
        return;
      }

      // 4. Authenticated flows: navigate back in stack or parent until Home root
      const curr = historyRef.current;
      const activeLoc = curr.stack[curr.index]?.location || { page: 'dashboard' };
      if (curr.index > 0 || !isAtRootHome(activeLoc, isAdminRef.current)) {
        goBack();
      } else {
        setShowExitConfirm(true);
      }
    }).then((handle) => {
      if (cancelled) {
        handle.remove();
      } else {
        listenerHandle = handle;
      }
    });

    return () => {
      cancelled = true;
      if (listenerHandle) {
        listenerHandle.remove();
      }
    };
  }, [goBack, setAuthView]);

  // Keyboard shortcuts: Alt + ArrowLeft (Back), Alt + ArrowRight (Forward)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.altKey && !e.ctrlKey && !e.metaKey && !e.shiftKey) {
        if (e.key === 'ArrowLeft') {
          const curr = historyRef.current;
          const activeLoc = curr.stack[curr.index]?.location || { page: 'dashboard' };
          const hasAction =
            backInterceptorsRef.current.length > 0 ||
            curr.index > 0 ||
            !isAtRootHome(activeLoc, isAdminRef.current);
          if (hasAction) {
            e.preventDefault();
            goBack();
          }
        } else if (e.key === 'ArrowRight') {
          const curr = historyRef.current;
          if (curr.index < curr.stack.length - 1) {
            e.preventDefault();
            goForward();
          }
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goBack, goForward]);

  const getPageState = useCallback(<T,>(key: string, defaultValue: T): T => {
    const stored = viewStateRef.current[key];
    return stored !== undefined ? (stored as T) : defaultValue;
  }, []);

  const setPageState = useCallback(<T,>(key: string, value: T): void => {
    viewStateRef.current[key] = value;
    try {
      sessionStorage.setItem(VIEW_STATE_STORAGE_KEY, JSON.stringify(viewStateRef.current));
    } catch {
      // ignore
    }
  }, []);

  return (
    <NavigationContext.Provider
      value={{
        location: currentLocation,
        currentRoute: currentLocation.page,
        lastCourseId,
        canGoBack: historyState.index > 0,
        canGoForward: historyState.index < historyState.stack.length - 1,
        historyLength: historyState.stack.length,
        historyIndex: historyState.index,
        authView,
        setAuthView,
        showExitConfirm,
        openExitConfirm,
        confirmExitApp,
        cancelExitApp,
        resetNavigation,
        registerBackInterceptor,
        navigate,
        replaceLocation,
        goBack,
        goForward,
        getPageState,
        setPageState,
      }}
    >
      {children}
    </NavigationContext.Provider>
  );
};

export const useNavigation = () => {
  const ctx = useContext(NavigationContext);
  if (!ctx) {
    throw new Error('useNavigation must be used within a NavigationProvider');
  }
  return ctx;
};

/**
 * Registers a LIFO back-button interceptor whenever an overlay, modal, or drawer is open.
 */
export const useBackInterceptor = (isActive: boolean, onClose: () => void) => {
  const { registerBackInterceptor } = useNavigation();
  const id = useId();
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!isActive) return;
    return registerBackInterceptor(id, () => onCloseRef.current());
  }, [isActive, id, registerBackInterceptor]);
};
