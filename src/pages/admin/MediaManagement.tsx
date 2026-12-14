import React, { useEffect, useMemo, useState } from 'react';
import { backendApi } from '@/services/backendApi';
import { db } from '@/services/db';
import { BackButton } from '@/components/common/BackButton';
import {
  CourseId,
  CourseMediaItem,
  CourseMediaStorageProvider,
  CourseMediaType,
} from '@/types';
import {
  Cloud,
  FileText,
  Film,
  Plus,
  Edit,
  Trash2,
  X,
  Save,
  Upload,
  CheckCircle2,
  AlertCircle,
  ChevronDown,
  ChevronUp,
  Copy,
  Check,
} from 'lucide-react';

const R2_CORS_SNIPPET = `[
  {
    "AllowedOrigins": ["*"],
    "AllowedMethods": ["GET", "HEAD"],
    "AllowedHeaders": ["*"],
    "MaxAgeSeconds": 3600
  }
]`;

function formatBytes(bytes: number): string {
  if (!bytes || bytes <= 0) return '—';
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export const MediaManagement: React.FC = () => {
  const [items, setItems] = useState<CourseMediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [typeFilter, setTypeFilter] = useState<'all' | CourseMediaType>('all');
  const [courseFilter, setCourseFilter] = useState<'all' | CourseId>('all');
  const [showGuide, setShowGuide] = useState(true);
  const [copiedCors, setCopiedCors] = useState(false);

  const [notice, setNotice] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [mediaType, setMediaType] = useState<CourseMediaType>('note');
  const [courseId, setCourseId] = useState<CourseId>('c');
  const [unitId, setUnitId] = useState<string>('c-unit-1');
  const [title, setTitle] = useState('');
  const [fileName, setFileName] = useState('');
  const [fileSizeBytes, setFileSizeBytes] = useState<number>(0);
  const [storageProvider, setStorageProvider] = useState<CourseMediaStorageProvider>('r2');
  const [mediaUrl, setMediaUrl] = useState('');
  const [sortOrder, setSortOrder] = useState<number>(1);
  const [isActive, setIsActive] = useState<boolean>(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [modalError, setModalError] = useState<string | null>(null);

  const loadMedia = async () => {
    setLoading(true);
    const res = await backendApi.adminListCourseMedia();
    if (!res.ok && res.message) {
      setNotice({ type: 'error', text: res.message });
    }
    setItems(res.items);
    setLoading(false);
  };

  useEffect(() => {
    loadMedia();
  }, []);

  const courseUnits = useMemo(() => db.getUnits(courseId), [courseId]);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      if (typeFilter !== 'all' && item.mediaType !== typeFilter) return false;
      if (courseFilter !== 'all' && item.courseId !== courseFilter) return false;
      return true;
    });
  }, [items, typeFilter, courseFilter]);

  const openCreateModal = (defaultType: CourseMediaType = 'note') => {
    setEditingId(null);
    setMediaType(defaultType);
    setCourseId('c');
    setUnitId('c-unit-1');
    setTitle('');
    setFileName('');
    setFileSizeBytes(0);
    setStorageProvider(defaultType === 'video' ? 'r2' : 'supabase');
    setMediaUrl('');
    setSortOrder(items.filter((i) => i.mediaType === defaultType).length + 1);
    setIsActive(true);
    setModalError(null);
    setIsModalOpen(true);
  };

  const openEditModal = (item: CourseMediaItem) => {
    setEditingId(item.id);
    setMediaType(item.mediaType);
    setCourseId(item.courseId);
    setUnitId(item.unitId || `${item.courseId}-unit-1`);
    setTitle(item.title);
    setFileName(item.fileName);
    setFileSizeBytes(item.fileSizeBytes || 0);
    setStorageProvider(item.storageProvider || 'external');
    setMediaUrl(item.mediaUrl);
    setSortOrder(item.sortOrder || 1);
    setIsActive(item.isActive);
    setModalError(null);
    setIsModalOpen(true);
  };

  const handleCourseChange = (nextCourse: CourseId) => {
    setCourseId(nextCourse);
    const units = db.getUnits(nextCourse);
    if (units.length > 0 && !unitId.startsWith(`${nextCourse}-`)) {
      setUnitId(units[0].id);
    }
  };

  const handleDirectUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setModalError(null);

    const folderPrefix = `${mediaType === 'note' ? 'notes' : 'videos'}/${courseId}`;
    const res = await backendApi.uploadMediaToSupabaseBucket(file, folderPrefix);
    setUploading(false);

    if (!res.ok || !res.publicUrl) {
      setModalError(res.message || 'Direct browser upload was blocked. Paste your Cloudflare R2 or Supabase Storage public URL instead.');
      return;
    }

    setStorageProvider('supabase');
    setMediaUrl(res.publicUrl);
    setFileName(file.name);
    setFileSizeBytes(file.size);
    if (!title.trim()) {
      setTitle(file.name.replace(/\.[^/.]+$/, ''));
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setModalError(null);
    setSaving(true);

    const res = await backendApi.adminSaveCourseMedia({
      id: editingId || undefined,
      mediaType,
      courseId,
      unitId: mediaType === 'video' ? unitId : '',
      title: title.trim(),
      fileName: fileName.trim() || `${title.trim()}.${mediaType === 'note' ? 'pdf' : 'mp4'}`,
      fileSizeBytes,
      storageProvider,
      mediaUrl: mediaUrl.trim(),
      sortOrder,
      isActive,
    });

    setSaving(false);
    if (!res.ok) {
      setModalError(res.message || 'Could not save cloud media entry.');
      return;
    }

    setIsModalOpen(false);
    setNotice({ type: 'success', text: res.message || 'Cloud media saved successfully!' });
    await loadMedia();
  };

  const handleDelete = async (item: CourseMediaItem) => {
    if (!window.confirm(`Remove "${item.title}" from the cloud media catalog?`)) return;
    const res = await backendApi.adminDeleteCourseMedia(item.id);
    if (res.ok) {
      setNotice({ type: 'success', text: 'Cloud media item removed.' });
      await loadMedia();
    } else {
      setNotice({ type: 'error', text: res.message || 'Delete failed.' });
    }
  };

  const handleToggleActive = async (item: CourseMediaItem) => {
    const res = await backendApi.adminSaveCourseMedia({
      ...item,
      isActive: !item.isActive,
    });
    if (res.ok) {
      await loadMedia();
    } else {
      setNotice({ type: 'error', text: res.message || 'Could not update visibility.' });
    }
  };

  const copyCors = async () => {
    try {
      await navigator.clipboard.writeText(R2_CORS_SNIPPET);
      setCopiedCors(true);
      setTimeout(() => setCopiedCors(false), 2000);
    } catch {
      // ignore clipboard restriction
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 animate-in fade-in duration-200">
      <div className="flex items-center justify-between">
        <BackButton contextText="Admin > Cloud Notes & Videos" />
      </div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-navy-100 dark:border-navy-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
              Cloud Storage Library
            </span>
            <span className="text-xs text-slate-400">• Supabase Storage & Cloudflare R2</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy-900 dark:text-white mt-1">
            Cloud Notes &amp; Videos
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Connect PDF notes and Unit Intro MP4 videos from Cloudflare R2 or Supabase Storage so Web &amp; APK stay lightweight and update instantly.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => openCreateModal('note')}
            className="px-4 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-600 text-navy-950 font-bold text-xs flex items-center gap-1.5 shadow-sm transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Add Note (PDF)</span>
          </button>
          <button
            type="button"
            onClick={() => openCreateModal('video')}
            className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-navy-950 font-bold text-xs flex items-center gap-1.5 shadow-sm transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Add Unit Video</span>
          </button>
        </div>
      </div>

      {notice && (
        <div
          className={`p-3.5 rounded-2xl border text-xs font-semibold flex items-center justify-between gap-3 ${
            notice.type === 'success'
              ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
              : 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-200'
          }`}
        >
          <div className="flex items-center gap-2">
            {notice.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
            )}
            <span>{notice.text}</span>
          </div>
          <button type="button" onClick={() => setNotice(null)} className="p-1 opacity-70 hover:opacity-100">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Setup Guide Card */}
      <div className="rounded-2xl bg-white dark:bg-navy-900 border border-navy-100 dark:border-navy-800 shadow-soft overflow-hidden">
        <button
          type="button"
          onClick={() => setShowGuide((prev) => !prev)}
          className="w-full px-5 py-3.5 flex items-center justify-between text-left hover:bg-slate-50 dark:hover:bg-navy-800/60 transition-colors"
        >
          <div className="flex items-center gap-2.5">
            <Cloud className="w-4 h-4 text-teal-600 dark:text-teal-400" />
            <span className="text-xs sm:text-sm font-bold text-navy-900 dark:text-white">
              Cloud Storage Setup Guide (Supabase Storage &amp; Cloudflare R2)
            </span>
          </div>
          {showGuide ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
        </button>

        {showGuide && (
          <div className="px-5 pb-5 pt-2 border-t border-slate-100 dark:border-navy-800 grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs text-slate-600 dark:text-slate-300">
            <div className="space-y-2">
              <p className="font-bold text-navy-900 dark:text-white">Step 1: Enable Database Table &amp; Bucket</p>
              <p>
                Run <code className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-navy-950 font-mono text-[11px]">supabase/patch_media_storage.sql</code> once in your Supabase SQL Editor. This creates <code className="font-mono text-[11px]">public.course_media</code> and the <code className="font-mono text-[11px]">codeviva-media</code> Storage bucket.
              </p>
              <p className="font-bold text-navy-900 dark:text-white pt-1">Step 2: Upload Media</p>
              <ul className="list-disc pl-4 space-y-1">
                <li><strong>Videos (MP4, $0 No Card):</strong> Upload <strong>Unit 1</strong> to <strong>Cloudinary</strong> (25 GB/mo free) and <strong>Units 2–5</strong> to <strong>ImageKit</strong> (20 GB/mo free) — or all 5 to <strong>Cloudflare R2</strong> — then paste the public URLs here using <em>External CDN (Cloudinary / ImageKit)</em>.</li>
                <li><strong>Notes (PDF):</strong> Upload to Supabase Storage <code className="font-mono text-[11px]">codeviva-media</code> or R2. Matching titles/filenames automatically upgrade bundled notes to cloud delivery.</li>
              </ul>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <p className="font-bold text-navy-900 dark:text-white">Cloudflare R2 CORS Rule (Required for PDF Viewer)</p>
                <button
                  type="button"
                  onClick={copyCors}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-navy-800 hover:bg-slate-200 dark:hover:bg-navy-700 text-[11px] font-bold flex items-center gap-1"
                >
                  {copiedCors ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedCors ? 'Copied' : 'Copy JSON'}</span>
                </button>
              </div>
              <pre className="p-3 rounded-xl bg-slate-950 text-emerald-300 font-mono text-[11px] overflow-x-auto leading-relaxed">
                {R2_CORS_SNIPPET}
              </pre>
            </div>
          </div>
        )}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex p-1 rounded-xl bg-white dark:bg-navy-900 border border-navy-100 dark:border-navy-800 gap-1">
          {(
            [
              { id: 'all', label: `All (${items.length})` },
              { id: 'note', label: `Notes (${items.filter((i) => i.mediaType === 'note').length})` },
              { id: 'video', label: `Unit Videos (${items.filter((i) => i.mediaType === 'video').length})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setTypeFilter(tab.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                typeFilter === tab.id
                  ? 'bg-[#0B1528] text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex p-1 rounded-xl bg-white dark:bg-navy-900 border border-navy-100 dark:border-navy-800 gap-1">
          {(['all', 'c', 'cpp'] as const).map((cid) => (
            <button
              key={cid}
              type="button"
              onClick={() => setCourseFilter(cid)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                courseFilter === cid
                  ? 'bg-teal-500 text-navy-950 shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800'
              }`}
            >
              {cid === 'all' ? 'All Courses' : cid === 'c' ? 'C Programming' : 'C++ Programming'}
            </button>
          ))}
        </div>
      </div>

      {/* Media Catalog Table / Cards */}
      {loading ? (
        <div className="p-10 text-center rounded-3xl bg-white dark:bg-navy-900 border border-navy-100 dark:border-navy-800 text-xs font-semibold text-slate-400">
          Loading cloud media catalog...
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="p-10 text-center rounded-3xl bg-white dark:bg-navy-900 border border-navy-100 dark:border-navy-800 space-y-2">
          <Cloud className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto" />
          <h3 className="text-sm font-bold text-navy-900 dark:text-white">
            No Cloud Notes or Videos Added Yet
          </h3>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            Your bundled local files still load as fallback. Click &ldquo;Add Note (PDF)&rdquo; or &ldquo;Add Unit Video&rdquo; to attach Cloudflare R2 or Supabase Storage URLs.
          </p>
        </div>
      ) : (
        <div className="bg-white dark:bg-navy-900 border border-navy-100 dark:border-navy-800 rounded-3xl shadow-soft overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 dark:border-navy-800 text-[10px] font-bold uppercase tracking-wider text-slate-400 bg-slate-50/70 dark:bg-navy-950/60">
                  <th className="py-3.5 px-4">Type</th>
                  <th className="py-3.5 px-4">Title &amp; File</th>
                  <th className="py-3.5 px-4">Course / Unit</th>
                  <th className="py-3.5 px-4">Provider</th>
                  <th className="py-3.5 px-4">Size</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-navy-800 text-xs">
                {filteredItems.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/70 dark:hover:bg-navy-800/40">
                    <td className="py-3.5 px-4">
                      {item.mediaType === 'note' ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-teal-100 dark:bg-teal-950 text-teal-700 dark:text-teal-300 font-bold text-[10px]">
                          <FileText className="w-3 h-3" /> PDF Note
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 font-bold text-[10px]">
                          <Film className="w-3 h-3" /> Unit Video
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 max-w-[260px]">
                      <p className="font-bold text-navy-900 dark:text-white truncate">{item.title}</p>
                      <p className="text-[11px] text-slate-400 truncate">{item.mediaUrl}</p>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="font-bold uppercase text-navy-900 dark:text-slate-200">
                        {item.courseId === 'cpp' ? 'C++' : 'C'}
                      </span>
                      {item.unitId && (
                        <span className="ml-1.5 text-[11px] font-mono text-slate-400">
                          ({item.unitId})
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 uppercase font-mono text-[11px] text-slate-500">
                      {item.storageProvider}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-[11px] text-slate-500">
                      {formatBytes(item.fileSizeBytes)}
                    </td>
                    <td className="py-3.5 px-4">
                      <button
                        type="button"
                        onClick={() => handleToggleActive(item)}
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                          item.isActive
                            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                            : 'bg-slate-200 text-slate-600 dark:bg-navy-800 dark:text-slate-400'
                        }`}
                      >
                        {item.isActive ? 'Active' : 'Hidden'}
                      </button>
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => openEditModal(item)}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-teal-600 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors"
                        title="Edit"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(item)}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors ml-1"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add / Edit Cloud Media Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/75 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-3xl bg-white dark:bg-navy-900 border border-navy-100 dark:border-navy-800 shadow-soft-lg overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 dark:border-navy-800 flex items-center justify-between">
              <h3 className="font-extrabold text-base text-navy-900 dark:text-white">
                {editingId ? 'Edit Cloud Media Item' : 'Add Cloud Note or Video'}
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-navy-900 dark:hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-4 max-h-[82vh] overflow-y-auto">
              {modalError && (
                <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-200 text-xs font-semibold">
                  {modalError}
                </div>
              )}

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Media Type
                  </label>
                  <select
                    value={mediaType}
                    onChange={(e) => setMediaType(e.target.value as CourseMediaType)}
                    className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-navy-700 text-navy-900 dark:text-white"
                  >
                    <option value="note">Study Note (PDF)</option>
                    <option value="video">Unit Intro Video (MP4)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Course
                  </label>
                  <select
                    value={courseId}
                    onChange={(e) => handleCourseChange(e.target.value as CourseId)}
                    className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-navy-700 text-navy-900 dark:text-white"
                  >
                    <option value="c">C Programming</option>
                    <option value="cpp">C++ Programming</option>
                  </select>
                </div>
              </div>

              {mediaType === 'video' && (
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Target Unit
                  </label>
                  <select
                    value={unitId}
                    onChange={(e) => setUnitId(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-navy-700 text-navy-900 dark:text-white"
                  >
                    {courseUnits.map((u) => (
                      <option key={u.id} value={u.id}>
                        Unit {u.unitNumber} — {u.title}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Optional Direct Supabase Upload */}
              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-navy-950 border border-dashed border-slate-300 dark:border-navy-700">
                <label className="flex items-center justify-between gap-3 cursor-pointer">
                  <div className="flex items-center gap-2 text-xs font-semibold text-navy-900 dark:text-white">
                    <Upload className="w-4 h-4 text-teal-600" />
                    <span>
                      {uploading
                        ? 'Uploading to Supabase Storage...'
                        : 'Upload file to Supabase (codeviva-media) or paste URL below'}
                    </span>
                  </div>
                  <input
                    type="file"
                    accept={mediaType === 'note' ? '.pdf,application/pdf' : '.mp4,.webm,video/mp4,video/webm'}
                    onChange={handleDirectUpload}
                    disabled={uploading}
                    className="hidden"
                  />
                  <span className="px-3 py-1.5 rounded-lg bg-teal-500 text-navy-950 text-[11px] font-bold flex-shrink-0">
                    Choose File
                  </span>
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Storage Provider
                  </label>
                  <select
                    value={storageProvider}
                    onChange={(e) => setStorageProvider(e.target.value as CourseMediaStorageProvider)}
                    className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-navy-700 text-navy-900 dark:text-white"
                  >
                    <option value="external">External CDN (Cloudinary / ImageKit)</option>
                    <option value="r2">Cloudflare R2</option>
                    <option value="supabase">Supabase Storage</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Display Order
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={sortOrder}
                    onChange={(e) => setSortOrder(Math.max(1, Number(e.target.value) || 1))}
                    className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-navy-700 text-navy-900 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                  Title *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder={mediaType === 'note' ? 'e.g. FCP Unit 1' : 'e.g. C Unit 1 Intro Video'}
                  className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-navy-700 text-navy-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                  Public File URL (R2 / Supabase / CDN) *
                </label>
                <input
                  type="url"
                  required
                  value={mediaUrl}
                  onChange={(e) => setMediaUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-navy-700 text-navy-900 dark:text-white font-mono"
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <label className="inline-flex items-center gap-2 text-xs font-semibold text-navy-900 dark:text-white cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isActive}
                    onChange={(e) => setIsActive(e.target.checked)}
                    className="rounded border-slate-300 text-teal-600 focus:ring-teal-500"
                  />
                  <span>Visible to Students</span>
                </label>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2 rounded-xl border border-slate-200 dark:border-navy-700 text-xs font-bold text-slate-600 dark:text-slate-300"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="px-5 py-2 rounded-xl bg-teal-500 hover:bg-teal-600 disabled:opacity-60 text-navy-950 text-xs font-bold flex items-center gap-1.5"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>{saving ? 'Saving...' : 'Save'}</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
