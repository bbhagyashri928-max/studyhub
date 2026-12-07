import { Stage } from '@/types';

const NOW = '2026-12-07T00:00:00Z';

export const topic4Stages: Stage[] = [
  // =========================================================================
  // TOPIC 4 • STAGE 1: Constant vs Variable
  // =========================================================================
  {
    id: 'c-u1-t4-s1',
    topicId: 'c-u1-t4',
    unitId: 'c-unit-1',
    courseId: 'c',
    stageNumber: 1,
    title: 'Constant vs Variable',
    subtitle: 'Fixed Values vs Named Mutable Storage (FCP Unit 1 pp.14, 19, 21)',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'The Equation Mystery: 5x + 2y = 45',
        scenario:
          'Look at the algebra equation `5x + 2y = 45` (and `7x + 4y = 30`). Numbers 5, 2, and 45 stay frozen forever, while `x` and `y` change depending on what values you plug in!',
        hookQuestion: 'How do C programs separate values that NEVER change from values that update during execution?',
        missionGoal: 'Master the exact definitions and 4-point comparison table between Constants and Variables.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-1 • Sections 2.5, 2.6 & Comparison Table (Pages 14, 19, 21)',
        definition:
          'Constants are fixed values that do not change during the execution of a program. A Variable is a data name which can be used to store a data value that may take different values at different times during execution.',
        keyPoints: [
          'Constants represent fixed known numbers, characters, or strings (5, 2, 45, 3.14).',
          'Variables are written using symbolic identifier names (x, y, Total, average) representing mutable storage.',
          'Syntax to declare/assign: Data_type variable_name = value;'
        ]
      },
      comparisonTables: [
        {
          title: 'Difference Between Constants and Variables (FCP Unit 1 Page 21)',
          headers: ['Parameter', 'Constants', 'Variables'],
          rows: [
            ['Mutability', 'Does not change its value during execution', 'Changes its value depending on execution/equation'],
            ['Notation', 'Usually written directly as numbers/chars/strings', 'Written as identifier letters or symbols'],
            ['Role in Expression', 'Represents known fixed values', 'Represents unknown or changing values'],
            ['Face Value', 'Has a fixed face value', 'Does not have a fixed face value']
          ]
        }
      ],
      explanation: `In any expression like \`total = price * qty + 50\`:
- \`50\` is a **Constant** — its value is always fifty everywhere the statement runs.
- \`price\`, \`qty\`, and \`total\` are **Variables** — each names a box in memory whose value changes as different customers check out!`,
      realLifeExample: 'On a metro ticket machine: base platform fee (₹10) is a Constant; passenger distance and final fare change for every traveler, so they are Variables.',
      visualDemo: {
        visualType: 'memory-boxes',
        title: 'Constant vs Variable in `5*x + 2*y`',
        caption: 'Watch Constants stay frozen while Variable boxes update dynamically.',
        steps: [
          { label: 'Run 1: x = 5, y = 10', detail: 'Constants (5, 2) unchanged -> 5*5 + 2*10 = 45.', memoryState: { '5 (const)': '5', 'x (var)': '5', 'y (var)': '10' } },
          { label: 'Run 2: x = 3, y = 15', detail: 'Variable x updated to 3, y to 15 -> 5*3 + 2*15 = 45.', memoryState: { '5 (const)': '5', 'x (var)': '3', 'y (var)': '15' } }
        ]
      },
      gameConfig: {
        mode: 'classify',
        title: 'Constant vs Variable Classifier',
        instructions: 'Identify each element in `int total = 7 * x + 4 * y + 30;` as a Constant or Variable!',
        buckets: [
          { id: 'const', label: '🔒 Constant (Fixed Value)' },
          { id: 'var', label: '📦 Variable (Named Storage)' }
        ],
        classifyItems: [
          { id: 'cv1', prompt: '7', correctBucketId: 'const', explanation: 'Literal number 7 never changes.' },
          { id: 'cv2', prompt: 'x', correctBucketId: 'var', explanation: 'Named data container whose value varies.' },
          { id: 'cv3', prompt: '30', correctBucketId: 'const', explanation: 'Fixed known integer constant.' },
          { id: 'cv4', prompt: 'total', correctBucketId: 'var', explanation: 'Variable storing computed result.' },
          { id: 'cv5', prompt: '3.14159', correctBucketId: 'const', explanation: 'Fixed real/floating constant.' },
          { id: 'cv6', prompt: 'class_strength', correctBucketId: 'var', explanation: 'Meaningful programmer variable name (p.19).' }
        ]
      },
      practiceQuestions: [
        {
          id: 't4-s1-q1',
          difficulty: 'Easy',
          question: 'Which statement accurately defines a Variable in C?',
          options: [
            'A fixed number that never alters during execution',
            'A data name used to store values that may change during execution',
            'A preprocessor header',
            'A comment line'
          ],
          correctIndex: 1,
          hint: 'Check Section 2.6 page 19.',
          explanation: 'A variable is a named data storage location whose value can change during execution.'
        },
        {
          id: 't4-s1-q2',
          difficulty: 'Medium',
          question: 'In `7*x + 4*y = 30`, which items represent Variables?',
          options: ['7, 4, 30', 'x and y', 'Only 30', 'None'],
          correctIndex: 1,
          hint: 'Which quantities can vary?',
          explanation: '7, 4, and 30 are constants; x and y are variables.'
        },
        {
          id: 't4-s1-q3',
          difficulty: 'Difficult',
          question: 'Why does Page 21 state "Variables do not have a fixed face value"?',
          options: [
            'Because a variable name refers to mutable memory contents rather than a literal numeric value itself',
            'Because C rejects numbers',
            'Because variables have no data type',
            'Because variables cannot hold integers'
          ],
          correctIndex: 0,
          hint: 'Literal `45` always means 45; `x` could be 5 now and 12 later.',
          explanation: '45 has fixed face value 45, while `x` holds whatever value is currently assigned to its memory address.'
        }
      ],
      pointsToRemember: [
        'Constants: fixed face value, never alter at runtime.',
        'Variables: named identifiers, mutable values at runtime.'
      ],
      examNotes: {
        marks1Questions: [
          { q: 'Define Constant and Variable.', a: 'Constant: A fixed value that never changes during program execution. Variable: A named storage location whose value may vary during execution.', type: 'definition' }
        ],
        marks2Questions: [
          { q: 'Give two differences between constants and variables.', a: '1. Constants never change during execution; variables can change. 2. Constants have fixed face values (e.g. 5); variables use identifier names (e.g. x).' }
        ],
        marks4Questions: [
          { q: 'Present the 4-point comparison table between Constants and Variables from FCP Unit 1.', a: 'Covers Mutability, Notation (numbers vs letters), Role (known vs unknown), and Face Value (fixed vs mutable).' }
        ],
        marks6Questions: []
      },
      mockExam: {
        title: 'Stage 1 Boss Challenge: Constant vs Variable',
        totalMarks: 30,
        durationMinutes: 5,
        questions: [
          { id: 'b-t4s1-1', question: 'Fixed values that do not change during execution are:', options: ['Constants', 'Variables', 'Keywords', 'Flowcharts'], correctAnswer: 'Constants', explanation: 'Constants stay fixed.', conceptCategory: 'Definitions', marks: 10 },
          { id: 'b-t4s1-2', question: 'Which is a meaningful variable name recommended in FCP p.19?', options: ['class_strength', '12class', 'class$', 'return'], correctAnswer: 'class_strength', explanation: 'Uses meaningful lowercase words with underscore.', conceptCategory: 'Naming', marks: 10 },
          { id: 'b-t4s1-3', question: 'In `balance = 75.84;`, identify the variable and the constant:', options: ['Variable: balance | Constant: 75.84', 'Variable: 75.84 | Constant: balance', 'Both are constants', 'Both are keywords'], correctAnswer: 'Variable: balance | Constant: 75.84', explanation: 'balance stores the real constant 75.84.', conceptCategory: 'Identification', marks: 10 }
        ]
      }
    }
  },

  // =========================================================================
  // TOPIC 4 • STAGE 2: Constant Classification Lab
  // =========================================================================
  {
    id: 'c-u1-t4-s2',
    topicId: 'c-u1-t4',
    unitId: 'c-unit-1',
    courseId: 'c',
    stageNumber: 2,
    title: 'Constant Classification Lab',
    subtitle: 'Decimal, Octal, Hex, Real, Char (ASCII), String (\\0) & 12 Escape Sequences',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'The Secret Prefix 0 vs 0x & The Null Terminator',
        scenario:
          'Why does `012` in C equal **10** (not twelve!), why does `\'A\'` take **1 byte** while `"A"` takes **2 bytes**, and what do `\\n` and `\\t` really represent?',
        hookQuestion: 'What happens if you accidentally write `019` or write `\'hello\'` with single quotes?',
        missionGoal: 'Master all 4 branches of Fig. 2.3 C Constants + all 12 Backslash Character Constants (Escape Sequences).'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-1 • Section 2.5, Fig. 2.3 & Table 2.2 (Pages 15–19)',
        definition:
          'C constants split into Numeric Constants (Integer: Decimal, Octal, Hexadecimal; and Real/Floating-Point: decimal & exponential) and Character Constants (Single Character enclosed in \'\' and String Character enclosed in "" terminated by \'\\0\'), plus Backslash Escape Sequences.',
        keyPoints: [
          'Decimal Integer: digits 0–9 (no leading 0 unless value is 0; no commas like 23,879 or spaces like 12 727 or $1772).',
          'Octal Integer: digits 0–7 preceded by a leading `0` (e.g., 012, 07134, 07777).',
          'Hexadecimal Integer: `0x` or `0X` followed by 0–9 and A–F/a–f (e.g., 0X1F = 31).',
          'Real / Floating Constant: decimal digits with decimal point (215., .39, -.92, 45.382) or exponential notation (2.1565e2 = 215.65).',
          'Single Character Constant: 1 character in single quotes (\'5\', \'X\', \';\', \' \') stored by integer ASCII code (\'a\' = 97).',
          'String Constant: sequence in double quotes ("hello", "") terminated automatically by null character \'\\0\'.',
          '12 Escape Sequences (Table 2.2): \\a, \\b, \\f, \\n, \\r, \\t, \\v, \\\', \\", \\?, \\\\, \\0.'
        ],
        accuracyNote:
          'CRITICAL PDF TYPOS FLAGGED (Pages 16–18):\n1. Page 16 heading "Rules for constructing Real Constants" mistakenly pasted Integer rules ("must not contain a decimal point, range -32768 to +32767"). Real constants MUST contain a decimal point or exponent!\n2. Page 17 writes "e2 means multiply by 10" — actually `e2` means multiply by 10^2 (100), so 2.1565e2 = 215.65!\n3. Page 18 writes `printf("%c", \'97\')` — in C `\'97\'` is a multi-character literal warning, NOT ASCII 97! Without quotes, `printf("%c", 97);` prints `a`.\n4. Page 18 writes `\\o` (letter o) instead of `\\0` (zero) for the null character!'
      },
      comparisonTables: [
        {
          title: 'Table 2.2 Backslash Character Constants (Escape Sequences)',
          headers: ['Constant', 'Meaning', 'Constant', 'Meaning'],
          rows: [
            ['\\a', 'Audible alert (bell)', '\\v', 'Vertical tab'],
            ['\\b', 'Back space', "\\'", 'Single quote'],
            ['\\f', 'Form feed', '\\"', 'Double quote'],
            ['\\n', 'New line', '\\?', 'Question mark'],
            ['\\r', 'Carriage return', '\\\\', 'Backslash'],
            ['\\t', 'Horizontal tab', '\\0', 'Null character']
          ]
        }
      ],
      explanation: `Understand the **Constant Family Tree (Fig. 2.3)** cleanly:
- **Numeric Constants**:
  - *Integer*: Decimal (\`3412\`, \`-7123\`), Octal (\`012\`, starts with \`0\`, digits \`0..7\`), Hex (\`0X1F\`, starts with \`0x\`/\`0X\`).
  - *Real*: \`45.382\`, \`.39\`, \`215.\`, or \`2.1565e2\` (= 2.1565 × 10² = 215.65).
- **Character & String Constants**:
  - \`'a'\` is a **Single Character** (ASCII integer \`97\`).
  - \`"a"\` is a **String** (contains \`'a'\` + automatic \`'\\0'\` null terminator -> 2 bytes!).
  - Notice \`""\` is the empty/null string.`,
      codeSnippet: `#include <stdio.h>

int main() {
    int dec = 31;
    int oct = 037;      /* 3*8 + 7 = 31 */
    int hex = 0X1F;     /* 1*16 + 15 = 31 */
    printf("dec=%d oct=%d hex=%d\\n", dec, oct, hex);
    printf("ASCII of 'a' = %d | char of 97 = %c\\n", 'a', 97);
    return 0;
}`,
      expectedOutput: 'dec=31 oct=31 hex=31\nASCII of \'a\' = 97 | char of 97 = a',
      visualDemo: {
        visualType: 'constant-tree',
        title: 'Inside C Constants Hierarchy (Fig. 2.3)',
        caption: 'Inspect how Integer, Real, Char, String, and Escape Constants differ in syntax & memory.',
        steps: [
          { label: 'Integer: Dec / Oct / Hex', detail: '276 (Decimal) | 012 (Octal = 10) | 0X1F (Hex = 31). No commas, spaces, or $!' },
          { label: 'Real (Floating-Point)', detail: '45.382, .39, 215., or scientific 2.1565e2 (= 215.65).' },
          { label: "Single Character ('a')", detail: "Single quotes, max 1 char, stored as ASCII code (e.g. 'a' = 97)." },
          { label: 'String Constant ("hello")', detail: 'Double quotes; compiler appends \'\\0\' null terminator at end.' },
          { label: 'Escape Sequences (12)', detail: '\\n newline, \\t tab, \\\\ backslash, \\" quote, \\0 null character.' }
        ]
      },
      gameConfig: {
        mode: 'classify',
        title: 'Constant Classification Arena',
        instructions: 'Sort each constant into its exact FCP Unit 1 constant category!',
        buckets: [
          { id: 'int_dec', label: 'Decimal / Illegal' },
          { id: 'oct_hex', label: 'Octal / Hex' },
          { id: 'real', label: 'Real / Scientific' },
          { id: 'char_str', label: 'Char / String / Escape' }
        ],
        classifyItems: [
          { id: 'cn1', prompt: '07134', correctBucketId: 'oct_hex', explanation: 'Starts with 0 and uses digits 0–7 -> Octal constant.' },
          { id: 'cn2', prompt: '0X1F', correctBucketId: 'oct_hex', explanation: 'Starts with 0X -> Hexadecimal integer constant (31).' },
          { id: 'cn3', prompt: '2.1565e2', correctBucketId: 'real', explanation: 'Exponential/scientific notation Real constant (= 215.65).' },
          { id: 'cn4', prompt: "'.39' vs .39 -> .39", correctBucketId: 'real', explanation: 'Valid real constant omitting leading zero.' },
          { id: 'cn5', prompt: "'X'  and  \"hello\"", correctBucketId: 'char_str', explanation: 'Single char constant vs null-terminated string constant.' },
          { id: 'cn6', prompt: '\\a (Audible bell)', correctBucketId: 'char_str', explanation: 'Backslash character escape constant from Table 2.2.' },
          { id: 'cn7', prompt: '23,879  or  $1772', correctBucketId: 'int_dec', explanation: 'Illegal integer constants! Commas & $ are forbidden.' }
        ]
      },
      practiceQuestions: [
        {
          id: 't4-s2-q1',
          difficulty: 'Easy',
          question: 'Which escape sequence represents Horizontal Tab in C?',
          options: ['\\n', '\\t', '\\b', '\\a'],
          correctIndex: 1,
          hint: 'Check Table 2.2 on page 19.',
          explanation: '\\t = Horizontal tab, \\n = New line, \\b = Backspace, \\a = Audible bell.'
        },
        {
          id: 't4-s2-q2',
          difficulty: 'Medium',
          question: 'Which of the following is a VALID Hexadecimal integer constant?',
          options: ['0X1F', '078', '23,879', '12 727'],
          correctIndex: 0,
          hint: 'Hex begins with 0x or 0X; 078 has invalid octal digit 8!',
          explanation: '0X1F starts with 0X followed by valid hex digits 1 and F.'
        },
        {
          id: 't4-s2-q3',
          difficulty: 'Difficult',
          question: 'Why does Page 18 state that `"A"` is NOT equivalent to `\'A\'`?',
          options: [
            '"A" is a string constant stored as {\'A\', \'\\0\'} (2 bytes), whereas \'A\' is a single char integer ASCII 65',
            '"A" is lowercase and \'A\' is uppercase',
            '\'A\' cannot be printed by printf',
            'They are identical in C'
          ],
          correctIndex: 0,
          hint: 'Remember strings automatically end with a null character!',
          explanation: 'A string constant uses double quotes and appends \\0; a character constant uses single quotes and represents 1 character integer value.'
        }
      ],
      pointsToRemember: [
        'Octal starts with `0` (digits 0–7 only); Hex starts with `0x` or `0X` (0–9, A–F).',
        'No spaces, commas, or $ inside integer constants.',
        'Strings end with `\\0` (zero, NOT letter o); `printf("%c", 97)` prints `a` (not `\'97\'`).'
      ],
      examNotes: {
        marks1Questions: [
          { q: 'What is the purpose of `\\0` in C strings?', a: 'Null character (`\\0`) marks the termination of a string constant.', type: 'definition' },
          { q: 'What is an Escape Sequence?', a: 'A special backslash character constant (two symbols representing one character), such as \\n, \\t, \\0.', type: 'definition' }
        ],
        marks2Questions: [
          { q: 'Give examples of illegal integer constants and explain why.', a: '12 727 (space not allowed), 23,879 (comma not allowed), $1772 (dollar sign illegal), 078 (8 not valid in octal).' }
        ],
        marks4Questions: [
          { q: 'Explain Decimal, Octal, and Hexadecimal integer constants with valid examples.', a: 'Decimal: digits 0-9 (0, 3412, -7123). Octal: leading 0 with digits 0-7 (012, 07134). Hexadecimal: leading 0x/0X with 0-9, A-F (0X1F).' }
        ],
        marks6Questions: []
      },
      mockExam: {
        title: 'Stage 2 Boss Challenge: Constant Classification',
        totalMarks: 40,
        durationMinutes: 6,
        questions: [
          { id: 'b-t4s2-1', question: 'What is the value of `2.1565e2` in decimal notation?', options: ['215.65', '21.565', '2156.5', '0.021565'], correctAnswer: '215.65', explanation: 'e2 means multiply by 10^2 = 100 (correcting PDF typo "multiply by 10").', conceptCategory: 'Scientific Notation', marks: 10 },
          { id: 'b-t4s2-2', question: 'Which escape sequence produces a beep/bell alert sound?', options: ['\\a', '\\b', '\\r', '\\f'], correctAnswer: '\\a', explanation: '\\a is Audible alert (bell).', conceptCategory: 'Escape Sequences', marks: 10 },
          { id: 'b-t4s2-3', question: 'Identify the INVALID octal constant:', options: ['089', '012', '0777', '0'], correctAnswer: '089', explanation: 'Octal digits can only be 0–7; 8 and 9 are invalid.', conceptCategory: 'Octal', marks: 10 },
          { id: 'b-t4s2-4', question: 'Which statement prints letter \'a\' cleanly using ASCII code 97?', options: ['printf("%c", 97);', 'printf("%d", "97");', 'printf("%f", \'97\');', 'printf("%s", \'a\');'], correctAnswer: 'printf("%c", 97);', explanation: 'Integer 97 formatted with %c outputs ASCII character \'a\'.', conceptCategory: 'ASCII', marks: 10 }
        ]
      }
    }
  },

  // =========================================================================
  // TOPIC 4 • STAGE 3: Data Type Explorer
  // =========================================================================
  {
    id: 'c-u1-t4-s3',
    topicId: 'c-u1-t4',
    unitId: 'c-unit-1',
    courseId: 'c',
    stageNumber: 3,
    title: 'Data Type Explorer',
    subtitle: 'Primary, Derived (Arrays, Functions, Structures, Pointers) & User-Defined (typedef, enum)',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Packing RAM Boxes Without Overflow',
        scenario:
          'You would never put an elephant inside a ring box, nor waste a shipping container on a single coin! C Data Types tell the compiler how many **bytes** of RAM to reserve and what range of values fit inside.',
        hookQuestion: 'What are the 3 classes of ANSI C data types, and why do 16-bit textbook sizes differ from modern 64-bit GCC sizes?',
        missionGoal: 'Master Primary types (`int, float, double, char, void` + `signed/unsigned/short/long`), User-Defined types (`typedef`, `enum`), and Derived types (`arrays, functions, structures, pointers`).'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-1 • Section 2.7, Fig. 2.4–2.6 & Tables 2.4–2.5 (Pages 21–28)',
        definition:
          'A data type is a storage format defining memory size (bytes) and the legal range of values a variable or function can hold. ANSI C has 3 classes: (1) Primary/Fundamental, (2) Derived/Secondary, and (3) User-Defined.',
        keyPoints: [
          '1. Primary Data Types: Integer (int, short int, long int in signed & unsigned), Character (char, signed char, unsigned char), Floating-point (float [32-bit, 4B], double [64-bit, 8B], long double [80-bit/10B+]), and void (no value, used for functions returning nothing).',
          '2. User-Defined Types: `typedef type identifier;` (e.g., `typedef int Sno;`) and `enum identifier {v1, v2, ...};` (default values 0, 1, 2..., or explicit e.g. `Monday=1`).',
          '3. Derived Data Types: Arrays, Functions, Structures, and Pointers (note Fig. 2.4 diagram groups structure/union/enum under User-Defined while Section 2.7 point 3 also mentions structures under Derived types!).'
        ],
        accuracyNote:
          'CRITICAL 16-BIT TEXTBOOK VS MODERN COMPILER NOTES (Pages 23–25):\n1. Table 2.4 reflects legacy 16-bit DOS hardware (`int = 16 bits / -32,768 to 32,767`). On modern 32/64-bit GCC (including Judge0!), `int` is 32 bits (4 bytes, -2,147,483,648 to +2,147,483,647) and `short int` is 16 bits (2 bytes, -32,768 to 32,767) — NOT 8 bits as Table 2.4 mistakenly printed!\n2. Typo on pp.23–24: `long int` upper/lower bounds are `-2,147,483,648 to 2,147,483,647` (PDF printed `2,147,468`).\n3. Typo on p.25 Table 2.5: spelling is "precision" (not "precession"). Page 27 typo: `enumday ... Sunda` -> `enum day ... Sunday`.'
      },
      comparisonTables: [
        {
          title: 'Primary Data Types: Textbook 16-Bit vs Modern 64-Bit GCC',
          headers: ['Type', '16-Bit PDF Size', 'Modern GCC (Judge0) Size', 'Purpose / Notes'],
          rows: [
            ['char / signed char', '8 bits (1 B)', '1 byte (-128 to 127)', 'Stores 1 ASCII character'],
            ['unsigned char', '8 bits (1 B)', '1 byte (0 to 255)', 'Non-negative character byte'],
            ['short int', '8 bits (PDF typo!)', '2 bytes (-32,768 to 32,767)', 'Small integer (at least 16 bits in C std)'],
            ['int / signed int', '16 bits (2 B)', '4 bytes (-2.14B to +2.14B)', 'Standard integer word'],
            ['unsigned int', '16 bits (0..65535)', '4 bytes (0 to 4.29B)', 'Zero & positive integers only'],
            ['long int', '32 bits (4 B)', '4 or 8 bytes', 'Extended integer range'],
            ['float', '32 bits (4 B)', '4 bytes (~6 digits)', 'Single precision decimal'],
            ['double', '64 bits (8 B)', '8 bytes (~15 digits)', 'Double precision decimal'],
            ['long double', '80 bits (10 B)', '16 bytes (x86_64)', 'Extended floating precision'],
            ['void', '0 values', 'No return value', 'Empty return/generic indicator']
          ]
        },
        {
          title: 'The 3 Classes of Data Types + User-Defined & Derived Examples',
          headers: ['Class', 'Sub-Types', 'Example Syntax'],
          rows: [
            ['Primary (Fundamental)', 'int, char, float, double, void', 'int count; double ratio;'],
            ['User-Defined', 'typedef, enum, struct, union', 'typedef int Sno;\nenum day {Mon=1, Tue};'],
            ['Derived (Secondary)', 'Arrays, Functions, Structures, Pointers', 'int arr[5];\nint *ptr;\nvoid greet(void);']
          ]
        }
      ],
      explanation: `### 1. Primary Types
Integers (\`short\`, \`int\`, \`long\` + \`signed\`/\`unsigned\`), Floating-point (\`float\`, \`double\`, \`long double\`), Character (\`char\`), and \`void\`.

### 2. User-Defined Types (\`typedef\` & \`enum\`)
- **\`typedef\`**: Gives a clean alias name to an existing type for readability:
  \`typedef int Sno; typedef float salary; Sno c1, c2;\`
- **\`enum\`**: Defines a named list of integer constants starting at \`0\` by default (or starting at explicit values like \`Monday = 1\`):
  \`enum day { Monday = 1, Tuesday, Wednesday };\` -> \`Monday = 1, Tuesday = 2, Wednesday = 3\`.

### 3. Derived Types
Built from primary types: **Arrays** (\`int a[10]\`), **Functions**, **Structures** (\`struct\`), and **Pointers** (\`int *p\`).`,
      codeSnippet: `#include <stdio.h>

typedef int RollNo;
enum WeekDay { Mon = 1, Tue, Wed };

int main() {
    RollNo s1 = 101;
    enum WeekDay today = Wed;
    int marks[2] = {88, 95}; /* Derived Array type */
    printf("sizeof(int)=%zu bytes | s1=%d | Wed=%d | marks[1]=%d\\n",
           sizeof(int), s1, today, marks[1]);
    return 0;
}`,
      expectedOutput: 'sizeof(int)=4 bytes | s1=101 | Wed=3 | marks[1]=95',
      visualDemo: {
        visualType: 'datatype-memory',
        title: 'Memory Footprint & Type Classes Visualizer',
        caption: 'Compare byte sizes across char, short, int, float, double, enum, typedef, and arrays.',
        steps: [
          { label: 'char (1 byte)', detail: '8 bits: signed (-128..127) | unsigned (0..255).' },
          { label: 'short vs int', detail: 'short int = 2B (at least 16 bits) | int = 2B (16-bit) or 4B (32/64-bit GCC).' },
          { label: 'float (4B) vs double (8B)', detail: 'Single precision (6 decimal digits) vs Double precision (8 bytes).' },
          { label: 'typedef & enum', detail: 'typedef float salary; -> readable alias | enum {Mon=1, Tue} -> Tue is 2.' },
          { label: 'Derived: Arrays / Functions / Structs / Pointers', detail: 'Built on top of primary types: int arr[5], int *p, struct Student.' }
        ]
      },
      gameConfig: {
        mode: 'matching',
        title: 'Data Type Explorer: Match Type -> Behavior',
        instructions: 'Pair each Primary, User-Defined, and Derived C feature with its exact description!',
        pairs: [
          { id: 'dt1', left: 'unsigned char', right: '8 bits, range 0 to 255', explanation: 'Drops negative bit to double positive capacity (0..255).' },
          { id: 'dt2', left: 'double', right: '8 bytes (64 bits), Double precision floating', explanation: 'Table 2.4 & 2.5: 64-bit double precision float.' },
          { id: 'dt3', left: 'void', right: 'No values; used for functions returning nothing', explanation: 'Specifies empty return type or empty parameter list.' },
          { id: 'dt4', left: 'typedef int Sno;', right: 'Creates user-defined alias Sno for int', explanation: 'Increases program readability.' },
          { id: 'dt5', left: 'enum { Mon=1, Tue };', right: 'User-defined integer constants (Tue == 2)', explanation: 'Values auto-increment by 1 from explicit start.' },
          { id: 'dt6', left: 'Arrays, Pointers, Structs, Functions', right: 'Derived (Secondary) data types', explanation: 'Section 2.7 class 3 derived types built from primary types.' }
        ]
      },
      codingLab: {
        title: 'Inspect Live Data Type Sizes & Enum Values with GCC',
        challenge: 'Run `sizeof()` on char, short, int, float, double, plus `typedef` and `enum` on live GCC!',
        starterCode: `#include <stdio.h>

typedef float Salary;
enum Day { Monday = 1, Tuesday, Wednesday };

int main() {
    Salary pay = 45000.50;
    enum Day d = Wednesday;
    printf("char=%zu short=%zu int=%zu float=%zu double=%zu\\n",
           sizeof(char), sizeof(short), sizeof(int), sizeof(float), sizeof(double));
    printf("Pay=%.2f | Wednesday=%d\\n", pay, d);
    return 0;
}`,
        expectedOutput: 'char=1 short=2 int=4 float=4 double=8\nPay=45000.50 | Wednesday=3',
        validationKeywords: ['Wednesday=3', 'Pay=45000.50'],
        hints: ['Notice modern 64-bit GCC reports int=4 bytes and short=2 bytes (16 bits).']
      },
      practiceQuestions: [
        {
          id: 't4-s3-q1',
          difficulty: 'Easy',
          question: 'Which data type keyword indicates "no return value" from a function?',
          options: ['int', 'char', 'void', 'double'],
          correctIndex: 2,
          hint: 'Page 26 Void Types.',
          explanation: 'void specifies that a function does not return any value.'
        },
        {
          id: 't4-s3-q2',
          difficulty: 'Medium',
          question: 'What integer value is assigned to `Friday` in `enum day { Monday, Tuesday, Wednesday, Thursday, Friday };`?',
          options: ['5', '4', '1', '0'],
          correctIndex: 1,
          hint: 'Default enum indexing starts from 0!',
          explanation: 'Monday=0, Tuesday=1, Wednesday=2, Thursday=3, Friday=4.'
        },
        {
          id: 't4-s3-q3',
          difficulty: 'Difficult',
          question: 'Why must students be careful with Table 2.4 saying `short int = 8 bits`?',
          options: [
            'In ANSI C standard and modern GCC, short int is at least 16 bits (2 bytes: -32768 to 32767), not 8 bits!',
            'short int is 128 bits',
            'short int is floating point',
            'C does not have short int'
          ],
          correctIndex: 0,
          hint: 'Table 2.4 duplicated the `char` 8-bit/-128..127 rows into `short int`.',
          explanation: 'In C, char is 8 bits while short int is 16 bits (2 bytes).'
        }
      ],
      pointsToRemember: [
        '3 Data type classes: Primary (int/char/float/double/void), Derived (arrays, functions, structs, pointers), User-defined (typedef, enum).',
        'typedef aliases existing types; enum assigns 0, 1, 2... (or custom starting integer).'
      ],
      examNotes: {
        marks1Questions: [
          { q: 'Write general syntax of typedef and enum.', a: 'typedef type identifier;  |  enum identifier { value1, value2, ... };', type: 'syntax' }
        ],
        marks2Questions: [
          { q: 'Name the 4 derived data types mentioned in Section 2.7.', a: 'Arrays, Functions, Structures, and Pointers.' }
        ],
        marks4Questions: [
          { q: 'Explain typedef and enumerated data types (enum) with C examples.', a: 'typedef creates meaningful aliases (typedef int Sno; Sno c1, c2;). enum creates user-defined integer constant lists starting from 0 (enum month {Jan, Feb};), customizable with =.' }
        ],
        marks6Questions: []
      },
      mockExam: {
        title: 'Stage 3 Boss Challenge: Data Type Explorer',
        totalMarks: 40,
        durationMinutes: 6,
        questions: [
          { id: 'b-t4s3-1', question: 'What is the range of `unsigned char` (8 bits)?', options: ['0 to 255', '-128 to 127', '-32768 to 32767', '0 to 65535'], correctAnswer: '0 to 255', explanation: 'Unsigned 8-bit integer holds 0 to 2^8 - 1 = 255.', conceptCategory: 'Ranges', marks: 10 },
          { id: 'b-t4s3-2', question: 'In `typedef float salary; salary e1;`, what is the actual data type of e1?', options: ['float', 'int', 'char', 'enum'], correctAnswer: 'float', explanation: 'salary is an alias for float.', conceptCategory: 'typedef', marks: 10 },
          { id: 'b-t4s3-3', question: 'Which list shows ONLY Derived data types?', options: ['Arrays, Functions, Structures, Pointers', 'int, float, double, char', 'auto, static, extern, register', 'const, volatile, signed, unsigned'], correctAnswer: 'Arrays, Functions, Structures, Pointers', explanation: 'Section 2.7 item 3 derived types.', conceptCategory: 'Derived Types', marks: 10 },
          { id: 'b-t4s3-4', question: 'How many digits of decimal precision does a standard 32-bit `float` provide?', options: ['~6 digits', '20 digits', '2 digits', '0 digits'], correctAnswer: '~6 digits', explanation: 'Page 25: 32-bit float offers 6 digits of precision.', conceptCategory: 'Floating Point', marks: 10 }
        ]
      }
    }
  },

  // =========================================================================
  // TOPIC 4 • STAGE 4: Variable Creation Workshop
  // =========================================================================
  {
    id: 'c-u1-t4-s4',
    topicId: 'c-u1-t4',
    unitId: 'c-unit-1',
    courseId: 'c',
    stageNumber: 4,
    title: 'Variable Creation Workshop',
    subtitle: 'Declaration Syntax, Multiple Declarations, typedef/enum Vars & Naming Rules',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Declare Before You Use!',
        scenario:
          'Unlike Python or JavaScript, C will NOT let you invent variables out of thin air mid-program. The compiler demands every variable be introduced with its exact Data Type right up front!',
        hookQuestion: 'What two critical facts does a Variable Declaration tell the C compiler?',
        missionGoal: 'Master variable declaration syntax, comma-separated multi-variable declarations, combined enum/typedef declarations, and spot declaration bugs.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-1 • Section 2.8 & Fig. 2.7 (Pages 28–29)',
        definition:
          'Declaration tells the compiler two things: (1) what the variable name is, and (2) what type of data the variable will hold. Variables must be declared before they are used.',
        keyPoints: [
          'Syntax: data-type v1, v2, ..., vn;',
          'Multiple variables of the SAME type are separated by commas (,).',
          'Every declaration statement MUST end with a semicolon (;).',
          'Declarations are placed after the opening brace `{` before computation (Fig. 2.7).'
        ]
      },
      explanation: `Look at valid C declarations from Section 2.8 & Fig. 2.7:
\`\`\`c
int count;
int number, total;
double ratio;
float x, y;
short int amount;
unsigned n;
char c;
\`\`\`
Remember:
1. Comma separates variable names of the same type (\`float x, y;\`).
2. Semicolon ends the declaration (\`;\`).
3. Never use \`int float x;\` or spaces inside names (\`int net pay;\` is invalid -> \`int net_pay;\`).`,
      syntax: `data-type v1, v2, ..., vn;`,
      codeSnippet: `#include <stdio.h>

int main() {
    float x = 1.5, y = 2.5;
    int code = 10, count = 20;
    char grade = 'A';
    unsigned n = 50;
    printf("x=%.1f y=%.1f code=%d count=%d grade=%c n=%u\\n",
           x, y, code, count, grade, n);
    return 0;
}`,
      expectedOutput: 'x=1.5 y=2.5 code=10 count=20 grade=A n=50',
      visualDemo: {
        visualType: 'memory-boxes',
        title: 'Compiler Action During Variable Declaration',
        caption: 'See how each declaration allocates typed memory cells before computation.',
        steps: [
          { label: 'int number, total;', detail: 'Compiler binds names `number` and `total` as 4-byte integers.', memoryState: { number: '?(int)', total: '?(int)' } },
          { label: 'double ratio;', detail: 'Reserves 8 bytes for high-precision floating values.', memoryState: { number: '?(int)', total: '?(int)', ratio: '?(double)' } },
          { label: 'char grade;', detail: 'Reserves 1 byte for ASCII character.', memoryState: { number: '?(int)', total: '?(int)', ratio: '?(double)', grade: '?(char)' } }
        ]
      },
      gameConfig: {
        mode: 'mistake-finder',
        title: 'Declaration Workshop: Catch 3 Invalid Declarations',
        instructions: 'Spot the exact error in each buggy C declaration!',
        challenges: [
          {
            id: 't4s4-m1',
            prompt: 'Inspect Fig. 2.7 declaration:',
            code: 'int main() {\n    float x; y;\n    return 0;\n}',
            options: [
              'Used semicolon instead of comma between `x` and `y` (`float x, y;` needed!)',
              'float cannot declare two variables',
              'x and y are reserved keywords',
              'Missing #include <math.h>'
            ],
            correctIndex: 0,
            explanation: 'Variables of the same type are separated by commas: `float x, y;` (a semicolon ends the statement early, leaving `y` without a type!).'
          },
          {
            id: 't4s4-m2',
            prompt: 'Inspect this variable declaration:',
            code: 'int main() {\n    int count = 5\n    double ratio;\n}',
            options: [
              'Missing semicolon (;) after `int count = 5`',
              'double ratio cannot follow int',
              'count cannot equal 5',
              'Missing return inside int count'
            ],
            correctIndex: 0,
            explanation: 'Every C declaration statement must terminate with a semicolon.'
          }
        ]
      },
      codingLab: {
        title: 'Workshop Practice: Declare Multiple Types & Print',
        challenge: 'Declare `int count = 5, total = 25;`, `double ratio = 2.5;`, and `char c = \'V\';` and print them cleanly.',
        starterCode: `#include <stdio.h>

int main() {
    int count = 5, total = 25;
    double ratio = 2.5;
    char c = 'V';
    printf("Count=%d Total=%d Ratio=%.1lf Char=%c\\n", count, total, ratio, c);
    return 0;
}`,
        expectedOutput: 'Count=5 Total=25 Ratio=2.5 Char=V',
        validationKeywords: ['Count=5 Total=25 Ratio=2.5 Char=V'],
        hints: ['Multiple int variables can share one line separated by a comma.']
      },
      practiceQuestions: [
        {
          id: 't4-s4-q1',
          difficulty: 'Easy',
          question: 'Which two things does variable declaration tell the C compiler?',
          options: [
            'Name and Data Type of the variable',
            'Speed and Keyboard brand',
            'Only comments and whitespace',
            'Loop count and return code'
          ],
          correctIndex: 0,
          hint: 'Page 28 items 1 and 2.',
          explanation: 'Declaration tells the compiler (1) the variable name and (2) what data type it holds.'
        },
        {
          id: 't4-s4-q2',
          difficulty: 'Medium',
          question: 'Which declaration of multiple float variables is valid?',
          options: ['float a, b, c;', 'float a; b; c;', 'float a: b: c;', 'float (a, b, c);'],
          correctIndex: 0,
          hint: 'Use commas between variable names and a single semicolon at the end.',
          explanation: 'Variables separated by commas share the declaration type and terminate with ;.'
        },
        {
          id: 't4-s4-q3',
          difficulty: 'Difficult',
          question: 'What happens if you try to assign `x = 10;` BEFORE declaring `int x;` in ANSI C?',
          options: [
            'Compilation error: undeclared identifier `x`',
            'x defaults to double',
            'Compiler assumes float',
            'Program runs normally'
          ],
          correctIndex: 0,
          hint: 'Rule from p.28: "The declaration of variables must be done before they are used."',
          explanation: 'Variables must always be declared before use in C.'
        }
      ],
      pointsToRemember: [
        'Declaration specifies Name + Data Type.',
        'Declare all variables before using them; separate multiple names with commas and end with ;.'
      ],
      examNotes: {
        marks1Questions: [
          { q: 'State two functions of variable declaration.', a: '1. Tells the compiler the variable name. 2. Specifies the type of data it will hold.', type: 'definition' }
        ],
        marks2Questions: [
          { q: 'Write syntax and example of multiple variable declaration.', a: 'Syntax: data-type v1, v2, ..., vn;\nExample: int number, total; float x, y;' }
        ],
        marks4Questions: [
          { q: 'Explain variable declaration in C with Fig. 2.7 example.', a: 'Variables are declared inside `{` prior to computations: `float x, y; int code; short int count; double deviation; char c;`. Declaration allocates appropriate typed memory.' }
        ],
        marks6Questions: []
      },
      mockExam: {
        title: 'Stage 4 Boss Challenge: Variable Creation Workshop',
        totalMarks: 30,
        durationMinutes: 5,
        questions: [
          { id: 'b-t4s4-1', question: 'Which symbol separates multiple variables on the same declaration line?', options: ['Comma (,)', 'Semicolon (;)', 'Colon (:)', 'Period (.)'], correctAnswer: 'Comma (,)', explanation: 'e.g., `int a, b, c;`', conceptCategory: 'Syntax', marks: 10 },
          { id: 'b-t4s4-2', question: 'What is missing in `int x = 10  return 0;`?', options: ['Semicolon after 10', 'Opening brace', 'typedef', 'Another int'], correctAnswer: 'Semicolon after 10', explanation: 'Every declaration ends with `;`.', conceptCategory: 'Syntax', marks: 10 },
          { id: 'b-t4s4-3', question: 'True or False: In C, `unsigned n;` is a valid unsigned integer declaration.', options: ['True', 'False'], correctAnswer: 'True', explanation: 'Fig. 2.7 on page 29 explicitly shows `unsigned n;` (`unsigned` implies `unsigned int`).', conceptCategory: 'Declaration', marks: 10 }
        ]
      }
    }
  },

  // =========================================================================
  // TOPIC 4 • STAGE 5: Memory Box Challenge
  // =========================================================================
  {
    id: 'c-u1-t4-s5',
    topicId: 'c-u1-t4',
    unitId: 'c-unit-1',
    courseId: 'c',
    stageNumber: 5,
    title: 'Memory Box Challenge',
    subtitle: 'Assignment Operator, Chained Initialization, Re-Assignment & scanf() Input',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Look at `year = year + 1;`!',
        scenario:
          'In algebra class, `year = year + 1` makes zero sense (how can a number equal itself plus 1?!). Yet in C, it is one of the most useful statements ever written — why?!',
        hookQuestion: 'How does `=` copy right-hand values into left-hand memory boxes, and how does `scanf("%d", &number)` load keyboard input?',
        missionGoal: 'Master Assignment (`=`), Initialization at declaration, Chained assignments (`p = q = s = 0;`), and interactive `scanf()`.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-1 • Section 2.10 & Fig. 2.9 (Pages 32–34)',
        definition:
          'Assignment (`=`) sets the left-hand variable equal to the value of the right-hand expression. Giving an initial value at declaration time (`int final_value = 100;`) is called Initialization. Keyboard input uses `scanf("control string", &var1, ...);`.',
        keyPoints: [
          'Basic Assignment: `variable_name = constant;` (e.g., `balance = 75.84; yes = \'x\';`).',
          'Update statement `year = year + 1;` evaluates old `year + 1` on RHS, then overwrites LHS.',
          'Type conversion occurs automatically on assignment (RHS converted to LHS variable type).',
          'Initialization: `data-type variable_name = constant;` + Chained initialization `p = q = s = 0;`.',
          'Keyboard Input: `scanf("%d", &number);` — `&` passes the memory address of `number`.'
        ],
        accuracyNote:
          'Textbook Typos Flagged (Pages 33–34):\n1. Page 33 syntax box ends with a colon `:` instead of semicolon `;` (`data-type variable_name = constant:` -> must be `;`!).\n2. Fig. 2.9 on Page 34 omits `;` after `printf("Enter an integer number")` — remember every `printf()` statement requires `;` before compiling!'
      },
      explanation: `Think of every variable as a **labeled RAM box**:
- **Assignment \`=\`**: Computes the **Right-Hand Side (RHS)** first, then stores the result inside the **Left-Hand Side (LHS)** box!
  - \`year = 2025;\` -> box \`year\` holds \`2025\`.
  - \`year = year + 1;\` -> reads \`2025\`, adds \`1\` (= \`2026\`), writes \`2026\` back into \`year\`.
- **Chained Assignment**: \`p = q = s = 0;\` initializes all three to \`0\` right-to-left.
- **Keyboard Input \`scanf("%d", &number);\`**: The ampersand \`&\` gives \`scanf\` the exact address of your memory box so it can write typed keyboard numbers inside!`,
      codeSnippet: `#include <stdio.h>

int main() {
    int p, q, s;
    p = q = s = 0;
    int year = 2025;
    year = year + 1;
    printf("p=%d q=%d s=%d | year=%d\\n", p, q, s, year);
    return 0;
}`,
      expectedOutput: 'p=0 q=0 s=0 | year=2026',
      visualDemo: {
        visualType: 'memory-boxes',
        title: 'Visual Memory Box Simulation',
        caption: 'Watch values enter and overwrite memory boxes step by step.',
        steps: [
          { label: 'int year = 2025;', detail: 'Initialization creates box `year` with 2025.', memoryState: { year: '2025', p: '?', q: '?' } },
          { label: 'p = q = 10;', detail: 'Chained right-to-left: q=10, then p=10.', memoryState: { year: '2025', p: '10', q: '10' } },
          { label: 'year = year + 1;', detail: 'Reads 2025 + 1 = 2026 -> overwrites `year`.', memoryState: { year: '2026', p: '10', q: '10' } },
          { label: 'scanf("%d", &p); (user types 54)', detail: '&p directs keyboard input 54 directly into p.', memoryState: { year: '2026', p: '54', q: '10' } }
        ]
      },
      gameConfig: {
        mode: 'predict-output',
        title: 'Memory Box Predictor: Trace the Live Box Values',
        instructions: 'Predict exact memory box output before checking!',
        timedSeconds: 60,
        challenges: [
          {
            id: 't4s5-p1',
            prompt: 'What does this print?',
            code: 'int x = 10;\nx = x + 5;\nint y = x;\nx = 3;\nprintf("x=%d y=%d", x, y);',
            options: ['x=3 y=15', 'x=3 y=3', 'x=15 y=15', 'x=10 y=15'],
            correctIndex: 0,
            explanation: 'y copied 15 before x was overwritten with 3! So x=3, y=15.'
          },
          {
            id: 't4s5-p2',
            prompt: 'What happens with implicit type conversion during assignment?',
            code: 'int n;\nn = 7.89;\nprintf("%d", n);',
            options: ['7 (decimal truncated on int assignment)', '8 (rounded up)', '7.89', 'Syntax error'],
            correctIndex: 0,
            explanation: 'C converts RHS to LHS type (int), truncating .89 -> 7.'
          }
        ]
      },
      practiceQuestions: [
        {
          id: 't4-s5-q1',
          difficulty: 'Easy',
          question: 'Giving an initial value to a variable at the exact time it is declared (`int max = 100;`) is called:',
          options: ['Compilation', 'Initialization', 'Concatenation', 'Linking'],
          correctIndex: 1,
          hint: 'Page 33 definition.',
          explanation: 'Assigning an initial value during declaration is called initialization.'
        },
        {
          id: 't4-s5-q2',
          difficulty: 'Medium',
          question: 'In `scanf("%d", &number);`, why is `&` required before `number`?',
          options: [
            'To multiply number by 2',
            'To pass the memory address of `number` so scanf can store the input inside it',
            'To make number a constant',
            'To print number'
          ],
          correctIndex: 1,
          hint: '& is the "address-of" operator.',
          explanation: '& specifies the variable\'s memory address for scanf() to write keyboard input.'
        },
        {
          id: 't4-s5-q3',
          difficulty: 'Difficult',
          question: 'Which statement initializes 3 integer variables `a, b, c` cleanly in C?',
          options: [
            'int a, b, c; a = b = c = 0;',
            'int a = b = c = 0;',
            'Both A and B work identically',
            'Neither compiles'
          ],
          correctIndex: 0,
          hint: 'In `int a = b = c = 0;`, `b` and `c` haven\'t been declared yet!',
          explanation: 'Declare `int a, b, c;` first, then chain `a = b = c = 0;` — in `int a = b = c = 0;`, `b` and `c` would cause undeclared variable errors!'
        }
      ],
      pointsToRemember: [
        'RHS evaluates first and replaces the LHS variable box value.',
        'Chained assignment: declare variables first, then `p = q = s = 0;`.',
        'scanf() requires control string + `&variable_address` (fix Fig. 2.9 missing `;`).'
      ],
      examNotes: {
        marks1Questions: [
          { q: 'What is variable initialization?', a: 'The process of giving an initial value to a variable at the time of its declaration (e.g., int count = 0;).', type: 'definition' }
        ],
        marks2Questions: [
          { q: 'Explain `scanf("%d", &num);` cleanly.', a: '%d tells scanf to read a decimal integer; `&num` passes the memory address of variable num so scanf stores the typed value into it.' }
        ],
        marks4Questions: [
          { q: 'Write a C program using scanf() to read an integer and check whether it is less than 100 (Fig. 2.9, corrected syntax).', a: '#include <stdio.h>\nint main() {\n    int number;\n    printf("Enter an integer number: ");\n    scanf("%d", &number);\n    if (number < 100) printf("Smaller than 100\\n");\n    else printf("100 or more\\n");\n    return 0;\n}' }
        ],
        marks6Questions: []
      },
      mockExam: {
        title: 'Stage 5 Boss Challenge: Memory Box Challenge',
        totalMarks: 30,
        durationMinutes: 5,
        questions: [
          { id: 'b-t4s5-1', question: 'After `int a = 4; a = a + 6;`, what is inside memory box `a`?', options: ['10', '4', '6', '24'], correctAnswer: '10', explanation: '4 + 6 = 10 stored back into a.', conceptCategory: 'Assignment', marks: 10 },
          { id: 'b-t4s5-2', question: 'What does `&` mean inside `scanf("%f", &rate);`?', options: ['Address of variable rate', 'Logical AND', 'Exponent', 'Comment'], correctAnswer: 'Address of variable rate', explanation: 'Gives scanf the RAM location of `rate`.', conceptCategory: 'scanf', marks: 10 },
          { id: 'b-t4s5-3', question: 'Spot the missing punctuation in Fig. 2.9: `printf("Enter number") scanf("%d", &n);`', options: ['Missing semicolon ; after printf("Enter number")', 'Missing & before "Enter"', 'scanf must use %s for int', 'Nothing missing'], correctAnswer: 'Missing semicolon ; after printf("Enter number")', explanation: 'Every printf statement requires ; before scanf.', conceptCategory: 'Debugging', marks: 10 }
        ]
      }
    }
  },

  // =========================================================================
  // TOPIC 4 • STAGE 6: Data Master Championship
  // =========================================================================
  {
    id: 'c-u1-t4-s6',
    topicId: 'c-u1-t4',
    unitId: 'c-unit-1',
    courseId: 'c',
    stageNumber: 6,
    title: 'Data Master Championship',
    subtitle: '#define Symbolic Constants + Full Topic 4 Boss & C Compiler Assessment',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'One Edit vs 100 Magic Numbers',
        scenario:
          'Imagine typing `3.142` in 40 places across a physics program — then realizing your lab needs `3.14159`! Plus `50` appears everywhere: is `50` the number of students or the pass mark?! `#define` solves BOTH problems at once!',
        hookQuestion: 'Why do `#define X=2.5`, `# define MAX 10`, and `#define N 25;` all fail or break your program?',
        missionGoal: 'Master `#define` Symbolic Constants (FCP Unit 1 pp.35–36), combine Topic 4 mastery (`constants, variables, types, typedef, enum, #define`), run GCC Lab, and unlock Topic 5!'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-1 • Section 2.11 Defining Symbolic Constants (Pages 35–36)',
        definition:
          'Symbolic constants use the `#define` preprocessor directive to bind meaningful uppercase names (e.g., `#define PI 3.14159`, `#define PASS_MARK 50`) to fixed unchanging values, solving Modifiability and Understandability issues.',
        keyPoints: [
          'Two Problems Solved: (1) Modifiability (change once at top, updates everywhere) and (2) Understandability (`STRENGTH 50` vs `PASS_MARK 50`).',
          'Naming Convention: Written in UPPERCASE to distinguish from regular variables.',
          'Syntax Rules: `#` starts line; NO space between `#` and `define`; space required between `#define`, NAME, and VALUE; NO trailing semicolon `;`; NO `=` sign; cannot be reassigned in code; declare once before use.'
        ]
      },
      comparisonTables: [
        {
          title: 'Invalid vs Valid #define Directives (FCP Unit 1 Page 36)',
          headers: ['Statement', 'Status', 'Reason'],
          rows: [
            ['#define X=2.5', 'Invalid', "'=' sign is NOT allowed"],
            ['# define MAX 10', 'Invalid / Risky', 'No white space between # and define per textbook rule'],
            ['#define N 25;', 'Invalid', 'Semicolon at the end breaks text substitution!'],
            ['#define N 5, M 10', 'Invalid', 'A statement can define only ONE symbolic name'],
            ['#Define ARRAY 11', 'Invalid', '`define` MUST be strictly lowercase'],
            ['#define PRICES $100', 'Invalid', '$ symbol not permitted in name / constant'],
            ['#define PI 3.14159', 'Valid', 'Exact space separation, uppercase name, no ; or =']
          ]
        }
      ],
      explanation: `How does \`#define PI 3.14159\` work? Before the compiler even runs, the **Preprocessor** finds every \`PI\` in your program and substitutes \`3.14159\` cleanly!
If you accidentally put a semicolon \`#define N 25;\`, then \`int arr[N];\` turns into \`int arr[25;];\` — instant compilation disaster!`,
      codeSnippet: `#include <stdio.h>
#define STRENGTH 100
#define PASS_MARK 50
#define PI 3.14159

typedef int Marks;
enum Standing { FAIL = 0, PASS = 1 };

int main() {
    Marks studentScore = 78;
    enum Standing status = (studentScore >= PASS_MARK) ? PASS : FAIL;
    printf("Class Max=%d | Score=%d | Status=%d | PI=%.5f\\n",
           STRENGTH, studentScore, status, PI);
    return 0;
}`,
      expectedOutput: 'Class Max=100 | Score=78 | Status=1 | PI=3.14159',
      visualDemo: {
        visualType: 'program-anatomy',
        title: 'Preprocessor Substitution Trace (#define)',
        caption: 'Watch how `#define` expands symbolic constants before compilation.',
        steps: [
          { label: 'Write: #define PI 3.14159', detail: 'No =, no ;, no data type keyword needed.', codeHighlight: '#define PI 3.14159' },
          { label: 'Write: area = PI * 10 * 10;', detail: 'Human reads clean symbolic name PI.', codeHighlight: 'area = PI * 10 * 10;' },
          { label: 'Preprocessor Expands Text', detail: 'Compiler receives: `area = 3.14159 * 10 * 10;`!', codeHighlight: 'area = 3.14159 * 10 * 10;' }
        ]
      },
      gameConfig: {
        mode: 'mistake-finder',
        title: '#define Trap Hunter: Catch All 4 Invalid Directives',
        instructions: 'Spot why each `#define` line fails or misbehaves!',
        challenges: [
          {
            id: 't4s6-m1',
            prompt: 'Inspect this constant definition:',
            code: '#define N 25;\nint total = N + 5;',
            options: [
              'Semicolon at end of `#define N 25;` turns code into `int total = 25; + 5;`!',
              'N must be lowercase',
              '25 is invalid integer',
              'Nothing wrong'
            ],
            correctIndex: 0,
            explanation: '#define statements must NEVER end with a semicolon!'
          },
          {
            id: 't4s6-m2',
            prompt: 'Inspect both directives below:',
            code: '#define X=2.5\n#Define ARRAY 11',
            options: [
              'Both invalid: `=` is forbidden after X, and `define` must be lowercase',
              'Only 2.5 is invalid',
              'Only ARRAY 11 is valid',
              'Both compile fine'
            ],
            correctIndex: 0,
            explanation: 'Page 36 Table explicitly marks `#define X=2.5` and `#Define ARRAY 11` as Invalid!'
          }
        ]
      },
      codingLab: {
        title: 'Data Master Championship: Symbolic Constant + Enum + Typedef in GCC',
        challenge: 'Repair the invalid `#define` line and run the complete Topic 4 Capstone program on GCC!',
        starterCode: `#include <stdio.h>
#define PI = 3.14159;
#define PASS_MARK 50

typedef int Score;
enum Level { BEGINNER = 1, MASTER = 2 };

int main() {
    Score myScore = 85;
    float circle = PI * 2 * 2;
    enum Level lv = MASTER;
    printf("Score=%d Pass=%d Level=%d Area=%.2f\\n", myScore, PASS_MARK, lv, circle);
    return 0;
}`,
        expectedOutput: 'Score=85 Pass=50 Level=2 Area=12.57',
        validationKeywords: ['Score=85 Pass=50 Level=2 Area=12.57'],
        hints: ['Remove both the `=` and `;` on the `#define PI 3.14159` line!']
      },
      practiceQuestions: [
        {
          id: 't4-s6-q1',
          difficulty: 'Easy',
          question: 'Which two problems do Symbolic Constants (#define) solve?',
          options: [
            'Modifiability and Understandability',
            'Speed and Keyboard input',
            'Loops and Flowchart shapes',
            'RAM overflow only'
          ],
          correctIndex: 0,
          hint: 'Headings 1 and 2 on page 35.',
          explanation: 'Symbolic constants make modifying global values easy and clarify what ambiguous numeric values represent.'
        },
        {
          id: 't4-s6-q2',
          difficulty: 'Medium',
          question: 'Which `#define` statement is 100% VALID?',
          options: ['#define PASS_MARK 50', '#define X=2.5', '#define N 25;', '#Define MAX 10'],
          correctIndex: 0,
          hint: 'No =, no ;, lowercase #define, uppercase identifier.',
          explanation: '#define PASS_MARK 50 obeys every syntax and naming rule.'
        },
        {
          id: 't4-s6-q3',
          difficulty: 'Difficult',
          question: 'Can you reassign `#define MAX 200` inside `main()` with `MAX = 300;`?',
          options: [
            'No — compiler error! Symbolic constants are text-replaced literals (300 cannot assign to 200)',
            'Yes, at runtime',
            'Only if MAX is float',
            'Yes, with scanf'
          ],
          correctIndex: 0,
          hint: 'Read bullet 5 on page 36.',
          explanation: 'MAX expands literally to 200 (`200 = 300;` is an illegal lvalue compilation error).'
        }
      ],
      pointsToRemember: [
        '#define has NO semicolon (;), NO =, lowercase #define, and usually UPPERCASE name.',
        'Passing Stage 6 earns Topic 4 Master Badge (+50 XP) and unlocks Topic 5!'
      ],
      examNotes: {
        marks1Questions: [
          { q: 'What is a Symbolic Constant?', a: 'A named constant created with the `#define` preprocessor directive (e.g., `#define PI 3.14159`).', type: 'definition' }
        ],
        marks2Questions: [
          { q: 'Give two invalid `#define` examples and state why each is wrong.', a: '1. `#define X=2.5` (illegal `=` sign); 2. `#define N 25;` (semicolon not allowed).' }
        ],
        marks4Questions: [
          { q: 'Explain any four syntax rules and advantages of `#define` symbolic constants.', a: 'Advantages: Modifiability & Understandability. Rules: # first char, no space between # and define, no =, no trailing semicolon, uppercase convention, single definition per line.' }
        ],
        marks6Questions: []
      },
      mockExam: {
        title: 'Topic 4 Championship Boss Assessment',
        totalMarks: 50,
        durationMinutes: 8,
        questions: [
          { id: 'b-t4s6-1', question: 'Which is a valid `#define` symbolic constant?', options: ['#define STRENGTH 100', '#define N 5, M 10', '#define X=2.5', '#Define MAX 10'], correctAnswer: '#define STRENGTH 100', explanation: 'Follows exact FCP Page 36 syntax.', conceptCategory: '#define', marks: 10 },
          { id: 'b-t4s6-2', question: 'What is the value of `0X1F` in decimal?', options: ['31', '15', '19', '32'], correctAnswer: '31', explanation: '1*16 + 15 = 31.', conceptCategory: 'Constants', marks: 10 },
          { id: 'b-t4s6-3', question: 'In `enum Grade { A = 10, B, C };`, what is `C`?', options: ['12', '10', '2', '3'], correctAnswer: '12', explanation: 'A=10 -> B=11 -> C=12.', conceptCategory: 'enum', marks: 10 },
          { id: 'b-t4s6-4', question: 'Which statement initializes all three ints to 0 safely?', options: ['int p, q, s; p = q = s = 0;', 'int p=0; q; s;', 'int p:q:s=0;', 'p = q = s = 0; int p, q, s;'], correctAnswer: 'int p, q, s; p = q = s = 0;', explanation: 'Declare first, then chained assignment.', conceptCategory: 'Variables', marks: 10 },
          { id: 'b-t4s6-5', question: 'Which type class do Arrays, Functions, Structures, and Pointers belong to?', options: ['Derived data types', 'Void types', 'Keywords', 'White spaces'], correctAnswer: 'Derived data types', explanation: 'Section 2.7 item 3.', conceptCategory: 'Data Types', marks: 10 }
        ]
      }
    }
  }
];
