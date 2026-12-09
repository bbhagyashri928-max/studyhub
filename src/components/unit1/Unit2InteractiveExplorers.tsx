import React, { useState } from 'react';

/* -------------------------------------------------------------------------- */
/* TOPIC 1 • STAGE 1: 8 Operator Families & Operator/Operand Spotlight         */
/* -------------------------------------------------------------------------- */
export const OperatorFamiliesExplorer: React.FC = () => {
  const families = [
    { id: 'arith', name: '1. Arithmetic', symbols: '+  -  *  /  %', arity: 'Binary (2 operands)', example: 'total = price + tax;', note: 'Basic math & integer remainder (%)' },
    { id: 'rel', name: '2. Relational', symbols: '<  <=  >  >=  ==  !=', arity: 'Binary (2 operands)', example: 'pass = (marks >= 40);', note: 'Compares two values -> gives 1 or 0' },
    { id: 'log', name: '3. Logical', symbols: '&&  ||  !', arity: 'Binary / Unary', example: 'ok = (age >= 18 && hasID);', note: 'Combines or flips conditions' },
    { id: 'assn', name: '4. Assignment', symbols: '=  +=  -=  *=  /=  %=', arity: 'Binary (2 operands)', example: 'wallet += 50;', note: 'Stores or updates a variable value' },
    { id: 'inc', name: '5. Increment / Decrement', symbols: '++  --', arity: 'Unary (1 variable)', example: 'count++;  --lives;', note: 'Adds 1 or subtracts 1 in one step' },
    { id: 'cond', name: '6. Conditional (Ternary)', symbols: '? :', arity: 'Ternary (3 operands)', example: 'max = (a > b) ? a : b;', note: 'One-line if-else picker' },
    { id: 'bit', name: '7. Bitwise', symbols: '&  |  ^  ~  <<  >>', arity: 'Unary / Binary', example: '5 & 3  // gives 1', note: 'Works bit-by-bit on binary 0s and 1s' },
    { id: 'spec', name: '8. Special', symbols: ',  sizeof  &  *', arity: 'Unary / Binary', example: 'sizeof(int)  // 4 bytes', note: 'Memory size, comma chain, pointers' },
  ];
  const [selectedId, setSelectedId] = useState(families[0].id);
  const current = families.find((f) => f.id === selectedId) || families[0];

  return (
    <div className="rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-[#0A172B] to-[#0E203D] text-slate-100 p-4 sm:p-5 space-y-4 shadow-md">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-300">
            Interactive Explorer • All 8 Operator Families
          </span>
          <h4 className="text-sm sm:text-base font-extrabold text-white mt-0.5">
            Tap Any Operator Family to Inspect Its Symbols &amp; Job
          </h4>
        </div>
        <div className="px-2.5 py-1 rounded-lg bg-slate-900/90 border border-slate-700 text-[11px] font-mono">
          <span className="text-amber-300">a</span> <span className="text-emerald-300 font-bold">+</span> <span className="text-amber-300">b</span>
          <span className="text-slate-400 ml-2">→ Operands = a,b | Operator = +</span>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {families.map((fam) => {
          const active = fam.id === current.id;
          return (
            <button
              key={fam.id}
              type="button"
              onClick={() => setSelectedId(fam.id)}
              className={`px-3 py-2 rounded-xl text-left text-xs font-semibold transition-all border ${
                active
                  ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200 shadow-sm'
                  : 'bg-slate-900/70 border-slate-700/80 text-slate-300 hover:border-slate-500'
              }`}
            >
              {fam.name}
            </button>
          );
        })}
      </div>

      <div className="rounded-xl bg-slate-950/90 border border-slate-700/80 p-3.5 sm:p-4 space-y-2 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-sm font-bold text-cyan-300">{current.symbols}</span>
          <span className="px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-200 text-[11px] font-semibold">
            {current.arity}
          </span>
        </div>
        <p className="text-slate-300">{current.note}</p>
        <div className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 font-mono text-emerald-300">
          Example: {current.example}
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* TOPIC 1 • STAGES 2 & 5: Integer vs Float Division & Modulo Simulator       */
/* -------------------------------------------------------------------------- */
export const ArithmeticDivisionLab: React.FC = () => {
  const [a, setA] = useState(10);
  const [b, setB] = useState(3);

  const safeB = b === 0 ? 1 : b;
  const intDiv = Math.trunc(a / safeB);
  const floatDiv = (a / safeB).toFixed(3);
  const modRes = a % safeB;

  return (
    <div className="rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-[#0A172B] to-[#0E203D] text-slate-100 p-4 sm:p-5 space-y-4 shadow-md">
      <div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-300">
          Interactive Simulator • Integer Division vs Float Division
        </span>
        <h4 className="text-sm sm:text-base font-extrabold text-white mt-0.5">
          Slide a &amp; b to See What / Keeps vs What / Chops Off
        </h4>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <label className="block bg-slate-900/75 border border-slate-700/80 rounded-xl p-3 space-y-1.5">
          <div className="flex justify-between font-bold text-slate-200">
            <span>Value a (Dividend)</span>
            <span className="font-mono text-cyan-300">{a}</span>
          </div>
          <input
            type="range"
            min={1}
            max={25}
            value={a}
            onChange={(e) => setA(Number(e.target.value))}
            className="w-full accent-cyan-400"
          />
        </label>
        <label className="block bg-slate-900/75 border border-slate-700/80 rounded-xl p-3 space-y-1.5">
          <div className="flex justify-between font-bold text-slate-200">
            <span>Value b (Divisor)</span>
            <span className="font-mono text-amber-300">{safeB}</span>
          </div>
          <input
            type="range"
            min={1}
            max={12}
            value={safeB}
            onChange={(e) => setB(Number(e.target.value))}
            className="w-full accent-amber-400"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-mono">
        <div className="p-3 rounded-xl bg-amber-950/30 border border-amber-500/40">
          <div className="text-[10px] font-sans uppercase text-amber-300 font-bold">int / int (Truncated!)</div>
          <div className="text-base font-extrabold text-white mt-1">{a} / {safeB} = {intDiv}</div>
          <div className="text-[11px] font-sans text-slate-300 mt-0.5">Decimal part dropped!</div>
        </div>
        <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/40">
          <div className="text-[10px] font-sans uppercase text-emerald-300 font-bold">(float)a / b (Decimal Kept)</div>
          <div className="text-base font-extrabold text-white mt-1">{a}.0 / {safeB} = {floatDiv}</div>
          <div className="text-[11px] font-sans text-slate-300 mt-0.5">Float forces exact division.</div>
        </div>
        <div className="p-3 rounded-xl bg-cyan-950/30 border border-cyan-500/40">
          <div className="text-[10px] font-sans uppercase text-cyan-300 font-bold">a % b (Remainder)</div>
          <div className="text-base font-extrabold text-white mt-1">{a} % {safeB} = {modRes}</div>
          <div className="text-[11px] font-sans text-slate-300 mt-0.5">Integers only (never float!).</div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* TOPIC 1 • STAGE 3: Shorthand Assignment Expander                           */
/* -------------------------------------------------------------------------- */
export const ShorthandExpanderLab: React.FC = () => {
  const [aStart, setAStart] = useState(10);
  const [op, setOp] = useState<'+=' | '-=' | '*=' | '/=' | '%='>('*=');
  const [rhs, setRhs] = useState<'5' | '2 + 3' | '3 + 1'>('2 + 3');

  const rhsVal = rhs === '5' ? 5 : rhs === '2 + 3' ? 5 : 4;
  let result = aStart;
  if (op === '+=') result = aStart + rhsVal;
  else if (op === '-=') result = aStart - rhsVal;
  else if (op === '*=') result = aStart * rhsVal;
  else if (op === '/=') result = Math.trunc(aStart / rhsVal);
  else if (op === '%=') result = aStart % rhsVal;

  const plainOp = op[0];

  return (
    <div className="rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-[#0A172B] to-[#0E203D] text-slate-100 p-4 sm:p-5 space-y-4 shadow-md">
      <div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-300">
          Interactive Expander • Shorthand v op= exp
        </span>
        <h4 className="text-sm sm:text-base font-extrabold text-white mt-0.5">
          See Why C Always Wraps the Right Side in Parentheses
        </h4>
      </div>

      <div className="flex flex-wrap gap-2 text-xs items-center">
        <span className="text-slate-300 font-semibold">Start a =</span>
        {[10, 12, 20].map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => setAStart(v)}
            className={`px-2.5 py-1 rounded-lg font-mono font-bold border ${aStart === v ? 'bg-cyan-500 text-slate-950 border-cyan-400' : 'bg-slate-900 text-slate-300 border-slate-700'}`}
          >
            {v}
          </button>
        ))}
        <span className="text-slate-300 font-semibold ml-2">Op:</span>
        {(['+=', '-=', '*=', '/=', '%='] as const).map((o) => (
          <button
            key={o}
            type="button"
            onClick={() => setOp(o)}
            className={`px-2.5 py-1 rounded-lg font-mono font-bold border ${op === o ? 'bg-amber-400 text-slate-950 border-amber-300' : 'bg-slate-900 text-slate-300 border-slate-700'}`}
          >
            {o}
          </button>
        ))}
        <span className="text-slate-300 font-semibold ml-2">RHS:</span>
        {(['5', '2 + 3', '3 + 1'] as const).map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => setRhs(r)}
            className={`px-2.5 py-1 rounded-lg font-mono font-bold border ${rhs === r ? 'bg-emerald-400 text-slate-950 border-emerald-300' : 'bg-slate-900 text-slate-300 border-slate-700'}`}
          >
            {r}
          </button>
        ))}
      </div>

      <div className="rounded-xl bg-slate-950/90 border border-slate-700/80 p-3.5 font-mono text-xs sm:text-sm space-y-1.5">
        <div className="text-slate-300">
          You write: <span className="text-amber-300 font-bold">a {op} {rhs};</span>
        </div>
        <div className="text-slate-300">
          C actually runs: <span className="text-cyan-300 font-bold">a = a {plainOp} ({rhs});</span> = {aStart} {plainOp} ({rhsVal})
        </div>
        <div className="text-emerald-300 font-bold text-base">New a = {result}</div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* TOPIC 1 • STAGE 4: Prefix vs Postfix Interactive Stepper                   */
/* -------------------------------------------------------------------------- */
export const PrefixPostfixStepper: React.FC = () => {
  const [startA, setStartA] = useState(5);
  const [mode, setMode] = useState<'++a' | 'a++' | '--a' | 'a--'>('a++');

  const isPrefix = mode.startsWith('++') || mode.startsWith('--');
  const delta = mode.includes('++') ? 1 : -1;
  const finalA = startA + delta;
  const returnedY = isPrefix ? finalA : startA;

  return (
    <div className="rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-[#0A172B] to-[#0E203D] text-slate-100 p-4 sm:p-5 space-y-4 shadow-md">
      <div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-300">
          Interactive Simulator • Change First vs Use First
        </span>
        <h4 className="text-sm sm:text-base font-extrabold text-white mt-0.5">
          Compare y = {mode}; When a Starts at {startA}
        </h4>
      </div>

      <div className="flex flex-wrap gap-2 text-xs items-center">
        <span className="text-slate-300 font-semibold">Start a:</span>
        {[5, 10, 20].map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => setStartA(v)}
            className={`px-2.5 py-1 rounded-lg font-mono font-bold border ${startA === v ? 'bg-cyan-500 text-slate-950 border-cyan-400' : 'bg-slate-900 text-slate-300 border-slate-700'}`}
          >
            {v}
          </button>
        ))}
        <span className="text-slate-300 font-semibold ml-2">Mode:</span>
        {(['++a', 'a++', '--a', 'a--'] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            className={`px-3 py-1 rounded-lg font-mono font-bold border ${mode === m ? 'bg-emerald-400 text-slate-950 border-emerald-300' : 'bg-slate-900 text-slate-300 border-slate-700'}`}
          >
            {m}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
        <div className="p-3 rounded-xl bg-slate-950/90 border border-slate-700">
          <div className="text-slate-400 font-semibold uppercase text-[10px]">Step 1 • Order</div>
          <div className="font-bold text-cyan-200 mt-1">
            {isPrefix ? 'Prefix: Change a FIRST, then give new value to y' : 'Postfix: Give old a to y FIRST, then change a'}
          </div>
        </div>
        <div className="p-3 rounded-xl bg-emerald-950/35 border border-emerald-500/40 font-mono">
          <div className="text-emerald-300 font-sans font-bold uppercase text-[10px]">Value Stored in y</div>
          <div className="text-xl font-extrabold text-white mt-0.5">y = {returnedY}</div>
        </div>
        <div className="p-3 rounded-xl bg-amber-950/35 border border-amber-500/40 font-mono">
          <div className="text-amber-300 font-sans font-bold uppercase text-[10px]">Final Value of a</div>
          <div className="text-xl font-extrabold text-white mt-0.5">a = {finalA}</div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* TOPIC 2 • STAGES 1 & 2: Live Relational Comparison Sliders + = vs == Trap  */
/* -------------------------------------------------------------------------- */
export const RelationalComparisonSliders: React.FC = () => {
  const [a, setA] = useState(10);
  const [b, setB] = useState(10);

  const checks = [
    { expr: `${a} > ${b}`, res: a > b ? 1 : 0 },
    { expr: `${a} < ${b}`, res: a < b ? 1 : 0 },
    { expr: `${a} >= ${b}`, res: a >= b ? 1 : 0 },
    { expr: `${a} <= ${b}`, res: a <= b ? 1 : 0 },
    { expr: `${a} == ${b}`, res: a === b ? 1 : 0 },
    { expr: `${a} != ${b}`, res: a !== b ? 1 : 0 },
  ];

  return (
    <div className="rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-[#0A172B] to-[#0E203D] text-slate-100 p-4 sm:p-5 space-y-4 shadow-md">
      <div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-300">
          Interactive Explorer • Relational Outputs (1 or 0)
        </span>
        <h4 className="text-sm sm:text-base font-extrabold text-white mt-0.5">
          Test Boundary Values Like a = 10, b = 10 Live
        </h4>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <label className="block bg-slate-900/75 border border-slate-700/80 rounded-xl p-3 space-y-1.5">
          <div className="flex justify-between font-bold"><span>a</span><span className="font-mono text-cyan-300">{a}</span></div>
          <input type="range" min={0} max={20} value={a} onChange={(e) => setA(Number(e.target.value))} className="w-full accent-cyan-400" />
        </label>
        <label className="block bg-slate-900/75 border border-slate-700/80 rounded-xl p-3 space-y-1.5">
          <div className="flex justify-between font-bold"><span>b</span><span className="font-mono text-amber-300">{b}</span></div>
          <input type="range" min={0} max={20} value={b} onChange={(e) => setB(Number(e.target.value))} className="w-full accent-amber-400" />
        </label>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs font-mono">
        {checks.map((c) => (
          <div
            key={c.expr}
            className={`p-2.5 rounded-xl border flex items-center justify-between ${
              c.res === 1
                ? 'bg-emerald-950/35 border-emerald-500/40 text-emerald-200'
                : 'bg-rose-950/30 border-rose-500/30 text-rose-200'
            }`}
          >
            <span>{c.expr}</span>
            <span className="font-bold px-2 py-0.5 rounded bg-slate-950/70">
              {c.res} {c.res === 1 ? '(True)' : '(False)'}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* TOPIC 2 • STAGES 3, 4 & 6: Logical Switchboard & Short-Circuit Inspector   */
/* -------------------------------------------------------------------------- */
export const LogicalSwitchboard: React.FC = () => {
  const [condA, setCondA] = useState(true);
  const [condB, setCondB] = useState(false);

  const valA = condA ? 1 : 0;
  const valB = condB ? 1 : 0;

  return (
    <div className="rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-[#0A172B] to-[#0E203D] text-slate-100 p-4 sm:p-5 space-y-4 shadow-md">
      <div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-300">
          Interactive Switchboard • &amp;&amp;, ||, ! &amp; Short-Circuiting
        </span>
        <h4 className="text-sm sm:text-base font-extrabold text-white mt-0.5">
          Flip Condition A &amp; B Switches to Watch Truth Values &amp; Short-Circuit Skips
        </h4>
      </div>

      <div className="flex flex-wrap gap-3 text-xs">
        <button
          type="button"
          onClick={() => setCondA(!condA)}
          className={`px-3.5 py-2 rounded-xl font-bold border transition-all ${condA ? 'bg-emerald-500/25 border-emerald-400 text-emerald-200' : 'bg-rose-500/20 border-rose-400 text-rose-200'}`}
        >
          Condition A = {valA} ({condA ? 'TRUE' : 'FALSE'})
        </button>
        <button
          type="button"
          onClick={() => setCondB(!condB)}
          className={`px-3.5 py-2 rounded-xl font-bold border transition-all ${condB ? 'bg-emerald-500/25 border-emerald-400 text-emerald-200' : 'bg-rose-500/20 border-rose-400 text-rose-200'}`}
        >
          Condition B = {valB} ({condB ? 'TRUE' : 'FALSE'})
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
        <div className="p-3 rounded-xl bg-slate-950/90 border border-slate-700 space-y-1">
          <div className="font-mono font-bold text-cyan-300">A &amp;&amp; B = {condA && condB ? 1 : 0}</div>
          <div className="text-slate-300">
            {!condA ? '⚡ Short-circuited! A is 0 so B was SKIPPED!' : 'Checked A (1) and then checked B.'}
          </div>
        </div>
        <div className="p-3 rounded-xl bg-slate-950/90 border border-slate-700 space-y-1">
          <div className="font-mono font-bold text-amber-300">A || B = {condA || condB ? 1 : 0}</div>
          <div className="text-slate-300">
            {condA ? '⚡ Short-circuited! A is 1 so B was SKIPPED!' : 'A was 0, so C checked B.'}
          </div>
        </div>
        <div className="p-3 rounded-xl bg-slate-950/90 border border-slate-700 space-y-1">
          <div className="font-mono font-bold text-emerald-300">!A = {!condA ? 1 : 0} | !B = {!condB ? 1 : 0}</div>
          <div className="text-slate-300">Logical NOT flips 1 ↔ 0.</div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* TOPIC 3 • STAGES 1 & 2: Ternary (? :) Live Branch Highlighter              */
/* -------------------------------------------------------------------------- */
export const TernaryBranchBuilder: React.FC = () => {
  const [a, setA] = useState(14);
  const [b, setB] = useState(9);
  const cond = a > b;

  return (
    <div className="rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-[#0A172B] to-[#0E203D] text-slate-100 p-4 sm:p-5 space-y-4 shadow-md">
      <div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-300">
          Interactive Tracer • Conditional Operator (? :)
        </span>
        <h4 className="text-sm sm:text-base font-extrabold text-white mt-0.5">
          Slide a &amp; b to See Which Branch Lights Up
        </h4>
      </div>

      <div className="grid grid-cols-2 gap-3 text-xs">
        <label className="block bg-slate-900/75 border border-slate-700/80 rounded-xl p-3 space-y-1.5">
          <div className="flex justify-between font-bold"><span>a</span><span className="font-mono text-cyan-300">{a}</span></div>
          <input type="range" min={1} max={30} value={a} onChange={(e) => setA(Number(e.target.value))} className="w-full accent-cyan-400" />
        </label>
        <label className="block bg-slate-900/75 border border-slate-700/80 rounded-xl p-3 space-y-1.5">
          <div className="flex justify-between font-bold"><span>b</span><span className="font-mono text-amber-300">{b}</span></div>
          <input type="range" min={1} max={30} value={b} onChange={(e) => setB(Number(e.target.value))} className="w-full accent-amber-400" />
        </label>
      </div>

      <div className="p-3.5 rounded-xl bg-slate-950/90 border border-slate-700 font-mono text-xs sm:text-sm flex flex-wrap items-center gap-2">
        <span className="text-slate-300">max =</span>
        <span className={`px-2 py-1 rounded ${cond ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'}`}>
          ({a} &gt; {b}) [{cond ? 'True' : 'False'}]
        </span>
        <span className="text-cyan-300 font-bold">?</span>
        <span className={`px-2.5 py-1 rounded border ${cond ? 'bg-emerald-500 text-slate-950 font-extrabold border-emerald-300' : 'bg-slate-900 text-slate-500 border-slate-800 line-through'}`}>
          a ({a})
        </span>
        <span className="text-cyan-300 font-bold">:</span>
        <span className={`px-2.5 py-1 rounded border ${!cond ? 'bg-amber-400 text-slate-950 font-extrabold border-amber-300' : 'bg-slate-900 text-slate-500 border-slate-800 line-through'}`}>
          b ({b})
        </span>
        <span className="ml-auto font-bold text-white">Winner = {cond ? a : b}</span>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* TOPIC 3 • STAGES 3, 4, 5, 6: Interactive 4-Bit Binary Bitwise & Shift Lab  */
/* -------------------------------------------------------------------------- */
export const BitwiseAndShiftLab: React.FC = () => {
  const [a, setA] = useState(5);
  const [b, setB] = useState(3);
  const [op, setOp] = useState<'&' | '|' | '^' | '~' | '<<' | '>>'>('&');

  const bin4 = (n: number) => (n & 15).toString(2).padStart(4, '0');
  let ans = 0;
  let note = '';
  if (op === '&') {
    ans = a & b;
    note = `${a} (${bin4(a)}) & ${b} (${bin4(b)}) = ${ans} (${bin4(ans)})`;
  } else if (op === '|') {
    ans = a | b;
    note = `${a} (${bin4(a)}) | ${b} (${bin4(b)}) = ${ans} (${bin4(ans)})`;
  } else if (op === '^') {
    ans = a ^ b;
    note = `${a} (${bin4(a)}) ^ ${b} (${bin4(b)}) = ${ans} (${bin4(ans)})`;
  } else if (op === '~') {
    ans = ~a;
    note = `In signed 32-bit int: ~${a} = -(${a} + 1) = ${ans}`;
  } else if (op === '<<') {
    ans = a << 1;
    note = `Shift ${a} (${bin4(a)}) left 1 bit -> ${ans} (equals ${a} × 2)`;
  } else {
    ans = a >> 1;
    note = `Shift ${a} (${bin4(a)}) right 1 bit -> ${ans} (equals ${a} / 2)`;
  }

  return (
    <div className="rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-[#0A172B] to-[#0E203D] text-slate-100 p-4 sm:p-5 space-y-4 shadow-md">
      <div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-300">
          Interactive Bit Inspector • Binary Column Visualizer
        </span>
        <h4 className="text-sm sm:text-base font-extrabold text-white mt-0.5">
          Pick Values &amp; Bitwise Operator to Inspect Every Binary Bit
        </h4>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <label className="block bg-slate-900/75 border border-slate-700/80 rounded-xl p-3 space-y-1.5">
          <div className="flex justify-between font-bold">
            <span>a = {a}</span>
            <span className="font-mono text-cyan-300">Binary: {bin4(a)}</span>
          </div>
          <input type="range" min={0} max={15} value={a} onChange={(e) => setA(Number(e.target.value))} className="w-full accent-cyan-400" />
        </label>
        <label className="block bg-slate-900/75 border border-slate-700/80 rounded-xl p-3 space-y-1.5">
          <div className="flex justify-between font-bold">
            <span>b = {b}</span>
            <span className="font-mono text-amber-300">Binary: {bin4(b)}</span>
          </div>
          <input type="range" min={0} max={15} value={b} onChange={(e) => setB(Number(e.target.value))} className="w-full accent-amber-400" />
        </label>
      </div>

      <div className="flex flex-wrap gap-2 text-xs">
        {(['&', '|', '^', '~', '<<', '>>'] as const).map((o) => (
          <button
            key={o}
            type="button"
            onClick={() => setOp(o)}
            className={`px-3 py-1.5 rounded-lg font-mono font-bold border ${op === o ? 'bg-cyan-500 text-slate-950 border-cyan-400' : 'bg-slate-900 text-slate-300 border-slate-700'}`}
          >
            {o === '~' ? '~a' : o === '<<' ? 'a << 1' : o === '>>' ? 'a >> 1' : `a ${o} b`}
          </button>
        ))}
      </div>

      <div className="p-3.5 rounded-xl bg-slate-950/90 border border-slate-700 font-mono text-xs sm:text-sm space-y-1">
        <div className="text-emerald-300 font-bold text-base">Result = {ans}</div>
        <div className="text-slate-300">{note}</div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* TOPIC 4 • STAGES 1, 2, 3, 5, 6: sizeof & Comma L-to-R Simulator            */
/* -------------------------------------------------------------------------- */
export const SizeofAndCommaLab: React.FC = () => {
  const [selectedType, setSelectedType] = useState<'char' | 'int' | 'float' | 'double' | 'int*'>('int');
  const [wrappedComma, setWrappedComma] = useState(true);

  const byteMap: Record<typeof selectedType, { bytes: number; desc: string }> = {
    char: { bytes: 1, desc: 'Always 1 byte in C (stores 1 ASCII character).' },
    int: { bytes: 4, desc: 'Typically 4 bytes on modern 32/64-bit systems.' },
    float: { bytes: 4, desc: '4 bytes single-precision floating point.' },
    double: { bytes: 8, desc: '8 bytes double-precision floating point.' },
    'int*': { bytes: 8, desc: 'Pointer holds a 64-bit RAM address (8 bytes on 64-bit CPUs).' },
  };

  return (
    <div className="rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-[#0A172B] to-[#0E203D] text-slate-100 p-4 sm:p-5 space-y-4 shadow-md">
      <div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-300">
          Interactive Explorer • Memory Size (sizeof) &amp; Comma Precedence
        </span>
        <h4 className="text-sm sm:text-base font-extrabold text-white mt-0.5">
          Check Memory Byte Footprint &amp; Toggle Parentheses on Comma
        </h4>
      </div>

      <div className="flex flex-wrap gap-2 text-xs">
        {(['char', 'int', 'float', 'double', 'int*'] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setSelectedType(t)}
            className={`px-3 py-1.5 rounded-lg font-mono font-bold border ${selectedType === t ? 'bg-cyan-500 text-slate-950 border-cyan-400' : 'bg-slate-900 text-slate-300 border-slate-700'}`}
          >
            sizeof({t})
          </button>
        ))}
      </div>

      <div className="p-3 rounded-xl bg-slate-950/90 border border-slate-700 text-xs flex flex-wrap items-center justify-between gap-2">
        <div className="font-mono text-emerald-300 font-bold text-sm">
          sizeof({selectedType}) = {byteMap[selectedType].bytes} {byteMap[selectedType].bytes === 1 ? 'byte' : 'bytes'}
        </div>
        <div className="text-slate-300">{byteMap[selectedType].desc}</div>
      </div>

      <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-700/80 space-y-2 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-bold text-amber-300">Comma Precedence Check:</span>
          <button
            type="button"
            onClick={() => setWrappedComma(!wrappedComma)}
            className="px-3 py-1 rounded-lg bg-indigo-500/25 border border-indigo-400 text-indigo-200 font-bold"
          >
            Toggle ( ): {wrappedComma ? 'With Parentheses' : 'Without Parentheses'}
          </button>
        </div>
        <div className="font-mono text-sm text-white">
          {wrappedComma ? 'x = (10, 20, 30);  →  x gets 30 (Rightmost!)' : 'x = 10, 20, 30;   →  x gets 10 (= beats comma!)'}
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* TOPIC 5 • STAGES 1 & 2: Algebra-to-C & Infix / Prefix / Postfix Switcher   */
/* -------------------------------------------------------------------------- */
export const AlgebraToCAndNotationLab: React.FC = () => {
  const examples = [
    { algebra: '3x² + 2x + 1', cCode: '3 * x * x + 2 * x + 1', infix: 'A + B * C', prefix: '+ A * B C', postfix: 'A B C * +' },
    { algebra: '(m + n)(x + y)', cCode: '(m + n) * (x + y)', infix: '(A + B) * C', prefix: '* + A B C', postfix: 'A B + C *' },
    { algebra: 'ab / c', cCode: 'a * b / c', infix: 'a * b / c', prefix: '/ * a b c', postfix: 'a b * c /' },
  ];
  const [idx, setIdx] = useState(0);
  const cur = examples[idx];

  return (
    <div className="rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-[#0A172B] to-[#0E203D] text-slate-100 p-4 sm:p-5 space-y-4 shadow-md">
      <div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-300">
          Interactive Converter • Algebra, Infix, Prefix &amp; Postfix
        </span>
        <h4 className="text-sm sm:text-base font-extrabold text-white mt-0.5">
          Compare How Algebra Becomes C Code &amp; Compiler Notations
        </h4>
      </div>

      <div className="flex flex-wrap gap-2 text-xs">
        {examples.map((ex, i) => (
          <button
            key={ex.algebra}
            type="button"
            onClick={() => setIdx(i)}
            className={`px-3 py-1.5 rounded-lg font-mono font-bold border ${idx === i ? 'bg-cyan-500 text-slate-950 border-cyan-400' : 'bg-slate-900 text-slate-300 border-slate-700'}`}
          >
            {ex.algebra}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs font-mono">
        <div className="p-3 rounded-xl bg-slate-950/90 border border-slate-700">
          <div className="text-[10px] font-sans uppercase text-slate-400">Valid C Expression</div>
          <div className="text-emerald-300 font-bold text-sm mt-1">{cur.cCode}</div>
        </div>
        <div className="p-3 rounded-xl bg-slate-950/90 border border-slate-700 space-y-1">
          <div><span className="text-slate-400">Infix  :</span> <span className="text-white">{cur.infix}</span></div>
          <div><span className="text-slate-400">Prefix :</span> <span className="text-cyan-300">{cur.prefix}</span></div>
          <div><span className="text-slate-400">Postfix:</span> <span className="text-amber-300">{cur.postfix}</span></div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* TOPIC 5 • STAGES 3 & 4: Two-Pass Evaluator & PUMA'S REBL TAC Ladder        */
/* -------------------------------------------------------------------------- */
export const TwoPassAndReblTacLab: React.FC = () => {
  const rebl = [
    { letter: 'P', name: 'Postfix', ops: '() [] -> . a++ a--', assoc: 'L -> R' },
    { letter: 'U', name: 'Unary', ops: '++a ! ~ & * sizeof', assoc: 'R -> L' },
    { letter: 'M', name: 'Multiplicative', ops: '*  /  %', assoc: 'L -> R' },
    { letter: 'A', name: 'Additive', ops: '+  -', assoc: 'L -> R' },
    { letter: 'S', name: 'Shift', ops: '<<  >>', assoc: 'L -> R' },
    { letter: 'R', name: 'Relational', ops: '<  <=  >  >=', assoc: 'L -> R' },
    { letter: 'E', name: 'Equality', ops: '==  !=', assoc: 'L -> R' },
    { letter: 'B', name: 'Bitwise', ops: '&  ^  |', assoc: 'L -> R' },
    { letter: 'L', name: 'Logical', ops: '&&  ||', assoc: 'L -> R' },
    { letter: 'T', name: 'Ternary', ops: '? :', assoc: 'R -> L' },
    { letter: 'A', name: 'Assignment', ops: '=  +=  -=  *=  /=', assoc: 'R -> L' },
    { letter: 'C', name: 'Comma', ops: ',', assoc: 'L -> R' },
  ];
  const [selected, setSelected] = useState(0);
  const cur = rebl[selected];

  return (
    <div className="rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-[#0A172B] to-[#0E203D] text-slate-100 p-4 sm:p-5 space-y-4 shadow-md">
      <div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-300">
          Interactive Precedence Ladder • PUMA&apos;S REBL TAC
        </span>
        <h4 className="text-sm sm:text-base font-extrabold text-white mt-0.5">
          Tap Any Letter From Highest (P) to Lowest (C) — Notice the 3 R → L Tiers!
        </h4>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {rebl.map((item, i) => (
          <button
            key={`${item.letter}-${item.name}`}
            type="button"
            onClick={() => setSelected(i)}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-extrabold border transition-all ${
              selected === i
                ? 'bg-cyan-500 text-slate-950 border-cyan-300'
                : item.assoc === 'R -> L'
                ? 'bg-amber-950/50 text-amber-300 border-amber-500/40'
                : 'bg-slate-900 text-slate-300 border-slate-700'
            }`}
          >
            {item.letter}
          </button>
        ))}
      </div>

      <div className="p-3.5 rounded-xl bg-slate-950/90 border border-slate-700 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div>
          <div className="font-bold text-white text-sm">
            Rank #{selected + 1}: {cur.name}
          </div>
          <div className="font-mono text-cyan-300 mt-0.5">Operators: {cur.ops}</div>
        </div>
        <span
          className={`px-3 py-1 rounded-full font-bold ${
            cur.assoc === 'R -> L' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
          }`}
        >
          Associativity: {cur.assoc}
        </span>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* TOPIC 5 • STAGES 5 & 6: <math.h> & Quadratic Equation Simulator            */
/* -------------------------------------------------------------------------- */
export const MathAndQuadraticLab: React.FC = () => {
  const presets = [
    { label: 'x² - 5x + 6 = 0', a: 1, b: -5, c: 6 },
    { label: 'x² - 7x + 12 = 0', a: 1, b: -7, c: 12 },
    { label: '2x² + 4x + 2 = 0', a: 2, b: 4, c: 2 },
    { label: 'x² + 2x + 5 = 0', a: 1, b: 2, c: 5 },
  ];
  const [idx, setIdx] = useState(0);
  const { a, b, c } = presets[idx];
  const d = b * b - 4 * a * c;

  return (
    <div className="rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-[#0A172B] to-[#0E203D] text-slate-100 p-4 sm:p-5 space-y-4 shadow-md">
      <div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-300">
          Interactive Solver • Quadratic Discriminant &amp; &lt;math.h&gt;
        </span>
        <h4 className="text-sm sm:text-base font-extrabold text-white mt-0.5">
          Pick an Equation to Trace d = b*b - 4*a*c and Roots
        </h4>
      </div>

      <div className="flex flex-wrap gap-2 text-xs">
        {presets.map((p, i) => (
          <button
            key={p.label}
            type="button"
            onClick={() => setIdx(i)}
            className={`px-3 py-1.5 rounded-lg font-mono font-bold border ${idx === i ? 'bg-cyan-500 text-slate-950 border-cyan-400' : 'bg-slate-900 text-slate-300 border-slate-700'}`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="p-3.5 rounded-xl bg-slate-950/90 border border-slate-700 font-mono text-xs sm:text-sm space-y-1.5">
        <div className="text-slate-300">
          a = {a}, b = {b}, c = {c} → d = ({b})*({b}) - 4*{a}*{c} ={' '}
          <span className="text-amber-300 font-bold">{d}</span>
        </div>
        {d > 0 ? (
          <div className="text-emerald-300 font-bold">
            d &gt; 0 → Two Real Roots: {((-b + Math.sqrt(d)) / (2 * a)).toFixed(2)} and {((-b - Math.sqrt(d)) / (2 * a)).toFixed(2)}
          </div>
        ) : d === 0 ? (
          <div className="text-cyan-300 font-bold">
            d == 0 → One Equal Real Root: {(-b / (2 * a)).toFixed(2)}
          </div>
        ) : (
          <div className="text-rose-300 font-bold">
            d &lt; 0 → Complex Roots (sqrt({d}) is imaginary!)
          </div>
        )}
      </div>
    </div>
  );
};
