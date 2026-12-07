import { Stage } from '@/types';

const NOW = '2026-12-07T00:00:00Z';

export const topic5Stages: Stage[] = [
  // =========================================================================
  // TOPIC 5 • STAGE 1: Variable Lifetime Mystery
  // =========================================================================
  {
    id: 'c-u1-t5-s1',
    topicId: 'c-u1-t5',
    unitId: 'c-unit-1',
    courseId: 'c',
    stageNumber: 1,
    title: 'Variable Lifetime Mystery',
    subtitle: 'Scope, Lifetime, Visibility & Local vs Global Variables (pp.29–31)',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Two Variables Named `i` — Zero Collision?!',
        scenario:
          'Look at Fig. 2.8 (Page 30): `main()` declares `int i;` AND `function1()` also declares `int i;`, while `int m;` sits outside BOTH! Why don\'t the two `i` variables collide, while changing `m` affects everyone?',
        hookQuestion: 'Where are Global vs Local variables stored in RAM, and what happens if you forget to initialize them?',
        missionGoal: 'Master Scope, Lifetime, Visibility, and the complete 8-point Global vs Local Variable comparison (FCP Unit 1 Pages 29–31).'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-1 • Section 2.9, Fig. 2.8 & Comparison Table (Pages 29–31)',
        definition:
          'Every variable in C has Scope (where it can be accessed), Lifetime (how long it stays alive in memory), and Visibility. Storage class provides information about the location and visibility of variables.',
        keyPoints: [
          'Global (External) Variables: Declared BEFORE/outside all functions (e.g., `int m;` above `main()`). Accessible in ALL functions, stored in Data Segment, live for entire program execution, default initial value is 0.',
          'Local Variables: Declared INSIDE a function block (e.g., `i`, `balance`, `sum` inside `main()` / `function1()`). Scope limited to that function only, stored on Stack, destroyed when function finishes, uninitialized default is Garbage Value.',
          'Two different functions can each have local variables with the same name (`i`) independently — changing one never affects the other.'
        ]
      },
      comparisonTables: [
        {
          title: 'Global Variable vs Local Variable (FCP Unit 1 Page 31 — All 8 Points)',
          headers: ['#', 'Global Variable', 'Local Variable'],
          rows: [
            ['1. Declaration', 'Outside all function blocks', 'Within a function block `{ ... }`'],
            ['2. Scope', 'Throughout the entire program', 'Limited only to the declaring function'],
            ['3. Cross-Effect', 'Change affects whole program', 'Change does NOT affect other functions'],
            ['4. Lifetime', 'Exists as long as program runs', 'Created on entry, destroyed on function exit'],
            ['5. Access', 'Accessible by all functions', 'Accessible only by declaring function statements'],
            ['6. Default Value', 'Zero (`0`) by default', 'Garbage / unpredictable value by default'],
            ['7. Memory Segment', 'Data segment of memory', 'Stack memory'],
            ['8. Duplicate Names', 'Cannot declare multiple globals with same name', 'Same variable name can exist in different functions']
          ]
        }
      ],
      explanation: `Every C variable lives inside one of two neighborhoods:
- **Global Neighborhood (Data Segment)**: Declared before \`main()\`. Everyone in every function sees it, it defaults to \`0\`, and stays alive from start to exit.
- **Local Apartment (Stack Frame)**: Created fresh when a function starts, wiped out when \`}\` finishes! Changing \`i\` inside \`function1()\` never touches \`i\` inside \`main()\`.`,
      codeSnippet: `#include <stdio.h>

int m = 100; /* Global / External Variable (Data Segment) */

void function1(void) {
    int i = 50; /* Local to function1 (Stack) */
    printf("Inside function1 -> m=%d, i=%d\\n", m, i);
}

int main() {
    int i = 10; /* Independent Local variable to main (Stack) */
    function1();
    printf("Inside main      -> m=%d, i=%d\\n", m, i);
    return 0;
}`,
      expectedOutput: 'Inside function1 -> m=100, i=50\nInside main      -> m=100, i=10',
      visualDemo: {
        visualType: 'storage-scope',
        title: 'Stack vs Data Segment Memory View',
        caption: 'Compare global variable `m` vs independent local variables `i` in main() and function1().',
        steps: [
          { label: 'Program Boot (Data Segment)', detail: 'Global `m` allocated (defaults to 0, initialized 100). Lives entire run.', memoryState: { 'Global Data: m': '100' } },
          { label: 'Enter main() (Stack Frame)', detail: 'Local `main::i = 10` pushed onto Stack.', memoryState: { 'Global Data: m': '100', 'Stack [main]: i': '10' } },
          { label: 'Call function1() (New Stack Frame)', detail: 'Local `function1::i = 50` created separately! Does NOT overwrite main::i.', memoryState: { 'Global Data: m': '100', 'Stack [main]: i': '10', 'Stack [fn1]: i': '50' } },
          { label: 'Return from function1()', detail: 'function1 Stack Frame destroyed; main::i is still 10!', memoryState: { 'Global Data: m': '100', 'Stack [main]: i': '10' } }
        ]
      },
      gameConfig: {
        mode: 'classify',
        title: 'Scope Sorter: Global vs Local Memory Lab',
        instructions: 'Sort each property from Page 31 into Global Variable vs Local Variable!',
        buckets: [
          { id: 'global', label: '🌍 Global Variable' },
          { id: 'local', label: '📦 Local Variable' }
        ],
        classifyItems: [
          { id: 'gl1', prompt: 'Declared outside all functions (above main)', correctBucketId: 'global', explanation: 'Point 1: Declared outside function blocks.' },
          { id: 'gl2', prompt: 'Stored in Stack memory; destroyed when function ends', correctBucketId: 'local', explanation: 'Points 4 & 7: Local variables live on the Stack.' },
          { id: 'gl3', prompt: 'Uninitialized default value = Garbage value', correctBucketId: 'local', explanation: 'Point 6: Local uninitialized memory holds leftover bits.' },
          { id: 'gl4', prompt: 'Uninitialized default value = 0 (Data segment)', correctBucketId: 'global', explanation: 'Points 6 & 7: Globals zero-initialize in Data Segment.' },
          { id: 'gl5', prompt: 'Different functions can reuse the same variable name independently', correctBucketId: 'local', explanation: 'Point 8: e.g., `i` in main() and `i` in function1().' }
        ]
      },
      practiceQuestions: [
        {
          id: 't5-s1-q1',
          difficulty: 'Easy',
          question: 'If a global variable `int m;` is NOT explicitly initialized, what is its default value?',
          options: ['Garbage value', '0 (Zero)', '-1', 'Compilation failure'],
          correctIndex: 1,
          hint: 'Point 6 on Page 31.',
          explanation: 'Global variables in the Data Segment are zero-initialized by default.'
        },
        {
          id: 't5-s1-q2',
          difficulty: 'Medium',
          question: 'Where in memory are local variables created and destroyed?',
          options: ['Data Segment', 'CPU Cache only', 'Stack Memory', 'ROM'],
          correctIndex: 2,
          hint: 'Point 7 on Page 31.',
          explanation: 'Local variables reside in Stack frames during function execution.'
        },
        {
          id: 't5-s1-q3',
          difficulty: 'Difficult',
          question: 'Why does changing local `i = 99;` inside `function1()` leave local `i = 5;` inside `main()` completely untouched?',
          options: [
            'Each function gets its own separate stack variable with local scope',
            'main() makes all variables const automatically',
            'Because 99 > 5',
            'Because C copies globals on return'
          ],
          correctIndex: 0,
          hint: 'Fig. 2.8 Page 30 explanation!',
          explanation: 'Two `i` variables declared inside separate functions are totally independent memory locations.'
        }
      ],
      pointsToRemember: [
        'Scope = where visible; Lifetime = how long alive in memory.',
        'Global: outside functions, Data segment, default 0, whole-program lifetime.',
        'Local: inside `{ }`, Stack memory, default Garbage value, function lifetime.'
      ],
      examNotes: {
        marks1Questions: [
          { q: 'What is a Storage Class in C?', a: 'A specifier defining a variable\'s scope, lifetime, visibility, memory location, and default initial value.', type: 'definition' }
        ],
        marks2Questions: [
          { q: 'Distinguish between Scope and Lifetime of a variable.', a: 'Scope is the region of the program where a variable is visible/accessible; Lifetime is the duration during program execution for which it remains allocated in memory.' }
        ],
        marks4Questions: [
          { q: 'Compare Global Variables vs Local Variables (any 6 points from Page 31).', a: 'Covers Declaration location, Scope, Effect across functions, Lifetime, Default value (0 vs garbage), and Memory segment (Data segment vs Stack).' }
        ],
        marks6Questions: []
      },
      mockExam: {
        title: 'Stage 1 Boss Challenge: Variable Lifetime Mystery',
        totalMarks: 30,
        durationMinutes: 5,
        questions: [
          { id: 'b-t5s1-1', question: 'Where are Global Variables stored in memory?', options: ['Data segment', 'Stack', 'ALU', 'Hard disk'], correctAnswer: 'Data segment', explanation: 'Global variables live in the Data segment for program duration.', conceptCategory: 'Memory', marks: 10 },
          { id: 'b-t5s1-2', question: 'What is the default value of an uninitialized local variable inside `main()`?', options: ['Garbage / indeterminate value', '0', '1', '100'], correctAnswer: 'Garbage / indeterminate value', explanation: 'Uninitialized stack variables contain residual memory bits (garbage).', conceptCategory: 'Defaults', marks: 10 },
          { id: 'b-t5s1-3', question: 'Another name used in FCP Unit 1 (p.30) for a global variable is:', options: ['External variable', 'Register variable', 'Inline constant', 'Token'], correctAnswer: 'External variable', explanation: 'Page 30 explicitly notes: "A global variable is also known as an external variable."', conceptCategory: 'Terminology', marks: 10 }
        ]
      }
    }
  },

  // =========================================================================
  // TOPIC 5 • STAGE 2: Storage Class Arena
  // =========================================================================
  {
    id: 'c-u1-t5-s2',
    topicId: 'c-u1-t5',
    unitId: 'c-unit-1',
    courseId: 'c',
    stageNumber: 2,
    title: 'Storage Class Arena',
    subtitle: 'auto, register, static & extern (Table 2.6 Memory, Scope, Default & Lifetime)',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Meet the 4 Storage Superheroes',
        scenario:
          'Need blazing CPU speed for a tight loop counter? Use `register`! Need a function to remember its visit count after returning? Use `static`! Need to share a global variable across multiple files? Use `extern`!',
        hookQuestion: 'Which 2 storage classes survive for the ENTIRE program run, and why should you watch out for `register` default value in Table 2.6?',
        missionGoal: 'Master all 4 Storage Class Specifiers (`auto, register, static, extern`) across Memory, Scope, Default Value, and Lifetime!'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-1 • Storage Class Specifiers & Table 2.6 (Page 32)',
        definition:
          'C provides four storage class specifiers (`auto`, `register`, `static`, `extern`) to explicitly declare the storage location, scope, default initial value, and lifetime of variables.',
        keyPoints: [
          'auto (Automatic): Internal Memory (RAM/Stack) | Local Scope | Garbage Default Value | Lifetime: block/function only (default for all local variables!).',
          'register (Register): CPU Register (faster access) | Local Scope | Lifetime: block/function only (you cannot take `&` address of a register variable!).',
          'static (Static): Internal Memory (Data Segment) | Local Scope (when declared inside function) | Default Value: 0 | Lifetime: Whole program!',
          'extern (External): Internal Memory (Data Segment) | Global Scope | Default Value: 0 | Lifetime: Whole program!'
        ],
        accuracyNote:
          'CRITICAL C STANDARD ACCURACY NOTE (Page 32 Table 2.6): Notice Table 2.6 in your printed PDF lists `register` Default Value as `0`. By official ANSI/ISO C standard rules (C89/C99/C11), BOTH `auto` AND `register` local variables hold **indeterminate / garbage values** if left uninitialized — only `static` and `extern` (globals) automatically default to `0`! Always initialize `register` variables before reading them.'
      },
      comparisonTables: [
        {
          title: 'Table 2.6 Four Storage Classes in C (Annotated with C Standard Accuracy)',
          headers: ['Specifier', 'Storage / Memory', 'Scope', 'Default Value', 'Lifetime'],
          rows: [
            ['auto', 'Internal Memory (Stack)', 'Local to block/fn', 'Garbage Value', 'Until block/function exits'],
            ['register', 'CPU Register (fast)', 'Local to block/fn', 'Garbage (PDF printed 0 — init explicitly!)', 'Until block/function exits'],
            ['static', 'Internal Memory (Data seg)', 'Local to block (internal linkage at file scope)', '0 (Zero)', 'Entire program execution'],
            ['extern', 'Internal Memory (Data seg)', 'Global across files/fns', '0 (Zero)', 'Entire program execution']
          ]
        }
      ],
      explanation: `Master the **4 Storage Classes** at a glance:
1. **\`auto\`**: Default for any variable inside a function (\`int x;\` means \`auto int x;\`). Fast stack allocation, garbage initial value, dies at \`}\`.
2. **\`register\`**: Requests CPU register storage for ultra-fast loop counters (\`register int i = 0;\`). Note: \`&i\` address-of is illegal on \`register\` variables!
3. **\`static\`**: Initializes ONCE to \`0\` and **remembers its value** between function calls!
4. **\`extern\`**: Declares/shares a global variable visible across functions and source files (\`.c\` files), initialized to \`0\`.`,
      visualDemo: {
        visualType: 'storage-scope',
        title: 'Inside CPU Registers, Stack & Data Segment',
        caption: 'Inspect where auto, register, static, and extern variables actually reside.',
        steps: [
          { label: 'auto int a;', detail: 'Stack (Internal Memory) -> Local scope, Garbage value, destroyed on return.' },
          { label: 'register int r = 1;', detail: 'CPU Register -> Fastest access for hot loops; local lifetime; always initialize explicitly!' },
          { label: 'static int s;', detail: 'Data Segment -> Local scope, defaults to 0 ONCE, survives across function calls!' },
          { label: 'extern int g;', detail: 'Data Segment -> Global scope across files/functions, defaults to 0, lives whole run.' }
        ]
      },
      gameConfig: {
        mode: 'matching',
        title: 'Storage Class Arena: Specifier Showdown',
        instructions: 'Match each of the 4 Storage Classes to its exact Scope, Memory & Lifetime traits!',
        pairs: [
          { id: 'sc1', left: 'auto', right: 'Stack RAM • Local Scope • Garbage Default • Function Lifetime', explanation: 'Default local storage class inside blocks.' },
          { id: 'sc2', left: 'register', right: 'CPU Register • Fastest Loop Access • Local Scope', explanation: 'Hints compiler to keep variable in CPU register (cannot use &).' },
          { id: 'sc3', left: 'static', right: 'Data Segment • Local Scope • Default 0 • Whole Program Lifetime', explanation: 'Retains value between calls to the same function.' },
          { id: 'sc4', left: 'extern', right: 'Data Segment • Global Scope • Default 0 • Shared Across Files', explanation: 'References/shares global variables across functions/modules.' }
        ]
      },
      practiceQuestions: [
        {
          id: 't5-s2-q1',
          difficulty: 'Easy',
          question: 'What is the default storage class for any local variable declared inside `main()` without a specifier?',
          options: ['static', 'auto', 'extern', 'register'],
          correctIndex: 1,
          hint: 'Stands for Automatic.',
          explanation: 'Local variables without an explicit specifier default to `auto`.'
        },
        {
          id: 't5-s2-q2',
          difficulty: 'Medium',
          question: 'Which two storage classes keep variables alive for the ENTIRE duration of the program?',
          options: ['auto and register', 'static and extern', 'auto and extern', 'register and static'],
          correctIndex: 1,
          hint: 'Look at column 5 (Lifetime) in Table 2.6.',
          explanation: 'Both static and extern variables persist in memory as long as the program is running.'
        },
        {
          id: 't5-s2-q3',
          difficulty: 'Difficult',
          question: 'According to ANSI C standards, why is initializing `register int i = 0;` important despite Table 2.6 listing `0`?',
          options: [
            'Because uninitialized register variables hold indeterminate/garbage values just like auto variables',
            'Because register cannot hold 0',
            'Because register lives globally',
            'Because static overrides register'
          ],
          correctIndex: 0,
          hint: 'Memory vs hardware default behavior.',
          explanation: 'In real ANSI C / GCC, `register` and `auto` both start with uninitialized garbage values.'
        }
      ],
      pointsToRemember: [
        '4 Specifiers: auto, register, static, extern.',
        'static & extern default to 0 and have program-wide lifetime.',
        'auto & register have block-level lifetime and should always be initialized before use.'
      ],
      examNotes: {
        marks1Questions: [
          { q: 'List the 4 storage class specifiers in C.', a: 'auto, register, static, extern.', type: 'definition' }
        ],
        marks2Questions: [
          { q: 'Where is a `register` variable stored and why?', a: 'Stored in a high-speed CPU Register rather than internal RAM so frequently used variables (like loop counters) execute faster.' }
        ],
        marks4Questions: [
          { q: 'Explain auto, register, static, and extern with Scope, Memory, Default value, and Lifetime.', a: 'Present Table 2.6 neatly: auto (RAM, local, garbage, block), register (CPU register, local, block — note ANSI C uninitialized garbage vs textbook 0), static (RAM, local, 0, whole program), extern (RAM, global, 0, whole program).' }
        ],
        marks6Questions: []
      },
      mockExam: {
        title: 'Stage 2 Boss Challenge: Storage Class Arena',
        totalMarks: 40,
        durationMinutes: 5,
        questions: [
          { id: 'b-t5s2-1', question: 'Which storage class allows a local variable to preserve its value between function calls?', options: ['static', 'auto', 'register', 'void'], correctAnswer: 'static', explanation: 'static allocates once in data memory and survives return.', conceptCategory: 'static', marks: 10 },
          { id: 'b-t5s2-2', question: 'Which storage class has Global Scope by default?', options: ['extern', 'auto', 'register', 'local static'], correctAnswer: 'extern', explanation: 'extern variables have global linkage/scope.', conceptCategory: 'extern', marks: 10 },
          { id: 'b-t5s2-3', question: 'Why is `scanf("%d", &r);` invalid if `register int r;` is declared?', options: ['Variables inside CPU registers have no RAM memory address for `&`', 'register cannot be int', 'scanf only uses static', 'r must be global'], correctAnswer: 'Variables inside CPU registers have no RAM memory address for `&`', explanation: 'GCC rejects taking the address (`&`) of a `register` variable.', conceptCategory: 'register', marks: 10 },
          { id: 'b-t5s2-4', question: 'What is the default initial value of `static int total;`?', options: ['0', 'Garbage', '-1', '1'], correctAnswer: '0', explanation: 'Static storage always zero-initializes if uninitialized.', conceptCategory: 'Defaults', marks: 10 }
        ]
      }
    }
  },

  // =========================================================================
  // TOPIC 5 • STAGE 3: Predict the Output
  // =========================================================================
  {
    id: 'c-u1-t5-s3',
    topicId: 'c-u1-t5',
    unitId: 'c-unit-1',
    courseId: 'c',
    stageNumber: 3,
    title: 'Predict the Output',
    subtitle: 'Tracing auto, static, extern & Shadowing in Live C Programs',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Mental Compiler Trace: static vs auto!',
        scenario:
          'When `tick()` runs 3 times: an `auto` counter prints `1, 1, 1`, while a `static` counter prints `1, 2, 3`! Knowing why separates confident C programmers from guessers.',
        hookQuestion: 'When `static int x = 0;` sits inside a function called 3 times, why does `x = 0` NOT reset back to 0 on calls 2 and 3?',
        missionGoal: 'Trace `auto`, `static`, `extern`, and shadowing C programs, predict output accurately, and verify live via GCC!'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-1 • Section 2.9 Code Behavior (Pages 30–32)',
        definition:
          'Automatic variables (`auto`) re-create and re-initialize on every function entry, whereas `static` local variables initialize ONCE before execution begins and persist across calls; `extern` globals share state across functions.',
        keyPoints: [
          '`auto int count = 0;`: re-initialized to 0 on every call.',
          '`static int count = 0;`: initialized ONCE; retains modified value across subsequent calls.',
          'Local variable with same name as global hides ("shadows") the global only inside that block.'
        ]
      },
      explanation: `Look at what happens side by side:
\`\`\`c
void demo(void) {
    auto int a = 1;
    static int s = 1;
    printf("auto=%d static=%d\\n", a++, s++);
}
\`\`\`
- Call 1: \`a\` starts at \`1\`, \`s\` starts at \`1\` -> prints \`auto=1 static=1\`, then both become \`2\`, then \`a\` is destroyed!
- Call 2: \`a\` is created brand new at \`1\` again; \`s\` is STILL \`2\` -> prints \`auto=1 static=2\`!
- Call 3: \`a\` = \`1\`, \`s\` = \`3\` -> prints \`auto=1 static=3\`!`,
      codeSnippet: `#include <stdio.h>

int g = 10;

void trackCalls(void) {
    auto int localA = 1;
    static int calls = 0;
    calls++;
    printf("Call #%d | localA=%d | g=%d\\n", calls, localA++, g++);
}

int main() {
    trackCalls();
    trackCalls();
    trackCalls();
    return 0;
}`,
      expectedOutput: 'Call #1 | localA=1 | g=10\nCall #2 | localA=1 | g=11\nCall #3 | localA=1 | g=12',
      visualDemo: {
        visualType: 'storage-scope',
        title: 'Call-by-Call Memory State: auto vs static vs global',
        caption: 'Watch `localA` reset every call while `calls` (static) and `g` (global) keep climbing.',
        steps: [
          { label: 'Call 1 to trackCalls()', detail: 'localA=1 created on stack; static calls=0->1; global g=10.', memoryState: { 'Stack: localA': '1', 'Static: calls': '1', 'Global: g': '10' } },
          { label: 'Call 2 to trackCalls()', detail: 'Old localA vanished; fresh localA=1 created! Static calls kept 1->2, g kept 11.', memoryState: { 'Stack: localA': '1', 'Static: calls': '2', 'Global: g': '11' } },
          { label: 'Call 3 to trackCalls()', detail: 'localA=1 again; static calls=3; global g=12!', memoryState: { 'Stack: localA': '1', 'Static: calls': '3', 'Global: g': '12' } }
        ]
      },
      gameConfig: {
        mode: 'predict-output',
        title: 'Predict the Output: Storage Class Challenge',
        instructions: 'Act as a mental GCC compiler and predict the exact stdout of each snippet!',
        timedSeconds: 75,
        challenges: [
          {
            id: 't5s3-p1',
            prompt: 'Predict exact output after 3 calls to step():',
            code: 'void step() {\n    static int s = 5;\n    printf("%d ", s);\n    s += 2;\n}\nint main() { step(); step(); step(); return 0; }',
            options: ['5 7 9', '5 5 5', '7 9 11', '0 2 4'],
            correctIndex: 0,
            explanation: 'static `s` initializes once to 5 -> prints 5 (becomes 7) -> prints 7 (becomes 9) -> prints 9.'
          },
          {
            id: 't5s3-p2',
            prompt: 'Predict output when a local variable shadows global `int m = 100;`:',
            code: 'int m = 100;\nvoid fn() { int m = 25; printf("%d ", m); }\nint main() { fn(); printf("%d", m); return 0; }',
            options: ['25 100', '100 100', '25 25', 'Compiler error'],
            correctIndex: 0,
            explanation: 'Inside fn(), local m=25 hides global m. Back in main(), global m=100 is printed!'
          }
        ]
      },
      codingLab: {
        title: 'Run Storage Class Output Tracer in GCC',
        challenge: 'Execute the live `auto` vs `static` vs `extern` program in GCC, then modify `static` starting value to see how persistence behaves.',
        starterCode: `#include <stdio.h>

int globalCount = 10;

void increment(void) {
    auto int temp = 1;
    static int persist = 1;
    printf("auto=%d static=%d global=%d\\n", temp, persist, globalCount);
    temp++;
    persist++;
    globalCount++;
}

int main() {
    increment();
    increment();
    increment();
    return 0;
}`,
        expectedOutput: 'auto=1 static=1 global=10\nauto=1 static=2 global=11\nauto=1 static=3 global=12',
        validationKeywords: ['static=1', 'static=2', 'static=3'],
        hints: ['Notice how `temp` stays 1 on all 3 calls while `persist` advances 1 -> 2 -> 3.']
      },
      practiceQuestions: [
        {
          id: 't5-s3-q1',
          difficulty: 'Easy',
          question: 'How many times is `static int x = 10;` initialized if its enclosing function runs 5 times?',
          options: ['5 times', '1 time only', '0 times', '10 times'],
          correctIndex: 1,
          hint: 'Static variables persist across calls.',
          explanation: 'A static variable is initialized once and retains its updated value across subsequent invocations.'
        },
        {
          id: 't5-s3-q2',
          difficulty: 'Medium',
          question: 'If `int x = 50;` is global and `void f() { int x = 7; printf("%d", x); }`, what prints?',
          options: ['50', '7', '57', 'Compilation error'],
          correctIndex: 1,
          hint: 'Local scope takes priority inside block `{ }`.',
          explanation: 'Local declaration inside f() shadows the global x inside f().'
        },
        {
          id: 't5-s3-q3',
          difficulty: 'Difficult',
          question: 'Suppose `extern int g;` appears in `file2.c` while `int g = 42;` is defined in `file1.c`. What does `extern` do?',
          options: [
            'Allocates a new copy initialized to 0',
            'Tells the compiler `g` is defined externally so both files share the SAME variable',
            'Locks `g` as const',
            'Stores `g` in register'
          ],
          correctIndex: 1,
          hint: 'External linkage across translation units.',
          explanation: '`extern` declares that the variable exists globally elsewhere without reallocating duplicate memory.'
        }
      ],
      pointsToRemember: [
        'auto resets every function call; static initializes once and remembers.',
        'Local variables shadow same-named globals inside their block.'
      ],
      examNotes: {
        marks1Questions: [
          { q: 'Predict output of calling `static int a=0; printf("%d", ++a);` twice.', a: '12 (1 on first call, 2 on second call).', type: 'mcq' }
        ],
        marks2Questions: [
          { q: 'Why does a `static` variable NOT lose its value when the function exits?', a: 'Because `static` variables are stored in the Data Segment with whole-program lifetime, rather than being popped off the Stack.' }
        ],
        marks4Questions: [
          { q: 'Write a short C program demonstrating the difference between auto and static variables across multiple function calls.', a: 'Show a function containing `auto int a=1; static int s=1; printf("%d %d\\n", a++, s++);` invoked 3 times from main(), outputting `1 1`, `1 2`, `1 3`.' }
        ],
        marks6Questions: []
      },
      mockExam: {
        title: 'Stage 3 Boss Challenge: Predict the Output',
        totalMarks: 30,
        durationMinutes: 6,
        questions: [
          { id: 'b-t5s3-1', question: 'If `void f(){ auto int k=2; printf("%d ", k++); }` is called 3 times, output is:', options: ['2 2 2', '2 3 4', '3 4 5', '0 0 0'], correctAnswer: '2 2 2', explanation: 'auto variable k resets to 2 every time f() runs.', conceptCategory: 'auto', marks: 10 },
          { id: 'b-t5s3-2', question: 'Change `auto` to `static` above: `void f(){ static int k=2; printf("%d ", k++); }` called 3 times prints:', options: ['2 3 4', '2 2 2', '3 4 5', '2 4 6'], correctAnswer: '2 3 4', explanation: 'static k preserves increment across calls.', conceptCategory: 'static', marks: 10 },
          { id: 'b-t5s3-3', question: 'Where do `static` and `extern` globals live during runtime?', options: ['Data Segment (whole program)', 'Stack Frame (single call)', 'Comments', 'CPU Clock'], correctAnswer: 'Data Segment (whole program)', explanation: 'Both remain allocated for the full execution of the program.', conceptCategory: 'Memory', marks: 10 }
        ]
      }
    }
  },

  // =========================================================================
  // TOPIC 5 • STAGE 4: Constant Lock Challenge
  // =========================================================================
  {
    id: 'c-u1-t5-s4',
    topicId: 'c-u1-t5',
    unitId: 'c-unit-1',
    courseId: 'c',
    stageNumber: 4,
    title: 'Constant Lock Challenge',
    subtitle: 'Declaring a Variable as Constant (`const`) & Advantages (p.37)',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Protect Critical Settings from Accidental Writes!',
        scenario:
          'You set `class_size = 40` for a lab capacity limit. Fifty lines later, a sleepy teammate writes `class_size = 5;` by mistake! Putting the `const` lock on a variable turns accidental overwrites into instant compiler protection.',
        hookQuestion: 'How does `const int class_size = 40;` differ from `#define CLASS_SIZE 40`?',
        missionGoal: 'Master `const` qualifier syntax, RHS read rules, the 3 textbook advantages (p.37), and debug illegal `const` mutations.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-1 • Section 2.12 Declaring a Variable as Constant (Page 37)',
        definition:
          'The `const` type qualifier (defined by ANSI standard) tells the C compiler that a variable initialized with a value must NOT be modified by the program, though it can still be read on the right-hand side (RHS) of assignments.',
        keyPoints: [
          'Syntax: `const data_type variable_name = value;` (Example: `const int class_size = 40;`).',
          'Must be initialized at declaration time; attempting `class_size = 50;` triggers a compiler error.',
          'Can safely appear on the Right-Hand Side (`int total = class_size + 5;`).',
          '3 Advantages (p.37): 1. Prevents Modification, 2. Improves Clarity, 3. Allows Compiler Optimizations.'
        ]
      },
      explanation: `Locking a variable with **\`const\`** creates read-only data safety:
- **Valid**: \`const int class_size = 40;\` then \`int nextBatch = class_size * 2;\` (RHS read!).
- **Compilation Error**: \`class_size = 50;\` or \`class_size++;\` (LHS write to read-only location!).
- **\`const\` vs \`#define\`**: \`#define\` performs blind preprocessor text replacement with NO data type checking, whereas \`const\` is a true typed C variable checked cleanly by compiler scope and type rules!`,
      syntax: `const data_type variable_name = value;`,
      codeSnippet: `#include <stdio.h>

int main() {
    const int class_size = 40;
    int two_classes = class_size * 2; /* Valid RHS read */
    printf("Class Size=%d | Two Classes=%d\\n", class_size, two_classes);
    return 0;
}`,
      expectedOutput: 'Class Size=40 | Two Classes=80',
      visualDemo: {
        visualType: 'memory-boxes',
        title: 'Read-Only Lock on `const int class_size = 40;`',
        caption: 'Compare RHS reads (Allowed) vs LHS writes (Blocked by Compiler).',
        steps: [
          { label: 'const int class_size = 40;', detail: 'Memory box initialized to 40 with a READ-ONLY lock.', memoryState: { 'class_size (🔒 const)': '40' } },
          { label: 'int total = class_size + 10;', detail: 'Reading class_size on RHS works -> total becomes 50.', memoryState: { 'class_size (🔒 const)': '40', total: '50' } },
          { label: 'class_size = 99;  ❌', detail: 'Compiler HALTS: "assignment of read-only variable class_size"!' }
        ]
      },
      gameConfig: {
        mode: 'mistake-finder',
        title: 'Constant Lock Challenge: Spot Illegal Modifications',
        instructions: 'Examine each `const` program and identify the line GCC rejects!',
        challenges: [
          {
            id: 't5s4-m1',
            prompt: 'Why does GCC fail to compile this code?',
            code: 'const int class_size = 40;\nint double_size = class_size * 2;\nclass_size++;',
            options: [
              'Line 3 `class_size++` tries to modify a read-only `const` variable!',
              'Line 2 cannot read class_size on RHS',
              'const cannot be used with int',
              'Nothing is wrong'
            ],
            correctIndex: 0,
            explanation: 'const variables can be read on the RHS (`class_size * 2`), but incrementing/assigning (`class_size++`) fails compilation!'
          },
          {
            id: 't5s4-m2',
            prompt: 'Which line is missing a crucial rule for `const` variables?',
            code: 'const int pass_mark;\npass_mark = 40;',
            options: [
              'A const variable must be initialized AT declaration (`const int pass_mark = 40;`), not assigned later!',
              '40 must be float',
              'Should use double quotes',
              'Compiles cleanly'
            ],
            correctIndex: 0,
            explanation: 'Page 37: Declare with `const` AT the time of initialization; later assignment fails!'
          }
        ]
      },
      codingLab: {
        title: 'Constant Lock GCC Fix: Remove Illegal Write',
        challenge: 'Fix the compilation error where `const int MAX_SEATS` is illegally overwritten so it compiles and prints "Seats=40 Double=80".',
        starterCode: `#include <stdio.h>

int main() {
    const int MAX_SEATS = 40;
    MAX_SEATS = 50; /* Fix this illegal write! */
    int doubleSeats = MAX_SEATS * 2;
    printf("Seats=%d Double=%d\\n", MAX_SEATS, doubleSeats);
    return 0;
}`,
        expectedOutput: 'Seats=40 Double=80',
        validationKeywords: ['Seats=40 Double=80'],
        hints: ['Delete or comment out `MAX_SEATS = 50;` since MAX_SEATS is read-only `const`.']
      },
      practiceQuestions: [
        {
          id: 't5-s4-q1',
          difficulty: 'Easy',
          question: 'Which keyword locks a variable so the C program cannot modify its value after initialization?',
          options: ['auto', 'const', 'volatile', 'extern'],
          correctIndex: 1,
          hint: 'Section 2.12.',
          explanation: '`const` prevents program modification.'
        },
        {
          id: 't5-s4-q2',
          difficulty: 'Medium',
          question: 'Can a `const` variable appear on the right-hand side of `=` in `x = class_size + 10;`?',
          options: ['Yes, reading a const variable on RHS is allowed', 'No, compile error', 'Only inside comments', 'Only with #define'],
          correctIndex: 0,
          hint: 'Page 37 bullet 4.',
          explanation: '`const` prevents writing to the variable, not reading it on the RHS.'
        },
        {
          id: 't5-s4-q3',
          difficulty: 'Difficult',
          question: 'List all 3 advantages of `const` highlighted in FCP Unit 1 Page 37:',
          options: [
            'Prevents Modification, Improves Clarity, Enables Compiler Optimizations',
            'Draws Flowcharts, Links Libraries, Uses Registers',
            'Allows spaces in names, skips semicolons, converts float to char',
            'Replaces main(), deletes variables, clears RAM'
          ],
          correctIndex: 0,
          hint: 'Check Page 37 Advantages 1, 2, and 3.',
          explanation: 'const prevents accidental edits, clarifies intent, and lets compilers optimize read-only values.'
        }
      ],
      pointsToRemember: [
        'Syntax: `const data_type variable_name = value;` (initialize right away!).',
        'Can be read on RHS (`int y = class_size;`), never modified on LHS (`class_size = 5;` ❌).'
      ],
      examNotes: {
        marks1Questions: [
          { q: 'Write syntax and example for declaring a variable as Constant.', a: 'Syntax: const data_type variable_name = value;\nExample: const int class_size = 40;', type: 'syntax' }
        ],
        marks2Questions: [
          { q: 'List any two advantages of `const` qualifier.', a: '1. Prevents accidental modification during execution.\n2. Improves code clarity and helps compiler optimize.' }
        ],
        marks4Questions: [
          { q: 'Explain `const` qualifier vs `#define` symbolic constant.', a: '`const` creates a typed read-only variable checked by C compiler scope/type rules (e.g. `const int max = 40;`), whereas `#define` is an untyped preprocessor text substitution (`#define MAX 40`).' }
        ],
        marks6Questions: []
      },
      mockExam: {
        title: 'Stage 4 Boss Challenge: Constant Lock',
        totalMarks: 30,
        durationMinutes: 5,
        questions: [
          { id: 'b-t5s4-1', question: 'What happens when compiling: `const int limit = 10; limit = 20;`?', options: ['Compilation error (assignment of read-only variable)', 'Prints 20', 'Prints 10', 'Links cleanly'], correctAnswer: 'Compilation error (assignment of read-only variable)', explanation: 'Modifying a const variable is illegal in C.', conceptCategory: 'const', marks: 10 },
          { id: 'b-t5s4-2', question: 'Which statement using `const int size = 40;` is VALID?', options: ['int x = size + 5;', 'size = size + 5;', 'size--;', 'scanf("%d", &size);'], correctAnswer: 'int x = size + 5;', explanation: 'Reading `size` on RHS into mutable `x` is completely valid.', conceptCategory: 'RHS Usage', marks: 10 },
          { id: 'b-t5s4-3', question: 'True or False: `const` is a keyword in ANSI C Table 2.1.', options: ['True', 'False'], correctAnswer: 'True', explanation: '`const` is one of the 32 ANSI C keywords.', conceptCategory: 'Keywords', marks: 10 }
        ]
      }
    }
  },

  // =========================================================================
  // TOPIC 5 • STAGE 5: Volatile Alert Mission
  // =========================================================================
  {
    id: 'c-u1-t5-s5',
    topicId: 'c-u1-t5',
    unitId: 'c-unit-1',
    courseId: 'c',
    stageNumber: 5,
    title: 'Volatile Alert Mission',
    subtitle: '`volatile` Qualifier, External Hardware Mutation & `volatile const` (pp.37–38)',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'The Sensor That Silently Changed Outside `main()`!',
        scenario:
          'Suppose a temperature sensor hardware wire writes directly to a memory port (`status`) outside your C program. If the compiler optimizes by reading `status` ONCE into a cache, your C loop never notices when the engine overheats!',
        hookQuestion: 'Why does `volatile const int location = 100;` combine BOTH `volatile` AND `const` without contradicting itself?!',
        missionGoal: 'Master the `volatile` keyword (p.37–38), how it differs from `const`, and why embedded systems use `volatile const`.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-1 • Section 2.13 Declaring a Variable as Volatile (Pages 37–38)',
        definition:
          'The `volatile` qualifier informs the C compiler that a variable\'s value may be changed at any time by external sources (outside the program), forcing the compiler to re-evaluate/read its memory value each time it is accessed.',
        keyPoints: [
          'Syntax: `volatile data_type variable_name;` (Example: `volatile int date;`).',
          'Re-evaluation: Compiler reloads value from memory on every access instead of caching in optimization.',
          'Mutable by program: Unlike `const`, a plain `volatile` variable CAN still be modified by the program itself.',
          'Combined Declaration (`volatile const`): `volatile const data_type variable_name = value;` (Example: `volatile const int location = 100;`) -> program CANNOT modify it (`const`), while external hardware/process CAN alter it (`volatile`).'
        ]
      },
      comparisonTables: [
        {
          title: 'const vs volatile vs volatile const (FCP Unit 1 Pages 37–38)',
          headers: ['Qualifier', 'Can Program Modify It?', 'Can External Hardware / Process Modify It?', 'Compiler Caching Optimization?'],
          rows: [
            ['const', 'No (compile error)', 'Not expected unless also volatile', 'Yes — assumes unchanged value'],
            ['volatile', 'Yes', 'Yes — may change at any instant', 'Disabled — always re-reads memory'],
            ['volatile const', 'No (program read-only)', 'Yes (external hardware writable)', 'Disabled — always fetches fresh external value']
          ]
        }
      ],
      explanation: `Think of **\`volatile\`** vs **\`const\`** as two orthogonal locks:
- **\`const\`** = **Program Read-Only Lock** ("MY C code must never overwrite this variable!").
- **\`volatile\`** = **Fresh-Read Hardware Alert** ("Compiler, do NOT cache this in a register — re-read RAM every single time because a sensor, timer, or interrupt outside this C code might change it!").
- **\`volatile const int location = 100;\`** = Perfect for a **read-only hardware status register** — your code cannot corrupt it (\`const\`), yet every read sees the latest signal written by the hardware (\`volatile\`)!`,
      syntax: `volatile data_type variable_name;\nvolatile const data_type variable_name = value;`,
      codeSnippet: `#include <stdio.h>

int main() {
    volatile int sensorTick = 5;
    sensorTick = 12; /* Plain volatile CAN still be modified by program */
    volatile const int hardwarePort = 100;
    printf("sensorTick=%d | hardwarePort=%d\\n", sensorTick, hardwarePort);
    return 0;
}`,
      expectedOutput: 'sensorTick=12 | hardwarePort=100',
      visualDemo: {
        visualType: 'storage-scope',
        title: 'How Compiler Optimizes Normal vs `volatile` Reads',
        caption: 'Compare cached loop reads vs live memory re-reads with `volatile`.',
        steps: [
          { label: 'Normal `int flag = 0;`', detail: 'Compiler thinks nobody inside `main()` changes `flag`, caches 0 in CPU register.' },
          { label: '`volatile int date;`', detail: 'Compiler forced to re-read RAM location on EVERY access in case external source altered it.' },
          { label: '`volatile const int location = 100;`', detail: 'C program writes blocked (`const`), external hardware writes always seen fresh (`volatile`)!' }
        ]
      },
      gameConfig: {
        mode: 'matching',
        title: 'Volatile Alert Mission: Qualifier Behavior Match',
        instructions: 'Connect each C qualifier syntax with its exact runtime & compiler rule!',
        pairs: [
          { id: 'v1', left: 'volatile int date;', right: 'Re-reads memory every access; program CAN also modify', explanation: 'External sources may change it, and program writes are legal.' },
          { id: 'v2', left: 'const int class_size = 40;', right: 'Program CANNOT modify; compiler may optimize', explanation: 'Prevents accidental modifications by your program.' },
          { id: 'v3', left: 'volatile const int loc = 100;', right: 'Program CANNOT modify, but external hardware CAN alter it', explanation: 'Exact Page 38 use case combining const + volatile.' },
          { id: 'v4', left: 'Normal local `auto int x;`', right: 'Compiler free to cache; only program controls value', explanation: 'Standard automatic local variable.' }
        ]
      },
      practiceQuestions: [
        {
          id: 't5-s5-q1',
          difficulty: 'Easy',
          question: 'What does the `volatile` qualifier tell the C compiler?',
          options: [
            'The variable\'s value may change externally outside the program at any time',
            'The variable deletes itself after 1 second',
            'The variable is a character string',
            'The variable cannot be read by printf()'
          ],
          correctIndex: 0,
          hint: 'Page 37 Section 2.13 bullet 1.',
          explanation: 'volatile warns the compiler that external sources may alter the variable, so it must re-evaluate/read memory each access.'
        },
        {
          id: 't5-s5-q2',
          difficulty: 'Medium',
          question: 'Can a variable declared ONLY as `volatile int date;` (without `const`) be modified inside your own C program?',
          options: ['Yes, bullet 4 states a volatile variable can still be modified by the program', 'No, compile error', 'Only with #define', 'Only in C++'],
          correctIndex: 0,
          hint: 'Check Page 37 bullet 4!',
          explanation: '`volatile` only disables stale caching; unless combined with `const`, the program itself can write to it.'
        },
        {
          id: 't5-s5-q3',
          difficulty: 'Difficult',
          question: 'What is the exact meaning of `volatile const int location = 100;` (Page 38)?',
          options: [
            'Program cannot modify `location`, while an external hardware/process may alter it and compiler always checks fresh value',
            'Syntax error: const and volatile cannot combine',
            'Value stays 100 even if hardware changes',
            'External processes are blocked from memory'
          ],
          correctIndex: 0,
          hint: 'Combine Page 38 final two bullets!',
          explanation: 'const blocks writes from our program; volatile forces fresh memory checks for external updates.'
        }
      ],
      pointsToRemember: [
        'volatile = re-evaluated on every access (handles external sensors/interrupts/processes).',
        'Plain volatile CAN be written by your C code; `volatile const` CANNOT be written by your code yet detects external changes.'
      ],
      examNotes: {
        marks1Questions: [
          { q: 'Define Volatile variable in C.', a: 'A variable declared with `volatile` whose value may be modified at any time by external sources outside the program, requiring the compiler to re-read memory on each access.', type: 'definition' }
        ],
        marks2Questions: [
          { q: 'Explain `volatile const int location = 100;`.', a: 'The `const` prevents the program itself from modifying `location`, while `volatile` ensures the compiler checks memory freshly on each read for external process/hardware changes.' }
        ],
        marks4Questions: [
          { q: 'Compare `const` vs `volatile` qualifiers with syntax and examples.', a: 'const (`const int size = 40;`) prevents program modifications and aids optimization; volatile (`volatile int date;`) allows external updates and disables caching optimizations while still allowing program writes unless `volatile const` is used.' }
        ],
        marks6Questions: []
      },
      mockExam: {
        title: 'Stage 5 Boss Challenge: Volatile Alert Mission',
        totalMarks: 30,
        durationMinutes: 5,
        questions: [
          { id: 'b-t5s5-1', question: 'Why does the compiler avoid caching a `volatile` variable in optimization?', options: ['Its value in memory may be altered externally outside the program', 'It takes 0 bytes', 'It is a string constant', 'It disables printf'], correctAnswer: 'Its value in memory may be altered externally outside the program', explanation: 'Re-reading memory every access prevents stale data bugs.', conceptCategory: 'volatile', marks: 10 },
          { id: 'b-t5s5-2', question: 'Which declaration prevents C code modification while allowing external hardware modification?', options: ['volatile const int location = 100;', 'auto int location = 100;', 'static int location = 100;', 'const register int location = 100;'], correctAnswer: 'volatile const int location = 100;', explanation: 'Exact Page 38 syntax!', conceptCategory: 'volatile const', marks: 10 },
          { id: 'b-t5s5-3', question: 'True or False: `volatile int x = 5; x = 9;` is legal inside C.', options: ['True', 'False'], correctAnswer: 'True', explanation: 'Without `const`, a `volatile` variable remains writable by the program itself.', conceptCategory: 'Mutability', marks: 10 }
        ]
      }
    }
  },

  // =========================================================================
  // TOPIC 5 • STAGE 6: Final C Language Championship
  // =========================================================================
  {
    id: 'c-u1-t5-s6',
    topicId: 'c-u1-t5',
    unitId: 'c-unit-1',
    courseId: 'c',
    stageNumber: 6,
    title: 'Final C Language Championship',
    subtitle: 'Grand Unit 1 Mastery Exam Across All 5 Topics + GCC Capstone Lab',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Final Boss: Conquer Unit 1!',
        scenario:
          'You have journeyed across **all 5 Topics and 29 prior stages** — from Algorithms & Flowcharts, C History & Program Anatomy, Character Set & 32 Keywords, Constants/Variables/Data Types/`#define`/`typedef`/`enum`, right up to Storage Classes & Modifiers!',
        hookQuestion: 'Are you ready to pass the Grand Unit 1 Championship and earn your **Unit 1 Master Certificate**?',
        missionGoal: 'Complete the cumulative Unit 1 Practice, Live C Capstone Program, and Grand Final Boss Assessment to unlock your Unit 1 Certificate (+200 Championship Bonus XP)!'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-1 • Complete Syllabus Review (Pages 1–38)',
        definition:
          'Unit 1 unifies Problem Planning (Algorithms, Flowcharts) with Core C Fundamentals (History, Structure, Character Set, Tokens, 32 Keywords, Identifiers, Constants, Data Types, Declarations, Assignments, `#define`, Storage Classes, `const` & `volatile`).',
        keyPoints: [
          'Topic 1: Algorithms (FDG-EI) + 6 Flowchart Symbols -> Area & Even/Odd.',
          'Topic 2: ALGOL 60->CPL->BCPL->B->C (Dennis Ritchie, 1972) + #include/main()/printf/Compile-Link-Run.',
          'Topic 3: 4 Character Categories + 6 Token Types + 32 Lowercase Keywords + Identifier Rules.',
          'Topic 4: Constants (Dec/Oct/Hex/Real/Char/String/12 Escapes), Data Types (Primary/Derived/typedef/enum), Declarations, Assignment, scanf, #define.',
          'Topic 5: Global vs Local + auto/register/static/extern + const + volatile.'
        ]
      },
      explanation: `Congratulations on reaching **Stage 30 of 30** in Unit 1!
Before launching the Grand Final Boss Challenge:
1. Run the **Grand Unit 1 Capstone C Program** in the GCC Lab demonstrating \`#define\`, \`const\`, \`static\`, \`enum\`, \`typedef\`, and \`auto\` working seamlessly together.
2. Solve the **Timed Comprehensive Output & Classification Game**.
3. Pass the **Final Unit 1 Championship Assessment** to earn **Topic 5 Champion** + **Unit 1 Master Certificate (🎓 +200 XP)**!`,
      codeSnippet: `#include <stdio.h>
#define MAX_PASS 40

typedef int Marks;
enum Standing { RETRY = 0, PASSED = 1 };

void logAttempt(Marks m) {
    static int attemptNo = 0;
    const int bonus = 5;
    attemptNo++;
    enum Standing st = (m + bonus >= MAX_PASS) ? PASSED : RETRY;
    printf("Attempt #%d | Total=%d | Status=%s\\n",
           attemptNo, m + bonus, st == PASSED ? "PASSED" : "RETRY");
}

int main() {
    logAttempt(30);
    logAttempt(42);
    return 0;
}`,
      expectedOutput: 'Attempt #1 | Total=35 | Status=RETRY\nAttempt #2 | Total=47 | Status=PASSED',
      visualDemo: {
        visualType: 'compile-pipeline',
        title: 'Complete Unit 1 Knowledge Architecture',
        caption: 'See all 5 Topics interlock cleanly inside one C program.',
        steps: [
          { label: 'Topic 1 — Logic Design', detail: 'Algorithm + Flowchart verified BEFORE coding.' },
          { label: 'Topic 2 — Program Skeleton', detail: '#include <stdio.h> -> int main() -> printf() -> Compile -> Link -> Run.' },
          { label: 'Topic 3 — Tokens & Identifiers', detail: '32 lowercase keywords + valid user identifiers + 6 token classes.' },
          { label: 'Topic 4 — Data & Constants', detail: '#define, typedef, enum, primary/derived types, initialization, scanf().' },
          { label: 'Topic 5 — Storage & Modifiers', detail: 'auto, register, static, extern + const lock + volatile hardware guard!' }
        ]
      },
      gameConfig: {
        mode: 'predict-output',
        title: 'Grand Unit 1 Timed Compiler Gauntlet',
        instructions: 'Beat the clock by predicting exact outputs across all 5 topics of Unit 1!',
        timedSeconds: 90,
        challenges: [
          {
            id: 't5s6-p1',
            prompt: 'Challenge 1: Storage class + Constant mix:',
            code: '#define BASE 10\nvoid hit() { static int c = 0; c++; printf("%d ", BASE + c); }\nint main() { hit(); hit(); return 0; }',
            options: ['11 12', '11 11', '10 10', '1 2'],
            correctIndex: 0,
            explanation: 'BASE expands to 10; static c increments from 0->1 (prints 11) then 1->2 (prints 12).'
          },
          {
            id: 't5s6-p2',
            prompt: 'Challenge 2: Enum + ASCII char + Octal:',
            code: 'enum Rank { R1 = 2, R2 };\nint main() { printf("%d %d %d", R2, 010, \'a\' - 90); return 0; }',
            options: ['3 8 7', '2 10 97', '3 10 7', '1 8 90'],
            correctIndex: 0,
            explanation: 'R2=3 (since R1=2); octal 010 = 8; \'a\' ASCII is 97, 97 - 90 = 7 -> prints 3 8 7!'
          }
        ]
      },
      codingLab: {
        title: 'Final C Championship Coding Problem',
        challenge: 'Compile and execute the full Unit 1 integration program on GCC (combining #define, typedef, enum, static, const)!',
        starterCode: `#include <stdio.h>
#define PASS_LIMIT 40

typedef int Score;
enum Outcome { FAIL = 0, PASS = 1 };

void checkScore(Score s) {
    static int runCount = 0;
    const int grace = 5;
    runCount++;
    enum Outcome res = (s + grace >= PASS_LIMIT) ? PASS : FAIL;
    printf("Run #%d: Final=%d Result=%s\\n",
           runCount, s + grace, res == PASS ? "PASS" : "FAIL");
}

int main() {
    checkScore(32);
    checkScore(38);
    return 0;
}`,
        expectedOutput: 'Run #1: Final=37 Result=FAIL\nRun #2: Final=43 Result=PASS',
        validationKeywords: ['Run #1: Final=37 Result=FAIL', 'Run #2: Final=43 Result=PASS'],
        hints: ['Click Compile & Run on GCC to verify both runs evaluate cleanly!']
      },
      practiceQuestions: [
        {
          id: 't5-s6-q1',
          difficulty: 'Easy',
          question: 'Which flowchart symbol holds `if (marks >= 40)`?',
          options: ['Diamond', 'Parallelogram', 'Oval', 'Rectangle'],
          correctIndex: 0,
          hint: 'Decision symbol.',
          explanation: 'Decisions/conditions always use Diamond.'
        },
        {
          id: 't5-s6-q2',
          difficulty: 'Medium',
          question: 'Which combination shows a VALID #define, a VALID identifier, and a keyword with Whole-Program Lifetime?',
          options: [
            '#define PI 3.14  |  first_tag  |  static',
            '#define PI=3.14;  |  1tag  |  auto',
            '#Define PI 3.14  |  Price$  |  register',
            '# define X 10;  |  Group one  |  char'
          ],
          correctIndex: 0,
          hint: 'Check rules across Topics 3, 4, and 5.',
          explanation: '#define PI 3.14, first_tag, and static satisfy every rule!'
        },
        {
          id: 't5-s6-q3',
          difficulty: 'Difficult',
          question: 'Which variable declaration uses derived, user-defined, constant, and storage concepts properly?',
          options: [
            'typedef int Arr[3]; static const Arr bounds = {1, 2, 3};',
            'int 3bounds = {1,2,3};',
            'volatile #define X 5;',
            'auto extern int y = 1;'
          ],
          correctIndex: 0,
          hint: 'You cannot combine two storage classes (`auto extern`) or put qualifiers on `#define`.',
          explanation: 'Static const typedef array combines valid C features cleanly.'
        }
      ],
      pointsToRemember: [
        'Congratulations! Passing Stage 6 awards the Unit 1 Master Certificate Badge & Championship Bonus XP!'
      ],
      examNotes: {
        marks1Questions: [
          { q: 'Name all 4 storage classes and both type qualifiers covered in Unit 1.', a: 'Storage classes: auto, register, static, extern. Qualifiers: const, volatile.', type: 'definition' }
        ],
        marks2Questions: [
          { q: 'Why does static differ from auto inside a loop/function?', a: 'auto is re-created on Stack each call (garbage default), whereas static allocates once in Data Segment (0 default) and retains values between calls.' }
        ],
        marks4Questions: [
          { q: 'Write short notes on: (a) typedef, (b) enum, (c) const, (d) volatile.', a: '(a) typedef aliases types; (b) enum creates named integer lists; (c) const locks program writes; (d) volatile ensures fresh reads from memory due to external mutation.' }
        ],
        marks6Questions: [
          {
            q: 'Design an algorithm, write a C program, and trace execution using `#define`, `static`, and `const` to process 2 student test scores against a passing limit.',
            theory: 'Combines symbolic constants (#define), read-only variables (const), persistent call tracking (static), and clean C entry structure.',
            algorithm: ['Start', 'Define #define PASS_LIMIT 40', 'Declare static runCount=0 and const grace=5 in helper', 'Check score + grace >= PASS_LIMIT', 'Display Pass/Fail per call', 'Stop'],
            sourceCode: '#include <stdio.h>\n#define PASS_LIMIT 40\nvoid check(int s){ static int r=0; const int g=5; r++; printf("Run %d: %s\\n", r, (s+g>=PASS_LIMIT)?"PASS":"FAIL"); }\nint main(){ check(32); check(38); return 0; }',
            sampleInput: '32, 38',
            expectedOutput: 'Run 1: FAIL\nRun 2: PASS',
            explanation: 'static counter advances 1 -> 2 across calls while const grace adds 5 without risk of modification.'
          }
        ]
      },
      mockExam: {
        title: 'Unit 1 Final Championship Boss Exam (All 5 Topics)',
        totalMarks: 60,
        durationMinutes: 10,
        questions: [
          { id: 'b-t5s6-1', question: 'Which characteristic means an algorithm terminates in limited steps?', options: ['Finiteness', 'Generality', 'Effectiveness', 'Visibility'], correctAnswer: 'Finiteness', explanation: 'Topic 1: Finiteness ensures termination.', conceptCategory: 'Topic 1: Algorithms', marks: 10 },
          { id: 'b-t5s6-2', question: 'Who created C in 1972 at AT&T Bell Labs?', options: ['Dennis Ritchie', 'Ken Thompson', 'Martin Richards', 'Ada Lovelace'], correctAnswer: 'Dennis Ritchie', explanation: 'Topic 2: Dennis Ritchie built C in 1972.', conceptCategory: 'Topic 2: C History', marks: 10 },
          { id: 'b-t5s6-3', question: 'How many traditional ANSI C lowercase keywords exist?', options: ['32', '24', '64', '16'], correctAnswer: '32', explanation: 'Topic 3: All 32 keywords in Table 2.1.', conceptCategory: 'Topic 3: Keywords', marks: 10 },
          { id: 'b-t5s6-4', question: 'Which statement declares a valid symbolic constant AND valid identifier?', options: ['#define PI 3.14159  &  net_pay', '#define PI=3.14;  &  net$pay', '#Define PI 3.14  &  1pay', '# define PI 3.14  &  char'], correctAnswer: '#define PI 3.14159  &  net_pay', explanation: 'Topics 3 & 4 rules combined.', conceptCategory: 'Topic 4: #define', marks: 10 },
          { id: 'b-t5s6-5', question: 'Which storage class has Local Scope, Default 0, and Whole-Program Lifetime?', options: ['static', 'auto', 'register', 'extern'], correctAnswer: 'static', explanation: 'Topic 5 Table 2.6: local static preserves value across entire run.', conceptCategory: 'Topic 5: Storage Classes', marks: 10 },
          { id: 'b-t5s6-6', question: 'Which qualifier ensures program cannot write while external hardware can alter memory?', options: ['volatile const', 'auto register', 'extern static', 'signed unsigned'], correctAnswer: 'volatile const', explanation: 'Topic 5 Section 2.13.', conceptCategory: 'Topic 5: Qualifiers', marks: 10 }
        ]
      }
    }
  }
];
