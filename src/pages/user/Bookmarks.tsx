import React, { useState } from 'react';
import { cNotes, cppNotes, NoteFileEntry } from 'virtual:notes-manifest';
import { BackButton } from '@/components/common/BackButton';
import { useBackInterceptor } from '@/context/NavigationContext';
import { BookOpen, FileText, Eye, Download, ExternalLink, X, ArrowRight } from 'lucide-react';

interface BookmarksProps {
  onNavigate: (route: string) => void;
  selectedCourse?: 'c' | 'cpp' | null;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export const Bookmarks: React.FC<BookmarksProps> = ({ onNavigate, selectedCourse = null }) => {
  const [activeNote, setActiveNote] = useState<NoteFileEntry | null>(null);

  useBackInterceptor(activeNote !== null, () => setActiveNote(null));

  // =========================================================================
  // PAGE 2: SELECTED COURSE NOTES PAGE (C Programming OR C++ Programming)
  // =========================================================================
  if (selectedCourse === 'c' || selectedCourse === 'cpp') {
    const isC = selectedCourse === 'c';
    const activeNotes = isC ? cNotes : cppNotes;

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 animate-in fade-in duration-200">
        {/* Top Back Navigation & Page Header */}
        <div className="flex flex-col gap-4 pb-5 border-b border-navy-100 dark:border-navy-800">
          <div className="flex items-center justify-between">
            <BackButton
              label="Back to Notes"
              fallback={{ page: 'bookmarks' }}
              contextText={isC ? 'C Programming Notes' : 'C++ Programming Notes'}
              onClick={() => {
                setActiveNote(null);
                onNavigate('bookmarks');
              }}
            />
          </div>

          <div className="flex items-center gap-3.5">
            <div
              className={`w-12 h-12 rounded-2xl flex items-center justify-center font-mono font-black text-lg flex-shrink-0 ${
                isC
                  ? 'bg-teal-500 text-navy-950'
                  : 'bg-purple-600 text-white'
              }`}
            >
              {isC ? 'C' : 'C++'}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-400">
                  Personal Study Vault
                </span>
                <span className="text-xs text-slate-400">
                  • {activeNotes.length} {activeNotes.length === 1 ? 'Note' : 'Notes'}
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-navy-900 dark:text-white mt-1">
                {isC ? 'C Programming Notes' : 'C++ Programming Notes'}
              </h1>
            </div>
          </div>
        </div>

        {/* Notes Grid */}
        {activeNotes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {activeNotes.map((note, idx) => (
              <div
                key={note.id}
                className="p-5 rounded-2xl bg-white dark:bg-navy-900 border border-navy-100 dark:border-navy-800 shadow-soft hover:shadow-soft-md transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        isC
                          ? 'bg-teal-100 dark:bg-teal-950 text-teal-700 dark:text-teal-400'
                          : 'bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-400'
                      }`}
                    >
                      {isC ? 'C Programming' : 'C++ Programming'} • Note {idx + 1}
                    </span>
                    <span className="text-[11px] font-mono text-slate-400">
                      {formatFileSize(note.sizeBytes)}
                    </span>
                  </div>

                  <h3 className="font-bold text-base text-navy-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors line-clamp-2">
                    {note.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 truncate">{note.fileName}</p>
                </div>

                <div className="mt-5 pt-3 border-t border-navy-100 dark:border-navy-800 flex items-center justify-between gap-2">
                  <button
                    onClick={() => setActiveNote(note)}
                    className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                      isC
                        ? 'bg-teal-500 hover:bg-teal-600 text-navy-950'
                        : 'bg-purple-600 hover:bg-purple-500 text-white'
                    }`}
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View Note</span>
                  </button>

                  <a
                    href={note.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-xl border border-slate-200 dark:border-navy-700 text-slate-500 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
                    title="Open in new tab"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>

                  <a
                    href={note.url}
                    download={note.fileName}
                    className="p-2 rounded-xl border border-slate-200 dark:border-navy-700 text-slate-500 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
                    title="Download PDF"
                  >
                    <Download className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-16 text-center rounded-3xl bg-white dark:bg-navy-900 border border-navy-100 dark:border-navy-800 p-8 shadow-soft">
            <BookOpen className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
            <h3 className="text-base font-bold text-navy-900 dark:text-white">
              {isC ? 'No C Programming Notes Found' : 'No C++ Programming Notes Found'}
            </h3>
            <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
              Add PDF notes inside the corresponding folder in notes/ to view them here.
            </p>
          </div>
        )}

        {/* Embedded PDF Reader Modal */}
        {activeNote && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-navy-950/80 backdrop-blur-sm animate-in fade-in duration-150">
            <div className="bg-white dark:bg-navy-900 border border-navy-100 dark:border-navy-800 rounded-3xl w-full max-w-5xl h-[88vh] flex flex-col shadow-soft-lg overflow-hidden">
              <div className="px-5 py-3.5 border-b border-navy-100 dark:border-navy-800 flex items-center justify-between gap-3 bg-slate-50/60 dark:bg-navy-950/60">
                <div className="min-w-0">
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider ${
                      isC ? 'text-teal-600 dark:text-teal-400' : 'text-purple-600 dark:text-purple-400'
                    }`}
                  >
                    {isC ? 'C Programming' : 'C++ Programming'}
                  </span>
                  <h3 className="font-bold text-sm sm:text-base text-navy-900 dark:text-white truncate">
                    {activeNote.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  <a
                    href={activeNote.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-navy-700 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800 flex items-center gap-1.5"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Open Tab</span>
                  </a>
                  <a
                    href={activeNote.url}
                    download={activeNote.fileName}
                    className="px-3 py-1.5 rounded-xl bg-teal-500 hover:bg-teal-600 text-navy-950 text-xs font-bold flex items-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Download</span>
                  </a>
                  <button
                    onClick={() => setActiveNote(null)}
                    className="p-1.5 rounded-xl text-slate-400 hover:text-navy-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="flex-1 bg-slate-100 dark:bg-navy-950">
                <iframe
                  src={activeNote.url}
                  title={activeNote.title}
                  className="w-full h-full border-0"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // PAGE 1: NOTES SELECTION PAGE (Two Cards: C Programming & C++ Programming)
  // =========================================================================
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 animate-in fade-in duration-200">
      {/* Top Back Navigation Bar */}
      <div className="flex items-center justify-between">
        <BackButton contextText="Notes" />
      </div>

      {/* Header */}
      <div className="pb-5 border-b border-navy-100 dark:border-navy-800">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-400">
            Personal Study Vault
          </span>
          <span className="text-xs text-slate-400">• Notes</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy-900 dark:text-white mt-1 flex items-center gap-2.5">
          <FileText className="w-6 h-6 text-teal-500" />
          <span>Notes</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          Choose a course to view and download notes.
        </p>
      </div>

      {/* Two Course Cards: C Programming and C++ Programming */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl">
        <button
          onClick={() => onNavigate('notes-c')}
          className="p-6 rounded-3xl bg-white dark:bg-navy-900 border border-navy-100 dark:border-navy-800 hover:border-teal-400 dark:hover:border-teal-500 shadow-soft hover:shadow-soft-md text-left transition-all flex items-center justify-between gap-4 group active:scale-[0.99]"
        >
          <div className="flex items-center gap-4 min-w-0">
            <div className="w-14 h-14 rounded-2xl bg-teal-100 dark:bg-teal-950 text-teal-700 dark:text-teal-400 flex items-center justify-center font-mono font-black text-xl flex-shrink-0">
              C
            </div>
            <div className="min-w-0">
              <h2 className="text-lg font-extrabold text-navy-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors truncate">
                C Programming
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                {cNotes.length} {cNotes.length === 1 ? 'Note' : 'Notes'} Available
              </p>
            </div>
          </div>
          <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-teal-500 group-hover:translate-x-1 transition-all flex-shrink-0" />
        </button>

        <button
          onClick={() => onNavigate('notes-cpp')}
          className="p-6 rounded-3xl bg-white dark:bg-navy-900 border border-navy-100 dark:border-navy-800 hover:border-purple-400 dark:hover:border-purple-500 shadow-soft hover:shadow-soft-md text-left transition-all flex items-center justify-between gap-4 group active:scale-[0.99]"
        >
          <div className="flex items-center gap-4 min-w-0">
            <div className="w-14 h-14 rounded-2xl bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-400 flex items-center justify-center font-mono font-black text-lg flex-shrink-0">
              C++
            </div>
            <div className="min-w-0">
              <h2 className="text-lg font-extrabold text-navy-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors truncate">
                C++ Programming
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                {cppNotes.length} {cppNotes.length === 1 ? 'Note' : 'Notes'} Available
              </p>
            </div>
          </div>
          <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-purple-500 group-hover:translate-x-1 transition-all flex-shrink-0" />
        </button>
      </div>
    </div>
  );
};
