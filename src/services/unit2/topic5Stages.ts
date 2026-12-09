import { Stage } from '@/types';

const NOW = '2026-12-09T00:00:00Z';

export const topic5Stages: Stage[] = [
  // =========================================================================
  // TOPIC 5 • STAGE 1: Algebraic Expressions -> Valid C Expressions (Pages 10–11)
  // =========================================================================
  {
    id: 'c-u2-t5-s1',
    topicId: 'c-u2-t5',
    unitId: 'c-unit-2',
    courseId: 'c',
    stageNumber: 1,
    title: 'Algebraic Formulas to C Expressions',
    subtitle: 'Turning Textbook Math (ab - c, 3x² + 2x + 1, Fractions) Into Valid C Code',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Why Can’t C Understand `ab - c` or `3x^2`?!',
        scenario:
          'In algebra class, writing `ab` means `a` times `b`, and writing `x^2` means `x` squared. Type those straight into C and C either throws an error or silently computes XOR instead of squaring!',
        hookQuestion: 'How do you translate `ab - c`, `(m + n)(x + y)`, and `3x² + 2x + 1` into valid C?',
        missionGoal:
          'Master the 4 rules for converting any algebraic formula from FCP Unit-II (Pages 10–11) into exact C syntax.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-II • Section 2.2: Arithmetic Expressions (Pages 10–11)',
        definition:
          'An arithmetic expression is a combination of variables, constants, and operators arranged as per C syntax. Algebraic formulas must make every multiplication explicit with * and use explicit groupings ( ) for numerators and denominators.',
        keyPoints: [
          'Never skip the multiplication sign: ab -> a * b, (m+n)(x+y) -> (m + n) * (x + y).',
          'C has NO exponent operator (^ means Bitwise XOR!): write x * x or pow(x, 2).',
          'Wrap numerators and denominators in parentheses: (a + b) / (c + d), NOT a + b / c + d!'
        ],
        accuracyNote:
          'FCP PDF Page 11 Printing Typo Fix: The table prints "3*x*x+2*x 1" missing the + sign before 1. The mathematically accurate C expression is 3*x*x + 2*x + 1.'
      },
      learningObjectives: [
        'Translate all 5 textbook algebraic expressions from Page 11 into exact C code.',
        'Replace implicit multiplication (xy) and exponents (x²) cleanly with * and () in C.',
        'Protect multi-term fractions using parentheses around top and bottom.'
      ],
      terminology: [
        { term: 'Explicit Multiplication', definition: 'Always writing * between variables or parentheses, like a * b and (m + n) * (x + y).' },
        { term: 'Fraction Parentheses', definition: 'Grouping numerator and denominator as (num) / (den) because / beats + and -.' }
      ],
      explanation: `In school math you take shortcuts like leaving out multiply signs or stacking fractions vertically. C types everything on **one flat line**, so follow these **3 Translation Rules**:

### Rule 1: Never Hide Multiplication (\`*\`)
- Algebra: \`ab - c\` → C: **\`a * b - c\`** (otherwise C thinks \`ab\` is a single variable named \`ab\`!)
- Algebra: \`(m + n)(x + y)\` → C: **\`(m + n) * (x + y)\`** (never omit \`*\` between parentheses!)

### Rule 2: Never Use \`^\` for Powers!
- Algebra: \`3x² + 2x + 1\` → C: **\`3 * x * x + 2 * x + 1\`** (or \`3 * pow(x, 2) + 2 * x + 1\`). Remember \`^\` is XOR in C!

### Rule 3: Always Box Top & Bottom of Fractions
- Algebra: \`(a + b) / (c + d)\` written stacked → On one line in C, writing \`a + b / c + d\` only divides \`b / c\`! Always write **\`(a + b) / (c + d)\`**.
- Notice from PDF Page 11: \`ab / c\` cleanly becomes \`a * b / c\`, and \`x / y + c\` stays \`x / y + c\`.`,
      realLifeExample:
        'Simple Interest formula SI = PNR / 100 becomes si = (p * n * r) / 100.0; — making multiplication explicit and keeping decimal division!',
      comparisonTables: [
        {
          title: 'FCP Unit-II (Page 11) Algebra -> C Translation Table',
          headers: ['Algebraic Expression', 'Valid C Expression', 'Why?'],
          rows: [
            ['a × b - c', 'a * b - c', 'Uses * instead of ×'],
            ['(m + n)(x + y)', '(m + n) * (x + y)', 'Explicit * between brackets'],
            ['ab / c', 'a * b / c', 'Separate a and b with *'],
            ['3x² + 2x + 1', '3 * x * x + 2 * x + 1', 'No ^ power operator; fixed PDF +1'],
            ['(x / y) + c', 'x / y + c', '/ already runs before +']
          ]
        }
      ],
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'Why Parentheses Matter in Fractions',
        caption: 'Compare (a + b) / (c + d) vs a + b / c + d.',
        steps: [
          { label: 'Wrong: a + b / c + d', detail: 'Only divides b / c, leaving a and d outside division!' },
          { label: 'Right: (a + b) / (c + d)', detail: 'Adds top first, adds bottom first, then divides!' }
        ]
      },
      gameConfig: {
        mode: 'matching',
        title: 'Algebra-to-C Translator Match',
        instructions: 'Pair each textbook algebraic formula with its exact valid C expression.',
        pairs: [
          { id: 'alg1', left: 'ab - c', right: 'a * b - c', explanation: 'Uses explicit * instead of implied multiplication.' },
          { id: 'alg2', left: '(m + n)(x + y)', right: '(m + n) * (x + y)', explanation: 'Requires * between adjacent parentheses.' },
          { id: 'alg3', left: '3x² + 2x + 1', right: '3 * x * x + 2 * x + 1', explanation: 'C has no ^ exponent operator!' },
          { id: 'alg4', left: '(a + b) / (c + d)', right: '(a + b) / (c + d)', explanation: 'Protects numerator and denominator Sums before division.' }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int a = 6, b = 4, c = 2, x = 3;

    printf("a*b - c         = %d\\n", a * b - c);
    printf("a*b / c         = %d\\n", a * b / c);
    printf("3x^2 + 2x + 1   = %d\\n", 3 * x * x + 2 * x + 1);
    printf("(a+b)/(c+x)     = %.2f\\n", (float)(a + b) / (c + x));
    return 0;
}`,
      lineByLineExplanation: [
        { line: '3 * x * x + 2 * x + 1', explanation: 'Computes 3*(9) + 2*(3) + 1 = 27 + 6 + 1 = 34 cleanly without ^.' },
        { line: '(float)(a + b) / (c + x)', explanation: 'Groups top (10) and bottom (5) before dividing -> 2.00.' }
      ],
      expectedOutput: 'a*b - c         = 22\na*b / c         = 12\n3x^2 + 2x + 1   = 34\n(a+b)/(c+x)     = 2.00',
      codingLab: {
        title: 'Translate Compound Algebra Into Live C',
        challenge:
          'Compute Fahrenheit from Celsius using `F = (9.0 / 5.0) * C + 32` for `C = 25`, AND compute `y = 3*x*x + 2*x + 1` for `x = 2`. Print `F = 77.0 | y = 17`.',
        starterCode: `#include <stdio.h>

int main() {
    float C = 25.0;
    int x = 2;
    float F = 0.0; // Translate (9.0 / 5.0) * C + 32
    int y = 0;     // Translate 3x^2 + 2x + 1

    printf("F = %.1f | y = %d\\n", F, y);
    return 0;
}`,
        expectedOutput: 'F = 77.0 | y = 17',
        validationKeywords: ['*', '+'],
        hints: [
          'F = (9.0 / 5.0) * C + 32;',
          'y = 3 * x * x + 2 * x + 1;'
        ]
      },
      practiceQuestions: [
        {
          id: 'u2-t5-s1-q1',
          difficulty: 'Easy',
          question: 'Which is the valid C translation of the algebraic expression (a + b)(a - b)?',
          options: ['(a + b)(a - b)', '(a + b) * (a - b)', 'a + b * a - b', '(a + b) x (a - b)'],
          correctIndex: 1,
          hint: 'C never assumes multiplication between two sets of parentheses.',
          explanation: 'You must write explicit * between (a + b) and (a - b).'
        },
        {
          id: 'u2-t5-s1-q2',
          difficulty: 'Medium',
          question: 'Why is 3*x^2 + 1 WRONG for writing 3x² + 1 in C?',
          options: [
            'x cannot appear before ^',
            '^ means Bitwise XOR in C, NOT square/exponent!',
            '3 cannot multiply x',
            '+ cannot follow ^'
          ],
          correctIndex: 1,
          hint: 'Think back to Topic 3 Bitwise operators!',
          explanation: 'C has no exponent operator; ^ performs Bitwise XOR. Write 3*x*x + 1 or 3*pow(x, 2) + 1.'
        },
        {
          id: 'u2-t5-s1-q3',
          difficulty: 'Difficult',
          question: 'Which C expression faithfully translates the fraction (m + n) / (p + q) when all variables are float?',
          options: ['m + n / p + q', '(m + n) / p + q', '(m + n) / (p + q)', 'm + n / (p + q)'],
          correctIndex: 2,
          hint: 'Without parentheses around BOTH sides, / grabs only adjacent variables.',
          explanation: '(m + n) / (p + q) computes the numerator sum and denominator sum before dividing.'
        }
      ],
      pointsToRemember: [
        'Always write explicit * (never ab or (m+n)(x+y)).',
        'Use x*x or pow(x, n) for powers — NEVER ^.',
        'Always wrap numerators & denominators in ( ) for single-line C fractions.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 5 • STAGE 2: Evaluation + Infix, Prefix & Postfix Expressions (Pages 11–13)
  // =========================================================================
  {
    id: 'c-u2-t5-s2',
    topicId: 'c-u2-t5',
    unitId: 'c-unit-2',
    courseId: 'c',
    stageNumber: 2,
    title: 'Expression Evaluation & Infix / Prefix / Postfix',
    subtitle: 'Tracing `x = a-b/3+c*2-1` (Pages 11–12) & Understanding Stack Notations',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Same Numbers a=9, b=12, c=3 — Three Totally Different Answers!',
        scenario:
          'FCP Unit-II (Pages 11–12) runs three nearly identical expressions with `a=9, b=12, c=3` — producing **10**, **7**, and **4** just by moving parentheses! Plus, how do compilers read formulas using **Infix, Prefix, and Postfix**?',
        hookQuestion: 'In `3 + 4 * 2`, what do `+ 3 * 4 2` (Prefix) and `3 4 2 * +` (Postfix) mean?',
        missionGoal:
          'Trace all 3 textbook evaluation examples (x=10, y=7, z=4) and tell Infix, Prefix (Polish), and Postfix (RPN) apart cleanly.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-II • Section 2.3: Evaluation & Types of Expressions (Pages 11–13)',
        definition:
          'Expressions assign computed RHS values via `variable = expression;` and can be written in three ways depending on where the operator sits: Infix (between operands: A+B), Prefix/Polish (before operands: +AB), or Postfix/RPN (after operands: AB+).',
        keyPoints: [
          'C code uses Infix notation (3 + 4 * 2), which requires precedence rules or parentheses.',
          'Prefix (Polish): Operator BEFORE operands (+ 3 4). No parentheses needed!',
          'Postfix (Reverse Polish / RPN): Operator AFTER operands (3 4 +). Used directly by compilers and stack calculators!'
        ]
      },
      learningObjectives: [
        'Solve FCP Page 11–12 equations x=a-b/3+c*2-1, y=a-b/(3+c)*(2-1), and z=a-(b/(3+c)*2)-1.',
        'Convert simple expressions among Infix, Prefix, and Postfix notations.'
      ],
      terminology: [
        { term: 'Infix (A + B)', definition: 'Standard C notation where the operator sits between two operands.' },
        { term: 'Prefix / Polish (+ A B)', definition: 'Operator comes BEFORE its operands; needs no parentheses.' },
        { term: 'Postfix / RPN (A B +)', definition: 'Operator comes AFTER its operands; evaluated effortlessly using a stack.' }
      ],
      explanation: `Computers don't think with parentheses — under the hood, compilers convert your C **Infix** code into **Postfix** so a simple stack can compute it!

### 1. Textbook Evaluation Puzzle (a = 9, b = 12, c = 3 from Page 12)
- \`x = a - b / 3 + c * 2 - 1\`
  → \`9 - (12 / 3) + (3 * 2) - 1\` = \`9 - 4 + 6 - 1\` = **\`10\`**
- \`y = a - b / (3 + c) * (2 - 1)\`
  → \`9 - (12 / 6) * 1\` = \`9 - 2\` = **\`7\`**
- \`z = a - (b / (3 + c) * 2) - 1\`
  → \`9 - (12 / 6 * 2) - 1\` = \`9 - (2 * 2) - 1\` = \`9 - 4 - 1\` = **\`4\`**

### 2. Three Ways to Write Any Math Expression
Look at where the \`+\` sits for \`3 + 4\`:
1. **Infix** (In between): \`3 + 4\`
2. **Prefix / Polish** (Pre = Front): \`+ 3 4\`
3. **Postfix / Reverse Polish** (Post = Back): \`3 4 +\`

What about \`3 + 4 * 2\`? Multiplication binds \`4\` and \`2\` FIRST:
- Prefix: \`+ 3 * 4 2\`
- Postfix: \`3 4 2 * +\` (How stack solves it: push 3, push 4, push 2, see \`*\` -> \`4*2=8\`, see \`+\` -> \`3+8=11\`!)`,
      realLifeExample:
        'Scientific RPN calculators and Python/Java bytecode virtual machines actually execute Postfix instructions (`PUSH 3`, `PUSH 4`, `ADD`) internally!',
      comparisonTables: [
        {
          title: 'Infix vs Prefix vs Postfix Comparison',
          headers: ['Infix (Standard C)', 'Prefix (Polish)', 'Postfix (RPN / Stack)'],
          rows: [
            ['3 + 4', '+ 3 4', '3 4 +'],
            ['3 + 4 * 2', '+ 3 * 4 2', '3 4 2 * +'],
            ['(3 + 4) * 2', '* + 3 4 2', '3 4 + 2 *']
          ]
        }
      ],
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'How a Stack Evaluates Postfix: 3 4 2 * +',
        caption: 'No parentheses or precedence needed in Postfix!',
        steps: [
          { label: 'Read 3, 4, 2', detail: 'Push onto stack: [3, 4, 2]' },
          { label: 'See *', detail: 'Pop 4 & 2 -> 4 * 2 = 8 -> stack [3, 8]' },
          { label: 'See +', detail: 'Pop 3 & 8 -> 3 + 8 = 11 -> Answer 11!' }
        ]
      },
      gameConfig: {
        mode: 'classify',
        title: 'Classify Expression Notations: Infix, Prefix, or Postfix?',
        instructions: 'Sort each expression by where its operators sit.',
        buckets: [
          { id: 'infix', label: 'Infix (Between)' },
          { id: 'prefix', label: 'Prefix (Before)' },
          { id: 'postfix', label: 'Postfix (After)' }
        ],
        classifyItems: [
          { id: 'n1', prompt: 'A + B * C', correctBucketId: 'infix', explanation: 'Operators sit between operands.' },
          { id: 'n2', prompt: '+ A * B C', correctBucketId: 'prefix', explanation: 'Operators come before their operands (Polish notation).' },
          { id: 'n3', prompt: 'A B C * +', correctBucketId: 'postfix', explanation: 'Operators come after their operands (RPN).' },
          { id: 'n4', prompt: '* + 5 2 4', correctBucketId: 'prefix', explanation: 'Prefix places * and + in front of numbers.' },
          { id: 'n5', prompt: '5 2 + 4 *', correctBucketId: 'postfix', explanation: 'Postfix places + after 5,2 and * after 4.' },
          { id: 'n6', prompt: '(x - y) / z', correctBucketId: 'infix', explanation: 'Standard C expression with operators in the middle.' }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int a = 9, b = 12, c = 3;

    int x = a - b / 3 + c * 2 - 1;
    int y = a - b / (3 + c) * (2 - 1);
    int z = a - (b / (3 + c) * 2) - 1;

    printf("x=%d | y=%d | z=%d\\n", x, y, z);
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'int x = a - b / 3 + c * 2 - 1;', explanation: '9 - 4 + 6 - 1 = 10.' },
        { line: 'int y = a - b / (3 + c) * (2 - 1);', explanation: '9 - (12 / 6) * 1 = 7.' },
        { line: 'int z = a - (b / (3 + c) * 2) - 1;', explanation: '9 - (2 * 2) - 1 = 4.' }
      ],
      expectedOutput: 'x=10 | y=7 | z=4',
      codingLab: {
        title: 'Test Parenthesis Impact on Textbook Formula',
        challenge:
          'Verify all 3 textbook expressions for `a=9, b=12, c=3` and also compute `w = (a - b) / 3 + c * 2` (`(9-12)/3 + 6 = 5`). Print `10 7 4 5`.',
        starterCode: `#include <stdio.h>

int main() {
    int a = 9, b = 12, c = 3;
    int x = a - b / 3 + c * 2 - 1;
    int y = a - b / (3 + c) * (2 - 1);
    int z = a - (b / (3 + c) * 2) - 1;
    int w = 0; // Write (a - b) / 3 + c * 2

    printf("%d %d %d %d\\n", x, y, z, w);
    return 0;
}`,
        expectedOutput: '10 7 4 5',
        validationKeywords: ['(', ')', '/', '*'],
        hints: [
          'Replace 0 with (a - b) / 3 + c * 2;'
        ]
      },
      practiceQuestions: [
        {
          id: 'u2-t5-s2-q1',
          difficulty: 'Easy',
          question: 'Which notation places the operator AFTER both operands (e.g., 3 4 +)?',
          options: ['Infix', 'Prefix (Polish)', 'Postfix (Reverse Polish / RPN)', 'Binary'],
          correctIndex: 2,
          hint: 'Post = After!',
          explanation: 'Postfix (Reverse Polish Notation) puts operators after operands so stack machines can evaluate them without parentheses.'
        },
        {
          id: 'u2-t5-s2-q2',
          difficulty: 'Medium',
          question: 'Convert the Infix expression (3 + 4) * 2 to Postfix:',
          options: ['3 4 2 * +', '3 4 + 2 *', '* + 3 4 2', '3 + 4 2 *'],
          correctIndex: 1,
          hint: 'Do 3 + 4 first -> 3 4 +, then multiply by 2 -> put * at the end.',
          explanation: '(3 + 4) becomes (3 4 +), then multiplying by 2 appends 2 * -> 3 4 + 2 *.'
        },
        {
          id: 'u2-t5-s2-q3',
          difficulty: 'Difficult',
          question: 'Using stack evaluation, what is the value of the Postfix expression: 5 1 2 + 4 * + ?',
          options: ['12', '17', '28', '11'],
          correctIndex: 1,
          hint: 'Work left-to-right: 1 + 2 = 3, then 3 * 4 = 12, then 5 + 12.',
          explanation: '1 2 + gives 3; 3 4 * gives 12; 5 12 + gives 17!'
        }
      ],
      pointsToRemember: [
        'Infix puts operator between operands; Prefix before; Postfix after.',
        'Parentheses always override normal operator precedence.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 5 • STAGE 3: Two-Pass Arithmetic Precedence & 6 Evaluation Rules (Pages 13–14)
  // =========================================================================
  {
    id: 'c-u2-t5-s3',
    topicId: 'c-u2-t5',
    unitId: 'c-unit-2',
    courseId: 'c',
    stageNumber: 3,
    title: 'Two-Pass Evaluation & The 6 Arithmetic Rules',
    subtitle: 'High Priority (*, /, %) First, Low Priority (+, -) Second — Left-to-Right',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Two Scans Solve Any Arithmetic Line!',
        scenario:
          'When there are NO parentheses, C evaluates arithmetic expressions in **two clean Left-to-Right passes** (FCP Unit-II Pages 13–14): Pass 1 handles **High Priority (`*`, `/`, `%`)**, Pass 2 handles **Low Priority (`+`, `-`)**!',
        hookQuestion: 'Trace `9 - 12 / 3 + 3 * 2 - 1` pass by pass: why does it equal `10`?',
        missionGoal:
          'Master High vs Low arithmetic priority, two-pass L-to-R evaluation, and all 6 textbook expression evaluation rules.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-II • Section 2.4: Precedence & Evaluation Rules (Pages 13–14)',
        definition:
          'Arithmetic operators without parentheses follow two priority levels evaluated Left-to-Right: High priority (*, /, %) in Pass 1, and Low priority (+, -) in Pass 2. Parenthesized sub-expressions are evaluated innermost first.',
        keyPoints: [
          'High priority: *, /, % (all tie with each other, solved Left-to-Right in Pass 1).',
          'Low priority: +, - (both tie with each other, solved Left-to-Right in Pass 2).',
          '6 Textbook Rules (Page 14): (1) Brackets first, (2) Priority rule picks highest operator, (3) Associativity solves ties, (4) Innermost () first in nested brackets, (5) Adjacent independent () evaluate Left-to-Right, (6) Evaluate right side before storing.'
        ],
        accuracyNote:
          'FCP PDF Page 13 Typo Note: The bullet for Low Priority omits "-" ("Low priority +") due to print cut-off — both + and - share Low Priority!'
      },
      learningObjectives: [
        'Perform Pass 1 (*, /, %) and Pass 2 (+, -) cleanly on 9 - 12/3 + 3*2 - 1 = 10.',
        'Apply all 6 expression evaluation rules (especially nested and adjacent parentheses).'
      ],
      terminology: [
        { term: 'High vs Low Arithmetic Priority', definition: 'High: *, /, % | Low: +, -. All same-priority operators run Left-to-Right.' },
        { term: 'Innermost Parentheses Rule', definition: 'In ((2 + 3) * 4), C always solves inside (2 + 3) before touching * 4.' }
      ],
      explanation: `Follow **FCP Page 13's Two-Pass Machine** on \`9 - 12 / 3 + 3 * 2 - 1\`:

### Pass 1 — Scan Left-to-Right for High Priority (\`*\`, \`/\`, \`%\`)
1. First high operator found: \`12 / 3\` → **\`4\`**. Expression becomes: \`9 - 4 + 3 * 2 - 1\`
2. Next high operator found: \`3 * 2\` → **\`6\`**. Expression becomes: \`9 - 4 + 6 - 1\`

### Pass 2 — Scan Left-to-Right for Low Priority (\`+\`, \`-\`)
1. First low operator: \`9 - 4\` → **\`5\`**. Expression becomes: \`5 + 6 - 1\`
2. Next low operator: \`5 + 6\` → **\`11\`**. Expression becomes: \`11 - 1\`
3. Final step: \`11 - 1\` → **\`10\`**!

### Don't Miss Nested \`()\` (Rule 4 & Rule 5)
- **Nested** \`( (1 + 2) * 3 )\`: solve innermost \`(1 + 2) = 3\` first → \`3 * 3 = 9\`.
- **Adjacent** \`(2 + 3) * (4 + 1)\`: solve left bracket \`(2 + 3) = 5\`, then right bracket \`(4 + 1) = 5\`, then \`5 * 5 = 25\`.`,
      realLifeExample:
        'Why is 10 + 5 * 2 equal to 20 instead of 30? Because * sits in Pass 1 (5 * 2 = 10) BEFORE Pass 2 adds 10 + 10 = 20!',
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'Two-Pass Tree for 9 - 12 / 3 + 3 * 2 - 1',
        caption: 'Pass 1 clears * / %, Pass 2 clears + -.',
        steps: [
          { label: 'Pass 1a: 12 / 3 -> 4', detail: '9 - 4 + 3 * 2 - 1' },
          { label: 'Pass 1b: 3 * 2 -> 6', detail: '9 - 4 + 6 - 1' },
          { label: 'Pass 2a: 9 - 4 -> 5', detail: '5 + 6 - 1' },
          { label: 'Pass 2b: 5 + 6 -> 11', detail: '11 - 1 -> Final = 10' }
        ]
      },
      gameConfig: {
        mode: 'sequence',
        title: 'Step Through Pass 1 & Pass 2 for 9 - 12 / 3 + 3 * 2 - 1',
        instructions: 'Drop the 5 exact calculation steps in the order C executes them!',
        sequenceItems: [
          { id: 'tp1', label: 'Step 1 (Pass 1): 12 / 3 = 4', detail: 'First High-Priority (* / %) op from left.' },
          { id: 'tp2', label: 'Step 2 (Pass 1): 3 * 2 = 6', detail: 'Second High-Priority op from left.' },
          { id: 'tp3', label: 'Step 3 (Pass 2): 9 - 4 = 5', detail: 'First Low-Priority (+ -) op from left.' },
          { id: 'tp4', label: 'Step 4 (Pass 2): 5 + 6 = 11', detail: 'Next Low-Priority op from left.' },
          { id: 'tp5', label: 'Step 5 (Pass 2): 11 - 1 = 10', detail: 'Final answer is 10!' }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int ans1 = 9 - 12 / 3 + 3 * 2 - 1;
    int ans2 = 10 + 5 * 2;
    int ans3 = (10 + 5) * 2;

    printf("ans1=%d | ans2=%d | ans3=%d\\n", ans1, ans2, ans3);
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'int ans1 = 9 - 12 / 3 + 3 * 2 - 1;', explanation: 'Pass 1 runs / and * -> Pass 2 runs - + - -> prints 10.' },
        { line: 'int ans2 = 10 + 5 * 2;', explanation: 'Multiplication beats addition -> 10 + 10 = 20.' },
        { line: 'int ans3 = (10 + 5) * 2;', explanation: 'Parentheses force addition first -> 15 * 2 = 30.' }
      ],
      expectedOutput: 'ans1=10 | ans2=20 | ans3=30',
      codingLab: {
        title: 'Practice Pass 1 & Pass 2 + Parentheses',
        challenge:
          'Verify `r1 = 20 - 12 / 4 * 2 + 1` (equals `15`) and wrap parentheses in `r2 = (20 - 12) / (4 * 2) + 1` (equals `2`). Print `r1=15 | r2=2`.',
        starterCode: `#include <stdio.h>

int main() {
    int r1 = 20 - 12 / 4 * 2 + 1;
    int r2 = 0; // Add parentheses: (20 - 12) / (4 * 2) + 1

    printf("r1=%d | r2=%d\\n", r1, r2);
    return 0;
}`,
        expectedOutput: 'r1=15 | r2=2',
        validationKeywords: ['(', ')', '/', '*'],
        hints: [
          'Check r1: Pass 1 computes 12/4=3, then 3*2=6 (L-to-R!). Pass 2 computes 20-6+1 = 15.',
          'Set r2 = (20 - 12) / (4 * 2) + 1;'
        ]
      },
      practiceQuestions: [
        {
          id: 'u2-t5-s3-q1',
          difficulty: 'Easy',
          question: 'Which operators belong to High Priority in C arithmetic?',
          options: ['+ and -', '*, /, and %', '= and +=', '< and >'],
          correctIndex: 1,
          hint: 'Pass 1 always clears Multiply, Divide, and Modulo.',
          explanation: '*, /, and % share High Priority; + and - share Low Priority.'
        },
        {
          id: 'u2-t5-s3-q2',
          difficulty: 'Medium',
          question: 'Evaluate 100 / 5 % 2 left-to-right:',
          options: ['100', '20', '0', '1'],
          correctIndex: 2,
          hint: '/ and % have EQUAL priority -> go Left-to-Right!',
          explanation: '(100 / 5) = 20, then 20 % 2 = 0! (Page 15 textbook example!)'
        },
        {
          id: 'u2-t5-s3-q3',
          difficulty: 'Difficult',
          question: 'What is the result of 8 / 4 * 2 + 10 % 3?',
          options: ['5', '2', '3', '1'],
          correctIndex: 0,
          hint: 'Pass 1 L-to-R: (8 / 4) * 2, and 10 % 3!',
          explanation: '8 / 4 = 2 -> 2 * 2 = 4 -> 10 % 3 = 1 -> 4 + 1 = 5.'
        }
      ],
      pointsToRemember: [
        'Pass 1 evaluates *, /, % Left-to-Right; Pass 2 evaluates +, - Left-to-Right.',
        'Parentheses always evaluate innermost first.',
        'Equal-priority operators (*, /, %) do NOT wait for each other — they simply run Left-to-Right!'
      ]
    }
  },

  // =========================================================================
  // TOPIC 5 • STAGE 4: Associativity, All 15 Precedence Levels & PUMA'S REBL TAC
  // =========================================================================
  {
    id: 'c-u2-t5-s4',
    topicId: 'c-u2-t5',
    unitId: 'c-unit-2',
    courseId: 'c',
    stageNumber: 4,
    title: '15 Precedence Levels, Associativity & PUMA\'S REBL TAC',
    subtitle: 'Never Forget C Operator Order Again with the Textbook\'s Secret Mnemonic',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'How Can Anyone Memorize ALL 15 Operator Levels?!',
        scenario:
          'Pages 15–18 of FCP Unit-II show a giant 15-level Operator Precedence table! Nobody memorizes 15 random rows by brute force — use the famous mnemonic **PUMA\'S REBL TAC** from Page 18!',
        hookQuestion: 'Which 3 groups in the 15-level table run **Right-to-Left** instead of Left-to-Right?',
        missionGoal:
          'Decode PUMA\'S REBL TAC, know Left-to-Right vs Right-to-Left associativity, and place ANY C operator in order.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-II • Section 2.5: Precedence, Associativity & PUMA\'S REBL TAC (Pages 15–18)',
        definition:
          'Operator Precedence decides WHICH operator runs first when different operators appear together. Associativity decides the direction (Left-to-Right or Right-to-Left) when operators of the SAME precedence tie.',
        keyPoints: [
          'Only THREE categories associate Right-to-Left (R -> L): Unary (++, --, !, ~, sizeof), Ternary (? :), and Assignment (=, +=, -=, ...). ALL others run Left-to-Right!',
          'Mnemonic "PUMA\'S REBL TAC" (from highest to lowest): P=Postfix/(), U=Unary, M=Multiplicative (* / %), A=Additive (+ -), S=Shift (<< >>), R=Relational (< <= > >=), E=Equality (== !=), B=Bitwise (& ^ |), L=Logical (&& ||), T=Ternary (? :), A=Assignment (= +=), C=Comma (,).',
          'Note: Arithmetic precedes Shift, Relational precedes Equality, AND Bitwise (&, ^, |) precedes Logical (&&, ||)!'
        ]
      },
      learningObjectives: [
        'Expand every letter of PUMA\'S REBL TAC from highest (Postfix) to lowest (Comma).',
        'Identify the 3 Right-to-Left associative groups (Unary, Ternary, Assignment).',
        'Evaluate chained assignments a = b = c = 5; using Right-to-Left associativity.'
      ],
      terminology: [
        { term: 'Precedence', definition: 'Priority rank (1 = highest, 15 = lowest) determining which operator executes first.' },
        { term: 'Associativity', definition: 'Tie-breaking direction (Left-to-Right or Right-to-Left) when two operators have equal precedence.' },
        { term: 'PUMA\'S REBL TAC', definition: 'Postfix, Unary, Mult, Add, Shift, Rel, Eq, Bitwise, Logical, Ternary, Assign, Comma.' }
      ],
      explanation: `Break down **PUMA'S REBL TAC** (Page 18) from Highest Priority (#1) to Lowest (#12 groups / 15 levels):

### Decode PUMA'S REBL TAC
- **P** — **Postfix** (\`()\`, \`[]\`, \`->\`, \`.\`, postfix \`a++\`/\`a--\`) [L -> R]
- **U** — **Unary** (prefix \`++a\`/\`--a\`, \`+\`, \`-\`, \`!\`, \`~\`, \`(type)\`, \`*\`, \`&\`, \`sizeof\`) [**R -> L**]
- **M** — **Multiplicative** (\`*\`, \`/\`, \`%\`) [L -> R]
- **A** — **Additive** (\`+\`, \`-\`) [L -> R]
- **S** — **Shift** (\`<<\`, \`>>\`) [L -> R]
- **R** — **Relational** (\`<\`, \`<=\`, \`>\`, \`>=\`) [L -> R]
- **E** — **Equality** (\`==\`, \`!=\`) [L -> R]
- **B** — **Bitwise** (\`&\` then \`^\` then \`|\`) [L -> R]
- **L** — **Logical** (\`&&\` then \`||\`) [L -> R]
- **T** — **Ternary** (\`? :\`) [**R -> L**]
- **A** — **Assignment** (\`=\`, \`+=\`, \`-=\`, \`*=\`, \`/=\`, \`%=\`, etc.) [**R -> L**]
- **C** — **Comma** (\`,\`) [L -> R]

### Super-Easy Rule for Associativity!
Almost EVERYTHING runs **Left-to-Right** except the three **"UTA"** groups:
1. **U**nary (\`!x\`, \`~x\`, prefix \`++x\`) → **Right-to-Left**
2. **T**ernary (\`? :\`) → **Right-to-Left**
3. **A**ssignment (\`a = b = 10;\` → sets \`b = 10\`, then \`a = b\`) → **Right-to-Left**!`,
      realLifeExample:
        'Why does a = b = c = 0; set all three variables to 0 in one line? Because = associates Right-to-Left: first c=0, then b=0, then a=0!',
      comparisonTables: [
        {
          title: 'Key Ranks & Associativity Summary',
          headers: ['Rank Group', 'Operators', 'Associativity'],
          rows: [
            ['P — Postfix (Top)', '() [] a++ a--', 'Left-to-Right'],
            ['U — Unary', '++a ! ~ & * sizeof', 'RIGHT-TO-LEFT'],
            ['M / A — Math', '* / % then + -', 'Left-to-Right'],
            ['S — Shift', '<< >>', 'Left-to-Right'],
            ['R / E — Compare', '< <= > >= then == !=', 'Left-to-Right'],
            ['B — Bitwise', '& then ^ then |', 'Left-to-Right'],
            ['L — Logical', '&& then ||', 'Left-to-Right'],
            ['T — Ternary', '? :', 'RIGHT-TO-LEFT'],
            ['A — Assignment', '= += -= *= /= %=', 'RIGHT-TO-LEFT'],
            ['C — Comma (Bottom)', ',', 'Left-to-Right']
          ]
        }
      ],
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'Right-to-Left Chained Assignment: a = b = c = 5',
        caption: 'Assignment associates R -> L.',
        steps: [
          { label: 'Step 1', detail: 'c = 5 stores 5 into c and hands back 5.' },
          { label: 'Step 2', detail: 'b = 5 stores 5 into b and hands back 5.' },
          { label: 'Step 3', detail: 'a = 5 stores 5 into a!' }
        ]
      },
      gameConfig: {
        mode: 'sequence',
        title: 'Order C Operators From Highest to Lowest Precedence',
        instructions: 'Drop the 5 operator groups in exact PUMA\'S REBL TAC order (Highest at #1, Lowest at #5).',
        sequenceItems: [
          { id: 'pr1', label: 'Unary (!, ~, sizeof, ++a)', detail: 'Highest here (Right-to-Left).' },
          { id: 'pr2', label: 'Multiplicative (*, /, %)', detail: 'Runs before + and -.' },
          { id: 'pr3', label: 'Relational (<, >, <=, >=)', detail: 'Runs after math, before &&.' },
          { id: 'pr4', label: 'Logical AND (&&)', detail: 'Runs after comparisons.' },
          { id: 'pr5', label: 'Assignment (=, +=)', detail: 'Lower than logic, only higher than comma (,).' }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int a, b, c;
    a = b = c = 5; // Right-to-Left associativity!

    int res = 10 + 20 * 30;      // 10 + 600 = 610 (Page 15)
    int tie = 100 / 5 % 2;       // (100 / 5) % 2 = 0 (Page 15)

    printf("a=%d b=%d c=%d | res=%d tie=%d\\n", a, b, c, res, tie);
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'a = b = c = 5;', explanation: 'Runs right-to-left: c=5, then b=5, then a=5.' },
        { line: '10 + 20 * 30', explanation: '* has higher precedence than + -> 610.' },
        { line: '100 / 5 % 2', explanation: '/ and % tie -> Left-to-Right -> (100/5)%2 = 0.' }
      ],
      expectedOutput: 'a=5 b=5 c=5 | res=610 tie=0',
      codingLab: {
        title: 'Test Chained Assignment & Precedence Without ()',
        challenge:
          'Chain `p = q = r = 4;` in one line, then compute `ans = p + q * r > 15 && r != 0;` (4 + 16 = 20 > 15 -> 1 && 1 -> 1). Print `p=4 ans=1`.',
        starterCode: `#include <stdio.h>

int main() {
    int p, q, r;
    // Write chained assignment p = q = r = 4;
    int ans = 0; // Write p + q * r > 15 && r != 0

    printf("p=%d ans=%d\\n", p, ans);
    return 0;
}`,
        expectedOutput: 'p=4 ans=1',
        validationKeywords: ['p = q = r = 4', '&&'],
        hints: [
          'Write p = q = r = 4;',
          'Write int ans = p + q * r > 15 && r != 0;'
        ]
      },
      practiceQuestions: [
        {
          id: 'u2-t5-s4-q1',
          difficulty: 'Easy',
          question: 'Which three operator groups in C associate Right-to-Left?',
          options: [
            'Arithmetic, Relational, Logical',
            'Unary, Ternary (? :), and Assignment (=, +=)',
            'Shift, Bitwise, Comma',
            'All operators in C run Right-to-Left'
          ],
          correctIndex: 1,
          hint: 'Remember "UTA": Unary, Ternary, Assignment!',
          explanation: 'Unary, Ternary (? :), and Assignment operators associate Right-to-Left; every other operator runs Left-to-Right.'
        },
        {
          id: 'u2-t5-s4-q2',
          difficulty: 'Medium',
          question: 'According to PUMA\'S REBL TAC, which runs FIRST between << (Shift) and < (Relational)?',
          options: ['Relational (<)', 'Shift (<<)', 'They have equal precedence', 'Depends on OS'],
          correctIndex: 1,
          hint: 'Look at the letter order: S comes BEFORE R in REBL!',
          explanation: 'S (Shift <<, >>) comes before R (Relational <, >). So x << 1 < 10 shifts x left first!'
        },
        {
          id: 'u2-t5-s4-q3',
          difficulty: 'Difficult',
          question: 'What is the output of: int a = 10, b = 20, c = 30; printf("%d", c > b > a);?',
          options: ['1', '0', 'Compile Error', '30'],
          correctIndex: 1,
          hint: 'Relational > runs Left-to-Right! First compute (30 > 20).',
          explanation: '(30 > 20) becomes 1. Then 1 > 10 is FALSE (0)! Always use && for multi-variable checks.'
        }
      ],
      pointsToRemember: [
        'PUMA\'S REBL TAC remembers all 15 C precedence levels from Top to Bottom.',
        'Associativity breaks ties between equal-rank operators.',
        'Only Unary, Ternary (? :), and Assignment run Right-to-Left; all others run Left-to-Right.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 5 • STAGE 5: Built-in Math Functions (<math.h>) (Page 18)
  // =========================================================================
  {
    id: 'c-u2-t5-s5',
    topicId: 'c-u2-t5',
    unitId: 'c-unit-2',
    courseId: 'c',
    stageNumber: 5,
    title: 'Standard Math Functions (<math.h>)',
    subtitle: 'Powers, Square Roots, Logs, Trigonometry & Rounding Made Easy',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'How Do You Write √x or aᵇ in C?!',
        scenario:
          'You already learned `^` is NOT exponent in C, and there is no `√` key on a keyboard! To compute powers, square roots, logarithms, or trig in C, you include **`<math.h>`**!',
        hookQuestion: 'What happens if you pass degrees like `sin(90)` to `<math.h>` instead of **radians**?',
        missionGoal:
          'Use all key <math.h> functions from FCP Page 18 (sqrt, pow, sin, tan, log, log10, exp, ceil, floor) cleanly and watch out for degrees vs radians.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-II • Section 2.6: Mathematical Functions (Page 18)',
        definition:
          'C’s <math.h> header provides standard floating-point math functions including sqrt(x), pow(x, y), sin(x), cos(x), tan(x), log(x), log10(x), exp(x), ceil(x), and floor(x). Most take and return double.',
        keyPoints: [
          'Always put #include <math.h> at the top of your file (and pass doubles/floats; print with %lf or %.2f).',
          'Trig functions (sin, cos, tan) expect angles in RADIANS, not degrees! Multiply degrees by (3.14159 / 180.0).',
          'pow(base, exp) computes base^exp (so pow(2, 5) = 32.0); sqrt(25) = 5.0.'
        ]
      },
      learningObjectives: [
        'Use sqrt(), pow(), ceil(), floor(), exp(), log(), and log10() accurately.',
        'Distinguish log(x) (natural base e) from log10(x) (base 10).',
        'Remember sin/cos/tan take radians and require double format %lf/%.2f.'
      ],
      terminology: [
        { term: '<math.h>', definition: 'Standard C header containing scientific and rounding math functions.' },
        { term: 'ceil(x) vs floor(x)', definition: 'ceil rounds UP to next whole number (ceil(4.2)=5.0); floor rounds DOWN (floor(4.9)=4.0).' },
        { term: 'log(x) vs log10(x)', definition: 'log(x) is base-e natural log (ln); log10(x) is common base-10 log (log10(100)=2.0).' }
      ],
      explanation: `Include \`#include <math.h>\` at line 2 of your program whenever you need scientific math:

### 1. Powers & Roots
- **\`sqrt(x)\`**: Square root of \`x\` (\`sqrt(49.0)\` → \`7.0\`). Never pass negative numbers!
- **\`pow(base, p)\`**: \`base\` raised to power \`p\` (\`pow(2.0, 5.0)\` → \`32.0\`).

### 2. Rounding Functions
- **\`ceil(x)\`** (Ceiling = Roof = **UP**): \`ceil(4.1)\` → \`5.0\`!
- **\`floor(x)\`** (Floor = Ground = **DOWN**): \`floor(4.9)\` → \`4.0\`!

### 3. Exponential, Logs & Trig
- **\`exp(x)\`**: Computes \`eˣ\` (\`exp(1.0)\` ≈ \`2.718\`).
- **\`log(x)\`**: Natural log \`ln(x)\`.
- **\`log10(x)\`**: Base-10 log (\`log10(1000.0)\` → \`3.0\`).
- **\`sin(r)\`, \`cos(r)\`, \`tan(r)\`**: Angles MUST be in **radians** (\`radians = degrees * 3.14159265 / 180.0\`).`,
      realLifeExample:
        'Game engines use sqrt((x2 - x1)*(x2 - x1) + (y2 - y1)*(y2 - y1)) from <math.h> every frame to measure distance between player and enemy!',
      comparisonTables: [
        {
          title: 'Key <math.h> Functions (FCP Unit-II Page 18)',
          headers: ['Function', 'What It Does', 'Example Output'],
          rows: [
            ['sqrt(x)', 'Square root of x', 'sqrt(25.0) = 5.00'],
            ['pow(x, y)', 'x raised to y', 'pow(2.0, 4.0) = 16.00'],
            ['ceil(x)', 'Round UP to whole number', 'ceil(4.2) = 5.00'],
            ['floor(x)', 'Round DOWN to whole number', 'floor(4.9) = 4.00'],
            ['log10(x)', 'Logarithm base 10', 'log10(100.0) = 2.00'],
            ['log(x)', 'Natural logarithm (ln, base e)', 'log(2.71828) ≈ 1.00'],
            ['exp(x)', 'Exponential eˣ', 'exp(0.0) = 1.00'],
            ['sin(r) / tan(r)', 'Sine / Tangent (radians!)', 'sin(0.0) = 0.00']
          ]
        }
      ],
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'ceil(4.2) vs floor(4.9)',
        caption: 'Up to the ceiling vs down to the floor.',
        steps: [
          { label: 'ceil(4.2)', detail: 'Jumps UP to 5.0' },
          { label: 'floor(4.9)', detail: 'Drops DOWN to 4.0' }
        ]
      },
      gameConfig: {
        mode: 'matching',
        title: 'Match Each <math.h> Function to Its Result',
        instructions: 'Connect each call with the double output it returns.',
        pairs: [
          { id: 'm1', left: 'sqrt(81.0)', right: '9.0', explanation: 'Square root of 81 is 9.0.' },
          { id: 'm2', left: 'pow(3.0, 3.0)', right: '27.0', explanation: '3 raised to power 3 is 27.0.' },
          { id: 'm3', left: 'ceil(6.1)', right: '7.0', explanation: 'ceil rounds fractional values UP to next whole number.' },
          { id: 'm4', left: 'floor(6.9)', right: '6.0', explanation: 'floor rounds fractional values DOWN.' },
          { id: 'm5', left: 'log10(1000.0)', right: '3.0', explanation: 'Base-10 log of 10³ is 3.0.' }
        ]
      },
      codeSnippet: `#include <stdio.h>
#include <math.h>

int main() {
    printf("sqrt(25)     = %.2f\\n", sqrt(25.0));
    printf("pow(2, 5)    = %.2f\\n", pow(2.0, 5.0));
    printf("ceil(4.2)    = %.2f\\n", ceil(4.2));
    printf("floor(4.9)   = %.2f\\n", floor(4.9));
    printf("log10(100)   = %.2f\\n", log10(100.0));
    return 0;
}`,
      lineByLineExplanation: [
        { line: '#include <math.h>', explanation: 'Required header for sqrt, pow, ceil, floor, log10, sin, tan.' },
        { line: 'printf("sqrt(25)     = %.2f\\n", sqrt(25.0));', explanation: 'Always use floating specifiers (%f or %lf) because <math.h> returns double, never %d!' }
      ],
      expectedOutput: 'sqrt(25)     = 5.00\npow(2, 5)    = 32.00\nceil(4.2)    = 5.00\nfloor(4.9)   = 4.00\nlog10(100)   = 2.00',
      codingLab: {
        title: 'Find Hypotenuse Using Pythagoras (sqrt + pow)',
        challenge:
          'Given sides `a = 3.0, b = 4.0`, include `<math.h>` and calculate `c = sqrt(pow(a, 2.0) + pow(b, 2.0));`. Print `Hypotenuse: 5.00`.',
        starterCode: `#include <stdio.h>
#include <math.h>

int main() {
    double a = 3.0, b = 4.0;
    double c = 0.0; // Use sqrt and pow

    printf("Hypotenuse: %.2f\\n", c);
    return 0;
}`,
        expectedOutput: 'Hypotenuse: 5.00',
        validationKeywords: ['sqrt', 'pow'],
        hints: [
          'Write: double c = sqrt(pow(a, 2.0) + pow(b, 2.0));'
        ]
      },
      practiceQuestions: [
        {
          id: 'u2-t5-s5-q1',
          difficulty: 'Easy',
          question: 'Which header file must you include to use sqrt(), pow(), and sin()?',
          options: ['<stdio.h>', '<math.h>', '<stdlib.h>', '<string.h>'],
          correctIndex: 1,
          hint: 'All math library declarations live in this header.',
          explanation: '#include <math.h> declares sqrt, pow, log, log10, exp, sin, cos, tan, ceil, floor.'
        },
        {
          id: 'u2-t5-s5-q2',
          difficulty: 'Medium',
          question: 'What does ceil(7.01) + floor(7.99) evaluate to?',
          options: ['14.0', '15.0', '16.0', '14.9'],
          correctIndex: 1,
          hint: 'ceil rounds UP to 8.0; floor rounds DOWN to 7.0.',
          explanation: 'ceil(7.01) = 8.0 and floor(7.99) = 7.0 -> 8.0 + 7.0 = 15.0.'
        },
        {
          id: 'u2-t5-s5-q3',
          difficulty: 'Difficult',
          question: 'What unit do sin(x) and tan(x) in <math.h> expect for angle x?',
          options: ['Degrees (0 to 360)', 'Radians', 'Percent', 'Integer gradients'],
          correctIndex: 1,
          hint: 'Passing 90 directly does NOT compute sin(90°)!',
          explanation: 'C trig functions require angles in radians (radians = degrees * PI / 180.0).'
        }
      ],
      pointsToRemember: [
        '#include <math.h> and print results with %f / %lf (NOT %d!).',
        'ceil() rounds UP, floor() rounds DOWN.',
        'log() is base e; log10() is base 10; sin/tan use radians.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 5 • STAGE 6: Unit-II Capstone — Quadratic Equation ax² + bx + c = 0
  // =========================================================================
  {
    id: 'c-u2-t5-s6',
    topicId: 'c-u2-t5',
    unitId: 'c-unit-2',
    courseId: 'c',
    stageNumber: 6,
    title: 'Unit 2 Capstone: Solving ax² + bx + c = 0',
    subtitle: 'Combine Every Unit-2 Skill (<math.h>, Precedence, Relational, Brackets) in One Complete Program',
    passingScorePercent: 60,
    xpReward: 150,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'The Classic Exam Capstone Problem (FCP Unit-II Page 19)!',
        scenario:
          'To solve a quadratic equation **ax² + bx + c = 0**, you must write `d = b*b - 4*a*c`, check `d >= 0` vs `d < 0`, compute `sqrt(d)`, and group **`(-b + sqrt(d)) / (2 * a)`** cleanly with parentheses!',
        hookQuestion: 'Why does writing `-b + sqrt(d) / 2 * a` without parentheses give the COMPLETELY WRONG answer?',
        missionGoal:
          'Build the complete Quadratic Equation solver from FCP Unit-II Practice List (Page 19) using clean operator precedence and <math.h>.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-II • Section 2.6 Quadratic Equation Capstone (Pages 18–20)',
        definition:
          'For ax² + bx + c = 0 (with a != 0), discriminant D = b*b - 4*a*c determines root type: if D > 0 two real distinct roots; if D == 0 equal roots -b / (2*a); if D < 0 complex roots.',
        keyPoints: [
          'Discriminant formula: d = b * b - 4 * a * c;',
          'Root formula MUST wrap numerator and denominator: r1 = (-b + sqrt(d)) / (2 * a);',
          'Missing brackets (-b + sqrt(d) / 2 * a) only divides sqrt(d) by 2 and then multiplies by a!'
        ]
      },
      learningObjectives: [
        'Write discriminant and root formulas without missing numerator/denominator parentheses.',
        'Classify roots into Distinct Real (D > 0), Equal Real (D == 0), and Complex (D < 0).',
        'Verify roots with a = 1, b = -5, c = 6 (roots 3.00 and 2.00).'
      ],
      terminology: [
        { term: 'Discriminant (D)', definition: 'b*b - 4*a*c — tells us whether the quadratic has real or complex roots.' },
        { term: 'Quadratic Formula in C', definition: '(-b + sqrt(d)) / (2 * a) and (-b - sqrt(d)) / (2 * a).' }
      ],
      explanation: `Watch how **every single skill from Unit 2** comes together in this 15-line program:

### Step-by-Step Formula Translation
1. **Discriminant** (\`b² - 4ac\`):
   \`double d = b * b - 4 * a * c;\` *(uses Arithmetic & explicit \`*\`!)*
2. **Branch on \`d\`** *(uses Relational \`>\`, \`==\`!)*:
   - If \`d > 0\`: Two real roots!
   - Else if \`d == 0\`: One repeated root \`-b / (2 * a)\`!
   - Else (\`d < 0\`): Imaginary / complex roots!
3. **Careful Parentheses** *(uses Precedence!)*:
   - \`r1 = (-b + sqrt(d)) / (2 * a);\`
   - \`r2 = (-b - sqrt(d)) / (2 * a);\`
   Notice why \`(2 * a)\` MUST have brackets: without them, \`/ 2 * a\` divides by \`2\` and then multiplies by \`a\` Left-to-Right!`,
      realLifeExample:
        'Solving physics projectile trajectories (when does a thrown ball hit height 0?) solves ax² + bx + c = 0!',
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'Tracing x² - 5x + 6 = 0 (a=1, b=-5, c=6)',
        caption: 'Step from coefficients to roots 3.00 and 2.00.',
        steps: [
          { label: 'Step 1: d = (-5)*(-5) - 4*1*6', detail: 'd = 25 - 24 = 1 (> 0 -> 2 real roots).' },
          { label: 'Step 2: (-b + sqrt(1)) / (2*1)', detail: '(5 + 1) / 2 = 3.00.' },
          { label: 'Step 3: (-b - sqrt(1)) / (2*1)', detail: '(5 - 1) / 2 = 2.00.' }
        ]
      },
      gameConfig: {
        mode: 'sequence',
        title: 'Order the Phases to Solve ax² + bx + c = 0',
        instructions: 'Drop the 5 algorithm steps in logical order from coefficients to roots.',
        sequenceItems: [
          { id: 'qd1', label: 'Read coefficients a, b, c', detail: 'Make sure a != 0.' },
          { id: 'qd2', label: 'Compute discriminant d = b*b - 4*a*c', detail: 'Use explicit * and -, no ^.' },
          { id: 'qd3', label: 'Check if d > 0, d == 0, or d < 0', detail: 'Use relational checks to pick root type.' },
          { id: 'qd4', label: 'Compute (-b ± sqrt(d)) / (2 * a)', detail: 'Wrap both top and bottom in parentheses!' },
          { id: 'qd5', label: 'Print roots with %.2f', detail: 'Display clean floating-point roots.' }
        ]
      },
      codeSnippet: `#include <stdio.h>
#include <math.h>

int main() {
    double a = 1.0, b = -5.0, c = 6.0;
    double d = b * b - 4 * a * c;

    if (d > 0) {
        double r1 = (-b + sqrt(d)) / (2 * a);
        double r2 = (-b - sqrt(d)) / (2 * a);
        printf("Two Real Roots: %.2f and %.2f\\n", r1, r2);
    } else if (d == 0) {
        printf("Equal Root: %.2f\\n", -b / (2 * a));
    } else {
        printf("Complex Roots (d = %.2f < 0)\\n", d);
    }
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'double d = b * b - 4 * a * c;', explanation: 'Computes discriminant 25 - 24 = 1.' },
        { line: 'double r1 = (-b + sqrt(d)) / (2 * a);', explanation: 'Uses () around numerator AND denominator (2 * a) to protect order.' }
      ],
      expectedOutput: 'Two Real Roots: 3.00 and 2.00',
      codingLab: {
        title: 'Solve Quadratic Equation x² - 7x + 12 = 0',
        challenge:
          'Complete the roots for `a = 1.0, b = -7.0, c = 12.0` (`d = 49 - 48 = 1`) using `sqrt(d)` and proper `(2 * a)` brackets so it prints `Roots: 4.00 and 3.00`.',
        starterCode: `#include <stdio.h>
#include <math.h>

int main() {
    double a = 1.0, b = -7.0, c = 12.0;
    double d = b * b - 4 * a * c;
    double r1 = 0.0; // Compute (-b + sqrt(d)) / (2 * a)
    double r2 = 0.0; // Compute (-b - sqrt(d)) / (2 * a)

    printf("Roots: %.2f and %.2f\\n", r1, r2);
    return 0;
}`,
        expectedOutput: 'Roots: 4.00 and 3.00',
        validationKeywords: ['sqrt', '(', ')', '/'],
        hints: [
          'double r1 = (-b + sqrt(d)) / (2 * a);',
          'double r2 = (-b - sqrt(d)) / (2 * a);'
        ]
      },
      practiceQuestions: [
        {
          id: 'u2-t5-s6-q1',
          difficulty: 'Easy',
          question: 'Which C expression correctly computes the discriminant b² - 4ac?',
          options: ['b^2 - 4ac', 'b * b - 4 * a * c', 'b * 2 - 4 * a * c', 'sqrt(b) - 4*a*c'],
          correctIndex: 1,
          hint: 'Explicit multiplication and no ^ exponent operator.',
          explanation: 'b * b - 4 * a * c accurately translates b² - 4ac into valid C.'
        },
        {
          id: 'u2-t5-s6-q2',
          difficulty: 'Medium',
          question: 'What goes wrong if you write r1 = (-b + sqrt(d)) / 2 * a; (missing parentheses around 2 * a)?',
          options: [
            'Nothing, same answer',
            '/ and * tie L-to-R, so it divides by 2 FIRST and then multiplies the whole answer by a!',
            'Compile Error',
            'sqrt(d) becomes negative'
          ],
          correctIndex: 1,
          hint: 'Associativity of / and * is Left-to-Right!',
          explanation: 'Without (2 * a), C evaluates ((-b + sqrt(d)) / 2) * a, which multiplies by a instead of dividing by a!'
        },
        {
          id: 'u2-t5-s6-q3',
          difficulty: 'Difficult',
          question: 'For a = 2, b = 4, c = 2, what is d and how many distinct real roots exist?',
          options: [
            'd = 16 -> two distinct roots',
            'd = 0 -> one repeated real root (-1.00)',
            'd = -8 -> complex roots',
            'd = 4 -> two distinct roots'
          ],
          correctIndex: 1,
          hint: 'Calculate 4*4 - 4*2*2!',
          explanation: 'd = 16 - 16 = 0, so both roots equal -b / (2 * a) = -4 / 4 = -1.00!'
        }
      ],
      pointsToRemember: [
        'Always wrap BOTH numerator (-b ± sqrt(d)) AND denominator (2 * a) in parentheses.',
        'Check discriminant d = b*b - 4*a*c before calling sqrt(d) so you never take sqrt of a negative number!'
      ]
    }
  }
];
