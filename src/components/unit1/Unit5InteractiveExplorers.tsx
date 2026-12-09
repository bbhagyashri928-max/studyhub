import React, { useState } from 'react';

/* -------------------------------------------------------------------------- */
/* TOPIC 1: Structure Blueprint & Real-World Record Compartment Explorer      */
/* -------------------------------------------------------------------------- */
export const StructBlueprintExplorer: React.FC = () => {
  const [preset, setPreset] = useState<'book' | 'personal' | 'customer'>('book');

  const records: Record<
    'book' | 'personal' | 'customer',
    {
      tag: string;
      note: string;
      fields: Array<{ name: string; type: string; sample: string; bytes: string }>;
    }
  > = {
    book: {
      tag: 'struct book_bank (Page 2)',
      note: 'A single array cannot mix text (title, author), int (pages), and float (price) — a structure packs all four together!',
      fields: [
        { name: 'title', type: 'char[20]', sample: '"BASIC"', bytes: '20 B' },
        { name: 'author', type: 'char[15]', sample: '"Balagurusamy"', bytes: '15 B' },
        { name: 'pages', type: 'int', sample: '250', bytes: '4 B' },
        { name: 'price', type: 'float', sample: '120.50', bytes: '4 B' },
      ],
    },
    personal: {
      tag: 'struct personal (Page 8)',
      note: 'Combines employee strings, integers, and salary cleanly into one variable `person`.',
      fields: [
        { name: 'name', type: 'char[20]', sample: '"M.L.Goel"', bytes: '20 B' },
        { name: 'day', type: 'int', sample: '10', bytes: '4 B' },
        { name: 'month', type: 'char[10]', sample: '"January"', bytes: '10 B' },
        { name: 'year', type: 'int', sample: '1945', bytes: '4 B' },
        { name: 'salary', type: 'float', sample: '4500.00', bytes: '4 B' },
      ],
    },
    customer: {
      tag: 'struct Customer (Page 1)',
      note: 'Example from Section 5.1: phone numbers use char[] so leading zeros and 10+ digits never overflow int.',
      fields: [
        { name: 'name', type: 'char[25]', sample: '"Riya Shah"', bytes: '25 B' },
        { name: 'telephone', type: 'char[15]', sample: '"9876543210"', bytes: '15 B' },
        { name: 'city', type: 'char[20]', sample: '"Pune"', bytes: '20 B' },
        { name: 'category', type: 'char', sample: "'A'", bytes: '1 B' },
      ],
    },
  };

  const cur = records[preset];

  return (
    <div className="rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-[#0A172B] to-[#0E203D] text-slate-100 p-4 sm:p-5 space-y-4 shadow-md">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-300">
            Interactive Structure Blueprint • Mixed Data Compartments
          </span>
          <h4 className="text-sm sm:text-base font-extrabold text-white mt-0.5">{cur.tag}</h4>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(['book', 'personal', 'customer'] as const).map((k) => (
            <button
              key={k}
              onClick={() => setPreset(k)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
                preset === k
                  ? 'bg-emerald-500 text-slate-950'
                  : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {k === 'book' ? 'Book Bank' : k === 'personal' ? 'Personal (p.8)' : 'Customer (p.1)'}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {cur.fields.map((f) => (
          <div
            key={f.name}
            className="rounded-xl bg-slate-900/80 border border-slate-700 p-3 flex items-center justify-between gap-2"
          >
            <div>
              <div className="font-mono text-xs text-amber-300">{f.type}</div>
              <div className="font-mono text-sm font-extrabold text-white">.{f.name}</div>
              <div className="text-[11px] text-cyan-300 font-mono">e.g. {f.sample}</div>
            </div>
            <span className="text-[10px] font-mono px-2 py-1 rounded-md bg-slate-950 border border-slate-800 text-slate-300">
              {f.bytes}
            </span>
          </div>
        ))}
      </div>

      <p className="text-xs text-slate-300 bg-slate-950/75 border border-slate-800 rounded-xl px-3 py-2">
        {cur.note}
      </p>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* TOPIC 2: Template vs Variables Memory & Reusability Explorer               */
/* -------------------------------------------------------------------------- */
export const StructDeclarationLab: React.FC = () => {
  const [style, setStyle] = useState<'template' | 'separate' | 'combined' | 'anonymous'>('separate');

  const views = {
    template: {
      code: 'struct book_bank {\n    char title[20];\n    int pages;\n};',
      ramVars: '0 Variables in RAM (Template Blueprint Only!)',
      reusable: 'YES — tag `book_bank` can declare book1, book2, book3 anytime.',
      verdict: 'Members alone take ZERO bytes until variables exist (Page 4).',
    },
    separate: {
      code: 'struct book_bank book1, book2;',
      ramVars: '2 Independent Instances in RAM: [book1] and [book2]',
      reusable: 'YES — functions & later blocks can declare `struct book_bank book3;`.',
      verdict: 'Cleanest classic C style for separate declarations (Page 4).',
    },
    combined: {
      code: 'struct book_bank {\n    char title[20];\n    int pages;\n} book1, book2;',
      ramVars: '2 Instances Created Immediately: [book1], [book2]',
      reusable: 'YES — tag `book_bank` stays available elsewhere!',
      verdict: 'Shortcut combining blueprint + first variables cleanly (Page 5).',
    },
    anonymous: {
      code: 'struct {\n    char title[20];\n    int pages;\n} book1, book2;',
      ramVars: '2 Instances Created: [book1], [book2]',
      reusable: 'NO — Cannot declare `book3` or pass as named parameter elsewhere!',
      verdict: 'Valid yet NOT recommended in Section 5.2 (Page 5) due to missing tag.',
    },
  };

  const v = views[style];

  return (
    <div className="rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-[#0A172B] to-[#0E203D] text-slate-100 p-4 sm:p-5 space-y-4 shadow-md">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-300">
            Interactive Declaration Explorer • Blueprint vs RAM Instances
          </span>
          <h4 className="text-sm sm:text-base font-extrabold text-white mt-0.5">
            Compare Structure Declaration Forms (Pages 4–5)
          </h4>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { id: 'template', label: 'Template Only' },
              { id: 'separate', label: 'Tagged Separate' },
              { id: 'combined', label: 'Tagged Combined' },
              { id: 'anonymous', label: 'Tagless' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              onClick={() => setStyle(item.id)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
                style === item.id
                  ? 'bg-emerald-500 text-slate-950'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <pre className="rounded-xl bg-slate-950/85 border border-slate-800 p-3 font-mono text-xs text-cyan-300 overflow-x-auto">
        {v.code}
      </pre>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
        <div className="rounded-xl bg-slate-900/75 border border-slate-800 p-2.5">
          <span className="text-slate-400 block">RAM Allocation</span>
          <strong className="text-emerald-300">{v.ramVars}</strong>
        </div>
        <div className="rounded-xl bg-slate-900/75 border border-slate-800 p-2.5">
          <span className="text-slate-400 block">Reusable Elsewhere?</span>
          <strong className={style === 'anonymous' ? 'text-rose-300' : 'text-amber-300'}>{v.reusable}</strong>
        </div>
      </div>

      <div className="text-xs text-slate-300 bg-slate-950/75 border border-slate-800 rounded-xl px-3 py-2">
        {v.verdict}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* TOPIC 3: typedef Complex Number add(c1, c2) & Return-by-Value Lab          */
/* -------------------------------------------------------------------------- */
export const TypedefComplexPlayground: React.FC = () => {
  const [r1, setR1] = useState(2.5);
  const [i1, setI1] = useState(3.0);
  const [r2, setR2] = useState(1.5);
  const [i2, setI2] = useState(4.5);

  const sumR = (r1 + r2).toFixed(1);
  const sumI = (i1 + i2).toFixed(1);
  const mulR = (r1 * r2 - i1 * i2).toFixed(2);
  const mulI = (r1 * i2 + i1 * r2).toFixed(2);

  return (
    <div className="rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-[#0A172B] to-[#0E203D] text-slate-100 p-4 sm:p-5 space-y-4 shadow-md">
      <div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-300">
          Interactive Complex Struct Return Lab • Pages 6–7
        </span>
        <h4 className="text-sm sm:text-base font-extrabold text-white mt-0.5">
          Test `Complex add(c1, c2)` & `mul(c1, c2)` Passing Whole Structs by Value
        </h4>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
        <label className="space-y-1">
          <span className="text-slate-400 block">c1.real</span>
          <input
            type="number"
            step="0.5"
            value={r1}
            onChange={(e) => setR1(Number(e.target.value) || 0)}
            className="w-full rounded-lg bg-slate-950 border border-slate-700 px-2.5 py-1.5 font-mono text-white"
          />
        </label>
        <label className="space-y-1">
          <span className="text-slate-400 block">c1.img</span>
          <input
            type="number"
            step="0.5"
            value={i1}
            onChange={(e) => setI1(Number(e.target.value) || 0)}
            className="w-full rounded-lg bg-slate-950 border border-slate-700 px-2.5 py-1.5 font-mono text-white"
          />
        </label>
        <label className="space-y-1">
          <span className="text-slate-400 block">c2.real</span>
          <input
            type="number"
            step="0.5"
            value={r2}
            onChange={(e) => setR2(Number(e.target.value) || 0)}
            className="w-full rounded-lg bg-slate-950 border border-slate-700 px-2.5 py-1.5 font-mono text-white"
          />
        </label>
        <label className="space-y-1">
          <span className="text-slate-400 block">c2.img</span>
          <input
            type="number"
            step="0.5"
            value={i2}
            onChange={(e) => setI2(Number(e.target.value) || 0)}
            className="w-full rounded-lg bg-slate-950 border border-slate-700 px-2.5 py-1.5 font-mono text-white"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs font-mono">
        <div className="rounded-xl bg-slate-900/75 border border-emerald-500/30 p-3">
          <span className="text-slate-400 block">add(c1, c2) returns c3:</span>
          <span className="text-emerald-300 font-bold text-sm">
            {sumR} + ({sumI})i
          </span>
        </div>
        <div className="rounded-xl bg-slate-900/75 border border-cyan-500/30 p-3">
          <span className="text-slate-400 block">mul(c1, c2) returns c3:</span>
          <span className="text-cyan-300 font-bold text-sm">
            {mulR} + ({mulI})i
          </span>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* TOPIC 4: Dot Operator, strcpy() vs =, scanf() `&` Rule & Whole-Struct Inspector */
/* -------------------------------------------------------------------------- */
export const DotOperatorAndScanfLab: React.FC = () => {
  const [selected, setSelected] = useState<'title' | 'pages' | 'price' | 'whole'>('title');

  const details = {
    title: {
      label: 'person.name / book1.title (char[])',
      assign: 'strcpy(book1.title, "BASIC");  // CANNOT write book1.title = "BASIC"!',
      scanf: 'scanf("%s", book1.title);     // NO & because char[] decays to address!',
      note: 'After declaration, character-array struct members always require strcpy(), while scanf skips `&`.',
    },
    pages: {
      label: 'book1.pages / person.day (int)',
      assign: 'book1.pages = 250;            // Normal scalar = works directly',
      scanf: 'scanf("%d", &book1.pages);    // NEEDS & because int is scalar value!',
      note: 'The dot `.` operator binds tighter than `&`, so `&book1.pages` automatically means `&(book1.pages)`.',
    },
    price: {
      label: 'book1.price / person.salary (float)',
      assign: 'book1.price = 120.50f;        // Remember `=` (Page 7 PDF missed `=`)',
      scanf: 'scanf("%f", &book1.price);    // NEEDS &!',
      note: 'Print nicely with `%.2f` to display 2 decimals (e.g., 4500.00 on Page 8).',
    },
    whole: {
      label: 'Whole Struct: p2 = p1 vs p1 == p2',
      assign: 'p2 = p1;                      // LEGAL! Copies every member including strings!',
      scanf: 'if (p1 == p2)                 // COMPILE ERROR! Compare member by member!',
      note: 'Structs support whole-variable `=` copy and function return, NEVER direct `==` due to hidden padding bytes.',
    },
  };

  const d = details[selected];

  return (
    <div className="rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-[#0A172B] to-[#0E203D] text-slate-100 p-4 sm:p-5 space-y-4 shadow-md">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-300">
            Interactive Member Access Lab • Dot Operator & scanf Rules
          </span>
          <h4 className="text-sm sm:text-base font-extrabold text-white mt-0.5">{d.label}</h4>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(['title', 'pages', 'price', 'whole'] as const).map((k) => (
            <button
              key={k}
              onClick={() => setSelected(k)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
                selected === k
                  ? 'bg-emerald-500 text-slate-950'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {k === 'title' ? '.title (char[])' : k === 'pages' ? '.pages (int)' : k === 'price' ? '.price (float)' : 'Whole Struct'}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2 font-mono text-xs">
        <div className="rounded-xl bg-slate-950 border border-emerald-500/30 px-3 py-2 text-emerald-300 overflow-x-auto">
          {d.assign}
        </div>
        <div className="rounded-xl bg-slate-950 border border-amber-500/30 px-3 py-2 text-amber-200 overflow-x-auto">
          {d.scanf}
        </div>
      </div>

      <p className="text-xs text-slate-300 leading-relaxed">{d.note}</p>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* TOPIC 5: Partial Init Defaults & Array-of-Structures Row Stepper           */
/* -------------------------------------------------------------------------- */
export const StructInitAndArrayExplorer: React.FC = () => {
  const [mode, setMode] = useState<'full' | 'partial' | 'designated' | 'array'>('partial');

  const examples = {
    full: {
      code: 'struct st_record s = {60, 180.75f};',
      boxes: [
        { k: 's.weight (int)', v: '60' },
        { k: 's.height (float)', v: '180.75' },
      ],
      note: '1-to-1 positional correspondence matches values directly in declaration order (Page 9).',
    },
    partial: {
      code: 'struct Account { int id; char name[15]; float bal; } a = {101};',
      boxes: [
        { k: 'a.id (int)', v: '101' },
        { k: 'a.name[15] (string)', v: '"\\0" (empty)' },
        { k: 'a.bal (float)', v: '0.00' },
      ],
      note: 'Page 11 Rule 4: Omitted trailing numbers become `0` and omitted trailing char/strings become `\'\\0\'`!',
    },
    designated: {
      code: 'struct Account a = {.bal = 250.50f};',
      boxes: [
        { k: 'a.id (int)', v: '0' },
        { k: 'a.name[15]', v: '"\\0"' },
        { k: 'a.bal (float)', v: '250.50' },
      ],
      note: 'Modern C99 designated initializer jumps directly to `.bal` and sets earlier fields cleanly to 0 / \\0.',
    },
    array: {
      code: 'Student cls[3] = {{"Om", 76}, {"Diya", 94}, {"Sara", 91}};',
      boxes: [
        { k: 'cls[0]', v: 'Om (76)' },
        { k: 'cls[1] MAX', v: 'Diya (94)' },
        { k: 'cls[2]', v: 'Sara (91)' },
      ],
      note: 'Array-of-structures + whole-struct swap keeps each student\'s name and marks synced together!',
    },
  };

  const cur = examples[mode];

  return (
    <div className="rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-[#0A172B] to-[#0E203D] text-slate-100 p-4 sm:p-5 space-y-4 shadow-md">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-300">
            Interactive Initialization & Struct Array Explorer • Page 11
          </span>
          <h4 className="text-sm sm:text-base font-extrabold text-white mt-0.5">
            Inspect Exact Default Values & Multi-Record Struct Arrays
          </h4>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(['full', 'partial', 'designated', 'array'] as const).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
                mode === m
                  ? 'bg-emerald-500 text-slate-950'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {m === 'full' ? 'Full {60, 180.75}' : m === 'partial' ? 'Partial {101}' : m === 'designated' ? 'C99 .field=' : 'Struct Array'}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-xl bg-slate-950 border border-slate-800 px-3 py-2 font-mono text-xs text-cyan-300 overflow-x-auto">
        {cur.code}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        {cur.boxes.map((b) => (
          <div key={b.k} className="rounded-xl bg-slate-900/75 border border-slate-700 p-3 text-center">
            <div className="text-[11px] font-mono text-amber-300">{b.k}</div>
            <div className="text-base font-extrabold text-white mt-0.5 font-mono">{b.v}</div>
          </div>
        ))}
      </div>

      <p className="text-xs text-slate-300 leading-relaxed">{cur.note}</p>
    </div>
  );
};
