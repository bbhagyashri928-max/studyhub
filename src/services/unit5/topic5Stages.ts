import { Stage } from '@/types';

const NOW = '2026-12-09T00:00:00Z';

export const topic5Stages: Stage[] = [
  // =========================================================================
  // TOPIC 5 • STAGE 1: Compile-Time Structure Initialization Styles (Pages 9–10)
  // =========================================================================
  {
    id: 'c-u5-t5-s1',
    topicId: 'c-u5-t5',
    unitId: 'c-unit-5',
    courseId: 'c',
    stageNumber: 1,
    title: 'Compile-Time Structure Initialization (Pages 9–10)',
    subtitle: 'Inline Anonymous, Tagged Multiple Variables & Global + Local Initialization',
    passingScorePercent: 60,
    xpReward: 110,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Fill All Structure Fields in One Clean Statement Right When Declaring!',
        scenario:
          'Like `int a[3] = {10, 20, 30};`, Section 5.6 (Pages 9–11) lets you initialize structures at compile time using `{val1, val2}` in exact 1-to-1 correspondence!',
        hookQuestion: 'What are the 6 required elements listed on Pages 10–11 for compile-time structure initialization?!',
        missionGoal: 'Initialize structures via inline `{ ... }`, tagged variables (`st_record`), and global + local declarations cleanly.'
      },
      textbookNotes: {
        sectionRef: 'Unit-5: Structures • Section 5.6 Initialization of Structure (Pages 9–11)',
        definition:
          'Compile-time structure initialization assigns values in `{ ... }` matched 1-to-1 with template member order at variable declaration.',
        keyPoints: [
          'Method 1 (Inline anonymous, Page 9): `struct { int weight; float height; } student = {60, 180.75};`.',
          'Method 2 (Tagged local multiple variables, Page 10): `struct st_record s1 = {160, 180.75}; struct st_record s2 = {253, 170.60};`.',
          'Method 3 (Global + Local, Page 10): declare global `student1` right after `}` and another local `student2` inside `main()`.',
          '6 Required Elements (Pages 10–11): (1) `struct`, (2) `tag_name`, (3) `var_name`, (4) `=`, (5) `{ val1, val2 }`, (6) `;`.'
        ]
      },
      learningObjectives: [
        'Write all 3 compile-time initialization patterns shown in Section 5.6.',
        'Recall the 6 syntax components of compile-time structure initialization.'
      ],
      terminology: [
        { term: 'One-to-One Correspondence', definition: 'Each positional value inside { } initializes the matching member in exact template order.' }
      ],
      explanation: `### Tracing Page 9 Example: \`student = {60, 180.75}\`
Given:
\`\`\`c
struct st_record {
    int weight;
    float height;
};
\`\`\`
- Position 1 (\`60\`) -> \`student.weight\` (1st member)
- Position 2 (\`180.75\`) -> \`student.height\` (2nd member)
Notice you can initialize BOTH a global \`student1\` outside \`main()\` AND a local \`student2\` inside \`main()\` using tag \`st_record\` (Page 10)!`,
      realLifeExample:
        'Ordering a combo meal with `{Burger, Fries, Soda}` — the first item fills Box 1, second fills Box 2, third fills Box 3 automatically in sequence!',
      visualDemo: {
        visualType: 'memory-boxes',
        title: '1-to-1 Positional Mapping: {60, 180.75}',
        caption: 'Value 0 fills member 0; Value 1 fills member 1.',
        steps: [
          { label: 'student.weight', detail: 'Receives 60 (1st position)' },
          { label: 'student.height', detail: 'Receives 180.75 (2nd position)' }
        ]
      },
      gameConfig: {
        mode: 'sequence',
        title: 'Order the 6 Elements of Compile-Time Init (Pages 10–11)',
        instructions: 'Arrange the 6 parts listed on Pages 10–11 from left to right!',
        sequenceItems: [
          { id: 'ci1', label: '1. Keyword struct', detail: 'Begins declaration' },
          { id: 'ci2', label: '2. Tag name (st_record)', detail: 'Names blueprint' },
          { id: 'ci3', label: '3. Variable name (student1)', detail: 'Instance being created' },
          { id: 'ci4', label: '4. Assignment operator =', detail: 'Begins initializer' },
          { id: 'ci5', label: '5. Brace values {60, 180.75}', detail: 'Comma-separated positional values' },
          { id: 'ci6', label: '6. Semicolon ;', detail: 'Ends statement' }
        ]
      },
      codeSnippet: `#include <stdio.h>

struct st_record {
    int weight;
    float height;
} student1 = {60, 180.75f}; // Global compile-time init (Page 10)

int main() {
    struct st_record student2 = {53, 170.60f}; // Local init (Page 10)
    printf("S1: %d kg, %.2f cm\\n", student1.weight, student1.height);
    printf("S2: %d kg, %.2f cm\\n", student2.weight, student2.height);
    return 0;
}`,
      lineByLineExplanation: [
        { line: '} student1 = {60, 180.75f};', explanation: 'Defines struct st_record AND initializes global student1.' },
        { line: 'struct st_record student2 = {53, 170.60f};', explanation: 'Uses the same tag inside main() for student2.' }
      ],
      expectedOutput: `S1: 60 kg, 180.75 cm
S2: 53 kg, 170.60 cm`,
      codingLab: {
        title: 'Global + Local Compile-Time Struct Initialization (Page 10)',
        challenge:
          'Define `struct st_record { int weight; float height; } s1 = {65, 175.50f};` globally, declare `struct st_record s2 = {70, 182.25f};` inside `main()`, and print `Avg weight: 67.5 | Avg height: 178.88`.',
        starterCode: `#include <stdio.h>

// Define struct st_record with global s1 = {65, 175.50f};

int main() {
    // Declare local s2 = {70, 182.25f};
    double avgW = (s1.weight + s2.weight) / 2.0;
    double avgH = (s1.height + s2.height) / 2.0;
    printf("Avg weight: %.1f | Avg height: %.2f\\n", avgW, avgH);
    return 0;
}`,
        expectedOutput: 'Avg weight: 67.5 | Avg height: 178.88',
        validationKeywords: ['struct st_record', 's1', 's2'],
        hints: ['struct st_record { int weight; float height; } s1 = {65, 175.50f}; and struct st_record s2 = {70, 182.25f};']
      },
      practiceQuestions: [
        {
          id: 'u5-t5-s1-q1',
          difficulty: 'Easy',
          question: 'In `struct { int weight; float height; } student = {60, 180.75};`, which member gets `180.75`?',
          options: ['weight', 'height', 'Both', 'Neither — needs = inside struct'],
          correctIndex: 1,
          hint: 'Values match declaration order 1-to-1!',
          explanation: '60 goes to 1st member (weight), and 180.75 goes to 2nd member (height).'
        },
        {
          id: 'u5-t5-s1-q2',
          difficulty: 'Medium',
          question: 'Which statement allows initializing variables BOTH outside `main()` AND inside `main()`?',
          options: [
            'Tagless anonymous struct',
            'Providing a structure tag name (`struct st_record`) on the template',
            'Initializing inside the template',
            'Using #include'
          ],
          correctIndex: 1,
          hint: 'See Page 10 student1 (global) and student2 (local)!',
          explanation: 'A tagged template lets both global and local variables reference `struct st_record`.'
        },
        {
          id: 'u5-t5-s1-q3',
          difficulty: 'Difficult',
          question: 'What happens if you accidentally swap order: `{180.75f, 60}` for `{ int weight; float height; }`?',
          options: [
            'C matches by decimal presence',
            '`weight` truncates `180.75` to integer `180`, and `height` becomes `60.0`!',
            'Compile error',
            'Swaps them automatically'
          ],
          correctIndex: 1,
          hint: 'In brace init `{a, b}`, C binds strictly by position!',
          explanation: 'Without C99 designated `.field = val`, C assigns strictly positionally and converts `180.75` -> `180` into int `weight`.'
        }
      ],
      pointsToRemember: [
        'Compile-time brace values map strictly 1-to-1 to template member order.',
        'Use a tag name when you need multiple variables across global/local scopes.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 5 • STAGE 2: The 4 Golden Rules & Partial Initialization Defaults (Page 11)
  // =========================================================================
  {
    id: 'c-u5-t5-s2',
    topicId: 'c-u5-t5',
    unitId: 'c-unit-5',
    courseId: 'c',
    stageNumber: 2,
    title: 'The 4 Rules of Structure Initialization & Partial Defaults (Page 11)',
    subtitle: 'Why Trailing Unspecified Fields Default to `0` or `\\0` (And Middle Skipping Fails!)',
    passingScorePercent: 60,
    xpReward: 115,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Leave Half the Fields Out of `{ ... }` — What Does C Fill Them With?!',
        scenario:
          'Suppose `struct Emp` has `(id, name[20], salary)` and you only know `id = 101`, writing `struct Emp e = {101};`. Does C fill `name` & `salary` with random garbage or clean defaults? Page 11 answers cleanly!',
        hookQuestion: 'In `{101}`, can you leave the FIRST member blank (`{, "Raj", 500}`) instead of the LAST members?!',
        missionGoal: 'Master all 4 compile-time initialization rules on Page 11 (no template init, order match, trailing partial init, `0`/`\\0` defaults) + C99 designated initializers.'
      },
      textbookNotes: {
        sectionRef: 'Unit-5: Structures • Rules for Initializing Structures (Page 11)',
        definition:
          'Partial initialization lets brace lists initialize leading members while setting all omitted **trailing** members to `0` (for int/float) or `\'\\0\'` (for char/strings).',
        keyPoints: [
          'Rule 1: Cannot initialize individual members inside the template (`{ int w = 5; };` -> illegal).',
          'Rule 2: Value order in `{ ... }` MUST match member order in the template.',
          'Rule 3: Partial init may omit ONLY **trailing** members at the end of the list (no `{, 500}`!).',
          'Rule 4 (Page 11 defaults): Omitted trailing members become **0** (`int`/`float`) and **\'\\0\'** (`char`/strings).'
        ]
      },
      learningObjectives: [
        'Apply all 4 textbook rules on compile-time structure initialization.',
        'Predict exact default values (0, 0.0, \'\\0\') on partial struct initializers.'
      ],
      terminology: [
        { term: 'Partial Initialization', definition: 'Initializing only the first few fields in { ... }, letting trailing fields auto-default to 0 / \\0.' },
        { term: 'Designated Initializer (C99)', definition: 'Modern `{ .height = 175.0f }` style allowing out-of-order initialization.' }
      ],
      explanation: `### Page 11 Rules in Action
Given \`struct Member { int id; char code; char tag[10]; float bal; };\`:
- \`struct Member m = {10};\`
  - \`m.id\` = \`10\`
  - \`m.code\` = **\`'\\0'\`**
  - \`m.tag\` = **\`""\`** (all \`'\\0'\`!)
  - \`m.bal\` = **\`0.0\`**
- **Pro Tip (Modern C99+):** Want ONLY \`.bal = 99.5f\` without typing earlier values? Write \`struct Member m = {.bal = 99.5f};\`! All other fields default to \`0\` / \`\\0\` cleanly!`,
      realLifeExample:
        'Filling the first 1–2 required lines on an online profile form leaves the optional bio (`""`) and bonus points (`0`) cleanly blank instead of random static!',
      visualDemo: {
        visualType: 'memory-boxes',
        title: 'Partial Init: `struct Student s = {101};`',
        caption: 'Trailing uninitialized slots receive clean 0 and \\0 defaults.',
        steps: [
          { label: 's.id (int)', detail: 'Explicitly initialized to 101.' },
          { label: 's.grade (char) & s.name[20]', detail: 'Automatically set to \'\\0\' (empty string "").' },
          { label: 's.gpa (float)', detail: 'Automatically zero-filled to 0.00!' }
        ]
      },
      gameConfig: {
        mode: 'matching',
        title: 'Match Each Partial Init Case to Its Exact Result (Page 11)',
        instructions: 'Apply the 4 rules from Page 11 to determine what each field receives.',
        pairs: [
          { id: 'pi1', left: 'Unspecified trailing `int` or `float`', right: 'Default value 0 (or 0.0)', explanation: 'Rule 4 Page 11: Zero for integer and floating point numbers.' },
          { id: 'pi2', left: 'Unspecified trailing `char` or `char[]`', right: "Default '\\0' (empty string)", explanation: "Rule 4 Page 11: '\\0' for characters and strings." },
          { id: 'pi3', left: '`struct S s = {, 5.5};` (omitting 1st member)', right: 'Syntax Error! Uninitialized fields must be at END', explanation: 'Rule 3: positional list cannot skip leading members.' },
          { id: 'pi4', left: '`struct S { int x = 1; };`', right: 'Compile Error! Cannot init inside template', explanation: 'Rule 1: template describes type shape only.' }
        ]
      },
      codeSnippet: `#include <stdio.h>

struct Profile {
    int id;
    char tier;
    char city[12];
    float balance;
};

int main() {
    struct Profile p1 = {101}; // Partial init: tier='\\0', city="", balance=0.0
    struct Profile p2 = {.balance = 250.50f}; // C99 designated: others=0/'\\0'

    printf("p1 -> id:%d city:[%s] bal:%.2f\\n", p1.id, p1.city, p1.balance);
    printf("p2 -> id:%d city:[%s] bal:%.2f\\n", p2.id, p2.city, p2.balance);
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'struct Profile p1 = {101};', explanation: 'Sets id=101 and defaults tier=\\0, city="", balance=0.00.' },
        { line: '{.balance = 250.50f}', explanation: 'C99 designated initializer jumps directly to .balance and defaults earlier fields to 0 / \\0.' }
      ],
      expectedOutput: `p1 -> id:101 city:[] bal:0.00
p2 -> id:0 city:[] bal:250.50`,
      codingLab: {
        title: 'Predict & Verify Partial Init Defaults (`0` and `\\0`)',
        challenge:
          'Partially initialize `struct Account { int id; char name[15]; float bal; } acc = {55};`, verify `acc.name[0] == \'\\0\'` is true (`1`), and print `ID:55 EmptyName:1 Bal:0.00`.',
        starterCode: `#include <stdio.h>

struct Account {
    int id;
    char name[15];
    float bal;
};

int main() {
    // Partially initialize acc with just {55}

    int isEmpty = (acc.name[0] == '\\0');
    printf("ID:%d EmptyName:%d Bal:%.2f\\n", acc.id, isEmpty, acc.bal);
    return 0;
}`,
        expectedOutput: 'ID:55 EmptyName:1 Bal:0.00',
        validationKeywords: ['acc = {55}', "acc.name[0] == '\\0'"],
        hints: ['struct Account acc = {55};']
      },
      practiceQuestions: [
        {
          id: 'u5-t5-s2-q1',
          difficulty: 'Easy',
          question: 'In partial structure initialization, what default value do omitted numeric fields (`int`, `float`) get?',
          options: ['-1', 'Unpredictable garbage', '0 (Zero)', 'NULL pointer'],
          correctIndex: 2,
          hint: 'See Rule 4 on Page 11!',
          explanation: 'Uninitialized trailing numeric members default to 0.'
        },
        {
          id: 'u5-t5-s2-q2',
          difficulty: 'Medium',
          question: 'What default value do omitted `char` or string members receive during partial compile-time initialization?',
          options: ["' ' (space)", "'\\0' (null character)", "'a'", 'Garbage'],
          correctIndex: 1,
          hint: 'See second bullet of Rule 4 on Page 11.',
          explanation: "Characters and string elements default to '\\0'."
        },
        {
          id: 'u5-t5-s2-q3',
          difficulty: 'Difficult',
          question: 'Which statement violates Rule 3 (positional partial initialization)?',
          options: [
            'struct rec { int a; float b; char c; } x = {10};',
            'struct rec x = {10, 2.5f};',
            'struct rec x = {, 2.5f, \'A\'};',
            'struct rec x = {0};'
          ],
          correctIndex: 2,
          hint: 'Where must uninitialized members sit when using positional braces?',
          explanation: 'In positional `{...}`, uninitialized members can ONLY appear at the end of the list, not at the front.'
        }
      ],
      pointsToRemember: [
        '4 Rules: No init inside template; strict order match; partial omission at END only; defaults are 0 and `\\0`.',
        'C99 `.field = val` designated initializers allow naming arbitrary fields cleanly.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 5 • STAGE 3: Spot the Pages 9–10 Initialization & PDF Typo Bugs
  // =========================================================================
  {
    id: 'c-u5-t5-s3',
    topicId: 'c-u5-t5',
    unitId: 'c-unit-5',
    courseId: 'c',
    stageNumber: 3,
    title: 'Debug Workshop: Catching Page 9–10 Struct Initialization Bugs',
    subtitle: 'Spot Duplicate Variable Declarations (`student` Twice!), Tag Typos & Post-Init Brace Errors',
    passingScorePercent: 60,
    xpReward: 115,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'If You Copy Page 10 Verbatim Into GCC, It Refuses to Compile — Here Is Why!',
        scenario:
          'Look closely at Page 10 of your PDF notes! It writes:\n`struct st record student = {160, 180.75};`\n`struct st record student = {253, 170.60};`\nNotice TWO bugs (`st record` space AND declaring `student` TWICE in the same scope)!',
        hookQuestion: 'Also, why does `struct rec s; s = {60, 180.75};` on TWO lines fail without a `(struct rec)` cast?!',
        missionGoal: 'Catch duplicate redeclarations, brace assignment traps, and template space errors confidently.'
      },
      textbookNotes: {
        sectionRef: 'Unit-5: Structures • Section 5.6 Bug Audit (Pages 9–10)',
        definition:
          'Brace lists `{ val1, val2 }` work only in variable declarations (or C99 compound literals `(struct Tag){ ... }`); two variables in the same scope cannot share the same name.',
        keyPoints: [
          'Bug 1 (Page 10): `struct st record` has an illegal space -> must be `st_record` (as Page 10 fixed in `student2`!).',
          'Bug 2 (Page 10): Declaring `student` twice in `main()` triggers `redeclaration of student` -> use `student1` and `student2`!',
          'Bug 3: `s = {60, 180.75};` on a separate line after declaration is a syntax error unless written `s = (struct st_record){60, 180.75};`.'
        ]
      },
      learningObjectives: [
        'Spot duplicate identifiers and invalid post-declaration brace assignments.',
        'Fix space-split structure tags consistently across declarations.'
      ],
      terminology: [
        { term: 'Redeclaration Error', definition: 'Declaring two variables with the same name (`student` twice) in the same block.' },
        { term: 'Compound Literal (C99)', definition: 'Syntax `(Type){val1, val2}` used to construct a struct value after declaration.' }
      ],
      explanation: `### 3 Quick Bug Patterns
1. **Redeclaration (Page 10 PDF bug):** Naming both variables \`student\` fails; always name distinct variables \`student1\`, \`student2\`.
2. **Tag inconsistency (Page 10 PDF bug):** Defining \`struct st record\` and later calling \`struct st_record\` fails — always use \`st_record\` everywhere!
3. **Brace list AFTER declaration:**
   - Wrong: \`struct S x; x = {1, 2};\`
   - Right: \`struct S x = {1, 2};\` *(or \`x = (struct S){1, 2};\` in C99)*!`,
      realLifeExample:
        'Calling two kids in the same row by the exact same ID `#student` confuses the attendance system; `#student1` and `#student2` keep them separate!',
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'Repairing Page 10 Snippet Step by Step',
        caption: 'Fix tag name + distinct variable names.',
        steps: [
          { label: 'Original PDF line', detail: 'struct st record student = {160, 180.75}; (x2!) -> 2 errors!' },
          { label: 'Clean C99 version', detail: 'struct st_record student1 = {160, 180.75f}; struct st_record student2 = {253, 170.60f};' }
        ]
      },
      gameConfig: {
        mode: 'mistake-finder',
        title: 'Spot the Struct Initialization Bug!',
        instructions: 'Find why each C snippet fails to compile.',
        challenges: [
          {
            id: 'ib-1',
            prompt: 'Why does line 2 fail here?',
            code: 'struct Pt { int x, y; } p;\np = {3, 4};',
            options: ['Missing semicolon', 'Bare `{3, 4}` is only allowed during declaration — assign members or use `(struct Pt){3, 4}`!', 'Pt needs typedef', 'x and y must float'],
            correctIndex: 1,
            explanation: 'In C, bare brace initializers cannot sit directly on the right side of a plain assignment statement later.'
          },
          {
            id: 'ib-2',
            prompt: 'Spot the Page 10 error:',
            code: 'struct st_record student = {160, 180.75};\nstruct st_record student = {253, 170.60};',
            options: ['180.75 too big', 'Redeclaration of variable `student` in the same scope!', 'Missing typedef', 'Cannot have 2 variables'],
            correctIndex: 1,
            explanation: 'Use `student1` and `student2` so variable names do not collide.'
          }
        ]
      },
      codeSnippet: `#include <stdio.h>

struct st_record {
    int weight;
    float height;
};

int main() {
    struct st_record student1 = {160, 180.75f};
    struct st_record student2 = {253, 170.60f};

    student1 = (struct st_record){62, 181.00f}; // C99 compound literal reassignment

    printf("S1: %d | S2: %d\\n", student1.weight, student2.weight);
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'student1 / student2', explanation: 'Distinct names avoid redeclaration errors.' },
        { line: '(struct st_record){62, 181.00f}', explanation: 'Valid C99 compound literal update after declaration.' }
      ],
      expectedOutput: 'S1: 62 | S2: 253',
      codingLab: {
        title: 'Repair Broken Page 10 Declarations & Reassign Cleanly',
        challenge:
          'Fix the broken starter code (tag name space, duplicate variable name, and post-declaration brace update) so it prints `S1: 65 (175.0) | S2: 72 (180.0)`.',
        starterCode: `#include <stdio.h>

// Fix tag name to st_record
struct st record {
    int weight;
    float height;
};

int main() {
    // Fix duplicate name -> student1 and student2
    struct st_record student = {60, 170.0f};
    struct st_record student = {72, 180.0f};

    // Update student1 cleanly (using member '.' or compound literal) to {65, 175.0f}

    printf("S1: %d (%.1f) | S2: %d (%.1f)\\n",
           student1.weight, student1.height, student2.weight, student2.height);
    return 0;
}`,
        expectedOutput: 'S1: 65 (175.0) | S2: 72 (180.0)',
        validationKeywords: ['struct st_record', 'student1', 'student2'],
        hints: ['Use `struct st_record`, declare `student1` and `student2`, and set `student1.weight = 65; student1.height = 175.0f;` (or `(struct st_record){65, 175.0f}`).']
      },
      practiceQuestions: [
        {
          id: 'u5-t5-s3-q1',
          difficulty: 'Easy',
          question: 'Why does writing `struct st_record student = {160, 180};` followed immediately by `struct st_record student = {253, 170};` fail?',
          options: [
            'Height cannot differ',
            'Redeclaration error: two variables in the same scope cannot share the exact name `student`',
            'Must use floats only',
            'Arrays needed'
          ],
          correctIndex: 1,
          hint: 'Check variable names on both lines!',
          explanation: 'Rename them to `student1` and `student2`.'
        },
        {
          id: 'u5-t5-s3-q2',
          difficulty: 'Medium',
          question: 'Given `struct Box b;`, why does `b = {10, 20};` fail on the next line?',
          options: [
            'Box cannot hold 2 ints',
            'Raw `{10, 20}` brace lists only work at initialization, not in standalone assignment',
            'Missing typedef',
            'Needs strcmp()'
          ],
          correctIndex: 1,
          hint: 'Difference between initialization `b = {...}` at declaration vs assignment later.',
          explanation: 'Assign members individually (`b.w = 10;`) or use a C99 compound literal `(struct Box){10, 20}`.'
        },
        {
          id: 'u5-t5-s3-q3',
          difficulty: 'Difficult',
          question: 'Which statement cleanly overwrites all fields of an already-declared `struct Pt p;` in C99+?',
          options: [
            'p = {4, 5};',
            'p = (struct Pt){4, 5};',
            'struct p = {4, 5};',
            'strcpy(p, {4, 5});'
          ],
          correctIndex: 1,
          hint: 'Look at C99 compound literal syntax with `(TypeName){...}`!',
          explanation: 'Casting `{4, 5}` with `(struct Pt)` creates an unnamed struct value assigned into `p`.'
        }
      ],
      pointsToRemember: [
        'Use distinct variable names (`student1`, `student2`) and consistent tag identifiers (`st_record`).',
        'Bare `{...}` brace lists belong strictly to initialization unless cast as C99 compound literal `(struct Tag){...}`.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 5 • STAGE 4: Array of Structures (`struct Book list[3];`)
  // =========================================================================
  {
    id: 'c-u5-t5-s4',
    topicId: 'c-u5-t5',
    unitId: 'c-unit-5',
    courseId: 'c',
    stageNumber: 4,
    title: 'Array of Structures: Storing 50 Students or 100 Books Cleanly!',
    subtitle: 'Unite Unit 4 Arrays + Unit 5 Structures: `stu[i].name` and `stu[i].marks`',
    passingScorePercent: 60,
    xpReward: 120,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'What If Your Library Has 100 Books Instead of Just `book1`, `book2`, `book3`?!',
        scenario:
          'You would NEVER write `book1, book2, ..., book100` by hand! Combine **Unit 4 (Arrays)** + **Unit 5 (Structures)** into an **Array of Structures**: `struct book_bank books[100];` — then loop `i = 0 .. n - 1` cleanly!',
        hookQuestion: 'For `struct book_bank books[3];`, where does `[i]` sit relative to `.pages` — `books.[i]pages` or `books[i].pages`?!',
        missionGoal: 'Declare, initialize, and loop over an array of structures cleanly using `arr[i].member` syntax.'
      },
      textbookNotes: {
        sectionRef: 'Unit-5: Structures • Array of Structures Integration',
        definition:
          'An array of structures stores multiple records of identical struct type contiguously in RAM (`struct Student list[N];`), with individual fields accessed via `list[i].member`.',
        keyPoints: [
          'Always index the array FIRST, then apply dot `.`: `books[i].price`!',
          'Initialize with nested row braces: `{{ "A", 100 }, { "B", 200 }}`.',
          'For string member input in a loop: `scanf("%s %d", s[i].name, &s[i].roll);`.'
        ]
      },
      learningObjectives: [
        'Declare and initialize multi-record arrays of structures.',
        'Process all records cleanly inside a `for` loop using `list[i].member`.'
      ],
      terminology: [
        { term: 'Array of Structures', definition: 'A fixed-size list where every array element is a complete structure variable.' }
      ],
      explanation: `### Why Arrays + Structures Are Best Friends!
1. \`list[i]\` selects the **i-th structure record**.
2. \`.member\` selects **that record's field** inside \`list[i]\`!
Together: **\`list[i].marks\`**! And if a structure contains a string \`name[20]\`, **\`list[i].name[0]\`** reads the 1st letter of student \`i\`'s name!`,
      realLifeExample:
        'A classroom attendance sheet has Row 0 = Student 0 (`Name, Roll, Marks`), Row 1 = Student 1... — one single array of structures holds the entire class roster!',
      visualDemo: {
        visualType: 'memory-boxes',
        title: 'Inside `Student cls[3]` Row by Row',
        caption: 'Select row [i] with array index, then column with dot (.).',
        steps: [
          { label: 'cls[0]', detail: 'cls[0].name = "Asha" | cls[0].marks = 88' },
          { label: 'cls[1]', detail: 'cls[1].name = "Rohan" | cls[1].marks = 95' },
          { label: 'cls[2]', detail: 'cls[2].name = "Meera" | cls[2].marks = 79' }
        ]
      },
      gameConfig: {
        mode: 'predict-output',
        title: 'Trace Array of Structures Expressions!',
        instructions: 'Follow `arr[i].field` indexing carefully!',
        challenges: [
          {
            id: 'aos-1',
            prompt: 'What does `b[1].pages + b[2].pages` print?',
            code: 'struct B { char t[10]; int pages; };\nstruct B b[3] = {{"X", 100}, {"Y", 250}, {"Z", 150}};\nprintf("%d", b[1].pages + b[2].pages);',
            options: ['350', '400', '250', '500'],
            correctIndex: 1,
            explanation: 'b[1] is {"Y", 250} and b[2] is {"Z", 150} -> 250 + 150 = 400!'
          },
          {
            id: 'aos-2',
            prompt: 'Which expression accesses the FIRST character of student 1\'s name in `stu[3]`?',
            code: 'struct S { char name[15]; } stu[3] = {{"Anil"}, {"Bina"}, {"Chetan"}};',
            options: ['stu.name[1]', 'stu[1].name[0]', 'stu[0].name[1]', 'name.stu[1]'],
            correctIndex: 1,
            explanation: 'stu[1] selects "Bina"; .name[0] gets \'B\'!'
          }
        ]
      },
      codeSnippet: `#include <stdio.h>

typedef struct {
    char name[15];
    int marks;
} Student;

int main() {
    Student cls[3] = {{"Asha", 88}, {"Rohan", 95}, {"Meera", 79}};
    int total = 0;

    for (int i = 0; i < 3; i++) {
        total += cls[i].marks;
    }
    printf("Class Total: %d | Avg: %.1f\\n", total, total / 3.0);
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'Student cls[3] = { ... };', explanation: 'Creates 3 contiguous Student structures.' },
        { line: 'cls[i].marks', explanation: 'Accesses marks member on record index i.' }
      ],
      expectedOutput: 'Class Total: 262 | Avg: 87.3',
      codingLab: {
        title: 'Calculate Inventory Stock Value Across an Array of Structs',
        challenge:
          'Loop through `struct Inv items[3] = {{"Pen", 10, 5.0f}, {"Book", 4, 50.0f}, {"Bag", 2, 300.0f}};` computing `sum += items[i].qty * items[i].price` -> print `Inventory Worth: 850.00`.',
        starterCode: `#include <stdio.h>

struct Inv {
    char name[15];
    int qty;
    float price;
};

int main() {
    struct Inv items[3] = {
        {"Pen", 10, 5.0f},
        {"Book", 4, 50.0f},
        {"Bag", 2, 300.0f}
    };
    float total = 0.0f;

    // Loop i = 0..2 adding items[i].qty * items[i].price to total

    printf("Inventory Worth: %.2f\\n", total);
    return 0;
}`,
        expectedOutput: 'Inventory Worth: 850.00',
        validationKeywords: ['items[i].qty', 'items[i].price'],
        hints: ['for (int i = 0; i < 3; i++) total += items[i].qty * items[i].price;']
      },
      practiceQuestions: [
        {
          id: 'u5-t5-s4-q1',
          difficulty: 'Easy',
          question: 'Which syntax accesses `price` of the 4th book inside `struct book_bank lib[10];`?',
          options: ['lib.price[3]', 'lib[3].price', 'lib[4].price', 'lib(3).price'],
          correctIndex: 1,
          hint: '0-based index of the 4th element is [3], followed by `.price`.',
          explanation: 'Select the 4th struct with `lib[3]` and its member with `.price`.'
        },
        {
          id: 'u5-t5-s4-q2',
          difficulty: 'Medium',
          question: 'When calling `scanf()` inside a `for` loop for `struct Student s[5];`, which call is valid?',
          options: [
            'scanf("%s %d", &s[i].name, s[i].roll);',
            'scanf("%s %d", s[i].name, &s[i].roll);',
            'scanf("%s %d", s.name[i], &s.roll[i]);',
            'scanf("%s", &s[i]);'
          ],
          correctIndex: 1,
          hint: 'Apply `&` ONLY to scalar int `roll`, not string `name`!',
          explanation: 's[i].name decays to pointer; &s[i].roll passes the address of roll in struct i.'
        },
        {
          id: 'u5-t5-s4-q3',
          difficulty: 'Difficult',
          question: 'If `Student cls[3] = {{"Asha", 88}, {"Rohan"}};` uses partial init inside an array of structs, what are `cls[1].marks` and `cls[2].marks`?',
          options: ['Garbage values', 'Both automatically default to 0!', 'Compile error', '88 and 88'],
          correctIndex: 1,
          hint: 'Apply Page 11 Rule 4 to trailing struct fields AND trailing array entries!',
          explanation: 'Any trailing omitted struct fields and omitted trailing array structs zero/null-initialize cleanly.'
        }
      ],
      pointsToRemember: [
        'Index the array first, then apply `.member`: `list[i].field`.',
        'For `char[]` inside `list[i]`, access the k-th character via `list[i].name[k]`.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 5 • STAGE 5: Finding Max/Min & Sorting Arrays of Structures
  // =========================================================================
  {
    id: 'c-u5-t5-s5',
    topicId: 'c-u5-t5',
    unitId: 'c-unit-5',
    courseId: 'c',
    stageNumber: 5,
    title: 'Searching & Sorting Records Inside an Array of Structures',
    subtitle: 'Find the Top Scorer / Cheapest Book & Swap Whole Structs in One 3-Line Helper!',
    passingScorePercent: 60,
    xpReward: 125,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Sort Books by Price Without Losing Which Title Matches Which Price!',
        scenario:
          'Remember how painful sorting parallel arrays (`titles[]`, `prices[]`) would be? With an **Array of Structures**, swapping `Book temp = b[j]; b[j] = b[j + 1]; b[j + 1] = temp;` moves Title, Author, Pages, AND Price together in sync automatically!',
        hookQuestion: 'Why does swapping `b[j]` and `b[j + 1]` take just THREE `=` lines instead of calling `strcpy()` manually?!',
        missionGoal: 'Find highest/lowest records in struct arrays (`maxIdx`) and sort struct arrays cleanly via whole-struct swap.'
      },
      textbookNotes: {
        sectionRef: 'Unit-5: Structures • Searching & Sorting Struct Collections',
        definition:
          'Finding extremums (`maxIdx`) or sorting (`Bubble`/`Selection`) over struct arrays compares target members (`s[i].marks > s[maxIdx].marks`) and swaps whole struct slots via `temp = s[j];`.',
        keyPoints: [
          'Champion pattern: start `int maxIdx = 0;`, scan `i = 1 .. n - 1`, update `if (s[i].marks > s[maxIdx].marks) maxIdx = i;`.',
          'Sorting by `price`: compare `b[j].price > b[j + 1].price`, swap WHOLE structs `b[j]` and `b[j + 1]` via `Book temp;`!',
          'Even string members (`char title[20]`) move automatically during `Book temp = b[j];`!'
        ]
      },
      learningObjectives: [
        'Locate top/minimum records in struct arrays using an index champion.',
        'Sort struct arrays by numeric or string members using whole-struct swaps.'
      ],
      terminology: [
        { term: 'Whole-Struct Swap', definition: 'Exchanging two records `a[i]` and `a[j]` via `StructType temp` so all fields stay synchronized.' }
      ],
      explanation: `### Why Sorting Structs Beats Parallel Arrays Every Time!
\`\`\`c
if (b[j].price > b[j + 1].price) {
    struct Book temp = b[j];
    b[j] = b[j + 1];
    b[j + 1] = temp;
}
\`\`\`
Notice you did NOT have to remember to swap \`title\`, \`author\`, and \`pages\` separately — whole-struct assignment keeps every record's fields glued together!`,
      realLifeExample:
        'Clicking "Sort by Price: Low to High" on an e-commerce store — every card moves with its title, image, rating, and price still attached together!',
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'Finding Top Scorer (`maxIdx`) in `Student cls[3]`',
        caption: 'Start champion at index 0, update whenever higher marks appear.',
        steps: [
          { label: 'Start: maxIdx = 0', detail: 'Asha (88) is current champion.' },
          { label: 'i = 1: Rohan (95) > 88', detail: 'New champion! maxIdx becomes 1.' },
          { label: 'i = 2: Meera (79) < 95', detail: 'maxIdx stays 1 -> Top scorer is cls[1] ("Rohan")!' }
        ]
      },
      gameConfig: {
        mode: 'sequence',
        title: 'Order Steps to Swap Two Records in `struct Book list[]`',
        instructions: 'Put the 3-step Bubble Sort swap inside `if (list[j].price > list[j+1].price)` in order.',
        sequenceItems: [
          { id: 'sw1', label: 'struct Book temp = list[j];', detail: 'Save record j (all fields) into temp' },
          { id: 'sw2', label: 'list[j] = list[j + 1];', detail: 'Move cheaper record left' },
          { id: 'sw3', label: 'list[j + 1] = temp;', detail: 'Place saved record right' }
        ]
      },
      codeSnippet: `#include <stdio.h>

typedef struct {
    char title[20];
    float price;
} Book;

int main() {
    Book lib[3] = {{"C", 300.0f}, {"DSA", 150.0f}, {"OS", 220.0f}};
    int n = 3;

    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - 1 - i; j++) {
            if (lib[j].price > lib[j + 1].price) {
                Book temp = lib[j];
                lib[j] = lib[j + 1];
                lib[j + 1] = temp;
            }
        }
    }
    printf("Cheapest: %s (%.2f)\\n", lib[0].title, lib[0].price);
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'if (lib[j].price > lib[j + 1].price)', explanation: 'Orders records ascending by .price.' },
        { line: 'Book temp = lib[j]; ...', explanation: 'Swaps both title and price cleanly without losing sync.' }
      ],
      expectedOutput: 'Cheapest: DSA (150.00)',
      codingLab: {
        title: 'Find Highest-Marks Student (`maxIdx`) Across `cls[4]`',
        challenge:
          'Complete the `maxIdx` scan on `Student cls[4] = {{"Om", 76}, {"Diya", 94}, {"Kabir", 88}, {"Sara", 91}};` and print `Top: Diya (94)`.',
        starterCode: `#include <stdio.h>

typedef struct {
    char name[15];
    int marks;
} Student;

int main() {
    Student cls[4] = {{"Om", 76}, {"Diya", 94}, {"Kabir", 88}, {"Sara", 91}};
    int maxIdx = 0;

    // Loop i = 1..3 updating maxIdx if cls[i].marks > cls[maxIdx].marks

    printf("Top: %s (%d)\\n", cls[maxIdx].name, cls[maxIdx].marks);
    return 0;
}`,
        expectedOutput: 'Top: Diya (94)',
        validationKeywords: ['cls[i].marks > cls[maxIdx].marks', 'maxIdx = i'],
        hints: ['for (int i = 1; i < 4; i++) { if (cls[i].marks > cls[maxIdx].marks) maxIdx = i; }']
      },
      practiceQuestions: [
        {
          id: 'u5-t5-s5-q1',
          difficulty: 'Easy',
          question: 'When scanning `Student cls[N]` for the highest marks, what should `maxIdx` be initialized to?',
          options: ['100', '-1', '0 (index of first student)', 'N'],
          correctIndex: 2,
          hint: 'Compare every remaining record i = 1..N-1 against record 0!',
          explanation: 'Starting maxIdx = 0 works safely even if all marks are 0 or negative.'
        },
        {
          id: 'u5-t5-s5-q2',
          difficulty: 'Medium',
          question: 'Why does `Book temp = lib[j]; lib[j] = lib[j + 1]; lib[j + 1] = temp;` NOT need `strcpy()` for `title`?',
          options: [
            'Because titles are pointers',
            'Whole-struct `=` copies ALL members (including internal `char title[]`) automatically!',
            'C ignores title during swaps',
            'Needs #define'
          ],
          correctIndex: 1,
          hint: 'Recall Section 5.5 whole-structure assignment!',
          explanation: 'Assigning structs copies every member byte inside the struct cleanly.'
        },
        {
          id: 'u5-t5-s5-q3',
          difficulty: 'Difficult',
          question: 'How would you sort `Book lib[N]` alphabetically by `title` instead of `price`?',
          options: [
            'if (lib[j].title > lib[j+1].title)',
            'if (strcmp(lib[j].title, lib[j + 1].title) > 0) then swap whole Book structs',
            'Swap only lib[j].price',
            'Impossible in C'
          ],
          correctIndex: 1,
          hint: 'Combine Unit 4 `strcmp()` with Unit 5 whole-struct swap!',
          explanation: 'Compare string members via `strcmp(...) > 0`, then swap whole structs.'
        }
      ],
      pointsToRemember: [
        'Use `int maxIdx = 0;` to locate max/min records across struct arrays.',
        'Sort struct arrays cleanly using member comparison + whole-struct 3-step swap.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 5 • STAGE 6: Unit 5 Capstone — Complete Student / Book Registry
  // =========================================================================
  {
    id: 'c-u5-t5-s6',
    topicId: 'c-u5-t5',
    unitId: 'c-unit-5',
    courseId: 'c',
    stageNumber: 6,
    title: 'Unit 5 Capstone: Student & Personal Registry (`typedef` + Partial Init + Struct Helper)',
    subtitle: 'Bring ALL of Unit 5 Together: Templates, Typedef, Dot Access, Partial Defaults & Struct Return',
    passingScorePercent: 60,
    xpReward: 150,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Final Boss Challenge: Master Every Corner of Unit-5 Structures!',
        scenario:
          'Put all 5 topics of **Unit-5: Structures** together in one real program: `typedef struct` for a Student Record, partial initialization (`0`/`\\0` defaults), updating missing text via `strcpy()`, passing an array of structs to `findTop(Student list[], int n)` returning the winning `Student` struct, and verifying equality!',
        hookQuestion: 'When `findTop(cls, 3)` returns a whole `Student` struct by value, what prints cleanly back inside `main()`?!',
        missionGoal: 'Synthesize templates, `typedef`, dot access, partial init defaults, `strcpy`, arrays of structs, and returning a whole struct.'
      },
      textbookNotes: {
        sectionRef: 'Unit-5: Structures • Complete Unit 5 Capstone (Pages 1–11)',
        definition:
          'Production C data structures combine `typedef struct`, arrays of structs, safe partial initialization defaults (`0`/`\\0`), `<string.h>` member updates, and struct-returning functions.',
        keyPoints: [
          '1. Define clean template via `typedef struct ... Alias;`.',
          '2. Initialize partial fields (`0` / `\\0`) and populate text safely via `strcpy()`.',
          '3. Process arrays of structs (`list[i].member`) and return a full struct result from helper functions!'
        ]
      },
      learningObjectives: [
        'Write modular functions returning whole `typedef` structures from struct arrays.',
        'Demonstrate complete fluency across Sections 5.1 through 5.6.'
      ],
      terminology: [
        { term: 'Unit 5 Mastery', definition: 'Full fluency across structure templates, declarations, typedef, dot access, whole-struct copy/return, and compile-time initialization.' }
      ],
      explanation: `### Unit 5 Complete Victory Checklist
1. **Why Structures (5.1):** Pack mixed types (\`char[]\`, \`int\`, \`float\`) under one record name.
2. **Declarations (5.2):** Template = blueprint (0 variable bytes); variables allocate independent RAM copies.
3. **Typedef & Functions (5.3):** Clean aliases (\`typedef struct { ... } Student;\`), pass/return whole structs cleanly.
4. **Members & Whole Structs (5.4–5.5):** Dot \`.\` links \`var.member\`; \`strcpy()\` for strings; \`s2 = s1\` works while \`s1 == s2\` is invalid!
5. **Initialization & Arrays (5.6):** No template defaults; match order; trailing fields default to \`0\` / \`'\\0'\`; loop cleanly over \`list[i].member\`!`,
      realLifeExample:
        'Congratulations — every real C system (file headers, student portals, game entities, OS process tables, and Unit 6 Linked Lists!) is built directly on top of these exact `struct` skills!',
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'Capstone Data Flow: Array -> findTop() -> Whole Struct Return',
        caption: 'findTop scans Student list[] and returns winner by value.',
        steps: [
          { label: 'Partial Init + strcpy', detail: 'list[1] = {"", 102} -> score=0.0f initially, then strcpy updates name.' },
          { label: 'findTop(list, 3)', detail: 'Finds highest marks index and executes `return list[maxIdx];`!' }
        ]
      },
      gameConfig: {
        mode: 'matching',
        title: 'Unit 5 Complete Final Review Matcher',
        instructions: 'Match every Unit 5 rule to its exact takeaway!',
        pairs: [
          { id: 'f1', left: 'Template `struct book_bank { ... };`', right: 'Blueprint only (must end with semicolon ;)', explanation: 'Section 5.1.1' },
          { id: 'f2', left: 'Tagless `struct { ... } a;`', right: 'Cannot reference type anywhere else later', explanation: 'Section 5.2' },
          { id: 'f3', left: '`typedef struct { ... } Book;`', right: 'Book is a type alias, not a variable', explanation: 'Section 5.3' },
          { id: 'f4', left: 'Omitted trailing fields in `{60}`', right: 'Auto default to 0 (numbers) or \\0 (strings)', explanation: 'Section 5.6 Rule 4' }
        ]
      },
      codeSnippet: `#include <stdio.h>
#include <string.h>

typedef struct {
    int roll;
    char name[20];
    float marks;
} Student;

Student findTop(Student list[], int n) {
    int maxIdx = 0;
    for (int i = 1; i < n; i++) {
        if (list[i].marks > list[maxIdx].marks) maxIdx = i;
    }
    return list[maxIdx]; // Returns whole winning struct!
}

int main() {
    Student cls[3] = {
        {101, "Aarav", 84.5f},
        {102}, // Partial init -> name="", marks=0.0f
        {103, "Riya", 93.0f}
    };
    strcpy(cls[1].name, "Kabir");
    cls[1].marks = 89.0f;

    Student winner = findTop(cls, 3);
    printf("Winner: #%d %s (%.1f)\\n", winner.roll, winner.name, winner.marks);
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'return list[maxIdx];', explanation: 'Returns the entire winning Student struct by value.' },
        { line: 'strcpy(cls[1].name, "Kabir");', explanation: 'Updates char[] member inside array-of-struct element cleanly.' }
      ],
      expectedOutput: 'Winner: #103 Riya (93.0)',
      codingLab: {
        title: 'Unit 5 Capstone: Write `findTop()` Returning Winning `Student` Struct',
        challenge:
          'Complete `findTop(Student list[], int n)` so it returns the highest-`marks` `Student` record from `cls[3]`, printing `Topper: #202 Tara (96.5)`.',
        starterCode: `#include <stdio.h>
#include <string.h>

typedef struct {
    int roll;
    char name[20];
    float marks;
} Student;

// Write Student findTop(Student list[], int n) returning the Student with highest marks

int main() {
    Student cls[3] = {
        {201, "Dev", 88.0f},
        {202},
        {203, "Nila", 91.5f}
    };
    strcpy(cls[1].name, "Tara");
    cls[1].marks = 96.5f;

    Student top = findTop(cls, 3);
    printf("Topper: #%d %s (%.1f)\\n", top.roll, top.name, top.marks);
    return 0;
}`,
        expectedOutput: 'Topper: #202 Tara (96.5)',
        validationKeywords: ['Student findTop', 'list[i].marks', 'return list[maxIdx]'],
        hints: ['int maxIdx = 0; for (int i = 1; i < n; i++) if (list[i].marks > list[maxIdx].marks) maxIdx = i; return list[maxIdx];']
      },
      practiceQuestions: [
        {
          id: 'u5-t5-s6-q1',
          difficulty: 'Easy',
          question: 'Which operator accesses `roll` on the returned `Student top` variable?',
          options: ['top->roll', 'top.roll', 'roll(top)', 'top[roll]'],
          correctIndex: 1,
          hint: 'Standard value struct variable uses dot `.`.',
          explanation: 'Use dot operator (`top.roll`) on structure value variables.'
        },
        {
          id: 'u5-t5-s6-q2',
          difficulty: 'Medium',
          question: 'Before calling `strcpy(cls[1].name, "Tara")`, what did `cls[1].name[0]` hold from `{202}` partial initialization?',
          options: ['Random garbage', "'\\0' (null character)", "'2'", 'Compile error'],
          correctIndex: 1,
          hint: 'Apply Section 5.6 Rule 4 to `cls[1]`!',
          explanation: 'Partial initialization sets all omitted trailing char/string elements cleanly to \\0.'
        },
        {
          id: 'u5-t5-s6-q3',
          difficulty: 'Difficult',
          question: 'Why does `Student top = findTop(cls, 3);` work smoothly in C?',
          options: [
            'Because top is global',
            'Functions can accept arrays of structs and return a complete struct variable (including its char name[20]) by value!',
            'Only pointers can be returned',
            'Because marks is float'
          ],
          correctIndex: 1,
          hint: 'Combine Sections 5.3 and 5.5!',
          explanation: 'C supports returning whole structures by value, copying every member back cleanly to the caller.'
        }
      ],
      pointsToRemember: [
        'Combine `typedef struct`, dot `.` access, `strcpy()`, partial defaults, and struct-returning helpers cleanly.',
        'Every Unit 5 rule prepares you directly for Linked Lists, Trees, and Dynamic Pointers!'
      ]
    }
  }
];
