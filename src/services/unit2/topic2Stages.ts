import { Stage } from '@/types';

const NOW = '2026-12-09T00:00:00Z';

export const topic2Stages: Stage[] = [
  // =========================================================================
  // TOPIC 2 • STAGE 1: Relational Operators (<, <=, >, >=, ==, !=)
  // =========================================================================
  {
    id: 'c-u2-t2-s1',
    topicId: 'c-u2-t2',
    unitId: 'c-unit-2',
    courseId: 'c',
    stageNumber: 1,
    title: 'Relational Operators & 1 vs 0 Truth',
    subtitle: 'How C Compares Numbers with <, <=, >, >=, ==, !=',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'How Does C Answer "True" or "False"?',
        scenario:
          'Classic C has no "Yes" or "No" words built into relational expressions. When you ask `10 > 3`, what number does C actually send back to `printf("%d", 10 > 3)`?',
        hookQuestion: 'What integer does C print for any True comparison, and what integer for False?',
        missionGoal:
          'Learn all 6 relational operators in C and see how every comparison turns into 1 (True) or 0 (False).'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-II • Relational Operators (Pages 3–4)',
        definition:
          'Relational operators compare two values or expressions and return an integer result: 1 if the relation is true, or 0 if it is false.',
        keyPoints: [
          'The 6 relational operators are < (less than), <= (less than or equal), > (greater than), >= (greater than or equal), == (equal to), and != (not equal to).',
          'True ALWAYS produces 1; False ALWAYS produces 0.',
          'For two words/symbols like <=, >=, ==, !=, never leave a space between the symbols.'
        ]
      },
      learningObjectives: [
        'Evaluate any relational comparison (<, <=, >, >=, ==, !=) to 1 or 0.',
        'Distinguish < from <= and > from >= on boundary values like 10 <= 10.',
        'Understand why C comparisons produce integer 1 or 0.'
      ],
      terminology: [
        { term: 'Relational Expression', definition: 'A comparison between two operands (like age >= 18) that evaluates to 1 or 0.' },
        { term: '1 (True) / 0 (False)', definition: 'C’s integer truth values returned by every relational comparison.' }
      ],
      explanation: `Computers make smart decisions by comparing numbers. C gives you **6 comparison tools**:

### The 6 Relational Operators (Assuming a = 10, b = 3)
1. \`a > b\` (Greater than): \`10 > 3\` is True → returns **\`1\`**.
2. \`a < b\` (Less than): \`10 < 3\` is False → returns **\`0\`**.
3. \`a >= 10\` (Greater or Equal): \`10 >= 10\` is True → returns **\`1\`**.
4. \`a <= 5\` (Less or Equal): \`10 <= 5\` is False → returns **\`0\`**.
5. \`a == b\` (Equal to): Is \`10\` equal to \`3\`? False → returns **\`0\`**.
6. \`a != b\` (Not equal to): Is \`10\` different from \`3\`? True → returns **\`1\`**.

### Important Symbol Formatting Rules
- Write \`<=\` (not \`=<\`), \`>=\` (not \`=>\`), and **never put a space** between \`=\` and \`=\` in \`==\`.`,
      realLifeExample:
        'A rollercoaster height check (`height >= 120`) prints 1 (Gate Opens!) if you are 120 cm or taller, and 0 (Wait Next Year) if you are 119 cm.',
      comparisonTables: [
        {
          title: 'All 6 Relational Operators (With a = 10, b = 3)',
          headers: ['Operator', 'Meaning', 'Example', 'Output in C'],
          rows: [
            ['>', 'Greater than', '10 > 3', '1 (True)'],
            ['<', 'Less than', '10 < 3', '0 (False)'],
            ['>=', 'Greater than or equal', '10 >= 10', '1 (True)'],
            ['<=', 'Less than or equal', '10 <= 3', '0 (False)'],
            ['==', 'Equal to', '10 == 3', '0 (False)'],
            ['!=', 'Not equal to', '10 != 3', '1 (True)']
          ]
        }
      ],
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'Boundary Check: < vs <=',
        caption: 'Compare 10 < 10 against 10 <= 10.',
        steps: [
          { label: '10 < 10', detail: 'Strictly less? No, they are equal -> 0.' },
          { label: '10 <= 10', detail: 'Less OR equal? Equal matches -> 1.' }
        ]
      },
      gameConfig: {
        mode: 'predict-output',
        title: 'True (1) or False (0) Quick Fire!',
        instructions: 'Predict the exact integer C prints for each comparison.',
        challenges: [
          {
            id: 'rel-p1',
            prompt: 'Check exact equality on same numbers:',
            code: 'int x = 15;\nprintf("%d %d", x > 15, x >= 15);',
            options: ['1 1', '0 1', '1 0', '0 0'],
            correctIndex: 1,
            explanation: '15 is NOT strictly greater than 15 (0), but 15 IS greater than or equal to 15 (1).'
          },
          {
            id: 'rel-p2',
            prompt: 'Check != (not equal):',
            code: 'int a = 8, b = 8;\nprintf("%d", a != b);',
            options: ['1', '0', '8', 'Compile Error'],
            correctIndex: 1,
            explanation: 'Since 8 equals 8, asking "are they NOT equal?" is False (0).'
          },
          {
            id: 'rel-p3',
            prompt: 'Store a comparison inside an int variable!',
            code: 'int pass = (45 >= 35);\nprintf("%d", pass);',
            options: ['45', '35', '1', '0'],
            correctIndex: 2,
            explanation: 'Because 45 >= 35 is True, C computes 1 and saves 1 inside pass.'
          }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int a = 10, b = 3;

    printf("a > b  : %d\\n", a > b);
    printf("a < b  : %d\\n", a < b);
    printf("a >= 10: %d\\n", a >= 10);
    printf("a <= b : %d\\n", a <= b);
    printf("a == b : %d\\n", a == b);
    printf("a != b : %d\\n", a != b);

    return 0;
}`,
      lineByLineExplanation: [
        { line: 'printf("a > b  : %d\\n", a > b);', explanation: '10 > 3 is true -> prints 1.' },
        { line: 'printf("a == b : %d\\n", a == b);', explanation: '10 == 3 is false -> prints 0.' },
        { line: 'printf("a != b : %d\\n", a != b);', explanation: '10 != 3 is true -> prints 1.' }
      ],
      expectedOutput: 'a > b  : 1\na < b  : 0\na >= 10: 1\na <= b : 0\na == b : 0\na != b : 1',
      codingLab: {
        title: 'Print Pass Check (1 or 0) Without Using if',
        challenge:
          'Given `int marks = 72;`, check if `marks >= 40` and if `marks != 100`, printing both `1`/`0` results on one line: `Passed: 1 | NotFull: 1`.',
        starterCode: `#include <stdio.h>

int main() {
    int marks = 72;
    int passed = 0;   // Replace with relational check >= 40
    int notFull = 0;  // Replace with relational check != 100

    printf("Passed: %d | NotFull: %d\\n", passed, notFull);
    return 0;
}`,
        expectedOutput: 'Passed: 1 | NotFull: 1',
        validationKeywords: ['>=', '!='],
        hints: [
          'Set int passed = (marks >= 40);',
          'Set int notFull = (marks != 100);'
        ]
      },
      practiceQuestions: [
        {
          id: 'u2-t2-s1-q1',
          difficulty: 'Easy',
          question: 'What integer value does C return when a relational comparison is FALSE?',
          options: ['-1', '0', '1', 'NULL'],
          correctIndex: 1,
          hint: 'C uses binary 0 and 1 for False and True.',
          explanation: 'Every false relational expression returns integer 0; true returns 1.'
        },
        {
          id: 'u2-t2-s1-q2',
          difficulty: 'Medium',
          question: 'Which operator is written with the RIGHT symbol order in C?',
          options: ['=<', '=>', '>=', '=!'],
          correctIndex: 2,
          hint: 'Think how you say it aloud: "greater than or equal to" (>=).',
          explanation: 'Valid relational operators are <=, >=, ==, !=. Reversed pairs like =< or => cause syntax errors.'
        },
        {
          id: 'u2-t2-s1-q3',
          difficulty: 'Difficult',
          question: 'What does printf("%d", 5 < 10 < 3); evaluate to in C?!',
          options: ['0', '1', 'Compile Error', '3'],
          correctIndex: 1,
          hint: 'Relational operators evaluate Left-to-Right! First compute (5 < 10).',
          explanation: 'Watch out! C does NOT chain math comparisons like algebra. (5 < 10) becomes 1, and then 1 < 3 is TRUE (1)! Always use && for ranges!'
        }
      ],
      pointsToRemember: [
        '6 relational operators: <, <=, >, >=, ==, !=.',
        'True = 1, False = 0.',
        'Never chain like 1 < x < 10 in C — C reads (1 < x) as 0 or 1, then compares that 0/1 with 10!'
      ],
      commonMistakes: [
        'Chaining comparisons like 10 < age < 20 (gives wrong answers — always use age > 10 && age < 20!).',
        'Writing =< instead of <= or putting a space inside ==.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 2 • STAGE 2: The Infamous = vs == Trap & Chained Comparison Bug
  // =========================================================================
  {
    id: 'c-u2-t2-s2',
    topicId: 'c-u2-t2',
    unitId: 'c-unit-2',
    courseId: 'c',
    stageNumber: 2,
    title: 'The Classic = vs == Bug (And Zero vs Non-Zero)',
    subtitle: 'Why One Missing = Sign Silently Breaks `if` Conditions in C',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'The Bug That Fooled Everyone!',
        scenario:
          'A student wrote `int age = 12; if (age = 18) printf("Adult!");`. Even though age was 12, the computer printed `Adult!` AND silently changed `age` to `18`! Why did C allow that?!',
        hookQuestion: 'Why does `if (age = 0)` NEVER run, while `if (age = 18)` ALWAYS runs?',
        missionGoal:
          'Understand C’s "zero = false, non-zero = true" rule and never confuse assignment (=) with comparison (==) again.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-II • Equality == vs Assignment = (Pages 3–6)',
        definition:
          'In C, == checks equality and returns 1 or 0 without modifying variables. Single = assigns the right value into the variable AND evaluates to that assigned value; in conditions, 0 is false and ANY non-zero value is true.',
        keyPoints: [
          '== asks a question ("Are these two equal?").',
          '= gives an order ("Overwrite left variable with right value!").',
          'Inside if(...), ANY non-zero value (like 1, 18, or -5) counts as TRUE, and only 0 counts as FALSE.'
        ]
      },
      learningObjectives: [
        'Spot accidental single = inside if(...) and condition expressions.',
        'Predict exact side effects when = is mistakenly written instead of ==.',
        'Explain C’s rule: zero is false, any non-zero number is true.'
      ],
      terminology: [
        { term: '= (Single Equals)', definition: 'Assignment: changes the left variable and evaluates to that new value.' },
        { term: '== (Double Equals)', definition: 'Equality test: compares both sides without changing either variable.' },
        { term: 'Truthy / Falsy in C', definition: '0 is false; EVERY other number (positive or negative) is treated as true!' }
      ],
      explanation: `Missing one \`=\` sign is the **#1 silent bug** in C programming because the compiler often won't stop you!

### 1. Ask (= vs ==) in Plain English
- \`x == 5\` → Question: *"Does \`x\` equal \`5\`?"* (\`x\` stays unchanged; answer is \`1\` or \`0\`).
- \`x = 5\` → Order: *"Throw away \`x\`'s old value and store \`5\` inside \`x\`!"* And then the whole \`(x = 5)\` evaluates to \`5\` (non-zero = True!).

### 2. Why \`if (score = 0)\` Behaves Opposite to \`if (score = 5)\`
- In \`if (score = 5)\`: \`score\` gets \`5\`, which is **non-zero** → C treats \`5\` as **TRUE**!
- In \`if (score = 0)\`: \`score\` gets \`0\`, which is **zero** → C treats \`0\` as **FALSE**!

### 3. Pro Tip to Catch This Bug Forever
Whenever comparing a variable to a constant, double-check the double equals: \`if (pin == 1234)\` (or write constant first: \`if (1234 == pin)\`, because \`1234 = pin\` immediately throws a compile error if you forget an \`=\`!).`,
      realLifeExample:
        'Writing if (pin = 1234) is like a bank guard overwriting your typed PIN with the real password 1234 and then letting anyone into the vault!',
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'What Happens Inside if (age = 18)',
        caption: 'See the hidden overwrite step.',
        steps: [
          { label: 'Before', detail: 'age = 12' },
          { label: 'age = 18 executes', detail: 'Overwrites age from 12 to 18 and returns 18.' },
          { label: 'Condition check', detail: '18 != 0 -> treated as TRUE -> prints "Adult!"' }
        ]
      },
      gameConfig: {
        mode: 'mistake-finder',
        title: 'Catch the Hidden = vs == & Range Bugs',
        instructions: 'Click every broken C line that silently assigns instead of comparing or chains wrongly.',
        challenges: [
          {
            id: 'eq1',
            prompt: 'Spot the infamous silent bug inside if(...):',
            code: 'if (password = 9999) printf("Unlocked!");',
            options: ['Safe equality check', 'Bug! Uses = instead of == (overwrites password to 9999 = TRUE)', 'Compile Error on printf', 'Prints nothing'],
            correctIndex: 1,
            explanation: 'Bug! Single = stores 9999 into password (non-zero = TRUE) so ANY user unlocks it! Should be ==.'
          },
          {
            id: 'eq2',
            prompt: 'Spot the range-chaining mistake in C:',
            code: 'int score = 500;\nint valid = (0 <= score <= 100);',
            options: ['Returns 0 (False)', 'Bug! Returns 1 (TRUE) because (0 <= 500) is 1, and 1 <= 100 is 1!', 'Syntax Error', 'Returns 500'],
            correctIndex: 1,
            explanation: 'Bug! Even if score is 500, (0 <= 500) becomes 1, and (1 <= 100) becomes 1! Always use score >= 0 && score <= 100.'
          }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int pin = 0;

    // Correct comparison with ==
    if (pin == 1234) {
        printf("Correct PIN\\n");
    } else {
        printf("Wrong PIN (pin is still %d)\\n", pin);
    }

    // Check truthiness of 0 vs -7
    printf("Is -7 true in C? %d\\n", (-7 != 0));
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'if (pin == 1234)', explanation: 'Tests equality without changing pin.' },
        { line: 'printf("Wrong PIN (pin is still %d)\\n", pin);', explanation: 'Confirms pin stayed 0 and did not get overwritten.' }
      ],
      expectedOutput: 'Wrong PIN (pin is still 0)\nIs -7 true in C? 1',
      codingLab: {
        title: 'Fix the Broken Login & Range Check',
        challenge:
          'Fix the two bugs below: `pin` is `1111`, so checking `pin == 9999` must return `0` (not overwrite `pin`!), and checking if `score = 150` is inside `0..100` must return `0`. Print `Login: 0 | InRange: 0`.',
        starterCode: `#include <stdio.h>

int main() {
    int pin = 1111;
    int score = 150;

    int login = (pin = 9999);              // Fix Bug 1!
    int inRange = (0 <= score <= 100);     // Fix Bug 2!

    printf("Login: %d | InRange: %d\\n", login, inRange);
    return 0;
}`,
        expectedOutput: 'Login: 0 | InRange: 0',
        validationKeywords: ['==', '&&'],
        hints: [
          'Change pin = 9999 to pin == 9999.',
          'Replace (0 <= score <= 100) with (score >= 0 && score <= 100).'
        ]
      },
      practiceQuestions: [
        {
          id: 'u2-t2-s2-q1',
          difficulty: 'Easy',
          question: 'Which operator asks "is a equal to 10?" without changing a?',
          options: ['a = 10', 'a == 10', 'a := 10', 'a != 10'],
          correctIndex: 1,
          hint: 'Double equals asks; single equals assigns.',
          explanation: '== tests equality and leaves both operands unchanged.'
        },
        {
          id: 'u2-t2-s2-q2',
          difficulty: 'Medium',
          question: 'What does this code print? int x = 5; if (x = 0) printf("Yes"); else printf("No %d", x);',
          options: ['Yes', 'No 5', 'No 0', 'Compile Error'],
          correctIndex: 2,
          hint: 'x = 0 overwrites x to 0, and 0 counts as FALSE.',
          explanation: 'x = 0 sets x to 0 and returns 0 (false), jumping to else and printing No 0.'
        },
        {
          id: 'u2-t2-s2-q3',
          difficulty: 'Difficult',
          question: 'Which values are treated as TRUE in a C condition?',
          options: ['Only 1', 'Only positive integers', 'Any non-zero value (positive or negative)', 'Only 1 and -1'],
          correctIndex: 2,
          hint: 'Only ONE number in C means false.',
          explanation: 'In C, 0 is false and ANY non-zero value (including -5, 1, or 99) is treated as true!'
        }
      ],
      pointsToRemember: [
        '= stores a value; == compares two values.',
        'In C conditions, 0 is false and ANY non-zero number is true.',
        'Write ranges using && (score >= 0 && score <= 100), never 0 <= score <= 100.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 2 • STAGE 3: Logical Operators (&&, ||, !)
  // =========================================================================
  {
    id: 'c-u2-t2-s3',
    topicId: 'c-u2-t2',
    unitId: 'c-unit-2',
    courseId: 'c',
    stageNumber: 3,
    title: 'Logical Operators: AND (&&), OR (||), NOT (!)',
    subtitle: 'Combining Multiple Conditions to Build Smart Real-World Rules',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Two Keys to Open the Exam Hall',
        scenario:
          'To enter the exam hall, you need BOTH an Admit Card AND a School ID. For a library discount, having EITHER a Student Card OR a Senior Pass is enough. How do we write "BOTH", "EITHER", and "NOT" in C?',
        hookQuestion: 'When does A && B give 1, and when does A || B give 1?',
        missionGoal:
          'Master all 3 logical operators (&&, ||, !), read truth tables cleanly, and spot short-circuit evaluation.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-II • Logical Operators (Pages 4–5)',
        definition:
          'Logical operators combine or negate relational conditions and always produce 1 (true) or 0 (false). They are && (Logical AND), || (Logical OR), and ! (Logical NOT).',
        keyPoints: [
          'Logical AND (&&): Returns 1 ONLY when BOTH left and right conditions are true.',
          'Logical OR (||): Returns 1 if AT LEAST ONE condition is true (only 0 when both are false).',
          'Logical NOT (!): Flips truth value — !(true) becomes 0, !(false) becomes 1.',
          'Short-Circuit Rule: In (A && B), if A is false, C skips checking B; in (A || B), if A is true, C skips checking B.'
        ]
      },
      learningObjectives: [
        'Compute exact outputs of &&, ||, and ! using truth tables.',
        'Note the double symbol difference: && vs & and || vs |.',
        'Predict when C skips the right side (short-circuit evaluation).'
      ],
      terminology: [
        { term: '&& (Logical AND)', definition: 'True (1) only if BOTH sides are true (non-zero).' },
        { term: '|| (Logical OR)', definition: 'True (1) if EITHER side (or both) is true.' },
        { term: '! (Logical NOT)', definition: 'Unary flipper: !0 is 1, and !(non-zero) is 0.' },
        { term: 'Short-Circuiting', definition: 'C stops early when the first half already decides the final answer (0 && anything = 0; 1 || anything = 1).' }
      ],
      explanation: `Relational operators compare **one pair** of numbers. **Logical operators** glue multiple checks together!

### 1. Logical AND (\`&&\`) — The Strict Boss
- Both conditions MUST be true to get \`1\`:
  - \`(age >= 18 && hasID == 1)\` → \`1\` only if BOTH \`age >= 18\` AND \`hasID == 1\` are true.

### 2. Logical OR (\`||\`) — The Flexible Friend
- At least one condition being true gives \`1\`:
  - \`(isWeekend || isHoliday)\` → \`1\` if it is a weekend OR a holiday (or both!).
  - Only \`0 || 0\` gives \`0\`.

### 3. Logical NOT (\`!\`) — The Flipper
- Reverses true ↔ false:
  - \`!(10 > 5)\` → \`!(1)\` → **\`0\`**
  - \`!(0)\` → **\`1\`**

### 4. Bonus Speed Trick: Short-Circuiting!
- In \`0 && (++x)\`: Because the left side is ALREADY \`0\`, \`&&\` knows the answer MUST be \`0\` — so C **never even runs** \`++x\`!
- In \`1 || (++x)\`: Because the left side is ALREADY \`1\`, \`||\` knows the answer MUST be \`1\` — so \`++x\` is skipped! (Super useful to avoid divide-by-zero: \`(d != 0 && 100 / d > 2)\`!)`,
      realLifeExample:
        'Using (divisor != 0 && total / divisor > 5) safely prevents division by zero because when divisor is 0, && short-circuits and never runs total / divisor!',
      comparisonTables: [
        {
          title: 'Complete Truth Table for Logical Operators',
          headers: ['Cond A', 'Cond B', 'A && B (AND)', 'A || B (OR)', '!A (NOT)'],
          rows: [
            ['1 (True)', '1 (True)', '1', '1', '0'],
            ['1 (True)', '0 (False)', '0', '1', '0'],
            ['0 (False)', '1 (True)', '0', '1', '1'],
            ['0 (False)', '0 (False)', '0', '0', '1']
          ]
        }
      ],
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'Short-Circuit Shield Against Divide-by-Zero',
        caption: 'Why (d != 0 && 100 / d > 2) does not crash when d = 0.',
        steps: [
          { label: 'Step 1: Check d != 0', detail: 'When d = 0, (0 != 0) evaluates to 0 (False).' },
          { label: 'Step 2: Short-circuit kicks in', detail: 'Because left side of && is 0, C stops immediately.' },
          { label: 'Step 3: Safe result', detail: '100 / d never runs -> no crash -> whole expression returns 0.' }
        ]
      },
      gameConfig: {
        mode: 'classify',
        title: 'Classify Which Expressions Give 1 (True) vs 0 (False)',
        instructions: 'Suppose a = 10, b = 3, x = 5. Sort each logical expression into TRUE (1) or FALSE (0).',
        buckets: [
          { id: 'true', label: 'Returns 1 (True)' },
          { id: 'false', label: 'Returns 0 (False)' }
        ],
        classifyItems: [
          { id: 'log1', prompt: 'a > b && x == 5', correctBucketId: 'true', explanation: '10 > 3 (1) && 5 == 5 (1) -> 1.' },
          { id: 'log2', prompt: 'a < b || x == 5', correctBucketId: 'true', explanation: '0 || 1 -> 1 because x == 5 is true.' },
          { id: 'log3', prompt: '!(a > b)', correctBucketId: 'false', explanation: '10 > 3 is 1, flipped by ! to 0.' },
          { id: 'log4', prompt: 'a > 20 && x == 5', correctBucketId: 'false', explanation: '10 > 20 is 0, so && gives 0.' },
          { id: 'log5', prompt: 'a < b || x > 10', correctBucketId: 'false', explanation: 'Both 10 < 3 and 5 > 10 are 0 -> 0.' },
          { id: 'log6', prompt: '!0', correctBucketId: 'true', explanation: '! flips false (0) into true (1).' }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int a = 10, b = 3, x = 5;

    printf("a > b && x == 5 : %d\\n", (a > b && x == 5));
    printf("a < b || x == 5 : %d\\n", (a < b || x == 5));
    printf("!(a > b)        : %d\\n", !(a > b));

    return 0;
}`,
      lineByLineExplanation: [
        { line: '(a > b && x == 5)', explanation: 'Both 10 > 3 (1) and 5 == 5 (1) are true -> prints 1.' },
        { line: '(a < b || x == 5)', explanation: '10 < 3 is 0, but x == 5 is 1 -> OR returns 1.' },
        { line: '!(a > b)', explanation: 'a > b is 1, and ! flips 1 into 0.' }
      ],
      expectedOutput: 'a > b && x == 5 : 1\na < b || x == 5 : 1\n!(a > b)        : 0',
      codingLab: {
        title: 'Scholarship Checker with &&, ||, and !',
        challenge:
          'Given `int marks = 85, attendance = 90, feeDue = 0;`, check: `eligible = (marks >= 80 && attendance >= 75 && !feeDue);`. Print `Eligible: 1`.',
        starterCode: `#include <stdio.h>

int main() {
    int marks = 85, attendance = 90, feeDue = 0;
    int eligible = 0; // Write condition using && and !

    printf("Eligible: %d\\n", eligible);
    return 0;
}`,
        expectedOutput: 'Eligible: 1',
        validationKeywords: ['&&', '!'],
        hints: [
          '!feeDue flips 0 (no fee due) into 1 (true).',
          'Write: int eligible = (marks >= 80 && attendance >= 75 && !feeDue);'
        ]
      },
      practiceQuestions: [
        {
          id: 'u2-t2-s3-q1',
          difficulty: 'Easy',
          question: 'Which operator returns 1 if AT LEAST ONE of two conditions is true?',
          options: ['&&', '||', '!', '=='],
          correctIndex: 1,
          hint: 'Think of OR ("this OR that").',
          explanation: 'Logical OR (||) returns 1 whenever left, right, or both operands are non-zero.'
        },
        {
          id: 'u2-t2-s3-q2',
          difficulty: 'Medium',
          question: 'What is the output of !(5 > 2 && 3 == 4)?',
          options: ['0', '1', '2', 'Compile Error'],
          correctIndex: 1,
          hint: 'Solve inside the parentheses first, then apply !.',
          explanation: '5 > 2 is 1, 3 == 4 is 0 -> (1 && 0) is 0 -> !(0) flips to 1.'
        },
        {
          id: 'u2-t2-s3-q3',
          difficulty: 'Difficult',
          question: 'What does this print? int x = 1, y = 5; if (x == 1 || ++y > 5) printf("%d", y);',
          options: ['6', '5', '1', '0'],
          correctIndex: 1,
          hint: 'Remember short-circuiting with ||!',
          explanation: 'Because x == 1 is already TRUE, || short-circuits and NEVER executes ++y! So y stays 5.'
        }
      ],
      pointsToRemember: [
        '&& (AND) is true only when BOTH sides are true.',
        '|| (OR) is true when EITHER side is true.',
        '! (NOT) reverses 1 to 0 and 0 to 1.',
        'Both && and || short-circuit (skip the right side if left side already determines the answer).'
      ]
    }
  },

  // =========================================================================
  // TOPIC 2 • STAGE 4: Combining Expressions & Truth Values (1 / 0)
  // =========================================================================
  {
    id: 'c-u2-t2-s4',
    topicId: 'c-u2-t2',
    unitId: 'c-unit-2',
    courseId: 'c',
    stageNumber: 4,
    title: 'Compound Conditions & Arithmetic + Logic Order',
    subtitle: 'Combining Math, Comparisons & Logical Operators Safely in One Line',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Do I Need Parentheses Around Everything?',
        scenario:
          'Look at `a + b > 10 && a % 2 == 0`. Does C add `a + b` first, check `>` first, or run `&&` first? Knowing the natural pecking order saves you from baffling bugs!',
        hookQuestion: 'Which runs first without parentheses: `+`, `>`, or `&&`?',
        missionGoal:
          'Evaluate mixed arithmetic + relational + logical expressions reliably and build clean multi-part C conditions.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-II • Logical & Relational Expressions (Pages 3–5, 16)',
        definition:
          'When mixing arithmetic, relational, and logical operators without parentheses, C runs Arithmetic first, then Relational, then Logical (NOT > AND > OR).',
        keyPoints: [
          'Natural order: Arithmetic (* / % + -) -> Relational (< <= > >= == !=) -> Logical (!, then &&, then ||).',
          'Because && beats ||, (A || B && C) reads as (A || (B && C)). Always use () when mixing || and && so humans stay clear!',
          '!(x == 5) flips equality, whereas (!x == 5) checks (!x) == 5 — parentheses after ! are critical!'
        ]
      },
      learningObjectives: [
        'Trace mixed expressions containing +, %, >, ==, &&, ||, and ! step by step.',
        'Avoid missing parentheses around || and ! expressions.',
        'Translate English rules (leap year, triangle check, vowel check) into C expressions.'
      ],
      terminology: [
        { term: 'Compound Condition', definition: 'Two or more comparisons joined by && or || (e.g., (y % 4 == 0 && y % 100 != 0) || (y % 400 == 0)).' },
        { term: 'Precedence Hierarchy', definition: 'Arithmetic beats Relational, which beats Logical (and ! beats && beats ||).' }
      ],
      explanation: `Think of an expression like a 3-floor building. C always calculates from the top floor down:

### The 3-Step Order of Power
1. **Top Floor — Math (\`*\`, \`/\`, \`%\`, \`+\`, \`-\`)**: Compute numbers first.
2. **Middle Floor — Comparisons (\`<\`, \`<=\`, \`>\`, \`>=\`, then \`==\`, \`!=\`)**: Turn numbers into \`1\` or \`0\`.
3. **Ground Floor — Logic (\`!\` first, then \`&&\`, then \`||\`)**: Combine the \`1\`s and \`0\`s!

### Example Trace: \`4 + 3 > 5 && 10 % 2 == 0\`
- Step 1 (Math): \`4 + 3\` → \`7\`, and \`10 % 2\` → \`0\`.
  Now we have: \`7 > 5 && 0 == 0\`
- Step 2 (Comparisons): \`7 > 5\` → \`1\`, and \`0 == 0\` → \`1\`.
  Now we have: \`1 && 1\`
- Step 3 (Logic): \`1 && 1\` → **\`1\`**!

### Warning: \`&&\` Beats \`||\`!
\`1 || 0 && 0\` becomes \`1 || (0 && 0)\` = \`1 || 0\` = **\`1\`**, NOT \`(1 || 0) && 0\`! Whenever you mix \`&&\` and \`||\`, **add parentheses** so nobody has to guess.`,
      realLifeExample:
        'A Leap Year rule in C combines all three floors in one formula: (year % 4 == 0 && year % 100 != 0) || (year % 400 == 0).',
      visualDemo: {
        visualType: 'algorithm-trace',
        title: '3-Floor Evaluation of 4 + 3 > 5 && 10 % 2 == 0',
        caption: 'Math first -> Comparisons second -> Logic last.',
        steps: [
          { label: 'Floor 1 (Math)', detail: '4 + 3 -> 7 and 10 % 2 -> 0' },
          { label: 'Floor 2 (Compare)', detail: '7 > 5 -> 1 and 0 == 0 -> 1' },
          { label: 'Floor 3 (Logic)', detail: '1 && 1 -> 1' }
        ]
      },
      gameConfig: {
        mode: 'matching',
        title: 'Translate Plain English Rules into C Conditions',
        instructions: 'Match each everyday rule on the left with the exact C logical expression on the right.',
        pairs: [
          { id: 'cc1', left: 'Number n is even AND positive', right: 'n > 0 && n % 2 == 0', explanation: 'Checks both > 0 and divisible by 2.' },
          { id: 'cc2', left: 'Score is NOT between 0 and 100', right: 'score < 0 || score > 100', explanation: 'Outside range uses OR (||).' },
          { id: 'cc3', left: 'Year y is divisible by 400', right: 'y % 400 == 0', explanation: 'Exact divisibility means remainder == 0.' },
          { id: 'cc4', left: 'Number x is a single positive digit (1–9)', right: 'x >= 1 && x <= 9', explanation: 'Valid range uses AND (&&).' }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int year = 2024;
    int isLeap = (year % 4 == 0 && year % 100 != 0) || (year % 400 == 0);

    printf("Year %d leap check (1=Yes, 0=No): %d\\n", year, isLeap);
    printf("Math+Logic test: %d\\n", 4 + 3 > 5 && 10 % 2 == 0);
    return 0;
}`,
      lineByLineExplanation: [
        { line: '(year % 4 == 0 && year % 100 != 0) || (year % 400 == 0)', explanation: 'Checks standard leap year rules: divisible by 4 and not 100, OR divisible by 400.' },
        { line: '4 + 3 > 5 && 10 % 2 == 0', explanation: 'Math runs first (7 > 5 && 0 == 0), comparisons next (1 && 1), logic last (1).' }
      ],
      expectedOutput: 'Year 2024 leap check (1=Yes, 0=No): 1\nMath+Logic test: 1',
      codingLab: {
        title: 'Check Valid Triangle Rule with Compound Logic',
        challenge:
          'Three sides `a=3, b=4, c=5` form a valid triangle if ALL three hold: `a + b > c`, `b + c > a`, and `a + c > b`. Combine them with `&&` into `valid` and print `Valid Triangle: 1`.',
        starterCode: `#include <stdio.h>

int main() {
    int a = 3, b = 4, c = 5;
    int valid = 0; // Write compound condition using + , > , &&

    printf("Valid Triangle: %d\\n", valid);
    return 0;
}`,
        expectedOutput: 'Valid Triangle: 1',
        validationKeywords: ['+', '>', '&&'],
        hints: [
          'Combine the three sums: (a + b > c) && (b + c > a) && (a + c > b).'
        ]
      },
      practiceQuestions: [
        {
          id: 'u2-t2-s4-q1',
          difficulty: 'Easy',
          question: 'When evaluating a + b > c && c != 0, which operator runs FIRST?',
          options: ['&&', '>', '+', '!='],
          correctIndex: 2,
          hint: 'Math operators beat relational and logical operators.',
          explanation: '+ (arithmetic) has highest precedence here, followed by > and != (relational), and finally && (logical).'
        },
        {
          id: 'u2-t2-s4-q2',
          difficulty: 'Medium',
          question: 'What is the value of 1 || 0 && 0?',
          options: ['0', '1', 'Compile Error', '-1'],
          correctIndex: 1,
          hint: '&& binds tighter than || (just like * binds tighter than +).',
          explanation: 'C groups 1 || (0 && 0) = 1 || 0 = 1.'
        },
        {
          id: 'u2-t2-s4-q3',
          difficulty: 'Difficult',
          question: 'Why can !x == 0 behave differently from !(x == 0) when x = 5?',
          options: [
            'They always match',
            '! binds tighter than ==, so !x turns 5 into 0, then 0 == 0 is 1',
            '== binds tighter than !',
            'C rejects !x == 0'
          ],
          correctIndex: 1,
          hint: 'Unary ! runs BEFORE relational ==.',
          explanation: 'Wait: both give 1 here when x = 5 (!5 is 0 -> 0 == 0 is 1; !(5 == 0) is !0 = 1), whereas for !x == 5: (!5) == 5 -> 0 == 5 -> 0 while !(5 == 5) is 0! Always group with !() for clarity!'
        }
      ],
      pointsToRemember: [
        'Evaluation order: Math (+, -, *, /, %) -> Comparisons (<, >, ==, !=) -> Logic (!, then &&, then ||).',
        '&& has higher precedence than || — add () whenever you mix them.',
        'Put () after ! whenever negating a comparison, e.g., !(a == b).'
      ]
    }
  },

  // =========================================================================
  // TOPIC 2 • STAGE 5: Decision Helper — Positive, Even & Range Checker
  // =========================================================================
  {
    id: 'c-u2-t2-s5',
    topicId: 'c-u2-t2',
    unitId: 'c-unit-2',
    courseId: 'c',
    stageNumber: 5,
    title: 'Practice Program: Positive, Even & >100 Checker',
    subtitle: 'Solve FCP Unit-II Practice Program Using Relational & Logical Operators',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'From Textbook Practice Page 19 Straight to Live C!',
        scenario:
          'Your FCP Unit-II question bank (Page 19) asks you to test whether a number is **positive, even, AND greater than 100** using relational and logical operators.',
        hookQuestion: 'Which 3 operators together test "positive, even, AND > 100" in one line?',
        missionGoal:
          'Write and test a complete C program checking positive, even/odd, and multi-condition thresholds cleanly.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-II • Practice Problem #4 (Page 19)',
        definition:
          'Multiple numeric properties can be checked simultaneously by combining modulo (%), relational checks (>, ==), and logical AND (&&).',
        keyPoints: [
          'Positive check: n > 0.',
          'Even check: n % 2 == 0 (Odd check: n % 2 != 0).',
          'Combined check: (n > 0 && n % 2 == 0 && n > 100).'
        ]
      },
      learningObjectives: [
        'Use % 2 == 0 cleanly to classify even vs odd numbers.',
        'Combine 3 conditions with && cleanly.',
        'Test boundary inputs like 100, 102, 101, and -120.'
      ],
      terminology: [
        { term: 'Divisibility Check (n % k == 0)', definition: 'Returns 1 if n divides evenly by k with zero remainder.' }
      ],
      explanation: `Let's break the textbook challenge into 3 simple checks:
1. **Is it positive?** → \`num > 0\`
2. **Is it even?** → \`num % 2 == 0\` (Wait: notice \`num > 100\` already implies \`num > 0\`, but checking \`num > 0\` explicitly shows all 3 checks clearly!)
3. **Is it greater than 100?** → \`num > 100\`

Put them together:
\`\`\`c
if (num > 0 && num % 2 == 0 && num > 100)
\`\`\`
Notice \`100\` fails \`num > 100\` (strictly greater!), \`101\` fails \`num % 2 == 0\` (odd!), and \`-120\` fails \`num > 0\`. Only \`102, 104, ...\` pass all three!`,
      realLifeExample:
        'Online shipping filters check: (cartTotal > 499 && isPrimeMember == 0 && !isRemotePin) to calculate delivery fees.',
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'Testing num = 120 vs num = 100',
        caption: 'Boundary value 100 fails > 100.',
        steps: [
          { label: 'num = 120', detail: '120 > 0 (1) && 120 % 2 == 0 (1) && 120 > 100 (1) -> PASS (1).' },
          { label: 'num = 100', detail: '100 > 0 (1) && 100 % 2 == 0 (1) && 100 > 100 (0) -> FAIL (0).' }
        ]
      },
      gameConfig: {
        mode: 'classify',
        title: 'Sort Inputs: Does It Pass (num > 0 && num % 2 == 0 && num > 100)?',
        instructions: 'Drag each test number into PASS (1) or FAIL (0).',
        buckets: [
          { id: 'pass', label: 'PASS (1)' },
          { id: 'fail', label: 'FAIL (0)' }
        ],
        classifyItems: [
          { id: 't1', prompt: '120', correctBucketId: 'pass', explanation: '120 is positive, even, and > 100.' },
          { id: 't2', prompt: '100', correctBucketId: 'fail', explanation: '100 is not strictly > 100.' },
          { id: 't3', prompt: '105', correctBucketId: 'fail', explanation: '105 is odd (105 % 2 != 0).' },
          { id: 't4', prompt: '-200', correctBucketId: 'fail', explanation: '-200 is not positive (> 0).' },
          { id: 't5', prompt: '256', correctBucketId: 'pass', explanation: '256 is positive, even, and > 100.' }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int num = 124;

    if (num > 0 && num % 2 == 0 && num > 100) {
        printf("%d passes: positive, even, and > 100!\\n", num);
    } else {
        printf("%d fails at least one rule.\\n", num);
    }
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'if (num > 0 && num % 2 == 0 && num > 100)', explanation: 'Tests all three rules together using logical AND (&&).' }
      ],
      expectedOutput: '124 passes: positive, even, and > 100!',
      codingLab: {
        title: 'Build a Multi-Check Number Classifier',
        challenge:
          'Test `int num = 108;`. Print `Positive: 1 | Even: 1 | Over100: 1 | AllPass: 1` using relational/logical expressions (`>`, `%`, `==`, `&&`).',
        starterCode: `#include <stdio.h>

int main() {
    int num = 108;
    int pos = 0, even = 0, over100 = 0, allPass = 0;

    // Fill all four checks

    printf("Positive: %d | Even: %d | Over100: %d | AllPass: %d\\n", pos, even, over100, allPass);
    return 0;
}`,
        expectedOutput: 'Positive: 1 | Even: 1 | Over100: 1 | AllPass: 1',
        validationKeywords: ['% 2 == 0', '&&'],
        hints: [
          'pos = (num > 0); even = (num % 2 == 0); over100 = (num > 100);',
          'allPass = (pos && even && over100);'
        ]
      },
      practiceQuestions: [
        {
          id: 'u2-t2-s5-q1',
          difficulty: 'Easy',
          question: 'Which condition checks if integer n is odd?',
          options: ['n % 2 == 0', 'n % 2 != 0', 'n / 2 == 1', 'n == 1'],
          correctIndex: 1,
          hint: 'Odd numbers leave a non-zero remainder when divided by 2.',
          explanation: 'n % 2 != 0 is true for both positive and negative odd numbers (whereas n % 2 == 1 misses negative odd numbers like -3 % 2 == -1!).'
        },
        {
          id: 'u2-t2-s5-q2',
          difficulty: 'Medium',
          question: 'For num = 100, what does (num > 0 && num % 2 == 0 && num > 100) return?',
          options: ['1', '0', '100', 'Compile Error'],
          correctIndex: 1,
          hint: 'Is 100 strictly greater than 100?',
          explanation: '100 > 100 is false (0), so the whole && chain evaluates to 0.'
        },
        {
          id: 'u2-t2-s5-q3',
          difficulty: 'Difficult',
          question: 'Which condition checks if a character ch is an uppercase letter A–Z in ASCII?',
          options: [
            "'A' <= ch <= 'Z'",
            "ch >= 'A' && ch <= 'Z'",
            "ch >= 'A' || ch <= 'Z'",
            "ch == 'A'..'Z'"
          ],
          correctIndex: 1,
          hint: 'Characters compare by ASCII numbers; both bounds must hold simultaneously.',
          explanation: "ch >= 'A' && ch <= 'Z' checks both ends of the A–Z range properly."
        }
      ],
      pointsToRemember: [
        'Use n % 2 == 0 for even, and n % 2 != 0 for odd (handles negative odds safely too!).',
        'Use && when ALL conditions must succeed together.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 2 • STAGE 6: Topic 2 Mastery & Mixed Comparison Puzzle
  // =========================================================================
  {
    id: 'c-u2-t2-s6',
    topicId: 'c-u2-t2',
    unitId: 'c-unit-2',
    courseId: 'c',
    stageNumber: 6,
    title: 'Topic 2 Wrap-Up: Comparison & Logic Mastery',
    subtitle: 'Solve Tricky Exam Outputs Mixing Relational, Logical & ++ Operators',
    passingScorePercent: 60,
    xpReward: 120,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Ready for Exam-Style Condition Puzzles?',
        scenario:
          'Examiners love combining `&&`, `||`, `!`, and short-circuiting with `++` in a single output question. Let’s solve them like a pro!',
        hookQuestion: 'In `int a = 0, b = 5; int c = (a && ++b);`, does `b` become `6` or stay `5`?',
        missionGoal:
          'Consolidate Relational (<, <=, >, >=, ==, !=) and Logical (&&, ||, !) mastery with short-circuit tracing.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-II • Topic 2 Review (Pages 3–5)',
        definition:
          'Mastery of relational and logical operators means predicting exact 1/0 outputs, preserving variable values with == instead of =, and tracing short-circuit side effects accurately.',
        keyPoints: [
          '&& stops immediately if left operand is 0.',
          '|| stops immediately if left operand is non-zero.',
          'Always wrap complex conditions in clear parentheses for readability.'
        ]
      },
      learningObjectives: [
        'Trace short-circuit expressions accurately to determine updated variable values.',
        'Combine relational + logical expressions cleanly without bugs.'
      ],
      terminology: [
        { term: 'Boolean Truth Result', definition: 'In C, every relational/logical expression yields strictly 1 or 0.' }
      ],
      explanation: `Review these 3 golden rules before moving to Ternary and Bitwise operators:
1. **Relational operators** (\`<\`, \`<=\`, \`>\`, \`>=\`, \`==\`, \`!=\`) always produce \`1\` or \`0\`.
2. **Logical operators** (\`&&\`, \`||\`, \`!\`) treat \`0\` as false and **any non-zero** as true, then return \`1\` or \`0\`.
3. **Short-circuiting** skips the right operand when the left operand settles the answer:
   - \`0 && (++b)\` → skips \`++b\`, returns \`0\`!
   - \`1 || (++b)\` → skips \`++b\`, returns \`1\`!`,
      realLifeExample:
        'In C input validation, checking (ptr != NULL && *ptr == 10) relies on short-circuiting so C never reads memory through a NULL pointer!',
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'Tracing (a || ++b) When a = 1',
        caption: 'Right side never executes.',
        steps: [
          { label: 'Evaluate left side', detail: 'a is 1 (true).' },
          { label: 'Short-circuit ||', detail: '1 || anything is guaranteed 1 -> ++b is NOT executed.' }
        ]
      },
      gameConfig: {
        mode: 'predict-output',
        title: 'Exam Output Boss Round (Topic 2)',
        instructions: 'Watch every ! and short-circuit rule carefully!',
        challenges: [
          {
            id: 't2-boss1',
            prompt: 'Trace short-circuiting with &&:',
            code: 'int a = 0, b = 5;\nint res = (a && ++b);\nprintf("%d %d", res, b);',
            options: ['0 6', '0 5', '1 6', '1 5'],
            correctIndex: 1,
            explanation: 'Since a is 0, && short-circuits and never runs ++b! res = 0 and b stays 5.'
          },
          {
            id: 't2-boss2',
            prompt: 'Trace short-circuiting with ||:',
            code: 'int x = 10, y = 2;\nint res = (x > 5 || y++);\nprintf("%d %d", res, y);',
            options: ['1 3', '1 2', '0 3', '0 2'],
            correctIndex: 1,
            explanation: 'x > 5 is 1 (true), so || short-circuits immediately. y++ is skipped, so y remains 2 and res = 1.'
          },
          {
            id: 't2-boss3',
            prompt: 'Trace ! on a negative number:',
            code: 'int k = -4;\nprintf("%d", !k);',
            options: ['4', '-1', '0', '1'],
            correctIndex: 2,
            explanation: 'Because -4 is non-zero, C treats -4 as TRUE. Applying ! flips TRUE into 0!'
          }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int a = 0, b = 5;
    int r1 = (a && ++b); // b stays 5!
    int r2 = (!a || --b); // !0 is 1 -> skips --b too!

    printf("r1=%d r2=%d b=%d\\n", r1, r2, b);
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'int r1 = (a && ++b);', explanation: 'a is 0 so ++b does not run; r1 gets 0 and b stays 5.' },
        { line: 'int r2 = (!a || --b);', explanation: '!0 is 1 so --b does not run; r2 gets 1 and b stays 5.' }
      ],
      expectedOutput: 'r1=0 r2=1 b=5',
      codingLab: {
        title: 'Write a Divisible-by-3-or-5 Checker (Excluding 15)',
        challenge:
          'For `int n = 10;`, check if `n` is divisible by 3 OR divisible by 5, AND NOT divisible by 15 (`!(n % 15 == 0)`). Print `10 matches: 1`.',
        starterCode: `#include <stdio.h>

int main() {
    int n = 10;
    int match = 0; // Write condition using %, ==, ||, &&, !

    printf("%d matches: %d\\n", n, match);
    return 0;
}`,
        expectedOutput: '10 matches: 1',
        validationKeywords: ['||', '&&'],
        hints: [
          'Check ((n % 3 == 0 || n % 5 == 0) && (n % 15 != 0)).'
        ]
      },
      practiceQuestions: [
        {
          id: 'u2-t2-s6-q1',
          difficulty: 'Easy',
          question: 'What is the value of !0 in C?',
          options: ['0', '1', '-1', 'Compile Error'],
          correctIndex: 1,
          hint: '! turns false (0) into true (1).',
          explanation: '!0 flips false into 1.'
        },
        {
          id: 'u2-t2-s6-q2',
          difficulty: 'Medium',
          question: 'Which expression safely checks p != 0 before dividing 50 / p?',
          options: ['50 / p > 2 && p != 0', 'p != 0 && 50 / p > 2', 'p != 0 || 50 / p > 2', 'p == 0 && 50 / p'],
          correctIndex: 1,
          hint: 'Put the safety guard FIRST on the left of && so short-circuit stops if p is 0.',
          explanation: 'If p is 0, p != 0 is false, so && skips 50 / p completely.'
        },
        {
          id: 'u2-t2-s6-q3',
          difficulty: 'Difficult',
          question: 'What does !(1 && 0) || (0 && 1) evaluate to?',
          options: ['0', '1', 'Compile Error', '-1'],
          correctIndex: 1,
          hint: 'Solve (1 && 0) = 0, then !0 = 1, then 1 || anything.',
          explanation: '!(1 && 0) becomes !0 = 1, and 1 || (0 && 1) evaluates to 1.'
        }
      ],
      pointsToRemember: [
        'Relational & Logical operators always return 1 or 0.',
        '&& and || skip the right side when left side already fixes the outcome.'
      ]
    }
  }
];
