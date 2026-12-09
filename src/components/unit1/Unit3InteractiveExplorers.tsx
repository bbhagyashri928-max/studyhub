import React, { useState } from 'react';

/* -------------------------------------------------------------------------- */
/* TOPIC 1 • STAGE 1: Control Flow 3 Families Explorer                        */
/* -------------------------------------------------------------------------- */
export const ControlFlowFamiliesExplorer: React.FC = () => {
  const families = [
    {
      id: 'dec',
      title: '1. Decision / Conditional',
      items: ['Simple if', 'if-else', 'Nested if-else', 'else-if ladder', 'switch-case'],
      summary: 'Checks conditions (non-zero = True, 0 = False) and runs matching branches.',
      analogy: 'Traffic intersection: pick Left or Right depending on whether the signal is Green.',
    },
    {
      id: 'loop',
      title: '2. Looping / Iterative',
      items: ['while (pre-test)', 'do-while (post-test)', 'for (compact header)', 'Nested loops'],
      summary: 'Repeats a block cleanly until a stop condition becomes false.',
      analogy: 'Washing machine spin cycle: repeats rinse steps until timer hits 0.',
    },
    {
      id: 'jmp',
      title: '3. Branching / Jumps',
      items: ['break;', 'continue;', 'goto label;'],
      summary: 'Alters normal flow immediately: exit loop/switch, skip 1 pass, or jump to label.',
      analogy: 'Emergency Exit (break) vs Skip Song Button (continue).',
    },
  ];
  const [sel, setSel] = useState(families[0].id);
  const cur = families.find((f) => f.id === sel) || families[0];

  return (
    <div className="rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-[#0A172B] to-[#0E203D] text-slate-100 p-4 sm:p-5 space-y-4 shadow-md">
      <div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-300">
          Interactive Map • The 3 Control Flow Categories in C
        </span>
        <h4 className="text-sm sm:text-base font-extrabold text-white mt-0.5">
          Tap a Category to Explore Every Statement Inside It
        </h4>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        {families.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setSel(f.id)}
            className={`px-3 py-2.5 rounded-xl text-left text-xs font-bold border transition-all ${
              sel === f.id
                ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                : 'bg-slate-900/75 border-slate-700 text-slate-300 hover:border-slate-500'
            }`}
          >
            {f.title}
          </button>
        ))}
      </div>

      <div className="p-3.5 rounded-xl bg-slate-950/90 border border-slate-700 space-y-2 text-xs">
        <div className="flex flex-wrap gap-1.5">
          {cur.items.map((it) => (
            <span key={it} className="px-2.5 py-1 rounded-lg bg-indigo-500/20 border border-indigo-400/40 font-mono text-indigo-200 font-bold">
              {it}
            </span>
          ))}
        </div>
        <p className="text-slate-200">{cur.summary}</p>
        <div className="text-emerald-300 font-semibold">Analogy: {cur.analogy}</div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* TOPIC 1 • STAGES 2–6: Live if / else-if Ladder & Leap Year Simulator       */
/* -------------------------------------------------------------------------- */
export const IfBranchPathSimulator: React.FC = () => {
  const [marks, setMarks] = useState(82);
  const [year, setYear] = useState(1900);

  const isLeap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
  const ladder = [
    { label: 'if (marks >= 90)', result: 'Grade A', active: marks >= 90 },
    { label: 'else if (marks >= 75)', result: 'Grade B', active: marks < 90 && marks >= 75 },
    { label: 'else if (marks >= 50)', result: 'Grade C', active: marks < 75 && marks >= 50 },
    { label: 'else', result: 'Needs Retake', active: marks < 50 },
  ];

  return (
    <div className="rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-[#0A172B] to-[#0E203D] text-slate-100 p-4 sm:p-5 space-y-4 shadow-md">
      <div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-300">
          Interactive Simulator • else-if Ladder &amp; Century Leap Rule
        </span>
        <h4 className="text-sm sm:text-base font-extrabold text-white mt-0.5">
          Slide Marks &amp; Pick Century Years to See Which Branch Runs
        </h4>
      </div>

      <div className="space-y-2 text-xs">
        <label className="block bg-slate-900/75 border border-slate-700/80 rounded-xl p-3 space-y-1.5">
          <div className="flex justify-between font-bold">
            <span>Student Marks</span>
            <span className="font-mono text-cyan-300">{marks}</span>
          </div>
          <input type="range" min={20} max={100} value={marks} onChange={(e) => setMarks(Number(e.target.value))} className="w-full accent-cyan-400" />
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-mono">
          {ladder.map((step) => (
            <div
              key={step.label}
              className={`p-2.5 rounded-xl border flex items-center justify-between ${
                step.active
                  ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200 font-bold'
                  : 'bg-slate-950/70 border-slate-800 text-slate-500'
              }`}
            >
              <span>{step.label}</span>
              <span>{step.active ? `→ ${step.result}` : 'skipped'}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="p-3 rounded-xl bg-slate-950/90 border border-slate-700 space-y-2 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-bold text-amber-300">Test Century &amp; Normal Years:</span>
          <div className="flex gap-1.5">
            {[1900, 2000, 2024, 2025].map((y) => (
              <button
                key={y}
                type="button"
                onClick={() => setYear(y)}
                className={`px-2.5 py-1 rounded-lg font-mono font-bold border ${year === y ? 'bg-cyan-500 text-slate-950 border-cyan-300' : 'bg-slate-900 text-slate-300 border-slate-700'}`}
              >
                {y}
              </button>
            ))}
          </div>
        </div>
        <div className="font-mono text-slate-200">
          Year {year}: <span className={isLeap ? 'text-emerald-300 font-bold' : 'text-rose-300 font-bold'}>
            {isLeap ? 'Leap Year (Feb = 29 days)' : 'Common Year (Feb = 28 days)'}
          </span>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* TOPIC 2 • ALL STAGES: switch-case & Fall-Through Live Simulator            */
/* -------------------------------------------------------------------------- */
export const SwitchFallThroughSimulator: React.FC = () => {
  const [grade, setGrade] = useState<'A' | 'B' | 'C' | 'Z'>('B');
  const [hasBreak, setHasBreak] = useState(true);

  const cases = [
    { key: 'A', msg: 'Outstanding!' },
    { key: 'B', msg: 'Excellent!' },
    { key: 'C', msg: 'Well Done!' },
    { key: 'default', msg: 'Invalid grade' },
  ];

  const matchIdx = grade === 'A' ? 0 : grade === 'B' ? 1 : grade === 'C' ? 2 : 3;
  const ranList = hasBreak ? [cases[matchIdx]] : cases.slice(matchIdx);

  return (
    <div className="rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-[#0A172B] to-[#0E203D] text-slate-100 p-4 sm:p-5 space-y-4 shadow-md">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-300">
            Interactive Simulator • switch-case vs Missing break;
          </span>
          <h4 className="text-sm sm:text-base font-extrabold text-white mt-0.5">
            Toggle break; to Watch Fall-Through in Real Time
          </h4>
        </div>
        <button
          type="button"
          onClick={() => setHasBreak(!hasBreak)}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${hasBreak ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200' : 'bg-rose-500/25 border-rose-400 text-rose-200'}`}
        >
          {hasBreak ? '✓ break; Included' : '⚠ Missing break; (Fall-Through!)'}
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="font-bold text-slate-300">grade =</span>
        {(['A', 'B', 'C', 'Z'] as const).map((g) => (
          <button
            key={g}
            type="button"
            onClick={() => setGrade(g)}
            className={`px-3 py-1.5 rounded-lg font-mono font-bold border ${grade === g ? 'bg-cyan-500 text-slate-950 border-cyan-300' : 'bg-slate-900 text-slate-300 border-slate-700'}`}
          >
            &apos;{g}&apos;
          </button>
        ))}
      </div>

      <div className="p-3.5 rounded-xl bg-slate-950/90 border border-slate-700 font-mono text-xs space-y-1.5">
        <div className="text-slate-400 font-sans font-bold uppercase text-[10px]">Terminal Output Printed:</div>
        {ranList.map((c) => (
          <div key={c.key} className="text-emerald-300 font-bold">
            [{c.key === 'default' ? 'default:' : `case '${c.key}':`}] → {c.msg}
          </div>
        ))}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* TOPIC 3 • ALL STAGES: Entry while vs Exit do-while + Digit Peeler          */
/* -------------------------------------------------------------------------- */
export const EntryVsExitLoopRace: React.FC = () => {
  const [startVal, setStartVal] = useState(10);
  const [digitNum, setDigitNum] = useState(153);

  const whileRuns = startVal < 5 ? Math.max(0, 5 - startVal) : 0;
  const doWhileRuns = startVal < 5 ? 5 - startVal : 1;

  // Digit analysis (Reverse & Armstrong)
  const strDigits = String(digitNum).split('').map(Number);
  const reversed = Number(String(digitNum).split('').reverse().join(''));
  const cubeSum = strDigits.reduce((acc, d) => acc + d * d * d, 0);

  return (
    <div className="rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-[#0A172B] to-[#0E203D] text-slate-100 p-4 sm:p-5 space-y-4 shadow-md">
      <div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-300">
          Interactive Simulator • while vs do-while &amp; Digit Inspector
        </span>
        <h4 className="text-sm sm:text-base font-extrabold text-white mt-0.5">
          Compare Execution Counts on Condition (i &lt; 5) + Trace Digits
        </h4>
      </div>

      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="font-bold text-slate-300">Start i =</span>
        {[0, 2, 5, 10].map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => setStartVal(v)}
            className={`px-3 py-1 rounded-lg font-mono font-bold border ${startVal === v ? 'bg-cyan-500 text-slate-950 border-cyan-300' : 'bg-slate-900 text-slate-300 border-slate-700'}`}
          >
            {v} {v >= 5 ? '(False at start!)' : ''}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
        <div className="p-3 rounded-xl bg-slate-950/90 border border-slate-700">
          <div className="font-mono text-cyan-300 font-bold">while (i &lt; 5) {'{ i++; }'}</div>
          <div className="text-white font-extrabold text-sm mt-1">Body ran: {whileRuns} {whileRuns === 1 ? 'time' : 'times'}</div>
          <div className="text-slate-400 mt-0.5">Entry-controlled checks BEFORE running.</div>
        </div>
        <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/40">
          <div className="font-mono text-emerald-300 font-bold">do {'{ i++; }'} while (i &lt; 5);</div>
          <div className="text-white font-extrabold text-sm mt-1">Body ran: {doWhileRuns} {doWhileRuns === 1 ? 'time' : 'times'}</div>
          <div className="text-slate-300 mt-0.5">Exit-controlled ALWAYS runs at least 1 time!</div>
        </div>
      </div>

      <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-700 space-y-2 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-bold text-amber-300">while Digit Lab (% 10 &amp; /= 10):</span>
          <div className="flex gap-1.5">
            {[153, 12321, 12345, 370].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setDigitNum(n)}
                className={`px-2.5 py-1 rounded-lg font-mono font-bold border ${digitNum === n ? 'bg-amber-400 text-slate-950 border-amber-300' : 'bg-slate-950 text-slate-300 border-slate-700'}`}
              >
                {n}
              </button>
            ))}
          </div>
        </div>
        <div className="font-mono text-slate-200 flex flex-wrap gap-3">
          <span>Reversed: <strong className="text-cyan-300">{reversed}</strong></span>
          <span>Palindrome: <strong className="text-emerald-300">{digitNum === reversed ? 'Yes' : 'No'}</strong></span>
          <span>Cube Sum: <strong className="text-amber-300">{cubeSum} ({cubeSum === digitNum ? 'Armstrong!' : 'Not Armstrong'})</strong></span>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* TOPIC 4 • ALL STAGES: Live Nested Loop Pattern Studio                      */
/* -------------------------------------------------------------------------- */
export const ForPatternGridBuilder: React.FC = () => {
  const [rows, setRows] = useState(4);
  const [mode, setMode] = useState<'stars' | 'rowNum' | 'colNum' | 'inverted' | 'chars'>('rowNum');

  const lines: string[] = [];
  if (mode === 'inverted') {
    for (let i = rows; i >= 1; i--) {
      lines.push(Array.from({ length: i }, () => String(i)).join(' '));
    }
  } else {
    for (let i = 1; i <= rows; i++) {
      if (mode === 'stars') lines.push('*'.repeat(i));
      else if (mode === 'rowNum') lines.push(Array.from({ length: i }, () => String(i)).join(' '));
      else if (mode === 'colNum') lines.push(Array.from({ length: i }, (_, idx) => String(idx + 1)).join(' '));
      else {
        const ch = String.fromCharCode(64 + i);
        lines.push(Array.from({ length: i }, () => ch).join(' '));
      }
    }
  }

  return (
    <div className="rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-[#0A172B] to-[#0E203D] text-slate-100 p-4 sm:p-5 space-y-4 shadow-md">
      <div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-300">
          Interactive Studio • Nested for Loop Pattern Maker
        </span>
        <h4 className="text-sm sm:text-base font-extrabold text-white mt-0.5">
          Pick Pattern Style &amp; Row Count to Watch Outer (i) × Inner (j) Build It Live
        </h4>
      </div>

      <div className="flex flex-wrap gap-2 text-xs">
        {[
          { id: 'rowNum', label: '1 / 2 2 (#17)' },
          { id: 'colNum', label: '1 / 1 2 (Q25)' },
          { id: 'stars', label: '* / ** (#19)' },
          { id: 'inverted', label: 'Inverted (#18)' },
          { id: 'chars', label: 'A / B B (#20)' },
        ].map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setMode(p.id as typeof mode)}
            className={`px-3 py-1.5 rounded-lg font-bold border ${mode === p.id ? 'bg-cyan-500 text-slate-950 border-cyan-300' : 'bg-slate-900 text-slate-300 border-slate-700'}`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <label className="block bg-slate-900/75 border border-slate-700/80 rounded-xl p-3 space-y-1.5 text-xs">
        <div className="flex justify-between font-bold">
          <span>Rows (Outer Loop i)</span>
          <span className="font-mono text-cyan-300">{rows}</span>
        </div>
        <input type="range" min={2} max={6} value={rows} onChange={(e) => setRows(Number(e.target.value))} className="w-full accent-cyan-400" />
      </label>

      <pre className="p-4 rounded-xl bg-slate-950/90 border border-slate-700 font-mono text-sm text-emerald-300 leading-relaxed">
        {lines.join('\n')}
      </pre>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* TOPIC 5 • ALL STAGES: break, continue & goto Live Jump Tracer              */
/* -------------------------------------------------------------------------- */
export const JumpControlVisualizer: React.FC = () => {
  const [jumpType, setJumpType] = useState<'break' | 'continue' | 'goto'>('break');

  const items = [1, 2, 3, 4, 5, 6];
  const trigger = 4;

  return (
    <div className="rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-[#0A172B] to-[#0E203D] text-slate-100 p-4 sm:p-5 space-y-4 shadow-md">
      <div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-300">
          Interactive Jump Tracer • break vs continue vs goto
        </span>
        <h4 className="text-sm sm:text-base font-extrabold text-white mt-0.5">
          Watch What Happens at i == 4 Across Numbers 1..6
        </h4>
      </div>

      <div className="flex flex-wrap gap-2 text-xs">
        {[
          { id: 'break', label: 'if (i == 4) break;' },
          { id: 'continue', label: 'if (i == 4) continue;' },
          { id: 'goto', label: 'Forward goto skip;' },
        ].map((j) => (
          <button
            key={j.id}
            type="button"
            onClick={() => setJumpType(j.id as typeof jumpType)}
            className={`px-3 py-1.5 rounded-lg font-mono font-bold border ${jumpType === j.id ? 'bg-cyan-500 text-slate-950 border-cyan-300' : 'bg-slate-900 text-slate-300 border-slate-700'}`}
          >
            {j.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-6 gap-2 text-center font-mono text-xs">
        {items.map((n) => {
          let status: 'printed' | 'skipped' | 'stopped' = 'printed';
          if (jumpType === 'break' && n >= trigger) status = 'stopped';
          else if (jumpType === 'continue' && n === trigger) status = 'skipped';
          else if (jumpType === 'goto' && (n === 4 || n === 5)) status = 'skipped';

          return (
            <div
              key={n}
              className={`p-2.5 rounded-xl border ${
                status === 'printed'
                  ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300'
                  : status === 'skipped'
                  ? 'bg-amber-950/40 border-amber-500/40 text-amber-300 line-through'
                  : 'bg-rose-950/35 border-rose-500/35 text-rose-400 opacity-60'
              }`}
            >
              <div className="text-sm font-extrabold">{n}</div>
              <div className="text-[10px] font-sans mt-0.5">
                {status === 'printed' ? 'Printed' : status === 'skipped' ? 'Skipped' : 'Exited'}
              </div>
            </div>
          );
        })}
      </div>

      <div className="p-3 rounded-xl bg-slate-950/90 border border-slate-700 text-xs text-slate-200">
        {jumpType === 'break' && 'break; exits the entire loop when i hits 4 — printing ONLY 1 2 3.'}
        {jumpType === 'continue' && 'continue; skips printf ONLY for i == 4 and keeps running 5 and 6 — printing 1 2 3 5 6.'}
        {jumpType === 'goto' && 'Forward `goto label;` jumps straight past intermediate statements (like 4 and 5) directly to `label:`!'}
      </div>
    </div>
  );
};
