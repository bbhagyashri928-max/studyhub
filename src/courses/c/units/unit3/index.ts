import { Unit, Quiz } from '@/types';

export const cUnit3: Unit = {
  id: 'c-unit-3',
  courseId: 'c',
  unitNumber: 3,
  title: 'Control Flow',
  description:
    'Master decision making and branching (Simple if, if-else, nested if-else, else-if ladder, switch-case, goto), entry- and exit-controlled loops (while, do-while, for, nested loops), jump statements (break, continue), pattern printing, and Unit-III capstone programs.',
  estimatedHours: 8.0,
  quizId: 'quiz-c-3',
  published: true,
  topics: [
    {
      id: 'c-u3-t1',
      unitId: 'c-unit-3',
      courseId: 'c',
      order: 1,
      title: 'Decision Making: if, if-else, nested if & else-if ladder',
      summary:
        'Steer program execution away from strict top-to-bottom order using Simple if, two-way if-else, nested if-else decisions, and multi-condition else-if ladders.',
      content: {
        definition:
          'Control flow governs the order in which C statements run. Conditional statements (simple if, if-else, nested if-else, else-if ladder) test a condition (non-zero = true, 0 = false) and execute matching code blocks.',
        syntax:
          'if (condition) {\n    // runs when condition != 0\n} else if (condition2) {\n    // runs when condition is 0 and condition2 != 0\n} else {\n    // runs when all conditions are false (0)\n}',
        codeSnippet: `#include <stdio.h>

int main() {
    int num = -12;
    if (num > 0) {
        printf("Positive\\n");
    } else if (num < 0) {
        printf("Negative\\n");
    } else {
        printf("Zero\\n");
    }
    return 0;
}`,
        keyConcepts: [
          'Three Control Flow groups: Decision/Conditional (if, switch), Branching Jumps (goto, break, continue), and Looping (while, do-while, for).',
          'Simple if runs its block only when true; if-else guarantees exactly one of two mutually exclusive blocks runs.',
          'Nested if-else puts one decision inside another; else-if ladder checks multi-way conditions top-down and stops at the first match.'
        ],
        quickRevision: [
          'Zero (0) = False; ANY non-zero value = True.',
          'Never put a semicolon ; directly after if (cond) — if (x > 5); makes the if body empty!',
          'Dangling else always pairs with the nearest unmatched if unless curly braces { } group otherwise.'
        ]
      }
    },
    {
      id: 'c-u3-t2',
      unitId: 'c-unit-3',
      courseId: 'c',
      order: 2,
      title: 'Multi-Way Branching: switch-case',
      summary:
        'Replace repetitive == equality ladders with switch-case, follow all 10 switch rules, avoid fall-through bugs with break, and build a menu calculator.',
      content: {
        definition:
          'A switch statement tests one integer or character expression for exact equality against constant case labels, jumping straight to the matching case and executing until break; or the end of switch.',
        syntax:
          'switch (integral_expr) {\n    case const1:\n        statements;\n        break;\n    default:\n        fallback_statements;\n}',
        codeSnippet: `#include <stdio.h>

int main() {
    char grade = 'B';
    switch (grade) {
        case 'A': printf("Outstanding!\\n"); break;
        case 'B': printf("Excellent!\\n"); break;
        default:  printf("Invalid grade\\n");
    }
    return 0;
}`,
        keyConcepts: [
          'switch expressions and case labels MUST be integral types (int or char — NEVER float, double, or strings).',
          'Case labels must be unique constants ending with colon (:), never variables or ranges like case x > 5.',
          'Omitting break causes intentional or accidental fall-through into the next case; at most one optional default label can exist.'
        ],
        quickRevision: [
          'switch tests equality (==) only on int / char constants.',
          'Forgetting break causes fall-through into subsequent cases.',
          'Grouping empty cases (case \'a\': case \'e\': ...) shares one block cleanly (vowel checker!).'
        ]
      }
    },
    {
      id: 'c-u3-t3',
      unitId: 'c-unit-3',
      courseId: 'c',
      order: 3,
      title: 'Looping Statements: while & do-while',
      summary:
        'Master the 4 anatomy parts of every loop and contrast entry-controlled (while) vs exit-controlled (do-while) loops across digit reversal, palindrome, and Armstrong problems.',
      content: {
        definition:
          'Looping repeats a code block until a termination condition becomes false. Every loop follows 4 parts: initialize counter, run body, test condition, and update counter.',
        syntax:
          '// Entry-controlled (0+ runs)\nwhile (condition) { body; }\n\n// Exit-controlled (1+ runs, ends with ;)\ndo { body; } while (condition);',
        codeSnippet: `#include <stdio.h>

int main() {
    int n = 12345, rev = 0;
    while (n > 0) {
        rev = rev * 10 + (n % 10);
        n /= 10;
    }
    printf("Reverse = %d\\n", rev);
    return 0;
}`,
        keyConcepts: [
          'while is an entry-controlled (pre-test) loop: if condition starts false, the body runs 0 times.',
          'do-while is an exit-controlled (post-test) loop: tests condition at the bottom, so body ALWAYS executes at least 1 time!',
          'do-while MUST end with a semicolon after while (condition); while does NOT put a semicolon after while (condition).'
        ],
        quickRevision: [
          'while -> pre-test (0 or more times, no trailing ;).',
          'do-while -> post-test (at least 1 time, trailing ; required!).',
          'While loop shines for digit problems (Reverse, Palindrome, Armstrong) where iteration count is unknown.'
        ]
      }
    },
    {
      id: 'c-u3-t4',
      unitId: 'c-unit-3',
      courseId: 'c',
      order: 4,
      title: 'Definite Iteration: for loop & Patterns',
      summary:
        'Put initialization, condition, and update in one compact header, build nested row-column loops up to ANSI C levels, and master factorial, Fibonacci, prime, and pyramid patterns.',
      content: {
        definition:
          'The for statement is a compact entry-controlled loop putting initialization (runs once), condition (checked before each pass), and update (runs after each body pass) inside one header.',
        syntax:
          'for (initialization; test_condition; update) {\n    // loop body\n}',
        codeSnippet: `#include <stdio.h>

int main() {
    for (int i = 1; i <= 5; i++) {
        for (int j = 1; j <= i; j++) {
            printf("%d ", i);
        }
        printf("\\n");
    }
    return 0;
}`,
        keyConcepts: [
          'Execution order: (1) init once -> (2) check condition -> (3) run body -> (4) run update -> repeat from step 2.',
          'Use for when iteration counts are known upfront (1..n, tables, series, ASCII A..Z); ANSI C supports at least 15 nesting levels.',
          'Outer loop controls ROWS; inner loop controls COLUMNS / items per row cleanly for pyramids, triangles, and multiplication grids.'
        ],
        quickRevision: [
          'for uses semicolons ; between its 3 parts (NOT commas!).',
          'Nested loops: 1 outer tick triggers ALL inner ticks before moving to the next outer row.',
          'Classic Unit-III loop programs: factorial, Fibonacci, prime check, factors, half pyramids.'
        ]
      }
    },
    {
      id: 'c-u3-t5',
      unitId: 'c-unit-3',
      courseId: 'c',
      order: 5,
      title: 'Jump Statements: break, continue & goto',
      summary:
        'Control jumps inside or out of loops and functions with break (early exit), continue (skip to next iteration), and labeled forward/backward goto jumps.',
      content: {
        definition:
          'Jump statements alter loop or linear flow immediately: break exits the innermost enclosing loop or switch, continue skips remaining body statements for the current iteration, and goto jumps unconditionally to a named label:',
        syntax:
          'break;          // exits innermost loop or switch\ncontinue;       // skips rest of current loop pass\ngoto myLabel;   // jumps directly to myLabel:',
        codeSnippet: `#include <stdio.h>

int main() {
    for (int i = 1; i <= 6; i++) {
        if (i == 3) continue; // skips 3
        if (i == 5) break;    // stops at 5
        printf("%d ", i);
    }
    return 0;
}`,
        keyConcepts: [
          'break works in both switch and loops (for, while, do-while) and exits ONLY the single innermost enclosing loop.',
          'continue works ONLY in loops (NOT switch!): in for loops it runs the update step before re-testing; in while/do-while it jumps straight to test-condition!',
          'goto uses identifier labels ending with colon (table:): forward jump skips code ahead; backward jump forms a loop (discouraged in clean modern code except deep error exits).'
        ],
        quickRevision: [
          'break = exit loop/switch right now; continue = skip rest of body, stay in loop.',
          'continue cannot be used in switch (unless the switch is inside a loop, where it skips the loop!).',
          'Watch infinite loops with while + continue if the increment sits AFTER continue!'
        ]
      }
    }
  ]
};

export const cUnit3Quiz: Quiz = {
  id: 'quiz-c-3',
  unitId: 'c-unit-3',
  courseId: 'c',
  unitTitle: 'Unit 3: Control Flow',
  title: 'Unit 3 Comprehensive Assessment',
  passingScorePercent: 70,
  questions: [
    {
      id: 'q-c3-1',
      question: 'Which of the following is an EXIT-controlled (post-test) loop in C?',
      options: ['for loop', 'while loop', 'do-while loop', 'else-if ladder'],
      correctIndex: 2,
      explanation: 'do-while checks its condition at the bottom after running the body once, making it exit-controlled.'
    },
    {
      id: 'q-c3-2',
      question: 'What is printed by: int x = 5; if (x > 10); printf("Hello");?',
      options: ['Nothing prints', 'Hello', 'Compile Error', 'x = 5'],
      correctIndex: 1,
      explanation: 'The semicolon directly after if (x > 10); acts as an empty statement! So printf("Hello") runs unconditionally every time!'
    },
    {
      id: 'q-c3-3',
      question: 'Which type of expression is ILLEGAL inside switch(expr) in standard C?',
      options: ['int', 'char', 'float / double', 'enum constant'],
      correctIndex: 2,
      explanation: 'switch expressions and case labels must have integral types (int, char, enum) — never float, double, or strings.'
    },
    {
      id: 'q-c3-4',
      question: 'What happens if you omit the break; statement inside a matching case in switch?',
      options: [
        'Compiler automatically inserts break;',
        'Execution falls through into the next case statements below it until break or }',
        'Program crashes at runtime',
        'switch skips default'
      ],
      correctIndex: 1,
      explanation: 'Without break;, C continues executing statements in subsequent cases regardless of whether their case labels match (fall-through).'
    },
    {
      id: 'q-c3-5',
      question: 'At least how many times does the body of a do-while loop execute if the condition is initially FALSE?',
      options: ['0 times', '1 time', '2 times', 'Infinite times'],
      correctIndex: 1,
      explanation: 'Because the condition is tested at the end (exit-controlled), the body always runs once before failing the check.'
    },
    {
      id: 'q-c3-6',
      question: 'In a for (init; cond; update) loop, when does the update step execute on each normal pass?',
      options: [
        'Before init',
        'Before checking cond the very first time',
        'After the loop body finishes and before re-checking cond',
        'Only when break is called'
      ],
      correctIndex: 2,
      explanation: 'Sequence: init (once) -> test cond -> run body -> run update -> re-test cond.'
    },
    {
      id: 'q-c3-7',
      question: 'If break; runs inside an inner for loop that sits inside an outer for loop, what does break; exit?',
      options: [
        'Both inner and outer loops together',
        'Only the inner loop containing break',
        'The entire main() function',
        'Only the current iteration'
      ],
      correctIndex: 1,
      explanation: 'break exits ONLY the single innermost enclosing loop (or switch) containing it.'
    },
    {
      id: 'q-c3-8',
      question: 'How does continue; differ inside a for loop vs a while loop?',
      options: [
        'continue exits the for loop completely',
        'In for, continue runs the update (increment/decrement) step before re-testing cond; in while, it jumps straight to while(cond)',
        'continue works in switch but not while',
        'There is no difference even when i++ sits at the bottom of while'
      ],
      correctIndex: 1,
      explanation: 'In a for loop, continue runs the 3rd header expression (update) before testing cond again — whereas in while, skipping the bottom i++ can cause an infinite loop!'
    },
    {
      id: 'q-c3-9',
      question: 'In C, what does a backward goto jump (where label: appears above goto label;) create?',
      options: ['Syntax Error', 'A repeated loop', 'Immediate program exit', 'Function return'],
      correctIndex: 1,
      explanation: 'Jumping backward to an earlier label re-executes the statements in between, forming a manual loop (forward jump skips code ahead).'
    },
    {
      id: 'q-c3-10',
      question: 'How many stars print in total from nested loops: for(i=1; i<=4; i++) for(j=1; j<=i; j++) printf("*");?',
      options: ['4', '8', '10', '16'],
      correctIndex: 2,
      explanation: 'Row 1 prints 1, Row 2 prints 2, Row 3 prints 3, Row 4 prints 4 -> 1 + 2 + 3 + 4 = 10 stars.'
    }
  ]
};
