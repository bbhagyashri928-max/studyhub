import { Stage } from '@/types';

const NOW = '2026-12-09T00:00:00Z';

export const topic5Stages: Stage[] = [
  // =========================================================================
  // TOPIC 5 • STAGE 1: break; — Immediate Exit from Loop or switch (Pages 19–20)
  // =========================================================================
  {
    id: 'c-u3-t5-s1',
    topicId: 'c-u3-t5',
    unitId: 'c-unit-3',
    courseId: 'c',
    stageNumber: 1,
    title: 'The break; Statement (Emergency Exit)',
    subtitle: 'Jumping Straight Out of Any Loop or switch (Plus the Nested Inner-Only Rule)',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Found What You Needed Early? Stop Searching Immediately!',
        scenario:
          'Imagine searching for your friend’s roll number in a list of 1,000 students — once you spot it at #12, why check the remaining 988 students?! `break;` lets any loop (`for`, `while`, `do-while`) or `switch` stop on the spot!',
        hookQuestion: 'If `break;` executes inside an INNER loop inside an OUTER loop, do BOTH loops stop?',
        missionGoal:
          'Use break; cleanly in loops and switch (Pages 19–20) and know its exact scope in nested loops.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-III • Section 3.2.4: Break Statement (Pages 19–20)',
        definition:
          'When `break;` executes inside a loop (`for`, `while`, `do-while`) or `switch`, control immediately terminates ONLY the single innermost enclosing construct and resumes at the statement right after its closing brace `}`.',
        keyPoints: [
          'Works in BOTH loops (`while`, `do-while`, `for`) AND `switch`.',
          'Skips any lines remaining inside the current pass AND skips remaining iterations.',
          'Nested Loop Rule (Page 20 diagram d): `break;` exits ONLY the single inner loop containing it — the outer loop keeps running!'
        ]
      },
      learningObjectives: [
        'Trace exact output when `if (i == 4) break;` stops a `for` loop early (Page 20).',
        'Predict exact nested loop behavior when `break;` runs inside the inner loop.'
      ],
      terminology: [
        { term: 'break;', definition: 'Jump statement that exits the single innermost enclosing loop or switch immediately.' }
      ],
      explanation: `Look at **FCP Page 20's classic example**:
\`\`\`c
for (int i = 0; i < 10; i++) {
    if (i == 4) {
        break;
    }
    printf("%d\\n", i);
}
\`\`\`
1. \`i = 0, 1, 2, 3\` → \`i == 4\` is false → prints \`0, 1, 2, 3\`.
2. \`i = 4\` → \`i == 4\` is **TRUE** → hits \`break;\` → **JUMPS STRAIGHT OUT** of the \`for\` loop! Neither \`4\` nor \`5..9\` ever prints!

### Crucial Nested Rule (Page 20!)
If you put a \`switch\` inside a \`for\` loop, \`break;\` inside \`switch\` exits **ONLY the \`switch\`**, NOT the \`for\` loop! Likewise, \`break;\` inside an inner \`for\` exits **ONLY the inner \`for\`**!`,
      realLifeExample:
        'Testing if a number N is prime (Pages 36–37): the moment we find ONE divisor `n % i == 0`, we already know N is NOT prime -> `flag = 1; break;` stops testing thousands of remaining numbers!',
      visualDemo: {
        visualType: 'flowchart-svg',
        title: 'Where Does break; Jump? (Page 20)',
        caption: 'Exits ONLY its own innermost loop or switch.',
        steps: [
          { label: 'Single Loop: if (cond) break;', detail: 'Jumps directly outside closing } of loop.' },
          { label: 'Nested Loop: inner break;', detail: 'Exits inner loop ONLY -> continues rest of outer loop body!' }
        ]
      },
      gameConfig: {
        mode: 'predict-output',
        title: 'Trace break; in Single & Nested Loops!',
        instructions: 'Watch where break; sits and whether printf is before or after break!',
        challenges: [
          {
            id: 'brk-1',
            prompt: 'PDF Page 20 output test:',
            code: 'for (int i = 0; i < 10; i++) {\n    if (i == 4) break;\n    printf("%d ", i);\n}',
            options: ['0 1 2 3 4', '0 1 2 3', '1 2 3 4', '0 1 2 3 5 6 7 8 9'],
            correctIndex: 1,
            explanation: 'When i becomes 4, break; executes BEFORE printf! So only 0 1 2 3 prints.'
          },
          {
            id: 'brk-2',
            prompt: 'Nested loop break trap:',
            code: 'for (int i = 1; i <= 3; i++) {\n    for (int j = 1; j <= 5; j++) {\n        if (j == 2) break;\n        printf("%d-%d ", i, j);\n    }\n}',
            options: ['1-1', '1-1 2-1 3-1', '1-1 1-2 2-1 2-2', 'Nothing prints'],
            correctIndex: 1,
            explanation: 'Each row runs j=1 (prints i-1), then at j=2 break exits ONLY the INNER j loop! Outer i continues cleanly -> 1-1 2-1 3-1!'
          }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    for (int i = 0; i < 10; i++) {
        if (i == 4) {
            break; // Exits loop when i hits 4
        }
        printf("%d\\n", i);
    }
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'if (i == 4) { break; }', explanation: 'Stops loop early before printf("%d\\n", 4) can run.' }
      ],
      expectedOutput: '0\n1\n2\n3',
      codingLab: {
        title: 'Find First Multiple of 7 Above 20 & Stop with break;',
        challenge:
          'Loop `i` from `20` to `50`. The instant `i % 7 == 0` is true, store `found = i;` and immediately `break;`! Print `First: 21`.',
        starterCode: `#include <stdio.h>

int main() {
    int found = 0;
    for (int i = 20; i <= 50; i++) {
        // Check if i % 7 == 0 -> save found and break;
    }
    printf("First: %d\\n", found);
    return 0;
}`,
        expectedOutput: 'First: 21',
        validationKeywords: ['break', 'for', '% 7 == 0'],
        hints: [
          'if (i % 7 == 0) { found = i; break; }'
        ]
      },
      practiceQuestions: [
        {
          id: 'u3-t5-s1-q1',
          difficulty: 'Easy',
          question: 'Which control constructs can validly contain a `break;` statement directly inside them?',
          options: ['if-else only', 'switch and loops (for, while, do-while)', 'Only for loops', 'Only main()'],
          correctIndex: 1,
          hint: 'Think of where you need to jump out of a case or a loop!',
          explanation: 'break works inside switch statements AND inside all three C loop types (not bare if without a loop/switch).'
        },
        {
          id: 'u3-t5-s1-q2',
          difficulty: 'Medium',
          question: 'When `break;` runs inside an inner `for` loop inside an outer `while` loop, what stops?',
          options: [
            'Both inner for AND outer while',
            'Only the inner for loop',
            'Only the outer while loop',
            'Only the current iteration'
          ],
          correctIndex: 1,
          hint: 'One break = one enclosing level out!',
          explanation: 'break exits strictly the single innermost enclosing loop or switch.'
        },
        {
          id: 'u3-t5-s1-q3',
          difficulty: 'Difficult',
          question: 'If a `switch` sits inside a `while` loop and a `case` executes `break;`, does the `while` loop exit?',
          options: [
            'Yes, break exits the outer while too',
            'No! break inside switch exits ONLY the switch, leaving the enclosing while loop running!',
            'Compile Error',
            'Depends on case order'
          ],
          correctIndex: 1,
          hint: 'Which enclosing construct directly surrounds that `break;`?',
          explanation: 'The innermost enclosing construct is the `switch`, so `break;` only leaves `switch` and stays inside `while`!'
        }
      ],
      pointsToRemember: [
        'break; exits ONLY its single innermost enclosing loop or switch.',
        'Any remaining code inside that loop pass after break; is skipped.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 5 • STAGE 2: continue; — Skip One Iteration Only (Pages 21–22)
  // =========================================================================
  {
    id: 'c-u3-t5-s2',
    topicId: 'c-u3-t5',
    unitId: 'c-unit-3',
    courseId: 'c',
    stageNumber: 2,
    title: 'The continue; Statement (Skip This Pass, Stay in Loop)',
    subtitle: 'Skipping Invalid Items Without Quitting the Entire Loop (Pages 21–22)',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Skip One Spoiled Apple — Don’t Throw Away the Whole Basket!',
        scenario:
          'Unlike `break;` (which shuts down the loop completely), `continue;` says: **"Skip the rest of THIS pass right now, and jump straight to the NEXT iteration!"** On Page 22, changing `break;` to `continue;` prints `0..9` WITHOUT `4`!',
        hookQuestion: 'Can you use `continue;` directly inside a standalone `switch` statement (with NO loop around it)?',
        missionGoal:
          'Use continue; cleanly to filter/skip unwanted loop items (Pages 21–22) and know why continue is forbidden in standalone switch.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-III • Continue Statement (Pages 21–22)',
        definition:
          'The continue statement skips all statements below it in the current loop body and immediately advances execution to the next iteration (works ONLY inside loops — NEVER inside a standalone switch!).',
        keyPoints: [
          'continue; says: "SKIP statements below me in this pass, keep the loop running!"',
          'In a `for` loop, continue jumps to the update (e.g., i++) and then tests condition.',
          'Allowed ONLY inside loops (for, while, do-while) — using continue in a standalone switch without an enclosing loop is a COMPILE ERROR!'
        ]
      },
      learningObjectives: [
        'Trace `if (i == 4) continue;` in a `for` loop (Page 22: prints 0,1,2,3,5,6,7,8,9).',
        'Verify why `continue;` cannot belong to `switch`.'
      ],
      terminology: [
        { term: 'continue;', definition: 'Skips the remainder of the current loop pass and starts the next loop iteration.' }
      ],
      explanation: `Compare \`if (i == 4)\` on **Page 20 (\`break;\`)** vs **Page 22 (\`continue;\`)**:
\`\`\`c
for (int i = 0; i < 10; i++) {
    if (i == 4) {
        continue; // Skip printf ONLY for i == 4!
    }
    printf("%d ", i);
}
\`\`\`
- For \`i = 0, 1, 2, 3\`: prints \`0 1 2 3 \`.
- For \`i = 4\`: hits \`continue;\` → **skips \`printf\`** → jumps up to \`i++\` (\`5\`)!
- For \`i = 5..9\`: prints \`5 6 7 8 9 \`!
Result: **\`0 1 2 3 5 6 7 8 9\`** (ONLY \`4\` skipped!).

### Important Rule (Page 22 Table!)
**\`continue\` is ONLY for loops — NOT \`switch\`!** If you put \`continue;\` inside a \`switch\` that is NOT enclosed inside a loop, GCC throws: \`error: continue statement not within a loop\`.`,
      realLifeExample:
        'Processing 50 student applications (Page 21 example!): if an applicant fails eligibility, `continue;` skips printing their badge and moves straight to the next applicant!',
      visualDemo: {
        visualType: 'flowchart-svg',
        title: 'break vs continue Jump Arrows (Page 21)',
        caption: 'break leaves the loop; continue skips bottom of body -> next cycle.',
        steps: [
          { label: 'if (i == 4) continue;', detail: 'Bypasses printf below -> goes to i++ (for loop) or condition (while).' },
          { label: 'Next pass i = 5', detail: 'Loop stays alive and runs 5..9 normally!' }
        ]
      },
      gameConfig: {
        mode: 'predict-output',
        title: 'Predict continue; Outputs Cleanly!',
        instructions: 'Remember: continue skips ONLY the remaining body of the current pass!',
        challenges: [
          {
            id: 'cnt-1',
            prompt: 'Skip printing 4 (PDF Page 22 modified compact):',
            code: 'for (int i = 0; i < 6; i++) {\n    if (i == 4) continue;\n    printf("%d ", i);\n}',
            options: ['0 1 2 3', '0 1 2 3 5', '0 1 2 3 4 5', '4'],
            correctIndex: 1,
            explanation: 'Only pass i == 4 skips printf! Prints 0 1 2 3 5.'
          },
          {
            id: 'cnt-2',
            prompt: 'Filter odd numbers to sum ONLY even numbers:',
            code: 'int s = 0;\nfor (int i = 1; i <= 5; i++) {\n    if (i % 2 != 0) continue;\n    s += i;\n}\nprintf("%d", s);',
            options: ['15', '9', '6', '2'],
            correctIndex: 2,
            explanation: 'Odd values (1, 3, 5) hit continue and skip s += i. Even values 2 + 4 give s = 6!'
          }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    for (int i = 0; i < 10; i++) {
        if (i == 4) {
            continue; // Skips 4, continues 5..9
        }
        printf("%d ", i);
    }
    printf("\\n");
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'if (i == 4) { continue; }', explanation: 'Skips printf when i is 4, then i++ steps to 5.' }
      ],
      expectedOutput: '0 1 2 3 5 6 7 8 9 ',
      codingLab: {
        title: 'Print 1..10 Skipping Multiples of 3 Using continue;',
        challenge:
          'Loop `i` from `1` to `10`. Use `if (i % 3 == 0) continue;` so multiples of `3` (`3, 6, 9`) are skipped and it prints `1 2 4 5 7 8 10`.',
        starterCode: `#include <stdio.h>

int main() {
    for (int i = 1; i <= 10; i++) {
        // Skip multiples of 3 using continue;
        printf("%d ", i);
    }
    return 0;
}`,
        expectedOutput: '1 2 4 5 7 8 10 ',
        validationKeywords: ['continue', '% 3 == 0', 'for'],
        hints: [
          'Add: if (i % 3 == 0) continue; right above printf("%d ", i);'
        ]
      },
      practiceQuestions: [
        {
          id: 'u3-t5-s2-q1',
          difficulty: 'Easy',
          question: 'What does `continue;` do inside a loop?',
          options: [
            'Exits the entire loop immediately',
            'Skips remaining statements of the current pass and jumps to the next iteration',
            'Exits main()',
            'Restarts the program from line 1'
          ],
          correctIndex: 1,
          hint: 'Does continue end the loop, or stay inside it?',
          explanation: 'continue skips only the rest of the current iteration and continues looping.'
        },
        {
          id: 'u3-t5-s2-q2',
          difficulty: 'Medium',
          question: 'What happens if you use `continue;` inside a standalone `switch` statement (NOT inside any loop)?',
          options: [
            'Jumps to default:',
            'Compile Error! continue can ONLY be used inside loops',
            'Skips to next case',
            'Exits switch cleanly like break'
          ],
          correctIndex: 1,
          hint: 'Read FCP Page 22 Difference Table Row 2!',
          explanation: 'continue is strictly a loop keyword — using it inside a non-loop switch fails compilation.'
        },
        {
          id: 'u3-t5-s2-q3',
          difficulty: 'Difficult',
          question: 'If a `switch` IS inside a `for` loop and one `case` runs `continue;`, what happens?',
          options: [
            'Jumps to next case inside switch',
            'Exits the switch AND skips the rest of the for-loop body to start the next iteration of the for loop!',
            'Compile Error',
            'Exits the entire for loop permanently'
          ],
          correctIndex: 1,
          hint: 'continue ignores switch completely and targets its nearest enclosing LOOP!',
          explanation: 'Because continue belongs only to loops, executing continue inside a switch-inside-loop advances the enclosing loop to its next pass!'
        }
      ],
      pointsToRemember: [
        'continue; skips the rest of the current pass without leaving the loop.',
        'continue; CANNOT be used in a standalone switch (loops only!).'
      ]
    }
  },

  // =========================================================================
  // TOPIC 5 • STAGE 3: The Hidden while + continue Infinite Loop Trap (Page 21)
  // =========================================================================
  {
    id: 'c-u3-t5-s3',
    topicId: 'c-u3-t5',
    unitId: 'c-unit-3',
    courseId: 'c',
    stageNumber: 3,
    title: 'The Hidden `while + continue` Infinite Loop Trap!',
    subtitle: 'Why Page 21 Warns: `for` Runs Update on `continue;`, Whereas `while` Can Hang Forever!',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Works in `for` — Freezes Forever in `while`!! Why?!',
        scenario:
          'Look closely at FCP Page 21 bullets #5 and #6: in a **`for` loop**, `continue;` jumps to the **increment/update section** BEFORE checking the condition! In a **`while` / `do-while` loop**, `continue;` jumps **straight back to `while(cond)`** — skipping `i++` if you left `i++` at the bottom!!',
        hookQuestion: 'Look at `int i = 0; while (i < 5) { if (i == 2) continue; printf("%d", i); i++; }` — what happens at `i == 2`?!',
        missionGoal:
          'Trace exact jump targets of continue; in for vs while vs do-while (Page 21 diagrams a, b, c) and prevent infinite continue loops!'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-III • Continue Jump Targets in while / do-while / for (Page 21)',
        definition:
          'In `for(init; cond; update)`, `continue;` runs `update` BEFORE re-evaluating `cond`. In `while` and `do-while`, `continue;` jumps directly to `test-condition` — skipping any update statements placed below `continue;`!',
        keyPoints: [
          'Page 21 diagram (c) `for`: `continue;` -> arrow goes to `increment` -> then `test-condition`. Safe!',
          'Page 21 diagrams (a) `while` & (b) `do-while`: `continue;` -> arrow goes straight to `test-condition`!',
          'FIX for `while` / `do-while`: ALWAYS update `i++` BEFORE `continue;` (or at the very top of the loop body)!'
        ]
      },
      learningObjectives: [
        'Compare exact continue; jump arrows in while, do-while, and for (Page 21).',
        'Spot and fix infinite loops caused by i++ below continue; inside while.'
      ],
      terminology: [
        { term: 'Skipped-Update Infinite Loop', definition: 'In while/do-while, placing `i++;` AFTER `if (i == k) continue;` freezes `i` at `k` forever!' }
      ],
      explanation: `Compare these two snippets side-by-side (**Page 21 diagrams**):

### 1. Safe in \`for\` (Increment runs BEFORE re-test!)
\`\`\`c
for (int i = 1; i <= 4; i++) {
    if (i == 2) continue; // Jumps to i++ (becomes 3) -> prints 1 3 4!
    printf("%d ", i);
}
\`\`\`

### 2. INFINITE HANG in \`while\`!
\`\`\`c
int i = 1;
while (i <= 4) {
    if (i == 2) continue; // Jumps STRAIGHT to while (i <= 4)!! Skips i++!!
    printf("%d ", i);
    i++;                  // Unreachable when i == 2!
}
\`\`\`
**How to Fix It:** Put \`i++;\` **before** \`continue;\` (or increment at the top)!`,
      realLifeExample:
        'Imagine a factory conveyor belt where the reject button skips BOTH inspection AND advancing the counter — the exact same broken item gets inspected forever!',
      visualDemo: {
        visualType: 'flowchart-svg',
        title: 'Page 21 Continue Arrows: for vs while',
        caption: 'for hits update; while hits test-condition directly.',
        steps: [
          { label: 'In for loop: continue;', detail: 'Arrow goes up to header `update (i++)` -> then tests condition.' },
          { label: 'In while/do-while: continue;', detail: 'Arrow goes directly to `test-condition` (skips bottom lines!).' }
        ]
      },
      gameConfig: {
        mode: 'mistake-finder',
        title: 'Catch the Infinite while + continue Loops!',
        instructions: 'Check whether i++ runs BEFORE or AFTER continue;!',
        challenges: [
          {
            id: 'wc-1',
            prompt: 'Does this while loop finish or hang forever?',
            code: 'int i = 0;\nwhile (i < 5) {\n    if (i == 2) continue;\n    printf("%d ", i);\n    i++;\n}',
            options: ['Prints 0 1 3 4', 'Hangs FOREVER at i = 2 because continue skips i++ at the bottom!', 'Prints 0 1', 'Prints 0 1 2 3 4'],
            correctIndex: 1,
            explanation: 'When i reaches 2, continue jumps past printf and i++, re-testing 2 < 5 infinitely!'
          },
          {
            id: 'wc-2',
            prompt: 'Now we increment BEFORE the if + continue. What prints?',
            code: 'int i = 0;\nwhile (i < 4) {\n    i++;\n    if (i == 2) continue;\n    printf("%d ", i);\n}',
            options: ['1 3 4', 'Infinite loop', '0 1 3', '1 2 3 4'],
            correctIndex: 0,
            explanation: 'Because i++ runs AT THE TOP first (0->1 print 1; 1->2 skip!; 2->3 print 3; 3->4 print 4), it cleanly prints 1 3 4!'
          }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int i = 0;
    while (i < 5) {
        i++; // Safe! Increment BEFORE continue!
        if (i == 3) {
            continue;
        }
        printf("%d ", i);
    }
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'i++;', explanation: 'Runs at the start of the pass BEFORE continue; can jump away.' },
        { line: 'if (i == 3) continue;', explanation: 'Skips printf(3), loop safely tests 3 < 5 and increments to 4!' }
      ],
      expectedOutput: '1 2 4 5 ',
      codingLab: {
        title: 'Fix the Infinite `while + continue` Bug!',
        challenge:
          'Move or adjust `i++` in the broken `while` loop so it stops hanging and prints `1 2 4 5 ` (skipping `3`).',
        starterCode: `#include <stdio.h>

int main() {
    int i = 1;
    while (i <= 5) {
        if (i == 3) {
            continue; // BUG: i never changes when i == 3!
        }
        printf("%d ", i);
        i++;
    }
    return 0;
}`,
        expectedOutput: '1 2 4 5 ',
        validationKeywords: ['while', 'continue', 'i++'],
        hints: [
          'Either add `i++;` right before `continue;` inside `if (i == 3)`, OR start `int i = 0;` with `while (i < 5) { i++; ... }`!'
        ]
      },
      practiceQuestions: [
        {
          id: 'u3-t5-s3-q1',
          difficulty: 'Easy',
          question: 'When `continue;` runs inside a `for (init; cond; update)` loop, what executes NEXT?',
          options: ['init', 'update (increment/decrement)', 'Statement after the loop', 'Body starts at top without update'],
          correctIndex: 1,
          hint: 'See FCP Page 21 bullet 6!',
          explanation: 'In a for loop, `continue;` executes the update step (i++) BEFORE checking the test-condition.'
        },
        {
          id: 'u3-t5-s3-q2',
          difficulty: 'Medium',
          question: 'In a `do { ... } while (cond);` loop, where does `continue;` jump directly?',
          options: [
            'To the `do {` line unconditionally ignoring cond',
            'Straight down to the `while (cond);` condition check at the bottom',
            'Exits the loop',
            'Restarts main()'
          ],
          correctIndex: 1,
          hint: 'See FCP Page 21 diagram (b)!',
          explanation: 'In both while and do-while, continue; jumps directly to test the loop condition!'
        },
        {
          id: 'u3-t5-s3-q3',
          difficulty: 'Difficult',
          question: 'What is printed? int i = 0; do { i++; if (i == 2) continue; printf("%d", i); } while (i < 3);',
          options: ['12', '13', '1', 'Infinite loop'],
          correctIndex: 1,
          hint: 'Notice i++ is BEFORE continue, and 2 == 2 skips printf only!',
          explanation: 'Pass 1: i=1 print 1 (1<3 ok). Pass 2: i=2 continue -> tests 2<3 ok! Pass 3: i=3 print 3 (3<3 stops). Prints 13!'
        }
      ],
      pointsToRemember: [
        'for + continue -> runs update step before condition check.',
        'while / do-while + continue -> jumps straight to condition check!',
        'Always increment before `continue;` inside `while` or `do-while`.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 5 • STAGE 4: break vs continue Full Comparison (Page 22)
  // =========================================================================
  {
    id: 'c-u3-t5-s4',
    topicId: 'c-u3-t5',
    unitId: 'c-unit-3',
    courseId: 'c',
    stageNumber: 4,
    title: 'break vs continue Head-to-Head (Page 22 Table)',
    subtitle: 'Side-by-Side Comparison Across Loops, Switch & Control Flow Jumps',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Guaranteed 4-Mark / 6-Mark Exam Comparison Question!',
        scenario:
          'Page 22 of your FCP Unit-III PDF gives a crisp 5-row comparison table between `break` and `continue` (and Question Bank #16 asks: *"Differentiate between break and continue statements"*). Let’s master every single row!',
        hookQuestion: 'If a loop combines BOTH `if (i == 2) continue;` AND `if (i == 5) break;`, which numbers survive?',
        missionGoal:
          'Compare break vs continue across all 5 parameters on Page 22 and trace loops that combine both together.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-III • Difference Between Break and Continue (Page 22, Q16)',
        definition:
          '`break;` permanently exits the enclosing loop or switch construct immediately. `continue;` keeps the loop running, skipping remaining statements of only the current iteration and works only in loops.',
        keyPoints: [
          '1. Loop Exit: break exits overall loop; continue stays in loop and jumps to next iteration.',
          '2. switch compatibility: break works in BOTH loops and switch; continue works ONLY in loops (not switch!).',
          '3. Control Transfer: break moves control AFTER the loop }; continue moves control to next cycle.'
        ]
      },
      learningObjectives: [
        'Recall all 5 comparison parameters from Page 22.',
        'Trace programs that combine continue; and break; inside the same loop.'
      ],
      terminology: [
        { term: 'break vs continue', definition: 'break = stop loop/switch completely; continue = skip current loop pass only.' }
      ],
      explanation: `Review Page 22’s complete **\`break\` vs \`continue\`** side-by-side:
- **Action on loop**: \`break;\` **stops** the loop immediately; \`continue;\` **skips one pass** and keeps going.
- **Used with \`switch\`?**: \`break;\` **YES**; \`continue;\` **NO** (loops only!).
- **Effect on remaining code in pass**: Both skip code written below them inside that iteration!`,
      realLifeExample:
        'Scanning an inbox of 100 emails: if an email is spam, `continue;` (skip it and check the next email); once you find the concert ticket you were searching for, `break;` (stop scanning the rest of the inbox)!',
      comparisonTables: [
        {
          title: 'Difference Between break and continue (FCP Page 22)',
          headers: ['Parameter', 'break Statement', 'continue Statement'],
          rows: [
            ['Loop Termination', 'Exits overall loop immediately', 'Does NOT exit loop; skips to next iteration'],
            ['Switch & Loops', 'Works in BOTH switch and loops', 'Works ONLY in loops (NOT switch)'],
            ['Remaining Pass Body', 'Skipped permanently (loop ends)', 'Skipped for this pass only'],
            ['Syntax', 'break;', 'continue;']
          ]
        }
      ],
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'Tracing Both Together (i=1..6)',
        caption: 'Skip 3 (continue), stop at 5 (break).',
        steps: [
          { label: 'i = 1, 2', detail: 'Print 1, 2.' },
          { label: 'i = 3', detail: 'Hits continue -> skips printing 3.' },
          { label: 'i = 4', detail: 'Prints 4.' },
          { label: 'i = 5', detail: 'Hits break -> loop terminates immediately!' }
        ]
      },
      gameConfig: {
        mode: 'matching',
        title: 'Match Each Property to `break;` or `continue;`',
        instructions: 'Connect every textbook fact from Page 22 to the matching keyword.',
        pairs: [
          { id: 'bc1', left: 'Stops switch-case fall-through', right: 'break; (switch + loops)', explanation: 'continue cannot control a switch case.' },
          { id: 'bc2', left: 'Runs update (i++) then tests next for pass', right: 'continue; inside for', explanation: 'Jumps to the update expression.' },
          { id: 'bc3', left: 'Exits ONLY single innermost loop in nested loops', right: 'break; in nested loop', explanation: 'Leaves the inner loop immediately.' },
          { id: 'bc4', left: 'Illegal inside standalone switch(x)', right: 'continue; error', explanation: 'GCC rejects continue outside any loop.' }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    for (int i = 1; i <= 8; i++) {
        if (i == 3 || i == 4) {
            continue; // Skip 3 and 4
        }
        if (i == 7) {
            break;    // Stop before printing 7 or 8
        }
        printf("%d ", i);
    }
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'if (i == 3 || i == 4) continue;', explanation: 'Skips 3 and 4, keeping the loop alive for 5 and 6.' },
        { line: 'if (i == 7) break;', explanation: 'Terminates the loop cleanly before 7 prints.' }
      ],
      expectedOutput: '1 2 5 6 ',
      codingLab: {
        title: 'Filter Numbers Using Both continue and break',
        challenge:
          'Loop `i = 1..10`: skip even numbers (`if (i % 2 == 0) continue;`), stop permanently if `i > 7` (`if (i > 7) break;`), and print remaining odd numbers -> `1 3 5 7 `.',
        starterCode: `#include <stdio.h>

int main() {
    for (int i = 1; i <= 10; i++) {
        // 1. Skip even numbers with continue;
        // 2. Break if i > 7
        printf("%d ", i);
    }
    return 0;
}`,
        expectedOutput: '1 3 5 7 ',
        validationKeywords: ['continue', 'break', 'i % 2 == 0'],
        hints: [
          'if (i % 2 == 0) continue; if (i > 7) break;'
        ]
      },
      practiceQuestions: [
        {
          id: 'u3-t5-s4-q1',
          difficulty: 'Easy',
          question: 'Which statement terminates the entire enclosing loop when triggered?',
          options: ['continue;', 'break;', 'else;', 'case:'],
          correctIndex: 1,
          hint: 'Break = Break out completely!',
          explanation: 'break; exits the enclosing loop immediately.'
        },
        {
          id: 'u3-t5-s4-q2',
          difficulty: 'Medium',
          question: 'Which statement can be used in BOTH switch AND loops?',
          options: ['continue', 'break', 'default', 'do'],
          correctIndex: 1,
          hint: 'Remember Page 22 row 2!',
          explanation: 'break works in both switch and all 3 loops; continue works only in loops.'
        },
        {
          id: 'u3-t5-s4-q3',
          difficulty: 'Difficult',
          question: 'What prints: for (int i=1; i<=6; i++) { if (i % 2 == 0) continue; if (i == 5) break; printf("%d ", i); }?',
          options: ['1 3 5', '1 3', '1 2 3 4', '2 4'],
          correctIndex: 1,
          hint: '2 and 4 trigger continue; 5 triggers break before printf!',
          explanation: 'Prints 1, skips 2, prints 3, skips 4, hits break at 5! Result: 1 3.'
        }
      ],
      pointsToRemember: [
        'break exits loop/switch entirely; continue skips only rest of current loop iteration.',
        'break works in switch and loops; continue works in loops ONLY.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 5 • STAGE 5: The goto Statement — Forward & Backward Jumps (Pages 12–13)
  // =========================================================================
  {
    id: 'c-u3-t5-s5',
    topicId: 'c-u3-t5',
    unitId: 'c-unit-3',
    courseId: 'c',
    stageNumber: 5,
    title: 'The goto Statement (Forward Jump vs Backward Loop)',
    subtitle: 'Unconditional Label Jumps (FCP Pages 12–13) — And When to Avoid "Spaghetti Code"',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'How Did Older C Programmers Loop Before `while` Became King?!',
        scenario:
          'Pages 12–13 of FCP Unit-III teach **`goto label;`** — C’s unconditional jump statement! Putting `label:` BELOW `goto` performs a **Forward Jump** (skipping code), while putting `label:` ABOVE `goto` performs a **Backward Jump** (forming a loop — like Page 13’s Multiplication Table!).',
        hookQuestion: 'What punctuation mark goes after a label definition (`table:`), vs after `goto table;`?',
        missionGoal:
          'Distinguish Forward vs Backward goto jumps (Pages 12–13), use valid label syntax, and understand why structured loops (while/for) are preferred.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-III • Section 3.1.6: Goto Statement (Pages 12–13)',
        definition:
          '`goto` unconditionally transfers control to a named identifier label (`label:`) within the SAME function. A forward jump (label below goto) skips statements; a backward jump (label above goto) creates a loop.',
        keyPoints: [
          'Label definition uses a COLON (`table:`), whereas `goto table;` uses a SEMICOLON.',
          'Label name follows identifier rules (cannot be a C keyword like `int:`).',
          'Modern engineering guideline: avoid overuse of `goto` ("spaghetti code"); prefer `for`/`while`/`break`. Only rare acceptable use: clean forward exit from 3+ deeply nested loops or cleanup!'
        ]
      },
      learningObjectives: [
        'Trace Forward Jump vs Backward Jump using label: positions.',
        'Read and trace Page 13’s goto-based Multiplication Table example.'
      ],
      terminology: [
        { term: 'Forward Jump', definition: 'When `label:` appears AFTER `goto label;` — skips statements in between.' },
        { term: 'Backward Jump', definition: 'When `label:` appears BEFORE `goto label;` — repeats statements in between (forms a loop).' }
      ],
      explanation: `Follow **Pages 12–13** for exact \`goto\` rules:

### 1. Syntax & Two Punctuation Marks
- Jump instruction: \`goto begin;\` *(semicolon!)*
- Destination label: \`begin:\` *(colon! Placed right before the statement to jump to)*

### 2. Two Jump Directions (Page 12 Diagram)
- **Forward Jump**: \`goto skip;\` sits ABOVE \`skip:\` → skips lines between them!
- **Backward Jump**: \`table:\` sits ABOVE \`if (i <= 5) goto table;\` → repeats like a loop (**Page 13 example**)!

### 3. Why Do Modern Developers Avoid \`goto\`?
Jumping wildly back and forth creates hard-to-read **"spaghetti code"**. One clean valid case is breaking out of 3+ nested loops at once with a single forward jump \`goto cleanup;\`!`,
      realLifeExample:
        'Linux kernel drivers use forward `goto err_cleanup;` when initializing hardware so error paths free allocated buffers in one clean exit spot!',
      visualDemo: {
        visualType: 'flowchart-svg',
        title: 'Forward Jump vs Backward Jump (Page 12)',
        caption: 'Compare label below goto vs label above goto.',
        steps: [
          { label: 'Forward Jump: goto end; ... end:', detail: 'Skips lines between goto and label!' },
          { label: 'Backward Jump: loop: ... goto loop;', detail: 'Forms a loop repeating code between label and goto!' }
        ]
      },
      gameConfig: {
        mode: 'classify',
        title: 'Forward Jump or Backward Loop?',
        instructions: 'Identify whether each goto snippet skips ahead (Forward) or loops (Backward), or has a syntax trap.',
        buckets: [
          { id: 'fwd', label: 'Forward Jump (Skips code)' },
          { id: 'bwd', label: 'Backward Jump (Forms loop)' }
        ],
        classifyItems: [
          { id: 'gt1', prompt: 'goto done; printf("Skip"); done: printf("End");', correctBucketId: 'fwd', explanation: 'Label done: is BELOW goto -> skips printf("Skip").' },
          { id: 'gt2', prompt: 'again: i++; if (i <= 3) goto again;', correctBucketId: 'bwd', explanation: 'Label again: is ABOVE goto -> loops until i > 3!' },
          { id: 'gt3', prompt: 'if (err) goto err_exit; run(); err_exit: return 1;', correctBucketId: 'fwd', explanation: 'Jumps forward past run() directly to error return.' },
          { id: 'gt4', prompt: 'table: printf("%d ", i++); if (i <= 10) goto table;', correctBucketId: 'bwd', explanation: 'PDF Page 13 multiplication table backward loop!' }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int num = 5, i = 1;

table: // Label with colon!
    printf("%d x %d = %d\\n", num, i, num * i);
    i++;
    if (i <= 3) {
        goto table; // Backward jump -> forms a 3-pass loop (Page 13)
    }

    goto done;      // Forward jump -> skips next printf!
    printf("This line gets skipped!\\n");
done:
    printf("Finished!\\n");
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'table:', explanation: 'Destination label defined with a colon (no semicolon!).' },
        { line: 'if (i <= 3) goto table;', explanation: 'Backward jump repeats table printing for i = 1, 2, 3.' },
        { line: 'goto done;', explanation: 'Forward jump skips the printf between goto and done:.' }
      ],
      expectedOutput: '5 x 1 = 5\n5 x 2 = 10\n5 x 3 = 15\nFinished!',
      codingLab: {
        title: 'Write a Guarded Backward goto Counter (1..4) & Exit',
        challenge:
          'Complete the backward `goto loop;` starting at `int n = 1;` printing `1 2 3 4 ` while `n <= 4`, then print `Done`.',
        starterCode: `#include <stdio.h>

int main() {
    int n = 1;
loop:
    printf("%d ", n);
    n++;
    // Add if (n <= 4) goto loop;

    printf("Done\\n");
    return 0;
}`,
        expectedOutput: '1 2 3 4 Done',
        validationKeywords: ['goto', 'loop:', 'if'],
        hints: [
          'Write: if (n <= 4) goto loop;'
        ]
      },
      practiceQuestions: [
        {
          id: 'u3-t5-s5-q1',
          difficulty: 'Easy',
          question: 'Which character MUST follow a label definition used by `goto` (e.g., `table`)?',
          options: ['Semicolon (;)', 'Colon (:)', 'Comma (,)', 'Dot (.)'],
          correctIndex: 1,
          hint: 'Notice how `case 1:` and `table:` both use the exact same label punctuation!',
          explanation: 'A goto label is an identifier followed by a colon (`table:`), whereas `goto table;` ends with a semicolon.'
        },
        {
          id: 'u3-t5-s5-q2',
          difficulty: 'Medium',
          question: 'If `label:` appears BEFORE `goto label;` in the code, what does the program form?',
          options: ['Skipped statements', 'A backward jump creating a repeated loop', 'Immediate program halt', 'Compile Error'],
          correctIndex: 1,
          hint: 'See FCP Unit-III Page 12!',
          explanation: 'Jumping backwards above `goto` re-executes those statements in a loop (backward jump).'
        },
        {
          id: 'u3-t5-s5-q3',
          difficulty: 'Difficult',
          question: 'What is a key scope restriction on `goto` in C?',
          options: [
            'goto can jump across different functions freely',
            'goto can ONLY jump to a label within the SAME function (never into another function)',
            'goto cannot appear inside if',
            'Labels must be uppercase'
          ],
          correctIndex: 1,
          hint: 'Can main() jump straight into the middle of another helper function with goto?',
          explanation: 'In C, goto labels have function scope — you can only jump within the current function.'
        }
      ],
      pointsToRemember: [
        'Label uses colon (`start:`), jump uses semicolon (`goto start;`).',
        'Forward jump (label below) skips statements; Backward jump (label above) creates a loop.',
        'Prefer `for`/`while` for ordinary loops; use `goto` sparingly.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 5 • STAGE 6: Unit-III Grand Capstone — Prime Check & Control Mastery
  // =========================================================================
  {
    id: 'c-u3-t5-s6',
    topicId: 'c-u3-t5',
    unitId: 'c-unit-3',
    courseId: 'c',
    stageNumber: 6,
    title: 'Unit 3 Capstone: Prime Number Detector & Control Flow Mastery',
    subtitle: 'Combining for Loop + if-else + break; Flag Logic (Pages 36–37) in One Capstone',
    passingScorePercent: 60,
    xpReward: 150,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Every Single Control Flow Skill Inside One Classic Program!',
        scenario:
          'Pages 36–37 of your FCP Unit-III PDF give the classic **Prime Number Check**: combine **`for` looping** (`i = 2..n/2`), **`if-else` branching** (`n <= 1` edge case + final `flag == 0` print), and **`break;`** (stop immediately on first divisor found)!',
        hookQuestion: 'Why does forgetting `if (n == 1)` accidentally call `1` a **Prime Number**?!',
        missionGoal:
          'Build the rock-solid Prime Number Check from Pages 36–37 combining loops, decisions, and break; cleanly.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-III • Prime Number Capstone (Pages 36–37)',
        definition:
          'An integer n > 1 is prime if no integer i in [2, n/2] divides n cleanly (n % i == 0). Use a `flag = 0` variable set to `1` alongside `break;` when any divisor is found.',
        keyPoints: [
          'Edge case: 1 (and numbers <= 1) are NOT prime (`if (n <= 1)` checks this BEFORE printing!).',
          'Inside loop `for (i = 2; i <= n / 2; i++)`: the first time `n % i == 0`, set `flag = 1; break;` — no need to keep checking!',
          'After loop ends: if `flag == 0` -> Prime; else -> Not Prime.'
        ]
      },
      learningObjectives: [
        'Combine for, if-else, nested if, and break cleanly in a full C solution.',
        'Trace edge cases n = 1, n = 2 (loop runs 0 times, flag stays 0 -> Prime!), and n = 15 (stops early at i = 3).'
      ],
      terminology: [
        { term: 'Flag Variable (flag = 0 / 1)', definition: 'An integer marker initially 0 ("prime until proven guilty") flipped to 1 with break; if a divisor appears.' }
      ],
      explanation: `Watch how **3 test numbers** walk through the Prime Check (Pages 36–37):
1. **\`n = 1\`** → Caught immediately by \`if (n == 1)\` → *"1 is neither prime nor composite."*
2. **\`n = 2\`** → Enters \`for (i = 2; i <= 2/2; i++)\`: \`2 <= 1\` is false, loop runs 0 times, \`flag\` stays \`0\` → **Prime!**
3. **\`n = 15\`** → \`i = 2\` (\`15 % 2 != 0\`); \`i = 3\` (\`15 % 3 == 0\` true!) → sets \`flag = 1; break;\` → immediately stops without checking 4..7!`,
      realLifeExample:
        'Cryptographic key generators test huge primes cleanly with early-exit divisor / primality breaks just like this pattern!',
      visualDemo: {
        visualType: 'flowchart-svg',
        title: 'Prime Detector Flow (n = 15 vs n = 2)',
        caption: 'Edge case 1 handled first; break exits loop on first factor.',
        steps: [
          { label: 'If n <= 1', detail: 'Not prime -> exit branch cleanly.' },
          { label: 'for i = 2..n/2', detail: 'For n=15 hits 15%3==0 -> sets flag=1 & breaks early!' },
          { label: 'Final if (flag == 0)', detail: 'Prints Prime when no divisor found.' }
        ]
      },
      gameConfig: {
        mode: 'sequence',
        title: 'Order the Prime Number Detector Algorithm (Pages 36–37)',
        instructions: 'Drop the 5 algorithm steps in order from input n to Prime / Not Prime output.',
        sequenceItems: [
          { id: 'pm1', label: 'Initialize flag = 0 and handle n <= 1 edge case', detail: '1 is neither prime nor composite.' },
          { id: 'pm2', label: 'Start for loop from i = 2 up to i <= n / 2', detail: 'Only need divisors up to n/2.' },
          { id: 'pm3', label: 'Inside loop check: if (n % i == 0)', detail: 'Test whether i divides n evenly.' },
          { id: 'pm4', label: 'Set flag = 1 and immediately break;', detail: 'Stop testing more divisors once one factor is found.' },
          { id: 'pm5', label: 'After loop: check flag == 0 -> Prime else Composite', detail: 'Report final verdict.' }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int n = 17, flag = 0;

    if (n <= 1) {
        printf("%d is not prime.\\n", n);
    } else {
        for (int i = 2; i <= n / 2; i++) {
            if (n % i == 0) {
                flag = 1;
                break; // Found factor -> stop early!
            }
        }
        if (flag == 0)
            printf("%d is a Prime number!\\n", n);
        else
            printf("%d is NOT a Prime number.\\n", n);
    }
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'for (int i = 2; i <= n / 2; i++)', explanation: 'Checks candidate divisors starting at 2 up to n/2.' },
        { line: 'if (n % i == 0) { flag = 1; break; }', explanation: 'First factor flips flag and exits loop right away.' }
      ],
      expectedOutput: '17 is a Prime number!',
      codingLab: {
        title: 'Count Primes Between 2 and 15 Using Nested Loop + break;',
        challenge:
          'Complete the inner divisor check for each `n` from `2` to `15` using `flag = 0` and `break;` so it prints `Primes(2..15): 2 3 5 7 11 13 `.',
        starterCode: `#include <stdio.h>

int main() {
    printf("Primes(2..15): ");
    for (int n = 2; n <= 15; n++) {
        int flag = 0;
        // Check divisors i from 2 to n/2 -> if (n % i == 0) { flag = 1; break; }

        if (flag == 0) printf("%d ", n);
    }
    return 0;
}`,
        expectedOutput: 'Primes(2..15): 2 3 5 7 11 13 ',
        validationKeywords: ['for', 'break', 'flag', '% i == 0'],
        hints: [
          'Inner loop: for (int i = 2; i <= n / 2; i++) { if (n % i == 0) { flag = 1; break; } }'
        ]
      },
      practiceQuestions: [
        {
          id: 'u3-t5-s6-q1',
          difficulty: 'Easy',
          question: 'When testing `n = 2` in `for (i = 2; i <= n / 2; i++)`, how many times does the loop run?',
          options: ['0 times (2 <= 1 is false, flag stays 0 -> 2 is Prime!)', '1 time', '2 times', 'Infinite'],
          correctIndex: 0,
          hint: 'What is integer `2 / 2`?',
          explanation: '2 / 2 is 1. Since i = 2 <= 1 is false, the loop runs 0 times, flag stays 0, and 2 is accurately reported as Prime!'
        },
        {
          id: 'u3-t5-s6-q2',
          difficulty: 'Medium',
          question: 'When testing `n = 100`, on which iteration of `i = 2..50` does `break;` stop the loop?',
          options: ['i = 2 (immediately on the very first check!)', 'i = 10', 'i = 50', 'Never'],
          correctIndex: 0,
          hint: 'Does 2 divide 100 evenly right away?',
          explanation: '100 % 2 == 0 is true on the very first pass (i = 2), so break stops after 1 check instead of 49!'
        },
        {
          id: 'u3-t5-s6-q3',
          difficulty: 'Difficult',
          question: 'What bug happens if you test primes 2..15 with `int flag = 0;` declared OUTSIDE the outer loop without resetting it per `n`?',
          options: [
            'All numbers print as Prime',
            'Once the first non-prime (n = 4) sets flag = 1, flag stays 1 forever, so 5, 7, 11, 13 are all falsely rejected!',
            'Compile Error',
            'Infinite loop'
          ],
          correctIndex: 1,
          hint: 'Why MUST `int flag = 0;` reset inside the outer `n` loop?',
          explanation: 'Every candidate number `n` needs a fresh `flag = 0;` reset at the start of its test!'
        }
      ],
      pointsToRemember: [
        'Handle n <= 1 separately in Prime detection.',
        'Always reset `flag = 0;` before testing each new number in nested prime loops.',
        'You now command all Decision, Loop, and Jump constructs in C!'
      ]
    }
  }
];

