import React, { useState } from 'react';
import { db } from '@/services/db';
import { useAuth } from '@/context/AuthContext';
import { useProgress } from '@/context/ProgressContext';
import { useNavigation } from '@/context/NavigationContext';
import { CourseId, Stage } from '@/types';
import { TopicStageAccordion } from '@/components/stages/TopicStageAccordion';
import { StageModalReader } from '@/components/stages/StageModalReader';
import { BackButton } from '@/components/common/BackButton';
import { NotFoundView } from '@/components/common/NotFoundView';
import { UnitVideoPlayer, getUnitVideoUrl, hasUnitVideo } from '@/components/learning/UnitVideoPlayer';
import { backendApi } from '@/services/backendApi';
import { 
  BookOpen, Terminal, CheckCircle2, Circle, Clock, Award, 
  ArrowRight, ChevronLeft, ChevronRight, Play, ChevronDown, ChevronUp,
  Layers, Sparkles, BarChart2, BarChart3, Trophy, Flame, 
  Check, Lock, GraduationCap, Code2, FlaskConical, Star, ExternalLink
} from 'lucide-react';

interface CourseViewProps {
  courseId: CourseId;
  initialUnitId?: string;
  onNavigate: (route: string) => void;
  onOpenUnit: (unitId: string) => void;
}

export const CourseView: React.FC<CourseViewProps> = ({ courseId, initialUnitId, onNavigate, onOpenUnit }) => {
  const { currentUser } = useAuth();
  const userId = currentUser?.id || 'user-student-1';
  const { location, navigate, replaceLocation, goBack } = useNavigation();

  const { 
    cProgress, 
    cppProgress, 
    getCProgressPercentage, 
    getCppProgressPercentage 
  } = useProgress();

  const activeTab: 'units' | 'unit-detail' | 'overview' | 'achievements' =
    location.courseTab || (initialUnitId ? 'unit-detail' : 'units');
  const selectedUnitId: string =
    location.unitId || initialUnitId || (courseId === 'c' ? 'c-unit-1' : 'cpp-unit-1');
  const [, setRefreshKey] = useState(0);
  const [introVideoUnitId, setIntroVideoUnitId] = useState<string | null>(null);
  const [cloudUnitVideos, setCloudUnitVideos] = useState<Record<string, string>>({});

  React.useEffect(() => {
    let active = true;
    backendApi
      .listCourseMedia('video', courseId)
      .then((items) => {
        if (!active || items.length === 0) return;
        const map: Record<string, string> = {};
        for (const item of items) {
          if (item.unitId && item.mediaUrl && item.isActive) {
            map[item.unitId] = item.mediaUrl;
          }
        }
        setCloudUnitVideos(map);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [courseId]);

  React.useEffect(() => {
    backendApi
      .getGamifiedState(courseId)
      .then((remote) => {
        if (!remote) return;
        db.syncGamifiedStateFromServer(userId, courseId, remote);
        setRefreshKey((k) => k + 1);
      })
      .catch(() => {});
  }, [courseId, userId]);

  const course = db.getCourse(courseId);
  const units = db.getUnits(courseId);
  const progress = courseId === 'c' ? cProgress : cppProgress;
  const progressPercent = courseId === 'c' 
    ? getCProgressPercentage() 
    : getCppProgressPercentage();

  // Derive active stage modal data from URL/history state
  const activeStageData: { stage: Stage; allTopicStages: Stage[] } | null = React.useMemo(() => {
    if (!location.stageId) return null;
    const foundStage = db.getStage(location.stageId);
    if (!foundStage) return null;
    const topicStages = db.getStages(foundStage.topicId).filter(s => s.published);
    return {
      stage: foundStage,
      allTopicStages: topicStages.length > 0 ? topicStages : [foundStage],
    };
  }, [location.stageId]);

  const setActiveTab = (tab: 'units' | 'unit-detail' | 'overview' | 'achievements') => {
    navigate({
      page: courseId === 'cpp' ? 'course-cpp' : 'course-c',
      courseId,
      courseTab: tab,
      unitId: tab === 'unit-detail' ? selectedUnitId : undefined,
    });
  };

  // Validate explicitly requested unitId
  const explicitUnitId = location.unitId || initialUnitId;
  if (explicitUnitId && !units.some(u => u.id === explicitUnitId)) {
    return <NotFoundView invalidPath={explicitUnitId} />;
  }

  // Find currently selected unit
  const selectedUnit = units.find(u => u.id === selectedUnitId) || units[0];

  const openUnitDetailImmediately = (unitId: string) => {
    navigate({
      page: courseId === 'cpp' ? 'course-cpp' : 'course-c',
      courseId,
      courseTab: 'unit-detail',
      unitId,
    });
  };

  const handleSelectUnit = (unitId: string, openInNewBrowserTab: boolean = false) => {
    if (openInNewBrowserTab) {
      const url = `${window.location.origin}/?page=${courseId === 'cpp' ? 'course-cpp' : 'course-c'}&tab=unit-detail&unit=${unitId}`;
      window.open(url, '_blank');
      return;
    }
    if (hasUnitVideo(unitId, cloudUnitVideos)) {
      setIntroVideoUnitId(unitId);
      return;
    }
    openUnitDetailImmediately(unitId);
  };

  const handleOpenUnitInNewTab = (unitId: string) => {
    const url = `${window.location.origin}/?page=${courseId === 'cpp' ? 'course-cpp' : 'course-c'}&tab=unit-detail&unit=${unitId}`;
    window.open(url, '_blank');
  };

  if (!course) return null;

  // Preset badge colors matching the reference design for 5 units
  const unitBadgeColors = [
    { bg: 'bg-[#F59E0B]', text: 'text-navy-950', ring: 'ring-amber-400/40', bar: 'bg-[#10B981]' }, // Unit 1 Amber
    { bg: 'bg-[#8B5CF6]', text: 'text-white', ring: 'ring-purple-400/40', bar: 'bg-[#8B5CF6]' },    // Unit 2 Purple
    { bg: 'bg-[#14B8A6]', text: 'text-white', ring: 'ring-teal-400/40', bar: 'bg-[#14B8A6]' },      // Unit 3 Teal
    { bg: 'bg-[#F43F5E]', text: 'text-white', ring: 'ring-rose-400/40', bar: 'bg-[#F43F5E]' },      // Unit 4 Coral
    { bg: 'bg-[#06B6D4]', text: 'text-white', ring: 'ring-cyan-400/40', bar: 'bg-[#06B6D4]' },      // Unit 5 Cyan
  ];

  const isSelectedUnitCompleted = selectedUnit 
    ? progress.completedUnitIds.includes(selectedUnit.id) 
    : false;

  if (introVideoUnitId) {
    return (
      <UnitVideoPlayer
        unitId={introVideoUnitId}
        videoUrl={getUnitVideoUrl(introVideoUnitId, cloudUnitVideos)}
        onComplete={() => {
          const targetId = introVideoUnitId;
          setIntroVideoUnitId(null);
          openUnitDetailImmediately(targetId);
        }}
      />
    );
  }

  // =========================================================================
  // DEDICATED FULL PAGE FOR THE SELECTED UNIT (Second Page)
  // When user clicks Unit 1 (or any unit), it opens full screen as page 2!
  // =========================================================================
  if (activeTab === 'unit-detail') {
    const currentUnitIndex = units.findIndex(u => u.id === selectedUnit.id);
    const prevUnit = currentUnitIndex > 0 ? units[currentUnitIndex - 1] : null;
    const nextUnit = currentUnitIndex < units.length - 1 ? units[currentUnitIndex + 1] : null;
    const badgeStyle = unitBadgeColors[currentUnitIndex % unitBadgeColors.length];
    const compCount = selectedUnit.topics.filter(t => progress.completedTopicIds.includes(t.id)).length;
    const unitStages = selectedUnit.topics.flatMap((t) => db.getStages(t.id).filter((s) => s.published));
    const userStageProgress = db.getStudentStageProgress(userId, courseId);
    const completedStagesCount = unitStages.filter((s) =>
      userStageProgress.completedStageIds.includes(s.id)
    ).length;
    const displayPercent =
      unitStages.length > 0
        ? Math.round((completedStagesCount / unitStages.length) * 100)
        : selectedUnit.topics.length > 0
          ? Math.round((compCount / selectedUnit.topics.length) * 100)
          : 0;
    const totalXpEarned = db.getUnit1TotalXp(userId);
    const earnedBadges = db.getUnit1Badges(userId);

    if (activeStageData) {
      return (
        <StageModalReader
          stage={activeStageData.stage}
          allStages={activeStageData.allTopicStages}
          courseId={courseId}
          userId={userId}
          onClose={() =>
            goBack({
              ...location,
              stageId: undefined,
              stageTopicId: undefined,
              stageTab: undefined,
            })
          }
          onNavigateStage={(nextStage) => {
            replaceLocation({
              ...location,
              stageId: nextStage.id,
              stageTopicId: nextStage.topicId,
              stageTab: 'concept',
            });
          }}
          onProgressUpdated={() => {
            setRefreshKey((prev) => prev + 1);
          }}
        />
      );
    }

    return (
      <div className="max-w-[1520px] w-full max-w-full mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6 space-y-5 sm:space-y-6 overflow-x-hidden animate-in fade-in duration-200">
        
        {/* Top Navigation Header for Full Second Page */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200/80 dark:border-navy-800">
          <BackButton
            onClick={() =>
              goBack({
                page: courseId === 'cpp' ? 'course-cpp' : 'course-c',
                courseId,
                courseTab: 'units',
              })
            }
            contextText={`${course.title} > Unit ${selectedUnit.unitNumber}`}
          />

          <div className="flex items-center gap-2">
            <button
              onClick={() => handleOpenUnitInNewTab(selectedUnit.id)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-900 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-teal-600 hover:border-teal-500/50 transition-colors shadow-2xs"
              title="Open Unit in new browser tab"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden xs:inline">Open in New Tab</span>
            </button>
          </div>
        </div>

        {/* Full Page Hero Header for Unit */}
        <section className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-r from-[#09152B] via-[#0E1F3D] to-[#122A52] border border-[#1C3A6B] text-white p-5 sm:p-7 shadow-lg">
          <div className="absolute inset-0 pointer-events-none opacity-30 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:20px_20px]" />
          
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5 min-w-0 flex-1">
              <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center font-black text-base sm:text-lg flex-shrink-0 ${badgeStyle.bg} ${badgeStyle.text} shadow-md`}>
                {selectedUnit.unitNumber || (currentUnitIndex + 1)}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/10 text-amber-300 border border-white/15">
                    Unit {selectedUnit.unitNumber || (currentUnitIndex + 1)} of {units.length}
                  </span>
                  {isSelectedUnitCompleted ? (
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500 text-white flex items-center gap-1 shadow-2xs">
                      <Check className="w-3 h-3 stroke-[3]" />
                      <span>Completed</span>
                    </span>
                  ) : (
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-amber-400/20 text-amber-200 border border-amber-400/30">
                      In Progress
                    </span>
                  )}
                </div>

                <h1 className="text-xl sm:text-2xl lg:text-3xl font-black text-white leading-tight">
                  Unit {selectedUnit.unitNumber} – {selectedUnit.title.replace(/^Unit\s*\d+[\s–—:]*/i, '')}
                </h1>

                <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-3xl leading-relaxed">
                  {selectedUnit.description || 'Master the core concepts, syntax, and problem-solving techniques.'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-[#09152B]/80 border border-white/10 self-start md:self-center flex-shrink-0">
              <div className="text-right">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Unit Mastery</span>
                <span className="text-base font-black text-amber-300 font-mono">{displayPercent}%</span>
              </div>
              <div className="w-16 bg-navy-950 h-2 rounded-full overflow-hidden border border-white/10">
                <div 
                  className={`h-full rounded-full ${badgeStyle.bar}`}
                  style={{ width: `${displayPercent}%` }}
                />
              </div>
            </div>
          </div>

          {unitStages.length > 0 && (
            <div className="relative z-10 mt-4 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-1 rounded-xl bg-amber-500/20 text-amber-200 border border-amber-400/30 font-bold">
                  ⚡ {totalXpEarned} XP
                </span>
                <span className="px-2.5 py-1 rounded-xl bg-teal-500/20 text-teal-200 border border-teal-400/30 font-bold">
                  🎯 {completedStagesCount}/{unitStages.length} Stages Cleared
                </span>
                <span className="px-2.5 py-1 rounded-xl bg-purple-500/20 text-purple-200 border border-purple-400/30 font-bold">
                  🏅 {earnedBadges.length} Badges
                </span>
              </div>
              {selectedUnit.id === 'c-unit-1' && completedStagesCount >= 30 && (
                <span className="px-3 py-1 rounded-full bg-emerald-500 text-white font-extrabold">
                  🎓 Unit 1 Master Certificate Unlocked!
                </span>
              )}
            </div>
          )}
        </section>

        {/* Full-Width Curriculum Topics & Interactive Concept Games */}
        <div className="space-y-4">
          <div className="rounded-[24px] bg-white dark:bg-[#0B1528] border border-slate-200/90 dark:border-navy-800 shadow-soft overflow-hidden">
            <div className="p-4 sm:p-6 border-b border-slate-100 dark:border-navy-800/80 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <BookOpen className="w-5 h-5 text-teal-600 dark:text-teal-400" />
                <h3 className="font-extrabold text-sm sm:text-base text-navy-950 dark:text-white">
                  Course Topics ({selectedUnit.topics.length})
                </h3>
              </div>
              <span className="text-xs text-slate-400 hidden sm:inline">
                Tap any step to learn
              </span>
            </div>

            <div className="p-3 sm:p-6 space-y-3.5 bg-[#FAF9F7]/40 dark:bg-navy-950/20">
              {selectedUnit.topics.map((topic, tIdx) => (
                <TopicStageAccordion
                  key={topic.id}
                  topic={topic}
                  courseId={courseId}
                  userId={userId}
                  isInitiallyExpanded={tIdx === 0}
                  onSelectStage={(stage) => {
                    navigate({
                      ...location,
                      stageId: stage.id,
                      stageTopicId: stage.topicId,
                      stageTab: 'concept',
                    });
                  }}
                  onOpenTopicReader={() => onOpenUnit(selectedUnit.id)}
                  onNavigate={onNavigate}
                />
              ))}
            </div>
          </div>

          {/* Practical Lab Unlock Banner */}
          <div className="rounded-2xl p-4 sm:p-5 bg-[#E8EFFB] dark:bg-[#0E1C33] border border-blue-100 dark:border-blue-900/50 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-soft-sm">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 flex items-center justify-center flex-shrink-0">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-xs sm:text-sm text-navy-950 dark:text-white">
                  Practical Coding Lab for Unit {selectedUnit.unitNumber}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Write, compile, and run code directly with the integrated terminal and test cases.
                </p>
              </div>
            </div>

            <button
              onClick={() => onNavigate(`practical-lab?course=${courseId}`)}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#0B1528] hover:bg-[#13223B] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-sm transition-all flex-shrink-0"
            >
              <span>&lt;/&gt; Launch Practical Lab</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Unit Pagination Controls (Previous Unit / Next Unit) */}
          <div className="flex items-center justify-between gap-4 pt-4 border-t border-slate-200/80 dark:border-navy-800">
            {prevUnit ? (
              <button
                onClick={() => handleSelectUnit(prevUnit.id)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-navy-800 bg-white dark:bg-navy-900 text-xs font-bold text-navy-950 dark:text-white hover:bg-slate-50 transition-all shadow-2xs"
              >
                <ChevronLeft className="w-4 h-4 text-teal-600" />
                <span>Previous: Unit {prevUnit.unitNumber}</span>
              </button>
            ) : <div />}

            <button
              onClick={() => setActiveTab('units')}
              className="text-xs font-bold text-teal-600 dark:text-teal-400 hover:underline"
            >
              View All Units
            </button>

            {nextUnit ? (
              <button
                onClick={() => handleSelectUnit(nextUnit.id)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0B1528] text-white hover:bg-[#13223B] text-xs font-bold transition-all shadow-soft-sm"
              >
                <span>Next: Unit {nextUnit.unitNumber}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : <div />}
          </div>
        </div>

      </div>
    );
  }

  // =========================================================================
  // PAGE 1: COURSE DASHBOARD (Hero Banner + 5 Units Stack + Streak + Tabs)
  // =========================================================================
  return (
    <div className="max-w-[1520px] w-full max-w-full mx-auto px-3 sm:px-6 lg:px-8 py-3 sm:py-5 space-y-3.5 sm:space-y-5 overflow-x-hidden animate-in fade-in duration-200">
      
      {/* Top Back Navigation Bar */}
      <div className="flex items-center justify-between">
        <BackButton contextText={`Academy > ${course.title}`} />
      </div>
      
      {/* =========================================================================
          1. COMPACT HERO BANNER (Proportional on Mobile & Desktop)
         ========================================================================= */}
      <section className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-r from-[#091224] via-[#0E1A33] to-[#122444] border border-[#1C3259] text-white p-3.5 sm:p-5 shadow-lg">
        {/* Cosmic Starry Atmosphere */}
        <div className="absolute inset-0 pointer-events-none opacity-35 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:20px_20px]" />
        <div className="absolute -right-12 -top-12 w-56 h-56 rounded-full bg-blue-600/10 blur-2xl pointer-events-none" />
        <div className="absolute left-1/4 -bottom-12 w-48 h-48 rounded-full bg-teal-500/10 blur-2xl pointer-events-none" />

        <div className="relative z-10 flex items-center justify-between gap-3 sm:gap-5">
          
          {/* Left: Compact 3D Laptop with Glowing Course Logo & Books */}
          <div className="flex-shrink-0 flex items-center justify-center">
            <div className="relative w-20 h-16 sm:w-28 sm:h-20 lg:w-36 lg:h-24 flex items-center justify-center">
              {/* Glowing back aura */}
              <div className="absolute inset-0 bg-cyan-500/20 rounded-full blur-xl" />

              {/* 3D Isometric SVG Vector Composition */}
              <svg viewBox="0 0 240 180" className="w-full h-full drop-shadow-md">
                <defs>
                  <linearGradient id="laptopScreenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#0B1528" />
                    <stop offset="100%" stopColor="#032D42" />
                  </linearGradient>
                  <linearGradient id="cyanGlow" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#06B6D4" />
                    <stop offset="100%" stopColor="#22D3EE" />
                  </linearGradient>
                  <linearGradient id="book1Grad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#D97706" />
                    <stop offset="100%" stopColor="#F59E0B" />
                  </linearGradient>
                  <linearGradient id="book2Grad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#7C3AED" />
                    <stop offset="100%" stopColor="#A78BFA" />
                  </linearGradient>
                  <linearGradient id="mugGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#1E293B" />
                    <stop offset="100%" stopColor="#0F172A" />
                  </linearGradient>
                </defs>

                {/* Stack of Books at bottom left */}
                <g transform="translate(10, 95)">
                  <rect x="0" y="32" width="65" height="14" rx="3" fill="url(#book1Grad)" />
                  <rect x="4" y="34" width="58" height="2" fill="#FEF3C7" opacity="0.6" />
                  <rect x="5" y="16" width="60" height="14" rx="3" fill="url(#book2Grad)" />
                  <rect x="8" y="18" width="54" height="2" fill="#EDE9FE" opacity="0.6" />
                  <rect x="8" y="0" width="56" height="14" rx="3" fill="#0D9488" />
                  <rect x="12" y="2" width="48" height="2" fill="#CCFBF1" opacity="0.6" />
                </g>

                {/* Coffee Mug on bottom left */}
                <g transform="translate(26, 120)">
                  <rect x="0" y="0" width="22" height="26" rx="4" fill="url(#mugGrad)" stroke="#334155" strokeWidth="1" />
                  <path d="M -4 6 C -8 6 -8 18 -4 18" fill="none" stroke="#334155" strokeWidth="2.5" />
                  <text x="4" y="17" fill="#38BDF8" fontSize="10" fontFamily="monospace" fontWeight="bold">&lt;/&gt;</text>
                </g>

                {/* Isometric Laptop Base */}
                <polygon points="75,138 220,138 200,154 55,154" fill="#334155" stroke="#475569" strokeWidth="1" />
                <polygon points="80,140 215,140 197,152 62,152" fill="#1E293B" />
                <polygon points="120,143 158,143 154,150 116,150" fill="#0F172A" />

                {/* Isometric Laptop Screen */}
                <polygon points="78,35 212,35 220,138 75,138" fill="#1E293B" stroke="#475569" strokeWidth="1.5" />
                <polygon points="84,40 206,40 214,133 82,133" fill="url(#laptopScreenGrad)" />

                {/* Screen Neon Glow & Course Logo */}
                <ellipse cx="148" cy="85" rx="36" ry="26" fill="#06B6D4" opacity="0.25" />
                <circle cx="148" cy="86" r="22" fill="none" stroke="url(#cyanGlow)" strokeWidth="6" strokeDasharray="100 35" strokeDashoffset="12" filter="drop-shadow(0 0 8px #22D3EE)" />
                <text
                  x="148"
                  y="93"
                  textAnchor="middle"
                  fill="#E0F2FE"
                  fontSize={courseId === 'cpp' ? '15' : '22'}
                  fontWeight="900"
                  fontFamily="sans-serif"
                >
                  {courseId === 'cpp' ? 'C++' : 'C'}
                </text>

                {/* Sparkles / Stars */}
                <circle cx="225" cy="50" r="1.5" fill="#38BDF8" />
                <polygon points="230,70 232,75 237,77 232,79 230,84 228,79 223,77 228,75" fill="#FBBF24" opacity="0.8" />
                <polygon points="65,40 66,43 69,44 66,45 65,48 64,45 61,44 64,43" fill="#38BDF8" opacity="0.9" />
              </svg>
            </div>
          </div>

          {/* Center Info: Title, Compact Subtitle, Stats Pill Row */}
          <div className="flex-1 min-w-0 space-y-1.5">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl bg-amber-400 text-navy-950 font-black text-xs sm:text-base flex items-center justify-center shadow-sm flex-shrink-0">
                {courseId === 'c' ? 'C' : courseId === 'cpp' ? 'C++' : 'DEV'}
              </div>
              <h1 className="text-lg sm:text-2xl lg:text-3xl font-black tracking-tight text-white truncate">
                {course.title}
              </h1>
            </div>

            <p className="text-[11px] sm:text-xs text-slate-300 max-w-xl leading-snug line-clamp-1 sm:line-clamp-2">
              {course.subtitle || 'Master the fundamentals from basics to advanced concepts.'}
            </p>

            {/* Compact Stats Pill Row */}
            <div className="pt-0.5 flex flex-wrap items-center gap-1.5 sm:gap-2">
              <div className="flex items-center gap-1 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-[#15243F] border border-[#233A63] text-[10px] sm:text-xs font-semibold text-slate-200">
                <BookOpen className="w-3 h-3 text-slate-300" />
                <span>{units.length} Units</span>
              </div>

              <div className="flex items-center gap-1 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-[#15243F] border border-[#233A63] text-[10px] sm:text-xs font-semibold text-slate-200">
                <FlaskConical className="w-3 h-3 text-slate-300" />
                <span>1 Lab</span>
              </div>

              <div className="flex items-center gap-1.5 px-2.5 py-0.5 sm:py-1 rounded-full bg-[#15243F] border border-[#233A63] text-[10px] sm:text-xs font-semibold text-slate-200">
                <BarChart3 className="w-3 h-3 text-slate-300" />
                <div className="w-10 sm:w-16 bg-[#0C1628] h-1.5 rounded-full overflow-hidden border border-[#1A2E4E]">
                  <div 
                    className="h-full bg-amber-400 rounded-full transition-all duration-500" 
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
                <span className="font-bold text-amber-300 font-mono">
                  {progressPercent}%
                </span>
              </div>
            </div>

            {/* Compact inline quote */}
            <p className="font-serif italic text-[11px] sm:text-xs text-slate-300/90 tracking-wide font-light pt-0.5 lg:hidden">
              &ldquo;Dream it... <span className="font-semibold text-amber-200">Code it... Achieve it...</span>&rdquo;
            </p>
          </div>

          {/* Right Quote on Desktop */}
          <div className="hidden lg:block flex-shrink-0 text-right px-3 py-1">
            <div className="relative inline-block">
              <span className="absolute -top-2 -right-2 text-amber-300 text-xs animate-pulse">✦</span>
              <p className="font-serif italic text-lg text-slate-200 tracking-wide font-light leading-snug drop-shadow">
                &ldquo;Dream it...<br />
                <span className="font-medium text-amber-200">Code it... Achieve it...</span>&rdquo;
              </p>
              <span className="absolute -bottom-1 -left-2 text-cyan-300 text-[10px]">✦</span>
            </div>
          </div>

        </div>
      </section>

      {/* =========================================================================
          2. TAB NAVIGATION BAR (All Units | Progress Overview | Achievements)
         ========================================================================= */}
      <div className="overflow-x-auto no-scrollbar scroll-smooth flex items-center gap-1.5 sm:gap-2 border-b border-slate-200/80 dark:border-navy-800/80 pb-2 w-full">
        {/* Tab 1: All Units */}
        <button
          onClick={() => setActiveTab('units')}
          className={`flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs font-bold transition-all whitespace-nowrap flex-shrink-0 ${
            activeTab === 'units'
              ? 'bg-[#0B1528] text-white shadow-md'
              : 'text-slate-600 dark:text-slate-300 hover:text-navy-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-navy-900'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>All Units</span>
        </button>

        {/* Tab 2: Progress Overview */}
        <button
          onClick={() => setActiveTab('overview')}
          className={`flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs font-bold transition-all whitespace-nowrap flex-shrink-0 ${
            activeTab === 'overview'
              ? 'bg-[#0B1528] text-white shadow-md'
              : 'text-slate-600 dark:text-slate-300 hover:text-navy-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-navy-900'
          }`}
        >
          <BarChart2 className="w-4 h-4" />
          <span>Progress Overview</span>
        </button>

        {/* Tab 3: Achievements */}
        <button
          onClick={() => setActiveTab('achievements')}
          className={`flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs font-bold transition-all whitespace-nowrap flex-shrink-0 ${
            activeTab === 'achievements'
              ? 'bg-[#0B1528] text-white shadow-md'
              : 'text-slate-600 dark:text-slate-300 hover:text-navy-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-navy-900'
          }`}
        >
          <Trophy className="w-4 h-4" />
          <span>Achievements</span>
        </button>
      </div>

      {/* =========================================================================
          3. ALL UNITS LIST (Page 1)
          Clicking any unit opens its dedicated full second page.
         ========================================================================= */}
      {activeTab === 'units' && (
        <div className="max-w-4xl mx-auto space-y-3.5 w-full">
          {units.map((unit, index) => {
            const isSelected = selectedUnitId === unit.id;
            const badgeStyle = unitBadgeColors[index % unitBadgeColors.length];
            
            // Progress metric
            const completedTopicsCount = unit.topics.filter(t => progress.completedTopicIds.includes(t.id)).length;
            const dynamicPercent = Math.round((completedTopicsCount / Math.max(unit.topics.length, 1)) * 100);
            const displayPercent = dynamicPercent;
            const isPassed = displayPercent === 100 || progress.completedUnitIds.includes(unit.id);

            return (
              <div
                key={unit.id}
                onClick={() => handleSelectUnit(unit.id)}
                className="relative p-3.5 sm:p-4.5 rounded-2xl border transition-all duration-200 cursor-pointer select-none bg-white dark:bg-[#0B1528] border-slate-200/90 dark:border-navy-800 hover:border-amber-400/50 hover:shadow-md hover:scale-[1.008] active:scale-[0.99] group"
              >
                <div className="flex items-center justify-between gap-2.5 sm:gap-3">
                  
                  {/* Left: Colored Circle Badge & Titles */}
                  <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0 flex-1">
                    {/* Circle Number Badge (Amber 1, Purple 2, Teal 3, Coral 4, Cyan 5) */}
                    <div className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center font-bold text-xs sm:text-sm flex-shrink-0 ${badgeStyle.bg} ${badgeStyle.text} shadow-xs`}>
                      {unit.unitNumber || (index + 1)}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <h4 className="font-bold text-[10px] sm:text-xs uppercase tracking-wider text-slate-400">
                          Unit {unit.unitNumber || (index + 1)}
                        </h4>
                        <span className="text-[10px] text-teal-600 dark:text-teal-400 font-semibold">
                          • Tap to open
                        </span>
                      </div>
                      <p className="font-bold text-xs sm:text-sm leading-snug line-clamp-1 sm:line-clamp-2 text-navy-900 dark:text-slate-100 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                        {unit.title.replace(/^Unit\s*\d+[\s–—:]*/i, '')}
                      </p>
                    </div>
                  </div>

                  {/* Right: Progress percentage / checkmark + New Tab + Chevron */}
                  <div className="flex items-center gap-1.5 sm:gap-2.5 flex-shrink-0">
                    {/* Progress bar + percentage */}
                    <div className="flex items-center gap-1.5 sm:gap-2">
                      <div className="w-10 sm:w-16 bg-slate-200 dark:bg-navy-800 h-1.5 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${badgeStyle.bar}`}
                          style={{ width: `${displayPercent}%` }}
                        />
                      </div>
                      <span className="text-[11px] sm:text-xs font-mono font-bold text-slate-600 dark:text-slate-300">
                        {displayPercent}%
                      </span>
                    </div>

                    {/* Checkmark circle if completed */}
                    {isPassed && (
                      <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 flex items-center justify-center text-[9px] sm:text-[10px] font-bold">
                        ✓
                      </div>
                    )}

                    {/* Explicit Open in New Tab Button */}
                    <button
                      title="Open Unit in new tab"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleOpenUnitInNewTab(unit.id);
                      }}
                      className="p-1 sm:p-1.5 rounded-lg text-slate-400 hover:text-teal-600 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>

                    {/* Right Chevron */}
                    <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-teal-600 group-hover:translate-x-0.5 transition-all" />
                  </div>

                </div>
              </div>
            );
          })}

          {/* Learning Streak Widget */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-[#FFF5E6] to-[#FFF0D9] dark:from-[#18253D] dark:to-[#141F33] border border-[#FDE3B8] dark:border-amber-500/20 shadow-soft-sm flex items-center justify-between gap-3 cursor-pointer group hover:shadow-md transition-all">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-amber-400 text-navy-950 flex items-center justify-center font-bold text-lg shadow-sm flex-shrink-0">
                🏆
              </div>
              <div>
                <h4 className="font-extrabold text-xs text-navy-950 dark:text-white leading-tight">
                  You&apos;re on a <span className="text-amber-600 dark:text-amber-400">7 Day Learning Streak! 🔥</span>
                </h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  Keep it up!
                </p>
              </div>
            </div>

            <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
          </div>

          {/* Quick Game Quest Button */}
          {courseId === 'c' ? (
            <button
              onClick={() => onNavigate('c-game')}
              className="w-full p-3.5 rounded-2xl bg-gradient-to-r from-teal-500/10 to-teal-500/5 hover:from-teal-500/20 hover:to-teal-500/10 border border-teal-500/30 text-teal-700 dark:text-teal-300 text-xs font-bold flex items-center justify-between transition-all"
            >
              <div className="flex items-center gap-2.5">
                <span className="text-base">🎮</span>
                <span>Interactive C Game (25 Step Journey)</span>
              </div>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={() => onNavigate('cpp-game')}
              className="w-full p-3.5 rounded-2xl bg-gradient-to-r from-purple-500/10 to-purple-500/5 hover:from-purple-500/20 hover:to-purple-500/10 border border-purple-500/30 text-purple-700 dark:text-purple-300 text-xs font-bold flex items-center justify-between transition-all"
            >
              <div className="flex items-center gap-2.5">
                <span className="text-base">🎮</span>
                <span>Interactive C++ Citadel Game (25 Step Journey)</span>
              </div>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}

        </div>
      )}

      {/* =========================================================================
          4. PROGRESS OVERVIEW TAB
         ========================================================================= */}
      {activeTab === 'overview' && (
        <div className="bg-white dark:bg-[#0B1528] rounded-3xl p-6 sm:p-8 border border-slate-200/90 dark:border-navy-800 shadow-soft space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold text-navy-950 dark:text-white">
                Curriculum Progression Matrix
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Detailed view of completed topics, stages, and unit masteries across {course.title}.
              </p>
            </div>
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300">
              {progressPercent}% Complete
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {units.map((unit, idx) => {
              const comp = unit.topics.filter(t => progress.completedTopicIds.includes(t.id)).length;
              const pct = unit.topics.length > 0 ? Math.round((comp / unit.topics.length) * 100) : 0;
              return (
                <div key={unit.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-navy-900 border border-slate-200 dark:border-navy-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-400">Unit {idx + 1}</span>
                    <span className="text-xs font-bold text-teal-600 dark:text-teal-400">{pct}%</span>
                  </div>
                  <h4 className="font-bold text-sm text-navy-900 dark:text-slate-100 truncate">
                    {unit.title.replace(/^Unit\s*\d+[\s–—:]*/i, '')}
                  </h4>
                  <div className="w-full bg-slate-200 dark:bg-navy-800 h-1.5 rounded-full overflow-hidden">
                    <div className="h-full bg-teal-500 rounded-full" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* =========================================================================
          5. ACHIEVEMENTS TAB
         ========================================================================= */}
      {activeTab === 'achievements' && (
        <div className="bg-white dark:bg-[#0B1528] rounded-3xl p-6 sm:p-8 border border-slate-200/90 dark:border-navy-800 shadow-soft space-y-6">
          <div>
            <h3 className="text-xl font-bold text-navy-950 dark:text-white">
              Student Badges & Achievements
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Badges unlocked through stage completions, problem-solving, and streak persistence.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-5 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/40 flex items-center gap-4">
              <div className="text-3xl">🔥</div>
              <div>
                <h4 className="font-bold text-sm text-navy-900 dark:text-amber-200">7-Day Streak</h4>
                <p className="text-xs text-slate-500">Studied 7 consecutive days</p>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-teal-50 dark:bg-teal-950/30 border border-teal-200 dark:border-teal-800/40 flex items-center gap-4">
              <div className="text-3xl">🎓</div>
              <div>
                <h4 className="font-bold text-sm text-navy-900 dark:text-teal-200">Unit 1 Master</h4>
                <p className="text-xs text-slate-500">Completed all Unit 1 stages</p>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800/40 flex items-center gap-4">
              <div className="text-3xl">⚡</div>
              <div>
                <h4 className="font-bold text-sm text-navy-900 dark:text-purple-200">Algorithm Ace</h4>
                <p className="text-xs text-slate-500">Solved flowchart & pseudocode</p>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800/40 flex items-center gap-4">
              <div className="text-3xl">💻</div>
              <div>
                <h4 className="font-bold text-sm text-navy-900 dark:text-blue-200">Compiler Pioneer</h4>
                <p className="text-xs text-slate-500">Ran your first C execution</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          6. INTERACTIVE STAGE LESSON MODAL READER
         ========================================================================= */}
      {activeStageData && (
        <StageModalReader
          stage={activeStageData.stage}
          allStages={activeStageData.allTopicStages}
          courseId={courseId}
          userId={userId}
          onClose={() =>
            navigate(
              {
                ...location,
                stageId: undefined,
                stageTopicId: undefined,
                stageTab: undefined,
              },
              { preserveScroll: true }
            )
          }
          onNavigateToStepLearn={() => {
            onNavigate('step-learn');
          }}
          onNavigateStage={(nextStage) => {
            navigate(
              {
                ...location,
                stageId: nextStage.id,
                stageTopicId: nextStage.topicId,
                stageTab: 'concept',
              },
              { preserveScroll: true }
            );
          }}
          onProgressUpdated={() => {
            setRefreshKey(prev => prev + 1);
          }}
        />
      )}

    </div>
  );
};
