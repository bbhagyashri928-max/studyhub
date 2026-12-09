import { Stage } from '@/types';

const NOW = '2026-12-09T00:00:00Z';

export const topic4Stages: Stage[] = [
  // =========================================================================
  // TOPIC 4 • STAGE 1: for Loop Header & Execution Order (Pages 17, 32, 34)
  // =========================================================================
  {
    id: 'c-u3-t4-s1',
    topicId: 'c-u3-t4',
    unitId: 'c-unit-3',
    courseId: 'c',
    stageNumber: 1,
    title: 'Definite Iteration: Inside the for Loop',
    subtitle: 'All 3 Loop Controls (Init; Condition; Update) in One Compact Header',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Why Is `for` the Most Popular Loop in C?!',
        scenario:
          'When you know exact start and end bounds — like printing `1..10`, summing the first `n` numbers (Page 32), or printing letters `A` to `Z` using ASCII `65..90` (Page 34) — spreading init, test, and update across 5 lines in `while` feels messy. A `for` loop puts all three neatly on ONE line!',
        hookQuestion: 'In `for (i = 1; i <= 5; i++)`, when does `i++` execute: BEFORE the body or AFTER the body?',
        missionGoal:
          'Trace exact execution order of for(init; cond; update), avoid comma vs semicolon header typos, and print ASCII A–Z cleanly.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-III • Section 3.2.3: For Statement (Pages 17, 32, 34)',
        definition:
          'The for loop is an entry-controlled loop whose header holds three semicolon-separated expressions: initialization (runs once), test-condition (checked before every body run), and increment/decrement update (runs after each body pass).',
        keyPoints: [
          'Exact order: (1) init ONCE -> (2) test cond -> (3) body -> (4) update -> back to step (2).',
          'Header uses SEMICOLONS `;` (for (i = 1; i <= 10; i++)), NEVER commas between the 3 parts!',
          'You can even loop over characters via ASCII codes: `for (i = 65; i <= 90; i++) printf("%c ", i);` prints A..Z!'
        ]
      },
      learningObjectives: [
        'Trace all 4 steps inside for(init; cond; update) accurately.',
        'Compute sum of 1..n natural numbers and print A..Z characters using for.'
      ],
      terminology: [
        { term: 'for Header Parts', definition: 'init (runs 1st, once) ; condition (checked before body) ; update (runs after body).' }
      ],
      explanation: `Follow the exact arrows inside \`for (int i = 1; i <= 3; i++)\`:
1. **\`i = 1\`** *(Runs ONCE at the very start)*
2. **Test \`1 <= 3\`** (True) → run **Body** (prints \`1\`)
3. **Update \`i++\`** (\`i\` becomes \`2\`)
4. **Test \`2 <= 3\`** (True) → run **Body** (prints \`2\`) → **\`i++\`** (\`3\`)
5. **Test \`3 <= 3\`** (True) → run **Body** (prints \`3\`) → **\`i++\`** (\`4\`)
6. **Test \`4 <= 3\`** (False) → **EXIT LOOP!**

Notice \`i++\` NEVER changes \`i\` until **after** the loop body finishes!`,
      realLifeExample:
        'A 12-month payroll generator knows there are exactly 12 months (`for (m = 1; m <= 12; m++)`) — Page 29 Calendar Case Study uses this exact loop!',
      visualDemo: {
        visualType: 'flowchart-svg',
        title: 'Execution Cycle of for(init; cond; update)',
        caption: 'Init runs once; cond -> body -> update repeat cleanly.',
        steps: [
          { label: '1. Init (once)', detail: 'i = 1' },
          { label: '2. Test cond', detail: 'i <= 3? True -> enter body | False -> Exit loop!', symbolShape: 'diamond' },
          { label: '3. Body -> 4. Update', detail: 'Run body statements, then i++ and jump back to step 2.' }
        ]
      },
      gameConfig: {
        mode: 'sequence',
        title: 'Order the Exact Steps of a for Loop’s First Pass!',
        instructions: 'Drag the 4 actions into the exact order C executes `for (i = 1; i <= 5; i++) { body; }`.',
        sequenceItems: [
          { id: 'f1', label: 'Run initialization: i = 1 (once only)', detail: 'Sets start value before pass 1.' },
          { id: 'f2', label: 'Check test-condition: i <= 5', detail: 'Must be true before body enters.' },
          { id: 'f3', label: 'Execute loop body { ... }', detail: 'Uses i = 1 cleanly before i++ runs.' },
          { id: 'f4', label: 'Run update: i++ (i becomes 2) & re-test', detail: 'Loops back to condition check.' }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    printf("First 10 natural numbers: ");
    for (int i = 1; i <= 10; i++) {
        printf("%d ", i);
    }

    int sum = 0;
    for (int i = 1; i <= 10; i++) {
        sum += i;
    }
    printf("\\nSum(1..10) = %d\\n", sum);
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'for (int i = 1; i <= 10; i++)', explanation: 'Loops i through 1, 2, 3, ..., 10 cleanly.' },
        { line: 'sum += i;', explanation: 'Accumulates 1 + 2 + ... + 10 = 55.' }
      ],
      expectedOutput: 'First 10 natural numbers: 1 2 3 4 5 6 7 8 9 10 \nSum(1..10) = 55',
      codingLab: {
        title: 'Print Uppercase A to F Using ASCII in a for Loop',
        challenge:
          'Write a `for` loop starting at ASCII `65` (\'A\') up to `70` (\'F\') printing `%c ` so the output is `A B C D E F `.',
        starterCode: `#include <stdio.h>

int main() {
    // Print A to F using ASCII 65..70 in a for loop
    return 0;
}`,
        expectedOutput: 'A B C D E F ',
        validationKeywords: ['for', '65', '70', '%c'],
        hints: [
          'for (int ch = 65; ch <= 70; ch++) { printf("%c ", ch); }'
        ]
      },
      practiceQuestions: [
        {
          id: 'u3-t4-s1-q1',
          difficulty: 'Easy',
          question: 'How many times does the initialization step inside `for (init; cond; update)` run during a normal loop?',
          options: ['Every iteration', 'Only ONCE at the very beginning', 'Only when cond fails', 'Zero times'],
          correctIndex: 1,
          hint: 'Does `i = 1` reset `i` back to 1 on every pass?',
          explanation: 'Initialization executes exactly once before the very first condition check.'
        },
        {
          id: 'u3-t4-s1-q2',
          difficulty: 'Medium',
          question: 'What prints from: for (int i = 1; i < 4; ++i) printf("%d ", i);?',
          options: ['2 3 4', '1 2 3', '1 2 3 4', '2 3'],
          correctIndex: 1,
          hint: 'Does ++i vs i++ in the update slot affect the first body pass?',
          explanation: 'On pass 1, update has NOT run yet! So i = 1 prints first, then updates to 2, prints 2, updates to 3, prints 3, updates to 4 and exits!'
        },
        {
          id: 'u3-t4-s1-q3',
          difficulty: 'Difficult',
          question: 'Which infinite loop syntax is valid in C (creating a compact "forever" for-loop)?',
          options: ['for (;;) ;', 'for (,,)', 'for (0)', 'for ()'],
          correctIndex: 0,
          hint: 'All 3 parts inside `for( ; ; )` are optional, leaving two semicolons!',
          explanation: 'In C, an omitted condition inside `for (;;)` defaults to TRUE, creating an infinite loop until break;/return.'
        }
      ],
      pointsToRemember: [
        'for order: Init (once) -> Test -> Body -> Update -> Test...',
        'Separate the 3 parts with semicolons ;, never commas.',
        'Both ++i and i++ behave identically in the for update slot.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 4 • STAGE 2: Classic Series, Factorial, Fibonacci & Prime (Pages 23, 33–37)
  // =========================================================================
  {
    id: 'c-u3-t4-s2',
    topicId: 'c-u3-t4',
    unitId: 'c-unit-3',
    courseId: 'c',
    stageNumber: 2,
    title: 'Classic for Programs: Factorial, Fibonacci, Series & Primes',
    subtitle: 'Solving Every Famous Math & Exam Series Problem in Unit-III',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Four Must-Know Exam Programs Built with One `for` Loop!',
        scenario:
          'Pages 23, 33–37 of your PDF test 4 huge C classics: **Factorial (`5! = 120`)**, **Harmonic Series (`1 + 1/2 + 1/3 + ... + 1/n`)**, **Fibonacci (`0, 1, 1, 2, 3, 5...`)**, and **Prime Check**!',
        hookQuestion: 'For Harmonic Series `1 + 1/2 + 1/3`, why does `1 / i` give `1` instead of `1.833` unless you write `1.0 / i`?!',
        missionGoal:
          'Write Factorial, Fibonacci, Harmonic/Cube series, and Prime check programs accurately using Unit 2 type-casting + Unit 3 for loops.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-III • Factorial, Series, Fibonacci & Prime (Pages 23, 33–37)',
        definition:
          'for loops cleanly implement cumulative products (factorial: fact *= i with fact = 1), floating-point series sums (sum += 1.0 / i), sliding sequences (Fibonacci: next = t1 + t2), and divisor search (prime check with flag + break).',
        keyPoints: [
          'Factorial MUST start `fact = 1;` (multiplying by 0 always stays 0!).',
          'Harmonic series Q22 (1 + 1/2 + ... + 1/n) MUST use `1.0 / i` or `(double)1 / i` so integer division does not truncate fractions to 0!',
          'Fibonacci shifts 2 variables forward each step: next = t1 + t2; t1 = t2; t2 = next;.'
        ]
      },
      learningObjectives: [
        'Initialize product accumulators to 1 and sum accumulators to 0.',
        'Compute exact fractional series sums using 1.0 / i.',
        'Trace Fibonacci and Prime flag checks accurately.'
      ],
      terminology: [
        { term: 'Factorial (n!)', definition: 'Product 1 × 2 × ... × n (0! is 1; initialize fact = 1).' },
        { term: 'Fibonacci Series', definition: '0, 1, 1, 2, 3, 5, 8... where each term equals sum of previous two.' },
        { term: 'Harmonic Series (Q22)', definition: '1 + 1/2 + 1/3 + ... + 1/n — needs floating-point 1.0 / i!' }
      ],
      explanation: `Watch the **3 Golden Habits** for Unit-III math loops:

1. **Product Loops (Factorial)** → Start at **\`1\`**, NEVER \`0\`!
   - \`int fact = 1; for (int i = 1; i <= n; i++) fact *= i;\`
2. **Fraction Series Loops (Q22: \`1 + 1/2 + ... + 1/n\`)** → Use **\`1.0 / i\`**!
   - Writing \`sum += 1 / i;\` makes \`1 / 2 = 0\`, \`1 / 3 = 0\`, giving wrong total \`1.0\`! Always write \`sum += 1.0 / i;\`!
3. **Prime Check (Pages 36–37)** → Handle \`n <= 1\` separately (\`1 is neither prime nor composite\`), then test divisors \`i = 2..n/2\`: if \`n % i == 0\`, set \`flag = 1; break;\`!`,
      realLifeExample:
        'Fibonacci ratios appear in nature (sunflower spirals), while Prime factorization secures modern RSA internet encryption!',
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'Tracing Fibonacci First 5 Terms',
        caption: 'Two sliding variables t1 and t2 march forward.',
        steps: [
          { label: 'Term 1', detail: 'print t1 (0) -> next = 0+1 = 1 -> t1=1, t2=1' },
          { label: 'Term 2', detail: 'print t1 (1) -> next = 1+1 = 2 -> t1=1, t2=2' },
          { label: 'Terms 3–5', detail: 'prints 1, 2, 3 -> Series: 0, 1, 1, 2, 3' }
        ]
      },
      gameConfig: {
        mode: 'matching',
        title: 'Match Each Exam Loop Bug to Its Instant Fix',
        instructions: 'Connect each classic mistake to why it fails and how to fix it.',
        pairs: [
          { id: 'sr1', left: 'int fact = 0; fact *= i;', right: 'Always prints 0! Initialize fact = 1', explanation: 'Zero times anything stays 0!' },
          { id: 'sr2', left: 'sum += 1 / i; // for Q22 series', right: 'Drops fractions! Use 1.0 / i instead', explanation: 'int/int truncates 1/2 and 1/3 to 0.' },
          { id: 'sr3', left: 'Check if n == 1 is prime', right: 'Special case: 1 is neither prime nor composite', explanation: 'Loop i=2..n/2 skips cleanly, so check n <= 1 explicitly!' },
          { id: 'sr4', left: 'Fibonacci order: t2 = next; t1 = t2;', right: 'Bug! t1 lost old t2 — do t1 = t2 FIRST', explanation: 'Update t1 = t2 BEFORE overwriting t2 = next!' }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    // 1. Factorial of 5
    int fact = 1;
    for (int i = 1; i <= 5; i++) fact *= i;
    printf("5! = %d\\n", fact);

    // 2. Harmonic series 1 + 1/2 + 1/3 + 1/4
    double hSum = 0.0;
    for (int i = 1; i <= 4; i++) hSum += 1.0 / i;
    printf("Series(n=4) = %.2f\\n", hSum);

    // 3. First 6 Fibonacci terms
    int t1 = 0, t2 = 1;
    printf("Fibonacci: ");
    for (int i = 1; i <= 6; i++) {
        printf("%d ", t1);
        int next = t1 + t2;
        t1 = t2;
        t2 = next;
    }
    printf("\\n");
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'for (int i = 1; i <= 4; i++) hSum += 1.0 / i;', explanation: '1.0 + 0.5 + 0.3333 + 0.25 = 2.08 cleanly preserved with 1.0 / i.' },
        { line: 't1 = t2; t2 = next;', explanation: 'Advances Fibonacci pair without overwriting t2 prematurely.' }
      ],
      expectedOutput: '5! = 120\nSeries(n=4) = 2.08\nFibonacci: 0 1 1 2 3 5 ',
      codingLab: {
        title: 'Compute Sum of Cubes 1³ + 2³ + 3³ + 4³ (Q23) & Factors of 12',
        challenge:
          'Compute `cubeSum` of numbers `1..4` (`1 + 8 + 27 + 64 = 100`) and check divisors of `12` printing `Cubes: 100 | Factors of 12: 1 2 3 4 6 12`.',
        starterCode: `#include <stdio.h>

int main() {
    int cubeSum = 0;
    // 1. Sum cubes 1..4

    printf("Cubes: %d | Factors of 12:", cubeSum);
    // 2. Print every divisor i of 12 with " %d"

    printf("\\n");
    return 0;
}`,
        expectedOutput: 'Cubes: 100 | Factors of 12: 1 2 3 4 6 12',
        validationKeywords: ['for', 'i * i * i', '12 % i == 0'],
        hints: [
          'for (int i = 1; i <= 4; i++) cubeSum += i * i * i;',
          'for (int i = 1; i <= 12; i++) if (12 % i == 0) printf(" %d", i);'
        ]
      },
      practiceQuestions: [
        {
          id: 'u3-t4-s2-q1',
          difficulty: 'Easy',
          question: 'When computing factorial with `for`, what initial value must `factorial` hold before the loop?',
          options: ['0', '1', '-1', 'n'],
          correctIndex: 1,
          hint: 'Multiplying anything by 0 produces 0!',
          explanation: 'Multiplicative accumulators start at 1 (the identity value for multiplication).'
        },
        {
          id: 'u3-t4-s2-q2',
          difficulty: 'Medium',
          question: 'In Q22 (`1 + 1/2 + 1/3 + ... + 1/n`), what does `double sum = 0; for (int i=1; i<=3; i++) sum += 1 / i;` print?',
          options: ['1.83', '1.00', '3.00', '0.00'],
          correctIndex: 1,
          hint: 'Look closely at `1 / i` when both `1` and `i` are `int`!',
          explanation: '1/1 is 1, while 1/2 and 1/3 both truncate to 0! Sum becomes 1.00 unless you write 1.0 / i.'
        },
        {
          id: 'u3-t4-s2-q3',
          difficulty: 'Difficult',
          question: 'Why does the textbook Prime Check loop only run up to `i <= n / 2` instead of `i <= n - 1`?',
          options: [
            'No integer greater than n/2 (except n itself) can evenly divide n cleanly — cutting loop checks in half!',
            'i > n/2 causes divide by zero',
            'Even numbers fail after n/2',
            'C forbids looping to n'
          ],
          correctIndex: 0,
          hint: 'Can any number larger than 50 (other than 100) divide 100 with remainder 0?',
          explanation: 'The smallest non-trivial factor pair is 2 × (n/2), so checking above n/2 finds no new proper divisors.'
        }
      ],
      pointsToRemember: [
        'Initialize sums to 0, products (factorial) to 1.',
        'Always write `1.0 / i` in fractional series sums.',
        'For Fibonacci: compute next, set t1 = t2, then set t2 = next.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 4 • STAGE 3: Nested for Loops & Multiplication Grid (Pages 18, 23 Q26)
  // =========================================================================
  {
    id: 'c-u3-t4-s3',
    topicId: 'c-u3-t4',
    unitId: 'c-unit-3',
    courseId: 'c',
    stageNumber: 3,
    title: 'Nested for Loops (Rows × Columns Grid Thinking)',
    subtitle: '1 Outer Row Runs the Entire Inner Column Loop — Printing Grids & Multiplication Tables',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Like Clock Hands: Hour Hand (Outer Loop) & Minute Hand (Inner Loop)!',
        scenario:
          'When an hour hand ticks once (Row `i`), the minute hand spins a full circle (`j = 1..cols`) before returning! Nested `for` loops let C build 2D tables, multiplication charts (Page 18), and star rectangles (`Q26`) effortlessly!',
        hookQuestion: 'If outer loop runs `3` rows and inner loop runs `4` columns, how many times total does the inner `printf` execute?',
        missionGoal:
          'Trace nested row-column execution cleanly (up to ANSI C’s 15 levels) and build rectangle & multiplication table grids.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-III • Nesting of for Loop (Pages 18, 23 Q26)',
        definition:
          'Nested loops place one complete loop inside the body of another loop. For every single iteration of the outer loop, the inner loop runs completely from start to finish.',
        keyPoints: [
          'Outer loop = ROWS (prints `\\n` AFTER the inner loop finishes one full row!).',
          'Inner loop = COLUMNS (prints items across the current row side-by-side without `\\n`).',
          'ANSI C guarantees at least 15 levels of nesting; always use DIFFERENT counter variables (`i` outer, `j` inner!).'
        ]
      },
      learningObjectives: [
        'Calculate total inner-body executions (rows × cols).',
        'Explain why `printf("\\n")` goes AFTER the inner loop braces, and why outer/inner must use different variables (`i` vs `j`).'
      ],
      terminology: [
        { term: 'Outer Loop (Row i)', definition: 'Controls which horizontal line (row 1, row 2...) is currently printing.' },
        { term: 'Inner Loop (Col j)', definition: 'Runs completely once per row to print all characters/numbers across that line.' }
      ],
      explanation: `Every 2D pattern or table follows ONE simple rule:
- **Outer loop (\`i\`)** = Pick a Row → **Inner loop (\`j\`)** = Fill that Row across → **Print Newline (\`\\n\`)** → Repeat for next Row!

### Look at Q26 (3 rows of 6 stars):
\`\`\`c
for (int i = 1; i <= 3; i++) {         // 3 rows
    for (int j = 1; j <= 6; j++) {     // 6 stars per row
        printf("*");
    }
    printf("\\n");                     // Move down to next row!
}
\`\`\`
Never use the same variable \`i\` in BOTH outer and inner loops — reusing \`i\` corrupts the outer counter!`,
      realLifeExample:
        'A cinema theater seat chart prints Row 1 Seats 1..10, hits Enter, then Row 2 Seats 1..10 — classic outer-row × inner-seat nested loop!',
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'How Nested Loop Builds a 3 × 4 Multiplication Table',
        caption: 'Each outer row completes all inner columns before \\n.',
        steps: [
          { label: 'Row i = 1', detail: 'Inner j = 1..4 prints: 1  2  3  4  -> then \\n' },
          { label: 'Row i = 2', detail: 'Inner j = 1..4 prints: 2  4  6  8  -> then \\n' },
          { label: 'Row i = 3', detail: 'Inner j = 1..4 prints: 3  6  9  12 -> done! (3 × 4 = 12 cells)' }
        ]
      },
      gameConfig: {
        mode: 'predict-output',
        title: 'Nested Loop Execution & Count Quiz',
        instructions: 'Multiply outer passes × inner passes or watch where \\n sits!',
        challenges: [
          {
            id: 'nl-1',
            prompt: 'How many total times does printf("#"); run?',
            code: 'for (int i = 1; i <= 4; i++) {\n    for (int j = 1; j <= 5; j++) {\n        printf("#");\n    }\n}',
            options: ['9', '20', '4', '5'],
            correctIndex: 1,
            explanation: '4 outer iterations × 5 inner iterations each = 20 total # printed!'
          },
          {
            id: 'nl-2',
            prompt: 'Oops — what happens when printf("\\n") is placed INSIDE the inner loop by mistake?',
            code: 'for (int i = 1; i <= 2; i++) {\n    for (int j = 1; j <= 3; j++) {\n        printf("*");\n        printf("\\n");\n    }\n}',
            options: ['2 rows of 3 stars', '6 stars stacked vertically 1 per line!', '3 rows of 2 stars', 'Compile Error'],
            correctIndex: 1,
            explanation: 'Because \\n runs after EVERY single star inside the inner loop, all 6 stars print vertically on 6 separate lines!'
          }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    // 3x4 Multiplication Grid (simplified Page 18)
    for (int i = 1; i <= 3; i++) {
        for (int j = 1; j <= 4; j++) {
            printf("%d\\t", i * j);
        }
        printf("\\n");
    }
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'for (int i = 1; i <= 3; i++)', explanation: 'Outer loop walks through rows 1, 2, 3.' },
        { line: 'for (int j = 1; j <= 4; j++)', explanation: 'Inner loop resets j = 1 every single row and prints columns 1..4.' },
        { line: 'printf("\\n");', explanation: 'Sits OUTSIDE inner loop so newline triggers once per completed row.' }
      ],
      expectedOutput: '1\t2\t3\t4\t\n2\t4\t6\t8\t\n3\t6\t9\t12\t',
      codingLab: {
        title: 'Print the 3×6 Star Rectangle (PDF Q26)',
        challenge:
          'Write a nested `for` loop printing 3 rows of `******` (6 stars per row) matching Question Bank #26 on Page 23.',
        starterCode: `#include <stdio.h>

int main() {
    // Outer loop 3 rows, inner loop 6 stars, then \n per row
    return 0;
}`,
        expectedOutput: '******\n******\n******',
        validationKeywords: ['for', 'printf("*")', '\\n'],
        hints: [
          'for (int i = 1; i <= 3; i++) { for (int j = 1; j <= 6; j++) printf("*"); printf("\\n"); }'
        ]
      },
      practiceQuestions: [
        {
          id: 'u3-t4-s3-q1',
          difficulty: 'Easy',
          question: 'When printing a 2D pattern using `i` and `j`, where should `printf("\\n");` be placed?',
          options: [
            'Inside the inner j loop',
            'Inside the outer i loop, right AFTER the inner j loop closes',
            'Above the outer loop',
            'Never needed'
          ],
          correctIndex: 1,
          hint: 'One newline ends one entire row.',
          explanation: 'Place printf("\\n"); right after the inner column loop finishes so each outer row starts on a fresh line.'
        },
        {
          id: 'u3-t4-s3-q2',
          difficulty: 'Medium',
          question: 'According to FCP Unit-III Page 18, how many levels of nested loops are allowed in ANSI C at minimum?',
          options: ['Up to 3 levels', 'Up to 15 levels (more on some compilers)', 'Only 2 levels', 'Unlimited by rule'],
          correctIndex: 1,
          hint: 'Check the 4th bullet on Page 18!',
          explanation: 'Page 18 specifically notes ANSI C allows up to 15 levels of nesting, though modern compilers support more.'
        },
        {
          id: 'u3-t4-s3-q3',
          difficulty: 'Difficult',
          question: 'For outer `i = 1..3` and inner `j = 1..4`, how many times is `j = 1` initialization executed?',
          options: ['1 time', '3 times (once at the start of every outer iteration!)', '4 times', '12 times'],
          correctIndex: 1,
          hint: 'Each time the outer loop enters its body, the inner loop starts fresh!',
          explanation: 'Every outer iteration (3 total) starts the inner loop fresh from j = 1.'
        }
      ],
      pointsToRemember: [
        'Total inner passes = outer passes × inner passes.',
        'Always use distinct counter variables (`i`, `j`) for outer and inner loops.',
        'Put `printf("\\n");` in the outer loop AFTER the inner loop finishes.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 4 • STAGE 4: Triangle & Number Pyramid Patterns (Pages 23, 24, 37–39)
  // =========================================================================
  {
    id: 'c-u3-t4-s4',
    topicId: 'c-u3-t4',
    unitId: 'c-unit-3',
    courseId: 'c',
    stageNumber: 4,
    title: 'Pattern Printing: Triangles & Number Pyramids',
    subtitle: 'Connecting `j <= i` to Grow Patterns Line by Line (`*` and `1 / 2 2 / 3 3 3`)',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'One Tiny Change (`j <= 6` -> `j <= i`) Turns a Box Into a Pyramid!!',
        scenario:
          'Earlier, every row printed `6` columns (`j <= 6`), forming a rectangle. What if Row 1 prints `1` column, Row 2 prints `2`, Row 3 prints `3`? Just link inner loop limit `j <= i` directly to the row number `i`!',
        hookQuestion: 'Inside `for (i=1..5) for (j=1..i)`, what is the difference between printing `i` vs printing `j`?!',
        missionGoal:
          'Master Half Pyramid #17 (`1 / 2 2 / 3 3 3`), Triangle #19 (`* / ** / ***`), and Row Column `1 / 1 2 / 1 2 3` patterns!'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-III • Pattern Printing #17, #19, Q25 (Pages 23–24, 37–39)',
        definition:
          'Triangular patterns vary the inner loop bound with the current outer row `i` (`for (j = 1; j <= i; j++)`). Printing `i` repeats the row number across the row; printing `j` counts 1..i across each row.',
        keyPoints: [
          'Link inner bound to row: `for (j = 1; j <= i; j++)` prints 1 item on row 1, 2 items on row 2, etc.',
          'Print `i` -> `1` / `2 2` / `3 3 3` (Program #17, Page 38).',
          'Print `j` -> `1` / `1 2` / `1 2 3` / `1 2 3 4` (Q25, Page 23 — noting PDF Q25 accidentally omitted row 3!).'
        ]
      },
      learningObjectives: [
        'Distinguish printing `i` (row-constant) vs printing `j` (column-increasing) vs printing `*`.',
        'Build any right-angled pyramid up to N rows.'
      ],
      terminology: [
        { term: 'Row-Dependent Inner Bound (`j <= i`)', definition: 'Makes each successive row grow by 1 extra item.' }
      ],
      explanation: `Remember this cheat code for EVERY Unit-III pattern exam question:
1. **Outer loop (\`i = 1..rows\`)** counts which row you are on.
2. **Inner loop (\`j = 1..i\`)** decides **how many** items print on that row!
3. **What do you put inside \`printf(...)\`?**
   - \`printf("*");\` → **Star Triangle** (\`*\`, \`**\`, \`***\` — Page 39 #19)
   - \`printf("%d ", i);\` → **Same number per row** (\`1\`, \`2 2\`, \`3 3 3\` — Page 38 #17)
   - \`printf("%d ", j);\` → **Counting across each row** (\`1\`, \`1 2\`, \`1 2 3\` — Page 23 Q25)`,
      realLifeExample:
        'Staircase steps grow one block wider on every floor down (`row i` has `i` blocks)!',
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'Comparing printf(i) vs printf(j) vs printf("*")',
        caption: 'All three use the exact same loop skeleton!',
        steps: [
          { label: 'Row 1 (i=1, j=1)', detail: 'printf(i)->1 | printf(j)->1 | printf("*")->*' },
          { label: 'Row 2 (i=2, j=1..2)', detail: 'printf(i)->2 2 | printf(j)->1 2 | printf("*")->**' },
          { label: 'Row 3 (i=3, j=1..3)', detail: 'printf(i)->3 3 3 | printf(j)->1 2 3 | printf("*")->***' }
        ]
      },
      gameConfig: {
        mode: 'matching',
        title: 'Match Each Inner `printf` to Its Exact Pyramid Output!',
        instructions: 'Assume `for(i=1; i<=3; i++) { for(j=1; j<=i; j++) ... printf("\\n"); }`.',
        pairs: [
          { id: 'pat1', left: 'printf("%d ", i);', right: '1 / 2 2 / 3 3 3 (Program #17)', explanation: 'i stays constant throughout inner j loop.' },
          { id: 'pat2', left: 'printf("%d ", j);', right: '1 / 1 2 / 1 2 3 (Q25)', explanation: 'j resets to 1 and climbs up to i on each row.' },
          { id: 'pat3', left: 'printf("*");', right: '* / ** / *** (Program #19)', explanation: 'Prints a star on every j pass.' },
          { id: 'pat4', left: 'Change inner limit to j <= 3', right: 'Rectangle of 3 rows × 3 cols', explanation: 'Fixed inner limit prints a rectangular grid.' }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int rows = 4;
    for (int i = 1; i <= rows; i++) {
        for (int j = 1; j <= i; j++) {
            printf("%d ", i);
        }
        printf("\\n");
    }
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'for (int j = 1; j <= i; j++)', explanation: 'Bounds columns to current row i.' },
        { line: 'printf("%d ", i);', explanation: 'Prints row number i repeatedly -> 1, 2 2, 3 3 3, 4 4 4 4.' }
      ],
      expectedOutput: '1 \n2 2 \n3 3 3 \n4 4 4 4 ',
      codingLab: {
        title: 'Print the 4-Row Star Triangle (* to ****)',
        challenge:
          'Write nested loops for `rows = 4` printing `*` (Row 1), `**` (Row 2), `***` (Row 3), `****` (Row 4).',
        starterCode: `#include <stdio.h>

int main() {
    int rows = 4;
    // Nested loops with j <= i printing "*"
    return 0;
}`,
        expectedOutput: '*\n**\n***\n****',
        validationKeywords: ['for', 'j <= i', 'printf("*")'],
        hints: [
          'for (int i = 1; i <= rows; i++) { for (int j = 1; j <= i; j++) printf("*"); printf("\\n"); }'
        ]
      },
      practiceQuestions: [
        {
          id: 'u3-t4-s4-q1',
          difficulty: 'Easy',
          question: 'Inside `for(i=1; i<=5; i++) for(j=1; j<=i; j++)`, which statement produces `1` / `1 2` / `1 2 3`?',
          options: ['printf("%d ", i);', 'printf("%d ", j);', 'printf("%d ", rows);', 'printf("*");'],
          correctIndex: 1,
          hint: 'Notice values count 1, 2, 3 across columns!',
          explanation: 'Column counter j starts at 1 every row and counts up to i.'
        },
        {
          id: 'u3-t4-s4-q2',
          difficulty: 'Medium',
          question: 'How many total digits print in the 5-row Half Pyramid (`i = 1..5, j = 1..i`)?',
          options: ['5', '10', '15', '25'],
          correctIndex: 2,
          hint: 'Count: 1 + 2 + 3 + 4 + 5.',
          explanation: 'Row lengths 1 + 2 + 3 + 4 + 5 = 15 items total!'
        },
        {
          id: 'u3-t4-s4-q3',
          difficulty: 'Difficult',
          question: 'How can you make a pyramid print continuous running numbers (`1` / `2 3` / `4 5 6`)?',
          options: [
            'Print i + j',
            'Maintain a separate counter `int num = 1;` outside the loops and write `printf("%d ", num++);` inside inner loop!',
            'Use j * i',
            'Start i at 0'
          ],
          correctIndex: 1,
          hint: 'You need a counter that does NOT reset at each row!',
          explanation: 'A counter `num` initialized before the outer loop keeps incrementing smoothly across every row (Floyd’s triangle!).'
        }
      ],
      pointsToRemember: [
        'Use j <= i for growing pyramids.',
        'Print i for constant-per-row patterns (2 2); print j for column counts (1 2).'
      ]
    }
  },

  // =========================================================================
  // TOPIC 4 • STAGE 5: Inverted & Character Pyramids (Pages 25, 38–39)
  // =========================================================================
  {
    id: 'c-u3-t4-s5',
    topicId: 'c-u3-t4',
    unitId: 'c-unit-3',
    courseId: 'c',
    stageNumber: 5,
    title: 'Inverted Pyramids & Character Alphabet Patterns',
    subtitle: 'Flipping Outer Loop Downward (`i = rows; i >= 1; i--`) & Stepping Characters (`A / B B / C C C`)',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Turn Any Pyramid Upside Down or Swap Numbers for Letters in 1 Edit!',
        scenario:
          'Pages 38–39 of FCP Unit-III show two awesome twists: **Inverted Half Pyramid** (`5 5 5 5 5` down to `1`) and **Character Pyramid** (`A`, `B B`, `C C C`, `D D D D`, `E E E E E`). Look how tiny the code change is!',
        hookQuestion: 'How does `char character = \'A\'; character++;` turn `\'A\'` into `\'B\'`?!',
        missionGoal:
          'Build inverted descending pyramids (#18) and ASCII character pyramids (#20) cleanly.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-III • Programs #18 & #20 (Pages 25, 38–39)',
        definition:
          'Inverting a pyramid flips the outer loop to decrement from `rows` down to `1` (`for (i = rows; i >= 1; i--)`) while keeping inner loop `j = 1..i`. Character patterns initialize `char ch = \'A\';` and increment `ch++` per row because C stores chars as ASCII integers!',
        keyPoints: [
          'Inverted outer loop: `for (int i = rows; i >= 1; i--)` shrinks inner count `1..i` from `rows` down to `1`.',
          'Character increment: `\'A\'` (65) + 1 = `\'B\'` (66)! So `character++;` after `printf("\\n")` steps A -> B -> C!'
        ]
      },
      learningObjectives: [
        'Convert an upward pyramid into an inverted descending pyramid.',
        'Print ASCII letter pyramids using char variables cleanly.'
      ],
      terminology: [
        { term: 'Inverted Pyramid', definition: 'Shrinking pattern driven by decrementing outer counter `i--` from N down to 1.' },
        { term: 'ASCII Character Stepping', definition: 'Using `character++` (or `\'A\' + i`) to advance characters A -> B -> C cleanly.' }
      ],
      explanation: `Two 1-line tricks unlock the rest of Unit-III's pattern bank:

### Trick 1: Flip Any Pyramid Upside-Down (Program #18)
Just run the outer loop **backwards**:
\`\`\`c
for (int i = 5; i >= 1; i--) {     // 5, 4, 3, 2, 1!
    for (int j = 1; j <= i; j++) { // Still j = 1..i!
        printf("%d ", i);
    }
    printf("\\n");
}
\`\`\`

### Trick 2: Character Pyramid (Program #20)
Start \`char ch = 'A';\` before the loop, print \`"%c ", ch\`, and write **\`ch++;\`** right after \`printf("\\n");\`! (Row 0 prints \`A\`, Row 1 prints \`B B\`, Row 2 prints \`C C C\`!)`,
      realLifeExample:
        'Menu tier generators and spreadsheet column headers (A, B, C...) step through characters by adding 1 to ASCII \'A\'!',
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'Stepping Inverted & Character Rows',
        caption: 'Outer decrement shrinks width; char++ advances letters.',
        steps: [
          { label: 'Inverted Row i = 4', detail: 'Prints four 4s: 4 4 4 4' },
          { label: 'Char Row 0 (ch=\'A\')', detail: 'Prints A -> ch++ becomes \'B\'' },
          { label: 'Char Row 1 (ch=\'B\')', detail: 'Prints B B -> ch++ becomes \'C\'' }
        ]
      },
      gameConfig: {
        mode: 'predict-output',
        title: 'Predict Inverted & Character Pyramid Lines!',
        instructions: 'Watch loop start/end bounds and where ch++ executes!',
        challenges: [
          {
            id: 'icp-1',
            prompt: 'What is Row 1 (first line) of Inverted Half Pyramid with rows = 4?',
            code: 'for (int i = 4; i >= 1; i--) {\n    for (int j = 1; j <= i; j++) printf("%d ", i);\n    printf("\\n");\n}',
            options: ['4', '4 3 2 1', '4 4 4 4', '1 2 3 4'],
            correctIndex: 2,
            explanation: 'On pass 1, i = 4, and j loops 1..4 printing i (4) four times: 4 4 4 4!'
          },
          {
            id: 'icp-2',
            prompt: 'Oops! What if `ch++;` is placed INSIDE the inner j loop instead of after `\\n`?!',
            code: 'char ch = \'A\';\nfor (int i = 0; i < 3; i++) {\n    for (int j = 0; j <= i; j++) {\n        printf("%c ", ch++);\n    }\n    printf("\\n");\n}',
            options: ['A / B B / C C C', 'A / B C / D E F', 'A / A A / A A A', 'Compile Error'],
            correctIndex: 1,
            explanation: 'Incrementing ch inside the inner loop changes letter on EVERY print: Row 1 A, Row 2 B C, Row 3 D E F!'
          }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    char ch = 'A';
    for (int i = 0; i < 5; i++) {
        for (int j = 0; j <= i; j++) {
            printf("%c ", ch);
        }
        printf("\\n");
        ch++;
    }
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'printf("%c ", ch);', explanation: 'Prints current letter repeatedly across the row.' },
        { line: 'ch++;', explanation: 'Advances ASCII value after completing the row (\'A\' -> \'B\' -> \'C\').' }
      ],
      expectedOutput: 'A \nB B \nC C C \nD D D D \nE E E E E ',
      codingLab: {
        title: 'Build the 4-Row Inverted Number Pyramid (4 4 4 4 -> 1)',
        challenge:
          'Write nested loops with `int rows = 4;` decrementing `i` from `4` down to `1` printing `4444` (with spaces? Let\'s print without trailing space issue using `%d` -> `4444\\n333\\n22\\n1`).',
        starterCode: `#include <stdio.h>

int main() {
    int rows = 4;
    // Outer i from rows down to 1; inner j from 1 to i printing i (no spaces)
    return 0;
}`,
        expectedOutput: '4444\n333\n22\n1',
        validationKeywords: ['for', 'i--', 'j <= i'],
        hints: [
          'for (int i = rows; i >= 1; i--) { for (int j = 1; j <= i; j++) printf("%d", i); printf("\\n"); }'
        ]
      },
      practiceQuestions: [
        {
          id: 'u3-t4-s5-q1',
          difficulty: 'Easy',
          question: 'How do you invert a triangle (`rows` stars down to `1` star) without changing the inner loop?',
          options: [
            'Change outer loop to decrement: for (i = rows; i >= 1; i--)',
            'Replace printf with scanf',
            'Change i++ to i += 2',
            'Remove inner loop'
          ],
          correctIndex: 0,
          hint: 'Keep j = 1..i and let i count downward!',
          explanation: 'Running i from rows down to 1 shrinks inner limit `j <= i` each row.'
        },
        {
          id: 'u3-t4-s5-q2',
          difficulty: 'Medium',
          question: 'If `char c = \'C\'; c++;`, what is `c`?',
          options: ["'B'", "'D'", "'C1'", 'Compile Error'],
          correctIndex: 1,
          hint: 'ASCII values of letters A–Z are consecutive integers.',
          explanation: "'C' is ASCII 67; incrementing gives 68, which is 'D'."
        },
        {
          id: 'u3-t4-s5-q3',
          difficulty: 'Difficult',
          question: 'What is printed on Row 4 (i=4) by: for(i=1; i<=4; i++) { for(j=1; j<=4-i; j++) printf(" "); for(j=1; j<=i; j++) printf("*"); printf("\\n"); }?',
          options: ['   *', '****', '  **', '*'],
          correctIndex: 1,
          hint: 'On Row 4, 4 - i = 0 spaces print, followed by i = 4 stars!',
          explanation: 'That right-aligned pattern prints 0 spaces and 4 stars on the final row: `****`!'
        }
      ],
      pointsToRemember: [
        'Decrement outer counter (`i--`) to invert any triangle cleanly.',
        'Step characters via `ch++` since `char` stores consecutive ASCII integers.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 4 • STAGE 6: Comparison of for, while & do-while (Page 19) + Lab
  // =========================================================================
  {
    id: 'c-u3-t4-s6',
    topicId: 'c-u3-t4',
    unitId: 'c-unit-3',
    courseId: 'c',
    stageNumber: 6,
    title: 'Loop Master Comparison: for vs while vs do-while',
    subtitle: 'Full FCP Page 19 Comparison Table & Choosing the Best Loop Every Time',
    passingScorePercent: 60,
    xpReward: 120,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'The #1 Unit-III 6-Mark Theory Question!',
        scenario:
          'Page 19 of your PDF gives a full 6-point table comparing **for**, **while**, and **do-while**, and Question Bank Q13 asks for it directly! Let’s lock in every difference and apply it in a live lab.',
        hookQuestion: 'Which loop fits BEST when (a) exact count = 1..10, (b) divide digits until 0, and (c) show menu at least once?',
        missionGoal:
          'Master all 6 comparison rows from FCP Unit-III Page 19 and convert loops fluently between for and while.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-III • Comparison of the Loops (Page 19, Q13)',
        definition:
          'for and while are entry-controlled loops (0+ runs, no trailing semicolon after condition), whereas do-while is exit-controlled (1+ runs, mandatory semicolon after condition). for integrates init and update inside its header, making it ideal for known iteration counts.',
        keyPoints: [
          'Entry-controlled: `for` and `while` (body runs 0 times if condition starts false).',
          'Exit-controlled: `do-while` (body runs at least 1 time even if condition starts false).',
          'Use `for` when number of iterations is KNOWN; use `while`/`do-while` when stopping depends on a changing value or user input!'
        ]
      },
      learningObjectives: [
        'Select the ideal loop among for, while, and do-while for any scenario.',
        'Translate any counting `for` loop cleanly into an equivalent `while` loop.'
      ],
      terminology: [
        { term: 'Definite vs Indefinite Iteration', definition: 'Known repetition count (for) vs unknown runtime stop condition (while / do-while).' }
      ],
      explanation: `Review all **6 Differences From FCP Page 19**:
1. **Syntax**: \`for(init; cond; update)\` keeps all three inside \`()\`; \`while(cond)\` and \`do { } while(cond);\` put init outside and update inside the body.
2. **Control Type**: \`for\` & \`while\` = **Entry-controlled**; \`do-while\` = **Exit-controlled**.
3. **First Pass When False**: \`for\` & \`while\` execute **0 times**; \`do-while\` executes **1 time**.
4. **Semicolon After Condition**: \`for\` & \`while\` have **NO semicolon**; \`do-while\` **MUST have \`;\`**.
5. **Best Use**: \`for\` when iteration count is **known** (\`1..n\`, patterns, arrays); \`while\` / \`do-while\` when count is **unknown** (digits, user retry).`,
      realLifeExample:
        'Grading 30 known exam papers = for (i=1..30); reading customer requests until "Close" = while; showing ATM welcome screen = do-while!',
      comparisonTables: [
        {
          title: 'FCP Unit-III Page 19 Loop Comparison Table',
          headers: ['Criterion', 'for Loop', 'while Loop', 'do-while Loop'],
          rows: [
            ['Control Type', 'Entry-controlled (Pre-test)', 'Entry-controlled (Pre-test)', 'Exit-controlled (Post-test)'],
            ['If first test is False', '0 executions', '0 executions', '1 execution'],
            ['Trailing `;` after cond', 'No', 'No', 'Yes -> } while(cond);'],
            ['Init & Update in header?', 'Yes (compact)', 'No (manual)', 'No (manual)'],
            ['Best suited when', 'Iteration count is KNOWN', 'Iteration count is UNKNOWN', 'Must run >= 1 time first']
          ]
        }
      ],
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'Loop Picker Decision Tree',
        caption: 'Match the problem constraint to the right loop.',
        steps: [
          { label: 'Known 1..N count or nested grid?', detail: 'Pick for loop!' },
          { label: 'Unknown count, ok to run 0 times?', detail: 'Pick while loop!' },
          { label: 'Must run AT LEAST ONCE before checking?', detail: 'Pick do-while loop!' }
        ]
      },
      gameConfig: {
        mode: 'classify',
        title: 'Pick the Best Loop for Each Task!',
        instructions: 'Match each task to for, while, or do-while.',
        buckets: [
          { id: 'for', label: 'for loop (Known count)' },
          { id: 'while', label: 'while loop (Unknown, 0+ runs)' },
          { id: 'dowhile', label: 'do-while (At least 1 run)' }
        ],
        classifyItems: [
          { id: 'lp1', prompt: 'Print first 10 natural numbers & multiplication table', correctBucketId: 'for', explanation: 'Exact count 1..10 is known upfront.' },
          { id: 'lp2', prompt: 'Print 5×5 star pyramid pattern', correctBucketId: 'for', explanation: 'Known rows and columns fit nested for cleanly.' },
          { id: 'lp3', prompt: 'Reverse digits of unknown length integer (n > 0)', correctBucketId: 'while', explanation: 'If n == 0 runs 0 times; digit count unknown upfront.' },
          { id: 'lp4', prompt: 'Display ATM menu at least once until user picks Exit', correctBucketId: 'dowhile', explanation: 'Must run once before testing exit choice.' }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    // Same sum-of-even-squares (2^2 + 4^2 + 6^2 = 56) using for:
    int sumEvenSq = 0;
    for (int i = 2; i <= 6; i += 2) {
        sumEvenSq += i * i;
    }
    printf("Sum of squares of even numbers (2..6) = %d\\n", sumEvenSq);
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'for (int i = 2; i <= 6; i += 2)', explanation: 'Steps cleanly by +2 across even integers 2, 4, 6 (PDF Q24!).' }
      ],
      expectedOutput: 'Sum of squares of even numbers (2..6) = 56',
      codingLab: {
        title: 'Solve Q24: Sum of Squares of Even Numbers (2..10)',
        challenge:
          'Write a `for` loop stepping `i` by `2` from `2` up to `10` (`2² + 4² + 6² + 8² + 10² = 220`) and print `Even Squares Sum: 220`.',
        starterCode: `#include <stdio.h>

int main() {
    int total = 0;
    // Step i from 2 to 10 by += 2 and add i*i to total

    printf("Even Squares Sum: %d\\n", total);
    return 0;
}`,
        expectedOutput: 'Even Squares Sum: 220',
        validationKeywords: ['for', 'i += 2', 'i * i'],
        hints: [
          'for (int i = 2; i <= 10; i += 2) total += i * i;'
        ]
      },
      practiceQuestions: [
        {
          id: 'u3-t4-s6-q1',
          difficulty: 'Easy',
          question: 'Which two loops in C are Entry-Controlled?',
          options: ['while and do-while', 'for and do-while', 'for and while', 'if and switch'],
          correctIndex: 2,
          hint: 'Only ONE C loop checks at the bottom.',
          explanation: 'Both `for` and `while` check conditions at entry (before body executes).'
        },
        {
          id: 'u3-t4-s6-q2',
          difficulty: 'Medium',
          question: 'Which loop puts initialization, condition check, and counter update directly inside its syntax header?',
          options: ['while', 'do-while', 'for', 'goto'],
          correctIndex: 2,
          hint: 'Three semicolon-separated slots inside parentheses!',
          explanation: 'As Page 19 highlights, initialization and updating are part of `for` syntax.'
        },
        {
          id: 'u3-t4-s6-q3',
          difficulty: 'Difficult',
          question: 'Every valid `for (init; cond; update) { body; }` loop can be rewritten using `while` — EXCEPT what happens if `continue;` is inside `body`?',
          options: [
            'They always behave 100% identically',
            'In `for`, `continue;` still runs `update`; in naive `while` with `update` at the bottom, `continue;` SKIPS `update`!',
            'while rejects continue;',
            'for skips cond on continue;'
          ],
          correctIndex: 1,
          hint: 'Preview of Topic 5! Think where update lives in `for` vs `while`!',
          explanation: 'In a `for` loop, `continue` jumps to `update` BEFORE re-testing `cond`, whereas in `while`, `continue` jumps past the bottom update line straight to `while(cond)`!'
        }
      ],
      pointsToRemember: [
        'for: entry-controlled, ideal for known iteration counts & patterns.',
        'while: entry-controlled, ideal for unknown iteration counts.',
        'do-while: exit-controlled (runs >= 1 time, trailing `;`).'
      ]
    }
  }
];

