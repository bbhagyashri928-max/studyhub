import { Stage } from '@/types';

const NOW = '2026-12-09T00:00:00Z';

export const topic3Stages: Stage[] = [
  // =========================================================================
  // TOPIC 3 • STAGE 1: Loop Anatomy & Entry vs Exit-Controlled Loops (Pages 13–14)
  // =========================================================================
  {
    id: 'c-u3-t3-s1',
    topicId: 'c-u3-t3',
    unitId: 'c-unit-3',
    courseId: 'c',
    stageNumber: 1,
    title: 'Loop Anatomy: Entry-Controlled vs Exit-Controlled',
    subtitle: 'Check Ticket BEFORE Riding (while/for) vs Try Ride FIRST, Check After (do-while)',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Why Copy-Paste `printf` 100 Times When 3 Lines Can Loop Forever Until Done?!',
        scenario:
          'Every loop in C has **4 essential parts** (FCP Page 13) and falls into one of **two big categories**: testing the condition **at the door before entering** vs **testing at the exit after running once**!',
        hookQuestion: 'If the loop condition starts out FALSE right away, how many times does `while` run vs `do-while`?',
        missionGoal:
          'Master the 4 steps of every loop and tell Entry-Controlled (pre-test) apart from Exit-Controlled (post-test) loops.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-III • Section 3.2: Loops & Entry vs Exit Control (Pages 13–14)',
        definition:
          'Looping executes a block of statements repeatedly until a termination condition becomes false. Entry-controlled loops test at the top (0+ runs), whereas exit-controlled loops test at the bottom (1+ runs).',
        keyPoints: [
          '4 General Loop Steps (Page 13): (1) Initialize loop variable, (2) Execute loop body, (3) Test condition, (4) Update loop variable.',
          'Entry-Controlled (Pre-test): `while` and `for` check condition FIRST -> 0 runs if initially false.',
          'Exit-Controlled (Post-test): `do-while` checks condition LAST -> ALWAYS executes at least 1 time!'
        ]
      },
      learningObjectives: [
        'List the 4 parts of every valid loop (Initialize, Test, Body, Update).',
        'Contrast Entry-controlled (while, for) and Exit-controlled (do-while) behavior when initial condition is false.'
      ],
      terminology: [
        { term: 'Entry-Controlled (Pre-test)', definition: 'Tests condition BEFORE body runs (`while`, `for`). Zero runs if false initially.' },
        { term: 'Exit-Controlled (Post-test)', definition: 'Runs body FIRST, then tests condition at bottom (`do-while`). At least 1 run guaranteed.' },
        { term: 'Loop Control Variable', definition: 'Variable (like i or n) checked in the condition and updated each pass so the loop eventually stops.' }
      ],
      explanation: `Think of entering a movie theater vs a "try before you subscribe" free sample:

### 1. Entry-Controlled Loop (\`while\`, \`for\`) — Check Ticket at Door!
1. Check condition FIRST at the top diamond.
2. If False on pass 1 → body runs **0 times**!

### 2. Exit-Controlled Loop (\`do-while\`) — Free Taste First!
1. Run loop body **once** unconditionally.
2. THEN check condition at the bottom diamond to decide whether to repeat (**at least 1 run guaranteed!**).

### 3. The 4 Steps Every Healthy Loop Needs (Page 13)
1. **Initialize**: \`int i = 1;\`
2. **Test Condition**: \`i <= 5\`
3. **Body**: \`printf("%d ", i);\`
4. **Update**: \`i++;\` *(Miss this step -> INFINITE LOOP!)*`,
      realLifeExample:
        'Reading a PIN from a user uses Exit-Controlled (do-while): ask for the PIN at least ONCE before checking if it matched! Checking unread messages in an inbox uses Entry-Controlled (while): if 0 messages, run 0 times!',
      comparisonTables: [
        {
          title: 'Entry-Controlled vs Exit-Controlled (Pages 14, 19)',
          headers: ['Feature', 'Entry-Controlled (while / for)', 'Exit-Controlled (do-while)'],
          rows: [
            ['Where is condition checked?', 'Top (BEFORE entering body)', 'Bottom (AFTER running body)'],
            ['Minimum runs if condition starts False', '0 times', '1 time'],
            ['Also called', 'Pre-test loop', 'Post-test loop'],
            ['Semicolon after condition?', 'No', 'Yes -> } while (cond);']
          ]
        }
      ],
      visualDemo: {
        visualType: 'flowchart-svg',
        title: 'Entry-Controlled (while) vs Exit-Controlled (do-while)',
        caption: 'Compare condition diamond BEFORE body vs AFTER body (Page 14).',
        steps: [
          { label: 'Pre-Test (while / for)', detail: 'Condition Diamond -> True -> Body -> loop back.', symbolShape: 'diamond' },
          { label: 'Post-Test (do-while)', detail: 'Body Box runs FIRST -> Condition Diamond -> True -> repeat!', symbolShape: 'rectangle' }
        ]
      },
      gameConfig: {
        mode: 'sequence',
        title: 'Order the 4 Steps of an Entry-Controlled Loop!',
        instructions: 'Drop the 4 steps in exact execution order to print 1..3 cleanly.',
        sequenceItems: [
          { id: 'lp1', label: '1. Initialize counter (int i = 1;)', detail: 'Sets starting value once before entering loop.' },
          { id: 'lp2', label: '2. Test Condition (i <= 3?)', detail: 'Checked BEFORE running loop body.' },
          { id: 'lp3', label: '3. Execute Loop Body (printf)', detail: 'Runs only when condition is True.' },
          { id: 'lp4', label: '4. Update Counter (i++) & Repeat', detail: 'Changes counter so loop advances toward stopping!' }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int x = 10;

    while (x < 5) { // Entry-controlled: 10 < 5 is FALSE -> 0 runs!
        printf("while ran!\\n");
        x++;
    }

    do { // Exit-controlled: runs body ONCE before testing 10 < 5!
        printf("do-while ran once even though x = %d!\\n", x);
        x++;
    } while (x < 5);

    return 0;
}`,
      lineByLineExplanation: [
        { line: 'while (x < 5)', explanation: 'Condition checked at entry: 10 < 5 is false -> body completely skipped.' },
        { line: 'do { ... } while (x < 5);', explanation: 'Body prints once, THEN checks 11 < 5 -> exits loop.' }
      ],
      expectedOutput: 'do-while ran once even though x = 10!',
      codingLab: {
        title: 'Verify Zero Runs vs One Run on False Condition',
        challenge:
          'Complete the `do-while` loop with `int count = 5;` so `while (count < 3)` runs `0` times and `do-while` runs `1` time printing `Entered once: 5`.',
        starterCode: `#include <stdio.h>

int main() {
    int count = 5;
    while (count < 3) {
        printf("While: %d\\n", count);
    }

    // Add do { ... } while (count < 3); printing "Entered once: %d\\n"
    return 0;
}`,
        expectedOutput: 'Entered once: 5',
        validationKeywords: ['do', 'while', ';'],
        hints: [
          'Write: do { printf("Entered once: %d\\n", count); } while (count < 3);'
        ]
      },
      practiceQuestions: [
        {
          id: 'u3-t3-s1-q1',
          difficulty: 'Easy',
          question: 'Which loop is guaranteed to execute at least ONCE even if its condition starts out false?',
          options: ['for loop', 'while loop', 'do-while loop', 'simple if'],
          correctIndex: 2,
          hint: 'Exit-controlled loop checks at the bottom!',
          explanation: 'do-while evaluates its test expression after executing the loop body once.'
        },
        {
          id: 'u3-t3-s1-q2',
          difficulty: 'Medium',
          question: 'If you forget the update statement (e.g., i++;) inside a while loop where i starts at 1 and condition is i <= 5, what happens?',
          options: [
            'Loop exits after 5 runs automatically',
            'Compile Error',
            'Infinite loop (runs forever until timed out or killed)',
            'Runs 0 times'
          ],
          correctIndex: 2,
          hint: 'Will 1 <= 5 ever become false if i never changes?',
          explanation: 'Because i stays 1 forever, the test condition remains true endlessly — causing an infinite loop.'
        },
        {
          id: 'u3-t3-s1-q3',
          difficulty: 'Difficult',
          question: 'Why are `while` and `for` called "pre-test" loops?',
          options: [
            'They test syntax before compiling',
            'They evaluate the test condition BEFORE executing the loop body each pass',
            'They execute the body before testing',
            'They need no condition'
          ],
          correctIndex: 1,
          hint: 'Pre = Before!',
          explanation: 'Pre-test (entry-controlled) loops verify the condition at the top before every iteration.'
        }
      ],
      pointsToRemember: [
        '4 loop pillars: Initialize, Test, Body, Update.',
        'while & for = Entry-controlled (pre-test: 0+ times).',
        'do-while = Exit-controlled (post-test: 1+ times, trailing ;).'
      ]
    }
  },

  // =========================================================================
  // TOPIC 3 • STAGE 2: The while Loop — Tracing Sums & Tables (Pages 14–15, 23, 33)
  // =========================================================================
  {
    id: 'c-u3-t3-s2',
    topicId: 'c-u3-t3',
    unitId: 'c-unit-3',
    courseId: 'c',
    stageNumber: 2,
    title: 'Mastering the while Loop (Sums & Tables)',
    subtitle: 'Dry-Running Iterations Step by Step: 1..5, Sum of Squares & Multiplication Table',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Trace Like the CPU Does!',
        scenario:
          'Pages 15 and 33 of FCP Unit-III use `while` to print numbers `1..5`, compute the **Sum of Squares from 1 to 10** (`1² + 2² + ... + 10² = 385`), and print multiplication tables! Let’s trace every iteration cleanly.',
        hookQuestion: 'How many times does `int n = 1; while (n <= 10)` run before stopping at `n = 11`?',
        missionGoal:
          'Dry-run while loops pass by pass and write clean accumulator loops (`sum += n * n;`).'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-III • Section 3.2.1: While Statement (Pages 14–15, 33)',
        definition:
          'The while loop repeatedly evaluates a condition at the top and executes its body while true. When the condition becomes false, control moves to the statement right after the closing brace.',
        keyPoints: [
          'Always initialize accumulator variables (like sum = 0;) BEFORE the while loop starts!',
          'Place the counter update (n++ or n = n + 1) inside the loop body so it terminates cleanly.',
          'Page 15 OCR fix: PDF prints `intsum,n;` — write `int sum = 0, n = 1;` with proper spacing.'
        ]
      },
      learningObjectives: [
        'Compute exact iteration counts and accumulator totals for while loops.',
        'Build multiplication tables and sum-of-squares programs using while.'
      ],
      terminology: [
        { term: 'Accumulator Variable', definition: 'A variable (like sum = 0) initialized outside a loop that collects totals during every pass.' },
        { term: 'Dry Run / Trace Table', definition: 'Tracking variable values row-by-row across each loop iteration on paper.' }
      ],
      explanation: `Watch how the **Sum of Squares** program (PDF Page 15) works step by step:
\`\`\`c
int sum = 0, n = 1;
while (n <= 10) {
    sum = sum + n * n;
    n = n + 1;
}
\`\`\`
- **Pass 1**: \`n = 1\` (\`<= 10\` true) → \`sum = 0 + 1 = 1\`, \`n = 2\`.
- **Pass 2**: \`n = 2\` (\`<= 10\` true) → \`sum = 1 + 4 = 5\`, \`n = 3\`.
- **Pass 3**: \`n = 3\` (\`<= 10\` true) → \`sum = 5 + 9 = 14\`, \`n = 4\`.
- ...
- **Pass 10**: \`n = 10\` → adds \`100\`, \`sum = 385\`, \`n = 11\`.
- **Stop check**: \`11 <= 10\` is FALSE → exits loop and prints \`385\`!`,
      realLifeExample:
        'A bank ATM printing monthly statement transactions loops while (hasNextTransaction) and prints each line one by one!',
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'Dry Run: Sum of Squares 1..3',
        caption: 'Track sum and n after every iteration.',
        steps: [
          { label: 'Start', detail: 'sum = 0, n = 1' },
          { label: 'Pass 1 (1 <= 3)', detail: 'sum = 0 + 1*1 = 1 | n becomes 2' },
          { label: 'Pass 2 (2 <= 3)', detail: 'sum = 1 + 2*2 = 5 | n becomes 3' },
          { label: 'Pass 3 (3 <= 3)', detail: 'sum = 5 + 3*3 = 14 | n becomes 4 (4 <= 3 false -> STOP)' }
        ]
      },
      gameConfig: {
        mode: 'predict-output',
        title: 'Dry-Run the while Loop Output!',
        instructions: 'Watch the starting value, stop condition (< vs <=), and increment!',
        challenges: [
          {
            id: 'wh-1',
            prompt: 'How many numbers print cleanly?',
            code: 'int i = 1;\nwhile (i <= 5) {\n    printf("%d ", i);\n    i++;\n}',
            options: ['1 2 3 4', '1 2 3 4 5', '0 1 2 3 4', '1 2 3 4 5 6'],
            correctIndex: 1,
            explanation: 'Starts at 1 and stops after 5 (when i becomes 6, 6 <= 5 is false).'
          },
          {
            id: 'wh-2',
            prompt: 'Look closely at i’s value AFTER the loop stops!',
            code: 'int i = 1, sum = 0;\nwhile (i <= 4) {\n    sum += i;\n    i++;\n}\nprintf("%d %d", sum, i);',
            options: ['10 4', '10 5', '6 4', '6 5'],
            correctIndex: 1,
            explanation: '1+2+3+4 = 10, AND the final i++ turned i into 5 (which caused 5 <= 4 to fail)!'
          },
          {
            id: 'wh-3',
            prompt: 'Countdown decrement loop:',
            code: 'int k = 6;\nwhile (k > 0) {\n    printf("%d ", k);\n    k -= 2;\n}',
            options: ['6 4 2 0', '6 4 2', '6 5 4 3 2 1', '4 2'],
            correctIndex: 1,
            explanation: 'Prints 6, 4, 2. After 2, k becomes 0, and 0 > 0 is false!'
          }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int sum = 0, n = 1;
    while (n <= 10) {
        sum = sum + n * n;
        n = n + 1;
    }
    printf("Sum of squares (1..10) = %d\\n", sum);
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'int sum = 0, n = 1;', explanation: 'Zeroes accumulator sum and starts counter n at 1.' },
        { line: 'sum = sum + n * n;', explanation: 'Adds square of current n during every pass.' },
        { line: 'n = n + 1;', explanation: 'Advances n toward stopping point 11.' }
      ],
      expectedOutput: 'Sum of squares (1..10) = 385',
      codingLab: {
        title: 'Print Multiplication Table of 7 (1 to 5) Using while',
        challenge:
          'Complete the `while (i <= 5)` loop for `int num = 7, i = 1;` printing `7 x 1 = 7` up to `7 x 5 = 35` one per line.',
        starterCode: `#include <stdio.h>

int main() {
    int num = 7, i = 1;
    // Write while (i <= 5) printing "%d x %d = %d\n" and incrementing i

    return 0;
}`,
        expectedOutput: '7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35',
        validationKeywords: ['while', 'i++', 'num * i'],
        hints: [
          'while (i <= 5) { printf("%d x %d = %d\\n", num, i, num * i); i++; }'
        ]
      },
      practiceQuestions: [
        {
          id: 'u3-t3-s2-q1',
          difficulty: 'Easy',
          question: 'Why must `int sum = 0;` be initialized BEFORE entering a summing while loop?',
          options: [
            'Otherwise sum contains random garbage memory values before adding to it',
            'C cannot declare variables outside while',
            'It doubles execution speed',
            'Otherwise while fails to compile'
          ],
          correctIndex: 0,
          hint: 'What sits inside an uninitialized local `int sum;` in C?',
          explanation: 'Uninitialized local variables hold unpredictable garbage — adding sum += n adds onto garbage!'
        },
        {
          id: 'u3-t3-s2-q2',
          difficulty: 'Medium',
          question: 'How many times does `int n = 1; while (n < 10) n += 3;` run?',
          options: ['2', '3', '4', '9'],
          correctIndex: 1,
          hint: 'List values of n that pass < 10: 1, 4, 7, then next is 10.',
          explanation: 'n=1 (<10 ok), n=4 (<10 ok), n=7 (<10 ok), n=10 (10 < 10 false, stop) -> 3 iterations!'
        },
        {
          id: 'u3-t3-s2-q3',
          difficulty: 'Difficult',
          question: 'What happens if you add `else` right after a while loop in C? (e.g. `while(cond){} else {}`)',
          options: [
            'Runs when while finishes normally',
            'Compile Error! C has NO while-else construct (unlike Python)',
            'Runs when while breaks',
            'Skips the while loop'
          ],
          correctIndex: 1,
          hint: 'Does C allow `else` attached to loops?',
          explanation: 'Standard C ONLY allows else with `if` — never with `while` or `for`!'
        }
      ],
      pointsToRemember: [
        'Always initialize sum/product accumulators before the loop.',
        'Always update the loop variable inside the while body.',
        'Final loop counter value after exit is the first value that FAILED the test!'
      ]
    }
  },

  // =========================================================================
  // TOPIC 3 • STAGE 3: Digit Manipulation with while — Reverse & Palindrome (Pages 15, 35–36)
  // =========================================================================
  {
    id: 'c-u3-t3-s3',
    topicId: 'c-u3-t3',
    unitId: 'c-unit-3',
    courseId: 'c',
    stageNumber: 3,
    title: 'Reverse an Integer & Palindrome Check with while',
    subtitle: 'Why while Beats for When Peeling Digits Off Numbers Like 12345 & 12321',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Turn `12345` Into `54321` in Just 2 Lines Inside `while`!',
        scenario:
          'Numbers can have 2 digits, 5 digits, or 9 digits — so a `while (n > 0)` loop is perfect! Pages 15 and 35–36 of your PDF show two classic exam favorites: **Reverse Number** and **Palindrome Number** (`12321`).',
        hookQuestion: 'Why MUST we save `int temp = original;` BEFORE the `while (n != 0)` loop when checking a Palindrome?!',
        missionGoal:
          'Trace `rev = rev * 10 + n % 10; n /= 10;` digit by digit and check Palindromes without losing the original number.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-III • Reverse & Palindrome Programs (Pages 15, 35–36)',
        definition:
          'To reverse an integer digit-by-digit, extract the rightmost digit (`n % 10`), append it onto `rev` (`rev = rev * 10 + digit`), and drop the rightmost digit (`n /= 10`) while `n > 0`.',
        keyPoints: [
          'Formula: rem = n % 10; rev = rev * 10 + rem; n /= 10;',
          'For Palindrome check: Save a backup `orig = n;` BEFORE the loop, because n shrinks down to 0 by the end of the while loop!',
          'Compare `orig == rev` AFTER the loop finishes.'
        ]
      },
      learningObjectives: [
        'Dry-run digit reversal step-by-step on 1234 -> 4321.',
        'Explain why Palindrome checks fail if you compare n == rev after shrinking n to 0!'
      ],
      terminology: [
        { term: 'Palindrome Number', definition: 'A number that reads identical forward and backward (e.g., 121, 12321, 404).' },
        { term: 'Destructive Loop Variable', definition: 'Dividing n /= 10 reduces n down to 0 by exit — so preserve original n in a backup copy first!' }
      ],
      explanation: `Trace **Reversing \`n = 123\`** digit by digit:
- Start: \`rev = 0\`, \`n = 123\`
1. **Pass 1**: \`123 % 10 = 3\` → \`rev = 0 * 10 + 3 = 3\` → \`n = 12\`
2. **Pass 2**: \`12 % 10 = 2\` → \`rev = 3 * 10 + 2 = 32\` → \`n = 1\`
3. **Pass 3**: \`1 % 10 = 1\` → \`rev = 32 * 10 + 1 = 321\` → \`n = 0\` (STOP!)

### The #1 Palindrome Mistake (PDF Page 36 Fix!)
After the loop ends, \`n\` has shrunk all the way down to **\`0\`**! If you wrote \`if (n == rev)\`, \`0 == 12321\` is ALWAYS False! Always save \`int original = n;\` BEFORE the \`while\` loop!`,
      realLifeExample:
        'Check-digit verification in barcode scanners and banking IBAN numbers uses modulo % 10 / /= 10 loops to peel digits one at a time!',
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'Peeling & Rebuilding 12321',
        caption: 'Copy original before n shrinks to 0.',
        steps: [
          { label: 'Backup', detail: 'original = 12321, n = 12321, rev = 0' },
          { label: 'Peel 1, 2, 3, 2, 1', detail: 'rev grows 1 -> 12 -> 123 -> 1232 -> 12321 while n becomes 0.' },
          { label: 'Compare original == rev', detail: '12321 == 12321 -> Palindrome!' }
        ]
      },
      gameConfig: {
        mode: 'sequence',
        title: 'Order the Steps Inside `while (n > 0)` to Reverse a Number',
        instructions: 'Drop the 4 steps in exact sequence so digits peel cleanly in order.',
        sequenceItems: [
          { id: 'rv1', label: 'Save backup: int orig = n; rev = 0;', detail: 'Keep original safe before n is modified.' },
          { id: 'rv2', label: 'Extract last digit: rem = n % 10;', detail: 'Pulls rightmost digit.' },
          { id: 'rv3', label: 'Shift left & append: rev = rev * 10 + rem;', detail: 'Builds reversed number.' },
          { id: 'rv4', label: 'Remove last digit: n /= 10;', detail: 'Shrinks n toward 0 so loop eventually ends.' }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int original = 12321;
    int n = original, rev = 0;

    while (n != 0) {
        rev = rev * 10 + (n % 10);
        n /= 10;
    }

    printf("Reversed = %d\\n", rev);
    if (original == rev) {
        printf("%d is a Palindrome!\\n", original);
    } else {
        printf("%d is NOT a Palindrome.\\n", original);
    }
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'int n = original, rev = 0;', explanation: 'Preserves original = 12321 while copying it into destructive variable n.' },
        { line: 'rev = rev * 10 + (n % 10); n /= 10;', explanation: 'Shifts rev left in base 10, attaches last digit, and chops off n’s last digit.' }
      ],
      expectedOutput: 'Reversed = 12321\n12321 is a Palindrome!',
      codingLab: {
        title: 'Reverse 12345 & Count Its Digits Using while',
        challenge:
          'Start with `int n = 12345, rev = 0, digits = 0;`. Inside `while (n > 0)`, update `rev`, increment `digits++`, and divide `n /= 10`. Print `Rev: 54321 | Digits: 5`.',
        starterCode: `#include <stdio.h>

int main() {
    int n = 12345, rev = 0, digits = 0;
    while (n > 0) {
        // Update rev, digits, and n
    }
    printf("Rev: %d | Digits: %d\\n", rev, digits);
    return 0;
}`,
        expectedOutput: 'Rev: 54321 | Digits: 5',
        validationKeywords: ['while', '% 10', '/= 10', 'digits++'],
        hints: [
          'Inside while: rev = rev * 10 + (n % 10); digits++; n /= 10;'
        ]
      },
      practiceQuestions: [
        {
          id: 'u3-t3-s3-q1',
          difficulty: 'Easy',
          question: 'When reversing `1234`, after the first iteration of `rev = rev * 10 + n % 10; n /= 10;`, what are `rev` and `n`?',
          options: ['rev = 4, n = 123', 'rev = 1, n = 234', 'rev = 40, n = 123', 'rev = 4, n = 1234'],
          correctIndex: 0,
          hint: '1234 % 10 is 4; 1234 / 10 is 123.',
          explanation: 'rev becomes 0 * 10 + 4 = 4, and n shrinks to 123.'
        },
        {
          id: 'u3-t3-s3-q2',
          difficulty: 'Medium',
          question: 'Why does Palindrome detection fail if you compare `if (n == rev)` directly at the end when `n` was shrunk in `while (n > 0)`?',
          options: [
            'rev becomes 0',
            'n has shrunk down to 0, so 0 == rev is always False (unless input itself was 0)!',
            '== fails on ints',
            'while runs backward'
          ],
          correctIndex: 1,
          hint: 'What value sits in `n` when `while (n > 0)` finally stops?',
          explanation: 'n divides down to 0 to end the loop — always back up original n into temp BEFORE looping!'
        },
        {
          id: 'u3-t3-s3-q3',
          difficulty: 'Difficult',
          question: 'How does the formula `rev * 10 + rem` work cleanly for a number of ANY length (2 digits or 6 digits)?',
          options: [
            'It uses fixed array indexes',
            'Multiplying by 10 shifts all previously collected digits one base-10 column left to make room in the ones place',
            'It uses recursion',
            'It treats int as char string'
          ],
          correctIndex: 1,
          hint: 'Think how 5 * 10 + 4 = 54!',
          explanation: 'Multiplying previous rev by 10 shifts digits left in base-10 so the new digit fits cleanly in the units column.'
        }
      ],
      pointsToRemember: [
        'Reverse pattern: rev = rev * 10 + (n % 10); n /= 10;.',
        'ALWAYS save original = n before modifying n inside a digit-peeling while loop.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 3 • STAGE 4: Armstrong Number & LCM Finder with while (Pages 34–35)
  // =========================================================================
  {
    id: 'c-u3-t3-s4',
    topicId: 'c-u3-t3',
    unitId: 'c-unit-3',
    courseId: 'c',
    stageNumber: 4,
    title: 'Armstrong Numbers (153) & Infinite while(1) LCM Finder',
    subtitle: 'Checking Cube Sums & Safely Stopping an Indefinite Search Loop with break;',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Two More Unit-III PDF Favorites Using while!',
        scenario:
          'Pages 34–35 teach two great `while` programs: (1) **Armstrong Number**: check if `153` equals `1³ + 5³ + 3³` (`1 + 125 + 27 = 153`), and (2) **LCM of two numbers**: loop with `while (1)` starting at `max` until `max % x == 0 && max % y == 0`!',
        hookQuestion: 'How does a `while (1)` ("forever loop") ever stop in C?!',
        missionGoal:
          'Verify 3-digit Armstrong numbers (`153`, `370`, `371`, `407`) and write safe `while (1)` search loops exited by `break;`.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-III • LCM & Armstrong Programs (Pages 34–35)',
        definition:
          'An Armstrong number of 3 digits equals the sum of cubes of its digits (e.g., 153 = 1³ + 5³ + 3³). `while (1)` creates an indefinite loop that continues until an inner condition executes `break;`.',
        keyPoints: [
          'Armstrong 3-digit logic: rem = n % 10; sum += rem * rem * rem; n /= 10; -> compare backup temp == sum.',
          'LCM logic: start candidate `max = (x > y) ? x : y;` and keep checking `if (max % x == 0 && max % y == 0) break; else ++max;` inside `while (1)`!'
        ]
      },
      learningObjectives: [
        'Trace 153 step by step into 27 + 125 + 1 = 153.',
        'Trace LCM(15, 25) starting from 25 -> 50 -> 75 cleanly.'
      ],
      terminology: [
        { term: 'Armstrong Number', definition: 'Number equal to sum of its digits raised to the number of digits (e.g., 153, 370, 371, 407 for 3 digits).' },
        { term: 'Sentinel / Indefinite Loop while(1)', definition: 'A loop whose condition is always true (1), exited cleanly by break; once target is found.' }
      ],
      explanation: `Watch both textbook loops side by side:

### 1. Checking Armstrong Number (\`153\`)
- \`153 % 10 = 3\` → add \`3*3*3 = 27\` (sum = 27, n = 15)
- \`15 % 10 = 5\` → add \`5*5*5 = 125\` (sum = 152, n = 1)
- \`1 % 10 = 1\` → add \`1*1*1 = 1\` (sum = **153**, n = 0)
- Since \`temp (153) == sum (153)\` → **Armstrong!**

### 2. Finding LCM of \`x = 15, y = 25\` with \`while (1)\`
- Start \`max\` at larger number: \`max = 25\`.
- \`25 % 15 == 0\`? False → \`max++\` (check 26..74).
- At \`max = 75\`: \`75 % 15 == 0 && 75 % 25 == 0\` is **TRUE** → print **75** and hit **\`break;\`**!`,
      realLifeExample:
        'Event servers and interactive menus use `while (1)` ("run until user presses Quit -> break;") all the time!',
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'Tracing Armstrong 153 Step-by-Step',
        caption: 'Cube each digit extracted via % 10.',
        steps: [
          { label: 'Digit 3', detail: '3³ = 27 | sum = 27' },
          { label: 'Digit 5', detail: '5³ = 125 | sum = 152' },
          { label: 'Digit 1', detail: '1³ = 1 | sum = 153 == 153 -> Yes!' }
        ]
      },
      gameConfig: {
        mode: 'classify',
        title: 'Armstrong Number or Not? (3-Digit Check)',
        instructions: 'Compute digit³ + digit³ + digit³ to sort each number!',
        buckets: [
          { id: 'arm', label: 'Armstrong Number' },
          { id: 'not', label: 'NOT Armstrong' }
        ],
        classifyItems: [
          { id: 'am1', prompt: '153 (1 + 125 + 27)', correctBucketId: 'arm', explanation: '1 + 125 + 27 = 153 -> Yes!' },
          { id: 'am2', prompt: '370 (27 + 343 + 0)', correctBucketId: 'arm', explanation: '27 + 343 + 0 = 370 -> Yes!' },
          { id: 'am3', prompt: '123 (1 + 8 + 27)', correctBucketId: 'not', explanation: '1 + 8 + 27 = 36 != 123 -> No.' },
          { id: 'am4', prompt: '371 (27 + 343 + 1)', correctBucketId: 'arm', explanation: '27 + 343 + 1 = 371 -> Yes!' }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int n = 153, temp = n, sum = 0;
    while (n > 0) {
        int r = n % 10;
        sum += r * r * r;
        n /= 10;
    }
    printf("%d Armstrong? %s\\n", temp, (temp == sum) ? "Yes" : "No");

    int x = 15, y = 25, lcm = (x > y) ? x : y;
    while (1) {
        if (lcm % x == 0 && lcm % y == 0) {
            printf("LCM(%d, %d) = %d\\n", x, y, lcm);
            break;
        }
        ++lcm;
    }
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'sum += r * r * r;', explanation: 'Cubes each digit and adds into sum.' },
        { line: 'while (1) { if (lcm % x == 0 && lcm % y == 0) { ... break; } ++lcm; }', explanation: 'Keeps incrementing candidate lcm until both x and y divide it evenly, then breaks out.' }
      ],
      expectedOutput: '153 Armstrong? Yes\nLCM(15, 25) = 75',
      codingLab: {
        title: 'Build Your Own 3-Digit Armstrong Checker for 370 & LCM(12, 18)',
        challenge:
          'Verify `n = 370` is Armstrong (`370: Yes`) AND find `LCM(12, 18)` (`LCM: 36`) using `while (1)` + `break;`. Print `370: Yes | LCM: 36`.',
        starterCode: `#include <stdio.h>

int main() {
    int n = 370, orig = n, sum = 0;
    // 1. while loop computing digit cubes into sum

    int x = 12, y = 18, m = (x > y) ? x : y;
    // 2. while (1) loop stopping with break; when divisible by x and y

    printf("%d: %s | LCM: %d\\n", orig, (orig == sum) ? "Yes" : "No", m);
    return 0;
}`,
        expectedOutput: '370: Yes | LCM: 36',
        validationKeywords: ['while', 'break', '% 10'],
        hints: [
          'For cubes: while (n > 0) { int d = n % 10; sum += d * d * d; n /= 10; }',
          'For LCM: while (1) { if (m % x == 0 && m % y == 0) break; m++; }'
        ]
      },
      practiceQuestions: [
        {
          id: 'u3-t3-s4-q1',
          difficulty: 'Easy',
          question: 'Why does the LCM loop start `max = (x > y) ? x : y;` instead of starting from 1?',
          options: [
            'LCM of two positive numbers can NEVER be smaller than the larger of the two numbers!',
            'while (1) forbids starting at 1',
            'x > y checks even numbers only',
            '1 causes divide by zero'
          ],
          correctIndex: 0,
          hint: 'Can a multiple of 25 ever be less than 25?',
          explanation: 'Any common multiple of x and y is at least max(x, y), saving wasted loop checks.'
        },
        {
          id: 'u3-t3-s4-q2',
          difficulty: 'Medium',
          question: 'In `while (1)`, what stops the loop when the answer is found?',
          options: ['continue;', 'break;', 'else;', 'goto start;'],
          correctIndex: 1,
          hint: 'You want to jump OUT of the while(1) loop!',
          explanation: 'break; immediately exits the enclosing while loop.'
        },
        {
          id: 'u3-t3-s4-q3',
          difficulty: 'Difficult',
          question: 'When testing `153`, why might `pow(rem, 3)` give floating-point rounding inaccuracy (`152`) on some C math libraries whereas `rem * rem * rem` is always exact?',
          options: [
            'pow works in radians',
            'pow() computes in floating point (e.g., 5³ can round to 124.999999 -> truncated to 124 as int!), while int*int*int is exact!',
            'pow returns char',
            'rem*rem*rem uses less RAM only'
          ],
          correctIndex: 1,
          hint: 'Assigning floating-point 124.999999 to `int` chops the .999999 off!',
          explanation: 'Integer multiplication `rem * rem * rem` avoids floating-point truncation bugs and needs no `<math.h>`!'
        }
      ],
      pointsToRemember: [
        'Armstrong check uses % 10, cube/power sum, and /= 10 while comparing against backed-up temp.',
        'while(1) runs indefinitely until an explicit break; (or return;) stops it.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 3 • STAGE 5: The do-while Loop (Page 16)
  // =========================================================================
  {
    id: 'c-u3-t3-s5',
    topicId: 'c-u3-t3',
    unitId: 'c-unit-3',
    courseId: 'c',
    stageNumber: 5,
    title: 'The do-while Loop (Exit-Controlled & Trailing ;)',
    subtitle: 'Run First, Check Later — Menus, Retries & Printing 0 to 4',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Guaranteed At Least One Execution!',
        scenario:
          'When you want a menu or password prompt to appear **at least once** before checking whether the user wants to quit or try again, `do { ... } while (cond);` is tailor-made for the job!',
        hookQuestion: 'Which syntax detail at the end of `do-while` causes a compile error if forgotten?!',
        missionGoal:
          'Write clean do-while loops (Page 16: printing 0..4) and remember the required semicolon `;` after `while (cond);`.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-III • Section 3.2.2: Do-While (Page 16)',
        definition:
          'The do-while construct executes the loop body unconditionally FIRST, then evaluates test-condition at the bottom. If true, it repeats; if false, it exits. It MUST end with a semicolon after `while (cond);`.',
        keyPoints: [
          'Exit-controlled (post-test) loop -> body runs >= 1 time always.',
          'CRITICAL SYNTAX: `} while (i < 5);` REQUIRES a semicolon `;` at the very end!',
          'Best used for menu-driven programs, input validation retries, and "play again?" prompts.'
        ]
      },
      learningObjectives: [
        'Trace do-while loops both when condition starts True (runs multiple times) and False (runs once).',
        'Include the mandatory trailing semicolon after while(condition);.'
      ],
      terminology: [
        { term: 'do-while Loop', definition: 'Post-test loop running body first, checking while(cond); at the end.' }
      ],
      explanation: `Compare \`do-while\` (Page 16) carefully:
\`\`\`c
int i = 0;
do {
    printf("%d\\n", i);
    i++;
} while (i < 5);  // <-- DO NOT FORGET THIS SEMICOLON!
\`\`\`
- Even if \`i\` started at \`99\`, C would STILL print \`99\` once, increment \`i\` to \`100\`, test \`100 < 5\` (False), and exit cleanly!`,
      realLifeExample:
        'A game’s "Level Complete — Play Next Round? (1=Yes, 0=No)" loop runs one round BEFORE asking the player whether to continue!',
      visualDemo: {
        visualType: 'flowchart-svg',
        title: 'do-while Execution Order',
        caption: 'Body first -> condition check at bottom.',
        steps: [
          { label: '1. Execute Body { ... }', detail: 'Prints current i, updates i++.' },
          { label: '2. Test while (i < 5);', detail: 'True -> jump back to do! False -> exit loop!' }
        ]
      },
      gameConfig: {
        mode: 'predict-output',
        title: 'Predict do-while Outputs (True & False Starts!)',
        instructions: 'Remember: do-while ALWAYS runs the body at least once before checking while!',
        challenges: [
          {
            id: 'dw-1',
            prompt: 'Condition starts FALSE (i = 10, while i < 5):',
            code: 'int i = 10;\ndo {\n    printf("%d ", i);\n    i++;\n} while (i < 5);\nprintf("Done");',
            options: ['Done', '10 Done', '10 11 Done', 'Infinite loop'],
            correctIndex: 1,
            explanation: 'Body prints 10 and increments i to 11. Only THEN does 11 < 5 fail -> prints Done!'
          },
          {
            id: 'dw-2',
            prompt: 'PDF Page 16 classic (i = 0 while i < 5):',
            code: 'int i = 0;\ndo {\n    printf("%d ", i);\n    i++;\n} while (i < 5);',
            options: ['0 1 2 3 4 5', '0 1 2 3 4', '1 2 3 4 5', '0 1 2 3'],
            correctIndex: 1,
            explanation: 'Prints 0, 1, 2, 3, 4. After 4, i++ makes i = 5 -> 5 < 5 is false -> exits!'
          }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int i = 0;
    do {
        printf("%d\\n", i);
        i++;
    } while (i < 5);
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'do {', explanation: 'Enters loop immediately without testing i < 5 first.' },
        { line: '} while (i < 5);', explanation: 'Tests condition at bottom and ends statement with required semicolon.' }
      ],
      expectedOutput: '0\n1\n2\n3\n4',
      codingLab: {
        title: 'Sum 1..4 Using a do-while Loop',
        challenge:
          'Use a `do { ... } while (i <= 4);` loop starting with `int i = 1, sum = 0;` to compute `1 + 2 + 3 + 4 = 10` and print `Sum: 10`.',
        starterCode: `#include <stdio.h>

int main() {
    int i = 1, sum = 0;
    // Write do { ... } while (i <= 4);

    printf("Sum: %d\\n", sum);
    return 0;
}`,
        expectedOutput: 'Sum: 10',
        validationKeywords: ['do', 'while', ';', 'sum'],
        hints: [
          'do { sum += i; i++; } while (i <= 4);'
        ]
      },
      practiceQuestions: [
        {
          id: 'u3-t3-s5-q1',
          difficulty: 'Easy',
          question: 'Which punctuation mark MUST appear right after `while (condition)` in a `do-while` loop?',
          options: ['Colon (:)', 'Semicolon (;)', 'Comma (,)', 'Nothing'],
          correctIndex: 1,
          hint: '} while (cond)?',
          explanation: 'A do-while loop ends with a semicolon: `} while (cond);`.'
        },
        {
          id: 'u3-t3-s5-q2',
          difficulty: 'Medium',
          question: 'What is printed? int x = 0; do { printf("Hi "); } while (x > 0);',
          options: ['Nothing prints', 'Hi', 'Hi Hi', 'Infinite loop'],
          correctIndex: 1,
          hint: 'Body runs once before testing 0 > 0!',
          explanation: 'Prints "Hi " once, checks 0 > 0 (false), and stops cleanly.'
        },
        {
          id: 'u3-t3-s5-q3',
          difficulty: 'Difficult',
          question: 'Which scenario clearly calls for `do-while` instead of `while`?',
          options: [
            'Summing an empty array of length 0',
            'Printing a user interactive menu at least once and repeating until user selects Exit',
            'Printing numbers 1 to 100',
            'Finding factorial of 0'
          ],
          correctIndex: 1,
          hint: 'Which task MUST display at least once before checking user choice?',
          explanation: 'Interactive menus must display and read a choice once BEFORE testing whether choice != EXIT.'
        }
      ],
      pointsToRemember: [
        'do-while runs body at least once even if condition starts false.',
        'Always put ; after `} while (condition);`.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 3 • STAGE 6: while vs do-while Traps & Semicolon Infinite Loop
  // =========================================================================
  {
    id: 'c-u3-t3-s6',
    topicId: 'c-u3-t3',
    unitId: 'c-unit-3',
    courseId: 'c',
    stageNumber: 6,
    title: 'while vs do-while Traps (The Accidental ; Infinite Loop!)',
    subtitle: 'Why `;` at the End of `do-while` Is Mandatory, Yet `;` After `while(i <= 5);` Freezes Your PC!',
    passingScorePercent: 60,
    xpReward: 120,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Two Semicolons: One Required, One Disastrous!',
        scenario:
          'Students write `;` at the end of `do-while` — then by habit put `;` after a normal `while (i <= 5);` too! That invisible `;` makes C repeat NOTHING (`;`) forever while `i` never increments — hanging your program forever!',
        hookQuestion: 'What does `int i = 1; while (i <= 5); { printf("%d", i); i++; }` actually do?',
        missionGoal:
          'Spot empty-semicolon while traps, missing do-while semicolons, and off-by-one (< vs <=) bugs cleanly.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-III • while vs do-while Comparison (Pages 15–16, 19)',
        definition:
          'A normal while loop has NO semicolon after while(cond) because a semicolon defines an empty loop body, causing an infinite loop whenever the condition variable stays unchanged. Conversely, do-while requires a semicolon after its closing while(cond);.',
        keyPoints: [
          'while (i <= 5); -> empty loop body! Since i stays 1 forever, CPU freezes in infinite loop!',
          'do { ... } while (cond); -> trailing ; marks end of statement (compile error if missing!).',
          'Unsigned trap: `unsigned int u = 2; while (u >= 0)` loops forever because unsigned ints wrap below 0 to a huge positive number!'
        ]
      },
      learningObjectives: [
        'Diagnose infinite loops caused by `while (cond);` or missing updates.',
        'Fix off-by-one boundary errors (`<` vs `<=`).'
      ],
      terminology: [
        { term: 'Accidental Empty while Body', definition: 'Writing while (i <= 5); separates the { body } from the loop and spins on ; forever.' },
        { term: 'Off-by-One Bug', definition: 'Running 1 too many or 1 too few times due to < vs <= or starting at 0 vs 1.' }
      ],
      explanation: `Spot these **3 Loop Bugs** before running any \`while\` or \`do-while\`:

1. **Bug 1 — Semicolon on Normal \`while\`**:
   \`while (i <= 5); { printf("%d", i); i++; }\` → The \`while\` executes ONLY the empty \`;\` forever, never reaching \`i++\`!
2. **Bug 2 — Missing Semicolon on \`do-while\`**:
   \`do { ... } while (i < 5)\` → Compile Error: expected \`;\` before \`return\`!
3. **Bug 3 — Assignment \`=\` inside Condition**:
   \`while (flag = 1)\` resets \`flag\` to \`1\` (True) on every single pass → **Infinite loop**! Always write \`==\`!`,
      realLifeExample:
        'Using while (retries = 3) instead of retries == 3 resets retries back to 3 forever like an arcade coin slot stuck on infinite credit!',
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'Why while(i <= 5); Hangs Forever',
        caption: 'Semicolon traps CPU in an empty 0-work loop.',
        steps: [
          { label: 'i = 1 hits while (i <= 5);', detail: 'Checks 1 <= 5 (true) -> runs empty `;` body!' },
          { label: 'i never changes!', detail: 'Still 1 <= 5 -> runs empty `;` forever! { i++; } below is unreachable!' }
        ]
      },
      gameConfig: {
        mode: 'mistake-finder',
        title: 'Spot Every Infinite Loop & Syntax Bug!',
        instructions: 'Find why each broken while / do-while loop hangs or fails.',
        challenges: [
          {
            id: 'wt-1',
            prompt: 'Why does this program freeze / time out?!',
            code: 'int i = 1;\nwhile (i <= 5);\n{\n    printf("%d ", i);\n    i++;\n}',
            options: ['Missing return 0', 'Semicolon right after while (i <= 5); creates an empty infinite loop!', 'i should start at 0', 'Braces invalid'],
            correctIndex: 1,
            explanation: 'Because of `;` after while(i <= 5);, the loop body is empty and i++ never runs — hanging forever!'
          },
          {
            id: 'wt-2',
            prompt: 'Find the mistake in this do-while loop:',
            code: 'int i = 0;\ndo {\n    printf("%d", i);\n    i++;\n} while (i < 3)\nreturn 0;',
            options: ['Must start at 1', 'Missing semicolon ; at the end of while (i < 3);', 'i < 3 causes infinite loop', 'do cannot have braces'],
            correctIndex: 1,
            explanation: 'do-while syntax REQUIRES a trailing semicolon after while(i < 3);!'
          },
          {
            id: 'wt-3',
            prompt: 'Why does this loop never end?!',
            code: 'int go = 1;\nwhile (go = 1) {\n    go = 0;\n}',
            options: ['go must be char', 'Condition uses = (assignment) instead of ==, resetting go back to 1 every test!', 'go = 0 is invalid', 'Missing do'],
            correctIndex: 1,
            explanation: 'Every time the loop reaches while(go = 1), it assigns 1 back to go (non-zero = TRUE) forever!'
          }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int i = 1;
    while (i <= 3) { // No semicolon here!
        printf("while: %d\\n", i);
        i++;
    }

    int j = 10;
    do {
        printf("do-while: %d\\n", j);
    } while (j < 5); // Semicolon REQUIRED here!
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'while (i <= 3) {', explanation: 'No semicolon between ) and { — runs body 3 times cleanly.' },
        { line: '} while (j < 5);', explanation: 'Required semicolon closes do-while after 1 execution.' }
      ],
      expectedOutput: 'while: 1\nwhile: 2\nwhile: 3\ndo-while: 10',
      codingLab: {
        title: 'Rescue Both Broken Loops!',
        challenge:
          'Fix the stray `;` on the `while` loop and add the missing `;` on the `do-while` loop so the code compiles and prints `1 2 3 | 99`.',
        starterCode: `#include <stdio.h>

int main() {
    int i = 1;
    while (i <= 3); {
        printf("%d ", i);
        i++;
    }
    printf("| ");
    int k = 99;
    do {
        printf("%d", k);
    } while (k < 5)
    return 0;
}`,
        expectedOutput: '1 2 3 | 99',
        validationKeywords: ['while', 'do', ';'],
        hints: [
          'Delete the semicolon after while (i <= 3);.',
          'Add a semicolon after while (k < 5);.'
        ]
      },
      practiceQuestions: [
        {
          id: 'u3-t3-s6-q1',
          difficulty: 'Easy',
          question: 'Which statement has NO semicolon after `(condition)`?',
          options: ['do { ... } while (cond);', 'while (cond) { ... }', 'Both require semicolons', 'Neither'],
          correctIndex: 1,
          hint: 'Only do-while puts a semicolon at the very end.',
          explanation: 'Normal while (and for) have NO semicolon after the parentheses; do-while requires one at the very end.'
        },
        {
          id: 'u3-t3-s6-q2',
          difficulty: 'Medium',
          question: 'What happens when a semicolon is accidentally placed after `while (x < 5);` while `x` starts at 1?',
          options: [
            'Compile Error',
            'Infinite loop! The CPU executes the empty ; forever and never reaches the block below',
            'Runs 4 times',
            'Skips the loop'
          ],
          correctIndex: 1,
          hint: 'x stays 1 forever!',
          explanation: 'while (x < 5); binds to an empty statement; x stays 1 so 1 < 5 never becomes false.'
        },
        {
          id: 'u3-t3-s6-q3',
          difficulty: 'Difficult',
          question: 'How many times does `int n = 5; while (n-- > 0) printf("*");` print a star?',
          options: ['4', '5', '6', 'Infinite'],
          correctIndex: 1,
          hint: 'Postfix n-- tests 5, 4, 3, 2, 1 (> 0), then stops at 0.',
          explanation: 'Notice how `while (n-- > 0)` cleanly prints exact n stars: checks 5>0 (prints, n=4), ..., 1>0 (prints, n=0), then 0>0 fails!'
        }
      ],
      pointsToRemember: [
        'NO semicolon after `while (cond)` — YES semicolon after `do { ... } while (cond);`.',
        'Never accidentally write `=` instead of `==` inside loop conditions.'
      ]
    }
  }
];

