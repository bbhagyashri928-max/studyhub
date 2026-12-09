import React, { useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  Play,
  RotateCcw,
  Cpu,
  ShieldAlert,
  Sliders,
  Zap,
} from 'lucide-react';
import {
  OperatorFamiliesExplorer,
  ArithmeticDivisionLab,
  ShorthandExpanderLab,
  PrefixPostfixStepper,
  RelationalComparisonSliders,
  LogicalSwitchboard,
  TernaryBranchBuilder,
  BitwiseAndShiftLab,
  SizeofAndCommaLab,
  AlgebraToCAndNotationLab,
  TwoPassAndReblTacLab,
  MathAndQuadraticLab,
} from './Unit2InteractiveExplorers';
import {
  ControlFlowFamiliesExplorer,
  IfBranchPathSimulator,
  SwitchFallThroughSimulator,
  EntryVsExitLoopRace,
  ForPatternGridBuilder,
  JumpControlVisualizer,
} from './Unit3InteractiveExplorers';
import {
  ArrayLockerExplorer,
  Matrix2DGridExplorer,
  NullStringMemoryExplorer,
  StringFunctionsPlayground,
  SearchAndSortVisualizer,
} from './Unit4InteractiveExplorers';
import {
  StructBlueprintExplorer,
  StructDeclarationLab,
  TypedefComplexPlayground,
  DotOperatorAndScanfLab,
  StructInitAndArrayExplorer,
} from './Unit5InteractiveExplorers';

interface StageInteractiveExplorerProps {
  stageId: string;
}

const ANSI_KEYWORDS = new Set([
  'auto', 'break', 'case', 'char', 'const', 'continue', 'default', 'do',
  'double', 'else', 'enum', 'extern', 'float', 'for', 'goto', 'if',
  'int', 'long', 'register', 'return', 'short', 'signed', 'sizeof', 'static',
  'struct', 'switch', 'typedef', 'union', 'unsigned', 'void', 'volatile', 'while',
]);

/* -------------------------------------------------------------------------- */
/* 1. TOPIC 1 EXPLORERS (Algorithm vs Flowchart, Characteristics, Swap, Sim)  */
/* -------------------------------------------------------------------------- */

const DesignToolsSideBySideExplorer: React.FC = () => {
  const examples = [
    {
      id: 'add',
      title: 'Example 1: Add Two Numbers',
      algoSteps: [
        'Step 1: Start',
        'Step 2: Read two numbers (A and B)',
        'Step 3: Add them: Sum = A + B',
        'Step 4: Show Sum',
        'Step 5: Stop',
      ],
      flowNodes: [
        { shape: 'Oval', text: 'Start' },
        { shape: 'Parallelogram', text: 'Input A, B' },
        { shape: 'Rectangle', text: 'Sum = A + B' },
        { shape: 'Parallelogram', text: 'Print Sum' },
        { shape: 'Oval', text: 'Stop' },
      ],
    },
    {
      id: 'pass',
      title: 'Example 2: Check Pass or Fail',
      algoSteps: [
        'Step 1: Start',
        'Step 2: Read student Marks',
        'Step 3: If Marks >= 40, show "Pass"',
        'Step 4: Otherwise, show "Fail"',
        'Step 5: Stop',
      ],
      flowNodes: [
        { shape: 'Oval', text: 'Start' },
        { shape: 'Parallelogram', text: 'Input Marks' },
        { shape: 'Diamond', text: 'Is Marks >= 40?' },
        { shape: 'Parallelogram', text: 'Yes: Pass | No: Fail' },
        { shape: 'Oval', text: 'Stop' },
      ],
    },
  ];
  const [picked, setPicked] = useState(examples[0].id);
  const cur = examples.find((e) => e.id === picked) || examples[0];

  return (
    <div className="rounded-2xl border border-teal-500/30 bg-gradient-to-br from-[#0A172B] to-[#0E203D] text-slate-100 p-4 sm:p-5 space-y-4 shadow-md">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-teal-300">
            See Both Tools Together • No C Code Needed
          </span>
          <h4 className="text-sm sm:text-base font-extrabold text-white mt-0.5">
            Compare Algorithm (Words) vs Flowchart (Pictures)
          </h4>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {examples.map((ex) => (
            <button
              key={ex.id}
              type="button"
              onClick={() => setPicked(ex.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                picked === ex.id
                  ? 'bg-teal-500 text-navy-950 border-teal-300'
                  : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-teal-400/40'
              }`}
            >
              {ex.title}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-xs">
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
          <div className="font-extrabold text-amber-300 uppercase tracking-wider text-[11px]">
            1. Algorithm (Simple English Steps)
          </div>
          <ul className="space-y-1.5 text-slate-200">
            {cur.algoSteps.map((s, i) => (
              <li key={i} className="p-2 rounded-lg bg-slate-900/90 border border-slate-800/80">
                {s}
              </li>
            ))}
          </ul>
        </div>

        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
          <div className="font-extrabold text-teal-300 uppercase tracking-wider text-[11px]">
            2. Flowchart (Picture Plan)
          </div>
          <div className="flex flex-col items-center space-y-1.5">
            {cur.flowNodes.map((n, i) => (
              <React.Fragment key={i}>
                <div className="w-full px-3 py-2 rounded-lg bg-slate-900/90 border border-teal-500/30 flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-teal-500/20 text-teal-300">
                    {n.shape}
                  </span>
                  <span className="font-semibold text-white text-right">{n.text}</span>
                </div>
                {i < cur.flowNodes.length - 1 && (
                  <span className="text-teal-400 text-xs leading-none">↓</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const AlgorithmStressTester: React.FC = () => {
  const cases = [
    {
      id: 'inf',
      label: '"Keep printing numbers forever"',
      rule: 'Finiteness',
      ok: false,
      detail: 'Fails Finiteness! It has no stopping condition and never terminates.',
    },
    {
      id: 'vague',
      label: '"Multiply x by some nice number"',
      rule: 'Definiteness',
      ok: false,
      detail: 'Fails Definiteness! "Some nice number" is ambiguous — a computer needs an exact value.',
    },
    {
      id: 'hardcode',
      label: '"Only calculates 5 + 3"',
      rule: 'Generality',
      ok: false,
      detail: 'Fails Generality! A real algorithm works for ANY valid inputs num1 and num2.',
    },
    {
      id: 'valid',
      label: '"Read m1, m2 -> avg = (m1+m2)/2 -> Display avg -> Stop"',
      rule: 'All 5 Rules',
      ok: true,
      detail: 'Passes Finiteness, Definiteness, Effectiveness, Generality, and Input/Output!',
    },
  ];
  const [selected, setSelected] = useState(cases[0].id);
  const current = cases.find((c) => c.id === selected) || cases[0];

  return (
    <div className="rounded-2xl border border-teal-500/30 bg-gradient-to-br from-[#0A172B] to-[#0E203D] text-slate-100 p-4 sm:p-5 space-y-3.5 shadow-md">
      <div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-teal-300">
          Interactive Inspector • Test the 5 Rules
        </span>
        <h4 className="text-sm sm:text-base font-extrabold text-white mt-0.5">
          Tap an Instruction to Stress-Test It
        </h4>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {cases.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setSelected(c.id)}
            className={`text-left p-3 rounded-xl border text-xs font-semibold transition-all ${
              selected === c.id
                ? 'bg-teal-500/20 border-teal-400 text-white'
                : 'bg-slate-950/80 border-slate-800 text-slate-300 hover:border-slate-600'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div
        className={`p-3.5 rounded-xl border text-xs flex items-start gap-2.5 ${
          current.ok
            ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-200'
            : 'bg-rose-500/15 border-rose-500/40 text-rose-200'
        }`}
      >
        {current.ok ? (
          <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
        ) : (
          <XCircle className="w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" />
        )}
        <div>
          <span className="font-extrabold block">Test Result ({current.rule}):</span>
          <span>{current.detail}</span>
        </div>
      </div>
    </div>
  );
};

const SwapMemoryPlayground: React.FC = () => {
  const [step, setStep] = useState(0);
  const [brokenMode, setBrokenMode] = useState(false);

  const safeSteps = [
    { label: 'Start: num1 = 10, num2 = 20', num1: '10', num2: '20', temp: '?', note: 'Both cups hold their original numbers.' },
    { label: 'Step 1: temp = num1;', num1: '10', num2: '20', temp: '10', note: 'Saved 10 safely inside temp!' },
    { label: 'Step 2: num1 = num2;', num1: '20', num2: '20', temp: '10', note: 'Copied 20 into num1 (10 is still safe in temp).' },
    { label: 'Step 3: num2 = temp;', num1: '20', num2: '10', temp: '10', note: 'Restored 10 into num2. Swap succeeded!' },
  ];

  const brokenSteps = [
    { label: 'Start: num1 = 10, num2 = 20', num1: '10', num2: '20', temp: 'unused', note: 'Trying to swap WITHOUT temp...' },
    { label: 'Step 1: num1 = num2;', num1: '20', num2: '20', temp: 'unused', note: 'Oops! 10 was overwritten and lost forever!' },
    { label: 'Step 2: num2 = num1;', num1: '20', num2: '20', temp: 'unused', note: 'Both variables are now 20 — swap failed!' },
  ];

  const activeList = brokenMode ? brokenSteps : safeSteps;
  const current = activeList[Math.min(step, activeList.length - 1)];

  return (
    <div className="rounded-2xl border border-teal-500/30 bg-gradient-to-br from-[#0A172B] to-[#0E203D] text-slate-100 p-4 sm:p-5 space-y-4 shadow-md">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-teal-300">
            Interactive Simulator • Swap Memory Boxes
          </span>
          <h4 className="text-sm sm:text-base font-extrabold text-white mt-0.5">
            Watch Why Swapping Needs <code className="text-amber-300">temp</code>
          </h4>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setBrokenMode(false);
              setStep(0);
            }}
            className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
              !brokenMode ? 'bg-teal-500 text-navy-950' : 'bg-slate-800 text-slate-300'
            }`}
          >
            With temp ✓
          </button>
          <button
            type="button"
            onClick={() => {
              setBrokenMode(true);
              setStep(0);
            }}
            className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
              brokenMode ? 'bg-rose-500 text-white' : 'bg-slate-800 text-slate-300'
            }`}
          >
            Skip temp ✗
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2.5">
        <div className="p-3 rounded-xl bg-indigo-950/70 border border-indigo-400/30 text-center">
          <span className="text-[11px] font-mono text-indigo-300 block">num1</span>
          <span className="text-xl font-mono font-black text-white">{current.num1}</span>
        </div>
        <div className="p-3 rounded-xl bg-indigo-950/70 border border-indigo-400/30 text-center">
          <span className="text-[11px] font-mono text-indigo-300 block">num2</span>
          <span className="text-xl font-mono font-black text-white">{current.num2}</span>
        </div>
        <div className="p-3 rounded-xl bg-amber-950/50 border border-amber-400/30 text-center">
          <span className="text-[11px] font-mono text-amber-300 block">temp</span>
          <span className="text-xl font-mono font-black text-amber-200">{current.temp}</span>
        </div>
      </div>

      <div className="p-3 rounded-xl bg-slate-950 border border-white/10 text-xs space-y-1">
        <p className="font-mono font-bold text-teal-300">{current.label}</p>
        <p className="text-slate-300">{current.note}</p>
      </div>

      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => setStep(0)}
          className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold flex items-center gap-1"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Restart</span>
        </button>
        <button
          type="button"
          onClick={() => setStep((s) => (s + 1 < activeList.length ? s + 1 : 0))}
          className="px-4 py-1.5 rounded-lg bg-teal-500 hover:bg-teal-400 text-navy-950 text-xs font-extrabold flex items-center gap-1"
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          <span>{step + 1 < activeList.length ? 'Next Step' : 'Run Again'}</span>
        </button>
      </div>
    </div>
  );
};

const EvenOddFlowchartSimulator: React.FC = () => {
  const [inputNum, setInputNum] = useState<string>('42');
  const parsed = Number.parseInt(inputNum, 10);
  const isValid = !Number.isNaN(parsed);
  const isEven = isValid && parsed % 2 === 0;

  return (
    <div className="rounded-2xl border border-teal-500/30 bg-gradient-to-br from-[#0A172B] to-[#0E203D] text-slate-100 p-4 sm:p-5 space-y-4 shadow-md">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-teal-300">
            Interactive Flowchart • Live Path Tracer
          </span>
          <h4 className="text-sm sm:text-base font-extrabold text-white mt-0.5">
            Enter Any Integer to Watch the Flowchart Decide
          </h4>
        </div>

        <div className="flex items-center gap-2">
          <label className="text-xs text-slate-300 font-semibold">Number:</label>
          <input
            type="number"
            value={inputNum}
            onChange={(e) => setInputNum(e.target.value)}
            className="w-24 px-3 py-1.5 rounded-lg bg-slate-950 border border-teal-400/50 text-sm font-mono font-bold text-white focus:outline-none"
          />
        </div>
      </div>

      <div className="flex flex-col items-center space-y-2 text-xs font-bold">
        <div className="px-6 py-2 rounded-full bg-teal-500/20 border-2 border-teal-400 text-teal-200">
          Start (Oval)
        </div>
        <span className="text-teal-400">↓</span>
        <div
          className="px-6 py-2 bg-sky-500/20 border-2 border-sky-400 text-sky-200"
          style={{ transform: 'skewX(-12deg)' }}
        >
          <span style={{ display: 'inline-block', transform: 'skewX(12deg)' }}>
            Input Number = {isValid ? parsed : '?'} (Parallelogram)
          </span>
        </div>
        <span className="text-teal-400">↓</span>
        <div className="px-5 py-2.5 rounded-xl bg-amber-500/20 border-2 border-amber-400 text-amber-200 text-center">
          Decision (Diamond): {isValid ? `${parsed} % 2 == 0` : 'Number % 2 == 0'} ?
          <span className="block text-[11px] font-mono text-amber-300 mt-0.5">
            Remainder = {isValid ? Math.abs(parsed % 2) : '?'} → {isEven ? 'YES' : 'NO'}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 w-full max-w-md pt-2">
          <div
            className={`p-3 rounded-xl border-2 text-center transition-all ${
              isEven
                ? 'bg-emerald-500/25 border-emerald-400 text-emerald-200 scale-[1.03] shadow-md'
                : 'bg-slate-950/60 border-slate-800 text-slate-500 opacity-50'
            }`}
          >
            <span className="text-[10px] uppercase block mb-0.5">YES Branch</span>
            Display &quot;Even Number&quot;
          </div>
          <div
            className={`p-3 rounded-xl border-2 text-center transition-all ${
              isValid && !isEven
                ? 'bg-emerald-500/25 border-emerald-400 text-emerald-200 scale-[1.03] shadow-md'
                : 'bg-slate-950/60 border-slate-800 text-slate-500 opacity-50'
            }`}
          >
            <span className="text-[10px] uppercase block mb-0.5">NO Branch</span>
            Display &quot;Odd Number&quot;
          </div>
        </div>

        <span className="text-teal-400">↓</span>
        <div className="px-6 py-2 rounded-full bg-teal-500/20 border-2 border-teal-400 text-teal-200">
          End (Oval)
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 2. TOPIC 2 EXPLORERS (History Tree, Code X-Ray, Build Pipeline)            */
/* -------------------------------------------------------------------------- */

const HistoryEvolutionExplorer: React.FC = () => {
  const milestones = [
    { year: '1960', name: 'ALGOL 60', who: 'International Group', why: 'Introduced structured blocks, but was too abstract and general for everyday systems.' },
    { year: '1963', name: 'CPL', who: 'Cambridge University', why: 'Combined Programming Language tried to make ALGOL practical, but became too big and hard to implement.' },
    { year: '1967', name: 'BCPL', who: 'Martin Richards', why: 'Simplified CPL into Basic CPL, yet became too specific and less powerful.' },
    { year: '1970', name: 'B', who: 'Ken Thompson', why: 'Written at Bell Labs for early UNIX, but was typeless and still too hardware-specific.' },
    { year: '1972', name: 'Traditional C', who: 'Dennis Ritchie (AT&T Bell Labs)', why: 'Combined B and BCPL strengths with rich data types and bit/byte control!' },
    { year: '1978–1999', name: 'K&R → ANSI → ISO → C99', who: 'Kernighan, Ritchie & Standards Committees', why: 'Standardized C worldwide (1978 K&R, 1983 ANSI C, 1990 ISO C, 1999 C99).' },
  ];
  const [idx, setIdx] = useState(4);
  const m = milestones[idx];

  return (
    <div className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0A172B] to-[#0E203D] text-slate-100 p-4 sm:p-5 space-y-4 shadow-md">
      <div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
          Interactive Evolution Tree • 1960 → 1999
        </span>
        <h4 className="text-sm sm:text-base font-extrabold text-white mt-0.5">
          Click Any Era to See How C Evolved
        </h4>
      </div>

      <div className="flex flex-wrap gap-2">
        {milestones.map((item, i) => (
          <button
            key={item.name}
            type="button"
            onClick={() => setIdx(i)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              idx === i
                ? 'bg-amber-400 text-navy-950 shadow-sm'
                : 'bg-slate-950 border border-slate-800 text-slate-300 hover:border-amber-400/40'
            }`}
          >
            {item.year} • {item.name}
          </button>
        ))}
      </div>

      <div className="p-4 rounded-xl bg-slate-950 border border-white/10 space-y-1.5 text-xs">
        <div className="flex items-center justify-between">
          <span className="text-sm font-extrabold text-amber-300">{m.name} ({m.year})</span>
          <span className="text-slate-400">{m.who}</span>
        </div>
        <p className="text-slate-200 leading-relaxed">{m.why}</p>
      </div>
    </div>
  );
};

const CodeXRayExplorer: React.FC = () => {
  const parts = [
    {
      id: 'inc',
      code: '#include <stdio.h>',
      role: 'Preprocessor Header',
      detail: 'Loads declarations for standard input/output functions like printf() and scanf(). Notice: NO semicolon at the end!',
      ifRemoved: 'GCC warns about implicit declaration of printf.',
    },
    {
      id: 'main',
      code: 'int main()',
      role: 'Program Entry Function',
      detail: 'Every C program must have exactly one main() function — execution starts here.',
      ifRemoved: 'Linker error: undefined reference to `main`.',
    },
    {
      id: 'braces',
      code: '{  ...  }',
      role: 'Function Body Delimiters',
      detail: 'Opening { starts the function body and closing } ends it.',
      ifRemoved: 'Syntax error: expected declaration or statement at end of input.',
    },
    {
      id: 'comment',
      code: '/* Prints greeting */',
      role: 'Comment Line',
      detail: 'Human note completely ignored by the compiler (non-executable).',
      ifRemoved: 'Nothing breaks — comments are only for programmers.',
    },
    {
      id: 'printf',
      code: 'printf("Welcome to DIT\\n");',
      role: 'Predefined Output + Semicolon',
      detail: 'Calls the standard C library function printf() to display text. Ends with mandatory semicolon ;.',
      ifRemoved: 'Deleting ; causes compile error: expected `;` before `return`.',
    },
    {
      id: 'ret',
      code: 'return 0;',
      role: 'Exit Status',
      detail: 'Ends main() cleanly and tells the operating system the program succeeded (0 = no errors).',
      ifRemoved: 'Terminates main without explicitly returning status 0.',
    },
  ];
  const [activeId, setActiveId] = useState(parts[0].id);
  const current = parts.find((p) => p.id === activeId) || parts[0];

  return (
    <div className="rounded-2xl border border-teal-500/30 bg-gradient-to-br from-[#0A172B] to-[#0E203D] text-slate-100 p-4 sm:p-5 space-y-4 shadow-md">
      <div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-teal-300">
          Interactive Code X-Ray • Click Any Piece
        </span>
        <h4 className="text-sm sm:text-base font-extrabold text-white mt-0.5">
          Tap Any Part of a C Program to Inspect Its Job
        </h4>
      </div>

      <div className="flex flex-wrap gap-2">
        {parts.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setActiveId(p.id)}
            className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold transition-all ${
              activeId === p.id
                ? 'bg-teal-500 text-navy-950 shadow-sm'
                : 'bg-slate-950 border border-slate-800 text-emerald-300 hover:border-teal-400/50'
            }`}
          >
            {p.code}
          </button>
        ))}
      </div>

      <div className="p-4 rounded-xl bg-slate-950 border border-white/10 space-y-2 text-xs">
        <div className="font-extrabold text-teal-300">{current.role}</div>
        <p className="text-slate-200 leading-relaxed">{current.detail}</p>
        <p className="text-rose-300">
          <strong>If removed or broken:</strong> {current.ifRemoved}
        </p>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 3. TOPIC 3 EXPLORERS (Live Token Scanner, 32 Keywords, Identifier Tester)  */
/* -------------------------------------------------------------------------- */

const LiveTokenScanner: React.FC = () => {
  const presets = [
    'int marks = 95 + 5;',
    'printf("Hello");',
    'float rate = 3.14;',
  ];
  const [line, setLine] = useState(presets[0]);

  const tokenize = (src: string) => {
    const rawTokens = src.match(/"[^"]*"|'[^']*'|==|!=|<=|>=|\+\+|--|[A-Za-z_][A-Za-z0-9_]*|\d+\.\d+|\d+|[+\-*/%=<>!&|]|[{}\[\]();,]/g) || [];
    return rawTokens.map((tok) => {
      if (tok.startsWith('"')) return { tok, type: 'String', cls: 'bg-amber-500/20 text-amber-300 border-amber-400/40' };
      if (ANSI_KEYWORDS.has(tok)) return { tok, type: 'Keyword', cls: 'bg-purple-500/20 text-purple-300 border-purple-400/40' };
      if (/^\d/.test(tok) || tok.startsWith("'")) return { tok, type: 'Constant', cls: 'bg-sky-500/20 text-sky-300 border-sky-400/40' };
      if (/^[+\-*/%=<>!&|]+$/.test(tok)) return { tok, type: 'Operator', cls: 'bg-rose-500/20 text-rose-300 border-rose-400/40' };
      if (/^[{}[\]();,]$/.test(tok)) return { tok, type: 'Special Symbol', cls: 'bg-slate-700/60 text-slate-200 border-slate-500/40' };
      return { tok, type: 'Identifier', cls: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40' };
    });
  };

  const scanned = tokenize(line);

  return (
    <div className="rounded-2xl border border-purple-500/30 bg-gradient-to-br from-[#0A172B] to-[#0E203D] text-slate-100 p-4 sm:p-5 space-y-4 shadow-md">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-purple-300">
            Interactive Lexer • Live Token Breaker
          </span>
          <h4 className="text-sm sm:text-base font-extrabold text-white mt-0.5">
            Type Any C Line to Split It Into Atomic Tokens
          </h4>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {presets.map((p, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setLine(p)}
              className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-700 hover:border-purple-400 text-[11px] font-mono text-slate-200"
            >
              Preset {idx + 1}
            </button>
          ))}
        </div>
      </div>

      <input
        type="text"
        value={line}
        onChange={(e) => setLine(e.target.value)}
        className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 font-mono text-xs sm:text-sm text-emerald-300 focus:outline-none focus:border-purple-400"
      />

      <div className="flex flex-wrap gap-2">
        {scanned.map((item, i) => (
          <div key={i} className={`px-3 py-1.5 rounded-xl border text-xs flex flex-col items-center ${item.cls}`}>
            <span className="font-mono font-extrabold">{item.tok}</span>
            <span className="text-[10px] opacity-85">{item.type}</span>
          </div>
        ))}
      </div>
      <p className="text-[11px] text-slate-400">
        Total atomic tokens detected: <strong className="text-white">{scanned.length}</strong>
      </p>
    </div>
  );
};

const LiveIdentifierTester: React.FC = () => {
  const [name, setName] = useState('First_tag');
  const samples = ['First_tag', 'char', 'Price$', 'Group one', '1score', 'Int_type'];

  const hasContent = name.length > 0;
  const startsValid = /^[A-Za-z_]/.test(name);
  const charsValid = /^[A-Za-z0-9_]+$/.test(name);
  const noSpace = !/\s/.test(name);
  const notKeyword = !ANSI_KEYWORDS.has(name);
  const isValid = hasContent && startsValid && charsValid && noSpace && notKeyword;

  return (
    <div className="rounded-2xl border border-teal-500/30 bg-gradient-to-br from-[#0A172B] to-[#0E203D] text-slate-100 p-4 sm:p-5 space-y-4 shadow-md">
      <div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-teal-300">
          Interactive Rule Tester • Identifier Gatekeeper
        </span>
        <h4 className="text-sm sm:text-base font-extrabold text-white mt-0.5">
          Type Any Variable Name to Test All C Naming Rules
        </h4>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {samples.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setName(s)}
            className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-700 hover:border-teal-400 text-xs font-mono text-slate-200"
          >
            {s}
          </button>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-2.5 sm:items-center">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Type an identifier name..."
          className="flex-1 px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 font-mono text-sm text-white focus:outline-none focus:border-teal-400"
        />
        <span
          className={`px-3.5 py-2 rounded-xl text-xs font-extrabold text-center ${
            isValid
              ? 'bg-emerald-500/20 border border-emerald-400/50 text-emerald-300'
              : 'bg-rose-500/20 border border-rose-400/50 text-rose-300'
          }`}
        >
          {isValid ? '✓ VALID Identifier' : '✗ INVALID Identifier'}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
        <div className={`p-2.5 rounded-lg border ${startsValid ? 'bg-emerald-950/30 border-emerald-500/30 text-emerald-300' : 'bg-rose-950/30 border-rose-500/30 text-rose-300'}`}>
          {startsValid ? '✓' : '✗'} Starts with letter or underscore (_)
        </div>
        <div className={`p-2.5 rounded-lg border ${charsValid ? 'bg-emerald-950/30 border-emerald-500/30 text-emerald-300' : 'bg-rose-950/30 border-rose-500/30 text-rose-300'}`}>
          {charsValid ? '✓' : '✗'} Only letters, digits, and underscore
        </div>
        <div className={`p-2.5 rounded-lg border ${noSpace ? 'bg-emerald-950/30 border-emerald-500/30 text-emerald-300' : 'bg-rose-950/30 border-rose-500/30 text-rose-300'}`}>
          {noSpace ? '✓' : '✗'} Contains no blank space
        </div>
        <div className={`p-2.5 rounded-lg border ${notKeyword ? 'bg-emerald-950/30 border-emerald-500/30 text-emerald-300' : 'bg-rose-950/30 border-rose-500/30 text-rose-300'}`}>
          {notKeyword ? '✓' : '✗'} Not one of the 32 lowercase keywords
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 4. TOPIC 4 EXPLORERS (Equation Slider, Base/ASCII, #define Expander)       */
/* -------------------------------------------------------------------------- */

const EquationConstantVariableLab: React.FC = () => {
  const [x, setX] = useState(5);
  const [y, setY] = useState(10);
  const result = 5 * x + 2 * y;

  return (
    <div className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0A172B] to-[#0E203D] text-slate-100 p-4 sm:p-5 space-y-4 shadow-md">
      <div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
          <Sliders className="w-3.5 h-3.5" />
          <span>Interactive Experiment • Fixed vs Changing</span>
        </span>
        <h4 className="text-sm sm:text-base font-extrabold text-white mt-0.5">
          Slide <code className="text-teal-300">x</code> and <code className="text-teal-300">y</code> — Watch Constants Stay Frozen!
        </h4>
      </div>

      <div className="p-4 rounded-xl bg-slate-950 border border-white/10 text-center font-mono text-sm sm:text-base space-y-1">
        <div>
          <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold">5</span>
          {' * '}
          <span className="px-2 py-0.5 rounded bg-teal-500/20 text-teal-300 font-bold">{x}</span>
          {' + '}
          <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold">2</span>
          {' * '}
          <span className="px-2 py-0.5 rounded bg-teal-500/20 text-teal-300 font-bold">{y}</span>
          {' = '}
          <span className="px-2.5 py-0.5 rounded bg-emerald-500/25 text-emerald-300 font-black">{result}</span>
        </div>
        <p className="text-[11px] font-sans text-slate-400">
          Amber (5, 2) = Constants (never move) • Teal (x, y) = Variables (change with input)
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
        <label className="space-y-1">
          <span className="font-bold text-teal-300">Variable x = {x}</span>
          <input
            type="range"
            min={0}
            max={20}
            value={x}
            onChange={(e) => setX(Number(e.target.value))}
            className="w-full accent-teal-400"
          />
        </label>
        <label className="space-y-1">
          <span className="font-bold text-teal-300">Variable y = {y}</span>
          <input
            type="range"
            min={0}
            max={20}
            value={y}
            onChange={(e) => setY(Number(e.target.value))}
            className="w-full accent-teal-400"
          />
        </label>
      </div>
    </div>
  );
};

const BaseAndAsciiLab: React.FC = () => {
  const [val, setVal] = useState(31);
  const clamped = Math.max(0, Math.min(255, Number.isNaN(val) ? 0 : val));
  const asciiChar = clamped >= 32 && clamped <= 126 ? `'${String.fromCharCode(clamped)}'` : '(Control char)';

  return (
    <div className="rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-[#0A172B] to-[#0E203D] text-slate-100 p-4 sm:p-5 space-y-4 shadow-md">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-300">
            Interactive Converter • Decimal, Octal, Hex &amp; ASCII
          </span>
          <h4 className="text-sm sm:text-base font-extrabold text-white mt-0.5">
            See One Number Written 4 Ways in C
          </h4>
        </div>
        <div className="flex items-center gap-1.5">
          {[10, 31, 65, 97].map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => setVal(preset)}
              className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-700 hover:border-indigo-400 text-xs font-mono"
            >
              {preset}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <label className="text-xs font-bold text-slate-300">Pick 0–255:</label>
        <input
          type="number"
          min={0}
          max={255}
          value={clamped}
          onChange={(e) => setVal(Number(e.target.value))}
          className="w-24 px-3 py-1.5 rounded-lg bg-slate-950 border border-indigo-400/40 font-mono text-sm font-bold text-white"
        />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center font-mono">
        <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
          <span className="text-[10px] text-slate-400 block">Decimal</span>
          <span className="text-sm font-extrabold text-white">{clamped}</span>
        </div>
        <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
          <span className="text-[10px] text-slate-400 block">Octal (0...)</span>
          <span className="text-sm font-extrabold text-amber-300">0{clamped.toString(8)}</span>
        </div>
        <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
          <span className="text-[10px] text-slate-400 block">Hex (0X...)</span>
          <span className="text-sm font-extrabold text-teal-300">0X{clamped.toString(16).toUpperCase()}</span>
        </div>
        <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
          <span className="text-[10px] text-slate-400 block">ASCII (%c)</span>
          <span className="text-sm font-extrabold text-emerald-300">{asciiChar}</span>
        </div>
      </div>
    </div>
  );
};

const DefinePreprocessorLab: React.FC = () => {
  const presets = [
    {
      id: 'valid',
      label: '#define N 25',
      expanded: 'int total = 25 + 5;',
      ok: true,
      note: 'Clean substitution! Compiles to 30.',
    },
    {
      id: 'semi',
      label: '#define N 25;',
      expanded: 'int total = 25; + 5;',
      ok: false,
      note: 'Trap! The trailing ; gets pasted right in the middle of the expression and breaks compilation!',
    },
    {
      id: 'eq',
      label: '#define N=25',
      expanded: 'int total = =25 + 5;',
      ok: false,
      note: 'Trap! The = sign becomes part of the macro replacement and causes a syntax error!',
    },
  ];
  const [picked, setPicked] = useState(presets[0].id);
  const current = presets.find((p) => p.id === picked) || presets[0];

  return (
    <div className="rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-[#0A172B] to-[#0E203D] text-slate-100 p-4 sm:p-5 space-y-4 shadow-md">
      <div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-300">
          Interactive Preprocessor • Watch Text Substitution
        </span>
        <h4 className="text-sm sm:text-base font-extrabold text-white mt-0.5">
          Test Valid vs Broken <code className="text-amber-300">#define</code> Directives
        </h4>
      </div>

      <div className="flex flex-wrap gap-2">
        {presets.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setPicked(p.id)}
            className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold border transition-all ${
              picked === p.id
                ? 'bg-cyan-500 text-navy-950 border-cyan-300'
                : 'bg-slate-950 border-slate-800 text-slate-200'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
        <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
          <span className="text-[10px] text-slate-400 uppercase block mb-1">You Wrote</span>
          <span className="text-slate-200">int total = N + 5;</span>
        </div>
        <div className={`p-3 rounded-xl border ${current.ok ? 'bg-emerald-950/35 border-emerald-500/40 text-emerald-200' : 'bg-rose-950/40 border-rose-500/40 text-rose-200'}`}>
          <span className="text-[10px] uppercase block mb-1 opacity-80">Compiler Actually Sees</span>
          <span className="font-bold">{current.expanded}</span>
        </div>
      </div>

      <p className={`text-xs font-semibold ${current.ok ? 'text-emerald-300' : 'text-rose-300'}`}>
        {current.ok ? '✓ ' : '✗ '}
        {current.note}
      </p>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 5. TOPIC 5 EXPLORERS (auto vs static Call Counter, const/volatile Lock)    */
/* -------------------------------------------------------------------------- */

const StaticVsAutoCallSimulator: React.FC = () => {
  const [calls, setCalls] = useState(0);
  const autoValue = calls === 0 ? '?' : '1';
  const staticValue = calls === 0 ? '0' : String(calls);

  return (
    <div className="rounded-2xl border border-teal-500/30 bg-gradient-to-br from-[#0A172B] to-[#0E203D] text-slate-100 p-4 sm:p-5 space-y-4 shadow-md">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-teal-300 flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5" />
            <span>Interactive Memory Simulator • auto vs static</span>
          </span>
          <h4 className="text-sm sm:text-base font-extrabold text-white mt-0.5">
            Click &quot;Call tick()&quot; Repeatedly to Compare Memory Lifetime
          </h4>
        </div>
        <span className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 font-mono text-xs text-amber-300">
          Calls: {calls}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
          <span className="font-mono text-rose-300 font-bold block">auto int a = 0; a++;</span>
          <div className="text-2xl font-mono font-black text-white">{autoValue}</div>
          <p className="text-slate-400">
            Destroyed on return and recreated at 0 on every call — always prints <strong>1</strong>!
          </p>
        </div>
        <div className="p-3.5 rounded-xl bg-slate-950 border border-teal-500/40 space-y-1">
          <span className="font-mono text-teal-300 font-bold block">static int s = 0; s++;</span>
          <div className="text-2xl font-mono font-black text-emerald-300">{staticValue}</div>
          <p className="text-slate-400">
            Initialized ONCE and stays alive in Data Segment — remembers count across calls!
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => setCalls(0)}
          className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold flex items-center gap-1"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
        <button
          type="button"
          onClick={() => setCalls((c) => c + 1)}
          className="px-4 py-2 rounded-xl bg-teal-500 hover:bg-teal-400 text-navy-950 text-xs font-extrabold flex items-center gap-1.5"
        >
          <Zap className="w-3.5 h-3.5 fill-current" />
          <span>Call tick()</span>
        </button>
      </div>
    </div>
  );
};

const QualifierLockSimulator: React.FC = () => {
  const modes = [
    {
      id: 'const',
      decl: 'const int limit = 40;',
      programWrite: 'BLOCKED (Compiler Error: assignment of read-only variable)',
      externalChange: 'Not expected (compiler may optimize/cache 40)',
      progOk: false,
      extOk: false,
    },
    {
      id: 'volatile',
      decl: 'volatile int sensor = 25;',
      programWrite: 'ALLOWED (program can still write sensor = 30;)',
      externalChange: 'DETECTED (compiler re-reads RAM every single access)',
      progOk: true,
      extOk: true,
    },
    {
      id: 'volconst',
      decl: 'volatile const int port = 100;',
      programWrite: 'BLOCKED (your C code cannot overwrite hardware port)',
      externalChange: 'DETECTED (external hardware/sensor updates are always seen fresh!)',
      progOk: false,
      extOk: true,
    },
  ];
  const [selected, setSelected] = useState(modes[2].id);
  const cur = modes.find((m) => m.id === selected) || modes[0];

  return (
    <div className="rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-[#0A172B] to-[#0E203D] text-slate-100 p-4 sm:p-5 space-y-4 shadow-md">
      <div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-300 flex items-center gap-1.5">
          <ShieldAlert className="w-3.5 h-3.5" />
          <span>Interactive Qualifier Test • const vs volatile</span>
        </span>
        <h4 className="text-sm sm:text-base font-extrabold text-white mt-0.5">
          Pick a Declaration to Test Program Writes vs External Hardware Updates
        </h4>
      </div>

      <div className="flex flex-wrap gap-2">
        {modes.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setSelected(m.id)}
            className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold border transition-all ${
              selected === m.id
                ? 'bg-indigo-500 text-white border-indigo-300'
                : 'bg-slate-950 border-slate-800 text-slate-300'
            }`}
          >
            {m.decl}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className={`p-3 rounded-xl border ${cur.progOk ? 'bg-emerald-950/35 border-emerald-500/40 text-emerald-200' : 'bg-rose-950/35 border-rose-500/40 text-rose-200'}`}>
          <span className="font-extrabold block mb-1">1. Can Your C Code Modify It?</span>
          <span>{cur.programWrite}</span>
        </div>
        <div className={`p-3 rounded-xl border ${cur.extOk ? 'bg-emerald-950/35 border-emerald-500/40 text-emerald-200' : 'bg-amber-950/35 border-amber-500/40 text-amber-200'}`}>
          <span className="font-extrabold block mb-1">2. Does It Re-Read External Hardware?</span>
          <span>{cur.externalChange}</span>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* EXTRA TAILORED EXPLORERS (Domains, CharSet, 32 Keywords, Enum, Decl)       */
/* -------------------------------------------------------------------------- */

const CRealWorldDomainsExplorer: React.FC = () => {
  const domains = [
    { id: 'os', title: 'Operating Systems', ex: 'UNIX & Linux Kernels', why: 'Direct hardware, memory & interrupt control with fast compiled code.' },
    { id: 'emb', title: 'Embedded Systems', ex: 'Microwaves, TVs, Car Engines', why: 'Tiny memory footprint + deterministic speed close to microcontrollers.' },
    { id: 'game', title: 'Game Engines', ex: 'Physics & Graphics Loops', why: 'High frame-rate execution and low-level memory layout.' },
    { id: 'comp', title: 'Compilers & Interpreters', ex: 'GCC, CPython Core', why: 'C is fast enough to build the tools that run other languages.' },
    { id: 'db', title: 'Databases', ex: 'MySQL Engine', why: 'Manages massive disk buffers, indexes, and records efficiently.' },
    { id: 'net', title: 'Networking', ex: 'Network Drivers & Protocols', why: 'Fine control over packet bytes, sockets, and memory buffers.' },
  ];
  const [picked, setPicked] = useState(domains[0].id);
  const cur = domains.find((d) => d.id === picked) || domains[0];

  return (
    <div className="rounded-2xl border border-teal-500/30 bg-gradient-to-br from-[#0A172B] to-[#0E203D] text-slate-100 p-4 sm:p-5 space-y-4 shadow-md">
      <div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-teal-300">
          Interactive Map • Where C Runs Today
        </span>
        <h4 className="text-sm sm:text-base font-extrabold text-white mt-0.5">
          Tap Any Industry to See Why Engineers Pick C
        </h4>
      </div>
      <div className="flex flex-wrap gap-2">
        {domains.map((d) => (
          <button
            key={d.id}
            type="button"
            onClick={() => setPicked(d.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
              picked === d.id
                ? 'bg-teal-500 text-navy-950 border-teal-300'
                : 'bg-slate-950 border-slate-800 text-slate-200 hover:border-teal-400/40'
            }`}
          >
            {d.title}
          </button>
        ))}
      </div>
      <div className="p-4 rounded-xl bg-slate-950 border border-white/10 text-xs space-y-1">
        <div className="font-extrabold text-amber-300">{cur.ex}</div>
        <p className="text-slate-200 leading-relaxed">{cur.why}</p>
      </div>
    </div>
  );
};

const CharacterSetExplorer: React.FC = () => {
  const groups = [
    { id: 'letters', label: 'Letters (52)', sample: 'A–Z and a–z', note: 'Form keywords (int, while) and variable/function names. C treats uppercase and lowercase differently!' },
    { id: 'digits', label: 'Digits (10)', sample: '0 1 2 3 4 5 6 7 8 9', note: 'Build numbers and identifier suffixes (like count1), though identifiers cannot START with a digit.' },
    { id: 'special', label: 'Special Symbols', sample: '; { } ( ) [ ] # & * + - / % ^ ~ ! = < > ?', note: 'Punctuation, operators, and block delimiters recognized by the C compiler.' },
    { id: 'white', label: '5 White Spaces', sample: 'Blank space, \\t Tab, \\n New line, \\r Return, \\f Form feed', note: 'Separate tokens cleanly and format source code & output.' },
  ];
  const [picked, setPicked] = useState(groups[0].id);
  const cur = groups.find((g) => g.id === picked) || groups[0];

  return (
    <div className="rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-[#0A172B] to-[#0E203D] text-slate-100 p-4 sm:p-5 space-y-4 shadow-md">
      <div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-300">
          Interactive Alphabet • C Character Set
        </span>
        <h4 className="text-sm sm:text-base font-extrabold text-white mt-0.5">
          Explore the 4 Valid Character Categories in C
        </h4>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {groups.map((g) => (
          <button
            key={g.id}
            type="button"
            onClick={() => setPicked(g.id)}
            className={`p-2.5 rounded-xl text-xs font-bold border transition-all ${
              picked === g.id
                ? 'bg-indigo-500 text-white border-indigo-300'
                : 'bg-slate-950 border-slate-800 text-slate-300'
            }`}
          >
            {g.label}
          </button>
        ))}
      </div>
      <div className="p-4 rounded-xl bg-slate-950 border border-white/10 text-xs space-y-1.5">
        <div className="font-mono font-bold text-teal-300">{cur.sample}</div>
        <p className="text-slate-300 leading-relaxed">{cur.note}</p>
      </div>
    </div>
  );
};

const KeywordKingdomExplorer: React.FC = () => {
  const squads = [
    { id: 'types', label: 'Types & Signs (10)', words: ['int', 'char', 'float', 'double', 'short', 'long', 'signed', 'unsigned', 'void', 'enum'] },
    { id: 'ctrl', label: 'Control & Loops (12)', words: ['if', 'else', 'switch', 'case', 'default', 'for', 'while', 'do', 'break', 'continue', 'goto', 'return'] },
    { id: 'store', label: 'Storage & Qualifiers (6)', words: ['auto', 'register', 'static', 'extern', 'const', 'volatile'] },
    { id: 'struct', label: 'User Types & sizeof (4)', words: ['struct', 'union', 'typedef', 'sizeof'] },
  ];
  const [squadId, setSquadId] = useState(squads[0].id);
  const [pickedWord, setPickedWord] = useState('signed');
  const activeSquad = squads.find((s) => s.id === squadId) || squads[0];

  return (
    <div className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0A172B] to-[#0E203D] text-slate-100 p-4 sm:p-5 space-y-4 shadow-md">
      <div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
          Interactive Reference • All 32 Lowercase Keywords
        </span>
        <h4 className="text-sm sm:text-base font-extrabold text-white mt-0.5">
          Filter the 32 Keywords by Family (10 + 12 + 6 + 4 = 32)
        </h4>
      </div>

      <div className="flex flex-wrap gap-2">
        {squads.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => {
              setSquadId(s.id);
              setPickedWord(s.words[0]);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
              squadId === s.id
                ? 'bg-amber-400 text-navy-950 border-amber-300'
                : 'bg-slate-950 border-slate-800 text-slate-300'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        {activeSquad.words.map((w) => (
          <button
            key={w}
            type="button"
            onClick={() => setPickedWord(w)}
            className={`px-3 py-1.5 rounded-lg font-mono text-xs font-bold border transition-all ${
              pickedWord === w
                ? 'bg-teal-500 text-navy-950 border-teal-300'
                : 'bg-slate-950 border-slate-800 text-emerald-300 hover:border-teal-500/40'
            }`}
          >
            {w}
          </button>
        ))}
      </div>

      <div className="p-3 rounded-xl bg-slate-950 border border-white/10 text-xs text-slate-200">
        Selected keyword: <code className="text-teal-300 font-bold">{pickedWord}</code> — strictly{' '}
        <strong>lowercase</strong> and reserved by the C compiler (cannot be used as a variable name).
        {pickedWord === 'signed' && (
          <span className="block text-amber-300 mt-1">
            Note: The printed FCP PDF Table 2.1 mistakenly capitalized &quot;Signed&quot;; real C requires lowercase <code className="text-emerald-300">signed</code>.
          </span>
        )}
      </div>
    </div>
  );
};

const EnumCounterExplorer: React.FC = () => {
  const [startAtOne, setStartAtOne] = useState(false);
  const startVal = startAtOne ? 1 : 0;
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

  return (
    <div className="rounded-2xl border border-teal-500/30 bg-gradient-to-br from-[#0A172B] to-[#0E203D] text-slate-100 p-4 sm:p-5 space-y-4 shadow-md">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-teal-300">
            Interactive Demo • How <code className="lowercase">enum</code> Auto-Numbers
          </span>
          <h4 className="text-sm sm:text-base font-extrabold text-white mt-0.5">
            Toggle Default (0) vs Explicit Start (<code className="text-amber-300">Monday = 1</code>)
          </h4>
        </div>
        <button
          type="button"
          onClick={() => setStartAtOne((v) => !v)}
          className="px-3.5 py-1.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-navy-950 text-xs font-extrabold"
        >
          {startAtOne ? 'Switch to Default (0)' : 'Set Monday = 1'}
        </button>
      </div>

      <pre className="p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-emerald-300 overflow-x-auto">
        {startAtOne
          ? 'enum day { Monday = 1, Tuesday, Wednesday, Thursday, Friday };'
          : 'enum day { Monday, Tuesday, Wednesday, Thursday, Friday };'}
      </pre>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center font-mono text-xs">
        {days.map((d, i) => (
          <div key={d} className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
            <span className="text-slate-400 block text-[10px]">{d}</span>
            <span className="text-base font-black text-amber-300">{startVal + i}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const VariableDeclarationBuilder: React.FC = () => {
  const [dtype, setDtype] = useState<'int' | 'float' | 'char' | 'double'>('int');
  const [varName, setVarName] = useState('count');
  const [initVal, setInitVal] = useState('10');

  const validName = /^[A-Za-z_][A-Za-z0-9_]*$/.test(varName) && !ANSI_KEYWORDS.has(varName);
  const statement = initVal.trim()
    ? `${dtype} ${varName || '_name'} = ${initVal.trim()};`
    : `${dtype} ${varName || '_name'};`;

  return (
    <div className="rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-[#0A172B] to-[#0E203D] text-slate-100 p-4 sm:p-5 space-y-4 shadow-md">
      <div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-300">
          Interactive Builder • Create a C Declaration
        </span>
        <h4 className="text-sm sm:text-base font-extrabold text-white mt-0.5">
          Pick a Type &amp; Name to Build a Valid Declaration
        </h4>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
        <select
          value={dtype}
          onChange={(e) => {
            const next = e.target.value as 'int' | 'float' | 'char' | 'double';
            setDtype(next);
            setInitVal(next === 'char' ? "'A'" : next === 'int' ? '10' : '3.14');
          }}
          className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 font-mono text-white"
        >
          <option value="int">int</option>
          <option value="float">float</option>
          <option value="double">double</option>
          <option value="char">char</option>
        </select>
        <input
          type="text"
          value={varName}
          onChange={(e) => setVarName(e.target.value)}
          placeholder="variable_name"
          className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 font-mono text-white"
        />
        <input
          type="text"
          value={initVal}
          onChange={(e) => setInitVal(e.target.value)}
          placeholder="initial value (optional)"
          className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 font-mono text-white"
        />
      </div>

      <div className={`p-3.5 rounded-xl border font-mono text-xs sm:text-sm flex items-center justify-between gap-2 ${validName ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-300' : 'bg-rose-950/35 border-rose-500/40 text-rose-300'}`}>
        <span>{statement}</span>
        <span className="font-sans text-xs font-bold">
          {validName ? '✓ Valid C Declaration' : '✗ Fix Variable Name'}
        </span>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* MAIN DISPATCHER                                                            */
/* -------------------------------------------------------------------------- */

export const StageInteractiveExplorer: React.FC<StageInteractiveExplorerProps> = ({ stageId }) => {
  switch (stageId) {
    case 'c-u1-t1-s1':
      return <DesignToolsSideBySideExplorer />;
    case 'c-u1-t1-s2':
      return <AlgorithmStressTester />;
    case 'c-u1-t1-s3':
      return <SwapMemoryPlayground />;
    case 'c-u1-t1-s5':
      return <EvenOddFlowchartSimulator />;
    case 'c-u1-t2-s1':
      return <HistoryEvolutionExplorer />;
    case 'c-u1-t2-s2':
      return <CRealWorldDomainsExplorer />;
    case 'c-u1-t2-s3':
    case 'c-u1-t2-s4':
      return <CodeXRayExplorer />;
    case 'c-u1-t3-s1':
      return <CharacterSetExplorer />;
    case 'c-u1-t3-s2':
      return <LiveTokenScanner />;
    case 'c-u1-t3-s3':
      return <KeywordKingdomExplorer />;
    case 'c-u1-t3-s4':
    case 'c-u1-t3-s5':
      return <LiveIdentifierTester />;
    case 'c-u1-t4-s1':
      return <EquationConstantVariableLab />;
    case 'c-u1-t4-s2':
      return <BaseAndAsciiLab />;
    case 'c-u1-t4-s3':
      return <EnumCounterExplorer />;
    case 'c-u1-t4-s4':
      return <VariableDeclarationBuilder />;
    case 'c-u1-t4-s6':
      return <DefinePreprocessorLab />;
    case 'c-u1-t5-s2':
    case 'c-u1-t5-s3':
      return <StaticVsAutoCallSimulator />;
    case 'c-u1-t5-s4':
    case 'c-u1-t5-s5':
      return <QualifierLockSimulator />;
    case 'c-u2-t1-s1':
      return <OperatorFamiliesExplorer />;
    case 'c-u2-t1-s2':
    case 'c-u2-t1-s5':
      return <ArithmeticDivisionLab />;
    case 'c-u2-t1-s3':
      return <ShorthandExpanderLab />;
    case 'c-u2-t1-s4':
      return <PrefixPostfixStepper />;
    case 'c-u2-t2-s1':
    case 'c-u2-t2-s2':
      return <RelationalComparisonSliders />;
    case 'c-u2-t2-s3':
    case 'c-u2-t2-s4':
    case 'c-u2-t2-s6':
      return <LogicalSwitchboard />;
    case 'c-u2-t3-s1':
    case 'c-u2-t3-s2':
      return <TernaryBranchBuilder />;
    case 'c-u2-t3-s3':
    case 'c-u2-t3-s4':
    case 'c-u2-t3-s5':
    case 'c-u2-t3-s6':
      return <BitwiseAndShiftLab />;
    case 'c-u2-t4-s1':
    case 'c-u2-t4-s2':
    case 'c-u2-t4-s3':
    case 'c-u2-t4-s5':
    case 'c-u2-t4-s6':
      return <SizeofAndCommaLab />;
    case 'c-u2-t5-s1':
    case 'c-u2-t5-s2':
      return <AlgebraToCAndNotationLab />;
    case 'c-u2-t5-s3':
    case 'c-u2-t5-s4':
      return <TwoPassAndReblTacLab />;
    case 'c-u2-t5-s5':
    case 'c-u2-t5-s6':
      return <MathAndQuadraticLab />;
    case 'c-u3-t1-s1':
      return <ControlFlowFamiliesExplorer />;
    case 'c-u3-t1-s2':
    case 'c-u3-t1-s3':
    case 'c-u3-t1-s4':
    case 'c-u3-t1-s5':
    case 'c-u3-t1-s6':
      return <IfBranchPathSimulator />;
    case 'c-u3-t2-s1':
    case 'c-u3-t2-s2':
    case 'c-u3-t2-s3':
    case 'c-u3-t2-s4':
    case 'c-u3-t2-s5':
    case 'c-u3-t2-s6':
      return <SwitchFallThroughSimulator />;
    case 'c-u3-t3-s1':
    case 'c-u3-t3-s2':
    case 'c-u3-t3-s3':
    case 'c-u3-t3-s4':
    case 'c-u3-t3-s5':
    case 'c-u3-t3-s6':
      return <EntryVsExitLoopRace />;
    case 'c-u3-t4-s1':
    case 'c-u3-t4-s2':
    case 'c-u3-t4-s3':
    case 'c-u3-t4-s4':
    case 'c-u3-t4-s5':
    case 'c-u3-t4-s6':
      return <ForPatternGridBuilder />;
    case 'c-u3-t5-s1':
    case 'c-u3-t5-s2':
    case 'c-u3-t5-s3':
    case 'c-u3-t5-s4':
    case 'c-u3-t5-s5':
    case 'c-u3-t5-s6':
      return <JumpControlVisualizer />;
    case 'c-u4-t1-s1':
    case 'c-u4-t1-s2':
    case 'c-u4-t1-s3':
    case 'c-u4-t1-s4':
    case 'c-u4-t1-s5':
    case 'c-u4-t1-s6':
      return <ArrayLockerExplorer />;
    case 'c-u4-t2-s1':
    case 'c-u4-t2-s2':
    case 'c-u4-t2-s3':
    case 'c-u4-t2-s4':
    case 'c-u4-t2-s5':
    case 'c-u4-t2-s6':
      return <Matrix2DGridExplorer />;
    case 'c-u4-t3-s1':
    case 'c-u4-t3-s2':
    case 'c-u4-t3-s3':
    case 'c-u4-t3-s4':
    case 'c-u4-t3-s5':
    case 'c-u4-t3-s6':
      return <NullStringMemoryExplorer />;
    case 'c-u4-t4-s1':
    case 'c-u4-t4-s2':
    case 'c-u4-t4-s3':
    case 'c-u4-t4-s4':
    case 'c-u4-t4-s5':
    case 'c-u4-t4-s6':
      return <StringFunctionsPlayground />;
    case 'c-u4-t5-s1':
    case 'c-u4-t5-s2':
    case 'c-u4-t5-s3':
    case 'c-u4-t5-s4':
    case 'c-u4-t5-s5':
    case 'c-u4-t5-s6':
      return <SearchAndSortVisualizer />;
    case 'c-u5-t1-s1':
    case 'c-u5-t1-s2':
    case 'c-u5-t1-s3':
    case 'c-u5-t1-s4':
    case 'c-u5-t1-s5':
    case 'c-u5-t1-s6':
      return <StructBlueprintExplorer />;
    case 'c-u5-t2-s1':
    case 'c-u5-t2-s2':
    case 'c-u5-t2-s3':
    case 'c-u5-t2-s4':
    case 'c-u5-t2-s5':
    case 'c-u5-t2-s6':
      return <StructDeclarationLab />;
    case 'c-u5-t3-s1':
    case 'c-u5-t3-s2':
    case 'c-u5-t3-s3':
    case 'c-u5-t3-s4':
    case 'c-u5-t3-s5':
    case 'c-u5-t3-s6':
      return <TypedefComplexPlayground />;
    case 'c-u5-t4-s1':
    case 'c-u5-t4-s2':
    case 'c-u5-t4-s3':
    case 'c-u5-t4-s4':
    case 'c-u5-t4-s5':
    case 'c-u5-t4-s6':
      return <DotOperatorAndScanfLab />;
    case 'c-u5-t5-s1':
    case 'c-u5-t5-s2':
    case 'c-u5-t5-s3':
    case 'c-u5-t5-s4':
    case 'c-u5-t5-s5':
    case 'c-u5-t5-s6':
      return <StructInitAndArrayExplorer />;
    default:
      return null;
  }
};
