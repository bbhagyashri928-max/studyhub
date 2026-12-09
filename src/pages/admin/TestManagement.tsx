import React, { useState, useEffect, useCallback } from 'react';
import { ScheduledTest, ScheduledTestQuestion, TestAdminSubmissionRow } from '@/types';
import { backendApi } from '@/services/backendApi';
import { useBackInterceptor } from '@/context/NavigationContext';
import { BackButton } from '@/components/common/BackButton';
import {
  ClipboardCheck,
  Plus,
  Trash2,
  Clock,
  Calendar,
  Edit3,
  Users,
  CheckCircle2,
  AlertCircle,
  PauseCircle,
  PlayCircle,
  X,
  Award,
  Sparkles,
  ArrowLeft,
} from 'lucide-react';

const DIVISION_OPTIONS = ['all', 'Div A', 'Div B', 'Div C', 'Div D', 'Div E', 'Div F', 'Div G', 'Div H'];

function toLocalDateTimeInput(isoString: string): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '';
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(
    date.getHours()
  )}:${pad(date.getMinutes())}`;
}

function createEmptyQuestion(index: number): ScheduledTestQuestion {
  return {
    id: `tq-${Date.now()}-${index}-${Math.random().toString(36).slice(2, 6)}`,
    question: '',
    options: ['', '', '', ''],
    correctIndex: 0,
    marks: 1,
    explanation: '',
  };
}

function formatDateTime(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}

export const TestManagement: React.FC = () => {
  const [tests, setTests] = useState<ScheduledTest[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [toast, setToast] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Builder state
  const [isBuilderOpen, setIsBuilderOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | undefined>(undefined);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [targetDivision, setTargetDivision] = useState('all');
  const [startsAtInput, setStartsAtInput] = useState('');
  const [endsAtInput, setEndsAtInput] = useState('');
  const [durationMinutes, setDurationMinutes] = useState<string>('');
  const [isActive, setIsActive] = useState(true);
  const [questions, setQuestions] = useState<ScheduledTestQuestion[]>([createEmptyQuestion(1)]);
  const [formError, setFormError] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  // Submissions viewer modal
  const [viewingTest, setViewingTest] = useState<ScheduledTest | null>(null);
  const [submissions, setSubmissions] = useState<TestAdminSubmissionRow[]>([]);
  const [loadingSubs, setLoadingSubs] = useState(false);

  useBackInterceptor(isBuilderOpen, () => setIsBuilderOpen(false));
  useBackInterceptor(Boolean(viewingTest), () => setViewingTest(null));

  const showToast = (type: 'success' | 'error', text: string) => {
    setToast({ type, text });
    setTimeout(() => setToast(null), 4000);
  };

  const loadTests = useCallback(async () => {
    try {
      const list = await backendApi.adminListTests();
      setTests(list);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTests();
  }, [loadTests]);

  const applyQuickSchedule = (minutes: number, syncDuration = true) => {
    const now = new Date();
    const end = new Date(now.getTime() + minutes * 60 * 1000);
    setStartsAtInput(toLocalDateTimeInput(now.toISOString()));
    setEndsAtInput(toLocalDateTimeInput(end.toISOString()));
    if (syncDuration) {
      setDurationMinutes(String(minutes));
    }
  };

  const openCreateBuilder = () => {
    setEditingId(undefined);
    setTitle('');
    setDescription('');
    setTargetDivision('all');
    applyQuickSchedule(30, false);
    setDurationMinutes('');
    setIsActive(true);
    setQuestions([createEmptyQuestion(1)]);
    setFormError('');
    setIsBuilderOpen(true);
  };

  const openEditBuilder = (test: ScheduledTest) => {
    setEditingId(test.id);
    setTitle(test.title);
    setDescription(test.description || '');
    setTargetDivision(test.targetDivision || 'all');
    setStartsAtInput(toLocalDateTimeInput(test.startsAt));
    setEndsAtInput(toLocalDateTimeInput(test.endsAt));
    setDurationMinutes(test.durationMinutes ? String(test.durationMinutes) : '');
    setIsActive(test.isActive);
    setQuestions(
      test.questions.length > 0
        ? test.questions.map((q) => ({
            ...q,
            options: [...q.options],
            correctIndex: q.correctIndex ?? 0,
            marks: q.marks || 1,
            explanation: q.explanation || '',
          }))
        : [createEmptyQuestion(1)]
    );
    setFormError('');
    setIsBuilderOpen(true);
  };

  const updateQuestion = (idx: number, patch: Partial<ScheduledTestQuestion>) => {
    setQuestions((prev) => prev.map((q, i) => (i === idx ? { ...q, ...patch } : q)));
  };

  const updateOptionText = (qIdx: number, optIdx: number, value: string) => {
    setQuestions((prev) =>
      prev.map((q, i) => {
        if (i !== qIdx) return q;
        const nextOpts = [...q.options];
        nextOpts[optIdx] = value;
        return { ...q, options: nextOpts };
      })
    );
  };

  const addOption = (qIdx: number) => {
    setQuestions((prev) =>
      prev.map((q, i) => (i === qIdx ? { ...q, options: [...q.options, ''] } : q))
    );
  };

  const removeOption = (qIdx: number, optIdx: number) => {
    setQuestions((prev) =>
      prev.map((q, i) => {
        if (i !== qIdx || q.options.length <= 2) return q;
        const nextOpts = q.options.filter((_, idx) => idx !== optIdx);
        let nextCorrect = q.correctIndex ?? 0;
        if (optIdx === nextCorrect) nextCorrect = 0;
        else if (optIdx < nextCorrect) nextCorrect = Math.max(0, nextCorrect - 1);
        return { ...q, options: nextOpts, correctIndex: nextCorrect };
      })
    );
  };

  const handleSaveTest = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    const cleanTitle = title.trim();
    if (!cleanTitle) {
      setFormError('Please enter a test title.');
      return;
    }

    const startDate = new Date(startsAtInput);
    const endDate = new Date(endsAtInput);
    if (Number.isNaN(startDate.getTime()) || Number.isNaN(endDate.getTime())) {
      setFormError('Please set valid start and end date/time values.');
      return;
    }
    if (endDate.getTime() <= startDate.getTime()) {
      setFormError('End date/time must be after start date/time.');
      return;
    }

    const parsedDuration = Number(durationMinutes);
    if (!durationMinutes.trim() || !Number.isFinite(parsedDuration) || parsedDuration < 1 || parsedDuration > 240) {
      setFormError('Please enter an attempt timer between 1 and 240 minutes.');
      return;
    }

    const cleanedQuestions: ScheduledTestQuestion[] = [];
    for (let i = 0; i < questions.length; i += 1) {
      const q = questions[i];
      const qText = q.question.trim();
      const opts = q.options.map((o) => o.trim()).filter(Boolean);
      if (!qText || opts.length < 2) {
        setFormError(`Question ${i + 1} needs a question prompt and at least 2 filled options.`);
        return;
      }
      const correctIdx = Math.min(opts.length - 1, Math.max(0, Number(q.correctIndex ?? 0)));
      cleanedQuestions.push({
        id: q.id || `tq-${Date.now()}-${i}`,
        question: qText,
        options: opts,
        correctIndex: correctIdx,
        marks: Math.max(1, Number(q.marks || 1)),
        explanation: (q.explanation || '').trim(),
      });
    }

    setIsSaving(true);
    try {
      const res = await backendApi.adminSaveTest({
        id: editingId,
        title: cleanTitle,
        description: description.trim(),
        targetDivision,
        questions: cleanedQuestions,
        startsAt: startDate.toISOString(),
        endsAt: endDate.toISOString(),
        durationMinutes: Math.min(240, Math.max(1, Math.round(parsedDuration))),
        isActive,
      });

      if (!res.ok) {
        setFormError(res.message || 'Unable to save test.');
        return;
      }

      setIsBuilderOpen(false);
      showToast('success', res.message || 'Test saved successfully!');
      await loadTests();
    } finally {
      setIsSaving(false);
    }
  };

  const handleToggleActive = async (test: ScheduledTest) => {
    const res = await backendApi.adminSaveTest({
      id: test.id,
      title: test.title,
      description: test.description,
      targetDivision: test.targetDivision,
      questions: test.questions,
      startsAt: test.startsAt,
      endsAt: test.endsAt,
      durationMinutes: test.durationMinutes,
      isActive: !test.isActive,
    });
    if (res.ok) {
      showToast('success', !test.isActive ? 'Test activated.' : 'Test paused.');
      await loadTests();
    } else {
      showToast('error', res.message || 'Failed to update test.');
    }
  };

  const handleDeleteTest = async (test: ScheduledTest) => {
    if (!window.confirm(`Delete test "${test.title}" and its student score records?`)) return;
    const res = await backendApi.adminDeleteTest(test.id);
    if (res.ok) {
      showToast('success', 'Test deleted.');
      await loadTests();
    } else {
      showToast('error', res.message || 'Unable to delete test.');
    }
  };

  const handleViewSubmissions = async (test: ScheduledTest) => {
    setViewingTest(test);
    setLoadingSubs(true);
    try {
      const rows = await backendApi.adminGetTestSubmissions(test.id);
      setSubmissions(rows);
    } finally {
      setLoadingSubs(false);
    }
  };

  const statusBadge = (status?: ScheduledTest['liveStatus']) => {
    switch (status) {
      case 'LIVE':
        return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700';
      case 'SCHEDULED':
        return 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 border-amber-300 dark:border-amber-700';
      case 'ENDED':
        return 'bg-slate-100 text-slate-600 dark:bg-navy-800 dark:text-slate-400 border-slate-200 dark:border-navy-700';
      default:
        return 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300 border-rose-200 dark:border-rose-800';
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 animate-in fade-in duration-200">
      <div className="flex items-center justify-between">
        <BackButton contextText="Admin > Live Tests" />
      </div>

      {/* Header Banner */}
      <div className="p-6 sm:p-7 rounded-3xl bg-gradient-to-r from-[#044E39] via-[#065F46] to-[#0B1528] border border-emerald-800/40 text-white shadow-soft-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-emerald-400/20 text-emerald-200 border border-emerald-400/30 mb-2">
            <ClipboardCheck className="w-3.5 h-3.5" />
            <span>Timed Form Tests</span>
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Admin Test Builder &amp; Schedule
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-emerald-100/85 max-w-xl">
            Create Google-Form–style Q&amp;A tests with pre-selected answer keys and live dashboard windows. Tests only appear to students during their scheduled timing.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateBuilder}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 active:scale-95 text-navy-950 font-extrabold text-xs sm:text-sm shadow-md transition-all flex-shrink-0"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          <span>Create New Test</span>
        </button>
      </div>

      {toast && (
        <div
          role="status"
          className={`p-4 rounded-2xl border text-xs font-bold flex items-center justify-between gap-3 ${
            toast.type === 'success'
              ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200'
              : 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-700 text-rose-900 dark:text-rose-200'
          }`}
        >
          <div className="flex items-center gap-2">
            {toast.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            ) : (
              <AlertCircle className="w-4 h-4 text-rose-600" />
            )}
            <span>{toast.text}</span>
          </div>
          <button onClick={() => setToast(null)} className="p-1 opacity-70 hover:opacity-100">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Existing Scheduled Tests */}
      {isLoading ? (
        <div className="p-12 text-center text-xs text-slate-400">Loading scheduled tests...</div>
      ) : tests.length === 0 ? (
        <div className="p-12 rounded-3xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-800 shadow-soft text-center space-y-3">
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-teal-400 flex items-center justify-center mx-auto">
            <ClipboardCheck className="w-7 h-7" />
          </div>
          <h3 className="text-base font-extrabold text-navy-950 dark:text-white">
            No Scheduled Tests Yet
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
            Click &ldquo;Create New Test&rdquo; to design a Google-Form–style Q&amp;A test with pre-selected correct answers and an exact live schedule.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {tests.map((test) => (
            <div
              key={test.id}
              className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-navy-900 border border-slate-200/90 dark:border-navy-800 shadow-soft flex flex-col lg:flex-row lg:items-center justify-between gap-4"
            >
              <div className="space-y-2 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider border ${statusBadge(
                      test.liveStatus
                    )}`}
                  >
                    {test.liveStatus === 'LIVE' ? '● LIVE ON DASHBOARD' : test.liveStatus}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 dark:bg-navy-800 text-slate-700 dark:text-slate-300">
                    {test.targetDivision === 'all' ? 'All Divisions' : test.targetDivision}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-300">
                    {test.questionCount} Questions • {test.totalMarks} Marks
                  </span>
                </div>

                <h2 className="text-lg font-extrabold text-navy-950 dark:text-white truncate">
                  {test.title}
                </h2>
                {test.description && (
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                    {test.description}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-4 pt-1 text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-emerald-600" />
                    {formatDateTime(test.startsAt)} &rarr; {formatDateTime(test.endsAt)}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-amber-500" />
                    Timer: {test.durationMinutes} min
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-bold text-navy-800 dark:text-slate-200">
                    <Users className="w-3.5 h-3.5 text-teal-600" />
                    {test.submissionCount || 0} Submitted
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 flex-shrink-0">
                <button
                  type="button"
                  onClick={() => handleViewSubmissions(test)}
                  className="px-3.5 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 hover:bg-emerald-100 text-emerald-800 dark:text-teal-300 text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
                >
                  <Award className="w-3.5 h-3.5" />
                  <span>Scores ({test.submissionCount || 0})</span>
                </button>
                <button
                  type="button"
                  onClick={() => openEditBuilder(test)}
                  className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-navy-800 hover:bg-slate-200 dark:hover:bg-navy-700 text-navy-900 dark:text-slate-200 text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Edit Form</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleToggleActive(test)}
                  title={test.isActive ? 'Pause test' : 'Activate test'}
                  className="p-2 rounded-xl bg-amber-50 dark:bg-amber-950/40 hover:bg-amber-100 text-amber-700 dark:text-amber-300 transition-colors"
                >
                  {test.isActive ? <PauseCircle className="w-4 h-4" /> : <PlayCircle className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => handleDeleteTest(test)}
                  title="Delete test"
                  className="p-2 rounded-xl bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 text-rose-600 dark:text-rose-400 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* FULL-SCREEN GOOGLE-FORM STYLE TEST BUILDER */}
      {isBuilderOpen && (
        <div className="fixed inset-0 z-50 w-full h-[100dvh] bg-ivory-200 dark:bg-navy-950 flex flex-col overflow-hidden animate-in fade-in duration-150">
          {/* Full-screen Top Header Bar */}
          <div className="shrink-0 bg-white dark:bg-navy-900 border-b border-slate-200 dark:border-navy-800 px-4 sm:px-8 pt-[calc(0.875rem+env(safe-area-inset-top,0px))] pb-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setIsBuilderOpen(false)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-navy-800 hover:bg-slate-200 dark:hover:bg-navy-700 text-navy-900 dark:text-white text-xs font-bold transition-colors flex-shrink-0"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
              <div className="w-9 h-9 rounded-xl bg-emerald-700 text-white flex items-center justify-center flex-shrink-0 hidden sm:flex">
                <ClipboardCheck className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <h3 className="text-sm sm:text-base font-extrabold text-navy-950 dark:text-white truncate">
                  {editingId ? 'Edit Timed Test Form' : 'New Timed Test Form'}
                </h3>
                <p className="text-[11px] text-slate-500 hidden sm:block">
                  Pre-select each answer key right on the question card.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 flex-shrink-0">
              <span className="hidden md:inline-flex items-center px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-[11px] font-bold text-emerald-800 dark:text-teal-300">
                {questions.length} {questions.length === 1 ? 'Question' : 'Questions'} &bull;{' '}
                {questions.reduce((sum, q) => sum + Math.max(1, Number(q.marks || 1)), 0)} Marks
              </span>
              <button
                type="submit"
                form="timed-test-builder-form"
                disabled={isSaving}
                className="px-4 sm:px-5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold shadow-sm disabled:opacity-50"
              >
                {isSaving ? 'Saving...' : editingId ? 'Update Test' : 'Publish Test'}
              </button>
            </div>
          </div>

          {/* Full-screen Scrollable Google Form Body */}
          <form
            id="timed-test-builder-form"
            onSubmit={handleSaveTest}
            className="flex-1 overflow-y-auto px-4 sm:px-8 py-6 text-xs"
          >
            <div className="max-w-4xl mx-auto w-full space-y-5 pb-6">
              {formError && (
                <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 font-bold flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              {/* Google Form Header Card */}
              <div className="bg-white dark:bg-navy-900 rounded-2xl border border-slate-200 dark:border-navy-800 border-t-8 border-t-emerald-700 p-5 space-y-4 shadow-2xs">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Test Title
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. C Programming Unit 1 Surprise Test"
                    className="w-full text-base font-extrabold px-3 py-2 rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-navy-700 text-navy-950 dark:text-white outline-none focus:border-emerald-600"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Form Instructions / Description
                  </label>
                  <textarea
                    rows={2}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Read each question carefully. Only one submission is allowed within the live window."
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-navy-700 text-navy-950 dark:text-white outline-none focus:border-emerald-600"
                  />
                </div>
              </div>

              {/* Timing & Division Controls Card */}
              <div className="bg-white dark:bg-navy-900 rounded-2xl border border-slate-200 dark:border-navy-800 p-5 space-y-4 shadow-2xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-extrabold text-sm text-navy-950 dark:text-white flex items-center gap-2">
                    <Clock className="w-4 h-4 text-emerald-600" />
                    <span>Test Timing &amp; Student Dashboard Visibility</span>
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {[15, 30, 60].map((mins) => (
                      <button
                        key={mins}
                        type="button"
                        onClick={() => applyQuickSchedule(mins)}
                        className="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 hover:bg-emerald-100 text-emerald-800 dark:text-teal-300 font-bold text-[11px] border border-emerald-200 dark:border-emerald-800"
                      >
                        <Sparkles className="w-3 h-3 inline mr-1" />
                        Live Now ({mins}m)
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                      Live Start Time
                    </label>
                    <input
                      type="datetime-local"
                      required
                      value={startsAtInput}
                      onChange={(e) => setStartsAtInput(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-navy-700 text-navy-950 dark:text-white outline-none focus:border-emerald-600"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                      Live End Time
                    </label>
                    <input
                      type="datetime-local"
                      required
                      value={endsAtInput}
                      onChange={(e) => setEndsAtInput(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-navy-700 text-navy-950 dark:text-white outline-none focus:border-emerald-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 items-end">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                      Attempt Timer (Minutes)
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={240}
                      required
                      placeholder="e.g. 15"
                      value={durationMinutes}
                      onChange={(e) => {
                        const val = e.target.value;
                        if (val === '' || /^\d+$/.test(val)) {
                          setDurationMinutes(val);
                        }
                      }}
                      className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-navy-700 text-navy-950 dark:text-white outline-none focus:border-emerald-600 font-bold"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                      Assign to Student Div
                    </label>
                    <select
                      value={targetDivision}
                      onChange={(e) => setTargetDivision(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-navy-700 text-navy-950 dark:text-white outline-none focus:border-emerald-600"
                    >
                      {DIVISION_OPTIONS.map((div) => (
                        <option key={div} value={div}>
                          {div === 'all' ? 'All Divisions' : div}
                        </option>
                      ))}
                    </select>
                  </div>

                  <label className="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-navy-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isActive}
                      onChange={(e) => setIsActive(e.target.checked)}
                      className="w-4 h-4 accent-emerald-700 rounded"
                    />
                    <span className="font-bold text-navy-950 dark:text-white">
                      Active during window
                    </span>
                  </label>
                </div>
              </div>

              {/* Google Form Question Cards */}
              <div className="space-y-4">
                {questions.map((q, qIdx) => (
                  <div
                    key={q.id}
                    className="bg-white dark:bg-navy-900 rounded-2xl border border-slate-200 dark:border-navy-800 border-l-4 border-l-emerald-600 p-5 space-y-3.5 shadow-2xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-teal-300 font-extrabold text-[11px]">
                        Question {qIdx + 1}
                      </span>
                      <div className="flex items-center gap-2">
                        <label className="text-[11px] font-bold text-slate-500 flex items-center gap-1.5">
                          <span>Marks:</span>
                          <input
                            type="number"
                            min={1}
                            max={50}
                            value={q.marks}
                            onChange={(e) =>
                              updateQuestion(qIdx, { marks: Math.max(1, Number(e.target.value || 1)) })
                            }
                            className="w-14 px-2 py-1 rounded-lg bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-navy-700 text-center font-bold text-navy-950 dark:text-white"
                          />
                        </label>
                        {questions.length > 1 && (
                          <button
                            type="button"
                            onClick={() => setQuestions((prev) => prev.filter((_, i) => i !== qIdx))}
                            title="Delete question"
                            className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>

                    <input
                      type="text"
                      required
                      value={q.question}
                      onChange={(e) => updateQuestion(qIdx, { question: e.target.value })}
                      placeholder="Enter question..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-navy-700 font-bold text-navy-950 dark:text-white outline-none focus:border-emerald-600"
                    />

                    <div className="space-y-2">
                      <p className="text-[11px] font-bold text-slate-400">
                        Select the radio button next to the correct answer (pre-selected Answer Key):
                      </p>
                      {q.options.map((opt, optIdx) => {
                        const isSelectedAnswer = (q.correctIndex ?? 0) === optIdx;
                        return (
                          <div
                            key={optIdx}
                            className={`flex items-center gap-2.5 p-2 rounded-xl border transition-colors ${
                              isSelectedAnswer
                                ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-400 dark:border-emerald-700'
                                : 'bg-slate-50/50 dark:bg-navy-950/50 border-slate-200 dark:border-navy-800'
                            }`}
                          >
                            <input
                              type="radio"
                              name={`correct-${q.id}`}
                              checked={isSelectedAnswer}
                              onChange={() => updateQuestion(qIdx, { correctIndex: optIdx })}
                              aria-label={`Mark option ${optIdx + 1} as correct answer`}
                              className="w-4 h-4 accent-emerald-700 cursor-pointer flex-shrink-0"
                            />
                            <input
                              type="text"
                              required
                              value={opt}
                              onChange={(e) => updateOptionText(qIdx, optIdx, e.target.value)}
                              placeholder={`Option ${optIdx + 1}`}
                              className="flex-1 bg-transparent outline-none text-navy-950 dark:text-white font-medium"
                            />
                            {isSelectedAnswer && (
                              <span className="px-2 py-0.5 rounded-full bg-emerald-700 text-white text-[10px] font-bold flex-shrink-0">
                                Correct Answer
                              </span>
                            )}
                            {q.options.length > 2 && (
                              <button
                                type="button"
                                onClick={() => removeOption(qIdx, optIdx)}
                                className="p-1 text-slate-400 hover:text-rose-500"
                                title="Remove option"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        );
                      })}
                      <button
                        type="button"
                        onClick={() => addOption(qIdx)}
                        className="text-[11px] font-bold text-emerald-700 dark:text-teal-400 hover:underline pt-1"
                      >
                        + Add Option
                      </button>
                    </div>

                    <input
                      type="text"
                      value={q.explanation || ''}
                      onChange={(e) => updateQuestion(qIdx, { explanation: e.target.value })}
                      placeholder="Optional explanation shown after score review..."
                      className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-navy-700 text-[11px] text-slate-600 dark:text-slate-300 outline-none focus:border-emerald-600"
                    />
                  </div>
                ))}

                <button
                  type="button"
                  onClick={() => setQuestions((prev) => [...prev, createEmptyQuestion(prev.length + 1)])}
                  className="w-full py-3 rounded-2xl border-2 border-dashed border-emerald-400 dark:border-emerald-700 hover:bg-emerald-50/60 dark:hover:bg-emerald-950/30 text-emerald-800 dark:text-teal-300 font-extrabold flex items-center justify-center gap-2 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Question</span>
                </button>
              </div>
            </div>
          </form>

          {/* Fixed Bottom Action Bar (Never overlaps questions) */}
          <div className="shrink-0 bg-white dark:bg-navy-900 border-t border-slate-200 dark:border-navy-800 px-4 sm:px-8 pt-3.5 pb-[calc(0.875rem+env(safe-area-inset-bottom,0px))] flex items-center justify-between gap-3">
            <span className="text-[11px] font-bold text-slate-500">
              {questions.length} {questions.length === 1 ? 'Question' : 'Questions'} &bull;{' '}
              {questions.reduce((sum, q) => sum + Math.max(1, Number(q.marks || 1)), 0)} Total Marks
            </span>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setIsBuilderOpen(false)}
                className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-navy-800 text-slate-700 dark:text-slate-200 font-bold text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                form="timed-test-builder-form"
                disabled={isSaving}
                className="px-6 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs shadow-sm disabled:opacity-50"
              >
                {isSaving ? 'Saving Test...' : editingId ? 'Update & Publish Test' : 'Publish Timed Test'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* STUDENT SUBMISSIONS / SCORES MODAL */}
      {viewingTest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/75 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="bg-white dark:bg-navy-900 rounded-3xl shadow-soft-lg max-w-3xl w-full max-h-[85vh] flex flex-col border border-slate-200 dark:border-navy-800 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 dark:border-navy-800 flex items-center justify-between">
              <div>
                <h3 className="text-base font-extrabold text-navy-950 dark:text-white">
                  Test Scores &mdash; {viewingTest.title}
                </h3>
                <p className="text-xs text-slate-500">
                  Total Marks: {viewingTest.totalMarks} &bull; {submissions.length} Submissions
                </p>
              </div>
              <button
                type="button"
                onClick={() => setViewingTest(null)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-navy-950 dark:hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {loadingSubs ? (
                <p className="text-center text-xs text-slate-400 py-8">Loading student scores...</p>
              ) : submissions.length === 0 ? (
                <p className="text-center text-xs text-slate-500 py-10">
                  No students have submitted this test yet.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-100 dark:border-navy-800 text-slate-500 font-bold uppercase tracking-wider">
                        <th className="py-3 pr-3">Student</th>
                        <th className="py-3 px-3">Roll No</th>
                        <th className="py-3 px-3">Div</th>
                        <th className="py-3 px-3">Score</th>
                        <th className="py-3 px-3">Accuracy</th>
                        <th className="py-3 pl-3">Submitted</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-navy-800">
                      {submissions.map((sub) => (
                        <tr key={sub.id}>
                          <td className="py-3 pr-3 font-bold text-navy-950 dark:text-white">
                            {sub.studentName}
                          </td>
                          <td className="py-3 px-3 font-mono text-emerald-700 dark:text-teal-400 font-bold">
                            {sub.rollNumber}
                          </td>
                          <td className="py-3 px-3 text-slate-500">{sub.division || '—'}</td>
                          <td className="py-3 px-3 font-extrabold text-navy-950 dark:text-white">
                            {sub.score} / {sub.maxScore} ({sub.percentage}%)
                          </td>
                          <td className="py-3 px-3 text-slate-600 dark:text-slate-300">
                            {sub.correctCount}/{sub.totalQuestions}
                          </td>
                          <td className="py-3 pl-3 text-[11px] text-slate-400">
                            {formatDateTime(sub.submittedAt)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
