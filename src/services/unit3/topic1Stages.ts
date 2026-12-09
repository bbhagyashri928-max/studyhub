import { Stage } from '@/types';

const NOW = '2026-12-09T00:00:00Z';

export const topic1Stages: Stage[] = [
  // =========================================================================
  // TOPIC 1 • STAGE 1: Control Flow Concept & 3 Categories (No C code)
  // =========================================================================
  {
    id: 'c-u3-t1-s1',
    topicId: 'c-u3-t1',
    unitId: 'c-unit-3',
    courseId: 'c',
    stageNumber: 1,
    title: 'What Is Control Flow? (Decision, Jump & Loop)',
    subtitle: 'Steering Your Program Instead of Running Top-to-Bottom Like a Train on One Track',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Wait — Do Programs Always Run Line 1, Line 2, Line 3 Strictly in Order?',
        scenario:
          'Normally C runs sequentially from top to bottom. But what if an ATM needs to say "Insufficient Balance" instead of giving cash when balance is low, OR retry a PIN check 3 times?',
        hookQuestion: 'Which 3 families of control flow statements let C choose a path, jump, or repeat code?',
        missionGoal:
          'Understand sequential flow vs Control Flow, and learn the 3 statement families from FCP Unit-III Pages 1–2.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-III • Control Flow Introduction (Pages 1–2)',
        definition:
          'Control flow refers to the order in which statements inside a program execute. Control flow statements let C choose blocks based on conditions, repeat a block multiple times, or jump/skip statements.',
        keyPoints: [
          '1. Decision / Conditional Statements: simple if, if-else, else-if ladder, nested if-else, switch-case.',
          '2. Branching / Jump Statements: goto, break, continue.',
          '3. Looping / Iterative Statements: while, do-while, for.'
        ]
      },
      learningObjectives: [
        'Explain sequential execution vs controlled branching and repetition.',
        'Classify all C control statements into Decision, Jump, or Loop categories.'
      ],
      terminology: [
        { term: 'Sequential Flow', definition: 'Default top-to-bottom execution line after line without skipping or repeating.' },
        { term: 'Decision / Branching', definition: 'Picking which block of code runs depending on a condition (True vs False).' },
        { term: 'Looping / Iteration', definition: 'Repeating a code block multiple times until a stop condition happens.' }
      ],
      explanation: `Think of your C program like driving a car through a city: without intersections or roundabouts, you could only drive straight ahead! **Control Flow** gives your code intersections, shortcuts, and repeat loops.

### The 3 Families of Control Flow in C (Pages 1–2)
1. **Decision / Conditional Statements** — *Pick a turn based on a test*:
   - **Simple \`if\`**, **\`if-else\`**, **Nested \`if-else\`**, **\`else-if\` ladder**, and **\`switch-case\`**.
2. **Branching / Jump Statements** — *Take an instant shortcut or exit*:
   - **\`break\`** (exit loop/switch), **\`continue\`** (skip to next loop pass), and **\`goto\`** (jump to a label).
3. **Looping / Iterative Statements** — *Go around a block until done*:
   - **\`while\`**, **\`do-while\`**, and **\`for\`**.`,
      realLifeExample:
        'A traffic signal uses Decision (if light == RED stop; else go), a music repeat button uses Looping (play song while repeat == ON), and a Skip Track button acts like continue!',
      comparisonTables: [
        {
          title: 'FCP Unit-III Map of All C Control Flow Statements',
          headers: ['Family', 'Statements Included', 'Everyday Meaning'],
          rows: [
            ['1. Decision / Conditional', 'if, if-else, nested if, else-if, switch-case', 'Run code ONLY when a condition matches'],
            ['2. Branching Jumps', 'goto, break, continue', 'Exit early, skip one cycle, or jump to label'],
            ['3. Looping / Iterative', 'while, do-while, for', 'Repeat steps automatically until done']
          ]
        }
      ],
      visualDemo: {
        visualType: 'flowchart-svg',
        title: 'Sequential vs Decision vs Loop Flow',
        caption: 'Compare straight lines against diamonds (decisions) and back-arrows (loops).',
        steps: [
          { label: 'Sequential', detail: 'Line 1 -> Line 2 -> Line 3 (runs once, top to bottom).', symbolShape: 'rectangle' },
          { label: 'Decision (Diamond)', detail: 'Test condition? Take True road OR False road.', symbolShape: 'diamond' },
          { label: 'Loop (Back Arrow)', detail: 'Repeat process box while condition remains True.', symbolShape: 'arrow' }
        ]
      },
      gameConfig: {
        mode: 'classify',
        title: 'Sort Every Keyword Into Its Control Flow Family!',
        instructions: 'Drop each C statement into Decision, Jump, or Loop.',
        buckets: [
          { id: 'dec', label: 'Decision / Conditional' },
          { id: 'jmp', label: 'Branching / Jump' },
          { id: 'loop', label: 'Looping / Iterative' }
        ],
        classifyItems: [
          { id: 'cf1', prompt: 'if / if-else', correctBucketId: 'dec', explanation: 'Tests a condition to choose a code path.' },
          { id: 'cf2', prompt: 'switch-case', correctBucketId: 'dec', explanation: 'Multi-way equality decision statement.' },
          { id: 'cf3', prompt: 'while loop', correctBucketId: 'loop', explanation: 'Repeats code while condition stays true.' },
          { id: 'cf4', prompt: 'for loop', correctBucketId: 'loop', explanation: 'Repeats code with compact counter header.' },
          { id: 'cf5', prompt: 'break;', correctBucketId: 'jmp', explanation: 'Jumps immediately out of loop or switch.' },
          { id: 'cf6', prompt: 'goto label;', correctBucketId: 'jmp', explanation: 'Jumps directly to a labeled line.' }
        ]
      },
      practiceQuestions: [
        {
          id: 'u3-t1-s1-q1',
          difficulty: 'Easy',
          question: 'Without control flow statements, in what order does a C program execute?',
          options: ['Randomly', 'Bottom to top', 'Sequentially from top to bottom', 'Alphabetical order'],
          correctIndex: 2,
          hint: 'Think of how statements run line after line in simple programs.',
          explanation: 'By default, statements inside main() run strictly sequentially from top to bottom.'
        },
        {
          id: 'u3-t1-s1-q2',
          difficulty: 'Medium',
          question: 'Which of the following is NOT listed as a looping statement in C?',
          options: ['while', 'do-while', 'for', 'switch-case'],
          correctIndex: 3,
          hint: 'One of them makes a single multi-way choice without repeating automatically.',
          explanation: 'switch-case is a multi-way decision statement, while while, do-while, and for are looping constructs.'
        },
        {
          id: 'u3-t1-s1-q3',
          difficulty: 'Difficult',
          question: 'Which trio together forms C’s Branching / Jump statements in Unit 3?',
          options: ['if, else, switch', 'while, do, for', 'goto, break, continue', 'int, float, char'],
          correctIndex: 2,
          hint: 'They abruptly jump out of loops, skip iterations, or jump to a label.',
          explanation: 'FCP Unit-III Page 2 classifies goto, break, and continue as Branching statements.'
        }
      ],
      pointsToRemember: [
        'Control flow changes default top-to-bottom execution.',
        'Decision statements: simple if, if-else, nested if, else-if ladder, switch-case.',
        'Jumps: break, continue, goto | Loops: while, do-while, for.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 1 • STAGE 2: Simple if Statement & Semicolon Trap (Pages 2–3)
  // =========================================================================
  {
    id: 'c-u3-t1-s2',
    topicId: 'c-u3-t1',
    unitId: 'c-unit-3',
    courseId: 'c',
    stageNumber: 2,
    title: 'Simple if Statement & The Hidden Semicolon Bug',
    subtitle: 'Running Code Only When True (And Catching `if (cond);`)',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Why Did It Print "Access Granted" Even When Age Was 12?!',
        scenario:
          'A student typed `if (age >= 18); { printf("Access Granted!"); }`. Look closely at that tiny `;` after `(age >= 18)` — it turned the entire `if` into a blank nothing, so the `{ }` ran unconditionally!',
        hookQuestion: 'What happens to `Statement-x;` right after `{ }` in a simple `if` when the condition is True vs False?',
        missionGoal:
          'Write clean Simple if blocks, trace execution paths cleanly, and spot the infamous `if (cond);` semicolon bug.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-III • Section 3.1.1: Simple If Statement (Pages 2–3)',
        definition:
          'A simple if statement runs its statement-block ONLY when the test expression evaluates to true (non-zero). Afterwards (or if false), control continues to statement-x right after the closing brace.',
        keyPoints: [
          'If condition is True (non-zero): statement-block runs FIRST, followed by statement-x.',
          'If condition is False (0): statement-block is skipped cleanly, and ONLY statement-x runs.',
          'Always use curly braces { } even for 1 line so adding a second line later never causes bugs!'
        ],
        accuracyNote:
          'FCP PDF Page 3 uses Turbo-C style "void main()". Standard modern C (and GCC) uses "int main()" with "return 0;".'
      },
      learningObjectives: [
        'Trace statement-block vs statement-x paths for both true and false conditions.',
        'Spot empty-statement bugs caused by ; right after if (cond);.',
        'Recognize multi-line indent bug when { } braces are missing.'
      ],
      terminology: [
        { term: 'Simple if', definition: 'One-way decision: runs block when true; skips straight to next statement when false.' },
        { term: 'Null / Empty Statement (;)', definition: 'Writing ; directly after if (cond); tells C "if true, do NOTHING!" and runs the next lines unconditionally.' }
      ],
      explanation: `A **Simple \`if\`** is like a bonus side room on a hallway: you step inside **only if** the condition is True, and either way you walk out onto **Statement-x** right after it!

### 1. How Simple \`if\` Runs
\`\`\`c
if (age >= 18) {
    printf("Eligible to vote\\n"); // Runs ONLY if true
}
printf("Check finished.\\n");        // Statement-x: ALWAYS runs!
\`\`\`

### 2. Two Huge Beginner Traps!
1. **Trap A — Semicolon right after \`if (cond);\`**:
   - \`if (age >= 18);\` finishes the \`if\` at that semicolon! The \`printf\` below runs for EVERYONE (even age = 5)!
2. **Trap B — Forgetting \`{ }\` braces**:
   - Without \`{ }\`, ONLY the **very first statement** belongs to \`if\`. The second indented line runs EVERY time even when False! Always write \`{ }\`.`,
      realLifeExample:
        'Battery low warning: if (battery < 15) { showAlert(); } — if false, skip the alert and keep running your phone apps normally!',
      visualDemo: {
        visualType: 'flowchart-svg',
        title: 'Flow of Simple if Statement',
        caption: 'True executes block then statement-x; False skips straight to statement-x.',
        steps: [
          { label: 'Test expression', detail: 'Evaluate condition (non-zero vs 0).', symbolShape: 'diamond' },
          { label: 'True branch -> Statement-block', detail: 'Executes inside { ... }, then joins main road.' },
          { label: 'Statement-x', detail: 'Executes in BOTH true and false cases!' }
        ]
      },
      gameConfig: {
        mode: 'mistake-finder',
        title: 'Catch the Broken Simple if Statements!',
        instructions: 'Inspect each snippet and spot the empty-semicolon or missing-brace trap.',
        challenges: [
          {
            id: 'sif-1',
            prompt: 'Why does this code ALWAYS print "VIP Discount!" even when bill = 100?',
            code: 'int bill = 100;\nif (bill >= 5000);\n    printf("VIP Discount!");',
            options: ['>= is invalid', 'The semicolon ; after if (bill >= 5000); ends the if early!', 'bill must be float', 'Missing else'],
            correctIndex: 1,
            explanation: 'Semicolon right after if(...) acts as an empty statement, making printf run unconditionally!'
          },
          {
            id: 'sif-2',
            prompt: 'For marks = 20, what prints when braces { } are missing?',
            code: 'int marks = 20;\nif (marks >= 40)\n    printf("Pass ");\n    printf("Certificate Issued");',
            options: ['Nothing prints', 'Certificate Issued', 'Pass Certificate Issued', 'Compile Error'],
            correctIndex: 1,
            explanation: 'C ignores indentation! Without { }, only printf("Pass ") belongs to if; Certificate Issued ALWAYS prints!'
          }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int age = 29;

    if (age >= 18) {
        printf("Eligible to vote\\n");
    }
    if (age < 18) {
        printf("Not eligible to vote\\n");
    }
    printf("Verification complete.\\n"); // statement-x always runs
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'if (age >= 18) { printf("Eligible to vote\\n"); }', explanation: '29 >= 18 is true -> prints Eligible to vote.' },
        { line: 'if (age < 18) { printf("Not eligible to vote\\n"); }', explanation: '29 < 18 is false -> skips block cleanly.' },
        { line: 'printf("Verification complete.\\n");', explanation: 'Sits outside both ifs -> always executes.' }
      ],
      expectedOutput: 'Eligible to vote\nVerification complete.',
      codingLab: {
        title: 'Fix the Semicolon Bug & Missing Braces',
        challenge:
          'Given `int temp = 18;`, fix the `if` bugs so `"Freezing!"` and `"Wear Coat!"` ONLY print when `temp < 0`, and `"Forecast Ready"` ALWAYS prints at the end.',
        starterCode: `#include <stdio.h>

int main() {
    int temp = 18;
    if (temp < 0);
        printf("Freezing! ");
        printf("Wear Coat! ");

    printf("Forecast Ready\\n");
    return 0;
}`,
        expectedOutput: 'Forecast Ready',
        validationKeywords: ['if', '{', '}'],
        hints: [
          'Remove the semicolon ; right after if (temp < 0).',
          'Wrap BOTH printf("Freezing! "); and printf("Wear Coat! "); inside { ... }.'
        ]
      },
      practiceQuestions: [
        {
          id: 'u3-t1-s2-q1',
          difficulty: 'Easy',
          question: 'When the condition inside a simple if is FALSE (0), what runs?',
          options: [
            'The if block runs once',
            'The if block is skipped, and statements right after if run',
            'The whole program terminates',
            'Compile Error'
          ],
          correctIndex: 1,
          hint: 'Think of simple if as an optional detour.',
          explanation: 'When condition is 0 (false), the if statement-block is skipped and execution resumes at statement-x right below.'
        },
        {
          id: 'u3-t1-s2-q2',
          difficulty: 'Medium',
          question: 'What is printed by: int a = 3; if (a == 99); printf("Match");?',
          options: ['Nothing prints', 'Match', 'Compile Error', '99'],
          correctIndex: 1,
          hint: 'Check that sneaky character right after (a == 99)!',
          explanation: 'Because of the trailing semicolon ;, the if controls an empty statement and printf("Match") always executes!'
        },
        {
          id: 'u3-t1-s2-q3',
          difficulty: 'Difficult',
          question: 'Without curly braces { }, how many statements directly below if (cond) belong to the if?',
          options: ['All indented statements below it', 'Only the very first single statement', 'Up to the next blank line', 'Zero statements'],
          correctIndex: 1,
          hint: 'Does C care about whitespace/indentation like Python?',
          explanation: 'C ignores indentation for block scoping — without { }, only the single immediate statement belongs to if.'
        }
      ],
      pointsToRemember: [
        'Simple if runs its block only when condition != 0.',
        'Statements after the if block (statement-x) run whether the condition was True or False.',
        'NEVER write ; right after if (cond) and always wrap blocks in { }.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 1 • STAGE 3: Two-Way if-else Statement (Pages 4–5, 31)
  // =========================================================================
  {
    id: 'c-u3-t1-s3',
    topicId: 'c-u3-t1',
    unitId: 'c-unit-3',
    courseId: 'c',
    stageNumber: 3,
    title: 'Two-Way Decision: The if-else Statement',
    subtitle: 'Guaranteed Either/Or Branching (Voter Check, Even/Odd & Vowel Check)',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Why Write Two Separate if Checks When One Handles Both?!',
        scenario:
          'Earlier, checking voting eligibility tested `if (age >= 18)` AND `if (age < 18)`. What a waste of two tests! With `if-else`, C tests ONCE and guarantees exactly ONE branch runs!',
        hookQuestion: 'Can BOTH the `if` block and the `else` block ever run in the same execution?',
        missionGoal:
          'Master two-way if-else branching and write Even/Odd and Vowel/Consonant checks from FCP Unit-III Page 31.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-III • Section 3.1.2: If-Else (Pages 4–5, 31)',
        definition:
          'The if-else statement executes the true-block when test condition is non-zero, or the false-block (else) when the condition is 0 — never both! Control then merges at statement-x.',
        keyPoints: [
          'Either True-block runs OR False-block runs — mutually exclusive!',
          'Never write a condition after else — write `else { ... }`, NOT `else (age < 18)`!',
          'Notice how vowel check uses compound OR: (ch == \'a\' || ch == \'A\' || ...).'
        ]
      },
      learningObjectives: [
        'Replace two opposite simple ifs cleanly with one if-else.',
        'Implement Even/Odd (N % 2 == 0) and Vowel/Consonant checks cleanly.'
      ],
      terminology: [
        { term: 'Mutually Exclusive Branches', definition: 'In if-else, running one branch strictly prevents the other from running.' }
      ],
      explanation: `\`if-else\` is a fork in the road: take Left (\`if\` true-block) OR take Right (\`else\` false-block), then merge back onto the same highway!

### Key Rules for Clean \`if-else\`
1. **No condition on \`else\`**: Writing \`else (n < 0)\` is a **Compile Error**! If you want a second condition, write \`else if (n < 0)\`.
2. **No code between \`}\` and \`else\`**: Putting a statement right between the closing \`}\` of \`if\` and \`else\` disconnects \`else\` and throws a Compile Error!
3. **Never both**: Even if code inside \`if\` modifies variables, \`else\` is skipped completely.`,
      realLifeExample:
        'Exam result: if (marks >= 40) printf("PASS"); else printf("FAIL"); — a student gets either Pass or Fail, never both!',
      visualDemo: {
        visualType: 'flowchart-svg',
        title: 'Fork in the Road: if-else',
        caption: 'True takes True-block; False takes False-block; both merge at statement-x.',
        steps: [
          { label: 'Test Condition', detail: 'Evaluates once.' },
          { label: 'True -> True-block | False -> False-block', detail: 'Only ONE side runs.' },
          { label: 'Statement-x', detail: 'Execution rejoins below if-else.' }
        ]
      },
      gameConfig: {
        mode: 'predict-output',
        title: 'Trace Two-Way if-else Outputs!',
        instructions: 'Predict which branch runs — remember BOTH never run together!',
        challenges: [
          {
            id: 'ife-1',
            prompt: 'Condition changes variable inside if — does else run?',
            code: 'int n = 10;\nif (n > 5) {\n    n = 0;\n    printf("A ");\n} else {\n    printf("B ");\n}\nprintf("C");',
            options: ['A B C', 'A C', 'B C', 'A'],
            correctIndex: 1,
            explanation: 'Even though n became 0 inside if, else is skipped completely! Then C prints after if-else.'
          },
          {
            id: 'ife-2',
            prompt: 'Check Even vs Odd (PDF Page 31 Problem #2):',
            code: 'int N = 101;\nint r = N % 2;\nif (r == 0) printf("Even");\nelse printf("Odd");',
            options: ['Even', 'Odd', '1', '0'],
            correctIndex: 1,
            explanation: '101 % 2 = 1. Since 1 == 0 is false, else runs and prints Odd.'
          },
          {
            id: 'ife-3',
            prompt: 'Check invalid else syntax:',
            code: 'if (x > 0) printf("Pos");\nelse (x <= 0) printf("NonPos");',
            options: ['NonPos', 'Compile Error! else cannot take a condition directly without if', 'Pos', '0'],
            correctIndex: 1,
            explanation: 'Plain else accepts NO condition! You must write either else or else if (x <= 0).'
          }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int age = 29;
    if (age >= 18) {
        printf("Eligible to vote\\n");
    } else {
        printf("Not eligible to vote\\n");
    }

    int N = 101;
    if (N % 2 == 0) {
        printf("%d is Even\\n", N);
    } else {
        printf("%d is Odd\\n", N);
    }
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'if (age >= 18) { ... } else { ... }', explanation: 'Tests age once -> runs true block and skips else.' },
        { line: 'if (N % 2 == 0) { ... } else { ... }', explanation: '101 % 2 is 1 (not 0), so else prints 101 is Odd.' }
      ],
      expectedOutput: 'Eligible to vote\n101 is Odd',
      codingLab: {
        title: 'Vowel or Consonant Checker (PDF Page 31)',
        challenge:
          'Complete the `if-else` condition so `ch = \'E\'` prints `E is a Vowel`, and non-vowels print `Consonant`.',
        starterCode: `#include <stdio.h>

int main() {
    char ch = 'E';
    // Check lowercase a,e,i,o,u AND uppercase A,E,I,O,U
    if (ch == 'a' || ch == 'A') {
        printf("%c is a Vowel\\n", ch);
    } else {
        printf("%c is a Consonant\\n", ch);
    }
    return 0;
}`,
        expectedOutput: 'E is a Vowel',
        validationKeywords: ['||', 'else', "'E'"],
        hints: [
          "Include all 10 cases: 'a','A','e','E','i','I','o','O','u','U' separated by ||."
        ]
      },
      practiceQuestions: [
        {
          id: 'u3-t1-s3-q1',
          difficulty: 'Easy',
          question: 'How many blocks execute in a single run of an if-else statement?',
          options: ['Zero', 'Exactly one (either true-block OR false-block)', 'Both blocks', 'Depends on printf'],
          correctIndex: 1,
          hint: 'Either True runs or False runs.',
          explanation: 'if-else guarantees mutually exclusive execution of exactly one branch.'
        },
        {
          id: 'u3-t1-s3-q2',
          difficulty: 'Medium',
          question: 'Which statement will FAIL to compile in C?',
          options: [
            'if (a > b) printf("A"); else printf("B");',
            'if (a > b) printf("A"); else (a <= b) printf("B");',
            'if (a > b) { printf("A"); } else if (a == b) { printf("Eq"); }',
            'if (1) printf("Yes"); else printf("No");'
          ],
          correctIndex: 1,
          hint: 'Can plain else have a condition in parentheses?',
          explanation: 'Plain else cannot take a condition — write else { ... } or else if (cond) { ... }.'
        },
        {
          id: 'u3-t1-s3-q3',
          difficulty: 'Difficult',
          question: 'What prints: int x = 5; if (x == 5) printf("Hi"); printf("!"); else printf("Bye");?',
          options: ['Hi!', 'Bye', 'Compile Error: else without matching previous if', 'Hi!Bye'],
          correctIndex: 2,
          hint: 'Look at printf("!") sitting between the if and the else!',
          explanation: 'Because {} were omitted, if owns only printf("Hi");. Then printf("!"); ends the if-chain, detaching else and causing a compile error!'
        }
      ],
      pointsToRemember: [
        'if-else runs true-block when cond != 0, else runs false-block.',
        'Plain else takes NO condition (use else if for another condition).',
        'Never place loose statements between if’s } and else.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 1 • STAGE 4: Nested if-else & Dangling Else (Pages 5–6)
  // =========================================================================
  {
    id: 'c-u3-t1-s4',
    topicId: 'c-u3-t1',
    unitId: 'c-unit-3',
    courseId: 'c',
    stageNumber: 4,
    title: 'Nested if-else & The Dangling Else Rule',
    subtitle: 'Putting Decisions Inside Decisions Without Losing Track of Braces',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Condition Inside a Condition (Like Two Security Doors)',
        scenario:
          'Imagine entering a lab: Door 1 asks "Do you have a Student ID?". ONLY IF yes, Door 2 asks "Are you in Section A?". That "check inside another check" is **Nested `if-else`**!',
        hookQuestion: 'If you forget `{ }` braces in nested `if` statements, which `if` does a lonely `else` pair with?!',
        missionGoal:
          'Write clean nested if-else logic (FCP Unit-III Pages 5–6 Positive/Negative/Zero) and avoid the Dangling Else bug.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-III • Section 3.1.3: Nesting of if...else (Pages 5–6)',
        definition:
          'Nested if-else means placing an inner if/if-else statement inside the true-block or false-block of an outer if-else statement when decisions depend on earlier checks.',
        keyPoints: [
          'Inner test-condition-2 runs ONLY when the outer branch containing it is entered.',
          'Dangling Else Rule: Without curly braces { }, an else ALWAYS pairs with the NEAREST unmatched inner `if` (NOT what indentation suggests!).',
          'Always enclose outer/inner blocks in { } so the pairing is 100% explicit.'
        ]
      },
      learningObjectives: [
        'Trace nested if-else decisions across Positive/Negative/Zero and eligibility workflows.',
        'Predict exact dangling else binding when { } are missing.'
      ],
      terminology: [
        { term: 'Nested if-else', definition: 'An if-else placed inside another if or else body.' },
        { term: 'Dangling Else', definition: 'Ambiguous else without { }: C binds it to the closest preceding if even if indented to align with the outer if!' }
      ],
      explanation: `On Pages 5–6 of your textbook, Nested \`if-else\` solves a 3-way check cleanly by placing a second \`if-else\` inside the \`else\`:
\`\`\`c
if (num > 0) {
    printf("Positive");
} else {
    if (num < 0) {
        printf("Negative");
    } else {
        printf("Zero");
    }
}
\`\`\`

### Beware the Dangling \`else\` Trap!
Look at this tricky code with NO \`{ }\`:
\`\`\`c
int a = 0, b = 1;
if (a == 1)
    if (b == 1)
        printf("Both 1");
else
    printf("Else ran!"); // Indented under outer if, RIGHT? WRONG!
\`\`\`
In C, indentation means NOTHING! That \`else\` attaches to the **closest preceding \`if\`** (\`if (b == 1)\`) — which sits inside \`if (a == 1)\`! Since \`a == 1\` is false, **NOTHING prints**! Always wrap outer \`if\` in \`{ }\`!`,
      realLifeExample:
        'OTP ATM Login: first check if cardPIN == valid. Inside that if block, ask if withdrawal <= dailyLimit!',
      visualDemo: {
        visualType: 'flowchart-svg',
        title: 'Nested Positive / Negative / Zero Trace',
        caption: 'First diamond checks > 0; False branch enters second diamond < 0.',
        steps: [
          { label: 'Outer Test: num > 0', detail: 'True -> prints Positive and skips inner check.' },
          { label: 'Inner Test (inside else): num < 0', detail: 'True -> Negative | False -> Zero.' }
        ]
      },
      gameConfig: {
        mode: 'predict-output',
        title: 'Dangling Else & Nested Trace Challenge',
        instructions: 'Ignore indentation — look strictly at which if is closest or inside { }!',
        challenges: [
          {
            id: 'nest-1',
            prompt: 'Classic Dangling Else Trick (No { } braces!):',
            code: 'int a = 0, b = 5;\nif (a == 1)\n    if (b == 5)\n        printf("Yes");\nelse\n    printf("No");',
            options: ['Yes', 'No', 'Nothing prints!', 'Compile Error'],
            correctIndex: 2,
            explanation: 'C pairs else with the nearest inner if (b == 5)! Because outer if (a == 1) is false, we never enter the inner block at all -> nothing prints!'
          },
          {
            id: 'nest-2',
            prompt: 'Now add { } braces around the outer if:',
            code: 'int a = 0, b = 5;\nif (a == 1) {\n    if (b == 5) printf("Yes");\n} else {\n    printf("No");\n}',
            options: ['Yes', 'No', 'Nothing prints!', 'Compile Error'],
            correctIndex: 1,
            explanation: 'Curly braces { } finish the outer if, so else now attaches to the outer if and prints No!'
          }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int num = 0;

    if (num > 0) {
        printf("%d is positive.\\n", num);
    } else {
        if (num < 0) {
            printf("%d is negative.\\n", num);
        } else {
            printf("%d is zero.\\n", num);
        }
    }
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'if (num > 0)', explanation: '0 > 0 is false -> jumps to outer else.' },
        { line: 'if (num < 0)', explanation: '0 < 0 is false -> runs inner else printing 0 is zero.' }
      ],
      expectedOutput: '0 is zero.',
      codingLab: {
        title: 'Find Largest of 3 Using Nested if-else (No &&)',
        challenge:
          'Complete the nested `if-else` (without using `&&`) for `a=18, b=42, c=31` so it prints `Largest: 42`.',
        starterCode: `#include <stdio.h>

int main() {
    int a = 18, b = 42, c = 31;
    if (a > b) {
        if (a > c) { printf("Largest: %d\\n", a); }
        else       { printf("Largest: %d\\n", c); }
    } else {
        // Check if b > c -> print b, else print c
    }
    return 0;
}`,
        expectedOutput: 'Largest: 42',
        validationKeywords: ['if', 'else', 'Largest'],
        hints: [
          'Inside the outer else { }, write: if (b > c) { printf("Largest: %d\\n", b); } else { printf("Largest: %d\\n", c); }'
        ]
      },
      practiceQuestions: [
        {
          id: 'u3-t1-s4-q1',
          difficulty: 'Easy',
          question: 'What does "nested if-else" mean?',
          options: [
            'Two separate if statements one after another',
            'Putting an if or if-else statement inside another if or else block',
            'Using switch inside printf',
            'Writing else without an if'
          ],
          correctIndex: 1,
          hint: 'Think of Russian nesting dolls: one decision inside another!',
          explanation: 'Nesting places one conditional block inside the body of an outer conditional block.'
        },
        {
          id: 'u3-t1-s4-q2',
          difficulty: 'Medium',
          question: 'Without curly braces { }, an `else` always matches which `if`?',
          options: [
            'The outermost if',
            'The nearest preceding unmatched if',
            'The one visually aligned at the same indentation',
            'The last if in main()'
          ],
          correctIndex: 1,
          hint: 'C compilers ignore indentation spacing.',
          explanation: 'According to C’s dangling else rule, else always binds to the closest preceding unmatched if.'
        },
        {
          id: 'u3-t1-s4-q3',
          difficulty: 'Difficult',
          question: 'What is printed? int x = 5, y = 2; if (x > 10) if (y > 1) printf("A"); else printf("B");',
          options: ['A', 'B', 'Nothing prints', 'Compile Error'],
          correctIndex: 2,
          hint: 'Which if does else attach to?',
          explanation: 'else pairs with if (y > 1). Because x > 10 is false, neither inner statement executes — nothing prints!'
        }
      ],
      pointsToRemember: [
        'Nested if puts inner decisions inside outer branches.',
        'Dangling else ALWAYS pairs with the nearest unmatched if unless { } wrap the inner if.',
        'Always use { } in nested if-else blocks so logic stays bug-proof.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 1 • STAGE 5: Else-If Ladder (Pages 7–8, 32)
  // =========================================================================
  {
    id: 'c-u3-t1-s5',
    topicId: 'c-u3-t1',
    unitId: 'c-unit-3',
    courseId: 'c',
    stageNumber: 5,
    title: 'The else-if Ladder (Top-Down Multi-Way Testing)',
    subtitle: 'Grades, Slabs & Multi-Choice Rules Checked Cleanly From Top to Bottom',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Cleaner Than 5 Levels of Deeply Indented Nested ifs!',
        scenario:
          'Checking marks for Grades `A`, `B`, `C`, `D`, `F` using nested `if { else { if { else { ... } } } }` shifts your code across the whole screen! Putting them flat as **`else if`** creates a neat stair-step ladder!',
        hookQuestion: 'If BOTH Condition 1 AND Condition 2 are true in an `else-if` ladder, how many blocks run?',
        missionGoal:
          'Write top-down else-if ladders (FCP Unit-III Pages 7–8) and order range conditions accurately.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-III • Section 3.1.4: Else-If Ladder (Pages 7–8, 32)',
        definition:
          'An else-if ladder tests multiple mutually exclusive conditions sequentially from top to bottom. As soon as ONE condition evaluates true, its block runs and all remaining else-if / else branches are skipped!',
        keyPoints: [
          'Only the FIRST matching branch runs (never two branches!).',
          'If no condition matches, the final default else block runs.',
          'Condition order matters! Put the strictest / highest condition at the top (e.g., >= 90 BEFORE >= 60!).'
        ]
      },
      learningObjectives: [
        'Trace top-down short-circuiting in an else-if ladder.',
        'Order overlapping numeric ranges correctly (e.g., grading thresholds >= 90, >= 75, >= 60).'
      ],
      terminology: [
        { term: 'else-if Ladder', definition: 'A chain of if ... else if ... else blocks evaluated top-to-bottom until one matches.' }
      ],
      explanation: `Look at how readable the **\`else-if\` ladder** is on Page 8:
\`\`\`c
if (n > 0) {
    printf("Positive");
} else if (n < 0) {
    printf("Negative");
} else {
    printf("Zero");
}
\`\`\`

### Beware the #1 Ladder Mistake: Wrong Condition Order!
Suppose \`marks = 95\`:
- **WRONG Order**:
  \`if (marks >= 60) printf("Grade C"); else if (marks >= 90) printf("Grade A");\`
  → Prints **"Grade C"** because \`95 >= 60\` matched FIRST and skipped the rest of the ladder!
- **RIGHT Order**: Always test **strictest / highest** first: \`>= 90\`, then \`>= 75\`, then \`>= 60\`, then \`else\`!`,
      realLifeExample:
        'Electricity bill slabs, income tax brackets, and exam letter grades all use an else-if ladder from top bracket down.',
      visualDemo: {
        visualType: 'flowchart-svg',
        title: 'Top-Down Waterfall of else-if Ladder',
        caption: 'Stops at the first True diamond; False steps down to next condition.',
        steps: [
          { label: 'Check cond1', detail: 'True -> run block 1 & EXIT ladder. False -> drop to cond2.' },
          { label: 'Check cond2 ... condN', detail: 'First match runs and exits.' },
          { label: 'Final else (default)', detail: 'Runs ONLY if every condition above was False.' }
        ]
      },
      gameConfig: {
        mode: 'sequence',
        title: 'Arrange Grade Ladder Conditions From Top to Bottom!',
        instructions: 'Drop the 4 grade checks in the ONLY safe top-down order so 95 never accidentally gets Grade C!',
        sequenceItems: [
          { id: 'gr1', label: 'if (marks >= 90) -> Grade A', detail: 'Check highest bracket first!' },
          { id: 'gr2', label: 'else if (marks >= 75) -> Grade B', detail: 'Catches 75..89.' },
          { id: 'gr3', label: 'else if (marks >= 40) -> Grade C', detail: 'Catches passing 40..74.' },
          { id: 'gr4', label: 'else -> Needs Retake', detail: 'Default catches everything below 40.' }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int A = 11, B = 2, C = 9;
    if (A >= B && A >= C) {
        printf("%d is largest.\\n", A);
    } else if (B >= A && B >= C) {
        printf("%d is largest.\\n", B);
    } else {
        printf("%d is largest.\\n", C);
    }
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'if (A >= B && A >= C)', explanation: '11 >= 2 and 11 >= 9 -> true, prints 11 is largest and skips else-if/else.' }
      ],
      expectedOutput: '11 is largest.',
      codingLab: {
        title: 'Build a Safe Top-Down Grade Assigner',
        challenge:
          'Complete the `else-if` ladder for `marks = 82` so `>= 90` prints `A`, `>= 75` prints `B`, `>= 50` prints `C`, else prints `F`. Output for `82`: `Grade: B`.',
        starterCode: `#include <stdio.h>

int main() {
    int marks = 82;
    if (marks >= 90) {
        printf("Grade: A\\n");
    }
    // Add else if >= 75, else if >= 50, else F

    return 0;
}`,
        expectedOutput: 'Grade: B',
        validationKeywords: ['else if', 'else'],
        hints: [
          'Write else if (marks >= 75) { printf("Grade: B\\n"); } else if (marks >= 50) { printf("Grade: C\\n"); } else { printf("Grade: F\\n"); }'
        ]
      },
      practiceQuestions: [
        {
          id: 'u3-t1-s5-q1',
          difficulty: 'Easy',
          question: 'When multiple conditions in an else-if ladder are true, which block executes?',
          options: ['All matching blocks', 'Only the FIRST matching block from the top', 'Only the LAST matching block', 'Only else'],
          correctIndex: 1,
          hint: 'Once a match runs, the ladder exits.',
          explanation: 'An else-if ladder evaluates top-down and exits right after the first matching branch.'
        },
        {
          id: 'u3-t1-s5-q2',
          difficulty: 'Medium',
          question: 'What prints for x = 85? if (x >= 50) printf("C"); else if (x >= 80) printf("A"); else printf("F");',
          options: ['A', 'C', 'CA', 'F'],
          correctIndex: 1,
          hint: 'Trace from the VERY TOP condition downward!',
          explanation: 'Because x >= 50 is tested first and 85 >= 50 is true, C prints and else if (x >= 80) is never even reached!'
        },
        {
          id: 'u3-t1-s5-q3',
          difficulty: 'Difficult',
          question: 'Is the final `else` block mandatory at the end of an else-if ladder?',
          options: [
            'Yes, C requires it',
            'No, it is optional (used as default if all conditions above fail)',
            'Only when using integers',
            'Only inside loops'
          ],
          correctIndex: 1,
          hint: 'What happens if all else-if checks fail and there is no else?',
          explanation: 'The final else is optional — if omitted and nothing matches, simply none of the ladder blocks run.'
        }
      ],
      pointsToRemember: [
        'else-if ladder runs ONLY the first matching block top-down.',
        'Put the strictest/highest condition at the top of overlapping numeric ranges.',
        'Final else is optional default fallback.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 1 • STAGE 6: Topic 1 Lab — Leap Year & Decision Mastery
  // =========================================================================
  {
    id: 'c-u3-t1-s6',
    topicId: 'c-u3-t1',
    unitId: 'c-unit-3',
    courseId: 'c',
    stageNumber: 6,
    title: 'Topic 1 Lab: Leap Year & Branching Diagnostics',
    subtitle: 'Combine if-else, Compound Logic & Decision Ordering on Real FCP Problems',
    passingScorePercent: 60,
    xpReward: 120,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Why Wasn’t the Year 1900 a Leap Year, While 2000 Was?!',
        scenario:
          'Checking only `year % 4 == 0` fails on century years like `1900`! FCP Unit-III (Page 32 Problem #6) teaches the exact Leap Year branching logic combining `if-else` with `%` and `&& / ||`!',
        hookQuestion: 'Which 3 checks accurately decide if ANY year (like 1900 vs 2000 vs 2024) is a Leap Year?',
        missionGoal:
          'Master Leap Year decision logic using else-if / compound conditions and wrap up Topic 1.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-III • Leap Year Practice Program #6 (Page 32–33)',
        definition:
          'A year is a leap year if it is divisible by 400, OR if it is divisible by 4 AND NOT divisible by 100: (y % 400 == 0) || (y % 4 == 0 && y % 100 != 0).',
        keyPoints: [
          '2024: divisible by 4 and not 100 -> Leap Year.',
          '1900: divisible by 4, AND divisible by 100, NOT by 400 -> NOT a Leap Year!',
          '2000: divisible by 400 -> Leap Year!'
        ]
      },
      learningObjectives: [
        'Test 2024, 1900, and 2000 using the full Gregorian Leap Year decision rule.',
        'Choose cleanly between simple if, if-else, nested if, and else-if ladder.'
      ],
      terminology: [
        { term: 'Century Leap Rule', definition: 'Years ending in 00 (1900, 2000) are leap years ONLY if divisible by 400.' }
      ],
      explanation: `You can write the **Leap Year Decision** in two clean styles:

### Style A: Clean \`else-if\` Ladder
1. \`if (year % 400 == 0)\` → **Leap Year** (handles 2000, 2400)
2. \`else if (year % 100 == 0)\` → **Not a Leap Year** (catches 1900, 2100)
3. \`else if (year % 4 == 0)\` → **Leap Year** (catches 2024, 2028)
4. \`else\` → **Not a Leap Year** (catches 2025)

### Style B: Single Compound \`if-else\` (PDF Page 32)
\`\`\`c
if ((year % 4 == 0 && year % 100 != 0) || (year % 400 == 0))
\`\`\``,
      realLifeExample:
        'Calendar Case Study #2 (Page 28 of your PDF) uses this exact Leap Year `if-else` condition to decide whether February has 29 days or 28 days!',
      visualDemo: {
        visualType: 'flowchart-svg',
        title: 'Testing Century Years 1900 vs 2000',
        caption: 'Divisibility by 400 overrides the / 100 exclusion.',
        steps: [
          { label: 'year % 400 == 0?', detail: 'True for 2000 -> Leap! False for 1900 -> step down.' },
          { label: 'year % 100 == 0?', detail: 'True for 1900 -> NOT Leap!' },
          { label: 'year % 4 == 0?', detail: 'True for 2024 -> Leap! False for 2025 -> NOT Leap!' }
        ]
      },
      gameConfig: {
        mode: 'classify',
        title: 'Leap Year or Common Year?',
        instructions: 'Sort each year using the Gregorian century rule!',
        buckets: [
          { id: 'leap', label: 'Leap Year (Feb = 29 days)' },
          { id: 'common', label: 'Common Year (Feb = 28 days)' }
        ],
        classifyItems: [
          { id: 'ly1', prompt: '2024', correctBucketId: 'leap', explanation: 'Divisible by 4, not by 100 -> Leap Year.' },
          { id: 'ly2', prompt: '1900', correctBucketId: 'common', explanation: 'Divisible by 100, NOT by 400 -> Common Year!' },
          { id: 'ly3', prompt: '2000', correctBucketId: 'leap', explanation: 'Divisible by 400 -> Leap Year!' },
          { id: 'ly4', prompt: '2025', correctBucketId: 'common', explanation: 'Not divisible by 4 -> Common Year.' },
          { id: 'ly5', prompt: '2100', correctBucketId: 'common', explanation: 'Divisible by 100, NOT by 400 -> Common Year!' }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int y = 1900;
    if ((y % 4 == 0 && y % 100 != 0) || (y % 400 == 0)) {
        printf("%d is a Leap Year\\n", y);
    } else {
        printf("%d is NOT a Leap Year\\n", y);
    }
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'if ((y % 4 == 0 && y % 100 != 0) || (y % 400 == 0))', explanation: 'For 1900: (1 && 0) || 0 = 0 -> takes else branch cleanly.' }
      ],
      expectedOutput: '1900 is NOT a Leap Year',
      codingLab: {
        title: 'Find Greater & Smaller of Two Numbers + Leap Year Check',
        challenge:
          'For `a = 45, b = 72` and `year = 2000`, print `Greater: 72 | Smaller: 45 | 2000: Leap` using `if-else`.',
        starterCode: `#include <stdio.h>

int main() {
    int a = 45, b = 72, year = 2000;
    int greater, smaller;

    // 1. Set greater and smaller using if-else

    // 2. Print Greater/Smaller, then Leap or Common for year
    return 0;
}`,
        expectedOutput: 'Greater: 72 | Smaller: 45 | 2000: Leap',
        validationKeywords: ['if', 'else', '% 400'],
        hints: [
          'if (a > b) { greater = a; smaller = b; } else { greater = b; smaller = a; }',
          'Check if ((year % 4 == 0 && year % 100 != 0) || (year % 400 == 0)) and print Leap vs Common.'
        ]
      },
      practiceQuestions: [
        {
          id: 'u3-t1-s6-q1',
          difficulty: 'Easy',
          question: 'Which century year IS a leap year?',
          options: ['1900', '2000', '2100', '2200'],
          correctIndex: 1,
          hint: 'Only divisible by 400 counts for century years!',
          explanation: '2000 % 400 == 0, so 2000 is a leap year (1900, 2100, and 2200 are not).'
        },
        {
          id: 'u3-t1-s6-q2',
          difficulty: 'Medium',
          question: 'Which control structure fits BEST when checking mutually exclusive slabs (like marks >= 90, >= 75, >= 60)?',
          options: ['Three separate simple ifs', 'else-if ladder', 'do-while', 'Simple if with ;'],
          correctIndex: 1,
          hint: 'You want top-down checking that stops at the first match.',
          explanation: 'else-if ladder stops immediately once the highest matching slab is found.'
        },
        {
          id: 'u3-t1-s6-q3',
          difficulty: 'Difficult',
          question: 'If you write: if (y % 4 == 0) printf("Leap"); else if (y % 400 == 0) printf("Leap2"); else if (y % 100 == 0) printf("No"); — why is 1900 wrong?',
          options: [
            '1900 % 400 == 0 is true',
            'y % 4 == 0 matches 1900 FIRST and skips the % 100 check below!',
            'y must be double',
            'Missing break;'
          ],
          correctIndex: 1,
          hint: 'Remember top-down ladder priority: stricter % 400 and % 100 MUST go above % 4!',
          explanation: '1900 divides by 4, so testing y % 4 == 0 first prematurely declares 1900 a leap year!'
        }
      ],
      pointsToRemember: [
        'Gregorian Leap check: (y % 4 == 0 && y % 100 != 0) || (y % 400 == 0).',
        'In an else-if ladder, put the strictest condition (% 400 / % 100) before % 4!'
      ]
    }
  }
];

