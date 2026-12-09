import { Stage } from '@/types';

const NOW = '2026-12-09T00:00:00Z';

export const topic2Stages: Stage[] = [
  // =========================================================================
  // TOPIC 2 • STAGE 1: switch-case Multi-Way Branching Basics (Pages 9–11)
  // =========================================================================
  {
    id: 'c-u3-t2-s1',
    topicId: 'c-u3-t2',
    unitId: 'c-unit-3',
    courseId: 'c',
    stageNumber: 1,
    title: 'Multi-Way Choice: The switch-case Statement',
    subtitle: 'Jumping Straight to the Matching Option Instead of Checking 10 else-ifs',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Like Pressing Elevator Floor Button 4 Directly!',
        scenario:
          'When checking whether `grade` is `\'A\'`, `\'B\'`, `\'C\'`, `\'D\'`, or `\'F\'`, an `else-if` ladder tests each equality one by one. `switch-case` takes `grade` once and jumps straight to the matching `case` label!',
        hookQuestion: 'What happens if `grade` is `\'Z\'` and matches none of the `case` labels?',
        missionGoal:
          'Read and write basic switch-case statements cleanly (Pages 9–11) with break; and default:.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-III • Section 3.1.5: Switch Statement (Pages 9–11)',
        definition:
          'The switch statement is a multi-way branching construct that tests a single integral expression for exact equality against constant case labels, jumping directly to the first matching case.',
        keyPoints: [
          'switch(expr) evaluates expr once and jumps straight to the matching `case value:`.',
          'Each case block usually ends with `break;` to jump out of the switch block cleanly.',
          '`default:` is optional (like a final else) and runs ONLY when no case value matches.'
        ]
      },
      learningObjectives: [
        'Write switch-case syntax with int and char variables.',
        'Trace grade example from FCP Page 11 accurately.'
      ],
      terminology: [
        { term: 'switch-case', definition: 'Multi-way branch testing one int/char expression against constant case labels.' },
        { term: 'case label', definition: 'Constant value followed by colon (e.g., case \'A\': or case 1:).' },
        { term: 'default:', definition: 'Fallback branch when none of the listed case labels match.' }
      ],
      explanation: `Think of \`switch-case\` like a numbered vending machine: press button \`'B'\` and the arm goes straight to slot \`'B'\`!

### How \`switch(grade)\` Runs Step by Step (Page 11)
\`\`\`c
switch (grade) {
    case 'A': printf("Outstanding!\\n"); break;
    case 'B': printf("Excellent!\\n");   break;
    case 'C': printf("Well Done\\n");    break;
    default:  printf("Invalid grade\\n");
}
\`\`\`
1. Suppose \`grade = 'B'\`.
2. C compares \`grade\` against the case table and jumps straight to \`case 'B':\`.
3. Prints \`"Excellent!"\`.
4. Hits \`break;\` and exits the closing \`}\` cleanly!`,
      realLifeExample:
        'Menu-driven ATMs: Press 1 for Balance, 2 for Withdraw, 3 for PIN Change -> switch(choice) routes each option cleanly!',
      visualDemo: {
        visualType: 'flowchart-svg',
        title: 'Multi-Way Dispatch of switch-case',
        caption: 'Evaluates once, jumps to matching case, exits at break.',
        steps: [
          { label: 'Evaluate switch(expr)', detail: 'e.g., grade evaluates to \'B\'.', symbolShape: 'diamond' },
          { label: 'Match case \'B\':', detail: 'Runs Excellent! and hits break;.' },
          { label: 'Exit switch -> next statement', detail: 'Skips default and other cases.' }
        ]
      },
      gameConfig: {
        mode: 'matching',
        title: 'Match Each switch-case Keyword to Its Job',
        instructions: 'Pair every part of switch syntax with what it does.',
        pairs: [
          { id: 'swp1', left: 'switch(choice)', right: 'Evaluates integer or char expression once', explanation: 'switch tests an int or char value against case constants.' },
          { id: 'swp2', left: 'case 2:', right: 'Target jump label ending with a colon (:)', explanation: 'Notice case labels use colon (:), NOT semicolon (;).' },
          { id: 'swp3', left: 'break;', right: 'Exits the switch block immediately after running the case', explanation: 'Stops execution from falling through into cases below.' },
          { id: 'swp4', left: 'default:', right: 'Runs when none of the case labels match', explanation: 'Optional safety fallback branch.' }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    char grade = 'B';

    switch (grade) {
        case 'A':
            printf("Outstanding!\\n");
            break;
        case 'B':
            printf("Excellent!\\n");
            break;
        case 'C':
            printf("Well Done\\n");
            break;
        case 'D':
            printf("You passed\\n");
            break;
        case 'F':
            printf("Better try again\\n");
            break;
        default:
            printf("Invalid grade\\n");
    }
    printf("Your grade is %c\\n", grade);
    return 0;
}`,
      lineByLineExplanation: [
        { line: "case 'B':", explanation: "Matches grade = 'B' and prints Excellent!." },
        { line: 'break;', explanation: "Exits switch immediately so 'C', 'D', 'F', and default do NOT run." }
      ],
      expectedOutput: 'Excellent!\nYour grade is B',
      codingLab: {
        title: 'Build a Traffic Signal Action Switch',
        challenge:
          'Complete `switch (signal)` for `char signal = \'Y\';`: `\'R\'` prints `"STOP"`, `\'Y\'` prints `"READY"`, `\'G\'` prints `"GO"`, and `default` prints `"ERROR"`.',
        starterCode: `#include <stdio.h>

int main() {
    char signal = 'Y';
    switch (signal) {
        case 'R': printf("STOP\\n"); break;
        // Add case 'Y', case 'G', and default

    }
    return 0;
}`,
        expectedOutput: 'READY',
        validationKeywords: ['case', 'break', 'default'],
        hints: [
          "Add case 'Y': printf(\"READY\\n\"); break; case 'G': printf(\"GO\\n\"); break; default: printf(\"ERROR\\n\");"
        ]
      },
      practiceQuestions: [
        {
          id: 'u3-t2-s1-q1',
          difficulty: 'Easy',
          question: 'Which punctuation symbol MUST follow every case label value in C?',
          options: ['Semicolon (;)', 'Colon (:)', 'Comma (,)', 'Arrow (->)'],
          correctIndex: 1,
          hint: 'Write it carefully: case 1?',
          explanation: 'Case labels end with a colon (:), e.g., case 1: or case \'A\':.'
        },
        {
          id: 'u3-t2-s1-q2',
          difficulty: 'Medium',
          question: 'When does the `default:` block inside a switch statement execute?',
          options: [
            'Always as the last step',
            'Only when the switch expression does not match any case value',
            'Only when case 0 runs',
            'Never if break is used'
          ],
          correctIndex: 1,
          hint: 'Think of default as the final else of a switch.',
          explanation: 'default runs when none of the case constants equal the switch expression.'
        },
        {
          id: 'u3-t2-s1-q3',
          difficulty: 'Difficult',
          question: 'Where can `default:` legally be placed inside a switch block?',
          options: [
            'Strictly only as the very last label',
            'Anywhere inside the switch { } block (though usually placed at the end)',
            'Only at the top above case 1',
            'Outside the switch { }'
          ],
          correctIndex: 1,
          hint: 'Check Rule #9 on FCP Unit-III Page 10!',
          explanation: 'FCP Page 10 explicitly notes: default may be placed anywhere inside switch, though placing it at the end is standard style.'
        }
      ],
      pointsToRemember: [
        'switch-case tests one expression against constant case labels.',
        'Case labels end with colon (:).',
        'At most one optional default: label is allowed.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 2 • STAGE 2: The 10 Golden Rules of switch (Pages 9–10)
  // =========================================================================
  {
    id: 'c-u3-t2-s2',
    topicId: 'c-u3-t2',
    unitId: 'c-unit-3',
    courseId: 'c',
    stageNumber: 2,
    title: 'The Rules of switch (What C Allows vs Forbids)',
    subtitle: 'Why `switch(float)` or `case x:` Fails Compile — Catch Every Switch Rule Trap!',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Why Did `case a + b:` and `switch (price)` Refuse to Compile?!',
        scenario:
          'Students often try `switch (percentage)` with `float`, `case x:`, or `"Red"` strings. C refuses ALL THREE because switch uses fast jump tables built at compile time!',
        hookQuestion: 'Can two `case` labels have the same value, or can a `case` use a variable like `case num:`?',
        missionGoal:
          'Memorize and apply all 10 FCP Unit-III switch rules (Pages 9–10) cleanly.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-III • Rules for Switch Statement (Pages 9–10)',
        definition:
          'C enforces strict compile-time rules on switch expressions and case labels: expressions must be integral, labels must be unique compile-time constants, at most one default is permitted, and switch nesting is allowed.',
        keyPoints: [
          'switch(expr) MUST evaluate to an integral type (int, char, enum) — NEVER float, double, or string.',
          'Case labels must be constant values or constant expressions (e.g., 10, \'A\', 2 + 3) — NEVER runtime variables like case n:!',
          'Case labels MUST be unique (no duplicate case 5:), and there can be at most ONE default:.'
        ]
      },
      learningObjectives: [
        'Spot illegal float/string switch expressions and non-constant/duplicate case labels.',
        'Recognize nested switch statements as valid C.'
      ],
      terminology: [
        { term: 'Integral Type', definition: 'Whole-number types: int, char, short, long, enum — the ONLY types switch allows.' },
        { term: 'Constant Expression', definition: 'Fixed values known at compile time (5, \'+\', 2+3), allowed as case labels.' }
      ],
      explanation: `Check every rule against **FCP Pages 9–10**:

### Allowed vs Forbidden in \`switch-case\`
1. **Expression Type**: \`switch (age)\` or \`switch (grade)\` (**Allowed**). \`switch (cgpa)\` for \`float\` or \`switch ("hi")\` (**Compile Error!**).
2. **Case Label Values**: \`case 5:\`, \`case 'A':\`, \`case 2 + 3:\` (**Allowed** — fixed constants!). \`case x:\` or \`case 1.5:\` or \`case > 10:\` (**Compile Error!**).
3. **Unique Labels**: Two \`case 3:\` labels inside the same \`switch\` → **Compile Error: duplicate case value**.
4. **Default Count**: Zero or One \`default:\` allowed (**Two defaults → Compile Error!**).
5. **Nested Switch**: A \`switch\` inside another \`switch\`'s case is 100% **Allowed**!`,
      realLifeExample:
        'A two-level restaurant kiosk: outer switch picks Menu Category (1=Drinks, 2=Snacks), and inner nested switch picks the item!',
      comparisonTables: [
        {
          title: 'Quick Valid vs Illegal Switch Examples',
          headers: ['Code Snippet', 'Valid?', 'Reason'],
          rows: [
            ['switch(ch) { case \'+\': ... }', 'Valid', 'char is integral; \'+\' is constant'],
            ['switch(marks) { case 10 + 5: ... }', 'Valid', '10 + 5 is a constant expression (15)'],
            ['switch(price) { case 9.5: ... }', 'Illegal', 'float / double forbidden in switch!'],
            ['case limit:', 'Illegal', 'Variable not allowed as case label in C'],
            ['case 5: ... case 5:', 'Illegal', 'Duplicate case labels forbidden']
          ]
        }
      ],
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'Compiler Checklist for Any switch',
        caption: 'Every check GCC performs before generating code.',
        steps: [
          { label: '1. Integral check', detail: 'Is switch(...) an int or char?' },
          { label: '2. Constant check', detail: 'Are all case labels fixed constants ending with :?' },
          { label: '3. Uniqueness check', detail: 'Are all case values unique with at most one default?' }
        ]
      },
      gameConfig: {
        mode: 'mistake-finder',
        title: 'Catch the Illegal Switch Statements!',
        instructions: 'Spot which C rule each broken switch violates.',
        challenges: [
          {
            id: 'swr-1',
            prompt: 'Why does GCC reject this switch?',
            code: 'float cgpa = 8.5f;\nswitch (cgpa) {\n    case 8.5f: printf("Great"); break;\n}',
            options: ['Missing default', 'switch only accepts integer/char expressions, NEVER float/double!', 'case needs quotes', 'Missing else'],
            correctIndex: 1,
            explanation: 'Floating-point values cannot be used in switch() or case labels in C.'
          },
          {
            id: 'swr-2',
            prompt: 'Find the compile error here:',
            code: 'int target = 5, x = 5;\nswitch (x) {\n    case target: printf("Hit"); break;\n}',
            options: ['Missing semicolon', 'case label cannot use variable target — must be a compile-time constant!', 'x cannot equal target', 'break must be before printf'],
            correctIndex: 1,
            explanation: 'C requires constant values (like 5 or #define TARGET 5) after case, never runtime variables!'
          },
          {
            id: 'swr-3',
            prompt: 'Why does this code fail to compile?',
            code: 'switch (day) {\n    case 1: printf("Mon"); break;\n    case 2 - 1: printf("Also 1!"); break;\n}',
            options: ['2 - 1 is invalid', 'Duplicate case value! Both case 1 and case 2 - 1 evaluate to 1!', 'Missing default', 'Colon wrong'],
            correctIndex: 1,
            explanation: 'Even written as 2 - 1, its constant value is 1 — duplicating case 1 causes a compile error!'
          }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int menu = 1, sub = 2;

    switch (menu) {
        case 1:
            printf("Category: Drinks -> ");
            switch (sub) { // Nested switch is allowed!
                case 1: printf("Tea\\n"); break;
                case 2: printf("Coffee\\n"); break;
            }
            break;
        case 2:
            printf("Category: Snacks\\n");
            break;
        default:
            printf("Unknown category\\n");
    }
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'switch (sub) { ... }', explanation: 'Nested switch inside case 1 is valid C (break inside inner switch exits only inner switch!).' }
      ],
      expectedOutput: 'Category: Drinks -> Coffee',
      codingLab: {
        title: 'Fix 3 Broken Switch Rules Into Clean Working C',
        challenge:
          'Fix the code below (`choice` changed from `float` to `int`, replace duplicate/variable case, add `break;`) so `choice = 2` prints ONLY `Two`.',
        starterCode: `#include <stdio.h>

int main() {
    int choice = 2;
    switch (choice) {
        case 1: printf("One\\n"); break;
        case 1: printf("Two\\n"); // Fix duplicate label 1 -> 2 and add break;
        default: printf("Other\\n");
    }
    return 0;
}`,
        expectedOutput: 'Two',
        validationKeywords: ['case 2', 'break'],
        hints: [
          'Change the second case 1: to case 2: and put break; after printf("Two\\n");.'
        ]
      },
      practiceQuestions: [
        {
          id: 'u3-t2-s2-q1',
          difficulty: 'Easy',
          question: 'Which expression type IS allowed inside switch(expr)?',
          options: ['float', 'double', 'char array string "abc"', 'int or char'],
          correctIndex: 3,
          hint: 'Switch requires whole integral types.',
          explanation: 'Only integral types (int, char, short, long, enum) are permitted in switch.'
        },
        {
          id: 'u3-t2-s2-q2',
          difficulty: 'Medium',
          question: 'Which of these case labels is VALID in standard C?',
          options: ['case x:', 'case 4.5:', 'case 2 * 3:', 'case "A":'],
          correctIndex: 2,
          hint: 'Compile-time arithmetic on integer literals gives a constant!',
          explanation: '2 * 3 evaluates at compile time to integer constant 6 — totally valid! Variables, floats, and strings are invalid.'
        },
        {
          id: 'u3-t2-s2-q3',
          difficulty: 'Difficult',
          question: 'Can a switch statement contain another switch statement inside one of its cases?',
          options: [
            'No, C forbids nesting switch statements',
            'Yes! Nested switch statements are permitted, and inner break; exits only the inner switch',
            'Only if outer switch has no break;',
            'Only with goto'
          ],
          correctIndex: 1,
          hint: 'Check Page 10 Rule 10!',
          explanation: 'Nested switch statements are explicitly permitted in C.'
        }
      ],
      pointsToRemember: [
        'switch accepts int/char/enum only — never float, double, or strings.',
        'Case labels must be unique constants (2 + 3 ok, variables forbidden).',
        'Nested switch is allowed; inner break exits only inner switch.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 2 • STAGE 3: Fall-Through Bug vs Intentional Grouped Cases (Page 10)
  // =========================================================================
  {
    id: 'c-u3-t2-s3',
    topicId: 'c-u3-t2',
    unitId: 'c-unit-3',
    courseId: 'c',
    stageNumber: 3,
    title: 'Fall-Through: Missing break; vs Sharing Cases',
    subtitle: 'What Happens When break; Is Omitted — Bug Trap AND Pro Vowel/Calendar Trick!',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Wait — Why Did Case \'B\' Print "Excellent! Well Done You passed"?!',
        scenario:
          'When you forget `break;` after `case \'B\':`, C does **NOT** stop at `case \'C\':`! It slides straight downward through `\'C\'`, `\'D\'`, and `default` until hitting a `break;` or `}`! That behavior is called **Fall-Through**.',
        hookQuestion: 'When is omitting `break;` actually a clever shortcut instead of a bug?',
        missionGoal:
          'Trace accidental fall-through outputs AND use intentional empty case stacking (Page 10) to check vowels or days in a month!'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-III • Optional break & Multi-Case Grouping (Page 10)',
        definition:
          'Because break; is optional in switch, omitting it causes Fall-Through: control falls directly into the next case statements regardless of their labels. Stacking empty case labels intentionally shares one block across multiple inputs.',
        keyPoints: [
          'Accidental Fall-Through: Missing break; after statements prints multiple unintended cases!',
          'Intentional Case Grouping: Stacking `case \'a\': case \'e\': case \'i\': case \'o\': case \'u\':` runs ONE shared block cleanly.',
          'Once ANY case matches, C stops checking remaining `case` labels and runs statements linearly until `break;` or `}`!'
        ]
      },
      learningObjectives: [
        'Trace exact multi-line output when break; is omitted inside a switch.',
        'Use empty case stacking cleanly for Vowel Check and Month-Days (31 vs 30 days).'
      ],
      terminology: [
        { term: 'Fall-Through', definition: 'Continuing execution from one case into the case(s) directly below when break; is omitted.' },
        { term: 'Case Grouping', definition: 'Stacking multiple case labels together without break; so several values share one block.' }
      ],
      explanation: `Once a \`case\` matches, C treats \`case\` labels below it as simple **bookmarks**, NOT locked doors!

### 1. Accidental Fall-Through Bug
If \`x = 2;\` and there are NO \`break;\` statements:
\`\`\`c
switch (x) {
    case 1: printf("1 ");
    case 2: printf("2 "); // Matches here!
    case 3: printf("3 "); // Falls right into 3!
    default: printf("D"); // Falls right into default!
}
\`\`\`
Output is **\`2 3 D\`**!

### 2. Intentional Grouping (Smart Pro Pattern!)
Want to check if month \`m\` has 30 days? Stack empty cases cleanly:
\`\`\`c
case 4:
case 6:
case 9:
case 11:
    days = 30;
    break;
\`\`\``,
      realLifeExample:
        'Days in a month: April(4), June(6), September(9), November(11) all share the exact same 30-day rule via grouped cases!',
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'Tracing Fall-Through Without break;',
        caption: 'Execution starts at matching label and falls downward.',
        steps: [
          { label: 'x = 2 enters case 2:', detail: 'Prints "2 ". No break; present!' },
          { label: 'Slides into case 3:', detail: 'Prints "3 " even though x != 3! Still no break;!' },
          { label: 'Slides into default:', detail: 'Prints "D", then exits at closing }.' }
        ]
      },
      gameConfig: {
        mode: 'predict-output',
        title: 'Trace the Fall-Through!',
        instructions: 'Watch EVERY line for missing vs present break; statements!',
        challenges: [
          {
            id: 'ft-1',
            prompt: 'What prints when x = 2 and break; is missing after case 2?',
            code: 'int x = 2;\nswitch (x) {\n    case 1: printf("One "); break;\n    case 2: printf("Two ");\n    case 3: printf("Three "); break;\n    default: printf("End");\n}',
            options: ['Two', 'Two Three', 'Two Three End', 'One Two'],
            correctIndex: 1,
            explanation: 'case 2 has no break;, so execution falls into case 3 printing "Three ", then stops at case 3’s break;!'
          },
          {
            id: 'ft-2',
            prompt: 'Grouped empty vowel cases:',
            code: 'char c = \'u\';\nswitch (c) {\n    case \'a\': case \'e\': case \'i\': case \'o\': case \'u\':\n        printf("Vowel"); break;\n    default: printf("Consonant");\n}',
            options: ['Consonant', 'Vowel', 'Nothing prints', 'Compile Error'],
            correctIndex: 1,
            explanation: 'case \'u\' falls directly into printf("Vowel"); and exits cleanly on break;!'
          },
          {
            id: 'ft-3',
            prompt: 'What if default appears FIRST with no break;?!',
            code: 'int n = 10;\nswitch (n) {\n    default: printf("Def ");\n    case 1: printf("One "); break;\n}',
            options: ['One', 'Def', 'Def One', 'Nothing'],
            correctIndex: 2,
            explanation: '10 matches neither case, jumps to default (printing "Def "), and falls through into case 1 (printing "One ") before break;!'
          }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int month = 6;
    int days;

    switch (month) {
        case 4:
        case 6:
        case 9:
        case 11:
            days = 30;
            break;
        case 2:
            days = 28;
            break;
        default:
            days = 31;
    }
    printf("Month %d has %d days\\n", month, days);
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'case 4: case 6: case 9: case 11:', explanation: 'Groups all four 30-day months without repeating code.' },
        { line: 'days = 30; break;', explanation: 'Month 6 enters here, sets 30, and exits switch cleanly.' }
      ],
      expectedOutput: 'Month 6 has 30 days',
      codingLab: {
        title: 'Vowel Checker Using Grouped switch Cases',
        challenge:
          'Complete the grouped `switch (ch)` (checking lowercase `a,e,i,o,u` and uppercase `A,E,I,O,U`) so `ch = \'i\'` prints `Vowel` and other letters print `Consonant`.',
        starterCode: `#include <stdio.h>

int main() {
    char ch = 'i';
    switch (ch) {
        case 'a': case 'e': case 'o': case 'u':
        // Add 'i' and uppercase 'A','E','I','O','U'
            printf("Vowel\\n");
            break;
        default:
            printf("Consonant\\n");
    }
    return 0;
}`,
        expectedOutput: 'Vowel',
        validationKeywords: ["case 'i':", 'break', 'default'],
        hints: [
          "Add case 'i': case 'A': case 'E': case 'I': case 'O': case 'U': above printf(\"Vowel\\n\");"
        ]
      },
      practiceQuestions: [
        {
          id: 'u3-t2-s3-q1',
          difficulty: 'Easy',
          question: 'What happens if break; is omitted at the end of a matching case?',
          options: [
            'Nothing, switch exits automatically',
            'Control falls through and executes statements of the following case(s) until a break or }',
            'Compile Error',
            'Loops forever'
          ],
          correctIndex: 1,
          hint: 'Why do we call this behavior "fall-through"?',
          explanation: 'Without break;, C continues straight downward through subsequent case bodies.'
        },
        {
          id: 'u3-t2-s3-q2',
          difficulty: 'Medium',
          question: 'Which code prints "Weekend" cleanly for BOTH day = 6 (Sat) and day = 7 (Sun)?',
          options: [
            'case 6, 7: printf("Weekend");',
            'case 6: case 7: printf("Weekend"); break;',
            'case (6 || 7): printf("Weekend");',
            'case 6..7: printf("Weekend");'
          ],
          correctIndex: 1,
          hint: 'Each label must have its own `case value:` keyword!',
          explanation: 'In C, case 6, 7 evaluates comma to 7 (ignoring 6!) and 6..7 is invalid. Stacking case 6: case 7: shares one block accurately.'
        },
        {
          id: 'u3-t2-s3-q3',
          difficulty: 'Difficult',
          question: 'What prints? int k = 1; switch (k) { case 1: printf("A"); case 2: printf("B"); break; default: printf("C"); }',
          options: ['A', 'AB', 'ABC', 'B'],
          correctIndex: 1,
          hint: 'case 1 has no break, so it runs A then falls into case 2 which has break.',
          explanation: 'Matches case 1 (prints A), falls into case 2 (prints B), then exits on break; skipping default!'
        }
      ],
      pointsToRemember: [
        'Forgetting break; triggers fall-through into the next case.',
        'Stacking empty case labels (case 6: case 7:) is the right way to share logic.',
        'NEVER write case 6, 7: — in C that uses the comma operator and ONLY matches 7!'
      ]
    }
  },

  // =========================================================================
  // TOPIC 2 • STAGE 4: switch vs else-if Ladder (Choosing the Right Tool)
  // =========================================================================
  {
    id: 'c-u3-t2-s4',
    topicId: 'c-u3-t2',
    unitId: 'c-unit-3',
    courseId: 'c',
    stageNumber: 4,
    title: 'switch-case vs else-if Ladder: Which Should You Pick?',
    subtitle: 'Exact Integer Menus vs Inequality Ranges, Floats & Compound Rules',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Why Can’t `switch` Check `marks >= 90` or `temperature > 37.5`?',
        scenario:
          'Beginner programmers often ask: "If `switch` is cleaner than `else-if`, why don\'t we use `switch` for EVERYTHING?" Because `switch` only checks **exact `==` equality** on `int`/`char` — it CANNOT check `<`, `>`, `>=`, floats, or multiple variables!',
        hookQuestion: 'Which one fits checking 1..7 weekday names, and which fits checking BMI >= 25.0?',
        missionGoal:
          'Compare switch-case vs else-if ladder across data types, operators, and readability.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-III • Comparing switch vs else-if (Pages 7–10)',
        definition:
          'Choose switch-case when testing ONE integer or character variable against fixed exact equality constants. Choose else-if ladder when checking inequalities (<, >=), floating-point values, or compound (&&, ||) conditions.',
        keyPoints: [
          'switch handles ONLY == equality on int / char constants.',
          'else-if handles ANY relational/logical condition (<, >, <=, >=, !=, &&, ||), floats, doubles, and strings (strcmp).',
          'Standard C does NOT allow range syntax like case 90..100: — use else-if for ranges!'
        ]
      },
      learningObjectives: [
        'Decide accurately between switch-case and else-if ladder for any problem.',
        'Rewrite an int-equality else-if chain into a clean switch.'
      ],
      terminology: [
        { term: 'Equality Dispatch (switch)', definition: 'Direct jump based on exact == match to an int or char constant.' },
        { term: 'Condition Evaluation (else-if)', definition: 'Sequential true/false checking supporting any range, float, or compound expression.' }
      ],
      explanation: `Think of it like picking the right screwdriver:
- **Use \`switch-case\`** when checking **ONE \`int\` or \`char\`** against a neat list of exact choices:
  - Calculator operator (\`'+'\`, \`'-'\`, \`'*'\`, \`'/'\`)
  - Day number (\`1\`..\`7\`) or Month (\`1\`..\`12\`)
  - Menu choices (\`1\`, \`2\`, \`3\`, \`4\`)
- **Use \`else-if\` ladder** when you need:
  - Ranges (\`marks >= 90\`, \`age >= 18\`)
  - Decimals (\`cgpa >= 8.5\`)
  - Multiple variables together (\`a >= b && a >= c\`)`,
      realLifeExample:
        'A vending machine keypad (Buttons 1, 2, 3, 4) -> switch! A thermometer fever check (temp >= 100.4 -> High Fever; temp >= 99.0 -> Mild) -> else-if ladder!',
      comparisonTables: [
        {
          title: 'switch-case vs else-if Ladder Head-to-Head',
          headers: ['Feature', 'switch-case', 'else-if Ladder'],
          rows: [
            ['Data types allowed', 'int, char, enum ONLY', 'Any (int, float, double, conditions)'],
            ['Comparisons supported', 'Exact == equality only', '<, <=, >, >=, ==, !=, &&, ||'],
            ['Checking ranges (90..100)', 'Not in standard C', 'Easy (x >= 90 && x <= 100)'],
            ['Needs break?', 'Yes (to prevent fall-through)', 'No (only matching block runs)']
          ]
        }
      ],
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'Decision Guide: switch vs else-if',
        caption: 'Ask two fast questions before coding.',
        steps: [
          { label: 'Q1: Is it float / range (>=) / 2+ variables?', detail: 'Yes -> Use else-if ladder!' },
          { label: 'Q2: Is it 1 int/char compared to fixed choices?', detail: 'Yes -> switch-case is super clean!' }
        ]
      },
      gameConfig: {
        mode: 'classify',
        title: 'Pick the Best Tool: switch-case vs else-if Ladder!',
        instructions: 'Sort each real coding scenario into the tool that fits it best (or is required!).',
        buckets: [
          { id: 'sw', label: 'Best as switch-case' },
          { id: 'ei', label: 'Must use else-if Ladder' }
        ],
        classifyItems: [
          { id: 'sv1', prompt: 'Pick operator +, -, *, / in a calculator', correctBucketId: 'sw', explanation: 'Tests single char variable for exact equality.' },
          { id: 'sv2', prompt: 'Assign grade from decimal CGPA >= 8.5', correctBucketId: 'ei', explanation: 'switch forbids floats AND inequality >=!' },
          { id: 'sv3', prompt: 'Print weekday name for day = 1..7', correctBucketId: 'sw', explanation: 'Single int against 7 fixed constants.' },
          { id: 'sv4', prompt: 'Check Positive (>0), Negative (<0), or Zero', correctBucketId: 'ei', explanation: 'Uses > 0 and < 0 inequalities.' },
          { id: 'sv5', prompt: 'Check Leap Year using % 400 / % 100 / % 4', correctBucketId: 'ei', explanation: 'Compound multi-condition logic.' }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int day = 3;
    switch (day) {
        case 1: printf("Monday\\n"); break;
        case 2: printf("Tuesday\\n"); break;
        case 3: printf("Wednesday\\n"); break;
        default: printf("Other day\\n");
    }

    float temp = 38.2f;
    if (temp >= 38.0f) {
        printf("Fever Alert\\n");
    } else {
        printf("Normal Temp\\n");
    }
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'switch (day)', explanation: 'Exact integer choices 1, 2, 3 are ideal for switch.' },
        { line: 'if (temp >= 38.0f)', explanation: 'Float threshold >= requires if / else-if.' }
      ],
      expectedOutput: 'Wednesday\nFever Alert',
      codingLab: {
        title: 'Refactor an Equality else-if Chain Into switch-case',
        challenge:
          'Convert the given menu check for `int opt = 2;` (`1 -> "Save"`, `2 -> "Load"`, `3 -> "Exit"`, else `"Invalid"`) into a clean `switch-case` printing `Load`.',
        starterCode: `#include <stdio.h>

int main() {
    int opt = 2;
    // Rewrite using switch(opt)
    if (opt == 1) printf("Save\\n");
    else if (opt == 2) printf("Load\\n");
    else if (opt == 3) printf("Exit\\n");
    else printf("Invalid\\n");
    return 0;
}`,
        expectedOutput: 'Load',
        validationKeywords: ['switch', 'case 2', 'break'],
        hints: [
          'Use switch (opt) { case 1: printf("Save\\n"); break; case 2: printf("Load\\n"); break; case 3: printf("Exit\\n"); break; default: printf("Invalid\\n"); }'
        ]
      },
      practiceQuestions: [
        {
          id: 'u3-t2-s4-q1',
          difficulty: 'Easy',
          question: 'Which problem MUST use an else-if ladder instead of standard C switch?',
          options: [
            'Printing month name for month 1..12',
            'Handling menu choice \'A\', \'B\', \'C\'',
            'Checking temperature >= 37.5f',
            'Handling arithmetic symbol + - * /'
          ],
          correctIndex: 2,
          hint: 'Remember: float AND >= are both forbidden in C switch!',
          explanation: 'switch cannot test float values or >= inequalities.'
        },
        {
          id: 'u3-t2-s4-q2',
          difficulty: 'Medium',
          question: 'Why does standard C reject `case marks >= 90:` inside a switch?',
          options: [
            'Missing break;',
            'case labels only compare exact equality against compile-time constants, not boolean conditions on variables',
            '90 is too large',
            'switch needs else'
          ],
          correctIndex: 1,
          hint: 'C switch tests exact equality ==, never inequality formulas.',
          explanation: 'Case labels must be constant values (like 90), never relational checks involving a variable.'
        },
        {
          id: 'u3-t2-s4-q3',
          difficulty: 'Difficult',
          question: 'What happens in an else-if ladder that CANNOT happen accidentally in switch without break?',
          options: [
            'Floating-point checks',
            'In else-if, C automatically skips all branches below the matching block without needing break;',
            'Only one variable can be tested',
            'Nothing runs when all fail'
          ],
          correctIndex: 1,
          hint: 'Which construct needs manual break; to stop falling downward?',
          explanation: 'else-if naturally stops after the first matching branch; switch needs break; to avoid fall-through.'
        }
      ],
      pointsToRemember: [
        'Use switch for exact int/char equality menus; use else-if for ranges, floats, and compound conditions.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 2 • STAGE 5: Case Study 1 — Simple Calculator (Page 26)
  // =========================================================================
  {
    id: 'c-u3-t2-s5',
    topicId: 'c-u3-t2',
    unitId: 'c-unit-3',
    courseId: 'c',
    stageNumber: 5,
    title: 'Case Study 1: Menu-Driven Simple Calculator',
    subtitle: 'Building FCP Unit-III Page 26 Calculator Safely With Division-by-Zero Guard',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'From Textbook Case Study #1 (Page 26) to Working Program!',
        scenario:
          'Page 26 of your FCP Unit-III PDF builds a 4-operation Simple Calculator using `switch (op)` for `+`, `-`, `*`, `/` — complete with an inner `if (num2 != 0)` guard so dividing by zero never crashes!',
        hookQuestion: 'What happens inside `case \'/\':` when `num2 == 0`?',
        missionGoal:
          'Implement and test the complete switch-based calculator from Case Study 1 with division-by-zero protection.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-III • Case Study 1: Simple Calculator (Page 26)',
        definition:
          'A switch-based calculator dispatches arithmetic operators (\'+\', \'-\', \'*\', \'/\') as character case labels and places a defensive if (num2 != 0) guard inside case \'/\'.',
        keyPoints: [
          'Use char cases \'+\', \'-\', \'*\', \'/\'.',
          'Nest an if-else inside case \'/\' to reject division by 0 gracefully!',
          'Include default: for unknown operator characters.'
        ],
        accuracyNote:
          'Pro scanf Tip: On Page 26, if any input precedes scanf("%c", &op), leftover Enter newlines get eaten by %c unless you write scanf(" %c", &op) with a leading space!'
      },
      learningObjectives: [
        'Combine switch-case with nested if-else safety checks inside a case.',
        'Trace all 5 paths (+, -, *, /, invalid) cleanly.'
      ],
      terminology: [
        { term: 'Defensive Divide Check', definition: 'Checking if (num2 != 0) before running num1 / num2 to stop divide-by-zero errors.' }
      ],
      explanation: `Notice how Case Study 1 blends two topics cleanly:
1. **Outer \`switch (op)\`** chooses the operation (\`'+'\`, \`'-'\`, \`'*'\`, \`'/'\`, or \`default\`).
2. **Inner \`if (num2 != 0)\`** inside \`case '/':\` blocks unsafe division by zero!
3. Every valid case ends with **\`break;\`** so \`-\` doesn't accidentally overwrite with \`*\`!`,
      realLifeExample:
        'Every pocket calculator dispatches button keys (+, -, *, /) via switch-style lookup and displays "Error" instead of crashing on ÷ 0!',
      visualDemo: {
        visualType: 'flowchart-svg',
        title: 'Calculator Case \'/\' Safety Guard',
        caption: 'Switch jumps to /, then if checks divisor.',
        steps: [
          { label: 'switch(op) -> case \'/\':', detail: 'Operator matched division.' },
          { label: 'if (num2 != 0)', detail: 'True -> result = num1 / num2 | False -> Error message!' }
        ]
      },
      gameConfig: {
        mode: 'predict-output',
        title: 'Trace the Simple Calculator on Edge Inputs!',
        instructions: 'Watch for break; and zero-division checks!',
        challenges: [
          {
            id: 'calc-1',
            prompt: 'What runs when op = \'/\' and num1 = 10, num2 = 0?',
            code: 'case \'/\':\n    if (num2 != 0) printf("%.2f", num1 / num2);\n    else printf("DivZero Error");\n    break;',
            options: ['0.00', 'inf', 'DivZero Error', 'Compile Error'],
            correctIndex: 2,
            explanation: 'num2 != 0 is false, so the else guard safely prints DivZero Error.'
          },
          {
            id: 'calc-2',
            prompt: 'What if op = \'^\' (not in +, -, *, /)?',
            code: 'switch (op) {\n    case \'+\': ... break;\n    case \'-\': ... break;\n    case \'*\': ... break;\n    case \'/\': ... break;\n    default: printf("Invalid Op");\n}',
            options: ['Computes power', 'Invalid Op', 'Nothing prints', 'Crashes'],
            correctIndex: 1,
            explanation: 'Since \'^\' matches none of the cases, default runs and prints Invalid Op.'
          }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    char op = '*';
    double num1 = 12.0, num2 = 4.0, result = 0.0;

    switch (op) {
        case '+': result = num1 + num2; break;
        case '-': result = num1 - num2; break;
        case '*': result = num1 * num2; break;
        case '/':
            if (num2 != 0) {
                result = num1 / num2;
            } else {
                printf("Error! Division by zero.\\n");
                return 0;
            }
            break;
        default:
            printf("Error! Operator is not correct.\\n");
            return 0;
    }
    printf("Result: %.2f\\n", result);
    return 0;
}`,
      lineByLineExplanation: [
        { line: "case '*': result = num1 * num2; break;", explanation: 'Computes 12.0 * 4.0 = 48.0 and exits switch.' },
        { line: 'if (num2 != 0)', explanation: 'Protects against dividing by 0 inside case \'/\'.' }
      ],
      expectedOutput: 'Result: 48.00',
      codingLab: {
        title: 'Add Modulo % Support & Safe Zero Check to Calculator',
        challenge:
          'Complete `switch (op)` for `op = \'/\'`, `a = 15.0`, `b = 3.0` (`+`, `-`, `*`, `/` with zero check) so it prints `Result: 5.00`.',
        starterCode: `#include <stdio.h>

int main() {
    char op = '/';
    double a = 15.0, b = 3.0, res = 0.0;

    switch (op) {
        case '+': res = a + b; break;
        case '-': res = a - b; break;
        case '*': res = a * b; break;
        // Add case '/' with if (b != 0) check and default:
    }
    printf("Result: %.2f\\n", res);
    return 0;
}`,
        expectedOutput: 'Result: 5.00',
        validationKeywords: ["case '/'", 'b != 0', 'break'],
        hints: [
          "Add case '/': if (b != 0) res = a / b; break; default: printf(\"Invalid\\n\");"
        ]
      },
      practiceQuestions: [
        {
          id: 'u3-t2-s5-q1',
          difficulty: 'Easy',
          question: 'Why does Page 26’s calculator check `if (num2 != 0)` inside `case \'/\':`?',
          options: [
            'Division is faster when num2 != 0',
            'To prevent division by zero runtime error / invalid infinity output',
            'C forbids if inside switch otherwise',
            'To convert double to int'
          ],
          correctIndex: 1,
          hint: 'What happens mathematically when dividing by 0?',
          explanation: 'Checking divisor != 0 handles invalid division gracefully with a clear error message.'
        },
        {
          id: 'u3-t2-s5-q2',
          difficulty: 'Medium',
          question: 'In `switch (op)` where `op` is a char, which syntax is CORRECT?',
          options: ['case +:', 'case "+":', "case '+':", 'case op == \'+\':'],
          correctIndex: 2,
          hint: 'Single characters use single quotes!',
          explanation: "Character constants in C use single quotes ('+'), not double quotes (\"+\" is a string!)."
        },
        {
          id: 'u3-t2-s5-q3',
          difficulty: 'Difficult',
          question: 'Why does `scanf(" %c", &op);` (with a leading space) avoid bugs when reading a char after a number?',
          options: [
            'It doubles the memory size',
            'The leading space tells scanf to skip any leftover whitespace/Enter newline characters in the input buffer',
            'It prints a space on screen',
            'It converts lowercase to uppercase'
          ],
          correctIndex: 1,
          hint: '%c reads literally EVERY character including leftover Enter (\\n)!',
          explanation: 'A leading space in " %c" consumes whitespace and newline left over from earlier inputs.'
        }
      ],
      pointsToRemember: [
        'Use single quotes \'+\' for character case labels.',
        'Always guard division with if (divisor != 0).',
        'Include default: to handle unexpected user operators cleanly.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 2 • STAGE 6: Case Study 2 — Month Name & Days Finder (Pages 27–29)
  // =========================================================================
  {
    id: 'c-u3-t2-s6',
    topicId: 'c-u3-t2',
    unitId: 'c-unit-3',
    courseId: 'c',
    stageNumber: 6,
    title: 'Case Study 2: Calendar Month & Days Finder',
    subtitle: 'Combining switch-case + Grouped Month Cases + Leap Year February Check',
    passingScorePercent: 60,
    xpReward: 120,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Behind the Scenes of Case Study 2 (Pages 27–30)!',
        scenario:
          'Case Study #2 displays any year’s 12-month calendar by using `switch (month)` to map `0..11` to `"January".."December"` and combining `switch` + Leap Year `if-else` to compute 31, 30, 29, or 28 days!',
        hookQuestion: 'How do you combine grouped `switch` cases with February’s Leap Year check in ~15 clean lines?',
        missionGoal:
          'Build the Month Name + Number of Days lookup cleanly using switch-case and Leap Year branching.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-III • Case Study 2: Calendar Program Helpers (Pages 27–29)',
        definition:
          'Clean multi-branch helpers pair switch(month) for month names/day counts with an if-else leap year check inside February (case 2).',
        keyPoints: [
          'January..December months split into three day-count groups: 31 days (1,3,5,7,8,10,12), 30 days (4,6,9,11), and Feb (28 or 29).',
          'Note on Page 27 PDF OCR: Each case 0: .. case 11: has its own month = "..."; break; (matching Page 27 screenshot!).'
        ]
      },
      learningObjectives: [
        'Use grouped switch cases cleanly to return days of any month.',
        'Combine nested if-else inside case 2 for Leap February (29 vs 28).'
      ],
      terminology: [
        { term: 'Month Dispatch Table', definition: 'Mapping 1..12 via switch-case to clean month names and day lengths.' }
      ],
      explanation: `Instead of writing 12 repetitive \`if (monthNumber == ...)\` blocks (like Pages 28–29 show), you can look at how **\`switch-case\` grouping** compresses days-per-month into crystal-clear groups:
- **31 days**: \`case 1: case 3: case 5: case 7: case 8: case 10: case 12:\`
- **30 days**: \`case 4: case 6: case 9: case 11:\`
- **February (\`case 2:\`)**: nested \`if ((y % 4 == 0 && y % 100 != 0) || (y % 400 == 0))\` → \`29\` else \`28\`!`,
      realLifeExample:
        'Hotel booking date-pickers and payroll apps calculate exact billing days per month using this exact grouped-switch + leap-February logic!',
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'Tracing month=2, year=2024',
        caption: 'Grouped switch hits Feb, then checks leap rule.',
        steps: [
          { label: 'switch(2) enters case 2:', detail: 'Month is February.' },
          { label: 'Leap Year Check (2024)', detail: '2024 % 4 == 0 && 2024 % 100 != 0 -> TRUE -> returns 29 days!' }
        ]
      },
      gameConfig: {
        mode: 'classify',
        title: 'Sort Every Month Into Its Exact Day-Count Group!',
        instructions: 'Test your calendar accuracy for a Leap Year (2024)!',
        buckets: [
          { id: 'd31', label: '31 Days' },
          { id: 'd30', label: '30 Days' },
          { id: 'd29', label: '29 Days (Feb Leap 2024)' }
        ],
        classifyItems: [
          { id: 'mo1', prompt: 'January (1) & March (3)', correctBucketId: 'd31', explanation: 'Both have 31 days.' },
          { id: 'mo2', prompt: 'April (4) & June (6)', correctBucketId: 'd30', explanation: 'April, June, Sept, Nov have 30 days.' },
          { id: 'mo3', prompt: 'February (2) in 2024', correctBucketId: 'd29', explanation: '2024 is a leap year -> Feb has 29 days!' },
          { id: 'mo4', prompt: 'August (8) & December (12)', correctBucketId: 'd31', explanation: 'Both July and August (plus Oct, Dec) have 31 days!' },
          { id: 'mo5', prompt: 'September (9) & November (11)', correctBucketId: 'd30', explanation: 'Both have 30 days.' }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int month = 2, year = 2024, days = 0;

    switch (month) {
        case 1: case 3: case 5: case 7: case 8: case 10: case 12:
            days = 31; break;
        case 4: case 6: case 9: case 11:
            days = 30; break;
        case 2:
            if ((year % 4 == 0 && year % 100 != 0) || (year % 400 == 0))
                days = 29;
            else
                days = 28;
            break;
        default:
            days = -1;
    }
    printf("Month %d of %d -> %d days\\n", month, year, days);
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'case 2:', explanation: 'Nested leap-year if-else decides between 29 and 28 days cleanly.' }
      ],
      expectedOutput: 'Month 2 of 2024 -> 29 days',
      codingLab: {
        title: 'Build the Month Name & Days Resolver',
        challenge:
          'Complete `switch (m)` for `m = 11, y = 2025` so it prints `November has 30 days` (handle `12` as `31` and `2` with leap check too!).',
        starterCode: `#include <stdio.h>

int main() {
    int m = 11, y = 2025;
    int days = 0;

    // Set days using switch(m)
    printf("November has %d days\\n", days);
    return 0;
}`,
        expectedOutput: 'November has 30 days',
        validationKeywords: ['switch', 'case 11', 'break'],
        hints: [
          'Use grouped cases: case 4: case 6: case 9: case 11: days = 30; break;'
        ]
      },
      practiceQuestions: [
        {
          id: 'u3-t2-s6-q1',
          difficulty: 'Easy',
          question: 'How many days does Month 2 (February) have in the year 2016 (from Case Study 2)?',
          options: ['28', '29', '30', '31'],
          correctIndex: 1,
          hint: 'Is 2016 divisible by 4 (and not 100)?',
          explanation: '2016 % 4 == 0 and 2016 % 100 != 0 -> Leap Year -> 29 days!'
        },
        {
          id: 'u3-t2-s6-q2',
          difficulty: 'Medium',
          question: 'Inside `case 2:`, why is putting an `if-else` leap check valid in C?',
          options: [
            'Only if break; comes before if',
            'Any valid C statement (including if-else or another switch) can execute inside a case block',
            'Only when days is float',
            'Only inside default:'
          ],
          correctIndex: 1,
          hint: 'Statements inside a case are ordinary C statements until break;.',
          explanation: 'Case blocks can hold variables, if-else branches, loops, or nested switches.'
        },
        {
          id: 'u3-t2-s6-q3',
          difficulty: 'Difficult',
          question: 'In Case Study 2 (Page 27), getMonthName switches on monthNumber 0..11. Why does default: help?',
          options: [
            'Catches any invalid month outside 0..11 instead of returning uninitialized garbage pointer!',
            'Makes switch twice as fast',
            'Replaces case 0',
            'Prevents break from running'
          ],
          correctIndex: 0,
          hint: 'What would `char *month;` hold if `monthNumber` were 15 with no `default:`?',
          explanation: 'Without default:, an out-of-range input leaves `month` uninitialized — default guarantees a safe fallback value.'
        }
      ],
      pointsToRemember: [
        'Grouped cases make calendar/category lookups short and readable.',
        'Always check invalid/out-of-range cases via default:.'
      ]
    }
  }
];
