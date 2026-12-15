import React, { useState, useRef, useEffect } from 'react';
import { db } from '@/services/db';
import { useAuth } from '@/context/AuthContext';
import { useProgress } from '@/context/ProgressContext';
import { useNavigation } from '@/context/NavigationContext';
import { CodeEditor } from '@/components/code-editor/CodeEditor';
import { BackButton } from '@/components/common/BackButton';
import { PracticalProgram, CourseId, ExecutionResult } from '@/types';
import confetti from 'canvas-confetti';
import { 
  Terminal, Search, CheckCircle2, HelpCircle, Lightbulb, Eye, EyeOff,
  FileCode2, Eraser, RotateCcw, AlertTriangle, Check, Sparkles, PanelLeftClose, PanelLeftOpen
} from 'lucide-react';

function buildStarterTemplate(program: PracticalProgram): string {
  if (program.starterCode && program.starterCode.trim()) {
    return program.starterCode;
  }
  const safeInputHint =
    program.sampleInput && !program.sampleInput.toLowerCase().includes('none')
      ? `\n    // Sample Input values to work with: ${program.sampleInput}`
      : '';
  if (program.courseId === 'cpp') {
    return `#include <iostream>\nusing namespace std;\n\nint main() {\n    // Practical: ${program.title}${safeInputHint}\n    // Follow the Step-by-Step Writing Guide above and write your C++ code here:\n\n    return 0;\n}`;
  }
  return `#include <stdio.h>\n\nint main() {\n    // Practical: ${program.title}${safeInputHint}\n    // Follow the Step-by-Step Writing Guide above and write your C code here:\n\n    return 0;\n}`;
}

function normalizeConsoleOutput(raw: string): string {
  return raw
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.trimEnd())
    .join('\n')
    .trim();
}

interface PracticalLabProps {
  initialCourseId?: CourseId;
  onNavigate: (route: string) => void;
}

export const PracticalLab: React.FC<PracticalLabProps> = ({
  initialCourseId = 'c',
}) => {
  const { location, navigate, replaceLocation, getPageState, setPageState } = useNavigation();
  const courseFilter: CourseId = location.courseId || initialCourseId;

  const [selectedCategory, setSelectedCategory] = useState<string>(() =>
    getPageState<string>(`practical_cat_${courseFilter}`, 'All')
  );
  const [searchQuery, setSearchQuery] = useState<string>(() =>
    getPageState<string>(`practical_search_${courseFilter}`, '')
  );
  const directoryRef = useRef<HTMLDivElement>(null);
  const editorCardRef = useRef<HTMLDivElement>(null);

  const { currentUser } = useAuth();
  const { cProgress, cppProgress, togglePracticalCompletion } = useProgress();
  const userId = currentUser?.id || 'guest';

  const allPracticals = db.getPracticals(courseFilter);
  const categories = ['All', ...Array.from(new Set(allPracticals.map(p => p.category)))];

  // Filtered practical list
  const filteredPracticals = allPracticals.filter(p => {
    const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch = searchQuery.trim() === '' || 
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.problemStatement.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.keyConcepts.some(k => k.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCat && matchesSearch;
  });

  const activeProgramId = location.programId || filteredPracticals[0]?.id || allPracticals[0]?.id || '';

  const activeProgram: PracticalProgram | undefined = 
    filteredPracticals.find(p => p.id === activeProgramId) || filteredPracticals[0] || allPracticals[0];

  const [editorSeedCode, setEditorSeedCode] = useState<string>('');
  const [editorSessionKey, setEditorSessionKey] = useState<number>(0);
  const [showSolution, setShowSolution] = useState<boolean>(false);
  const [showDirectory, setShowDirectory] = useState<boolean>(true);
  const [checkedSteps, setCheckedSteps] = useState<Record<number, boolean>>({});
  const [verificationState, setVerificationState] = useState<{
    status: 'passed' | 'mismatch' | 'error';
    actualOutput: string;
    expectedOutput: string;
  } | null>(null);

  const draftStorageKey = activeProgram ? `codeverse_practical_draft_${userId}_${activeProgram.id}` : '';

  useEffect(() => {
    if (!activeProgram) return;
    let savedDraft = '';
    try {
      savedDraft = localStorage.getItem(`codeverse_practical_draft_${userId}_${activeProgram.id}`) || '';
    } catch {
      savedDraft = '';
    }
    setEditorSeedCode(savedDraft || buildStarterTemplate(activeProgram));
    setEditorSessionKey((k) => k + 1);
    setShowSolution(false);
    setCheckedSteps({});
    setVerificationState(null);
  }, [activeProgram?.id, userId]);

  const handleLoadTemplate = (mode: 'starter' | 'blank' | 'solution') => {
    if (!activeProgram) return;
    const nextCode =
      mode === 'blank'
        ? ''
        : mode === 'solution'
          ? activeProgram.sourceCode
          : buildStarterTemplate(activeProgram);
    setEditorSeedCode(nextCode);
    setEditorSessionKey((k) => k + 1);
    setVerificationState(null);
    if (draftStorageKey) {
      try {
        localStorage.setItem(draftStorageKey, nextCode);
      } catch {
        // ignore storage quota errors
      }
    }
  };

  const handleCodeChange = (nextCode: string) => {
    if (!draftStorageKey) return;
    try {
      localStorage.setItem(draftStorageKey, nextCode);
    } catch {
      // ignore
    }
  };

  const handleExecutionResult = (result: ExecutionResult) => {
    if (!activeProgram) return;
    if (result.exitCode !== 0 || result.stderr) {
      setVerificationState({
        status: 'error',
        actualOutput: result.stderr || result.stdout || 'Program exited with errors.',
        expectedOutput: activeProgram.expectedOutput,
      });
      return;
    }

    const normalizedActual = normalizeConsoleOutput(result.stdout || '');
    const normalizedExpected = normalizeConsoleOutput(activeProgram.expectedOutput || '');

    if (normalizedExpected && normalizedActual === normalizedExpected) {
      setVerificationState({
        status: 'passed',
        actualOutput: result.stdout || '',
        expectedOutput: activeProgram.expectedOutput,
      });
      confetti({ particleCount: 70, spread: 65, origin: { y: 0.65 } });
      if (!isCompleted) {
        togglePracticalCompletion(courseFilter, activeProgram.id);
      }
    } else {
      setVerificationState({
        status: 'mismatch',
        actualOutput: result.stdout || '(no output)',
        expectedOutput: activeProgram.expectedOutput,
      });
    }
  };

  const handleSelectProgram = (programId: string) => {
    if (!location.programId) {
      // Opening practical code from the practical section -> push so Back returns to the practical section
      navigate({ page: 'practical-lab', courseId: courseFilter, programId }, { preserveScroll: true });
    } else {
      replaceLocation({ page: 'practical-lab', courseId: courseFilter, programId }, { preserveScroll: true });
    }
    if (window.innerWidth < 1024 && editorCardRef.current) {
      requestAnimationFrame(() => {
        editorCardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  };

  const handleBackToPracticals = () => {
    navigate({ page: 'practical-lab', courseId: courseFilter }, { preserveScroll: true });
    if (directoryRef.current) {
      requestAnimationFrame(() => {
        directoryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  };

  const handleSwitchCourse = (nextCourse: CourseId) => {
    setSelectedCategory('All');
    setPageState(`practical_cat_${nextCourse}`, 'All');
    navigate({ page: 'practical-lab', courseId: nextCourse });
  };

  const currentProgress = courseFilter === 'c' ? cProgress : cppProgress;
  const isCompleted = activeProgram ? currentProgress.completedPracticalIds.includes(activeProgram.id) : false;

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-4 pb-28 sm:py-6 sm:pb-24 space-y-4 animate-in fade-in duration-200">
      
      {/* Compact Header & Course Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-navy-100 dark:border-navy-800">
        <div className="flex items-center gap-3 min-w-0">
          <BackButton contextText={`${courseFilter.toUpperCase()} Lab`} />
          <div className="min-w-0">
            <h1 className="text-lg sm:text-2xl font-extrabold text-navy-900 dark:text-white truncate">
              Practical Coding Lab
            </h1>
            <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 hidden sm:block">
              Write code with step-by-step guidance, run live GCC, and verify expected output.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {(() => {
            const cTotal = db.getPracticals('c').length;
            const cppTotal = db.getPracticals('cpp').length;
            const cDone = cProgress.completedPracticalIds.length;
            const cppDone = cppProgress.completedPracticalIds.length;
            const trackTotal = courseFilter === 'c' ? cTotal : cppTotal;
            const trackDone = courseFilter === 'c' ? cDone : cppDone;
            const trackPct = trackTotal > 0 ? Math.round((trackDone / trackTotal) * 100) : 0;
            return (
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-700 text-xs">
                <span className="font-bold text-navy-900 dark:text-white">
                  {courseFilter === 'c' ? 'C' : 'C++'} Done:{' '}
                  <span className="text-emerald-600 dark:text-emerald-400">
                    {trackDone}/{trackTotal}
                  </span>
                </span>
                <div className="w-16 h-1.5 rounded-full bg-slate-200 dark:bg-navy-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-emerald-500 transition-all"
                    style={{ width: `${trackPct}%` }}
                  />
                </div>
                <span className="text-[10px] font-mono text-slate-400">
                  ({cDone + cppDone}/{cTotal + cppTotal} Total)
                </span>
              </div>
            );
          })()}

          <button
            type="button"
            onClick={() => setShowDirectory((prev) => !prev)}
            className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-700 text-xs font-semibold text-navy-800 dark:text-slate-200 hover:border-teal-500 transition-colors"
            title={showDirectory ? 'Collapse program list for wider IDE' : 'Show program list'}
          >
            {showDirectory ? <PanelLeftClose className="w-3.5 h-3.5" /> : <PanelLeftOpen className="w-3.5 h-3.5" />}
            <span>{showDirectory ? 'Hide List' : `Programs (${filteredPracticals.length})`}</span>
          </button>

          <div className="flex p-1 rounded-xl bg-ivory-100 dark:bg-navy-900 border border-navy-100 dark:border-navy-800 gap-1">
            <button
              onClick={() => handleSwitchCourse('c')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                courseFilter === 'c'
                  ? 'bg-teal-500 text-navy-950 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-navy-900 dark:hover:text-white'
              }`}
            >
              C Lab
            </button>
            <button
              onClick={() => handleSwitchCourse('cpp')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                courseFilter === 'cpp'
                  ? 'bg-coral-500 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-navy-900 dark:hover:text-white'
              }`}
            >
              C++ Lab
            </button>
          </div>
        </div>
      </div>

      {/* Search and Category Filter Bar (Fixed width search + clean scrollable categories) */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
        <div className="relative w-full md:w-72 flex-shrink-0">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => {
              setSearchQuery(e.target.value);
              setPageState(`practical_search_${courseFilter}`, e.target.value);
            }}
            placeholder={`Search ${courseFilter.toUpperCase()} practicals...`}
            className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-700 text-navy-900 dark:text-white outline-none focus:border-teal-500"
          />
        </div>

        <div className="flex-1 min-w-0 flex items-center gap-1.5 overflow-x-auto pb-1">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                setPageState(`practical_cat_${courseFilter}`, cat);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap flex-shrink-0 transition-colors ${
                selectedCategory === cat
                  ? 'bg-navy-900 dark:bg-teal-500 text-white dark:text-navy-950 font-bold'
                  : 'bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Main Lab Layout: Programs Directory + IDE Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        
        {/* Left: Program Directory */}
        {showDirectory && (
          <div ref={directoryRef} className="lg:col-span-3 bg-white dark:bg-navy-900 rounded-2xl border border-navy-100 dark:border-navy-800 p-3 shadow-soft max-h-[42vh] lg:max-h-[78vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-2 mb-2 border-b border-navy-100 dark:border-navy-800 text-xs">
              <span className="font-bold text-navy-900 dark:text-white">Practicals ({filteredPracticals.length})</span>
              <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                {currentProgress.completedPracticalIds.length} Done
              </span>
            </div>

            <div className="space-y-1">
              {filteredPracticals.map((pr) => {
                const done = currentProgress.completedPracticalIds.includes(pr.id);
                const isSelected = pr.id === activeProgram?.id;

                return (
                  <button
                    key={pr.id}
                    onClick={() => handleSelectProgram(pr.id)}
                    className={`w-full text-left p-2.5 rounded-xl transition-all flex items-start gap-2 text-xs ${
                      isSelected
                        ? 'bg-teal-50 dark:bg-teal-950/60 text-teal-900 dark:text-teal-200 font-semibold border border-teal-200 dark:border-teal-800 shadow-sm'
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-navy-800 border border-transparent'
                    }`}
                  >
                    {done ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                    ) : (
                      <Terminal className="w-4 h-4 text-slate-400 flex-shrink-0 mt-0.5" />
                    )}
                    <div className="flex-1 min-w-0">
                      <span className="text-[9px] uppercase font-bold text-slate-400 block tracking-wider">
                        {pr.category} • {pr.difficulty}
                      </span>
                      <h4 className="font-bold truncate mt-0.5">{pr.title}</h4>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Right: Active IDE & Guided Workspace */}
        {activeProgram ? (
          <div ref={editorCardRef} className={`${showDirectory ? 'lg:col-span-9' : 'lg:col-span-12'} space-y-4`}>
            
            {/* Compact Task Banner */}
            <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-navy-900 border border-navy-100 dark:border-navy-800 shadow-soft">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1 flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {location.programId && (
                      <BackButton
                        label="All Practicals"
                        variant="subtle"
                        onClick={handleBackToPracticals}
                      />
                    )}
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-navy-100 dark:bg-navy-800 text-navy-800 dark:text-slate-300">
                      {activeProgram.category}
                    </span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      activeProgram.difficulty === 'Beginner' ? 'bg-emerald-100 text-emerald-700' :
                      activeProgram.difficulty === 'Intermediate' ? 'bg-amber-100 text-amber-700' : 'bg-rose-100 text-rose-700'
                    }`}>
                      {activeProgram.difficulty}
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-teal-100 dark:bg-teal-950 text-teal-700 dark:text-teal-300">
                      Write Code Yourself
                    </span>
                  </div>

                  <h2 className="text-lg sm:text-xl font-extrabold text-navy-900 dark:text-white">
                    {activeProgram.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {activeProgram.problemStatement}
                  </p>
                </div>

                {isCompleted ? (
                  <div className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold bg-emerald-500 text-white shadow-sm flex-shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Completed</span>
                  </div>
                ) : (
                  <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-bold bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800/60 flex-shrink-0">
                    <Terminal className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                    <span>Match Output to Complete</span>
                  </div>
                )}
              </div>
            </div>

            {/* Side-by-Side IDE Grid: Code Editor First (always visible immediately!) + Guide & Target Output */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
              {/* Left 7 cols: Practice Controls + CodeEditor + Verification */}
              <div className="xl:col-span-7 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 rounded-2xl bg-white dark:bg-navy-900 border border-navy-100 dark:border-navy-800 shadow-soft-sm text-xs">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="font-bold text-navy-900 dark:text-white flex items-center gap-1 mr-1">
                      <FileCode2 className="w-4 h-4 text-teal-500" />
                      <span>Editor</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => handleLoadTemplate('starter')}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-navy-800 hover:bg-teal-50 dark:hover:bg-navy-700 text-slate-700 dark:text-slate-200 font-semibold transition-colors"
                      title="Reset editor to guided starter skeleton"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Starter</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleLoadTemplate('blank')}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-navy-800 hover:bg-slate-200 dark:hover:bg-navy-700 text-slate-700 dark:text-slate-200 font-semibold transition-colors"
                      title="Start writing from a completely blank file"
                    >
                      <Eraser className="w-3 h-3" />
                      <span>Blank</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowSolution((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-amber-50 dark:bg-amber-950/40 hover:bg-amber-100 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800/60 font-bold transition-colors"
                  >
                    {showSolution ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    <span>{showSolution ? 'Hide Solution' : 'View Solution'}</span>
                  </button>
                </div>

                <CodeEditor
                  key={`${activeProgram.id}-${editorSessionKey}`}
                  initialCode={editorSeedCode}
                  language={courseFilter}
                  title={activeProgram.title}
                  defaultStdin={activeProgram.sampleInput.includes('(None') ? '' : activeProgram.sampleInput}
                  disablePaste={true}
                  allowCopy={false}
                  onCodeChange={handleCodeChange}
                  onExecutionResult={handleExecutionResult}
                />

                {verificationState && (
                  <div
                    className={`p-4 rounded-2xl border text-xs space-y-2 ${
                      verificationState.status === 'passed'
                        ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200'
                        : verificationState.status === 'mismatch'
                          ? 'bg-amber-50 dark:bg-amber-950/30 border-amber-300 dark:border-amber-700 text-amber-900 dark:text-amber-200'
                          : 'bg-rose-50 dark:bg-rose-950/30 border-rose-300 dark:border-rose-700 text-rose-900 dark:text-rose-200'
                    }`}
                  >
                    <div className="flex items-center gap-2 font-extrabold text-sm">
                      {verificationState.status === 'passed' ? (
                        <>
                          <Sparkles className="w-4 h-4 text-emerald-500" />
                          <span>Practical Passed! Your output matches the expected output.</span>
                        </>
                      ) : verificationState.status === 'mismatch' ? (
                        <>
                          <AlertTriangle className="w-4 h-4 text-amber-500" />
                          <span>Compiled, but output does not match yet — check spelling or newline (\n).</span>
                        </>
                      ) : (
                        <>
                          <AlertTriangle className="w-4 h-4 text-rose-500" />
                          <span>Fix the error above using the Step-by-Step Guide and run again.</span>
                        </>
                      )}
                    </div>

                    {verificationState.status === 'mismatch' && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                        <div>
                          <span className="text-[10px] font-bold uppercase opacity-75">Your Output</span>
                          <pre className="mt-1 p-2.5 rounded-xl bg-navy-950 text-amber-300 font-mono text-[11px] whitespace-pre-wrap">
                            {verificationState.actualOutput}
                          </pre>
                        </div>
                        <div>
                          <span className="text-[10px] font-bold uppercase opacity-75">Expected Output</span>
                          <pre className="mt-1 p-2.5 rounded-xl bg-navy-950 text-emerald-400 font-mono text-[11px] whitespace-pre-wrap">
                            {verificationState.expectedOutput}
                          </pre>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {showSolution && (
                  <div className="p-4 rounded-2xl bg-amber-50/70 dark:bg-navy-900 border border-amber-200 dark:border-amber-800/60 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs font-extrabold text-amber-900 dark:text-amber-300">
                        <Lightbulb className="w-4 h-4 text-amber-500" />
                        <span>Reference Solution (Read-only — type it yourself above)</span>
                      </div>
                    </div>
                    <pre
                      onCopy={(e) => e.preventDefault()}
                      className="select-none p-3.5 rounded-xl bg-navy-950 text-emerald-300 font-mono text-xs overflow-x-auto border border-navy-800 leading-relaxed"
                    >
                      {activeProgram.sourceCode}
                    </pre>
                  </div>
                )}
              </div>

              {/* Right 5 cols: Target Output + Step-by-Step Guide */}
              <div className="xl:col-span-5 space-y-4">
                <div className="p-4 rounded-2xl bg-white dark:bg-navy-900 border border-navy-100 dark:border-navy-800 shadow-soft space-y-3">
                  <div className="flex items-center gap-2 text-navy-900 dark:text-white font-bold text-xs uppercase tracking-wider">
                    <Terminal className="w-4 h-4 text-coral-500" />
                    <span>Target Input &amp; Expected Output</span>
                  </div>

                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-semibold">Sample Input:</span>
                    <pre className="p-2 bg-ivory-100 dark:bg-navy-950 rounded-lg text-xs font-mono text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-navy-800 mt-1">
                      {activeProgram.sampleInput}
                    </pre>
                  </div>

                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-semibold">Your Program Must Print:</span>
                    <pre className="p-2.5 bg-navy-950 text-emerald-400 rounded-lg text-xs font-mono overflow-x-auto border border-navy-800 mt-1 whitespace-pre-wrap">
                      {activeProgram.expectedOutput}
                    </pre>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-white dark:bg-navy-900 border border-navy-100 dark:border-navy-800 shadow-soft space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-navy-900 dark:text-white font-bold text-xs uppercase tracking-wider">
                      <HelpCircle className="w-4 h-4 text-teal-500" />
                      <span>Step-by-Step Writing Guide</span>
                    </div>
                    <span className="text-[10px] font-semibold text-slate-400">
                      Tap to check off
                    </span>
                  </div>
                  <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
                    {activeProgram.explanation.map((step, idx) => {
                      const isStepDone = Boolean(checkedSteps[idx]);
                      return (
                        <li key={idx}>
                          <button
                            type="button"
                            onClick={() =>
                              setCheckedSteps((prev) => ({ ...prev, [idx]: !prev[idx] }))
                            }
                            className={`w-full text-left flex items-start gap-2.5 p-2 rounded-xl border transition-colors ${
                              isStepDone
                                ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800/60 text-emerald-900 dark:text-emerald-200'
                                : 'bg-slate-50/70 dark:bg-navy-950/50 border-slate-100 dark:border-navy-800 hover:border-teal-300'
                            }`}
                          >
                            <span
                              className={`w-5 h-5 rounded-full font-bold text-[10px] flex items-center justify-center flex-shrink-0 mt-0.5 ${
                                isStepDone
                                  ? 'bg-emerald-500 text-white'
                                  : 'bg-teal-100 dark:bg-teal-950 text-teal-700 dark:text-teal-400'
                              }`}
                            >
                              {isStepDone ? <Check className="w-3 h-3" /> : idx + 1}
                            </span>
                            <span className={isStepDone ? 'line-through opacity-80' : ''}>
                              {step}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>

                  <div className="pt-2 border-t border-slate-100 dark:border-navy-800 flex flex-wrap gap-1.5">
                    {activeProgram.keyConcepts.map((k, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded-lg bg-ivory-100 dark:bg-navy-950 text-slate-600 dark:text-slate-300 text-[10px] font-mono border border-slate-200 dark:border-navy-800"
                      >
                        #{k}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

          </div>
        ) : (
          <div className="lg:col-span-8 p-12 text-center text-slate-400">
            No practical programs match your search or filter query.
          </div>
        )}

      </div>

    </div>
  );
};
