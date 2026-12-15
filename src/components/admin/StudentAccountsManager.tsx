import React, { useState, useEffect, useCallback } from 'react';
import { UserProfile } from '@/types';
import { AdminOverviewStats, backendApi } from '@/services/backendApi';
import {
  UserPlus,
  Search,
  CheckCircle2,
  XCircle,
  Edit3,
  Trash2,
  KeyRound,
  Users,
  UserCheck,
  Clock,
  AlertCircle,
  X,
  Copy,
  Check,
  ClipboardCheck,
  BarChart3,
} from 'lucide-react';
import {
  StudentProgressDetailModal,
  AdminStudentFullProgress,
} from '@/components/admin/StudentProgressDetailModal';

interface StudentAccountsManagerProps {
  showOverviewCards?: boolean;
  onNavigate?: (route: string) => void;
}

const DIVISION_PRESETS = ['Div A', 'Div B', 'Div C', 'Div D', 'Div E', 'Div F', 'Div G', 'Div H'];

interface DivisionFieldProps {
  value: string;
  onChange: (value: string) => void;
}

/** Shared input + quick-pick chips for assigning a student's academic division. */
const DivisionField: React.FC<DivisionFieldProps> = ({ value, onChange }) => (
  <div>
    <label className="block text-slate-600 dark:text-slate-300 font-bold uppercase tracking-wider mb-1">
      Student Division
    </label>
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="e.g. Div A"
      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-navy-700 text-navy-950 dark:text-white outline-none focus:border-emerald-600"
    />
    <div className="flex flex-wrap gap-1.5 mt-2">
      {DIVISION_PRESETS.map((div) => (
        <button
          key={div}
          type="button"
          onClick={() => onChange(div)}
          className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors ${
            value === div
              ? 'bg-emerald-700 text-white border-emerald-700'
              : 'bg-slate-50 dark:bg-navy-950 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-navy-700 hover:border-emerald-500'
          }`}
        >
          {div}
        </button>
      ))}
    </div>
  </div>
);

export const StudentAccountsManager: React.FC<StudentAccountsManagerProps> = ({
  showOverviewCards = true,
  onNavigate,
}) => {
  const [overview, setOverview] = useState<AdminOverviewStats>({
    totalStudents: 0,
    activeStudents: 0,
    inactiveStudents: 0,
    recentStudents: [],
  });
  const [students, setStudents] = useState<UserProfile[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'ACTIVE' | 'INACTIVE'>('all');
  const [divisionFilter, setDivisionFilter] = useState<string>('all');
  const [isLoading, setIsLoading] = useState(true);
  const [toast, setToast] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Create New Account modal state
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [createForm, setCreateForm] = useState({
    fullName: '',
    email: '',
    rollNumber: '',
    division: 'Div A',
    status: 'ACTIVE' as 'ACTIVE' | 'INACTIVE',
  });
  const [createError, setCreateError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Edit Student modal state
  const [editingStudent, setEditingStudent] = useState<UserProfile | null>(null);
  const [editForm, setEditForm] = useState({
    fullName: '',
    email: '',
    rollNumber: '',
    division: '',
    status: 'ACTIVE' as 'ACTIVE' | 'INACTIVE',
  });
  const [editError, setEditError] = useState('');

  // Reset Password / Code modal state
  const [resetResult, setResetResult] = useState<{
    student: UserProfile;
    resetCode?: string;
    message: string;
  } | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);
  const [progressDetailStudent, setProgressDetailStudent] = useState<AdminStudentFullProgress | null>(null);
  const [loadingStudentProgressId, setLoadingStudentProgressId] = useState<string | null>(null);

  const openStudentProgressModal = async (student: UserProfile) => {
    setLoadingStudentProgressId(student.id);
    try {
      const list = await backendApi.adminGetStudentsProgress();
      const found = list.find((item) => item.id === student.id);
      if (found) {
        setProgressDetailStudent(found);
      } else {
        setProgressDetailStudent({
          id: student.id,
          fullName: student.fullName,
          email: student.email,
          rollNumber: student.rollNumber || student.studentId || '',
          division: student.division || '',
          status: student.status || 'ACTIVE',
          streakDays: student.streakDays || 1,
          lastActiveDate: student.lastActiveDate || '',
          totalXp: 0,
          badgesCount: 0,
          cCompletedTopicIds: [],
          cCompletedUnitIds: [],
          cCompletedPracticalIds: [],
          cppCompletedTopicIds: [],
          cppCompletedUnitIds: [],
          cppCompletedPracticalIds: [],
          lastVisitedCourseId: null,
          lastVisitedUnitId: null,
          lastVisitedTopicId: null,
          unitStageSummaries: [],
          quizAttempts: [],
          testSubmissions: [],
        });
      }
    } catch {
      showToast('error', 'Could not load student unit progress.');
    } finally {
      setLoadingStudentProgressId(null);
    }
  };

  const showToast = (type: 'success' | 'error', text: string) => {
    setToast({ type, text });
    setTimeout(() => setToast(null), 4000);
  };

  const fetchData = useCallback(async () => {
    try {
      const [ovData, studentList] = await Promise.all([
        backendApi.adminGetOverview(),
        backendApi.adminListStudents(searchQuery, statusFilter, divisionFilter),
      ]);

      if (ovData) {
        setOverview(ovData);
      }
      setStudents(studentList);
    } catch {
      showToast('error', 'Failed to load student accounts from server.');
    } finally {
      setIsLoading(false);
    }
  }, [searchQuery, statusFilter, divisionFilter]);

  const availableDivisions = Array.from(
    new Set([
      ...DIVISION_PRESETS,
      ...students.map((s) => (s.division || '').trim()).filter(Boolean),
    ])
  );

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleCreateAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreateError('');

    const fullName = createForm.fullName.trim();
    const email = createForm.email.trim().toLowerCase();
    const rollNumber = createForm.rollNumber.trim();
    const division = createForm.division.trim();

    if (!fullName || !email || !rollNumber) {
      setCreateError('Please fill in all required fields.');
      return;
    }

    setIsSubmitting(true);
    try {
      const data = await backendApi.adminCreateStudent({
        fullName,
        email,
        rollNumber,
        division,
        status: createForm.status,
      });
      if (!data.ok) {
        setCreateError(data.message || 'Unable to create student account.');
        return;
      }

      setIsCreateOpen(false);
      setCreateForm({
        fullName: '',
        email: '',
        rollNumber: '',
        division: 'Div A',
        status: 'ACTIVE',
      });
      if (data.warning) {
        showToast('error', data.warning);
      } else {
        showToast('success', data.message || 'Student account created successfully!');
      }
      await fetchData();
    } catch {
      setCreateError('Network error while creating account.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const openEditModal = (student: UserProfile) => {
    setEditingStudent(student);
    setEditForm({
      fullName: student.fullName,
      email: student.email,
      rollNumber: student.rollNumber || student.studentId || '',
      division: student.division || '',
      status: student.status,
    });
    setEditError('');
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingStudent) return;
    setEditError('');
    setIsSubmitting(true);

    try {
      const data = await backendApi.adminUpdateStudent(editingStudent.id, {
        fullName: editForm.fullName.trim(),
        email: editForm.email.trim().toLowerCase(),
        rollNumber: editForm.rollNumber.trim(),
        division: editForm.division.trim(),
        status: editForm.status,
      });
      if (!data.ok) {
        setEditError(data.message || 'Failed to update student account.');
        return;
      }

      setEditingStudent(null);
      if (data.warning) {
        showToast('error', data.warning);
      } else {
        showToast('success', data.message || 'Student account updated successfully.');
      }
      await fetchData();
    } catch {
      setEditError('Network error while updating account.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleToggleStatus = async (student: UserProfile) => {
    const nextStatus = student.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';
    try {
      const data = await backendApi.adminUpdateStudent(student.id, { status: nextStatus });
      if (!data.ok) {
        showToast('error', data.message || 'Failed to change account status.');
        return;
      }
      showToast(
        'success',
        `${student.fullName} is now ${nextStatus === 'ACTIVE' ? 'Active' : 'Inactive'}.`
      );
      await fetchData();
    } catch {
      showToast('error', 'Failed to update status.');
    }
  };

  const handleDeleteStudent = async (student: UserProfile) => {
    if (
      !window.confirm(
        `Delete student account "${student.fullName}" (${student.rollNumber || student.email})? They will immediately lose login access.`
      )
    ) {
      return;
    }

    try {
      const data = await backendApi.adminDeleteStudent(student.id);
      if (!data.ok) {
        showToast('error', data.message || 'Failed to delete student account.');
        return;
      }
      showToast('success', 'Student account deleted.');
      await fetchData();
    } catch {
      showToast('error', 'Failed to delete student account.');
    }
  };

  const handleResetCredential = async (
    student: UserProfile,
    mode: 'reset-code' | 'roll-number'
  ) => {
    try {
      const data = await backendApi.adminResetStudentPassword(student.id, mode);
      if (!data.ok) {
        showToast('error', data.message || 'Failed to reset credentials.');
        return;
      }
      setResetResult({
        student,
        resetCode: data.resetCode,
        message: data.message || 'Credentials updated successfully.',
      });
      setCopiedCode(false);
      await fetchData();
    } catch {
      showToast('error', 'Network error while resetting credentials.');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header + Prominent Create New Account Button */}
      <div className="p-6 sm:p-7 rounded-3xl bg-gradient-to-r from-[#044E39] via-[#065F46] to-[#0B1528] border border-emerald-800/40 text-white shadow-soft-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="inline-block px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-emerald-400/20 text-emerald-200 border border-emerald-400/30 mb-2">
            Admin Account Control
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Admin Dashboard
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-emerald-100/85 max-w-xl">
            Manage verified student accounts, assign roll numbers, and control portal access.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 flex-shrink-0">
          {onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate('admin-tests')}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white font-extrabold text-xs sm:text-sm shadow-sm transition-all"
            >
              <ClipboardCheck className="w-4 h-4" />
              <span>Test Builder</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              setCreateError('');
              setIsCreateOpen(true);
            }}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 active:scale-95 text-navy-950 font-extrabold text-xs sm:text-sm shadow-md transition-all"
          >
            <UserPlus className="w-4 h-4 stroke-[2.5]" />
            <span>Create New Account</span>
          </button>
        </div>
      </div>

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          className={`p-4 rounded-2xl border text-xs font-bold flex items-center justify-between gap-3 animate-in fade-in ${
            toast.type === 'success'
              ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200'
              : 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-700 text-rose-900 dark:text-rose-200'
          }`}
        >
          <div className="flex items-center gap-2">
            {toast.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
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

      {/* Clean Dashboard Overview Cards */}
      {showOverviewCards && (
        <section aria-label="Dashboard Overview" className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200/90 dark:border-navy-800 shadow-soft flex items-center justify-between">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                Total Student Accounts
              </span>
              <p className="text-3xl font-black text-navy-950 dark:text-white mt-1">
                {overview.totalStudents}
              </p>
            </div>
            <div className="w-11 h-11 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-teal-400 flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200/90 dark:border-navy-800 shadow-soft flex items-center justify-between">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                Active Accounts
              </span>
              <p className="text-3xl font-black text-emerald-700 dark:text-emerald-400 mt-1">
                {overview.activeStudents}
              </p>
            </div>
            <div className="w-11 h-11 rounded-2xl bg-emerald-100/80 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 flex items-center justify-center">
              <UserCheck className="w-5 h-5" />
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200/90 dark:border-navy-800 shadow-soft flex items-center justify-between">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                Recently Created Accounts
              </span>
              <p className="text-3xl font-black text-navy-950 dark:text-white mt-1">
                {overview.recentStudents.length}
              </p>
            </div>
            <div className="w-11 h-11 rounded-2xl bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
          </div>
        </section>
      )}

      {/* Recently Created Accounts Strip (only shown when accounts exist) */}
      {showOverviewCards && overview.recentStudents.length > 0 && (
        <section className="p-5 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200/90 dark:border-navy-800 shadow-soft space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-extrabold text-navy-950 dark:text-white flex items-center gap-2">
              <Clock className="w-4 h-4 text-emerald-600" />
              <span>Recently Created Accounts</span>
            </h2>
            <span className="text-[11px] text-slate-400">Latest {overview.recentStudents.length}</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {overview.recentStudents.slice(0, 3).map((stu) => (
              <div
                key={stu.id}
                className="p-3 rounded-xl bg-ivory-100 dark:bg-navy-950 border border-slate-200/80 dark:border-navy-800 flex items-center justify-between gap-2 text-xs"
              >
                <div className="min-w-0">
                  <p className="font-bold text-navy-950 dark:text-white truncate">{stu.fullName}</p>
                  <p className="text-[11px] text-slate-500 truncate">{stu.email}</p>
                </div>
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  {stu.division && (
                    <span className="px-2 py-0.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                      {stu.division}
                    </span>
                  )}
                  <span className="px-2 py-0.5 rounded-lg bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-700 font-mono text-[11px] font-bold text-emerald-700 dark:text-teal-400">
                    {stu.rollNumber || stu.studentId}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Student Account Management Section */}
      <section className="bg-white dark:bg-navy-900 rounded-3xl border border-slate-200/90 dark:border-navy-800 shadow-soft overflow-hidden">
        <div className="p-5 sm:p-6 border-b border-slate-100 dark:border-navy-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-extrabold text-navy-950 dark:text-white">
              Student Account Management
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Only accounts created by the administrator appear here and can log in.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name, email, roll no, or div..."
                className="w-full sm:w-64 pl-9 pr-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-navy-700 text-navy-950 dark:text-white outline-none focus:border-emerald-600"
              />
            </div>

            <select
              value={divisionFilter}
              onChange={(e) => setDivisionFilter(e.target.value)}
              aria-label="Filter by student division"
              className="px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-navy-700 text-navy-950 dark:text-white outline-none"
            >
              <option value="all">All Divisions</option>
              {availableDivisions.map((div) => (
                <option key={div} value={div}>
                  {div}
                </option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'all' | 'ACTIVE' | 'INACTIVE')}
              aria-label="Filter by account status"
              className="px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-navy-700 text-navy-950 dark:text-white outline-none"
            >
              <option value="all">All Statuses</option>
              <option value="ACTIVE">Active</option>
              <option value="INACTIVE">Inactive</option>
            </select>
          </div>
        </div>

        {/* Clean Table */}
        <div className="overflow-x-auto">
          {isLoading ? (
            <div className="p-10 text-center text-xs text-slate-400">
              Loading student accounts...
            </div>
          ) : students.length === 0 ? (
            <div className="p-12 text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-teal-400 flex items-center justify-center mx-auto">
                <Users className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-extrabold text-navy-950 dark:text-white">
                  {searchQuery || statusFilter !== 'all' || divisionFilter !== 'all'
                    ? 'No matching student accounts'
                    : 'No Student Accounts Created Yet'}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
                  {searchQuery || statusFilter !== 'all' || divisionFilter !== 'all'
                    ? 'Try clearing your search, division, or status filter.'
                    : 'Click "Create New Account" to enroll a student and assign their login roll number.'}
                </p>
              </div>
            </div>
          ) : (
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-100 dark:border-navy-800 bg-ivory-100/80 dark:bg-navy-950 text-slate-500 font-bold uppercase tracking-wider">
                  <th className="p-4">Student Name</th>
                  <th className="p-4">Email</th>
                  <th className="p-4">Roll Number</th>
                  <th className="p-4">Student Div</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-navy-800 text-navy-900 dark:text-slate-200">
                {students.map((student) => (
                  <tr
                    key={student.id}
                    className="hover:bg-emerald-50/30 dark:hover:bg-navy-800/40 transition-colors"
                  >
                    <td className="p-4 font-bold text-navy-950 dark:text-white">
                      <div>
                        <span>{student.fullName}</span>
                        {student.hasPrivatePassword && (
                          <span className="ml-2 px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-teal-300 text-[9px] font-bold">
                            Private Password
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="p-4 text-slate-600 dark:text-slate-300">{student.email}</td>
                    <td className="p-4 font-mono font-bold text-emerald-800 dark:text-teal-400">
                      {student.rollNumber || student.studentId}
                    </td>
                    <td className="p-4">
                      {student.division ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-lg bg-slate-100 dark:bg-navy-800 border border-slate-200 dark:border-navy-700 font-bold text-[11px] text-navy-900 dark:text-slate-200">
                          {student.division}
                        </span>
                      ) : (
                        <span className="text-slate-400">—</span>
                      )}
                    </td>
                    <td className="p-4">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          student.status === 'ACTIVE'
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                            : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                        }`}
                      >
                        {student.status === 'ACTIVE' ? (
                          <CheckCircle2 className="w-3 h-3" />
                        ) : (
                          <XCircle className="w-3 h-3" />
                        )}
                        {student.status === 'ACTIVE' ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <div className="inline-flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => openStudentProgressModal(student)}
                          disabled={loadingStudentProgressId === student.id}
                          title="View Unit 1-5 progress & scores"
                          className="px-2.5 py-1.5 rounded-lg bg-teal-50 dark:bg-teal-950/50 hover:bg-teal-100 dark:hover:bg-teal-900/70 text-teal-700 dark:text-teal-300 font-semibold inline-flex items-center gap-1 transition-colors disabled:opacity-50"
                        >
                          <BarChart3 className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">
                            {loadingStudentProgressId === student.id ? 'Loading...' : 'Progress'}
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => openEditModal(student)}
                          title="Edit student account"
                          className="px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-navy-800 hover:bg-emerald-50 dark:hover:bg-navy-700 text-navy-800 dark:text-slate-200 font-semibold inline-flex items-center gap-1 transition-colors"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">Edit</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleToggleStatus(student)}
                          className={`px-2.5 py-1.5 rounded-lg font-semibold transition-colors ${
                            student.status === 'ACTIVE'
                              ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 hover:bg-amber-100'
                              : 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100'
                          }`}
                        >
                          {student.status === 'ACTIVE' ? 'Deactivate' : 'Activate'}
                        </button>

                        <button
                          type="button"
                          onClick={() => handleResetCredential(student, 'reset-code')}
                          title="Issue password reset code or reset to roll number"
                          className="p-1.5 rounded-lg bg-slate-100 dark:bg-navy-800 hover:bg-amber-50 text-slate-600 dark:text-slate-300 hover:text-amber-700 transition-colors"
                        >
                          <KeyRound className="w-3.5 h-3.5" />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDeleteStudent(student)}
                          title="Delete student account"
                          className="p-1.5 rounded-lg bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 text-rose-600 dark:text-rose-400 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </section>

      {/* CREATE NEW ACCOUNT MODAL */}
      {isCreateOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/75 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="bg-white dark:bg-navy-900 rounded-3xl shadow-soft-lg max-w-md w-full border border-slate-200 dark:border-navy-800 p-6 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-navy-800">
              <div>
                <h3 className="text-lg font-extrabold text-navy-950 dark:text-white">
                  Create New Account
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Assign student credentials for CodeViva portal login.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsCreateOpen(false)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-navy-950 dark:hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {createError && (
              <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs font-medium flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{createError}</span>
              </div>
            )}

            <form onSubmit={handleCreateAccount} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-600 dark:text-slate-300 font-bold uppercase tracking-wider mb-1">
                  Student Full Name
                </label>
                <input
                  type="text"
                  required
                  value={createForm.fullName}
                  onChange={(e) => setCreateForm({ ...createForm, fullName: e.target.value })}
                  placeholder="e.g. Rahul Sharma"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-navy-700 text-navy-950 dark:text-white outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-slate-600 dark:text-slate-300 font-bold uppercase tracking-wider mb-1">
                  Student Email Address
                </label>
                <input
                  type="email"
                  required
                  value={createForm.email}
                  onChange={(e) => setCreateForm({ ...createForm, email: e.target.value })}
                  placeholder="e.g. rahul@gmail.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-navy-700 text-navy-950 dark:text-white outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-slate-600 dark:text-slate-300 font-bold uppercase tracking-wider mb-1">
                  Roll Number
                </label>
                <input
                  type="text"
                  required
                  value={createForm.rollNumber}
                  onChange={(e) => setCreateForm({ ...createForm, rollNumber: e.target.value })}
                  placeholder="e.g. 251101"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-navy-700 font-mono text-navy-950 dark:text-white outline-none focus:border-emerald-600"
                />
              </div>

              <DivisionField
                value={createForm.division}
                onChange={(division) => setCreateForm({ ...createForm, division })}
              />

              <div>
                <label className="block text-slate-600 dark:text-slate-300 font-bold uppercase tracking-wider mb-1">
                  Account Status
                </label>
                <select
                  value={createForm.status}
                  onChange={(e) =>
                    setCreateForm({
                      ...createForm,
                      status: e.target.value as 'ACTIVE' | 'INACTIVE',
                    })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-navy-700 text-navy-950 dark:text-white outline-none focus:border-emerald-600"
                >
                  <option value="ACTIVE">Active</option>
                  <option value="INACTIVE">Inactive</option>
                </select>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsCreateOpen(false)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-navy-700 text-slate-600 dark:text-slate-300 font-bold hover:bg-slate-50 dark:hover:bg-navy-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold shadow-sm disabled:opacity-50"
                >
                  {isSubmitting ? 'Creating...' : 'Create Account'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EDIT STUDENT MODAL */}
      {editingStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/75 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="bg-white dark:bg-navy-900 rounded-3xl shadow-soft-lg max-w-md w-full border border-slate-200 dark:border-navy-800 p-6 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-navy-800">
              <h3 className="text-lg font-extrabold text-navy-950 dark:text-white">
                Edit Student Account
              </h3>
              <button
                type="button"
                onClick={() => setEditingStudent(null)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-navy-950 dark:hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {editError && (
              <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs font-medium flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{editError}</span>
              </div>
            )}

            <form onSubmit={handleSaveEdit} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-600 dark:text-slate-300 font-bold uppercase tracking-wider mb-1">
                  Student Full Name
                </label>
                <input
                  type="text"
                  required
                  value={editForm.fullName}
                  onChange={(e) => setEditForm({ ...editForm, fullName: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-navy-700 text-navy-950 dark:text-white outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-slate-600 dark:text-slate-300 font-bold uppercase tracking-wider mb-1">
                  Student Email Address
                </label>
                <input
                  type="email"
                  required
                  value={editForm.email}
                  onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-navy-700 text-navy-950 dark:text-white outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-slate-600 dark:text-slate-300 font-bold uppercase tracking-wider mb-1">
                  Roll Number
                </label>
                <input
                  type="text"
                  required
                  value={editForm.rollNumber}
                  onChange={(e) => setEditForm({ ...editForm, rollNumber: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-navy-700 font-mono text-navy-950 dark:text-white outline-none focus:border-emerald-600"
                />
              </div>

              <DivisionField
                value={editForm.division}
                onChange={(division) => setEditForm({ ...editForm, division })}
              />

              <div>
                <label className="block text-slate-600 dark:text-slate-300 font-bold uppercase tracking-wider mb-1">
                  Account Status
                </label>
                <select
                  value={editForm.status}
                  onChange={(e) =>
                    setEditForm({
                      ...editForm,
                      status: e.target.value as 'ACTIVE' | 'INACTIVE',
                    })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-navy-700 text-navy-950 dark:text-white outline-none focus:border-emerald-600"
                >
                  <option value="ACTIVE">Active</option>
                  <option value="INACTIVE">Inactive</option>
                </select>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingStudent(null)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-navy-700 text-slate-600 dark:text-slate-300 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold shadow-sm disabled:opacity-50"
                >
                  {isSubmitting ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* PASSWORD RESET / ACCESS MODAL */}
      {resetResult && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/75 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="bg-white dark:bg-navy-900 rounded-3xl shadow-soft-lg max-w-md w-full border border-slate-200 dark:border-navy-800 p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-navy-800">
              <h3 className="text-base font-extrabold text-navy-950 dark:text-white">
                Student Credential Recovery
              </h3>
              <button
                type="button"
                onClick={() => setResetResult(null)}
                className="p-1 text-slate-400 hover:text-navy-950 dark:hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300">
              Account: <strong>{resetResult.student.fullName}</strong> ({resetResult.student.email})
            </p>

            {resetResult.resetCode ? (
              <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 block">
                  One-Time Reset Code (Valid 24 Hours)
                </span>
                <div className="flex items-center justify-between gap-2">
                  <code className="text-lg font-mono font-black tracking-widest text-navy-950 dark:text-white">
                    {resetResult.resetCode}
                  </code>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText(resetResult.resetCode || '');
                      setCopiedCode(true);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-white dark:bg-navy-800 border border-slate-200 dark:border-navy-700 text-xs font-bold inline-flex items-center gap-1"
                  >
                    {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedCode ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Share this code with the student so they can set a new private password on the Login page.
                </p>
              </div>
            ) : (
              <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-xs text-emerald-800 dark:text-emerald-300 font-semibold">
                {resetResult.message}
              </div>
            )}

            <div className="flex items-center justify-between gap-2 pt-2">
              {resetResult.resetCode && (
                <button
                  type="button"
                  onClick={() => handleResetCredential(resetResult.student, 'roll-number')}
                  className="text-xs font-bold text-amber-700 dark:text-amber-400 hover:underline"
                >
                  Or Reset Login Back to Roll Number
                </button>
              )}
              <div className="flex-1" />
              <button
                type="button"
                onClick={() => setResetResult(null)}
                className="px-5 py-2 rounded-xl bg-navy-950 text-white text-xs font-bold"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
      <StudentProgressDetailModal
        student={progressDetailStudent}
        onClose={() => setProgressDetailStudent(null)}
      />
    </div>
  );
};
