import React, { useState } from 'react';

/* -------------------------------------------------------------------------- */
/* TOPIC 1: 1D Array Locker, 0-Based Address & Insert-Shift Explorer          */
/* -------------------------------------------------------------------------- */
export const ArrayLockerExplorer: React.FC = () => {
  const [mode, setMode] = useState<'full' | 'partial' | 'insert'>('full');
  const [selectedIdx, setSelectedIdx] = useState<number>(2);

  const presets: Record<'full' | 'partial' | 'insert', { title: string; code: string; arr: (number | string)[]; note: string }> = {
    full: {
      title: 'Full Initialization',
      code: 'int marks[5] = {85, 92, 78, 95, 88};',
      arr: [85, 92, 78, 95, 88],
      note: 'Contiguous RAM: every int box is 4 bytes apart (1000 -> 1004 -> 1008 -> 1012 -> 1016). Index goes 0 to size - 1 (0..4).',
    },
    partial: {
      title: 'Partial Init (Auto Zero-Fill)',
      code: 'int score[5] = {10, 20};',
      arr: [10, 20, 0, 0, 0],
      note: 'When you provide fewer values than size, C automatically fills all remaining slots with 0 (unlike uninitialized garbage!).',
    },
    insert: {
      title: 'Insert 99 at Index 2 (Shifted Right)',
      code: '// Backward shift: n-1 down to 2, then a[2] = 99',
      arr: [85, 92, 99, 78, 95],
      note: '78 and 95 shifted right by 1 locker BEFORE placing 99 into index 2 so no value was overwritten!',
    },
  };

  const cur = presets[mode];
  const baseAddr = 1000;

  return (
    <div className="rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-[#0A172B] to-[#0E203D] text-slate-100 p-4 sm:p-5 space-y-4 shadow-md">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-300">
            Interactive Explorer • Contiguous Memory Lockers
          </span>
          <h4 className="text-sm sm:text-base font-extrabold text-white mt-0.5">
            Tap Any Locker to Inspect Index, Value & RAM Address
          </h4>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(['full', 'partial', 'insert'] as const).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
                mode === m
                  ? 'bg-emerald-500 text-slate-950'
                  : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {m === 'full' ? 'Full Init' : m === 'partial' ? 'Partial {10,20}' : 'Insert Shift'}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-xl bg-slate-950/80 border border-slate-800 px-3 py-2 font-mono text-xs text-cyan-300 overflow-x-auto">
        {cur.code}
      </div>

      <div className="grid grid-cols-5 gap-2">
        {cur.arr.map((val, idx) => {
          const isSelected = selectedIdx === idx;
          return (
            <button
              key={idx}
              onClick={() => setSelectedIdx(idx)}
              className={`rounded-xl p-2.5 text-center border transition ${
                isSelected
                  ? 'bg-indigo-600/30 border-cyan-400 ring-1 ring-cyan-400/60'
                  : 'bg-slate-900/70 border-slate-700 hover:border-slate-500'
              }`}
            >
              <div className="text-[10px] font-mono text-amber-300">[{idx}]</div>
              <div className="text-lg font-extrabold text-white my-0.5">{val}</div>
              <div className="text-[10px] font-mono text-slate-400">@{baseAddr + idx * 4}</div>
            </button>
          );
        })}
      </div>

      <div className="rounded-xl bg-slate-900/70 border border-slate-800 p-3 text-xs space-y-1">
        <div className="font-semibold text-emerald-300">
          Selected Slot: <code className="text-white">arr[{selectedIdx}]</code> ={' '}
          <span className="text-cyan-300 font-bold">{cur.arr[selectedIdx]}</span> (Address{' '}
          <code>{baseAddr + selectedIdx * 4}</code>, offset +{selectedIdx * 4} bytes)
        </div>
        <p className="text-slate-300 leading-relaxed">{cur.note}</p>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* TOPIC 2: 2D Matrix Explorer (Indexing, Addition, Multiplication, Transpose)*/
/* -------------------------------------------------------------------------- */
export const Matrix2DGridExplorer: React.FC = () => {
  const [op, setOp] = useState<'add' | 'mul' | 'trans'>('mul');
  const [selCell, setSelCell] = useState<[number, number]>([0, 0]);

  const A = [
    [1, 2],
    [3, 4],
  ];
  const B = [
    [5, 6],
    [7, 8],
  ];
  const AT = [
    [1, 3],
    [2, 4],
  ];
  const CAdd = [
    [6, 8],
    [10, 12],
  ];
  const CMul = [
    [19, 22],
    [43, 50],
  ];

  const [r, c] = selCell;
  const activeResult = op === 'add' ? CAdd : op === 'mul' ? CMul : AT;

  const explainCell = () => {
    if (op === 'add') {
      return `C[${r}][${c}] = A[${r}][${c}] (${A[r][c]}) + B[${r}][${c}] (${B[r][c]}) = ${CAdd[r][c]}`;
    }
    if (op === 'trans') {
      return `T[${r}][${c}] = A[${c}][${r}] = ${AT[r][c]} (Row ${r} and Column ${c} swapped!)`;
    }
    const p1 = `${A[r][0]} * ${B[0][c]}`;
    const p2 = `${A[r][1]} * ${B[1][c]}`;
    return `C[${r}][${c}] = Row ${r} of A dot Col ${c} of B = (${p1}) + (${p2}) = ${A[r][0] * B[0][c]} + ${A[r][1] * B[1][c]} = ${CMul[r][c]}`;
  };

  return (
    <div className="rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-[#0A172B] to-[#0E203D] text-slate-100 p-4 sm:p-5 space-y-4 shadow-md">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-300">
            Interactive Matrix Lab • Click Any Output Cell C[i][j]
          </span>
          <h4 className="text-sm sm:text-base font-extrabold text-white mt-0.5">
            Watch How Nested Loops Compute Every 2D Grid Cell
          </h4>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { id: 'add', label: 'A + B (Add)' },
              { id: 'mul', label: 'A × B (Multiply)' },
              { id: 'trans', label: 'Aᵀ (Transpose)' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              onClick={() => setOp(item.id)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
                op === item.id
                  ? 'bg-emerald-500 text-slate-950'
                  : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center text-center">
        <div className="rounded-xl bg-slate-900/70 border border-slate-800 p-3">
          <div className="text-[11px] font-bold text-slate-400 mb-2">Matrix A (2×2)</div>
          <div className="grid grid-cols-2 gap-1.5 max-w-[120px] mx-auto">
            {A.map((row, ri) =>
              row.map((val, ci) => {
                const hi =
                  (op === 'add' && ri === r && ci === c) ||
                  (op === 'mul' && ri === r) ||
                  (op === 'trans' && ri === c && ci === r);
                return (
                  <div
                    key={`${ri}-${ci}`}
                    className={`rounded-lg py-1.5 font-mono text-sm font-bold border ${
                      hi ? 'bg-amber-500/25 border-amber-400 text-amber-200' : 'bg-slate-950 border-slate-800 text-slate-300'
                    }`}
                  >
                    {val}
                  </div>
                );
              })
            )}
          </div>
        </div>

        {op !== 'trans' && (
          <div className="rounded-xl bg-slate-900/70 border border-slate-800 p-3">
            <div className="text-[11px] font-bold text-slate-400 mb-2">Matrix B (2×2)</div>
            <div className="grid grid-cols-2 gap-1.5 max-w-[120px] mx-auto">
              {B.map((row, ri) =>
                row.map((val, ci) => {
                  const hi =
                    (op === 'add' && ri === r && ci === c) ||
                    (op === 'mul' && ci === c);
                  return (
                    <div
                      key={`${ri}-${ci}`}
                      className={`rounded-lg py-1.5 font-mono text-sm font-bold border ${
                        hi ? 'bg-cyan-500/25 border-cyan-400 text-cyan-200' : 'bg-slate-950 border-slate-800 text-slate-300'
                      }`}
                    >
                      {val}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}

        <div className={`rounded-xl bg-slate-900/70 border border-emerald-500/30 p-3 ${op === 'trans' ? 'sm:col-span-2' : ''}`}>
          <div className="text-[11px] font-bold text-emerald-300 mb-2">
            Result {op === 'trans' ? 'T' : 'C'} (Tap Cell)
          </div>
          <div className="grid grid-cols-2 gap-1.5 max-w-[130px] mx-auto">
            {activeResult.map((row, ri) =>
              row.map((val, ci) => {
                const isSel = ri === r && ci === c;
                return (
                  <button
                    key={`${ri}-${ci}`}
                    onClick={() => setSelCell([ri, ci])}
                    className={`rounded-lg py-1.5 font-mono text-sm font-extrabold border transition ${
                      isSel
                        ? 'bg-emerald-500 text-slate-950 border-emerald-300'
                        : 'bg-slate-950 text-white border-slate-700 hover:border-emerald-400'
                    }`}
                  >
                    {val}
                  </button>
                );
              })
            )}
          </div>
        </div>
      </div>

      <div className="rounded-xl bg-slate-950/80 border border-slate-800 px-3.5 py-2.5 text-xs font-mono text-cyan-200">
        {explainCell()}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* TOPIC 3: Null Terminator '\0' & Palindrome Two-Pointer Inspector           */
/* -------------------------------------------------------------------------- */
export const NullStringMemoryExplorer: React.FC = () => {
  const [word, setWord] = useState<'HOME' | 'abbba' | 'Dennis Ritchie'>('HOME');
  const chars = Array.from(word);

  const isPal = (s: string) => s === s.split('').reverse().join('');

  return (
    <div className="rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-[#0A172B] to-[#0E203D] text-slate-100 p-4 sm:p-5 space-y-4 shadow-md">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-300">
            Interactive String Memory Grid • Why \0 Matters
          </span>
          <h4 className="text-sm sm:text-base font-extrabold text-white mt-0.5">
            See Every Character Byte + Hidden Null Terminator in RAM
          </h4>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(['HOME', 'abbba', 'Dennis Ritchie'] as const).map((w) => (
            <button
              key={w}
              onClick={() => setWord(w)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
                word === w
                  ? 'bg-emerald-500 text-slate-950'
                  : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
              }`}
            >
              "{w}"
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {chars.map((ch, idx) => (
          <div
            key={idx}
            className="rounded-lg bg-slate-900 border border-slate-700 px-2.5 py-1.5 text-center min-w-[38px]"
          >
            <div className="text-[10px] font-mono text-slate-400">[{idx}]</div>
            <div className="text-sm font-mono font-bold text-white">
              {ch === ' ' ? '␣' : ch}
            </div>
          </div>
        ))}
        <div className="rounded-lg bg-rose-500/20 border border-rose-400/60 px-2.5 py-1.5 text-center min-w-[44px]">
          <div className="text-[10px] font-mono text-rose-300">[{chars.length}]</div>
          <div className="text-sm font-mono font-extrabold text-rose-200">\0</div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
        <div className="rounded-xl bg-slate-900/75 border border-slate-800 p-2.5">
          <span className="text-slate-400 block">strlen(str)</span>
          <strong className="text-cyan-300 font-mono text-sm">{chars.length} chars</strong>
        </div>
        <div className="rounded-xl bg-slate-900/75 border border-slate-800 p-2.5">
          <span className="text-slate-400 block">Minimum sizeof(str)</span>
          <strong className="text-amber-300 font-mono text-sm">{chars.length + 1} bytes (+ \0)</strong>
        </div>
        <div className="rounded-xl bg-slate-900/75 border border-slate-800 p-2.5">
          <span className="text-slate-400 block">scanf("%s") vs fgets()</span>
          <strong className="text-emerald-300 font-mono text-xs">
            {word.includes(' ')
              ? 'scanf stops -> "Dennis" | fgets keeps space!'
              : isPal(word)
              ? 'Palindrome? YES (symmetrical!)'
              : 'Palindrome? NO'}
          </strong>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* TOPIC 4: <string.h> Live Functions Simulator (strlen/strcpy/strcat/strcmp) */
/* -------------------------------------------------------------------------- */
export const StringFunctionsPlayground: React.FC = () => {
  const [s1, setS1] = useState('Hello, ');
  const [s2, setS2] = useState('C World');

  const cmpVal = (() => {
    const minLen = Math.min(s1.length, s2.length);
    for (let i = 0; i < minLen; i++) {
      if (s1.charCodeAt(i) !== s2.charCodeAt(i)) {
        return s1.charCodeAt(i) - s2.charCodeAt(i);
      }
    }
    return s1.length - s2.length;
  })();

  const reversedS2 = s2.split('').reverse().join('');

  return (
    <div className="rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-[#0A172B] to-[#0E203D] text-slate-100 p-4 sm:p-5 space-y-4 shadow-md">
      <div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-300">
          Interactive String Lab • Test &lt;string.h&gt; Live
        </span>
        <h4 className="text-sm sm:text-base font-extrabold text-white mt-0.5">
          Edit s1 and s2 to See strlen, strcat, strcmp, and Reverse Results Instantly
        </h4>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <label className="text-xs space-y-1 block">
          <span className="text-slate-300 font-semibold">String s1</span>
          <input
            type="text"
            value={s1}
            maxLength={24}
            onChange={(e) => setS1(e.target.value)}
            className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-1.5 font-mono text-xs text-white focus:outline-none focus:border-cyan-400"
          />
        </label>
        <label className="text-xs space-y-1 block">
          <span className="text-slate-300 font-semibold">String s2</span>
          <input
            type="text"
            value={s2}
            maxLength={24}
            onChange={(e) => setS2(e.target.value)}
            className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-1.5 font-mono text-xs text-white focus:outline-none focus:border-cyan-400"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs font-mono">
        <div className="rounded-xl bg-slate-900/75 border border-slate-800 p-2.5">
          <span className="text-slate-400 block">strlen(s1) / strlen(s2)</span>
          <span className="text-cyan-300 font-bold">
            {s1.length} chars / {s2.length} chars
          </span>
        </div>
        <div className="rounded-xl bg-slate-900/75 border border-slate-800 p-2.5">
          <span className="text-slate-400 block">strcat(copy_s1, s2)</span>
          <span className="text-emerald-300 font-bold break-all">"{s1 + s2}"</span>
        </div>
        <div className="rounded-xl bg-slate-900/75 border border-slate-800 p-2.5">
          <span className="text-slate-400 block">strcmp(s1, s2)</span>
          <span className="text-amber-300 font-bold">
            {cmpVal === 0 ? '0 (EQUAL!)' : cmpVal < 0 ? `${cmpVal} (< 0: s1 < s2)` : `+${cmpVal} (> 0: s1 > s2)`}
          </span>
        </div>
        <div className="rounded-xl bg-slate-900/75 border border-slate-800 p-2.5">
          <span className="text-slate-400 block">In-Place Reverse(s2)</span>
          <span className="text-purple-300 font-bold break-all">"{reversedS2}"</span>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* TOPIC 5: Binary Search & Bubble Sort Interactive Stepper                   */
/* -------------------------------------------------------------------------- */
export const SearchAndSortVisualizer: React.FC = () => {
  const [tab, setTab] = useState<'bsearch' | 'bubble'>('bsearch');
  const [stepIdx, setStepIdx] = useState(0);

  const sortedArr = [5, 12, 18, 25, 31, 40, 55];
  const bSteps = [
    { low: 0, high: 6, mid: 3, msg: 'Step 1: mid = (0+6)/2 = 3 -> arr[3]=25 < 40 -> move low = mid + 1 (4)' },
    { low: 4, high: 6, mid: 5, msg: 'Step 2: mid = (4+6)/2 = 5 -> arr[5]=40 == 40! Found key 40 at index 5!' },
  ];

  const sortSteps = [
    { arr: [5, 1, 4, 2, 8], msg: 'Initial unsorted array [5, 1, 4, 2, 8]' },
    { arr: [1, 4, 2, 5, 8], msg: 'After Pass 1 (i=0): 5 & 8 settled on right -> [1, 4, 2, | 5, 8]' },
    { arr: [1, 2, 4, 5, 8], msg: 'After Pass 2 (i=1): 4 settled! Fully sorted -> [1, 2, 4, 5, 8]' },
  ];

  const curB = bSteps[Math.min(stepIdx, bSteps.length - 1)];
  const curS = sortSteps[Math.min(stepIdx, sortSteps.length - 1)];

  return (
    <div className="rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-[#0A172B] to-[#0E203D] text-slate-100 p-4 sm:p-5 space-y-4 shadow-md">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-300">
            Interactive Algorithm Stepper • Search & Sort
          </span>
          <h4 className="text-sm sm:text-base font-extrabold text-white mt-0.5">
            {tab === 'bsearch' ? 'Binary Search for Key = 40' : 'Bubble Sort Ascending Passes'}
          </h4>
        </div>
        <div className="flex gap-1.5">
          <button
            onClick={() => {
              setTab('bsearch');
              setStepIdx(0);
            }}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
              tab === 'bsearch' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300'
            }`}
          >
            Binary Search
          </button>
          <button
            onClick={() => {
              setTab('bubble');
              setStepIdx(0);
            }}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
              tab === 'bubble' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300'
            }`}
          >
            Bubble Sort
          </button>
        </div>
      </div>

      {tab === 'bsearch' ? (
        <div className="grid grid-cols-7 gap-1.5">
          {sortedArr.map((v, i) => {
            const inWindow = i >= curB.low && i <= curB.high;
            const isMid = i === curB.mid;
            return (
              <div
                key={i}
                className={`rounded-xl p-2 text-center border ${
                  isMid
                    ? 'bg-emerald-500/25 border-emerald-400 text-emerald-200'
                    : inWindow
                    ? 'bg-slate-900 border-cyan-500/50 text-white'
                    : 'bg-slate-950/60 border-slate-800 text-slate-600'
                }`}
              >
                <div className="text-[10px] font-mono">[{i}]</div>
                <div className="font-bold text-sm">{v}</div>
                <div className="text-[9px] font-mono text-amber-300">
                  {isMid ? 'MID' : i === curB.low ? 'LOW' : i === curB.high ? 'HIGH' : ''}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-5 gap-2">
          {curS.arr.map((v, i) => (
            <div key={i} className="rounded-xl p-2.5 text-center border bg-slate-900 border-indigo-400/40">
              <div className="text-[10px] font-mono text-slate-400">[{i}]</div>
              <div className="font-extrabold text-base text-white">{v}</div>
            </div>
          ))}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-950/80 border border-slate-800 px-3 py-2 text-xs">
        <span className="text-cyan-200 font-mono">{tab === 'bsearch' ? curB.msg : curS.msg}</span>
        <button
          onClick={() =>
            setStepIdx((prev) =>
              tab === 'bsearch' ? (prev + 1) % bSteps.length : (prev + 1) % sortSteps.length
            )
          }
          className="px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-[11px] transition shrink-0"
        >
          Next Step →
        </button>
      </div>
    </div>
  );
};
