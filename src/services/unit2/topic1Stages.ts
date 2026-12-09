import { Stage } from '@/types';

const NOW = '2026-12-09T00:00:00Z';

export const topic1Stages: Stage[] = [
  // =========================================================================
  // TOPIC 1 • STAGE 1: Operators, Operands & the 8 Operator Families (No C code)
  // =========================================================================
  {
    id: 'c-u2-t1-s1',
    topicId: 'c-u2-t1',
    unitId: 'c-unit-2',
    courseId: 'c',
    stageNumber: 1,
    title: 'Operators, Operands & the 8 Families',
    subtitle: 'What Operators Do & How C Groups Every Symbol You Will Use',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Every Symbol Has a Job!',
        scenario:
          'Suppose a billing machine gets two numbers: price = 500 and tax = 50. How do you tell the computer to add them, check if the bill is over 1000, or store the final total inside a variable? Every single action uses an operator!',
        hookQuestion: 'In 500 + 50, which part is the operator and which parts are the operands?',
        missionGoal:
          'Understand the difference between an Operator and an Operand, and meet all 8 operator families in C without getting overwhelmed.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-II • Section 2.1 (Page 1)',
        definition:
          'An operator is a symbol that tells the compiler to perform a specific math, comparison, or logical action. The values or variables on which the operator works are called operands.',
        keyPoints: [
          'In a + b, the symbol + is the operator, while a and b are the operands.',
          'Operators can need 1 operand (unary, like -5), 2 operands (binary, like a + b), or 3 operands (ternary ? :).',
          'C groups all operators into 8 simple families based on what job they do.'
        ]
      },
      learningObjectives: [
        'Separate operators (the action symbols) from operands (the data values).',
        'Identify unary, binary, and ternary operators by how many values they take.',
        'List all 8 C operator categories from FCP Unit-II and state what each category does.'
      ],
      terminology: [
        { term: 'Operator', definition: 'A special symbol (like +, >, &&, =) that tells C what work to do.' },
        { term: 'Operand', definition: 'The number or variable that the operator acts upon (like a and b in a + b).' },
        { term: 'Unary / Binary / Ternary', definition: 'Operators that act on 1, 2, or 3 operands respectively.' },
        { term: 'Expression', definition: 'Any valid combination of operands and operators that produces a single result value.' }
      ],
      explanation: `Think of an **Operator** like a kitchen tool (knife, mixer, weighing scale) and **Operands** like the ingredients (apples, sugar, milk). Without tools, ingredients just sit there; without ingredients, tools have nothing to work on!

### The 8 Operator Families in C (Simple Map)
1. **Arithmetic Operators** (\`+\`, \`-\`, \`*\`, \`/\`, \`%\`): Do basic math like adding prices or finding remainders.
2. **Relational Operators** (\`<\`, \`<=\`, \`>\`, \`>=\`, \`==\`, \`!=\`): Compare two numbers and answer True (\`1\`) or False (\`0\`).
3. **Logical Operators** (\`&&\`, \`||\`, \`!\`): Join two or more conditions together (like AND, OR, NOT).
4. **Assignment Operators** (\`=\`, \`+=\`, \`-=\`, \`*=\`, \`/=\`, \`%=\`): Put a value into a variable or update it quickly.
5. **Increment & Decrement Operators** (\`++\`, \`--\`): Add \`1\` or subtract \`1\` from a variable in a single step.
6. **Conditional (Ternary) Operator** (\`? :\`): A compact one-line \`if-else\` shortcut taking 3 parts.
7. **Bitwise Operators** (\`&\`, \`|\`, \`^\`, \`~\`, \`<<\`, \`>>\`): Work directly on the \`0\`s and \`1\`s inside an integer's binary bits.
8. **Special Operators** (\`,\`, \`sizeof\`, \`*\`, \`&\`): Measure byte size, join expressions with comma, or get memory addresses.`,
      realLifeExample:
        'At an ATM machine: checking if (balance >= amount) uses a Relational operator; deducting amount uses Arithmetic/Assignment (balance -= amount); checking BOTH correct PIN && enough cash uses a Logical operator!',
      comparisonTables: [
        {
          title: 'Quick Guide to the 8 Operator Categories',
          headers: ['Category', 'Symbols', 'Main Job'],
          rows: [
            ['1. Arithmetic', '+  -  *  /  %', 'Add, subtract, multiply, divide, remainder'],
            ['2. Relational', '<  <=  >  >=  ==  !=', 'Compare values (gives 1 or 0)'],
            ['3. Logical', '&&  ||  !', 'Combine or flip conditions'],
            ['4. Assignment', '=  +=  -=  *=  /=  %=', 'Store or update variable values'],
            ['5. Increment / Decrement', '++  --', 'Add 1 or subtract 1'],
            ['6. Conditional (Ternary)', '? :', 'Pick one of two results from a condition'],
            ['7. Bitwise', '&  |  ^  ~  <<  >>', 'Flip or shift binary bits'],
            ['8. Special', ',  sizeof  *  &', 'Byte size, comma chain, pointers']
          ]
        }
      ],
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'Anatomy of an Expression',
        caption: 'See how operators and operands fit together.',
        steps: [
          { label: 'Step 1: Spot the Operands', detail: 'In score + bonus, score and bonus are the two operands holding numbers.' },
          { label: 'Step 2: Spot the Operator', detail: 'The + symbol sits between them and commands the CPU to add them.' },
          { label: 'Step 3: Pick the Family', detail: 'Because + performs math, it belongs to Arithmetic Operators (Family 1 of 8).' }
        ]
      },
      gameConfig: {
        mode: 'matching',
        title: 'Match Each Job to Its C Operator Family',
        instructions: 'Pair each real programming task with the right C operator category.',
        pairs: [
          { id: 'op1', left: 'Add two marks & find average', right: 'Arithmetic (+, -, *, /, %)', explanation: 'Basic math uses +, -, *, /, and %.' },
          { id: 'op2', left: 'Check if age is at least 18', right: 'Relational (<, >=, ==, !=)', explanation: 'Relational operators compare two values.' },
          { id: 'op3', left: 'Update score with score += 10', right: 'Assignment (=, +=, -=)', explanation: 'Assignment updates a variable in memory.' },
          { id: 'op4', left: 'Find bytes used by a variable', right: 'Special (sizeof, comma, &, *)', explanation: 'Special operators handle memory size and pointers.' },
          { id: 'op5', left: 'Add 1 to a counter with count++', right: 'Increment / Decrement (++, --)', explanation: '++ and -- step integers by 1.' }
        ]
      },
      practiceQuestions: [
        {
          id: 'u2-t1-s1-q1',
          difficulty: 'Easy',
          question: 'In the expression 12 * price, what is price called?',
          options: ['Operator', 'Operand', 'Keyword', 'Header'],
          correctIndex: 1,
          hint: 'The value on which the multiplication symbol works is the operand.',
          explanation: '* is the operator (action symbol), while 12 and price are the operands.'
        },
        {
          id: 'u2-t1-s1-q2',
          difficulty: 'Medium',
          question: 'Which operator category checks whether two numbers are equal or bigger than each other?',
          options: ['Bitwise operators', 'Relational operators', 'Assignment operators', 'Special operators'],
          correctIndex: 1,
          hint: 'Think of the word "relation" between two values (like > or ==).',
          explanation: 'Relational operators (<, <=, >, >=, ==, !=) compare two operands and produce 1 (true) or 0 (false).'
        },
        {
          id: 'u2-t1-s1-q3',
          difficulty: 'Difficult',
          question: 'Which operator is called a "ternary" operator because it needs 3 operands?',
          options: ['++', 'sizeof', '? :', '%='],
          correctIndex: 2,
          hint: 'Ternary means three parts: condition, true result, false result.',
          explanation: 'The conditional operator (? :) takes three operands: (condition) ? expr1 : expr2.'
        }
      ],
      pointsToRemember: [
        'Operator = action symbol (+, >, &&); Operand = value or variable being acted on.',
        'C has 8 operator categories: Arithmetic, Relational, Logical, Assignment, Increment/Decrement, Conditional, Bitwise, Special.',
        'Operators can take 1 (unary), 2 (binary), or 3 (ternary) operands.'
      ],
      commonMistakes: [
        'Mixing up = (assignment: store a value) with == (relational: compare two values).',
        'Assuming every operator works on decimal (float) values — % and bitwise operators only work on integers!'
      ]
    }
  },

  // =========================================================================
  // TOPIC 1 • STAGE 2: Arithmetic Operators & The Integer Division Trap
  // =========================================================================
  {
    id: 'c-u2-t1-s2',
    topicId: 'c-u2-t1',
    unitId: 'c-unit-2',
    courseId: 'c',
    stageNumber: 2,
    title: 'Arithmetic Operators & Integer Division',
    subtitle: 'Doing Math with +, -, *, /, % and Catching the Hidden Decimal Drop',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Where Did My .333 Go?!',
        scenario:
          'Ravi wrote `float avg = 10 / 3;` expecting `3.333333`. Instead, C printed `3.000000`! Where did the decimal fraction disappear?',
        hookQuestion: 'Why does C turn 10 / 3 into 3 instead of 3.33?',
        missionGoal:
          'Master all 5 arithmetic operators (+, -, *, /, %), unary minus (-x), and learn when / throws away decimals vs keeps them.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-II • Arithmetic Operators (Pages 2–3)',
        definition:
          'Arithmetic operators perform everyday mathematical calculations on numeric values. Binary operators use two operands (+, -, *, /, %), while unary minus (-x) negates a single operand.',
        keyPoints: [
          '+ adds, - subtracts, * multiplies, / divides, and % returns the remainder after integer division.',
          'Integer division rule: int / int ALWAYS chops off (truncates) the decimal part, even if saved into a float variable!',
          'The modulo operator % works ONLY on integer types (int, long, char) — using % on float or double causes a compile error.'
        ]
      },
      learningObjectives: [
        'Compute exact outputs for +, -, *, /, and % on positive and negative integers.',
        'Predict integer truncation (10 / 3 == 3) vs float division (10.0 / 3 == 3.333...).',
        'Avoid applying % to floating-point numbers.'
      ],
      terminology: [
        { term: 'Integer Truncation', definition: 'When int / int drops everything after the decimal point (10 / 3 becomes 3, NOT rounded to 4).' },
        { term: 'Modulo (%)', definition: 'Gives the leftover remainder from integer division (10 % 3 is 1; 14 % 2 is 0).' },
        { term: 'Unary Minus (-)', definition: 'Flips the sign of a single number or variable (e.g., if x = 5, -x is -5).' }
      ],
      explanation: `Most C math looks just like school arithmetic, except for **two big C surprises** that trip up almost every beginner!

### 1. The 5 Binary Arithmetic Operators (for a = 10, b = 3)
1. \`a + b\` → **13** (Addition)
2. \`a - b\` → **7** (Subtraction)
3. \`a * b\` → **30** (Multiplication — C always uses \`*\`, never \`x\`)
4. \`a / b\` → **3** (Division — wait, why 3 and not 3.33? Read Point 2!)
5. \`a % b\` → **1** (Modulo — divides 10 by 3 (3 times = 9) and returns the leftover **1**)

### 2. Surprise #1: The Integer Division Rule (\`int / int = int\`)
When BOTH operands of \`/\` are whole integers (\`10\` and \`3\`), C performs **integer division** and throws away the fractional part toward zero:
- \`10 / 3\` → **\`3\`** (NOT \`3.33\`!)
- \`9 / 10\` → **\`0\`** (because \`0.9\` drops its decimal!)
- To get decimals, make at least **one** operand a float: \`10.0 / 3\` or \`(float)a / b\` → **\`3.333333\`**.

### 3. Surprise #2: Modulo \`%\` Bans Decimals
- \`10 % 3\` is \`1\` (valid — integers only).
- \`10.5 % 3\` is a **Compile Error!** C does not allow \`%\` on \`float\` or \`double\`. (Use \`%\` for checking even/odd \`n % 2 == 0\` or extracting the last digit \`n % 10\`).`,
      realLifeExample:
        'Suppose you have 10 chocolates and 3 friends: 10 / 3 tells you each friend gets 3 whole chocolates, and 10 % 3 tells you 1 chocolate is left over in the box!',
      comparisonTables: [
        {
          title: 'Integer vs Float Division',
          headers: ['Expression', 'Operand Types', 'C Result'],
          rows: [
            ['10 / 3', 'int / int', '3 (decimal chopped off)'],
            ['10.0 / 3', 'double / int', '3.333333 (decimal kept)'],
            ['(float)10 / 3', 'float / int', '3.333333 (type cast works)'],
            ['10 % 3', 'int % int', '1 (remainder)'],
            ['10.0 % 3', 'double % int', 'Compile Error!']
          ]
        }
      ],
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'Tracing 10 / 3 vs 10 % 3 vs 10.0 / 3',
        caption: 'Compare how C handles integers vs floats.',
        steps: [
          { label: '10 / 3', detail: 'Both sides are int -> integer quotient = 3 (remainder dropped).' },
          { label: '10 % 3', detail: '3 goes into 10 three times (9), leaving remainder = 1.' },
          { label: '10.0 / 3', detail: '10.0 is floating-point -> 3 promotes to 3.0 -> 3.333333.' }
        ]
      },
      gameConfig: {
        mode: 'predict-output',
        title: 'Beat the Integer Division Trap!',
        instructions: 'Calculate what C actually prints for each expression before revealing the answer.',
        challenges: [
          {
            id: 'arith-p1',
            prompt: 'What is the output of dividing two integers?',
            code: 'int a = 15, b = 4;\nprintf("%d %d", a / b, a % b);',
            options: ['3.75 3', '3 3', '4 3', '3 1'],
            correctIndex: 1,
            explanation: '15 / 4 chops the .75 to give 3. The remainder 15 - (4 * 3) = 3, so 15 % 4 = 3.'
          },
          {
            id: 'arith-p2',
            prompt: 'Wait — this saves into a float variable! What does it print?',
            code: 'float ans = 7 / 2;\nprintf("%.1f", ans);',
            options: ['3.5', '3.0', '4.0', 'Compile Error'],
            correctIndex: 1,
            explanation: 'C evaluates 7 / 2 FIRST as int / int = 3, and only converts 3 to 3.0 when storing into ans!'
          },
          {
            id: 'arith-p3',
            prompt: 'What happens when a % tries to use a float?',
            code: 'float r = 5.5 % 2;',
            options: ['1.5', '1', 'Compile Error', '0.5'],
            correctIndex: 2,
            explanation: 'The % remainder operator only works on integers. Using % on float or double fails compilation.'
          }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int a = 10, b = 3;

    printf("a + b = %d\\n", a + b);
    printf("a - b = %d\\n", a - b);
    printf("a * b = %d\\n", a * b);
    printf("a / b (int) = %d\\n", a / b);
    printf("a %% b (remainder) = %d\\n", a % b);
    printf("(float)a / b = %.2f\\n", (float)a / b);

    return 0;
}`,
      lineByLineExplanation: [
        { line: 'int a = 10, b = 3;', explanation: 'Creates the exact sample numbers used in FCP Unit-II page 2.' },
        { line: 'printf("a / b (int) = %d\\n", a / b);', explanation: 'Integer division 10 / 3 truncates decimals and prints 3.' },
        { line: 'printf("a %% b (remainder) = %d\\n", a % b);', explanation: 'In printf, %% prints a literal % symbol; a % b computes remainder 1.' },
        { line: 'printf("(float)a / b = %.2f\\n", (float)a / b);', explanation: 'Casting a to float makes C keep the decimal and print 3.33.' }
      ],
      expectedOutput: 'a + b = 13\na - b = 7\na * b = 30\na / b (int) = 3\na % b (remainder) = 1\n(float)a / b = 3.33',
      codingLab: {
        title: 'Split Total Seconds into Minutes & Leftover Seconds',
        challenge:
          'Given `int totalSeconds = 135;`, use `/` to calculate whole `minutes` and `%` to calculate leftover `seconds`, then print them.',
        starterCode: `#include <stdio.h>

int main() {
    int totalSeconds = 135;
    int minutes = 0; // Replace 0 using /
    int seconds = 0; // Replace 0 using %

    printf("%d min %d sec\\n", minutes, seconds);
    return 0;
}`,
        expectedOutput: '2 min 15 sec',
        validationKeywords: ['/', '%'],
        hints: [
          '1 minute has 60 seconds, so minutes = totalSeconds / 60.',
          'Leftover seconds is the remainder after dividing by 60: totalSeconds % 60.'
        ]
      },
      practiceQuestions: [
        {
          id: 'u2-t1-s2-q1',
          difficulty: 'Easy',
          question: 'What is the value of 19 % 5?',
          options: ['3', '4', '3.8', '5'],
          correctIndex: 1,
          hint: '5 goes into 19 three times (5 * 3 = 15). What is left?',
          explanation: '19 divided by 5 gives quotient 3 and remainder 4.'
        },
        {
          id: 'u2-t1-s2-q2',
          difficulty: 'Medium',
          question: 'Which expression correctly computes 5 divided by 2 WITH the decimal .5?',
          options: ['5 / 2', '(float)(5 / 2)', '5.0 / 2', '5 % 2'],
          correctIndex: 2,
          hint: 'At least one operand BEFORE / must already be a decimal/float.',
          explanation: '(float)(5 / 2) divides ints first to get 2, then makes 2.0. Making 5.0 / 2 forces float division = 2.5.'
        },
        {
          id: 'u2-t1-s2-q3',
          difficulty: 'Difficult',
          question: 'What does -10 % 3 evaluate to in modern C (C99/C11/GCC)?',
          options: ['1', '-1', '2', 'Compile Error'],
          correctIndex: 1,
          hint: 'In C, remainder keeps the sign of the first (dividend) number.',
          explanation: '-10 / 3 = -3, and (-3 * 3) + (-1) = -10, so the remainder -10 % 3 is -1.'
        }
      ],
      pointsToRemember: [
        'C uses * for multiply, / for divide, and % for remainder.',
        'int / int ALWAYS drops decimals (9 / 2 = 4). Use 9.0 / 2 or (float)a / b to keep decimals.',
        'Modulo (%) CANNOT be used with float or double values.'
      ],
      commonMistakes: [
        'Writing float avg = sum / count; when both sum and count are int (truncates before storing!).',
        'Trying 12.5 % 2 in C — compiler throws "invalid operands to binary %".'
      ]
    }
  },

  // =========================================================================
  // TOPIC 1 • STAGE 3: Assignment & Shorthand Operators (=, +=, -=, *=, /=, %=)
  // =========================================================================
  {
    id: 'c-u2-t1-s3',
    topicId: 'c-u2-t1',
    unitId: 'c-unit-2',
    courseId: 'c',
    stageNumber: 3,
    title: 'Assignment & Shorthand Operators',
    subtitle: 'How = Works Right-to-Left & Writing Cleaner Updates with +=, -=, *=, /=, %=',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Why Can You Write x = x + 5 in C?',
        scenario:
          'In math class, writing x = x + 5 is impossible! How can a number equal itself plus 5? In C, = does NOT mean "is equal to" — it is an action button that saves a new value into memory.',
        hookQuestion: 'If x starts at 10, what does x *= 2 + 1 become: 21 or 30?',
        missionGoal:
          'Understand how = assigns from right to left, use shorthand operators (+=, -=, *=, /=, %=), and avoid the hidden parenthesis trap in x *= y + 1.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-II • Assignment Operators (Pages 5–6)',
        definition:
          'Assignment operators store the result of an expression on the right side into a variable on the left side. Shorthand (compound) assignment follows the rule: v op= exp means v = v op (exp).',
        keyPoints: [
          'Basic assignment = always puts a variable on the left side (never 10 = x).',
          'Shorthand operators (+=, -=, *=, /=, %=, &=, |=, <<=, >>=) make code shorter, easier to read, and slightly faster.',
          'CRITICAL RULE: C wraps the entire right side in parentheses! So x *= y + 1 means x = x * (y + 1), NOT x * y + 1.'
        ],
        accuracyNote:
          'Note on FCP PDF Page 6: The sample code has a small printing typo in printf("a |= b: %d\\n)", ...) and prints labels "a >> b"/"a << b" when demonstrating a >>= 1 and a <<= 1. Our live editor shows the clean working C version!'
      },
      learningObjectives: [
        'Explain why left side of = must be a modifiable variable (l-value).',
        'Expand any shorthand v op= exp accurately into v = v op (exp).',
        'Chain assignments and trace compound updates step by step.'
      ],
      terminology: [
        { term: 'Assignment (=)', definition: 'Copies the calculated value on the right side into the variable box on the left side.' },
        { term: 'Compound / Shorthand (op=)', definition: 'Combines an operation and assignment in one symbol, like score += 10.' },
        { term: 'L-value', definition: 'A valid left-side memory location (a variable name) that can store a value.' }
      ],
      explanation: `In C, \`=\` means **"take the answer on the right and store it inside the variable on the left"**.

### 1. Three Advantages of Shorthand Operators (From FCP Page 6)
1. **Shorter to type**: \`totalMarks += bonus;\` instead of repeating \`totalMarks = totalMarks + bonus;\`.
2. **Easier to read**: Clearly shows "update this variable".
3. **Faster execution**: The computer looks up the variable's address only once.

### 2. The Golden Parenthesis Rule: \`v op= exp\` → \`v = v op (exp)\`
Watch out! Always pretend there are invisible \`( )\` around the whole right side:
- \`a += 5\` → \`a = a + (5)\`
- \`x *= y + 1\` → \`x = x * (y + 1)\` (If \`x = 10\` and \`y = 2\`, this gives \`10 * 3 = 30\`, NOT \`10 * 2 + 1 = 21\`!)

### 3. All Shorthand Variants You Should Know
- Arithmetic shorthand: \`+=\`, \`-=\`, \`*=\`, \`/=\`, \`%=\`
- Bitwise shorthand: \`&=\`, \`|=\`, \`^=\`, \`<<=\`, \`>>=\` (introduced on page 6 of the textbook; we will master bits in Topic 3!).`,
      realLifeExample:
        'Imagine your game wallet starts with 100 coins. Picking up a 50-coin chest is wallet += 50 (now 150). Buying a potion for 30 is wallet -= 30 (now 120).',
      comparisonTables: [
        {
          title: 'Shorthand Operator Translations (Assume a = 10)',
          headers: ['Shorthand', 'Expanded Meaning', 'New Value of a'],
          rows: [
            ['a += 5', 'a = a + (5)', '15'],
            ['a -= 3', 'a = a - (3)', '7'],
            ['a *= 2', 'a = a * (2)', '20'],
            ['a /= 4', 'a = a / (4)', '2'],
            ['a %= 3', 'a = a % (3)', '1'],
            ['a *= 2 + 3', 'a = a * (2 + 3)', '50 (NOT 23!)']
          ]
        }
      ],
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'Right-to-Left Assignment Flow',
        caption: 'See why a *= 2 + 3 equals 50 when a starts at 10.',
        steps: [
          { label: 'Step 1: Evaluate RHS first', detail: '2 + 3 becomes (5) before multiplying with a.' },
          { label: 'Step 2: Multiply with old value', detail: 'a (10) * 5 = 50.' },
          { label: 'Step 3: Store back into a', detail: 'a changes from 10 to 50.' }
        ]
      },
      gameConfig: {
        mode: 'matching',
        title: 'Match Shorthand Code to Its Real C Expansion',
        instructions: 'Connect each shorthand assignment with the exact formula C runs.',
        pairs: [
          { id: 'sh1', left: 'score += 10', right: 'score = score + 10', explanation: 'Adds 10 to score and saves back.' },
          { id: 'sh2', left: 'price -= disc', right: 'price = price - disc', explanation: 'Subtracts disc from price.' },
          { id: 'sh3', left: 'x *= y + 1', right: 'x = x * (y + 1)', explanation: 'Parentheses wrap the whole right side!' },
          { id: 'sh4', left: 'rem %= 5', right: 'rem = rem % 5', explanation: 'Stores modulo 5 back into rem.' }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int a = 10, b = 3;

    a += 5;   // a is now 15
    printf("After a += 5  : %d\\n", a);

    a -= 3;   // a is now 12
    printf("After a -= 3  : %d\\n", a);

    a *= 2;   // a is now 24
    printf("After a *= 2  : %d\\n", a);

    a /= b;   // 24 / 3 = 8
    printf("After a /= b  : %d\\n", a);

    a %= 5;   // 8 % 5 = 3
    printf("After a %%= 5  : %d\\n", a);

    return 0;
}`,
      lineByLineExplanation: [
        { line: 'int a = 10, b = 3;', explanation: 'Starts a at 10 and keeps b at 3 for updates.' },
        { line: 'a += 5;', explanation: 'Adds 5 to current a (10) -> a becomes 15.' },
        { line: 'a -= 3;', explanation: 'Subtracts 3 from updated a (15) -> a becomes 12.' },
        { line: 'a *= 2; a /= b; a %= 5;', explanation: 'Multiplies to 24, divides by 3 to get 8, then stores remainder 8 % 5 = 3.' }
      ],
      expectedOutput: 'After a += 5  : 15\nAfter a -= 3  : 12\nAfter a *= 2  : 24\nAfter a /= b  : 8\nAfter a %= 5  : 3',
      codingLab: {
        title: 'Trace & Complete Wallet Shorthand Updates',
        challenge:
          'Start `int coins = 100;`. Add 50 coins using `+=`, double the coins using `*=`, then find leftover coins after buying items of 60 each using `%=`. Print the final `coins`.',
        starterCode: `#include <stdio.h>

int main() {
    int coins = 100;
    // 1. Add 50 using +=
    // 2. Double coins using *=
    // 3. Find remainder mod 60 using %=

    printf("Final coins: %d\\n", coins);
    return 0;
}`,
        expectedOutput: 'Final coins: 0',
        validationKeywords: ['+=', '*=', '%='],
        hints: [
          'Write coins += 50; (now 150), then coins *= 2; (now 300).',
          'Write coins %= 60; (300 % 60 leaves remainder 0).'
        ]
      },
      practiceQuestions: [
        {
          id: 'u2-t1-s3-q1',
          difficulty: 'Easy',
          question: 'Which statement adds 10 to an existing variable marks?',
          options: ['marks =+ 10;', 'marks += 10;', '10 += marks;', 'marks == 10;'],
          correctIndex: 1,
          hint: 'The + symbol comes BEFORE = in shorthand assignment.',
          explanation: 'marks += 10; is shorthand for marks = marks + 10;. Writing marks =+ 10; just assigns +10 to marks!'
        },
        {
          id: 'u2-t1-s3-q2',
          difficulty: 'Medium',
          question: 'If x = 4 and y = 2, what is x after x *= y + 3; runs?',
          options: ['11', '20', '14', '9'],
          correctIndex: 1,
          hint: 'Remember the invisible parentheses around the whole right side!',
          explanation: 'x *= y + 3 expands to x = x * (y + 3) = 4 * (2 + 3) = 4 * 5 = 20.'
        },
        {
          id: 'u2-t1-s3-q3',
          difficulty: 'Difficult',
          question: 'Why does writing 25 = a; cause a compile error in C?',
          options: [
            '25 is not a variable (it cannot be assigned to)',
            'a is not declared as float',
            'Assignment works left-to-right',
            'C forbids numbers in assignments'
          ],
          correctIndex: 0,
          hint: 'The left side of = must be a memory box (l-value), not a fixed literal.',
          explanation: 'You can copy a into another variable, but you cannot overwrite the constant number 25!'
        }
      ],
      pointsToRemember: [
        '= copies the right-side value into the left-side variable.',
        'v op= exp always means v = v op (exp) — right side is wrapped in parentheses.',
        'Never confuse += (add and assign) with =+ (assign positive value).'
      ],
      commonMistakes: [
        'Writing x =+ 5; by mistake when you meant x += 5; — C treats =+ 5 as x = +5!',
        'Putting a constant or expression on the left of = like a + b = c;'
      ]
    }
  },

  // =========================================================================
  // TOPIC 1 • STAGE 4: Increment & Decrement (++, --): Prefix vs Postfix
  // =========================================================================
  {
    id: 'c-u2-t1-s4',
    topicId: 'c-u2-t1',
    unitId: 'c-unit-2',
    courseId: 'c',
    stageNumber: 4,
    title: 'Increment & Decrement (++ and --)',
    subtitle: 'Change First vs Use First: Mastering Prefix (++a) & Postfix (a++)',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Two Lines That Print Totally Different Numbers!',
        scenario:
          'Both `++a` and `a++` increase `a` by 1. So why does `int a = 5; printf("%d", a++);` print `5`, while `++a` prints `6`?',
        hookQuestion: 'Which one gives you the old number first before adding 1?',
        missionGoal:
          'Master Prefix (++a, --a) and Postfix (a++, a--) operators so you can predict any printf() or assignment result instantly.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-II • Increment & Decrement Operators (Pages 6–7)',
        definition:
          'Increment (++) adds 1 to an integer/pointer variable and Decrement (--) subtracts 1. They require a modifiable variable operand (never constants like 5++).',
        keyPoints: [
          'Standalone: When written alone on a line (a++; or ++a;), both increase a by 1 with identical final result.',
          'Postfix (a++ or a--): Use the CURRENT value in the expression FIRST, then update a by 1.',
          'Prefix (++a or --a): Update a by 1 FIRST, then use the NEW value in the expression.'
        ]
      },
      learningObjectives: [
        'Distinguish prefix (++a, --a) from postfix (a++, a--) inside printf or assignments.',
        'Trace FCP textbook examples accurately without guessing.',
        'Know why constants or expressions like (a + b)++ fail to compile.'
      ],
      terminology: [
        { term: 'Prefix (++a / --a)', definition: '"Change First, Use Later": updates a by 1 immediately, then hands back the new value.' },
        { term: 'Postfix (a++ / a--)', definition: '"Use First, Change Later": hands back the old value first, then updates a by 1.' },
        { term: 'Unary Variable Only', definition: 'You can only apply ++ or -- to a variable (x++ works; 10++ or (a+b)++ is illegal).' }
      ],
      explanation: `Think of \`++\` like adding 1 point to your scoreboard. Whether you look at the scoreboard **before** or **after** adding 1 is the whole difference between Postfix and Prefix!

### 1. Memory Trick That Never Fails
- **Pre**fix (\`++a\`): **Pre = Before** → Change \`a\` **before** using it.
  - \`int a = 5; int y = ++a;\` → \`a\` becomes \`6\` first, so \`y = 6\`.
- **Post**fix (\`a++\`): **Post = After** → Use \`a\` now, change \`a\` **after**.
  - \`int a = 5; int y = a++;\` → \`y\` gets old \`5\`, and AFTER that \`a\` becomes \`6\`.

### 2. When Does It NOT Matter?
When \`a++;\` or \`++a;\` sits completely alone as its own statement, nobody reads its return value — both simply make \`a\` go up by 1!

### 3. Two Illegal Uses
- \`5++\` → Compile Error! You cannot change the literal number \`5\`.
- \`(a + b)++\` → Compile Error! \`a + b\` is a temporary answer, not a variable box.`,
      realLifeExample:
        'Prefix (++a) is like upgrading your phone BEFORE taking a photo (you use the new camera right away). Postfix (a++) is like taking the photo with your current phone, and getting the upgrade AFTER the click.',
      comparisonTables: [
        {
          title: 'Prefix vs Postfix Side-by-Side (Start: a = 5)',
          headers: ['Code Line', 'Value Printed / Assigned to y', 'Final Value of a'],
          rows: [
            ['y = ++a;', 'y = 6 (changed first)', 'a = 6'],
            ['y = a++;', 'y = 5 (used old value first)', 'a = 6'],
            ['y = --a;', 'y = 4 (decreased first)', 'a = 4'],
            ['y = a--;', 'y = 5 (used old value first)', 'a = 4']
          ]
        }
      ],
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'Tracing Textbook Example (Page 7)',
        caption: 'Notice what prints vs what stays stored inside the variable.',
        steps: [
          { label: 'int a = 10; printf("%d", a++);', detail: 'Postfix uses old value 10 for printf, then increases a to 11.' },
          { label: 'printf("%d", a);', detail: 'Now prints updated a = 11.' },
          { label: 'int count = 5; printf("%d", ++count);', detail: 'Prefix changes count to 6 first, then prints 6.' }
        ]
      },
      gameConfig: {
        mode: 'predict-output',
        title: 'Prefix vs Postfix Output Challenge',
        instructions: 'Trace every step carefully — watch what is printed vs what changes afterwards!',
        challenges: [
          {
            id: 'inc-p1',
            prompt: 'Postfix vs Print: what are the TWO numbers printed?',
            code: 'int a = 10;\nprintf("%d ", a++);\nprintf("%d", a);',
            options: ['11 11', '10 11', '10 10', '11 10'],
            correctIndex: 1,
            explanation: 'First printf uses old a (10), then a becomes 11. Second printf prints the updated 11.'
          },
          {
            id: 'inc-p2',
            prompt: 'Prefix vs Assignment: what are y and count?',
            code: 'int count = 5;\nint y = ++count;\nprintf("%d %d", y, count);',
            options: ['5 6', '6 5', '6 6', '5 5'],
            correctIndex: 2,
            explanation: '++count is prefix: count becomes 6 first, and then y receives 6.'
          },
          {
            id: 'inc-p3',
            prompt: 'Combined expression! Assume x = 3:',
            code: 'int x = 3;\nint ans = x++ + ++x;\n// On left-to-right evaluation: 3 + 5',
            options: ['6', '7', '8', '9'],
            correctIndex: 2,
            explanation: 'Left side x++ hands back 3 (then x becomes 4). Right side ++x turns 4 into 5 and hands back 5. 3 + 5 = 8. (In real programs, avoid modifying the same variable twice in one expression!)'
          }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int a = 10;
    printf("Postfix a++ prints: %d\\n", a++);
    printf("After a++, a is now: %d\\n", a);

    printf("Postfix a-- prints: %d\\n", a--);
    printf("After a--, a is now: %d\\n", a);

    int count = 5;
    printf("Prefix ++count prints: %d\\n", ++count);
    printf("Prefix --count prints: %d\\n", --count);
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'printf("Postfix a++ prints: %d\\n", a++);', explanation: 'Uses a = 10 first, then increments a to 11.' },
        { line: 'printf("Postfix a-- prints: %d\\n", a--);', explanation: 'Uses a = 11 first, then decrements a back to 10.' },
        { line: 'printf("Prefix ++count prints: %d\\n", ++count);', explanation: 'Increments count from 5 to 6 BEFORE printing 6.' },
        { line: 'printf("Prefix --count prints: %d\\n", --count);', explanation: 'Decrements count from 6 to 5 BEFORE printing 5.' }
      ],
      expectedOutput:
        'Postfix a++ prints: 10\nAfter a++, a is now: 11\nPostfix a-- prints: 11\nAfter a--, a is now: 10\nPrefix ++count prints: 6\nPrefix --count prints: 5',
      codingLab: {
        title: 'Build a Ticket Counter with ++ and --',
        challenge:
          'Start `int tickets = 5;`. First print `++tickets` (should print `6`), then print `tickets--` (should print `6`), then print final `tickets` (should print `5`).',
        starterCode: `#include <stdio.h>

int main() {
    int tickets = 5;
    // Print ++tickets, then tickets--, then tickets

    return 0;
}`,
        expectedOutput: '6 6 5',
        validationKeywords: ['++tickets', 'tickets--'],
        hints: [
          'Use separate printf statements so C never has undefined order inside one printf: printf("%d ", ++tickets);',
          'Next write printf("%d ", tickets--); and finally printf("%d", tickets);'
        ]
      },
      practiceQuestions: [
        {
          id: 'u2-t1-s4-q1',
          difficulty: 'Easy',
          question: 'Which statement guarantees b gets the NEW value after incrementing a?',
          options: ['b = a++;', 'b = ++a;', 'b = a--;', 'b = +a;'],
          correctIndex: 1,
          hint: 'Pre = increment BEFORE giving the value to b.',
          explanation: '++a increments a first, then assigns the new value to b.'
        },
        {
          id: 'u2-t1-s4-q2',
          difficulty: 'Medium',
          question: 'Which of these lines will fail to compile in C?',
          options: ['x++;', '--score;', '7++;', 'y = x--;'],
          correctIndex: 2,
          hint: '++ can only modify a variable box in memory.',
          explanation: '7 is a constant number, not a variable (l-value), so 7++ causes a compile error.'
        },
        {
          id: 'u2-t1-s4-q3',
          difficulty: 'Difficult',
          question: 'Why should you avoid writing printf("%d %d", x, x++); in real C code?',
          options: [
            'printf cannot print two integers',
            'C does not guarantee left-to-right argument order, causing undefined behavior',
            'Postfix ++ cannot appear inside printf',
            'It causes a syntax error in every compiler'
          ],
          correctIndex: 1,
          hint: 'Reading and modifying the same variable inside one function call is unsafe in C.',
          explanation: 'In C, evaluating x and modifying x++ in the same argument list without a sequence point produces undefined behavior.'
        }
      ],
      pointsToRemember: [
        'Prefix (++a / --a): change variable FIRST, use new value.',
        'Postfix (a++ / a--): use current value FIRST, change variable after.',
        'Never apply ++ or -- to literals (5++) or math expressions ((a+b)++).',
        'Never write a++ and ++a on the same variable twice in the same line (undefined behavior).'
      ],
      commonMistakes: [
        'Expecting printf("%d", a++); to print the incremented value immediately.',
        'Writing printf("%d %d", a++, ++a); where compiler argument order is unpredictable.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 1 • STAGE 5: Spot the Bugs (Dividing, Remainder & Shorthand Traps)
  // =========================================================================
  {
    id: 'c-u2-t1-s5',
    topicId: 'c-u2-t1',
    unitId: 'c-unit-2',
    courseId: 'c',
    stageNumber: 5,
    title: 'Debug Arithmetic, Assignment & ++/-- Bugs',
    subtitle: 'Catch Real Student Mistakes Before the GCC Compiler Does',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Four Tiny Lines, Four Embarrassing Bugs',
        scenario:
          'A classmate wrote a marks-percentage program: it compiled fine or threw weird errors, gave 0% for 45/50 marks, and printed garbage on `++`. Can you act as the code reviewer and spot why?',
        hookQuestion: 'Why did `float pct = (45 / 50) * 100;` print `0.00` instead of `90.00`?',
        missionGoal:
          'Recognize and fix the 4 classic arithmetic/assignment/inc-dec bugs students make in Unit 2.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-II • Common Arithmetic & Update Rules (Pages 2–7)',
        definition:
          'Clean C arithmetic requires matching operand types for /, using % strictly on integers, putting modifiable variables on the left of =/++/--, and respecting shorthand parentheses.',
        keyPoints: [
          '(45 / 50) evaluates to integer 0 BEFORE multiplying by 100 — making float result 0.0!',
          'Using % on float/double fails compilation; only integers have remainders with %.',
          'Incrementing constants (10++) or writing 10 = x fails because constants have no writable variable box.'
        ]
      },
      learningObjectives: [
        'Diagnose unexpected zero results caused by early integer division.',
        'Spot illegal % on floats and illegal ++ on constants or expressions.',
        'Correct broken C expressions into clean working code.'
      ],
      terminology: [
        { term: 'Zero Truncation Bug', definition: 'Getting 0 because a smaller int divided by a larger int happened before multiplying (e.g., 45 / 50 = 0).' },
        { term: 'Type Cast (float)x', definition: 'Temporarily treating an integer variable as a float so / keeps decimals.' }
      ],
      explanation: `Even experienced programmers fall into these 4 traps when rushing C expressions. Spot them early!

### The 4 Classic Unit-2 Bug Patterns
1. **Early Integer Division (\`(45 / 50) * 100 = 0\`)**: C computes \`45 / 50\` as \`0\` FIRST, and \`0 * 100\` is \`0\`. **Fix:** Write \`45.0 / 50 * 100\` or \`(float)marks / total * 100\`.
2. **Modulo on Float (\`10.5 % 2\`)**: \`%\` refuses decimals. **Fix:** Only use \`%\` on \`int\`, or use \`fmod(10.5, 2)\` from \`<math.h>\`.
3. **Writing \`x =+ 5\` instead of \`x += 5\`**: C silently accepts \`x = +5;\` (positive 5) instead of adding 5! **Fix:** Operator always comes BEFORE \`=\`.
4. **Writing \`(a + b)++\` or \`++10\`**: \`++\` and \`--\` must target a single variable name, never a calculation or constant.`,
      realLifeExample:
        'Calculating 45 out of 50 marks on a paper calculator works fine, but in C writing (45 / 50) * 100 accidentally gives 0% fail marks unless you write 45.0 / 50 * 100!',
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'Fixing (45 / 50) * 100',
        caption: 'Compare broken vs fixed evaluation.',
        steps: [
          { label: 'Broken: (45 / 50) * 100', detail: '45 / 50 truncates to 0 -> 0 * 100 = 0.' },
          { label: 'Fixed: (45.0 / 50) * 100', detail: '45.0 / 50 = 0.90 -> 0.90 * 100 = 90.00.' }
        ]
      },
      gameConfig: {
        mode: 'mistake-finder',
        title: 'Spot the Bug in These 3 C Lines!',
        instructions: 'Find which line causes a compile error or gives the wrong math answer.',
        challenges: [
          {
            id: 'bug1',
            prompt: 'Spot the hidden zero-division bug in this line:',
            code: 'int marks = 45, total = 50;\nfloat pct = (marks / total) * 100;',
            options: ['Works accurately (prints 90.0)', 'Bug! marks / total truncates to int 0 first', 'Compile Error on * 100', 'Invalid printf specifier'],
            correctIndex: 1,
            explanation: 'Bug! marks / total is int / int = 0! Cast (float)marks / total to get 90.00.'
          },
          {
            id: 'bug2',
            prompt: 'Which line causes a compile error with ++?',
            code: 'int x = 10;\nint next = ++(x + 1);',
            options: ['Valid! Sets next = 12', 'Compile Error! ++ needs a variable, not (x + 1)', 'Prints 10', 'Sets x = 11'],
            correctIndex: 1,
            explanation: 'Compile Error! ++ needs a modifiable variable name (l-value), not an expression like (x + 1).'
          },
          {
            id: 'bug3',
            prompt: 'Why does GCC reject this line?',
            code: 'double r = 9.5 % 2.0;',
            options: ['Modulo % only works on integers, never float/double', 'Missing semicolon', 'r must be float', 'Cannot assign 2.0'],
            correctIndex: 0,
            explanation: 'Compile Error! Modulo % only works on integer types, never float or double.'
          }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int marks = 45, total = 50;

    // Wrong way (integer division first):
    float wrongPct = (marks / total) * 100;

    // Right way (float cast before /):
    float rightPct = ((float)marks / total) * 100;

    printf("Wrong percentage: %.2f%%\\n", wrongPct);
    printf("Right percentage: %.2f%%\\n", rightPct);
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'float wrongPct = (marks / total) * 100;', explanation: 'marks/total is 45/50 = 0, so wrongPct becomes 0.00.' },
        { line: 'float rightPct = ((float)marks / total) * 100;', explanation: 'Casting marks to float forces decimal division 0.90, giving 90.00.' }
      ],
      expectedOutput: 'Wrong percentage: 0.00%\nRight percentage: 90.00%',
      codingLab: {
        title: 'Fix the Broken Percentage & Remainder Code',
        challenge:
          'Fix the percentage formula for `scored = 38, maxMarks = 50` so it prints `76.00%`, and replace the broken `float` `%` with integer remainder `50 % 12`.',
        starterCode: `#include <stdio.h>

int main() {
    int scored = 38, maxMarks = 50;
    float pct = (scored / maxMarks) * 100; // Fix this line!
    int rem = 50 % 12;

    printf("Percent: %.2f%% | Remainder: %d\\n", pct, rem);
    return 0;
}`,
        expectedOutput: 'Percent: 76.00% | Remainder: 2',
        validationKeywords: ['float', '%'],
        hints: [
          'Change (scored / maxMarks) to ((float)scored / maxMarks).',
          'Verify 38.0 / 50 * 100 prints 76.00% and 50 % 12 prints 2.'
        ]
      },
      practiceQuestions: [
        {
          id: 'u2-t1-s5-q1',
          difficulty: 'Easy',
          question: 'What does float avg = (8 + 9) / 2; store in avg?',
          options: ['8.5', '8.0', '9.0', 'Compile Error'],
          correctIndex: 1,
          hint: '17 / 2 is still int / int!',
          explanation: '8 + 9 is 17 (int). Dividing int 17 by int 2 gives 8, then saves 8.0 in avg. Use / 2.0 for 8.5.'
        },
        {
          id: 'u2-t1-s5-q2',
          difficulty: 'Medium',
          question: 'Which statement actually adds 5 to score?',
          options: ['score =+ 5;', 'score += 5;', '5 += score;', 'score ++ 5;'],
          correctIndex: 1,
          hint: 'Check where the + sign sits relative to =.',
          explanation: 'score += 5 adds 5 to score. score =+ 5 sets score to +5!'
        },
        {
          id: 'u2-t1-s5-q3',
          difficulty: 'Difficult',
          question: 'If x = 4, what is wrong with y = ++(x * 2);?',
          options: [
            'Nothing, y becomes 9',
            '++ cannot be used on a calculated expression (x * 2)',
            'Multiplication has lower precedence',
            'x is too small'
          ],
          correctIndex: 1,
          hint: 'Can C increment a temporary math result back into memory?',
          explanation: '++ and -- require a modifiable variable box (l-value), not an expression like (x * 2).'
        }
      ],
      pointsToRemember: [
        'Divide using at least one float/double (e.g. (float)a / b or / 2.0) whenever you want decimal answers.',
        'Use % only on integers.',
        'Write +=, -=, etc. with the math symbol BEFORE =.',
        'Apply ++ and -- only on single variables.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 1 • STAGE 6: Topic 1 Lab & Calculator Mastery
  // =========================================================================
  {
    id: 'c-u2-t1-s6',
    topicId: 'c-u2-t1',
    unitId: 'c-unit-2',
    courseId: 'c',
    stageNumber: 6,
    title: 'Topic 1 Lab: Live Calculator & Number Extractor',
    subtitle: 'Combine Arithmetic, Shorthand & Increment Operators in a Complete Program',
    passingScorePercent: 60,
    xpReward: 120,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Put Everything in Topic 1 to Work!',
        scenario:
          'In real C exams and coding rounds, questions combine `%` to pull digits out of a number, `/` to shrink it, `+=` to keep totals, and `++` to count steps.',
        hookQuestion: 'How do you extract the last digit of 478 using just ONE operator?',
        missionGoal:
          'Combine arithmetic, modulo digit extraction, shorthand updates, and ++/-- to build a complete calculator & digit analyzer.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-II • Topic 1 Synthesis (Pages 1–7)',
        definition:
          'Combining arithmetic operators (+, -, *, /, %), shorthand updates (+=, /=), and ++/-- lets C manipulate numbers cleanly step by step.',
        keyPoints: [
          'n % 10 always gives the last digit of any positive integer n (478 % 10 = 8).',
          'n /= 10 removes the last digit cleanly using integer truncation (478 / 10 = 47).',
          'Prefix ++n and postfix n++ track step counts cleanly.'
        ]
      },
      learningObjectives: [
        'Use % 10 and /= 10 together to extract and sum digits of a number.',
        'Combine +, -, *, /, %, +=, and ++ in a complete working C program.',
        'Pass inputs via scanf or fixed test values cleanly.'
      ],
      terminology: [
        { term: 'Digit Extraction (% 10)', definition: 'Dividing by 10 leaves the rightmost unit digit as remainder.' },
        { term: 'Digit Removal (/= 10)', definition: 'Integer division by 10 drops the rightmost digit.' }
      ],
      explanation: `Here is one of the coolest C tricks built purely from **Arithmetic**, **Assignment**, and **Increment** operators:

### How to Break Apart a 3-Digit Number (e.g., \`478\`)
1. **Get last digit**: \`478 % 10\` → **\`8\`**
2. **Drop last digit**: \`478 /= 10\` → **\`47\`**
3. **Repeat**: \`47 % 10\` → **\`7\`**, then \`47 /= 10\` → **\`4\`**, then \`4 % 10\` → **\`4\`**.
4. **Sum them up**: \`sum += digit;\` → \`8 + 7 + 4 = 19\`!`,
      realLifeExample:
        'ATMs and vending machines use the exact same / and % trick to break ₹275 into 2×₹100 notes, 1×₹50 note, 1×₹20 note, and ₹5 coins!',
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'Shrinking 478 Digit by Digit',
        caption: 'Watch % 10 and /= 10 peel off digits.',
        steps: [
          { label: 'n = 478', detail: '478 % 10 gives 8; 478 /= 10 makes n = 47.' },
          { label: 'n = 47', detail: '47 % 10 gives 7; 47 /= 10 makes n = 4.' },
          { label: 'n = 4', detail: '4 % 10 gives 4; total sum = 8 + 7 + 4 = 19.' }
        ]
      },
      gameConfig: {
        mode: 'sequence',
        title: 'Order the Steps to Get the Middle Digit of 478',
        instructions: 'Drag the steps from bottom into the empty boxes to extract the middle digit (7) of n = 478.',
        sequenceItems: [
          { id: 'd1', label: 'Start with n = 478', detail: 'Original 3-digit integer.' },
          { id: 'd2', label: 'Shrink n using n /= 10', detail: 'Integer division removes 8, leaving n = 47.' },
          { id: 'd3', label: 'Extract digit with n % 10', detail: '47 % 10 gives remainder 7.' },
          { id: 'd4', label: 'Print or add 7 to sum', detail: 'Store the extracted middle digit.' }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int n = 478;
    int sum = 0;

    sum += n % 10; // adds 8
    n /= 10;       // n becomes 47

    sum += n % 10; // adds 7
    n /= 10;       // n becomes 4

    sum += n % 10; // adds 4
    printf("Sum of digits of 478 = %d\\n", sum);
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'sum += n % 10;', explanation: 'Extracts the current last digit and adds it to sum.' },
        { line: 'n /= 10;', explanation: 'Cuts off the last digit using integer division.' }
      ],
      expectedOutput: 'Sum of digits of 478 = 19',
      codingLab: {
        title: 'Extract Units & Tens Digits and Compute Cash Notes',
        challenge:
          'Given `int amount = 270;`, compute how many `100`-rupee notes (`notes100 = amount / 100`), remaining amount (`amount %= 100`), how many `50`-rupee notes (`notes50 = amount / 50`), and remaining rupees (`amount %= 50`). Print `100s: 2 | 50s: 1 | Rem: 20`.',
        starterCode: `#include <stdio.h>

int main() {
    int amount = 270;
    int notes100 = 0, notes50 = 0;

    // Fill using / and %=

    printf("100s: %d | 50s: %d | Rem: %d\\n", notes100, notes50, amount);
    return 0;
}`,
        expectedOutput: '100s: 2 | 50s: 1 | Rem: 20',
        validationKeywords: ['/', '%='],
        hints: [
          'notes100 = amount / 100; amount %= 100;',
          'notes50 = amount / 50; amount %= 50;'
        ]
      },
      practiceQuestions: [
        {
          id: 'u2-t1-s6-q1',
          difficulty: 'Easy',
          question: 'Which expression extracts the rightmost digit of integer num = 529?',
          options: ['num / 10', 'num % 10', 'num * 10', 'num % 100'],
          correctIndex: 1,
          hint: 'Remainder when dividing by 10 is the last digit.',
          explanation: '529 % 10 gives 9.'
        },
        {
          id: 'u2-t1-s6-q2',
          difficulty: 'Medium',
          question: 'If n = 529 and you run n /= 10; twice, what is n?',
          options: ['52', '5', '9', '29'],
          correctIndex: 1,
          hint: 'Each /= 10 drops one digit from the right.',
          explanation: 'First /= 10 gives 52; second /= 10 gives 5.'
        },
        {
          id: 'u2-t1-s6-q3',
          difficulty: 'Difficult',
          question: 'What is the output of: int a = 4; a += ++a; ?',
          options: ['8', '9', '10', 'Undefined / avoid writing this'],
          correctIndex: 3,
          hint: 'Does a change twice between sequence points?',
          explanation: 'Modifying a twice without a sequence point (both ++a and a +=) triggers undefined behavior in C. Always separate them onto two lines!'
        }
      ],
      pointsToRemember: [
        '% 10 extracts the last digit; /= 10 removes the last digit.',
        'Shorthand +=, -=, *=, /=, %= keep accumulator code concise.',
        'Always write safe, clear single-update lines instead of clever multi-++ tricks.'
      ]
    }
  }
];
