import React, { useState, useEffect } from 'react';
import { StageVisualDemo as StageVisualDemoData } from '@/types';
import { Play, Pause, ChevronLeft, ChevronRight, Sparkles, Cpu, Code2 } from 'lucide-react';

interface StageVisualDemoProps {
  demo: StageVisualDemoData;
}

const ShapePreview: React.FC<{ shape?: string }> = ({ shape }) => {
  if (!shape) return null;
  switch (shape) {
    case 'oval':
      return (
        <svg viewBox="0 0 120 48" className="w-28 h-12 flex-shrink-0">
          <rect x="6" y="6" width="108" height="36" rx="18" fill="#0f766e" fillOpacity="0.2" stroke="#2dd4bf" strokeWidth="2.5" />
          <text x="60" y="29" textAnchor="middle" fill="#99f6e4" fontSize="11" fontWeight="700">OVAL</text>
        </svg>
      );
    case 'parallelogram':
      return (
        <svg viewBox="0 0 120 48" className="w-28 h-12 flex-shrink-0">
          <polygon points="22,6 114,6 98,42 6,42" fill="#0369a1" fillOpacity="0.22" stroke="#38bdf8" strokeWidth="2.5" />
          <text x="60" y="29" textAnchor="middle" fill="#bae6fd" fontSize="10" fontWeight="700">I / O</text>
        </svg>
      );
    case 'rectangle':
      return (
        <svg viewBox="0 0 120 48" className="w-28 h-12 flex-shrink-0">
          <rect x="8" y="6" width="104" height="36" rx="4" fill="#4f46e5" fillOpacity="0.22" stroke="#818cf8" strokeWidth="2.5" />
          <text x="60" y="29" textAnchor="middle" fill="#c7d2fe" fontSize="10" fontWeight="700">PROCESS</text>
        </svg>
      );
    case 'diamond':
      return (
        <svg viewBox="0 0 120 56" className="w-28 h-14 flex-shrink-0">
          <polygon points="60,4 112,28 60,52 8,28" fill="#d97706" fillOpacity="0.22" stroke="#fbbf24" strokeWidth="2.5" />
          <text x="60" y="32" textAnchor="middle" fill="#fde68a" fontSize="9.5" fontWeight="700">DECISION</text>
        </svg>
      );
    case 'circle':
      return (
        <svg viewBox="0 0 60 48" className="w-16 h-12 flex-shrink-0">
          <circle cx="30" cy="24" r="18" fill="#9333ea" fillOpacity="0.22" stroke="#c084fc" strokeWidth="2.5" />
          <text x="30" y="28" textAnchor="middle" fill="#e9d5ff" fontSize="9" fontWeight="700">CONN</text>
        </svg>
      );
    case 'arrow':
      return (
        <svg viewBox="0 0 120 36" className="w-28 h-9 flex-shrink-0">
          <line x1="10" y1="18" x2="96" y2="18" stroke="#2dd4bf" strokeWidth="3" />
          <polygon points="94,10 112,18 94,26" fill="#2dd4bf" />
        </svg>
      );
    default:
      return null;
  }
};

export const StageVisualDemo: React.FC<StageVisualDemoProps> = ({ demo }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    setActiveIndex(0);
    setIsPlaying(false);
  }, [demo]);

  useEffect(() => {
    if (!isPlaying || demo.steps.length <= 1) return;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => {
        if (prev + 1 >= demo.steps.length) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1800);
    return () => window.clearInterval(id);
  }, [isPlaying, demo.steps.length]);

  const currentStep = demo.steps[activeIndex];
  if (!currentStep) return null;

  return (
    <div className="rounded-2xl border border-teal-500/30 bg-gradient-to-br from-[#0A172B] to-[#0E203D] text-slate-100 p-4 sm:p-5 space-y-4 shadow-soft">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-teal-300">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Step-by-Step Visual</span>
          </span>
          <h4 className="text-sm sm:text-base font-extrabold text-white mt-0.5">{demo.title}</h4>
          <p className="text-[11px] text-slate-400">{demo.caption}</p>
        </div>

        <div className="flex items-center gap-1.5 flex-shrink-0">
          <button
            type="button"
            onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
            disabled={activeIndex === 0}
            aria-label="Previous visual step"
            className="p-2 rounded-xl bg-white/5 hover:bg-white/15 disabled:opacity-35 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              if (!isPlaying && activeIndex === demo.steps.length - 1) setActiveIndex(0);
              setIsPlaying((p) => !p);
            }}
            className="px-3 py-1.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-navy-950 font-bold text-xs flex items-center gap-1.5 transition-all"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
            <span>{isPlaying ? 'Pause' : 'Animate'}</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveIndex((prev) => Math.min(demo.steps.length - 1, prev + 1))}
            disabled={activeIndex >= demo.steps.length - 1}
            aria-label="Next visual step"
            className="p-2 rounded-xl bg-white/5 hover:bg-white/15 disabled:opacity-35 transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Interactive Step Track */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
        {demo.steps.map((st, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setActiveIndex(idx);
            }}
            className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold whitespace-nowrap transition-all flex-shrink-0 ${
              idx === activeIndex
                ? 'bg-teal-500 text-navy-950 shadow-sm'
                : idx < activeIndex
                ? 'bg-teal-500/20 text-teal-200 border border-teal-500/30'
                : 'bg-white/5 text-slate-400 hover:bg-white/10'
            }`}
          >
            {idx + 1}. {st.label}
          </button>
        ))}
      </div>

      {/* Active Stage Showcase Card */}
      <div className="p-4 rounded-xl bg-[#071121] border border-white/10 space-y-3 transition-all duration-200">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          {currentStep.symbolShape && <ShapePreview shape={currentStep.symbolShape} />}
          <div className="space-y-1 flex-1">
            <span className="text-[10px] font-mono uppercase tracking-wider text-amber-300 font-bold">
              Step {activeIndex + 1} of {demo.steps.length}
            </span>
            <h5 className="text-sm font-bold text-white">{currentStep.label}</h5>
            <p className="text-xs text-slate-300 leading-relaxed">{currentStep.detail}</p>
          </div>
        </div>

        {currentStep.codeHighlight && (
          <div className="p-3 rounded-xl bg-slate-950 border border-emerald-500/30 flex items-center gap-2 font-mono text-xs text-emerald-300 overflow-x-auto">
            <Code2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
            <span>{currentStep.codeHighlight}</span>
          </div>
        )}

        {currentStep.memoryState && Object.keys(currentStep.memoryState).length > 0 && (
          <div className="space-y-1.5 pt-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-300 flex items-center gap-1">
              <Cpu className="w-3.5 h-3.5" />
              <span>RAM Memory Box Snapshot</span>
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {Object.entries(currentStep.memoryState).map(([varName, val]) => (
                <div
                  key={varName}
                  className="p-2.5 rounded-xl bg-indigo-950/60 border border-indigo-400/30 flex flex-col justify-between"
                >
                  <span className="text-[10px] font-mono text-indigo-300 truncate">{varName}</span>
                  <span className="text-sm font-mono font-extrabold text-white mt-0.5">{val}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
