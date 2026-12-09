import { Stage } from '@/types';

const NOW = '2026-12-09T00:00:00Z';

export const topic3Stages: Stage[] = [
  // =========================================================================
  // TOPIC 3 • STAGE 1: Conditional (Ternary) Operator (? :) Basics
  // =========================================================================
  {
    id: 'c-u2-t3-s1',
    topicId: 'c-u2-t3',
    unitId: 'c-unit-2',
    courseId: 'c',
    stageNumber: 1,
    title: 'Conditional (Ternary) Operator (? :)',
    subtitle: 'Shrink a 4-Line if-else Into One Clean Expression',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Why Is ? : Called the "Ternary" Operator?',
        scenario:
          'Earlier we saw unary operators (1 value like `-x`) and binary operators (2 values like `a + b`). C has only **one** operator that takes **3** parts — and it works like a mini `if-else` inside a single line!',
        hookQuestion: 'In `max = (a > b) ? a : b;`, what are the 3 operands?',
        missionGoal:
          'Read and write `(condition) ? trueValue : falseValue;` cleanly in everyday C programs.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-II • Conditional Operator ? : (Page 8)',
        definition:
          'The conditional operator (? :) is C’s only ternary operator (takes 3 operands). Syntax: var = (Exp1) ? Exp2 : Exp3; If Exp1 is true (non-zero), it returns Exp2; otherwise it returns Exp3.',
        keyPoints: [
          'Part 1 before ?: the Condition (Exp1).',
          'Part 2 between ? and :: value returned if True (Exp2).',
          'Part 3 after :: value returned if False (Exp3).',
          'Only ONE of Exp2 or Exp3 gets evaluated (never both!).'
        ]
      },
      learningObjectives: [
        'Break any ? : expression into its 3 operands (Condition, True branch, False branch).',
        'Rewrite simple if-else assignments cleanly using ? :.',
        'Trace which value gets returned when Exp1 is 0 vs non-zero.'
      ],
      terminology: [
        { term: 'Ternary Operator (? :)', definition: 'C’s unique 3-part decision operator: condition ? trueResult : falseResult.' },
        { term: 'Exp1 / Exp2 / Exp3', definition: 'Exp1 is checked first; true picks Exp2, false picks Exp3.' }
      ],
      explanation: `Instead of writing 5 lines of \`if / else\`:
\`\`\`c
if (a > b)
    max = a;
else
    max = b;
\`\`\`
You can write **one crystal-clear line**:
\`\`\`c
max = (a > b) ? a : b;
\`\`\`

### Read It Like an English Question!
1. \`(a > b) ?\` → **Ask:** *"Is \`a\` bigger than \`b\`?"*
2. \`a :\` → **If YES**, pick \`a\`.
3. \`b;\` → **Else (if NO)**, pick \`b\`.

### Remember Both Symbols Must Appear Together
- \`?\` always comes before \`:\`.
- Only the chosen branch runs! If \`a > b\` is true, C computes \`a\` and skips evaluating \`b\`.`,
      realLifeExample:
        'Movie ticket counter: ticketPrice = (age < 12) ? 100 : 200; — if kid (< 12), price is 100; else price is 200!',
      comparisonTables: [
        {
          title: 'How ? : Evaluates (Assuming age = 19, marks = 32)',
          headers: ['Expression', 'Condition Result', 'Returned Value'],
          rows: [
            ['(age >= 18) ? 1 : 0', '19 >= 18 is True (1)', '1'],
            ['(marks >= 35) ? 500 : 0', '32 >= 35 is False (0)', '0'],
            ['(marks % 2 == 0) ? 10 : 20', '32 % 2 == 0 is True (1)', '10']
          ]
        }
      ],
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'Tracing max = (a > b) ? a : b (a=10, b=3)',
        caption: 'Only the matching branch executes.',
        steps: [
          { label: 'Step 1: Evaluate Exp1 (a > b)', detail: '10 > 3 is 1 (True).' },
          { label: 'Step 2: Pick Exp2 (after ?)', detail: 'Condition is true -> picks a (10) and skips b.' },
          { label: 'Step 3: Assign', detail: 'max gets 10.' }
        ]
      },
      gameConfig: {
        mode: 'predict-output',
        title: 'Pick the Winner: True (?) or False (:)',
        instructions: 'Follow Exp1 ? Exp2 : Exp3 and choose the exact output.',
        challenges: [
          {
            id: 'tern-p1',
            prompt: 'Even or Odd discount with ? ::',
            code: 'int n = 7;\nint prize = (n % 2 == 0) ? 100 : 50;\nprintf("%d", prize);',
            options: ['100', '50', '7', '0'],
            correctIndex: 1,
            explanation: '7 % 2 == 0 is False (0), so ? : picks the second choice after colon: 50.'
          },
          {
            id: 'tern-p2',
            prompt: 'Direct condition inside ? ::',
            code: 'int flag = 0;\nprintf("%s", flag ? "ON" : "OFF");',
            options: ['ON', 'OFF', '0', 'Compile Error'],
            correctIndex: 1,
            explanation: '0 counts as FALSE, so C picks the else branch after :, printing OFF.'
          },
          {
            id: 'tern-p3',
            prompt: 'Only the winning side runs!',
            code: 'int x = 5, y = 10;\nint res = (x < y) ? ++x : ++y;\nprintf("%d %d %d", res, x, y);',
            options: ['6 6 11', '6 6 10', '11 5 11', '5 6 10'],
            correctIndex: 1,
            explanation: 'x < y (5 < 10) is True, so ONLY ++x runs (making x = 6, res = 6). ++y is skipped so y stays 10!'
          }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int a = 10, b = 3;
    int max = (a > b) ? a : b;

    printf("Largest between %d and %d is: %d\\n", a, b, max);
    printf("Status: %s\\n", (a % 2 == 0) ? "Even" : "Odd");
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'int max = (a > b) ? a : b;', explanation: 'Checks if 10 > 3 (True) -> returns 10 and stores into max.' },
        { line: '(a % 2 == 0) ? "Even" : "Odd"', explanation: 'Can even return text strings directly inside printf!' }
      ],
      expectedOutput: 'Largest between 10 and 3 is: 10\nStatus: Even',
      codingLab: {
        title: 'Write a 1-Line Pass/Fail & Absolute Value Helper',
        challenge:
          'Given `int temp = -12;`, use `? :` to compute positive magnitude `absVal = (temp < 0) ? -temp : temp;`. Print `Magnitude: 12`.',
        starterCode: `#include <stdio.h>

int main() {
    int temp = -12;
    int absVal = 0; // Replace 0 using ? :

    printf("Magnitude: %d\\n", absVal);
    return 0;
}`,
        expectedOutput: 'Magnitude: 12',
        validationKeywords: ['?', ':'],
        hints: [
          'If temp < 0, negate it with -temp; otherwise keep temp.',
          'Write: int absVal = (temp < 0) ? -temp : temp;'
        ]
      },
      practiceQuestions: [
        {
          id: 'u2-t3-s1-q1',
          difficulty: 'Easy',
          question: 'How many operands does the conditional operator (? :) take?',
          options: ['1 (Unary)', '2 (Binary)', '3 (Ternary)', '4'],
          correctIndex: 2,
          hint: 'Think why it is called a TERNARY operator.',
          explanation: '? : takes 3 operands: condition, true expression, and false expression.'
        },
        {
          id: 'u2-t3-s1-q2',
          difficulty: 'Medium',
          question: 'What is printed by: int a = 4, b = 9; printf("%d", (a > b) ? a + 10 : b * 2);?',
          options: ['14', '18', '4', '9'],
          correctIndex: 1,
          hint: '4 > 9 is false -> take the expression after :.',
          explanation: 'Condition 4 > 9 is 0 (false), so b * 2 = 9 * 2 = 18 is picked.'
        },
        {
          id: 'u2-t3-s1-q3',
          difficulty: 'Difficult',
          question: 'Which statement is TRUE about (cond) ? exp2 : exp3?',
          options: [
            'Both exp2 and exp3 are always computed before choosing',
            'Only one of exp2 or exp3 is executed depending on cond',
            'cond must contain == or >',
            '? : can only return numbers, never strings'
          ],
          correctIndex: 1,
          hint: 'Just like if-else, C never evaluates the rejected branch.',
          explanation: 'C guarantees only the selected branch (exp2 if cond != 0, else exp3) is evaluated.'
        }
      ],
      pointsToRemember: [
        'Syntax: (condition) ? value_if_true : value_if_false.',
        'It is the ONLY ternary (3-operand) operator in C.',
        'Only the winning branch executes.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 3 • STAGE 2: Largest of 2 & 3 Numbers + Nested Ternary (? :)
  // =========================================================================
  {
    id: 'c-u2-t3-s2',
    topicId: 'c-u2-t3',
    unitId: 'c-unit-2',
    courseId: 'c',
    stageNumber: 2,
    title: 'Nested Ternary: Largest of 3 & Sign Classifier',
    subtitle: 'Solving FCP Practice Programs cleanly with Ternary Operators',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Two Numbers Is Easy — What About Three?!',
        scenario:
          'Finding the largest of two numbers takes one `? :`. Your FCP Unit-II practice problem (Page 19) asks: **find the largest of THREE numbers using ONLY `? :`** — how do we fit 3 winners into one formula?',
        hookQuestion: 'Can you put a second `? :` INSIDE the result of another `? :`?',
        missionGoal:
          'Write clean nested ternary expressions for Largest of 3 and Positive/Negative/Zero without getting lost in colons.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-II • Conditional Operator Applications (Pages 8, 19)',
        definition:
          'You can nest a conditional operator inside another ? : branch to handle 3+ choices (e.g., Positive / Negative / Zero, or Largest of 3 numbers).',
        keyPoints: [
          'Largest of 3 formula: max = (a > b) ? ((a > c) ? a : c) : ((b > c) ? b : c);',
          'Alternative readable trick: int max2 = (a > b) ? a : b; int max3 = (max2 > c) ? max2 : c;',
          'Associativity of ? : is Right-to-Left, so always add clear parentheses () when nesting!'
        ]
      },
      learningObjectives: [
        'Trace a nested ternary expression for 3 values accurately.',
        'Compare readability of nested vs 2-step ? :.',
        'Use ? : to classify Positive / Negative / Zero or Leap Year.'
      ],
      terminology: [
        { term: 'Nested Ternary', definition: 'Putting another (cond ? x : y) inside the true or false branch of an outer ? :.' }
      ],
      explanation: `Think of a **2-round knockout tournament** among \`a\`, \`b\`, and \`c\`:

### Method 1: Single Nested Ternary Tournament
\`\`\`c
int max = (a > b)
        ? ((a > c) ? a : c)
        : ((b > c) ? b : c);
\`\`\`
1. First compare \`a > b\`.
2. If \`a\` wins Round 1, make \`a\` play \`c\`: \`(a > c) ? a : c\`.
3. If \`b\` wins Round 1, make \`b\` play \`c\`: \`(b > c) ? b : c\`.

### Method 2: Cleaner 3-Choice Sign Check (Positive / Zero / Negative)
\`\`\`c
(n > 0) ? printf("Positive")
        : (n < 0) ? printf("Negative") : printf("Zero");
\`\`\``,
      realLifeExample:
        'Exam grading scales assign A / B / C / F in compact chains using else-if or grouped ? : checks.',
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'Knockout Bracket for a=12, b=25, c=18',
        caption: 'Trace nested ? : round by round.',
        steps: [
          { label: 'Round 1: a > b (12 > 25)', detail: 'False -> jump after outer : to check (b > c) ? b : c.' },
          { label: 'Round 2: b > c (25 > 18)', detail: 'True -> winner is b = 25!' }
        ]
      },
      gameConfig: {
        mode: 'sequence',
        title: 'Order the Knockout Steps for Largest of (a, b, c)',
        instructions: 'Arrange how C evaluates (a > b) ? ((a > c) ? a : c) : ((b > c) ? b : c) for a=7, b=15, c=22.',
        sequenceItems: [
          { id: 'nt1', label: 'Evaluate outer condition: a > b (7 > 15)', detail: '7 > 15 is False (0).' },
          { id: 'nt2', label: 'Skip True branch & jump to False branch', detail: 'Ignore ((a > c) ? a : c) completely.' },
          { id: 'nt3', label: 'Evaluate inner condition: b > c (15 > 22)', detail: '15 > 22 is False (0).' },
          { id: 'nt4', label: 'Pick final result: c (22)', detail: 'max becomes 22!' }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int a = 12, b = 25, c = 18;
    int largest = (a > b) ? ((a > c) ? a : c) : ((b > c) ? b : c);

    printf("Largest of %d, %d, %d is %d\\n", a, b, c, largest);
    return 0;
}`,
      lineByLineExplanation: [
        { line: '(a > b) ? ((a > c) ? a : c) : ((b > c) ? b : c);', explanation: 'If a>b, picks larger of a and c; otherwise picks larger of b and c.' }
      ],
      expectedOutput: 'Largest of 12, 25, 18 is 25',
      codingLab: {
        title: 'Build a 3-Way Sign Checker Using Nested ? :',
        challenge:
          'Given `int n = -8;`, print `"Positive"`, `"Negative"`, or `"Zero"` using nested `? :`.',
        starterCode: `#include <stdio.h>

int main() {
    int n = -8;
    printf("Number %d is: %s\\n", n, (n > 0) ? "Positive" : "TODO");
    return 0;
}`,
        expectedOutput: 'Number -8 is: Negative',
        validationKeywords: ['?', ':', '<'],
        hints: [
          'Replace "TODO" with: ((n < 0) ? "Negative" : "Zero").'
        ]
      },
      practiceQuestions: [
        {
          id: 'u2-t3-s2-q1',
          difficulty: 'Easy',
          question: 'Which expression finds the SMALLER of a and b?',
          options: ['(a > b) ? a : b', '(a < b) ? a : b', '(a == b) ? a : b', '(a < b) ? b : a'],
          correctIndex: 1,
          hint: 'If a < b is true, the smaller number is a.',
          explanation: '(a < b) ? a : b returns a when a is smaller, and b otherwise.'
        },
        {
          id: 'u2-t3-s2-q2',
          difficulty: 'Medium',
          question: 'For a=9, b=4, c=11, what does (a > b) ? ((a > c) ? a : c) : ((b > c) ? b : c) return?',
          options: ['9', '4', '11', '0'],
          correctIndex: 2,
          hint: 'a > b is true (9 > 4), so compare a and c next.',
          explanation: '9 > 4 is True -> enters ((9 > 11) ? 9 : 11) -> 9 > 11 is False -> returns 11.'
        },
        {
          id: 'u2-t3-s2-q3',
          difficulty: 'Difficult',
          question: 'Why are parentheses recommended around nested ? : expressions?',
          options: [
            'They make code crash without them',
            'They clarify which ? matches which : so readers never misread right-to-left grouping',
            '? : requires parentheses around variables',
            'Compiler runs faster with ()'
          ],
          correctIndex: 1,
          hint: 'Code readability matters for humans!',
          explanation: 'Nested ternaries quickly become hard to read; parentheses make each branch boundary unambiguous.'
        }
      ],
      pointsToRemember: [
        'Use nested ? : carefully with parentheses () so ? and : pairs stay clear.',
        'For complex 4+ branch rules, normal if-else-if is cleaner than deeply nested ? :.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 3 • STAGE 3: Bitwise AND (&), OR (|), XOR (^) on Binary Bits
  // =========================================================================
  {
    id: 'c-u2-t3-s3',
    topicId: 'c-u2-t3',
    unitId: 'c-unit-2',
    courseId: 'c',
    stageNumber: 3,
    title: 'Bitwise AND (&), OR (|), and XOR (^)',
    subtitle: 'Zooming Inside an Integer to Compare Its 0s and 1s Column by Column',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Why Does `5 & 3` Equal `1`, While `5 && 3` Equals `1`?! Wait—Look at `6 & 3 = 2`!',
        scenario:
          'Earlier, `&&` gave `1` (True) for `6 && 3`. So why does a SINGLE `&` give `6 & 3 = 2`?! Because single `&` works on the hidden **binary bits** (`0110` and `0011`), not True/False!',
        hookQuestion: 'In binary, `5` is `0101` and `3` is `0011`. Compare each column with AND (&), OR (|), and XOR (^)!',
        missionGoal:
          'Convert small integers to 4-bit binary and calculate &, |, and ^ bit-by-bit accurately.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-II • Bitwise Operators & | ^ (Pages 8–9)',
        definition:
          'Bitwise operators manipulate data directly at the binary bit level. Single &, |, and ^ match corresponding bit positions of two integers.',
        keyPoints: [
          'Bitwise AND (&): Output bit is 1 ONLY if BOTH bits are 1.',
          'Bitwise OR (|): Output bit is 1 if AT LEAST ONE bit is 1.',
          'Bitwise XOR (^): Output bit is 1 ONLY if the two bits are DIFFERENT (1 and 0, or 0 and 1).',
          'IMPORTANT: Bitwise operators NEVER work on float or double — integers only!'
        ]
      },
      learningObjectives: [
        'Line up two numbers in 4-bit binary (8-4-2-1 weights) and compute &, |, ^.',
        'Distinguish & (bitwise) from && (logical) and ^ (bitwise XOR — NOT power/exponent!).',
        'Remember that bitwise operators reject float/double operands.'
      ],
      terminology: [
        { term: 'Bitwise AND (&)', definition: '1 & 1 = 1; every other pair (1&0, 0&1, 0&0) = 0.' },
        { term: 'Bitwise OR (|)', definition: '0 | 0 = 0; any pair with a 1 gives 1.' },
        { term: 'Bitwise XOR (^)', definition: 'Different bits give 1 (1^0=1, 0^1=1); same bits give 0 (1^1=0, 0^0=0).' }
      ],
      explanation: `Computers store every integer as binary \`0\`s and \`1\`s using weights **8, 4, 2, 1**:
- \`5\` in binary = \`0101\` (4 + 1)
- \`3\` in binary = \`0011\` (2 + 1)

### Compare Each Column Vertically!
1. **Bitwise AND (\`5 & 3\`)** — Both bits must be \`1\`:
   - \`0101 & 0011\` = \`0001\` = **\`1\`**
2. **Bitwise OR (\`5 | 3\`)** — Either bit is \`1\`:
   - \`0101 | 0011\` = \`0111\` = 4+2+1 = **\`7\`**
3. **Bitwise XOR (\`5 ^ 3\`)** — Bits must be DIFFERENT (\`1\` vs \`0\`):
   - \`0101 ^ 0011\` = \`0110\` = 4+2 = **\`6\`**

### Watch Out: \`^\` is XOR, NOT Power!
In C, \`2 ^ 3\` is **NOT** 2³ (8)! In C, \`2 ^ 3\` is \`0010 ^ 0011\` = \`0001\` = **\`1\`**! Use \`pow(2, 3)\` from \`<math.h>\` for exponents.`,
      realLifeExample:
        'Permissions in Linux/Windows file systems pack Read(4), Write(2), Execute(1) into single bits: Read | Write = 4 | 2 = 6!',
      comparisonTables: [
        {
          title: 'Bitwise Truth Table for 1-Bit Pairs (a, b)',
          headers: ['Bit a', 'Bit b', 'a & b (AND)', 'a | b (OR)', 'a ^ b (XOR)'],
          rows: [
            ['0', '0', '0', '0', '0'],
            ['0', '1', '0', '1', '1'],
            ['1', '0', '0', '1', '1'],
            ['1', '1', '1', '1', '0']
          ]
        }
      ],
      visualDemo: {
        visualType: 'memory-boxes',
        title: '5 (0101) & 3 (0011) Column by Column',
        caption: 'See each bit column produce 0001.',
        steps: [
          { label: 'Bit 3 (8s): 0 & 0', detail: '0' },
          { label: 'Bit 2 (4s): 1 & 0', detail: '0' },
          { label: 'Bit 1 (2s): 0 & 1', detail: '0' },
          { label: 'Bit 0 (1s): 1 & 1', detail: '1 -> Final answer 0001 = 1' }
        ]
      },
      gameConfig: {
        mode: 'matching',
        title: 'Match Each Bitwise Operation on a = 5 (0101), b = 3 (0011)',
        instructions: 'Calculate the 4-bit answer and pair it cleanly.',
        pairs: [
          { id: 'bw1', left: '5 & 3 (0101 & 0011)', right: '1 (0001)', explanation: 'Bitwise AND sets bit only where both inputs have 1.' },
          { id: 'bw2', left: '5 | 3 (0101 | 0011)', right: '7 (0111)', explanation: 'Bitwise OR sets bit if either input has 1.' },
          { id: 'bw3', left: '5 ^ 3 (0101 ^ 0011)', right: '6 (0110)', explanation: 'Bitwise XOR sets bit where inputs differ.' },
          { id: 'bw4', left: '6 & 3 (0110 & 0011)', right: '2 (0010)', explanation: 'Only the 2s bit matches in 0110 and 0011.' }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int a = 5, b = 3; // Binary: 5=0101, 3=0011

    printf("5 & 3 = %d\\n", a & b); // 0001 = 1
    printf("5 | 3 = %d\\n", a | b); // 0111 = 7
    printf("5 ^ 3 = %d\\n", a ^ b); // 0110 = 6
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'printf("5 & 3 = %d\\n", a & b);', explanation: 'Only the rightmost 1s bit matches -> 0001 = 1.' },
        { line: 'printf("5 | 3 = %d\\n", a | b);', explanation: 'Combines all active 1 bits -> 0111 = 7.' },
        { line: 'printf("5 ^ 3 = %d\\n", a ^ b);', explanation: 'Sets bits where 5 and 3 differ -> 0110 = 6.' }
      ],
      expectedOutput: '5 & 3 = 1\n5 | 3 = 7\n5 ^ 3 = 6',
      codingLab: {
        title: 'Check Even/Odd & Test XOR Toggle with Bits',
        challenge:
          'Even numbers ALWAYS end in binary bit `0`, while odd numbers end in `1`! Given `int num = 14;`, print `(num & 1)` (0 means even, 1 means odd) and `(6 ^ 3)` (`5`? wait compute `6 ^ 3`!). Print `Bit0: 0 | XOR: 5`.',
        starterCode: `#include <stdio.h>

int main() {
    int num = 14;
    int lastBit = 0; // Use bitwise & 1
    int x = 0;       // Compute 6 ^ 3

    printf("Bit0: %d | XOR: %d\\n", lastBit, x);
    return 0;
}`,
        expectedOutput: 'Bit0: 0 | XOR: 5',
        validationKeywords: ['&', '^'],
        hints: [
          'lastBit = (num & 1); checks the lowest binary bit of 14 (1110 & 0001 = 0).',
          'x = (6 ^ 3); gives 0110 ^ 0011 = 0101 = 5.'
        ]
      },
      practiceQuestions: [
        {
          id: 'u2-t3-s3-q1',
          difficulty: 'Easy',
          question: 'What is the result of 6 | 3 in C? (6 = 0110, 3 = 0011)',
          options: ['2', '5', '7', '9'],
          correctIndex: 2,
          hint: 'OR puts 1 wherever EITHER number has a 1.',
          explanation: '0110 | 0011 = 0111 = 4 + 2 + 1 = 7.'
        },
        {
          id: 'u2-t3-s3-q2',
          difficulty: 'Medium',
          question: 'In C, what does 2 ^ 3 calculate?',
          options: ['8 (2 raised to 3)', '1 (Bitwise XOR)', '6', '5'],
          correctIndex: 1,
          hint: '^ is NEVER power/exponent in C!',
          explanation: '^ is Bitwise XOR: 2 (0010) ^ 3 (0011) = 0001 = 1.'
        },
        {
          id: 'u2-t3-s3-q3',
          difficulty: 'Difficult',
          question: 'Which data type CANNOT be used with &, |, or ^?',
          options: ['int', 'char', 'long', 'float / double'],
          correctIndex: 3,
          hint: 'Bitwise operators only work on whole integer representations.',
          explanation: 'FCP Unit-II Page 9 rule: Bitwise operators may NOT be applied to float or double.'
        }
      ],
      pointsToRemember: [
        '& = 1 only if both bits are 1; | = 1 if either bit is 1; ^ = 1 if bits differ.',
        '^ in C is Bitwise XOR, NOT exponentiation!',
        'Bitwise operators CANNOT be applied to float or double.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 3 • STAGE 4: Bitwise NOT (~) & Two's Complement Shortcut
  // =========================================================================
  {
    id: 'c-u2-t3-s4',
    topicId: 'c-u2-t3',
    unitId: 'c-unit-2',
    courseId: 'c',
    stageNumber: 4,
    title: 'Bitwise NOT (~) & Why ~5 Equals -6',
    subtitle: 'Flipping All 32 Bits & The Super-Easy -(n + 1) Shortcut',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Why Does Flipping 5 Give -6 Instead of 2?!',
        scenario:
          'You might guess `~5` flips `0101` into `1010` (`10`). Yet when you run `printf("%d", ~5);`, C prints **`-6`**! Why?!',
        hookQuestion: 'What happens to the hidden sign bit in front of a 32-bit signed `int` when `~` flips EVERY bit?',
        missionGoal:
          'Understand bitwise one’s complement (~) vs two’s complement negative storage, and master the instant exam formula `~n = -(n + 1)`.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-II • Bitwise NOT (~) (Page 9)',
        definition:
          'The Bitwise NOT operator (~), also called one’s complement, is a unary operator that flips every bit of an integer (0 -> 1 and 1 -> 0). Because signed ints store negative numbers in two’s complement, ~n always equals -(n + 1).',
        keyPoints: [
          '~ flips ALL bits (all 32 bits of an int, including the leftmost sign bit!).',
          'Shortcut for ANY signed integer n: ~n = -(n + 1).',
          'So ~5 = -(5 + 1) = -6, ~0 = -1, and ~(-6) = 5.'
        ]
      },
      learningObjectives: [
        'Explain why ~ flips the sign bit of a signed int.',
        'Compute ~n instantly for positive, zero, and negative signed ints.',
        'Distinguish ! (logical NOT: gives 0 or 1) from ~ (bitwise NOT: flips all bits).'
      ],
      terminology: [
        { term: 'One’s Complement (~)', definition: 'Flipping every bit (0 becomes 1, 1 becomes 0).' },
        { term: 'Two’s Complement', definition: 'How CPUs store negative numbers: flip all bits and add 1 (so -x = ~x + 1, meaning ~x = -x - 1).' }
      ],
      explanation: `An \`int\` doesn't just have 4 bits — it has **32 bits**, and the very first bit on the left is the **Sign Bit** (\`0\` = positive, \`1\` = negative)!

### Why \`~5 = -6\` (In 3 Simple Steps)
1. \`5\` in 8-bit signed binary is \`0000 0101\`.
2. \`~5\` flips EVERY bit (including the leading \`0\`s!):
   \`1111 1010\`
3. Because the leftmost bit became \`1\`, C reads it as a **negative two's-complement number**: \`-6\`!

### The Magic Exam Formula (Works Every Time!)
Since negative numbers obey \`-x = ~x + 1\`, rearranging gives:
**\`~n = -(n + 1)\`**
- \`~5\` = \`-(5 + 1)\` = **\`-6\`**
- \`~0\` = \`-(0 + 1)\` = **\`-1\`**
- \`~(-6)\` = \`-(-6 + 1)\` = **\`5\`**!

### Don't Confuse \`!5\` vs \`~5\`
- \`!5\` is Logical NOT → checks True/False → gives **\`0\`**.
- \`~5\` is Bitwise NOT → flips all 32 bits → gives **\`-6\`**.`,
      realLifeExample:
        'To turn OFF a specific flag bit inside hardware registers, C drivers write mask = ~FLAG_BIT using ~ so every bit EXCEPT that flag stays 1!',
      visualDemo: {
        visualType: 'memory-boxes',
        title: 'Flipping Bits in ~5 (00000101 -> 11111010)',
        caption: 'All leading 0s flip to 1s, making the result negative.',
        steps: [
          { label: 'Original 5', detail: '0000 0101 (Sign bit = 0 -> positive)' },
          { label: 'Apply ~', detail: '1111 1010 (Sign bit = 1 -> negative two’s complement = -6)' }
        ]
      },
      gameConfig: {
        mode: 'predict-output',
        title: 'Predict ~ (Bitwise) vs ! (Logical)',
        instructions: 'Use ~n = -(n + 1) and !nonzero = 0 to pick the right output.',
        challenges: [
          {
            id: 'not-p1',
            prompt: 'What does ~5 print in printf("%d", ~5);?',
            code: 'int a = 5;\nprintf("%d", ~a);',
            options: ['2', '-5', '-6', '0'],
            correctIndex: 2,
            explanation: 'Using ~n = -(n + 1): ~5 = -(5 + 1) = -6!'
          },
          {
            id: 'not-p2',
            prompt: 'Compare ~0 and !0!',
            code: 'printf("%d %d", ~0, !0);',
            options: ['1 1', '-1 1', '0 1', '-1 0'],
            correctIndex: 1,
            explanation: '~0 flips all 32 zero bits to all ones (which equals -1 in signed int). !0 is Logical NOT (1).'
          },
          {
            id: 'not-p3',
            prompt: 'Flip a negative number back with ~:',
            code: 'int neg = -10;\nprintf("%d", ~neg);',
            options: ['10', '9', '-11', '11'],
            correctIndex: 1,
            explanation: 'Formula ~n = -(n + 1): ~(-10) = -(-10 + 1) = -(-9) = 9.'
          }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int a = 5;
    printf("~5  (Bitwise NOT) = %d\\n", ~a);
    printf("!5  (Logical NOT) = %d\\n", !a);
    printf("~0                = %d\\n", ~0);
    printf("~(-6)             = %d\\n", ~(-6));
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'printf("~5  (Bitwise NOT) = %d\\n", ~a);', explanation: 'Flips all bits of 5 -> -6.' },
        { line: 'printf("!5  (Logical NOT) = %d\\n", !a);', explanation: '5 is true (non-zero), so !5 -> 0.' }
      ],
      expectedOutput: '~5  (Bitwise NOT) = -6\n!5  (Logical NOT) = 0\n~0                = -1\n~(-6)             = 5',
      codingLab: {
        title: 'Prove the Two’s Complement Formula: -x == ~x + 1',
        challenge:
          'Given `int x = 19;`, compute `negViaBitwise = (~x) + 1;` and print `~19 = -20 | -19 = -19`.',
        starterCode: `#include <stdio.h>

int main() {
    int x = 19;
    int flipped = 0;       // Compute ~x
    int negViaBitwise = 0; // Compute (~x) + 1

    printf("~19 = %d | -19 = %d\\n", flipped, negViaBitwise);
    return 0;
}`,
        expectedOutput: '~19 = -20 | -19 = -19',
        validationKeywords: ['~'],
        hints: [
          'flipped = ~x; gives -20.',
          'negViaBitwise = (~x) + 1; adds 1 to -20 to give -19!'
        ]
      },
      practiceQuestions: [
        {
          id: 'u2-t3-s4-q1',
          difficulty: 'Easy',
          question: 'What is ~5 printed with %d in C?',
          options: ['-5', '-6', '10', '0'],
          correctIndex: 1,
          hint: 'Use ~n = -(n + 1).',
          explanation: '~5 = -(5 + 1) = -6 (also shown on FCP Unit-II Page 9!).'
        },
        {
          id: 'u2-t3-s4-q2',
          difficulty: 'Medium',
          question: 'What is the result of !5 compared to ~5?',
          options: ['Both give 0', '!5 gives 0, ~5 gives -6', '!5 gives -6, ~5 gives 0', 'Both give -6'],
          correctIndex: 1,
          hint: '! checks truthiness; ~ flips every binary bit.',
          explanation: '5 is non-zero (true), so !5 is 0. ~5 flips all 32 bits, giving -6.'
        },
        {
          id: 'u2-t3-s4-q3',
          difficulty: 'Difficult',
          question: 'How does the CPU compute -n using bitwise operators in two’s complement?',
          options: ['~n - 1', '~n + 1', 'n ^ 1', '~n'],
          correctIndex: 1,
          hint: 'Think: flip all bits, then add 1!',
          explanation: 'In two’s complement binary, -n = (~n) + 1. That is why ~n = -n - 1 = -(n + 1).'
        }
      ],
      pointsToRemember: [
        '~ flips every bit (0 ↔ 1).',
        'For any signed integer n, ~n equals -(n + 1).',
        '! is Logical NOT (returns 0 or 1); ~ is Bitwise NOT (flips all bits).'
      ]
    }
  },

  // =========================================================================
  // TOPIC 3 • STAGE 5: Bitwise Shifts (<< and >>)
  // =========================================================================
  {
    id: 'c-u2-t3-s5',
    topicId: 'c-u2-t3',
    unitId: 'c-unit-2',
    courseId: 'c',
    stageNumber: 5,
    title: 'Bitwise Left Shift (<<) & Right Shift (>>)',
    subtitle: 'Sliding Bits Left to Multiply by 2ⁿ and Right to Divide by 2ⁿ',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Lightning-Fast Multiplication & Division Using Bits!',
        scenario:
          'What happens when you slide the bits of `5` (`0101`) one spot to the **left** (`1010`), or one spot to the **right** (`0010`)? Let’s check!',
        hookQuestion: '5 in binary is 0101. Slide every bit 1 place left (0101 -> 1010) — what decimal number did it become?!',
        missionGoal:
          'Trace Left Shift (<<) and Right Shift (>>) in binary and apply the super-fast × 2ⁿ and ÷ 2ⁿ shortcuts.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-II • Shift Operators << and >> (Page 9)',
        definition:
          'Left shift (a << n) shifts all bits of integer a left by n positions, inserting 0s on the right (multiplying positive integers by 2ⁿ). Right shift (a >> n) shifts bits right by n positions (integer dividing positive integers by 2ⁿ).',
        keyPoints: [
          'a << n shifts bits left by n -> equivalent to a × 2ⁿ (for non-overflowing positive ints). Example: 5 << 1 = 10.',
          'a >> n shifts bits right by n -> equivalent to integer a / 2ⁿ (for non-negative ints). Example: 5 >> 1 = 2.',
          'Do NOT shift by a negative count or shift count >= bit width of the type!'
        ]
      },
      learningObjectives: [
        'Trace 5 << 1 = 10 and 5 >> 1 = 2 at the 4-bit binary level.',
        'Compute a << n and a >> n for multi-bit shifts like 3 << 3 (= 24) and 20 >> 2 (= 5).',
        'Avoid invalid negative or oversized shift counts.'
      ],
      terminology: [
        { term: 'Left Shift (<<)', definition: 'Pushes bits left, fills empty right slots with 0s; doubles for each shift by 1.' },
        { term: 'Right Shift (>>)', definition: 'Pushes bits right, drops rightmost bits; halves (integer division) for each shift by 1.' }
      ],
      explanation: `In base 10, adding a zero multiplies by 10 (\`5\` → \`50\`). In base 2 (binary), sliding left adds a \`0\` and **multiplies by 2**!

### 1. Left Shift (\`5 << 1\`)
- Start with \`5\` = \`0000 0101\`
- Slide every bit **1 spot LEFT**, filling empty right slot with \`0\`:
  \`0000 1010\` = **\`10\`**! (\`5 × 2¹ = 10\`)
- \`5 << 2\` = \`5 × 2²\` = \`5 × 4\` = **\`20\`**!

### 2. Right Shift (\`5 >> 1\`)
- Start with \`5\` = \`0000 0101\`
- Slide every bit **1 spot RIGHT** (the rightmost \`1\` falls off the edge!):
  \`0000 0010\` = **\`2\`**! (\`5 / 2¹ = 2\`)
- \`20 >> 2\` = \`20 / 2²\` = \`20 / 4\` = **\`5\`**!

### 3. Watch Out: Shift Operators Don't Modify \`a\` Unless You Use \`<<=\` or \`>>=\`
- \`a << 1;\` computes \`10\`, leaving \`a\` as \`5\`.
- \`a <<= 1;\` shifts AND saves \`10\` back into \`a\`!`,
      realLifeExample:
        'Colors in RGB hex (`0xFF8040`) pack Red in bits 16–23, Green in 8–15, Blue in 0–7. Games unpack Red instantly with `(color >> 16) & 0xFF`!',
      visualDemo: {
        visualType: 'memory-boxes',
        title: '5 (0101) Shifted Left (<< 1) & Right (>> 1)',
        caption: 'Watch bits slide across positions.',
        steps: [
          { label: 'Start: 5', detail: '0 1 0 1' },
          { label: 'Left Shift 5 << 1', detail: '1 0 1 0 -> 10 (5 × 2)' },
          { label: 'Right Shift 5 >> 1', detail: '0 0 1 0 -> 2 (5 / 2, lowest 1 dropped)' }
        ]
      },
      gameConfig: {
        mode: 'matching',
        title: 'Match Bitwise Shifts to Their Exact Answers',
        instructions: 'Pair each shift expression with its resulting integer value.',
        pairs: [
          { id: 'shf1', left: '5 << 1', right: '10 (5 × 2)', explanation: 'Shifting bits 1 step left multiplies by 2.' },
          { id: 'shf2', left: '5 >> 1', right: '2 (5 / 2)', explanation: 'Shifting bits 1 step right divides by 2.' },
          { id: 'shf3', left: '3 << 3', right: '24 (3 × 8)', explanation: 'Shifting left 3 times multiplies by 2³ = 8.' },
          { id: 'shf4', left: '40 >> 3', right: '5 (40 / 8)', explanation: 'Shifting right 3 times divides by 8.' }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int a = 5; // 0101
    printf("5 << 1 = %d\\n", a << 1); // 1010 = 10
    printf("5 << 2 = %d\\n", a << 2); // 10100 = 20
    printf("5 >> 1 = %d\\n", a >> 1); // 0010 = 2
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'printf("5 << 1 = %d\\n", a << 1);', explanation: 'Shifts 0101 left by 1 -> 1010 (10).' },
        { line: 'printf("5 >> 1 = %d\\n", a >> 1);', explanation: 'Shifts 0101 right by 1 -> 0010 (2).' }
      ],
      expectedOutput: '5 << 1 = 10\n5 << 2 = 20\n5 >> 1 = 2',
      codingLab: {
        title: 'Multiply & Divide Without * or / Using Shifts!',
        challenge:
          'Given `int n = 6;`, compute `times8` (`6 × 8` using `<< 3`) and `div2` (`6 / 2` using `>> 1`). Print `6*8 = 48 | 6/2 = 3`.',
        starterCode: `#include <stdio.h>

int main() {
    int n = 6;
    int times8 = 0; // Use <<
    int div2 = 0;   // Use >>

    printf("6*8 = %d | 6/2 = %d\\n", times8, div2);
    return 0;
}`,
        expectedOutput: '6*8 = 48 | 6/2 = 3',
        validationKeywords: ['<<', '>>'],
        hints: [
          'Since 8 = 2³, write n << 3.',
          'Since 2 = 2¹, write n >> 1.'
        ]
      },
      practiceQuestions: [
        {
          id: 'u2-t3-s5-q1',
          difficulty: 'Easy',
          question: 'What is 7 << 1 in C?',
          options: ['3', '8', '14', '21'],
          correctIndex: 2,
          hint: '<< 1 multiplies by 2¹ = 2.',
          explanation: '0111 << 1 becomes 1110 = 14.'
        },
        {
          id: 'u2-t3-s5-q2',
          difficulty: 'Medium',
          question: 'What is 19 >> 2 in C?',
          options: ['9', '4', '76', '5'],
          correctIndex: 1,
          hint: '>> 2 integer-divides by 2² = 4.',
          explanation: '19 / 4 = 4 (in binary: 10011 >> 2 drops 11, leaving 100 = 4).'
        },
        {
          id: 'u2-t3-s5-q3',
          difficulty: 'Difficult',
          question: 'Which statement describes 1 << n for n from 0 to 30 on a 32-bit int?',
          options: ['Computes 2ⁿ (powers of 2)', 'Computes n²', 'Divides 1 by n', 'Flips bit n to 0'],
          correctIndex: 0,
          hint: 'Shifting 1 left by n puts the 1 bit in the 2ⁿ column!',
          explanation: '1 << 0 = 1, 1 << 1 = 2, 1 << 2 = 4, 1 << 3 = 8 — super-fast power of 2 mask!'
        }
      ],
      pointsToRemember: [
        'Left shift a << n multiplies positive a by 2ⁿ.',
        'Right shift a >> n integer-divides non-negative a by 2ⁿ.',
        'Shifts do not mutate the variable unless you write <<= or >>=.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 3 • STAGE 6: Bitwise vs Logical Showdown & Unit-II Lab
  // =========================================================================
  {
    id: 'c-u2-t3-s6',
    topicId: 'c-u2-t3',
    unitId: 'c-unit-2',
    courseId: 'c',
    stageNumber: 6,
    title: 'Bitwise (&, |) vs Logical (&&, ||) Showdown',
    subtitle: 'Why Writing & Instead of && Causes Shocking Bugs in Real C Code',
    passingScorePercent: 60,
    xpReward: 120,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Why Did `1 & 2` Return `0` When `1 && 2` Returned `1`?!',
        scenario:
          'This classic interview question catches even college seniors! `int a = 1, b = 2;` — why is `a && b` equal to `1` (True), while `a & b` equals **`0` (False)**?!',
        hookQuestion: 'Look at the binary bits of `1` (`01`) and `2` (`10`) — what happens when you compare them with `&` vs `&&`?',
        missionGoal:
          'Never confuse & with && or | with || again, and test both safely in one clean comparison lab.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-II • Logical vs Bitwise Comparison (Pages 4–9)',
        definition:
          'Logical && and || treat non-zero values as True and return strictly 1 or 0 (with short-circuiting). Bitwise & and | operate column-by-column on binary bits and ALWAYS evaluate both sides.',
        keyPoints: [
          '1 (01) & 2 (10) = 00 = 0, because NO bit position has a 1 in both numbers!',
          '1 && 2 = 1, because both 1 and 2 are non-zero (True).',
          'Bitwise & and | NEVER short-circuit; && and || DO short-circuit.'
        ]
      },
      learningObjectives: [
        'Contrast & vs && and | vs || across truth values, short-circuiting, and return values.',
        'Use 1 & 2 == 0 vs 1 && 2 == 1 cleanly in viva / interviews.'
      ],
      terminology: [
        { term: 'Bitwise vs Logical Trap', definition: 'Accidentally typing single & or | inside an if() condition instead of && or ||.' }
      ],
      explanation: `This is one of the **most famous viva questions** in C:

### Let's Compare \`a = 1\` (\`0001\`) and \`b = 2\` (\`0010\`)
1. **\`a && b\` (Logical AND)**:
   - \`1\` is non-zero (True) AND \`2\` is non-zero (True) → result is **\`1\`**!
2. **\`a & b\` (Bitwise AND)**:
   - Compare \`0001\` and \`0010\` bit by bit:
     - Bit 0: \`1 & 0 = 0\`
     - Bit 1: \`0 & 1 = 0\`
   - Result is \`0000\` = **\`0\`**!

### Quick Comparison Chart
- **Values used**: Logical checks Zero vs Non-Zero; Bitwise inspects individual bits.
- **Short-circuiting**: Logical YES; Bitwise NO (always evaluates both sides).
- **Float allowed?**: Logical YES (\`1.5 && 2.5 = 1\`); Bitwise NO (Compile Error!).`,
      realLifeExample:
        'Imagine checking if BOTH flags exist: writing if (hasKey & hasTicket) where hasKey=1 and hasTicket=2 evaluates to 0 (locked out!), whereas hasKey && hasTicket gives 1!',
      comparisonTables: [
        {
          title: 'Bitwise (&, |) vs Logical (&&, ||)',
          headers: ['Feature', 'Logical (&&, ||)', 'Bitwise (&, |)'],
          rows: [
            ['Operates on', 'Whole truth values (0 vs non-zero)', 'Individual binary bits'],
            ['1 & 2 vs 1 && 2', '1 && 2 = 1', '1 & 2 = 0'],
            ['Short-circuits?', 'Yes', 'No (always checks both)'],
            ['Works on float?', 'Yes', 'No (Integers only!)']
          ]
        }
      ],
      visualDemo: {
        visualType: 'memory-boxes',
        title: '1 (0001) & 2 (0010) = 0 vs 1 && 2 = 1',
        caption: 'Opposite answers for single vs double ampersand.',
        steps: [
          { label: 'Bitwise 1 & 2', detail: '0001 & 0010 -> no matching 1-bits -> 0.' },
          { label: 'Logical 1 && 2', detail: 'Non-zero AND non-zero -> 1.' }
        ]
      },
      gameConfig: {
        mode: 'predict-output',
        title: 'Bitwise vs Logical Viva Challenge',
        instructions: 'Carefully check whether the code uses &/| or &&/||!',
        challenges: [
          {
            id: 'shd-1',
            prompt: 'Classic viva trick with a=1, b=2:',
            code: 'int a = 1, b = 2;\nprintf("%d %d", a & b, a && b);',
            options: ['1 1', '0 1', '0 0', '2 1'],
            correctIndex: 1,
            explanation: '0001 & 0010 = 0, while 1 && 2 (both non-zero) = 1.'
          },
          {
            id: 'shd-2',
            prompt: 'Which side executes ++y?',
            code: 'int x = 0, y = 4;\nint r = (x & ++y);\nprintf("%d %d", r, y);',
            options: ['0 4', '0 5', '4 5', '1 5'],
            correctIndex: 1,
            explanation: 'Bitwise & NEVER short-circuits! So ++y STILL runs (y becomes 5), and 0 & 5 = 0.'
          },
          {
            id: 'shd-3',
            prompt: 'What happens with floats on | vs ||?',
            code: 'float f = 1.5;\nprintf("%d", f || 0);',
            options: ['Compile Error', '1', '0', '1.5'],
            correctIndex: 1,
            explanation: 'Logical || works on floats (1.5 is non-zero -> True -> 1). Only Bitwise | rejects floats!'
          }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int a = 1, b = 2;
    printf("Bitwise 1 & 2  = %d\\n", a & b);
    printf("Logical 1 && 2 = %d\\n", a && b);
    printf("Bitwise 1 | 2  = %d\\n", a | b);
    printf("Logical 1 || 2 = %d\\n", a || b);
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'printf("Bitwise 1 & 2  = %d\\n", a & b);', explanation: '0001 & 0010 has zero overlapping 1-bits -> 0.' },
        { line: 'printf("Bitwise 1 | 2  = %d\\n", a | b);', explanation: '0001 | 0010 = 0011 -> prints 3 (whereas 1 || 2 prints 1)!' }
      ],
      expectedOutput: 'Bitwise 1 & 2  = 0\nLogical 1 && 2 = 1\nBitwise 1 | 2  = 3\nLogical 1 || 2 = 1',
      codingLab: {
        title: 'Prove Logical vs Bitwise Side-by-Side',
        challenge:
          'Given `int x = 4, y = 2;`, compute `bitAnd = x & y`, `logAnd = x && y`, `bitOr = x | y`, and `logOr = x || y`. Print `0 1 6 1`.',
        starterCode: `#include <stdio.h>

int main() {
    int x = 4, y = 2;
    int bitAnd = 0, logAnd = 0, bitOr = 0, logOr = 0;

    // Fill all four

    printf("%d %d %d %d\\n", bitAnd, logAnd, bitOr, logOr);
    return 0;
}`,
        expectedOutput: '0 1 6 1',
        validationKeywords: ['&', '&&', '|', '||'],
        hints: [
          '4 (0100) & 2 (0010) = 0; 4 && 2 = 1.',
          '4 (0100) | 2 (0010) = 0110 (6); 4 || 2 = 1.'
        ]
      },
      practiceQuestions: [
        {
          id: 'u2-t3-s6-q1',
          difficulty: 'Easy',
          question: 'What is 1 | 2 in C (binary 01 | 10)?',
          options: ['1', '2', '3', '0'],
          correctIndex: 2,
          hint: 'Combine binary 01 and 10 column-by-column.',
          explanation: '01 | 10 = 11 in binary, which is 3!'
        },
        {
          id: 'u2-t3-s6-q2',
          difficulty: 'Medium',
          question: 'Which statement accurately separates & from &&?',
          options: [
            '& works on floats, && works only on ints',
            '&& short-circuits and returns 0 or 1; & works bit-by-bit and evaluates both sides',
            'They always produce identical numbers',
            '& has higher precedence than ()'
          ],
          correctIndex: 1,
          hint: 'Think of short-circuiting and binary bit operations.',
          explanation: '&& treats non-zero as true, short-circuits, and returns 1 or 0. & computes bit-by-bit without short-circuiting.'
        },
        {
          id: 'u2-t3-s6-q3',
          difficulty: 'Difficult',
          question: 'Using XOR (^), how can you check if two integers a and b are equal without ==?',
          options: ['(a & b) == 0', '(a ^ b) == 0', '(a | b) == 0', '~(a ^ b) == 0'],
          correctIndex: 1,
          hint: 'XOR gives 1 when bits DIFFER, and 0 when bits MATCH!',
          explanation: 'Every identical bit gives 0 in XOR, so a ^ b is 0 if and only if a and b have identical bits (a == b)!'
        }
      ],
      pointsToRemember: [
        '1 & 2 = 0 while 1 && 2 = 1; 1 | 2 = 3 while 1 || 2 = 1.',
        '&& and || short-circuit; & and | never do.',
        'Bitwise operators work only on integers.'
      ]
    }
  }
];
