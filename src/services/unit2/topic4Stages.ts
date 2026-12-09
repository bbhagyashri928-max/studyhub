import { Stage } from '@/types';

const NOW = '2026-12-09T00:00:00Z';

export const topic4Stages: Stage[] = [
  // =========================================================================
  // TOPIC 4 • STAGE 1: The sizeof Operator (Bytes in Memory)
  // =========================================================================
  {
    id: 'c-u2-t4-s1',
    topicId: 'c-u2-t4',
    unitId: 'c-unit-2',
    courseId: 'c',
    stageNumber: 1,
    title: 'The sizeof Operator (Checking Byte Size)',
    subtitle: 'Is sizeof a Function or an Operator? Finding Sizes of Types, Variables & Constants',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Looks Like a Function, Actually an Operator!',
        scenario:
          'When you write `sizeof(int)` or `sizeof x`, C tells you how many **bytes** of RAM something takes. Surprise: `sizeof` is NOT a library function — it is a compile-time **operator**!',
        hookQuestion: 'What does `sizeof(\'A\')` print vs `sizeof(10)` vs `sizeof(235L)`?',
        missionGoal:
          'Measure sizes of types, variables, constants, and expressions using sizeof without falling for compile-time traps.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-II • Special Operators: sizeof (Pages 9–10)',
        definition:
          'sizeof is a compile-time unary operator that returns the memory size in bytes occupied by a variable, data type, constant, or expression.',
        keyPoints: [
          'Works on data types (sizeof(int)), variables (sizeof x), literals (sizeof(235L)), and arrays (sizeof arr).',
          'Used to make code portable across 16-bit/32-bit/64-bit machines, find array size, and allocate dynamic memory (malloc).',
          'SURPRISE RULE: sizeof does NOT execute expressions inside it! In sizeof(++a), ++a NEVER runs!'
        ]
      },
      learningObjectives: [
        'Use sizeof cleanly on types, variables, and literals like 235L or 3.5.',
        'Explain why char is always 1 byte while int is typically 4 bytes on modern 32/64-bit PCs.',
        'Predict that expressions inside sizeof(++a) are NOT evaluated at runtime.'
      ],
      terminology: [
        { term: 'sizeof', definition: 'Compile-time unary operator returning byte count (print with %zu in modern C!).' },
        { term: 'Compile-Time Evaluation', definition: 'Compiler replaces sizeof(x) with a constant byte number before running the program — so runtime updates inside sizeof(++x) never execute!' }
      ],
      explanation: `Even though \`sizeof(int)\` looks like a function call, \`sizeof\` is built straight into the C language as an **operator**!

### 1. Three Things You Can Measure with \`sizeof\`
1. **A Data Type** (parentheses REQUIRED): \`sizeof(int)\`, \`sizeof(char)\`, \`sizeof(double)\`.
2. **A Variable or Array** (parentheses optional, good habit): \`sizeof(a)\` or \`sizeof a\`.
3. **A Constant Literal** (from PDF Page 10): \`sizeof(235L)\` (long int), \`sizeof(3.14)\` (double = 8 bytes), \`sizeof('A')\` (note: in C, char constant \`'A'\` has type \`int\`, so \`sizeof('A')\` is \`4\` bytes while \`sizeof(char)\` is \`1\`!).

### 2. Why Does \`sizeof(++a)\` NOT Change \`a\`?!
Because the compiler only looks at the **data type** of \`++a\` (which is \`int\`) to fill in \`4\` at compile time — it NEVER actually runs \`++a\` when the program runs!

### 3. Tip for \`printf\`
Print \`sizeof(...)\` cleanly using **\`%zu\`** (the official specifier for \`size_t\`).`,
      realLifeExample:
        'To find how many elements sit in `int arr[] = {10, 20, 30, 40};`, C programmers always write `sizeof(arr) / sizeof(arr[0])` = 16 / 4 = 4 elements!',
      comparisonTables: [
        {
          title: 'Typical 64-bit GCC Sizes (Print with %zu)',
          headers: ['Expression', 'What It Checks', 'Typical Output (Bytes)'],
          rows: [
            ['sizeof(char)', 'Single char type', '1 byte (ALWAYS 1 in C)'],
            ['sizeof(int)', 'Standard integer', '4 bytes'],
            ['sizeof(float)', 'Single decimal float', '4 bytes'],
            ['sizeof(double)', 'Double-precision float', '8 bytes'],
            ['sizeof(3.14)', 'Double literal (no f suffix)', '8 bytes'],
            ['sizeof(3.14f)', 'Float literal (with f suffix)', '4 bytes']
          ]
        }
      ],
      visualDemo: {
        visualType: 'memory-boxes',
        title: 'How Compiler Resolves sizeof(a) & sizeof(double)',
        caption: 'Counts exact RAM boxes reserved.',
        steps: [
          { label: 'char ch', detail: '1 byte box -> sizeof(ch) = 1' },
          { label: 'int n', detail: '4 byte boxes -> sizeof(n) = 4' },
          { label: 'double d', detail: '8 byte boxes -> sizeof(d) = 8' }
        ]
      },
      gameConfig: {
        mode: 'predict-output',
        title: 'Catch the sizeof Surprises!',
        instructions: 'Remember compile-time evaluation and literal types!',
        challenges: [
          {
            id: 'sz-1',
            prompt: 'Check the hidden unevaluated operand rule:',
            code: 'int x = 5;\nprintf("%zu %d", sizeof(++x), x);',
            options: ['4 6', '4 5', '5 6', 'Compile Error'],
            correctIndex: 1,
            explanation: 'sizeof(++x) determines type (int -> 4 bytes) at compile time and NEVER executes ++x! So x remains 5.'
          },
          {
            id: 'sz-2',
            prompt: 'Compare 3.14 vs 3.14f in sizeof:',
            code: 'printf("%zu %zu", sizeof(3.14f), sizeof(3.14));',
            options: ['4 4', '4 8', '8 8', '8 4'],
            correctIndex: 1,
            explanation: 'Decimal literals like 3.14 default to double (8 bytes), whereas 3.14f is explicitly float (4 bytes).'
          },
          {
            id: 'sz-3',
            prompt: 'Compute array length using sizeof:',
            code: 'int scores[5] = {10, 20, 30, 40, 50};\nprintf("%zu", sizeof(scores) / sizeof(scores[0]));',
            options: ['20', '4', '5', '1'],
            correctIndex: 2,
            explanation: '20 total bytes divided by 4 bytes per element = 5 elements!'
          }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int a = 10;
    float b = 2.5f;
    char c = 'Z';

    printf("char   : %zu byte\\n", sizeof(c));
    printf("int    : %zu bytes\\n", sizeof(a));
    printf("float  : %zu bytes\\n", sizeof(b));
    printf("double : %zu bytes\\n", sizeof(double));
    printf("literal 235L: %zu bytes\\n", sizeof(235L));
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'printf("char   : %zu byte\\n", sizeof(c));', explanation: 'Variable c is type char -> always 1 byte.' },
        { line: 'printf("double : %zu bytes\\n", sizeof(double));', explanation: 'Data type names require parentheses around double.' },
        { line: 'printf("literal 235L: %zu bytes\\n", sizeof(235L));', explanation: 'Matches PDF Page 10 example measuring a long constant.' }
      ],
      expectedOutput: 'char   : 1 byte\nint    : 4 bytes\nfloat  : 4 bytes\ndouble : 8 bytes\nliteral 235L: 8 bytes',
      codingLab: {
        title: 'Calculate Array Element Count Automatically Using sizeof',
        challenge:
          'Given `int marks[] = {80, 90, 75, 88, 95, 70};`, compute `count = sizeof(marks) / sizeof(marks[0]);` and print `Count: 6`.',
        starterCode: `#include <stdio.h>

int main() {
    int marks[] = {80, 90, 75, 88, 95, 70};
    int count = 0; // Replace using sizeof

    printf("Count: %d\\n", count);
    return 0;
}`,
        expectedOutput: 'Count: 6',
        validationKeywords: ['sizeof'],
        hints: [
          'Total array bytes = sizeof(marks). One element size = sizeof(marks[0]).',
          'Divide them: int count = sizeof(marks) / sizeof(marks[0]);'
        ]
      },
      practiceQuestions: [
        {
          id: 'u2-t4-s1-q1',
          difficulty: 'Easy',
          question: 'What is sizeof in C?',
          options: ['A standard library math function', 'A compile-time unary operator', 'A preprocessor macro', 'A header file'],
          correctIndex: 1,
          hint: 'It appears in the 8 C operator categories under Special Operators.',
          explanation: 'sizeof is a built-in C keyword and unary operator, not a runtime function.'
        },
        {
          id: 'u2-t4-s1-q2',
          difficulty: 'Medium',
          question: 'If x = 10, what is x after int b = sizeof(x++); runs?',
          options: ['11', '10', '4', '0'],
          correctIndex: 1,
          hint: 'Does sizeof evaluate expressions at runtime?',
          explanation: 'sizeof inspects the type at compile time and skips executing x++, so x stays 10!'
        },
        {
          id: 'u2-t4-s1-q3',
          difficulty: 'Difficult',
          question: 'Why does sizeof require parentheses in sizeof(int), even though sizeof x works without parentheses?',
          options: [
            'int is a constant',
            'Type names always need parentheses with sizeof, whereas variable expressions do not',
            'Variables are always 4 bytes',
            'C rejects sizeof x'
          ],
          correctIndex: 1,
          hint: 'Try remembering: sizeof(type) needs (); sizeof expr does not.',
          explanation: 'In C grammar, sizeof(type-name) strictly requires parentheses around data types.'
        }
      ],
      pointsToRemember: [
        'sizeof returns memory size in bytes (print with %zu).',
        'sizeof(char) is always 1 byte; int/float are typically 4, double is 8.',
        'sizeof does NOT run side effects like ++x inside it.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 4 • STAGE 2: Comma Operator (,) & Its Lowest Precedence
  // =========================================================================
  {
    id: 'c-u2-t4-s2',
    topicId: 'c-u2-t4',
    unitId: 'c-unit-2',
    courseId: 'c',
    stageNumber: 2,
    title: 'Comma Operator (,) & Why Parentheses Change Everything',
    subtitle: 'Evaluate Left-to-Right, Return the Rightmost Value — Plus the Missing () Trap!',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Why Does `a = (1, 2, 3);` Give `3`, While `a = 1, 2, 3;` Gives `1`?!',
        scenario:
          'Look closely at those two lines! Both use commas — yet one sets `a = 3` and the other sets `a = 1`! How can parentheses change the answer completely?',
        hookQuestion: 'Which operator has the **lowest precedence of ALL 15 levels** in C?',
        missionGoal:
          'Understand how the comma operator (,) evaluates Left-to-Right and always returns the last value — and spot when comma is just a separator.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-II • Comma Operator (Page 10)',
        definition:
          'The comma operator (,) links two or more expressions together: it evaluates them strictly from Left to Right, and the value of the entire expression is the RIGHTMOST expression.',
        keyPoints: [
          'Left-to-right guarantee: In (exp1, exp2, exp3), exp1 finishes before exp2 starts, and exp3 is returned.',
          'LOWEST PRECEDENCE OF ALL: Even = beats comma! So a = 1, 2, 3; runs (a = 1), then 2, then 3 -> leaving a = 1!',
          'Add parentheses to assign the last value: a = (1, 2, 3); -> assigns 3 into a!'
        ]
      },
      learningObjectives: [
        'Trace (expr1, expr2) left-to-right and pick the rightmost value as result.',
        'Distinguish the Comma Operator inside expressions from Comma Separators in int a = 1, b = 2; or printf(a, b).',
        'Explain why x = 1, 2, 3 differs from x = (1, 2, 3).'
      ],
      terminology: [
        { term: 'Comma Operator (,)', definition: 'Links expressions L-to-R; discards left values and returns the rightmost value.' },
        { term: 'Comma Separator', definition: 'Commas inside int a, b; or printf("%d %d", a, b); are punctuation separators, NOT the comma operator!' }
      ],
      explanation: `The comma \`,\` wears **two hats** in C:

### Hat 1: Comma as Punctuation (Separator)
- \`int a = 1, b = 2;\` → separates variable declarations.
- \`printf("%d %d", a, b);\` → separates function arguments (here order is NOT guaranteed left-to-right!).

### Hat 2: Comma as an Operator (Inside an Expression)
In \`x = (y = 3, y + 1);\` (from FCP Unit-II Page 10!):
1. First evaluate left side: \`y = 3\` (now \`y\` holds \`3\`).
2. Next evaluate right side: \`y + 1\` = \`3 + 1\` = **\`4\`**.
3. Discard the left side and hand back **rightmost value \`4\`** → \`x\` becomes **\`4\`**!

### The #1 Exam Trap: Precedence of \`,\`
Comma has the **LOWEST precedence of every operator in C** (lower than \`=\`!):
- \`x = 10, 20, 30;\` groups as \`(x = 10), 20, 30;\` → \`x\` becomes **\`10\`**!
- \`x = (10, 20, 30);\` forces commas to run first → \`x\` becomes **\`30\`**!`,
      realLifeExample:
        'Imagine a relay race: runner 1 sets up y = 3, hands the baton to runner 2 (y + 1 = 4), and only the final runner crosses the finish line with the winning score!',
      comparisonTables: [
        {
          title: 'Comma Operator With vs Without Parentheses',
          headers: ['Code', 'How C Groups It', 'Final Value of x'],
          rows: [
            ['x = (10, 20, 30);', 'x = rightmost of (10, 20, 30)', 'x = 30'],
            ['x = 10, 20, 30;', '(x = 10), 20, 30', 'x = 10'],
            ['x = (y = 3, y + 1);', 'y becomes 3, then returns 3 + 1', 'x = 4, y = 3'],
            ['int x = 1, 2;', 'Comma here is declaration separator -> Syntax Error!', 'Compile Error!']
          ]
        }
      ],
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'Tracing value = (x = 3, x + 1)',
        caption: 'Evaluate Left -> Right, return Rightmost.',
        steps: [
          { label: 'Step 1 (Left side)', detail: 'x = 3 sets x to 3.' },
          { label: 'Step 2 (Right side)', detail: 'x + 1 computes 3 + 1 = 4.' },
          { label: 'Step 3 (Return)', detail: 'Comma returns rightmost 4 -> value = 4.' }
        ]
      },
      gameConfig: {
        mode: 'predict-output',
        title: 'Parentheses Check: What Does Comma Return?',
        instructions: 'Watch closely whether () wraps the commas!',
        challenges: [
          {
            id: 'cm-1',
            prompt: 'PDF Page 10 classic example:',
            code: 'int y;\nint value = (y = 3, y + 1);\nprintf("%d %d", y, value);',
            options: ['3 3', '3 4', '4 4', '4 3'],
            correctIndex: 1,
            explanation: 'y = 3 executes first, then y + 1 computes 4 and gets stored into value.'
          },
          {
            id: 'cm-2',
            prompt: 'Missing parentheses trap!',
            code: 'int a;\na = 1, 2, 3;\nprintf("%d", a);',
            options: ['3', '1', '2', 'Compile Error'],
            correctIndex: 1,
            explanation: '= has higher precedence than comma! So C executes (a = 1), 2, 3; -> leaving a = 1.'
          },
          {
            id: 'cm-3',
            prompt: 'Parentheses added around the commas:',
            code: 'int a;\na = (5, 10, 15);\nprintf("%d", a);',
            options: ['5', '10', '15', '30'],
            correctIndex: 2,
            explanation: 'Parentheses force the comma chain to return its rightmost value: 15.'
          }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int y;
    int value = (y = 3, y + 1); // y=3 first, then 3+1=4
    printf("value = %d, y = %d\\n", value, y);

    int a;
    a = 10, 20, 30;             // = beats , -> a gets 10
    printf("Without () a = %d\\n", a);

    a = (10, 20, 30);           // () forces , -> a gets 30
    printf("With ()    a = %d\\n", a);
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'int value = (y = 3, y + 1);', explanation: 'Parentheses ensure y=3 runs first, then y+1 (4) is assigned to value.' },
        { line: 'a = 10, 20, 30;', explanation: 'Assignment beats comma, so a gets 10 while 20 and 30 are discarded.' }
      ],
      expectedOutput: 'value = 4, y = 3\nWithout () a = 10\nWith ()    a = 30',
      codingLab: {
        title: 'Fix the Precedence Bug & Chain Two Updates',
        challenge:
          'Fix `ans` so it evaluates `(k = 5, k *= 2, k + 3)` and prints `k = 10 | ans = 13`.',
        starterCode: `#include <stdio.h>

int main() {
    int k = 0;
    int ans;
    ans = k = 5, k *= 2, k + 3; // Add () around the comma list!

    printf("k = %d | ans = %d\\n", k, ans);
    return 0;
}`,
        expectedOutput: 'k = 10 | ans = 13',
        validationKeywords: ['(', ',', ')'],
        hints: [
          'Wrap the right side in parentheses: ans = (k = 5, k *= 2, k + 3);'
        ]
      },
      practiceQuestions: [
        {
          id: 'u2-t4-s2-q1',
          difficulty: 'Easy',
          question: 'Which operator has the LOWEST precedence in C?',
          options: ['Assignment (=)', 'Logical OR (||)', 'Comma (,)', 'Ternary (? :)'],
          correctIndex: 2,
          hint: 'Comma sits at Level 15 — the very bottom of C’s precedence ladder.',
          explanation: 'The comma operator has the lowest precedence of all operators in C.'
        },
        {
          id: 'u2-t4-s2-q2',
          difficulty: 'Medium',
          question: 'What is printed by: int x = (2, 4, 6); printf("%d", x);?',
          options: ['2', '4', '6', '12'],
          correctIndex: 2,
          hint: 'Comma evaluates L-to-R and returns the rightmost item.',
          explanation: '(2, 4, 6) evaluates 2, then 4, then returns rightmost 6.'
        },
        {
          id: 'u2-t4-s2-q3',
          difficulty: 'Difficult',
          question: 'Why does int z = 1, 2, 3; fail to compile even though z = 1, 2, 3; compiles?',
          options: [
            '2 cannot follow 1 in any line',
            'In a declaration (int z = ...), comma is a variable separator expecting another identifier, not an operator!',
            'z needs float type',
            'Assignment needs == in declarations'
          ],
          correctIndex: 1,
          hint: 'Think about the two hats comma wears: Separator in declarations vs Operator in statements.',
          explanation: 'After int, comma tries to declare another variable named 2 — invalid identifier! Wrapping (1, 2, 3) turns it into an expression.'
        }
      ],
      pointsToRemember: [
        'Comma operator evaluates Left-to-Right and returns the rightmost value.',
        'Comma has the LOWEST precedence of all C operators — wrap in () when assigning!',
        'In declarations (int a, b;) and function arguments (f(a, b)), comma is a separator, not an operator.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 4 • STAGE 3: Real Uses of Comma — 1-Line Swap & Multi-Variable for Loops
  // =========================================================================
  {
    id: 'c-u2-t4-s3',
    topicId: 'c-u2-t4',
    unitId: 'c-unit-2',
    courseId: 'c',
    stageNumber: 3,
    title: 'Real Uses of Comma: for Loops & 1-Line Swap',
    subtitle: 'Where Experienced C Programmers Actually Use the Comma Operator',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Two Places Comma Shines in Real C Code',
        scenario:
          'Writing `a = (1, 2, 3)` is mostly for exams. Where do real developers actually love the comma operator? In **`for` loops with two counters** (`for (i=0, j=10; ...; i++, j--)`) and **one-line expressions**!',
        hookQuestion: 'How can `t = x, x = y, y = t;` swap two numbers in a single statement?',
        missionGoal:
          'Use the comma operator cleanly inside for loops and compact swap expressions (as taught on FCP Unit-II Page 10).'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-II • Applications of Comma Operator (Page 10)',
        definition:
          'In practical C, the comma operator lets a single expression perform multiple sequential updates — commonly updating two loop counters inside for(...) or swapping two variables in one line.',
        keyPoints: [
          'Application 1 — for loops: for (i = 0, j = 5; i < j; i++, j--) moves two variables toward each other.',
          'Application 2 — Compact swap: t = x, x = y, y = t; swaps x and y left-to-right cleanly in one statement.',
          'Application 3 — while loops with side steps: while (printf("..."), scanf("%d", &n) == 1).'
        ]
      },
      learningObjectives: [
        'Trace a two-counter for loop using comma in initialization and increment slots.',
        'Execute and verify the PDF textbook swap t = x, x = y, y = t;.'
      ],
      terminology: [
        { term: 'Multi-Counter for Loop', definition: 'Using comma to initialize and update two variables (like i++ and j--) inside one for header.' }
      ],
      explanation: `Page 10 of FCP Unit-II highlights three real spots where the comma operator saves space and stays clean:

### 1. Inside \`for\` Loops (Most Common Real Use!)
Notice a \`for (init; cond; update)\` header only allows 3 semicolon slots — comma lets you update **2 variables** at once:
\`\`\`c
for (int i = 1, j = 5; i < j; i++, j--) {
    printf("%d-%d ", i, j); // Prints 1-5 2-4
}
\`\`\`

### 2. Compact 1-Line Swap (From FCP Page 10)
Because comma guarantees **Left-to-Right** order:
\`\`\`c
t = x, x = y, y = t;
\`\`\`
1. \`t = x\` saves \`x\` safely into temp \`t\`.
2. \`x = y\` copies \`y\` into \`x\`.
3. \`y = t\` puts saved original \`x\` into \`y\`.`,
      realLifeExample:
        'Checking if a word is a palindrome uses a 2-pointer for loop: start i = 0 from the front AND j = len - 1 from the back, updating i++, j-- until they meet in the middle!',
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'Tracing for (i = 1, j = 5; i < j; i++, j--)',
        caption: 'Two counters walking toward each other.',
        steps: [
          { label: 'Pass 1', detail: 'i = 1, j = 5 (1 < 5 true) -> prints 1-5 -> i++ (2), j-- (4).' },
          { label: 'Pass 2', detail: 'i = 2, j = 4 (2 < 4 true) -> prints 2-4 -> i++ (3), j-- (3).' },
          { label: 'Stop', detail: 'i = 3, j = 3 (3 < 3 false) -> loop ends!' }
        ]
      },
      gameConfig: {
        mode: 'sequence',
        title: 'Order the Left-to-Right Swap: t = x, x = y, y = t',
        instructions: 'Drop the swap actions in exact order so x=10 and y=20 swap cleanly without losing data.',
        sequenceItems: [
          { id: 'sw1', label: 'Start: x = 10, y = 20', detail: 'Both hold initial numbers.' },
          { id: 'sw2', label: 't = x (t stores 10)', detail: 'Safely back up original x before overwriting.' },
          { id: 'sw3', label: 'x = y (x becomes 20)', detail: 'Overwrite x with y.' },
          { id: 'sw4', label: 'y = t (y becomes 10)', detail: 'Restore backed-up 10 into y. Swap complete!' }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int x = 10, y = 20, t;
    t = x, x = y, y = t;
    printf("Swapped: x=%d y=%d\\n", x, y);

    printf("Pairs: ");
    for (int i = 1, j = 5; i < j; i++, j--) {
        printf("(%d,%d) ", i, j);
    }
    printf("\\n");
    return 0;
}`,
      lineByLineExplanation: [
        { line: 't = x, x = y, y = t;', explanation: 'Runs strictly left-to-right because of comma operator.' },
        { line: 'for (int i = 1, j = 5; i < j; i++, j--)', explanation: 'Comma updates both i and j together at the end of every iteration.' }
      ],
      expectedOutput: 'Swapped: x=20 y=10\nPairs: (1,5) (2,4) ',
      codingLab: {
        title: 'Run a Converging 2-Counter Loop with Comma',
        challenge:
          'Complete the `for` loop so `i` starts at `0`, `j` starts at `6`, loops while `i <= j`, and updates `i += 2, j -= 2` each step. Output should be `0-6 2-4 `.',
        starterCode: `#include <stdio.h>

int main() {
    for (int i = 0, j = 6; i < j; /* update i and j using comma */ ) {
        printf("%d-%d ", i, j);
    }
    return 0;
}`,
        expectedOutput: '0-6 2-4 ',
        validationKeywords: [',', 'for'],
        hints: [
          'Write i += 2, j -= 2 in the third part of for(...).'
        ]
      },
      practiceQuestions: [
        {
          id: 'u2-t4-s3-q1',
          difficulty: 'Easy',
          question: 'Why does t = x, x = y, y = t; reliably swap x and y?',
          options: [
            'Assignment has lower precedence than comma',
            'The comma operator guarantees strict Left-to-Right execution',
            'x and y swap automatically',
            'Comma averages the numbers'
          ],
          correctIndex: 1,
          hint: 'Comma guarantees left operand finishes completely before right operand begins.',
          explanation: 'Left-to-right guarantee ensures t = x completes first, then x = y, then y = t.'
        },
        {
          id: 'u2-t4-s3-q2',
          difficulty: 'Medium',
          question: 'How many times does the loop print? for (i = 0, j = 4; i < j; i++, j--) printf("X");',
          options: ['1', '2', '3', '4'],
          correctIndex: 1,
          hint: 'Trace (0,4) -> (1,3) -> (2,2 stop).',
          explanation: 'Iteration 1: i=0, j=4 (prints X). Iteration 2: i=1, j=3 (prints X). Next: i=2, j=2 (2 < 2 false, stops).'
        },
        {
          id: 'u2-t4-s3-q3',
          difficulty: 'Difficult',
          question: 'In the loop header for (int a=0, b=10; a<b; a++, b--), which comma is a separator and which is the comma operator?',
          options: [
            'First is declaration separator; second (a++, b--) is the comma operator',
            'Both are separators',
            'Both are comma operators',
            'Second is a syntax error'
          ],
          correctIndex: 0,
          hint: 'Check where `int` appears!',
          explanation: 'In int a=0, b=10, the comma separates variable declarations under int. In a++, b--, it is the comma operator!'
        }
      ],
      pointsToRemember: [
        'Use comma inside for(...) to step two counters in sync: i++, j--.',
        't = x, x = y, y = t; works because comma guarantees left-to-right order.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 4 • STAGE 4: Pointer (& and *) Basics — Address vs Value
  // =========================================================================
  {
    id: 'c-u2-t4-s4',
    topicId: 'c-u2-t4',
    unitId: 'c-unit-2',
    courseId: 'c',
    stageNumber: 4,
    title: 'Pointer & Address Operators (& and *)',
    subtitle: 'Reading House Addresses (&) and Opening the Mailbox (*) in Memory',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Why Have You Already Typed & Inside scanf("%d", &n)?!',
        scenario:
          'You have already typed `&` in `scanf("%d", &num)`! That tiny `&` means **"the memory address of `num`"**, and its partner `*` opens that address to read or change what is inside!',
        hookQuestion: 'If `int x = 50; int *p = &x;`, what does `p` hold vs what does `*p` hold?',
        missionGoal:
          'Understand Address-of (&) and Dereference (*), and see visually how pointers connect memory boxes.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-II • Special Operators: & and * (Page 10)',
        definition:
          'The Address-of operator (&) returns the RAM memory address of a variable. The Pointer / Indirection operator (*) declares a pointer variable and accesses (dereferences) the value stored at that address.',
        keyPoints: [
          '&x = "Where does x live in RAM?" (e.g., address 0x1004).',
          'int *ptr = &x; creates a pointer ptr storing x’s address.',
          '*ptr = "Follow the address stored in ptr and read/change the value inside x!"',
          'Notice context changes meaning: a * b is multiply; int *ptr declares pointer; *ptr reads value at address.'
        ]
      },
      learningObjectives: [
        'Explain the difference between x (value), &x (address), p (stored address), and *p (value at that address).',
        'Trace modifying x indirectly via *p = 99;.'
      ],
      terminology: [
        { term: '& (Address-of Operator)', definition: 'Unary operator returning the exact RAM address where a variable sits.' },
        { term: '* (Indirection / Value-at Operator)', definition: 'Follows a pointer’s saved address to read or edit the target variable.' }
      ],
      explanation: `Think of RAM like a street of numbered houses:

### 1. Value vs House Number
Suppose \`int age = 20;\` lives at House #\`1004\`:
- \`age\` = **What's inside the house** → \`20\`
- \`&age\` = **The house's address on the mailbox** → \`1004\`

### 2. Saving That Address in a Pointer (\`*\`)
- \`int *ptr = &age;\` → \`ptr\` writes down House #\`1004\` on a sticky note!
- Now \`*ptr\` means **"Go to House #1004 and look inside"** → gives \`20\`!
- If you run \`*ptr = 25;\`, you walk into House #1004 and change \`age\` to \`25\`!

### 3. Don't Confuse Three Uses of \`*\` in C
1. \`5 * 3\` → Multiplication.
2. \`int *ptr;\` → Declaring a pointer variable.
3. \`*ptr\` (later in code) → Dereferencing: read/write value at that address.`,
      realLifeExample:
        'Why does scanf("%d", &marks) need &? Because without &, scanf gets a copy of the old junk number instead of knowing WHERE in RAM to write your typed marks!',
      comparisonTables: [
        {
          title: 'Given int x = 50; int *p = &x; (Suppose x lives at 0x1004)',
          headers: ['Expression', 'Meaning', 'Value'],
          rows: [
            ['x', 'Value inside variable x', '50'],
            ['&x', 'Memory address of x', '0x1004 (example address)'],
            ['p', 'Address stored inside pointer p', '0x1004'],
            ['*p', 'Value at address stored in p', '50']
          ]
        }
      ],
      visualDemo: {
        visualType: 'memory-boxes',
        title: 'Live Memory Boxes: x and Pointer p',
        caption: 'Step through how & and * link two variables in RAM.',
        steps: [
          { label: 'int x = 50;', detail: 'Box x created at address 0x1004 containing value 50.' },
          { label: 'int *p = &x;', detail: 'Box p stores 0x1004 (pointing directly to box x!).' },
          { label: 'Read *p', detail: 'Follows 0x1004 -> reads 50 from box x.' },
          { label: '*p = 99;', detail: 'Follows 0x1004 -> updates box x to 99! Both x and *p are now 99.' }
        ]
      },
      gameConfig: {
        mode: 'matching',
        title: 'Match Each Pointer Expression to What It Gives',
        instructions: 'Suppose int score = 80; int *ptr = &score; (score lives at 0x2000).',
        pairs: [
          { id: 'pt1', left: '&score', right: 'RAM address 0x2000', explanation: '& always yields a variable’s RAM address.' },
          { id: 'pt2', left: 'ptr', right: 'Holds address 0x2000', explanation: 'Pointer variable stores the saved address.' },
          { id: 'pt3', left: '*ptr', right: 'Reads value 80 inside score', explanation: '* reads the value sitting at that address.' },
          { id: 'pt4', left: '*ptr = 95;', right: 'Changes score from 80 to 95!', explanation: 'Writing through *ptr modifies the original variable!' }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int x = 50;
    int *p = &x;

    printf("x   = %d\\n", x);
    printf("&x  = %p\\n", (void*)&x);
    printf("p   = %p\\n", (void*)p);
    printf("*p  = %d\\n", *p);

    *p = 99; // Modifies x through pointer p!
    printf("After *p = 99, x = %d\\n", x);
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'int *p = &x;', explanation: '&x gets memory address of x and saves it inside pointer p.' },
        { line: 'printf("*p  = %d\\n", *p);', explanation: '*p opens the address saved in p -> prints 50.' },
        { line: '*p = 99;', explanation: 'Changes value AT that address -> x itself changes to 99!' }
      ],
      expectedOutput: 'x   = 50\n&x  = 0x7ffc...\np   = 0x7ffc...\n*p  = 50\nAfter *p = 99, x = 99',
      codingLab: {
        title: 'Double a Variable Using Only Its Pointer (*p)',
        challenge:
          'Given `int coins = 25; int *ptr = &coins;`, double `coins` through `*ptr` (`*ptr *= 2;`) without touching the name `coins` directly, and print `Coins: 50`.',
        starterCode: `#include <stdio.h>

int main() {
    int coins = 25;
    int *ptr = &coins;

    // Modify value using *ptr

    printf("Coins: %d\\n", coins);
    return 0;
}`,
        expectedOutput: 'Coins: 50',
        validationKeywords: ['*ptr', '&coins'],
        hints: [
          'Use *ptr to access coins indirectly: *ptr = *ptr * 2; or *ptr *= 2;'
        ]
      },
      practiceQuestions: [
        {
          id: 'u2-t4-s4-q1',
          difficulty: 'Easy',
          question: 'Which operator gives the RAM memory address of a variable num?',
          options: ['*num', '&num', 'sizeof(num)', 'num++'],
          correctIndex: 1,
          hint: 'Think of scanf("%d", &num);!',
          explanation: '& is the Address-of operator returning the variable’s memory location.'
        },
        {
          id: 'u2-t4-s4-q2',
          difficulty: 'Medium',
          question: 'Given int a = 10; int *p = &a; *p += 5;, what is the new value of a?',
          options: ['10', '15', '5', 'Compile Error'],
          correctIndex: 1,
          hint: '*p directly accesses and modifies a.',
          explanation: '*p += 5 adds 5 to the value at &a, so a becomes 15.'
        },
        {
          id: 'u2-t4-s4-q3',
          difficulty: 'Difficult',
          question: 'What does *(&x) always equal for a valid variable x?',
          options: ['Address of x', 'Value of x', 'Compile Error', '0'],
          correctIndex: 1,
          hint: 'Take address (&), then immediately open it (*)!',
          explanation: '&x gets x’s address and * opens that address — returning x itself!'
        }
      ],
      pointsToRemember: [
        '&var returns the memory address where var lives.',
        '*ptr opens the address stored in ptr to read or modify the target variable.',
        '& and * in pointers are opposites: *(&x) == x.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 4 • STAGE 5: Special Operator Traps & Misconceptions
  // =========================================================================
  {
    id: 'c-u2-t4-s5',
    topicId: 'c-u2-t4',
    unitId: 'c-unit-2',
    courseId: 'c',
    stageNumber: 5,
    title: 'Special Operator Traps & Viva Questions',
    subtitle: 'Beware Dangling Pointers, Unevaluated sizeof(++x) & Missing Comma ()',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Four Tricky Lines Examiners Love to Ask!',
        scenario:
          'What happens if you dereference an uninitialized pointer (`int *p; *p = 5;`), forget parentheses around comma, or try `&(a + 1)`? Let’s catch all 4 Special Operator traps!',
        hookQuestion: 'Why does `&(a + 1)` fail to compile even though `&a` works fine?',
        missionGoal:
          'Spot and fix special operator bugs involving sizeof, comma, &, and *.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-II • Special Operators Caution Checklist (Pages 9–10)',
        definition:
          'Special operators have strict operand rules: & requires an addressable variable in RAM (l-value), * requires an initialized valid address, sizeof never runs side effects, and comma needs parentheses around assignment.',
        keyPoints: [
          'Cannot take address of a constant or math result: &5 and &(a + b) are compile errors.',
          'Never dereference (*p) before pointing p to a valid variable (&x)!',
          'sizeof(x++) NEVER increments x; sizeof returns type int/size_t byte count at compile time.'
        ]
      },
      learningObjectives: [
        'Diagnose compile errors on &5 or &(x + y).',
        'Avoid dangerous uninitialized pointers before setting p = &x.'
      ],
      terminology: [
        { term: 'Wild / Uninitialized Pointer', definition: 'A pointer declared like int *p; without pointing to any real variable — reading *p crashes the program!' }
      ],
      explanation: `Review these **4 Special Operator Traps** before writing pointers or \`sizeof\` in code:

1. **Trap 1 — Taking Address of a Constant (\`&10\` or \`&(a + b)\`)**: Only named variables sit at permanent RAM addresses. \`&10\` is illegal!
2. **Trap 2 — Using \`*p\` Before Initializing \`p\`**: Writing \`int *p; *p = 10;\` writes to a random garbage address and **crashes** (Segmentation Fault)! Always write \`int *p = &x;\` first.
3. **Trap 3 — Side Effect Inside \`sizeof\`**: \`sizeof(n++)\` returns bytes of \`int\` and leaves \`n\` **unchanged**.
4. **Trap 4 — Unparenthesized Comma Assignment**: \`x = 5, 10;\` assigns \`5\` (because \`=\` beats \`,\`), NOT \`10\`.`,
      realLifeExample:
        'An uninitialized pointer (*p) is like writing an invisible street address on an envelope and mailing cash — it goes to a random house and breaks!',
      visualDemo: {
        visualType: 'memory-boxes',
        title: 'Safe Pointer vs Wild Pointer',
        caption: 'Always connect p = &x before reading *p.',
        steps: [
          { label: 'int *p; (UNSAFE)', detail: 'p holds random garbage address -> *p crashes!' },
          { label: 'int *p = &x; (SAFE)', detail: 'p clearly points to x -> *p safely reads x.' }
        ]
      },
      gameConfig: {
        mode: 'mistake-finder',
        title: 'Catch the Special Operator Bugs!',
        instructions: 'Select every line that crashes, fails to compile, or creates a subtle trap.',
        challenges: [
          {
            id: 'spb1',
            prompt: 'Why is dereferencing an uninitialized pointer dangerous?',
            code: 'int *p;\n*p = 42;',
            options: ['Safe! Sets value to 42', 'Danger! p holds a garbage address -> Crash / SegFault!', 'Prints 42 automatically', 'Allocates 4 bytes automatically'],
            correctIndex: 1,
            explanation: 'Danger! p is an uninitialized wild pointer — always initialize p = &var before using *p!'
          },
          {
            id: 'spb2',
            prompt: 'Spot why &(a + 1) fails to compile:',
            code: 'int a = 5;\nint *q = &(a + 1);',
            options: ['Works accurately', 'Compile Error! Cannot take & of calculated expression (a + 1)', 'q gets 6', 'Need double* instead of int*'],
            correctIndex: 1,
            explanation: 'Compile Error! You can only take the RAM address (&) of a variable, never a temporary math result.'
          },
          {
            id: 'spb3',
            prompt: 'What happens to n after sizeof(n++) runs?',
            code: 'int n = 10;\nsize_t bytes = sizeof(n++);',
            options: ['n becomes 11', 'n stays 10! sizeof skips runtime execution of n++', 'bytes becomes 11', 'Compile Error'],
            correctIndex: 1,
            explanation: 'Logic Trap! sizeof is resolved at compile time from the type (int -> 4), so n++ never runs!'
          }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int a = 10;
    int *p = &a; // Always point to valid variable first!

    size_t bytes = sizeof(a++); // a stays 10!
    int val = (*p, a + 5);      // () ensures val = 15

    printf("bytes=%zu a=%d val=%d\\n", bytes, a, val);
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'int *p = &a;', explanation: 'Safe initialization before any *p read.' },
        { line: 'size_t bytes = sizeof(a++);', explanation: 'Calculates 4 bytes at compile time without changing a.' }
      ],
      expectedOutput: 'bytes=4 a=10 val=15',
      codingLab: {
        title: 'Fix Wild Pointer & Comma Precedence Bugs',
        challenge:
          'Initialize `p` safely to point to `num`, compute `bytes = sizeof(num)`, and fix `res` with `()` so `res = (num = 20, num + 5)` prints `bytes=4 | num=20 | res=25`.',
        starterCode: `#include <stdio.h>

int main() {
    int num = 10;
    int *p = NULL; // Point p safely to num!
    size_t bytes = sizeof(num);
    int res;
    res = num = 20, num + 5; // Add () to return num + 5!

    printf("bytes=%zu | num=%d | res=%d\\n", bytes, *p, res);
    return 0;
}`,
        expectedOutput: 'bytes=4 | num=20 | res=25',
        validationKeywords: ['&num', 'sizeof', '*p'],
        hints: [
          'Change int *p = NULL; to int *p = &num;',
          'Wrap comma right side: res = (num = 20, num + 5);'
        ]
      },
      practiceQuestions: [
        {
          id: 'u2-t4-s5-q1',
          difficulty: 'Easy',
          question: 'Which expression is ILLEGAL in C?',
          options: ['&x', '&10', 'sizeof(10)', '*(&x)'],
          correctIndex: 1,
          hint: 'Only variables in RAM have an addressable location.',
          explanation: '10 is a literal constant without a modifiable RAM address, so &10 causes a compile error.'
        },
        {
          id: 'u2-t4-s5-q2',
          difficulty: 'Medium',
          question: 'What happens if you run int *p; printf("%d", *p);?',
          options: ['Always prints 0', 'Undefined behavior / likely crash (wild pointer)', 'Prints address of p', 'Always prints 4'],
          correctIndex: 1,
          hint: 'p was never pointed at a real variable!',
          explanation: 'Dereferencing an uninitialized pointer reads random memory and triggers undefined behavior / crashes.'
        },
        {
          id: 'u2-t4-s5-q3',
          difficulty: 'Difficult',
          question: 'If int k = 3; size_t s = sizeof(k += 10); printf("%d", k); — what prints?',
          options: ['13', '3', '4', '10'],
          correctIndex: 1,
          hint: 'Does sizeof evaluate k += 10 at runtime?',
          explanation: 'sizeof inspects the type (int) at compile time without executing k += 10, so k stays 3!'
        }
      ],
      pointsToRemember: [
        'Never use & on constants (like &5) or arithmetic results (&(a+b)).',
        'Always point p = &var before accessing *p.',
        'sizeof skips executing expressions inside it.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 4 • STAGE 6: Topic 4 Wrap-Up — Memory & Type Size Inspector Lab
  // =========================================================================
  {
    id: 'c-u2-t4-s6',
    topicId: 'c-u2-t4',
    unitId: 'c-unit-2',
    courseId: 'c',
    stageNumber: 6,
    title: 'Topic 4 Lab: RAM Size & Pointer Inspector',
    subtitle: 'Combine sizeof, Comma, & Address-of, and * Pointer Together',
    passingScorePercent: 60,
    xpReward: 120,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Build a Mini Memory Inspector!',
        scenario:
          'You now command all four Special Operators from FCP Unit-II Pages 9–10: `sizeof`, `,`, `&`, and `*`. Let’s verify them all together in one clean summary & coding lab.',
        hookQuestion: 'Does a pointer `int *p` take `sizeof(int)` (4 bytes) or a memory-address width (`8` bytes on 64-bit)?',
        missionGoal:
          'Measure pointer vs pointee sizes, update values via *p, and chain expressions with comma cleanly.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-II • Special Operators Summary (Pages 9–10)',
        definition:
          'Special operators give C low-level visibility into memory: sizeof checks byte footprint, & fetches RAM address, * accesses pointed-to memory, and comma sequences multi-step expressions.',
        keyPoints: [
          'sizeof(p) checks size of the pointer address itself (4 bytes on 32-bit, 8 bytes on 64-bit); sizeof(*p) checks size of the target variable (e.g., 4 bytes for int)!',
          'All four special operators appear regularly in short-answer university exam questions.'
        ]
      },
      learningObjectives: [
        'Compare sizeof(p) vs sizeof(*p) cleanly.',
        'Combine sizeof, comma, &, and * in a working program.'
      ],
      terminology: [
        { term: 'sizeof(p) vs sizeof(*p)', definition: 'sizeof(p) is the size of a RAM address (typically 8 on 64-bit); sizeof(*p) is the size of what p points to (4 for int, 1 for char).' }
      ],
      explanation: `Here is one final cool check comparing **Special Operators**:
- Suppose \`char letter = 'A'; char *cp = &letter;\`
  - \`sizeof(*cp)\` = \`sizeof(char)\` = **\`1\` byte**!
  - \`sizeof(cp)\` = size of an address on a 64-bit CPU = **\`8\` bytes**! (Even though \`char\` is 1 byte, its street address needs 8 bytes on 64-bit systems!)`,
      realLifeExample:
        'Dynamic memory allocation combines sizeof and pointers directly: int *arr = malloc(5 * sizeof(int));',
      visualDemo: {
        visualType: 'memory-boxes',
        title: 'Pointer Box Size vs Target Box Size',
        caption: 'Address box size stays same for char* and int*.',
        steps: [
          { label: 'char *cp', detail: 'Target *cp is 1 byte; pointer cp itself holds a 64-bit address (8 bytes).' },
          { label: 'int *ip', detail: 'Target *ip is 4 bytes; pointer ip itself holds a 64-bit address (8 bytes).' }
        ]
      },
      gameConfig: {
        mode: 'matching',
        title: 'Match Each Special Operator with Its Purpose',
        instructions: 'Review all 4 special operators from FCP Unit-II.',
        pairs: [
          { id: 'sp1', left: 'sizeof(double)', right: 'Returns 8 (memory size in bytes)', explanation: 'double occupies 8 bytes in RAM.' },
          { id: 'sp2', left: '(x = 3, x * 2)', right: 'Runs L-to-R and returns rightmost value 6', explanation: 'Comma runs left to right and yields rightmost result.' },
          { id: 'sp3', left: '&score', right: 'Gets the RAM address of score', explanation: '& retrieves a variable’s address.' },
          { id: 'sp4', left: '*ptr', right: 'Opens address stored in ptr to read/edit value', explanation: '* dereferences a pointer.' }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int score = 70;
    int *p = &score;

    // Comma updates via pointer then computes target bytes
    int updated = (*p += 15, *p);
    printf("Score=%d | sizeof(score)=%zu | sizeof(*p)=%zu\\n",
           updated, sizeof(score), sizeof(*p));
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'int updated = (*p += 15, *p);', explanation: 'Comma adds 15 through pointer p (making score=85), then returns 85.' },
        { line: 'sizeof(*p)', explanation: 'Target of p is int -> always matches sizeof(int) = 4.' }
      ],
      expectedOutput: 'Score=85 | sizeof(score)=4 | sizeof(*p)=4',
      codingLab: {
        title: 'Complete Special Operator Inspector Program',
        challenge:
          'Given `int val = 10; int *p = &val;`, update `*p` to `40` and compute `bytes = sizeof(*p)` so it prints `Value: 40 | TargetBytes: 4`.',
        starterCode: `#include <stdio.h>

int main() {
    int val = 10;
    int *p = &val;
    // Update val to 40 through *p, and store sizeof(*p) in bytes
    int bytes = 0;

    printf("Value: %d | TargetBytes: %d\\n", val, bytes);
    return 0;
}`,
        expectedOutput: 'Value: 40 | TargetBytes: 4',
        validationKeywords: ['*p', 'sizeof'],
        hints: [
          'Set *p = 40; and int bytes = (int)sizeof(*p);'
        ]
      },
      practiceQuestions: [
        {
          id: 'u2-t4-s6-q1',
          difficulty: 'Easy',
          question: 'Which operator is NOT a unary operator?',
          options: ['sizeof', '& (Address-of)', ', (Comma)', '* (Dereference)'],
          correctIndex: 2,
          hint: 'Comma connects two expressions together.',
          explanation: 'Comma (,) is a binary operator connecting left and right expressions; sizeof, & (address), and * (dereference) take 1 operand.'
        },
        {
          id: 'u2-t4-s6-q2',
          difficulty: 'Medium',
          question: 'If char ch = \'A\'; char *cp = &ch;, what is sizeof(*cp)?',
          options: ['8', '4', '1', '2'],
          correctIndex: 2,
          hint: 'What type is *cp?',
          explanation: '*cp is a char, and sizeof(char) is ALWAYS 1 byte in C!'
        },
        {
          id: 'u2-t4-s6-q3',
          difficulty: 'Difficult',
          question: 'What prints: int a = 2; int *p = &a; int r = (*p += 3, *p * 4); printf("%d %d", a, r);?',
          options: ['2 8', '5 20', '5 5', '3 12'],
          correctIndex: 1,
          hint: 'Left side of comma updates a via *p, right side multiplies updated *p by 4.',
          explanation: '*p += 3 changes a from 2 to 5. Then *p * 4 gives 5 * 4 = 20 as the rightmost comma return value!'
        }
      ],
      pointsToRemember: [
        'sizeof(ptr) checks address size; sizeof(*ptr) checks target variable size.',
        '&var = address; *ptr = value at address; comma runs L-to-R.'
      ]
    }
  }
];
