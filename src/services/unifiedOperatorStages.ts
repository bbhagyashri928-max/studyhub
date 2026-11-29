import { Stage, CourseId } from '@/types';

/**
 * Factory to generate the EXACT 6 Gamified & Academic Learning Stages
 * for "Arithmetic, Assignment, Increment & Decrement Operators"
 * Compatible with both C (c-u2-t1) and C++ (cpp-u2-t4) courses.
 */
export function createOperatorStages(courseId: CourseId, unitId: string, topicId: string): Stage[] {
  const isCpp = courseId === 'cpp';
  const prefix = isCpp ? 'std::cout <<' : 'printf(';

  return [
    // =========================================================================
    // STAGE 1: Arithmetic Adventure
    // =========================================================================
    {
      id: `${topicId}-s1`,
      topicId,
      unitId,
      courseId,
      stageNumber: 1,
      title: 'Arithmetic Adventure',
      subtitle: '+, -, *, /, % & Integer vs Floating-Point Division',
      content: {
        learningObjectives: [
          'Define the term "Operator" and "Operand" as per university examination standards.',
          'Identify and apply all five arithmetic operators: Addition (+), Subtraction (-), Multiplication (*), Division (/), and Modulus (%).',
          'Understand unary minus and its behavior in negating operand values.',
          'Master integer division truncation mechanics (e.g. 7 / 2 = 3) vs floating-point promotion.',
          'Explain why the modulus operator (%) is strictly prohibited on floating-point data types.',
          'Solve university numerical problems and write complete C/C++ arithmetic programs.'
        ],
        definitions: [
          'An **Operator** is a symbol that tells the computer processor to perform specific mathematical, logical, or relational manipulations on data values.',
          'The data values or variables on which an operator acts are called **Operands**. In `a + b`, `+` is the operator, while `a` and `b` are operands.',
          '**Arithmetic Operators** are binary operators that perform basic arithmetic computations (+, -, *, /, %) on numerical constants and variables.',
          '**Integer Division** occurs when both operands are integers; any fractional/decimal remainder is discarded (truncated towards zero).',
          '**Modulus Division (%)** produces the integer remainder resulting from dividing the left operand by the right operand (e.g., `5 % 3 = 2`).'
        ],
        terminology: [
          { term: 'Operator', definition: 'A symbolic token representing an operation to be performed on one or more operands.' },
          { term: 'Operand', definition: 'The target value, constant, or variable acted upon by an operator.' },
          { term: 'Binary Operator', definition: 'An operator requiring exactly two operands (e.g., a + b, x * y).' },
          { term: 'Unary Operator', definition: 'An operator requiring only a single operand (e.g., unary minus -x, ++x).' },
          { term: 'Truncation', definition: 'The process in integer division where the decimal fraction is eliminated without rounding.' }
        ],
        explanation: `Arithmetic operators form the computational engine of any programming language. 
In C and C++, arithmetic operations follow strict mathematical and memory rules:

### The Five Fundamental Arithmetic Operators:
1. **Addition (+)**: Computes the algebraic sum of two operands. Also serves as unary plus (\`+a\`).
2. **Subtraction (-)**: Subtracts the right operand from the left operand. Also serves as unary minus (\`-a\`), which multiplies its operand by -1.
3. **Multiplication (*)**: Multiplies two numerical operands.
4. **Division (/)**: Divides numerator by denominator. 
   - **Integer Division**: If both operands are integers (\`int / int\`), the result is strictly an integer. E.g., \`10 / 3 = 3\` and \`6 / 3 = 2\`.
   - **Floating-Point Division**: If at least one operand is \`float\` or \`double\` (\`10.0 / 3\`), decimal precision is preserved (\`3.333333\`).
5. **Modulus (%)**: Produces the remainder after integer division. \`5 % 3 = 2\` because \`5 = (3 * 1) + 2\`.
   - **CRITICAL EXAM RULE**: Modulus \`%\` can NEVER be applied to \`float\` or \`double\` types. Doing so causes a compilation error!`,
        realLifeExample: `Imagine visiting a grocery store:
- You have ₹100 and buy an item priced ₹30: Subtraction computes your remaining balance: \`100 - 30 = ₹70\`.
- You buy 3 packets of biscuits at ₹15 each: Multiplication calculates total cost: \`3 * 15 = ₹45\`.
- Splitting ₹50 equally among 4 friends: Integer division gives each friend \`50 / 4 = ₹12\`, and modulus shows \`50 % 4 = ₹2\` leftover change!`,
        syntax: `// Syntax for Arithmetic Operations:
int sum = a + b;         // Addition
int diff = a - b;        // Subtraction
int prod = a * b;        // Multiplication
int quot = a / b;        // Integer Division (guard: b != 0)
int rem = a % b;         // Modulus Remainder (guard: b != 0)
float realDiv = (float)a / b; // Promoted Floating-Point Division`,
        solvedExamples: [
          {
            title: 'Example 1: Integer Division Truncation',
            problem: 'Evaluate `int x = 17 / 5; float y = 17 / 5; float z = 17.0 / 5;`',
            dryRunSteps: [
              'Step 1: 17 and 5 are both integer literals.',
              'Step 2: 17 / 5 performs integer division, producing 3 (fraction 0.4 discarded).',
              'Step 3: In `int x = 17 / 5`, x is assigned 3.',
              'Step 4: In `float y = 17 / 5`, 17 / 5 still yields integer 3 first, then assigned to float y as 3.000000.',
              'Step 5: In `float z = 17.0 / 5`, 17.0 is double, so 5 promotes to 5.0, resulting in 3.400000.'
            ],
            result: 'x = 3, y = 3.000000, z = 3.400000',
            explanation: 'Type promotion only happens when at least one operand is floating-point before division occurs.'
          },
          {
            title: 'Example 2: Modulus with Negative Operands',
            problem: 'Evaluate `-14 % 3` and `14 % -3` in C/C++',
            dryRunSteps: [
              'Step 1: In C99 and C++11 onward, the sign of the modulus result always matches the sign of the numerator (left operand).',
              'Step 2: -14 % 3 -> numerator is negative (-14) -> result is -2.',
              'Step 3: 14 % -3 -> numerator is positive (+14) -> result is +2.'
            ],
            result: '-14 % 3 = -2, 14 % -3 = 2',
            explanation: 'The sign of a % b depends strictly on the numerator (a), not the denominator.'
          }
        ],
        comparisonTables: [
          {
            title: 'Arithmetic Operators Specification Table',
            headers: ['Sr.No.', 'Symbol', 'Operator Name', 'Type', 'Example', 'Output Result'],
            rows: [
              ['1', '+', 'Addition / Unary Plus', 'Binary / Unary', '5 + 3', '8'],
              ['2', '-', 'Subtraction / Unary Minus', 'Binary / Unary', '5 - 3', '2'],
              ['3', '*', 'Multiplication', 'Binary', '5 * 3', '15'],
              ['4', '/', 'Division', 'Binary', '6 / 3', '2'],
              ['5', '%', 'Modulus (Modulo Division)', 'Binary', '5 % 3', '2']
            ]
          },
          {
            title: 'Integer Division vs Floating-Point Division',
            headers: ['Feature', 'Integer Division (int / int)', 'Floating-Point Division (float / int)'],
            rows: [
              ['Operands', 'Both numerator & denominator must be integers', 'At least one operand is float or double'],
              ['Result Type', 'Integer (int)', 'Floating-point (float or double)'],
              ['Fractional Part', 'Completely truncated towards zero', 'Preserved with decimal accuracy'],
              ['Example: 7 / 2', '3 (0.5 discarded)', '3.5 (via 7.0 / 2 or (float)7 / 2)'],
              ['Use Case', 'Counting items, page indexing, discrete math', 'Averages, scientific calculations, percentages']
            ]
          }
        ],
        codeSnippet: isCpp
          ? `#include <iostream>
using namespace std;

int main() {
    int a = 10, b = 3;

    cout << "--- C++ ARITHMETIC OPERATORS ---" << endl;
    cout << "Addition:       " << a << " + " << b << " = " << a + b << endl;
    cout << "Subtraction:    " << a << " - " << b << " = " << a - b << endl;
    cout << "Multiplication: " << a << " * " << b << " = " << a * b << endl;

    if (b != 0) {
        cout << "Integer Division:  " << a << " / " << b << " = " << a / b << " (fraction discarded)" << endl;
        cout << "Floating Division: " << a << ".0 / " << b << " = " << (float)a / b << endl;
        cout << "Modulus (Remainder): " << a << " % " << b << " = " << a % b << endl;
    } else {
        cout << "Division by zero is undefined!" << endl;
    }

    return 0;
}`
          : `#include <stdio.h>

int main() {
    int a = 10, b = 3;

    printf("--- C ARITHMETIC OPERATORS ---\\n");
    printf("Addition:       %d + %d = %d\\n", a, b, a + b);
    printf("Subtraction:    %d - %d = %d\\n", a, b, a - b);
    printf("Multiplication: %d * %d = %d\\n", a, b, a * b);

    if (b != 0) {
        printf("Integer Division:  %d / %d = %d (fraction discarded)\\n", a, b, a / b);
        printf("Floating Division: %d.0 / %d = %.2f\\n", a, b, (float)a / b);
        printf("Modulus (Remainder): %d %% %d = %d\\n", a, b, a % b);
    } else {
        printf("Division by zero is undefined!\\n");
    }

    return 0;
}`,
        lineByLineExplanation: [
          { line: 'int a = 10, b = 3;', explanation: 'Allocates two integer variables a and b in memory.' },
          { line: 'a + b', explanation: 'Adds 10 and 3, yielding 13.' },
          { line: 'a - b', explanation: 'Subtracts 3 from 10, yielding 7.' },
          { line: 'a * b', explanation: 'Multiplies 10 by 3, yielding 30.' },
          { line: 'a / b', explanation: 'Performs integer division 10 / 3, yielding 3.' },
          { line: '(float)a / b', explanation: 'Explicit type cast converts a to float, producing 3.333333.' },
          { line: 'a % b', explanation: 'Calculates the integer remainder 10 % 3, yielding 1.' }
        ],
        expectedOutput: `--- ARITHMETIC OPERATORS ---
Addition:       10 + 3 = 13
Subtraction:    10 - 3 = 7
Multiplication: 10 * 3 = 30
Integer Division:  10 / 3 = 3 (fraction discarded)
Floating Division: 10.0 / 3 = 3.33
Modulus (Remainder): 10 % 3 = 1`,
        pointsToRemember: [
          'Integer division truncates towards zero; 7 / 2 is 3, NOT 3.5.',
          'To preserve fractions, cast at least one operand: `(float)a / b` or `1.0 * a / b`.',
          'Modulus (%) strictly requires integer operands. Using `%` on float or double triggers a compilation error.',
          'Never divide by zero: `a / 0` and `a % 0` cause an immediate OS arithmetic exception (SIGFPE).'
        ],
        commonMistakes: [
          'Writing `float avg = (a + b) / 2;` and wondering why `(5 + 4) / 2` gives `4.0` instead of `4.5`. (Fix: use `2.0` or `(float)(a + b) / 2`).',
          'Attempting to use `%` for percentage calculations (e.g. `price % 10` is remainder, NOT 10% discount).',
          'Assuming `^` is exponentiation; in C/C++, `^` is the Bitwise XOR operator!'
        ],
        revisionNotes: [
          'Operators act on operands to produce values.',
          '5 Arithmetic Operators: +, -, *, /, %.',
          'Unary minus (-x) negates value by multiplying by -1.',
          'Integer division drops decimals. Modulus gives remainder.',
          'C/C++ has no built-in operator for exponentiation (use pow() from math library).'
        ],
        examNotes: {
          marks1Questions: [
            { q: 'What is an operator in C/C++?', a: 'An operator is a symbol that directs the computer to perform specific mathematical, logical, or relational manipulations on operands.', type: 'definition' },
            { q: 'What is the output of `cout << (14 / 4);`?', a: '3 (Integer division truncates the fractional part 0.5).', type: 'syntax' },
            { q: 'True or False: The modulus operator (%) can be applied to float variables.', a: 'False. The modulus operator can only be applied to integer data types.', type: 'true_false' }
          ],
          marks2Questions: [
            { q: 'How does integer division differ from floating-point division in C/C++?', a: 'Integer division (int / int) truncates any fractional portion and returns an integer result (e.g., 7 / 2 = 3). Floating-point division occurs when at least one operand is float/double and preserves the fractional decimals (e.g., 7.0 / 2 = 3.5).' },
            { q: 'Explain the working of the modulus (%) operator with an example.', a: 'The modulus operator (%) returns the integer remainder of dividing the left operand by the right operand. For example, in `17 % 5`, 5 goes into 17 three times (15) with a remainder of 2. Hence `17 % 5 = 2`.' }
          ],
          marks4Questions: [
            {
              q: 'Explain the rules of evaluation for arithmetic expressions with high and low priority operators.',
              a: 'Arithmetic expressions are evaluated using precedence and associativity rules in two passes:\n1. Pass 1 (High Priority): Multiplication (*), Division (/), and Modulus (%) are evaluated left-to-right.\n2. Pass 2 (Low Priority): Addition (+) and Subtraction (-) are evaluated left-to-right.\n3. Parentheses () override precedence and are evaluated innermost first.',
              code: 'int res = 10 + 20 * 30 / 10 - 5;\n// Pass 1: 20 * 30 = 600 -> 600 / 10 = 60\n// Pass 2: 10 + 60 = 70 -> 70 - 5 = 65'
            }
          ],
          marks6Questions: [
            {
              q: 'Write a complete C++ program to accept two integers from the user and perform addition, subtraction, multiplication, integer division, and modulus operations. Include zero-division validation.',
              theory: 'Arithmetic operators require binary operands. When performing division and modulus, the divisor must be verified to be non-zero to prevent runtime hardware traps (SIGFPE).',
              algorithm: [
                '1. Start program and declare integer variables a, b.',
                '2. Prompt and read two integer values from standard input.',
                '3. Compute and display sum (a + b), difference (a - b), and product (a * b).',
                '4. If b != 0, compute and display quotient (a / b) and remainder (a % b).',
                '5. Else, display error message indicating division by zero is not permissible.',
                '6. Return 0 and terminate.'
              ],
              sourceCode: `#include <iostream>
using namespace std;

int main() {
    int a, b;
    cout << "Enter first integer: ";
    cin >> a;
    cout << "Enter second integer: ";
    cin >> b;

    cout << "\\n--- Arithmetic Results ---" << endl;
    cout << "Addition:       " << a + b << endl;
    cout << "Subtraction:    " << a - b << endl;
    cout << "Multiplication: " << a * b << endl;

    if (b != 0) {
        cout << "Division:       " << a / b << endl;
        cout << "Modulus:        " << a % b << endl;
    } else {
        cout << "Error: Division and modulus by zero are undefined." << endl;
    }

    return 0;
}`,
              sampleInput: '10\n3',
              expectedOutput: `Addition:       13
Subtraction:    7
Multiplication: 30
Division:       3
Modulus:        1`,
              explanation: 'Accepts 10 and 3. Calculates 10+3=13, 10-3=7, 10*3=30, integer division 10/3=3, and remainder 10%3=1.'
            }
          ]
        }
      },
      quiz: {
        question: 'What is the output of `cout << (17 / 5) << " " << (17 % 5);` in C++?',
        options: ['3.4 2', '3 2', '3 0.4', '4 2'],
        correctIndex: 1,
        explanation: '17 / 5 truncates to 3 in integer division. 17 % 5 yields remainder 2 because 17 = (5 * 3) + 2.'
      },
      published: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },

    // =========================================================================
    // STAGE 2: Assignment Mission
    // =========================================================================
    {
      id: `${topicId}-s2`,
      topicId,
      unitId,
      courseId,
      stageNumber: 2,
      title: 'Assignment Mission',
      subtitle: '=, +=, -=, *=, /=, %= & In-Place Memory Updates',
      content: {
        learningObjectives: [
          'Understand simple assignment (=) and distinguish Lvalues from Rvalues.',
          'Master all five compound assignment shorthand operators: +=, -=, *=, /=, and %%=.',
          'Understand the syntax form: `v op= exp;` which is equivalent to `v = v op (exp);` with `v` evaluated once.',
          'State the 3 core advantages of shorthand assignment operators for university exams.',
          'Recognize right-to-left associativity of assignment statements.',
          'Build a practical digital wallet balance management program.'
        ],
        definitions: [
          '**Assignment Operator (=)**: Assigns the value of an expression on the right-hand side (Rvalue) to a storage location on the left-hand side (Lvalue).',
          '**Shorthand / Compound Assignment Operators**: Operators of the form `v op= exp;` that combine an arithmetic operation with assignment in a concise, efficient single operation.',
          '**Lvalue (Left-value)**: An expression that designates a modifiable memory location (such as a variable name).',
          '**Rvalue (Right-value)**: The data value produced by an expression that is stored into an Lvalue.'
        ],
        terminology: [
          { term: 'Lvalue', definition: 'A memory location locator; the entity on the left side of `=`. Must be modifiable.' },
          { term: 'Rvalue', definition: 'The value to be stored; can be a constant, variable, or complex expression.' },
          { term: 'Compound Assignment', definition: 'An operator like `+=` that modifies the target variable in place without repeating its name.' },
          { term: 'Right-to-Left Associativity', definition: 'When chained (`a = b = c = 5;`), evaluation proceeds from right to left.' }
        ],
        explanation: `Assignment operators are fundamental to storing computational results in memory.
The basic assignment operator is \`=\`. In addition, C and C++ provide a powerful set of **shorthand assignment operators**:

### General Form of Shorthand Operators:
\`\`\`c
v op= exp;
\`\`\`
Where:
- \`v\` is a variable (Lvalue)
- \`exp\` is an expression (Rvalue)
- \`op\` is an arithmetic binary operator (\`+\`, \`-\`, \`*\`, \`/\`, \`%\`)

The statement \`v op= exp;\` is strictly equivalent to:
\`\`\`c
v = v op (exp);
\`\`\`
**Crucial Note**: The variable \`v\` is evaluated only ONCE. For example, \`x += y + 1;\` expands to \`x = x + (y + 1);\`.

### Three Primary Advantages of Shorthand Assignment Operators (University Exam Favorite):
1. **No Repetition of LHS**: What appears on the left-hand side need not be repeated, making code easier to write.
2. **Concise & Readable**: Statements are more compact and clearer to read.
3. **More Efficient**: The compiler generates optimized assembly instructions because the target variable address is computed only once.`,
        realLifeExample: `Think of a digital bank account or mobile wallet:
- Start balance: \`int balance = 500;\` (Wallet initialized with ₹500).
- Deposit ₹100: \`balance += 100;\` (Expands to \`balance = balance + 100\`, balance is now ₹600).
- Spend ₹50: \`balance -= 50;\` (Expands to \`balance = balance - 50\`, balance is now ₹550).
- Double balance via bonus: \`balance *= 2;\` (Balance is now ₹1100).
- Split among 4 accounts: \`balance /= 4;\` (Balance is now ₹275).`,
        syntax: `v = exp;       // Simple assignment
v += exp;      // Equivalent to: v = v + (exp);
v -= exp;      // Equivalent to: v = v - (exp);
v *= exp;      // Equivalent to: v = v * (exp);
v /= exp;      // Equivalent to: v = v / (exp);
v %= exp;      // Equivalent to: v = v % (exp);`,
        solvedExamples: [
          {
            title: 'Example 1: Expression Grouping in Compound Assignment',
            problem: 'If `int x = 5; int y = 2;`, evaluate `x += y + 3;`',
            dryRunSteps: [
              'Step 1: Compound assignment `x += exp` groups the entire right-hand expression with parentheses: `x = x + (y + 3)`.',
              'Step 2: Evaluate (y + 3) -> (2 + 3) = 5.',
              'Step 3: Evaluate x + 5 -> 5 + 5 = 10.',
              'Step 4: Store 10 back into x.'
            ],
            result: 'x = 10',
            explanation: '`x += y + 3` is NOT `x = x + y + 3` evaluated loosely; the entire right side is parenthesized.'
          },
          {
            title: 'Example 2: Chained Assignment Associativity',
            problem: 'Evaluate `int a, b, c; a = b = c = 25;`',
            dryRunSteps: [
              'Step 1: Assignment has Right-to-Left associativity.',
              'Step 2: First, `c = 25` assigns 25 to c and returns 25.',
              'Step 3: Next, `b = 25` assigns 25 to b and returns 25.',
              'Step 4: Finally, `a = 25` assigns 25 to a.'
            ],
            result: 'a = 25, b = 25, c = 25',
            explanation: 'Chained assignments initialize multiple variables conveniently from right to left.'
          }
        ],
        comparisonTables: [
          {
            title: 'Simple Assignment vs Shorthand Assignment',
            headers: ['Simple Assignment Statement', 'Equivalent Shorthand Operator', 'Meaning / Operation'],
            rows: [
              ['a = a + 1;', 'a += 1;', 'Increment a by 1'],
              ['a = a - 1;', 'a -= 1;', 'Decrement a by 1'],
              ['a = a * (n + 1);', 'a *= n + 1;', 'Multiply a by (n + 1)'],
              ['a = a / (n + 1);', 'a /= n + 1;', 'Divide a by (n + 1)'],
              ['a = a % b;', 'a %= b;', 'Assign remainder of a / b to a']
            ]
          }
        ],
        codeSnippet: isCpp
          ? `#include <iostream>
using namespace std;

int main() {
    int balance = 500;
    cout << "Initial Wallet Balance: ₹" << balance << endl;

    balance += 100; // Salary deposit: 500 + 100
    cout << "After += 100 (Deposit): ₹" << balance << endl;

    balance -= 50;  // Grocery bill: 600 - 50
    cout << "After -= 50 (Spend):    ₹" << balance << endl;

    balance *= 2;   // Investment bonus: 550 * 2
    cout << "After *= 2 (Doubled):   ₹" << balance << endl;

    balance /= 4;   // Split across 4 funds: 1100 / 4
    cout << "After /= 4 (Quarter):   ₹" << balance << endl;

    balance %= 100; // Remaining loose change: 275 % 100
    cout << "After %= 100 (Change):  ₹" << balance << endl;

    return 0;
}`
          : `#include <stdio.h>

int main() {
    int balance = 500;
    printf("Initial Wallet Balance: Rs. %d\\n", balance);

    balance += 100; // Deposit: 500 + 100
    printf("After += 100 (Deposit): Rs. %d\\n", balance);

    balance -= 50;  // Spend: 600 - 50
    printf("After -= 50 (Spend):    Rs. %d\\n", balance);

    balance *= 2;   // Doubled: 550 * 2
    printf("After *= 2 (Doubled):   Rs. %d\\n", balance);

    balance /= 4;   // Quarter: 1100 / 4
    printf("After /= 4 (Quarter):   Rs. %d\\n", balance);

    balance %= 100; // Change: 275 % 100
    printf("After %= 100 (Change):  Rs. %d\\n", balance);

    return 0;
}`,
        lineByLineExplanation: [
          { line: 'int balance = 500;', explanation: 'Initializes integer variable balance with ₹500.' },
          { line: 'balance += 100;', explanation: 'Adds 100 directly to balance. Value becomes 600.' },
          { line: 'balance -= 50;', explanation: 'Subtracts 50 directly from balance. Value becomes 550.' },
          { line: 'balance *= 2;', explanation: 'Multiplies balance by 2 in-place. Value becomes 1100.' },
          { line: 'balance /= 4;', explanation: 'Divides balance by 4. Value becomes 275.' },
          { line: 'balance %= 100;', explanation: 'Computes 275 % 100. Balance becomes 75.' }
        ],
        expectedOutput: `Initial Wallet Balance: ₹500
After += 100 (Deposit): ₹600
After -= 50 (Spend):    ₹550
After *= 2 (Doubled):   ₹1100
After /= 4 (Quarter):   ₹275
After %= 100 (Change):  ₹75`,
        pointsToRemember: [
          'In `v op= exp`, `exp` is always evaluated first as if surrounded by parentheses: `x *= y + 2` is `x = x * (y + 2)`.',
          'Compound assignment operators are atomic tokens; do NOT place spaces between characters (`+=` is valid, `+ =` is a syntax error).',
          'Lvalue must be a modifiable variable. Constant values like `10 += x;` are illegal.',
          'Always initialize accumulator variables before using compound operators.'
        ],
        commonMistakes: [
          'Confusing assignment (`=`) with equality check (`==`) in conditional checks: `if (x = 5)` assigns 5, `if (x == 5)` checks equality.',
          'Assuming `x *= y + 1` means `x = x * y + 1`. That is wrong! It expands to `x = x * (y + 1)`.',
          'Placing spaces inside the operator: `x + = 5;` will fail compilation.'
        ],
        revisionNotes: [
          'Assignment stores expression result in variable.',
          'Shorthand form: v op= exp is equivalent to v = v op (exp).',
          '3 Advantages: no repetition of LHS, more concise, faster execution.',
          'Associativity of assignment operators is Right-to-Left.'
        ],
        examNotes: {
          marks1Questions: [
            { q: 'What is the syntax of shorthand assignment operators?', a: 'v op= exp; where v is a variable, op is a binary arithmetic operator, and exp is an expression.', type: 'syntax' },
            { q: 'What is the associativity of assignment operators in C/C++?', a: 'Right-to-Left (e.g., a = b = c = 10).', type: 'syntax' },
            { q: 'What is the expansion of `x *= y + 2;`?', a: 'x = x * (y + 2);', type: 'definition' }
          ],
          marks2Questions: [
            { q: 'What are the advantages of shorthand assignment operators?', a: '1. What appears on the left-hand side need not be repeated, making statements easier to write.\n2. The statement is more concise and easier to read.\n3. The statement is more efficient because the variable address is evaluated only once.' },
            { q: 'Differentiate between = and == operators in C/C++.', a: '`=` is the assignment operator used to store a value into a variable (e.g. `a = 5;`). `==` is the relational equality operator used to compare whether two values are equal, returning 1 (true) or 0 (false).' }
          ],
          marks4Questions: [
            {
              q: 'Trace the value of variable `m` after executing the following statements: `int m = 20; m += 10; m -= 5; m *= 2; m /= 5; m %= 4;`',
              a: 'Step-by-step trace:\n1. Initial: m = 20\n2. m += 10 -> m = 20 + 10 = 30\n3. m -= 5 -> m = 30 - 5 = 25\n4. m *= 2 -> m = 25 * 2 = 50\n5. m /= 5 -> m = 50 / 5 = 10\n6. m %= 4 -> m = 10 % 4 = 2\nFinal value of m = 2.',
              dryRun: '20 -> 30 -> 25 -> 50 -> 10 -> 2'
            }
          ],
          marks6Questions: [
            {
              q: 'Write a C++ program to demonstrate the use of all compound assignment operators on an integer variable initialized with 25. Print the value of the variable after each operation.',
              theory: 'Compound assignment operators perform an arithmetic operation and store the result back into the variable in one step. This question tests +=, -=, *=, /=, and %= sequentially.',
              algorithm: [
                '1. Start and declare integer variables a = 25, b = 5.',
                '2. Apply a += b and display result (30).',
                '3. Apply a -= b and display result (25).',
                '4. Apply a *= b and display result (125).',
                '5. Apply a /= b and display result (25).',
                '6. Apply a %= b and display result (0).',
                '7. Terminate.'
              ],
              sourceCode: `#include <iostream>
using namespace std;

int main() {
    int a = 25, b = 5;
    cout << "Initial a: " << a << ", b: " << b << endl;

    a += b;
    cout << "a += b: " << a << endl;

    a -= b;
    cout << "a -= b: " << a << endl;

    a *= b;
    cout << "a *= b: " << a << endl;

    a /= b;
    cout << "a /= b: " << a << endl;

    a %= b;
    cout << "a %= b: " << a << endl;

    return 0;
}`,
              sampleInput: 'None',
              expectedOutput: `Initial a: 25, b: 5
a += b: 30
a -= b: 25
a *= b: 125
a /= b: 25
a %= b: 0`,
              explanation: 'Demonstrates sequentially adding, subtracting, multiplying, dividing, and taking remainder using shorthand operators.'
            }
          ]
        }
      },
      quiz: {
        question: 'If `int x = 8; x += 3 * 2;`, what is the final value of x?',
        options: ['14', '22', '16', '11'],
        correctIndex: 0,
        explanation: 'Multiplication (3 * 2 = 6) has higher precedence than +=. Then x += 6 results in 8 + 6 = 14.'
      },
      published: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },

    // =========================================================================
    // STAGE 3: Increment & Decrement Arena
    // =========================================================================
    {
      id: `${topicId}-s3`,
      topicId,
      unitId,
      courseId,
      stageNumber: 3,
      title: 'Increment & Decrement Arena',
      subtitle: '++, --, Prefix vs Postfix Fundamentals',
      content: {
        learningObjectives: [
          'Define the Increment (++) and Decrement (--) operators.',
          'Understand unary operator requirements: operands MUST be variables (Lvalues).',
          'Learn the four forms: `++m`, `m++`, `--m`, and `m--`.',
          'Master the 4 fundamental university exam rules governing ++ and --.',
          'Understand prefix (pre-increment/decrement) vs postfix (post-increment/decrement).',
          'Trace standalone increment/decrement operations vs expressions.'
        ],
        definitions: [
          '**Increment Operator (++)**: A unary operator that adds exactly 1 to its operand. Form: `++m;` or `m++;`. Equivalent to `m = m + 1;` or `m += 1;`.',
          '**Decrement Operator (--)**: A unary operator that subtracts exactly 1 from its operand. Form: `--m;` or `m--;`. Equivalent to `m = m - 1;` or `m -= 1;`.',
          '**Prefix Notation (++m, --m)**: The operator precedes the operand. The variable is incremented/decremented FIRST before its value is used in the expression.',
          '**Postfix Notation (m++, m--)**: The operator follows the operand. The original value of the variable is used in the expression FIRST, and then the variable is incremented/decremented afterwards.'
        ],
        terminology: [
          { term: 'Unary Operator', definition: 'An operator that requires only one variable operand.' },
          { term: 'Prefix (++m)', definition: 'Change first, use updated value.' },
          { term: 'Postfix (m++)', definition: 'Use current value first, change afterwards.' },
          { term: 'Side Effect', definition: 'The modification of the variable value stored in memory resulting from ++ or --.' }
        ],
        explanation: `In computer programming, counting up by 1 and counting down by 1 occur constantly (in loops, scoreboards, vote counters, and array traversals).
C and C++ provide the two specialized unary operators: \`++\` and \`--\`.

### 4 Mandatory University Rules for ++ and -- Operators (From Exam Notes):
1. **Require Variable as Operand**: Increment and decrement operators are unary operators and strictly require a variable as their operand. You CANNOT write \`5++\` or \`(x + y)++\`.
2. **Postfix Evaluation Rule**: When postfix \`++\` (or \`--\`) is used in an expression, the expression is evaluated first using the original value of the variable, and THEN the variable is incremented (or decremented) by 1.
3. **Prefix Evaluation Rule**: When prefix \`++\` (or \`--\`) is used in an expression, the variable is incremented (or decremented) FIRST, and then the expression is evaluated using the new value of the variable.
4. **Precedence and Associativity**: The precedence and associativity of prefix \`++\` and \`--\` are the same as unary \`+\` and \`-\` (Precedence 2, Right-to-Left). Postfix \`++\` and \`--\` belong to Precedence 1 (Left-to-Right).

### Standalone Statement Rule:
When used alone as a statement on its own line:
\`\`\`cpp
m++; // or ++m;
\`\`\`
Both statements produce the exact same final result: the variable \`m\` is incremented by 1!`,
        realLifeExample: `Consider a live stadium turnstile or YouTube video likes counter:
- When a fan walks through the gate, the gate sensor triggers: \`attendees++;\` (Increments count by 1).
- In a sports match scoreboard, every goal scored runs: \`homeScore++;\`.
- In a spaceship launch countdown timer: \`--seconds;\` decrements remaining seconds: 10, 9, 8, 7... until blastoff!`,
        syntax: `// Four Syntactic Forms:
++m;   // Prefix increment: m = m + 1 (increments before use)
m++;   // Postfix increment: m = m + 1 (increments after use)
--m;   // Prefix decrement: m = m - 1 (decrements before use)
m--;   // Postfix decrement: m = m - 1 (decrements after use)`,
        solvedExamples: [
          {
            title: 'Example 1: Standalone Sequential Increment/Decrement',
            problem: 'Trace: `int a = 10; a++; a--; ++a; --a;`',
            dryRunSteps: [
              'Step 1: a is initialized to 10.',
              'Step 2: a++ -> a increments to 11.',
              'Step 3: a-- -> a decrements to 10.',
              'Step 4: ++a -> a increments to 11.',
              'Step 5: --a -> a decrements to 10.'
            ],
            result: 'Final value of a = 10',
            explanation: 'When used on separate lines, prefix and postfix have identical end results on the variable.'
          },
          {
            title: 'Example 2: Output of Direct Print Statements',
            problem: 'What is printed by: `int a = 10; cout << a++; cout << a--;`',
            dryRunSteps: [
              'Step 1: a starts at 10.',
              'Step 2: cout << a++ uses postfix. It prints the CURRENT value (10), then increments a to 11 in memory.',
              'Step 3: cout << a-- uses postfix. It prints the CURRENT value (11), then decrements a to 10 in memory.'
            ],
            result: 'Outputs 10 followed by 11',
            explanation: 'Postfix hands over the existing value to cout before updating memory.'
          }
        ],
        comparisonTables: [
          {
            title: 'Prefix vs Postfix Comparison Table',
            headers: ['Attribute', 'Prefix (++a / --a)', 'Postfix (a++ / a--)'],
            rows: [
              ['Position of Operator', 'Before the operand (e.g. ++count)', 'After the operand (e.g. count++)'],
              ['Order of Execution', 'Change first, then evaluate', 'Evaluate with current value, then change'],
              ['Precedence Level', 'Level 2 (Unary, Right-to-Left)', 'Level 1 (Highest, Left-to-Right)'],
              ['Return Value in Expression', 'Returns the NEW, updated value', 'Returns a copy of the OLD value'],
              ['Standalone Effect', 'Increments/decrements variable by 1', 'Increments/decrements variable by 1 (identical)']
            ]
          }
        ],
        codeSnippet: isCpp
          ? `#include <iostream>
using namespace std;

int main() {
    int count = 5;
    cout << "Starting Count: " << count << endl;

    // 1. Postfix increment demonstration
    cout << "count++ prints: " << count++ << " (printed old value 5, now count is " << count << ")" << endl;

    // 2. Prefix increment demonstration
    cout << "++count prints: " << ++count << " (incremented first to 7, then printed 7)" << endl;

    // 3. Postfix decrement demonstration
    cout << "count-- prints: " << count-- << " (printed old value 7, now count is " << count << ")" << endl;

    // 4. Prefix decrement demonstration
    cout << "--count prints: " << --count << " (decremented first to 5, then printed 5)" << endl;

    return 0;
}`
          : `#include <stdio.h>

int main() {
    int count = 5;
    printf("Starting Count: %d\\n", count);

    // 1. Postfix increment
    printf("count++ prints: %d (now count is %d)\\n", count++, count);

    // 2. Prefix increment
    printf("++count prints: %d (now count is %d)\\n", ++count, count);

    // 3. Postfix decrement
    printf("count-- prints: %d (now count is %d)\\n", count--, count);

    // 4. Prefix decrement
    printf("--count prints: %d (now count is %d)\\n", --count, count);

    return 0;
}`,
        lineByLineExplanation: [
          { line: 'int count = 5;', explanation: 'Initializes variable count to 5.' },
          { line: 'count++', explanation: 'Yields 5 to output, then count becomes 6.' },
          { line: '++count', explanation: 'Increments count to 7 first, then yields 7 to output.' },
          { line: 'count--', explanation: 'Yields 7 to output, then count becomes 6.' },
          { line: '--count', explanation: 'Decrements count to 5 first, then yields 5 to output.' }
        ],
        expectedOutput: `Starting Count: 5
count++ prints: 5 (printed old value 5, now count is 6)
++count prints: 7 (incremented first to 7, then printed 7)
count-- prints: 7 (printed old value 7, now count is 6)
--count prints: 5 (decremented first to 5, then printed 5)`,
        pointsToRemember: [
          'Operands of ++ and -- must be variables; writing `10++` or `(a + b)++` causes a compilation error.',
          'In loops (for, while), `i++` and `++i` as step expressions are identical in final effect.',
          'Never modify the same variable twice in an unsequenced expression (like `i = i++`), which is undefined behavior.'
        ],
        commonMistakes: [
          'Attempting `const int x = 5; x++;` (Constants cannot be modified).',
          'Writing `(a * b)++` (Cannot increment temporary expression results).',
          'Thinking `count++` increments count twice because of the double plus sign.'
        ],
        revisionNotes: [
          '++ adds 1; -- subtracts 1.',
          'Unary operators acting on a single variable.',
          'Prefix: changes before expression evaluation.',
          'Postfix: changes after expression evaluation.',
          'Standalone ++a; and a++; have identical results.'
        ],
        examNotes: {
          marks1Questions: [
            { q: 'What do ++ and -- operators do?', a: '++ adds exactly 1 to its operand; -- subtracts exactly 1 from its operand.', type: 'definition' },
            { q: 'Can ++ be applied to constants like `5++`?', a: 'No, increment and decrement operators require a modifiable variable (Lvalue) as their operand.', type: 'syntax' },
            { q: 'What is the value of `x` after `int x = 10; ++x;`?', a: '11', type: 'syntax' }
          ],
          marks2Questions: [
            { q: 'State the difference between prefix and postfix increment operators.', a: 'In prefix increment (++x), the variable is incremented by 1 first, and then the new value is used in the expression. In postfix increment (x++), the current value of the variable is used in the expression first, and then the variable is incremented by 1.' },
            { q: 'State two rules for using ++ and -- operators in C/C++.', a: '1. They are unary operators that strictly require a variable as their operand.\n2. When used with a variable in an expression, postfix evaluates using the original value before changing, while prefix changes the variable before evaluating.' }
          ],
          marks4Questions: [
            {
              q: 'What will be the output of the following code snippet? Explain step-by-step:\nint x = 5;\ncout << x++ << endl;\ncout << ++x << endl;',
              a: 'Step-by-step trace:\n1. x is initialized to 5.\n2. In `cout << x++`, postfix increment is used: the current value of x (5) is printed first, and then x is incremented to 6 in memory.\n3. In `cout << ++x`, prefix increment is used: x is incremented from 6 to 7 in memory first, and then the new value (7) is printed.\nOutput:\n5\n7'
            }
          ],
          marks6Questions: [
            {
              q: 'Write a program to demonstrate the use of increment and decrement operators on an integer entered by the user.',
              theory: 'Increment (++) and decrement (--) operators modify variable storage by +1 and -1. Demonstrates both prefix and postfix mechanisms.',
              algorithm: [
                '1. Start and prompt user for an integer number.',
                '2. Read number into variable n.',
                '3. Display original value.',
                '4. Display value during and after n++ (postfix increment).',
                '5. Display value during and after ++n (prefix increment).',
                '6. Display value during and after n-- (postfix decrement).',
                '7. Display value during and after --n (prefix decrement).',
                '8. Terminate.'
              ],
              sourceCode: `#include <iostream>
using namespace std;

int main() {
    int n;
    cout << "Enter an integer: ";
    cin >> n;

    cout << "Initial Value: " << n << endl;
    cout << "During n++:    " << n++ << " | After: " << n << endl;
    cout << "During ++n:    " << ++n << " | After: " << n << endl;
    cout << "During n--:    " << n-- << " | After: " << n << endl;
    cout << "During --n:    " << --n << " | After: " << n << endl;

    return 0;
}`,
              sampleInput: '10',
              expectedOutput: `Initial Value: 10
During n++:    10 | After: 11
During ++n:    12 | After: 12
During n--:    12 | After: 11
During --n:    10 | After: 10`,
              explanation: 'Demonstrates exact memory states and expression evaluation values during prefix and postfix operations.'
            }
          ]
        }
      },
      quiz: {
        question: 'What is the output of `int a = 10; cout << a++ << " " << ++a;` when executed sequentially?',
        options: ['10 12', '10 11', '11 12', '10 10'],
        correctIndex: 0,
        explanation: 'a++ prints current value 10, then increments a to 11. Then ++a increments a to 12 first and prints 12. Output is 10 12.'
      },
      published: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },

    // =========================================================================
    // STAGE 4: Pre vs Post Detective
    // =========================================================================
    {
      id: `${topicId}-s4`,
      topicId,
      unitId,
      courseId,
      stageNumber: 4,
      title: 'Pre vs Post Detective',
      subtitle: 'Execution Tracing: int a = 5; int b = a++; int c = ++a;',
      content: {
        learningObjectives: [
          'Deeply understand the exact statement-by-statement execution sequence of pre vs post operators.',
          'Trace the classic exam problem: `int a = 5; int b = a++; int c = ++a;`.',
          'Construct step-by-step memory dry-run tables showing variable states after each line.',
          'Distinguish standalone increment (`a++;`) from assignment expressions (`b = a++;`).',
          'Understand operator precedence in complex arithmetic expressions (PUMA\'S REBL TAC).',
          'Avoid unsequenced undefined behavior in C/C++ expressions.'
        ],
        definitions: [
          '**Dry-Run Table**: A systematic tabular record tracking the exact value of every variable in memory after each program statement executes.',
          '**Operator Precedence**: The priority ranking that determines which operation is evaluated first in an expression containing multiple operators.',
          '**Associativity**: The direction (Left-to-Right or Right-to-Left) in which operators of the same precedence level are evaluated.',
          '**Sequenced Execution**: The guaranteed order of evaluation specified by semicolons (sequence points) in C/C++.'
        ],
        terminology: [
          { term: 'Dry-Run', definition: 'Manually executing code step-by-step on paper to verify variable states.' },
          { term: 'Sequence Point', definition: 'A point in program execution (such as a semicolon `;`) where all previous side effects are guaranteed to be complete.' },
          { term: 'PUMA\'S REBL TAC', definition: 'The university exam mnemonic for operator precedence hierarchy.' }
        ],
        explanation: `In university examinations and technical coding interviews, questions involving the assignment of increment/decrement expressions are ubiquitous.
Let us examine the canonical benchmark:

\`\`\`cpp
int a = 5;
int b = a++;
int c = ++a;
\`\`\`

### Statement-by-Statement CPU Execution Trace:
1. **Line 1: \`int a = 5;\`**
   - Memory allocates \`a\` and initializes it to 5.
   - Values: \`a = 5\`, \`b = unassigned\`, \`c = unassigned\`.
2. **Line 2: \`int b = a++;\`**
   - \`a++\` is **postfix increment**: The original value of \`a\` (5) is assigned to \`b\` FIRST.
   - Immediately upon assignment completion, \`a\` is incremented in memory from 5 to 6.
   - Values: \`a = 6\`, \`b = 5\`, \`c = unassigned\`.
3. **Line 3: \`int c = ++a;\`**
   - \`++a\` is **prefix increment**: \`a\` is incremented FIRST from 6 to 7.
   - The new value (7) is then assigned to \`c\`.
   - Values: \`a = 7\`, \`b = 5\`, \`c = 7\`.

### Crucial Lesson: Standalone vs Expression Usage
- **Alone on a line**: \`a++;\` and \`++a;\` produce the IDENTICAL result on \`a\`.
- **Inside an expression**: \`b = a++;\` copies the old value to \`b\`, while \`c = ++a;\` copies the new value to \`c\`.`,
        realLifeExample: `Imagine boarding an amusement park roller coaster:
- **Postfix (a++)**: The ride operator checks your ticket first (records your existing number 5), and once you step through the turnstile, the turnstile ticks to 6.
- **Prefix (++a)**: The ride operator clicks the turnstile counter first (ticking from 6 to 7), and then stamps your ticket with the new number 7!`,
        syntax: `int a = 5;
int b = a++; // b gets 5, then a becomes 6
int c = ++a; // a becomes 7, then c gets 7`,
        solvedExamples: [
          {
            title: 'Example 1: Classic Three-Variable Trace',
            problem: 'Trace: `int a = 5; int b = a++; int c = ++a;`',
            dryRunSteps: [
              'Line 1: int a = 5; -> [a = 5]',
              'Line 2: int b = a++; -> [b gets 5], then [a increments to 6]',
              'Line 3: int c = ++a; -> [a increments to 7], then [c gets 7]'
            ],
            result: 'a = 7, b = 5, c = 7',
            explanation: 'b receives the pre-incremented value of a (5), while c receives the post-incremented value of a (7).'
          },
          {
            title: 'Example 2: Decrement Sequence Investigation',
            problem: 'Trace: `int x = 10; int y = --x; int z = x--;`',
            dryRunSteps: [
              'Line 1: x = 10.',
              'Line 2: --x decrements x from 10 to 9 first, then assigns 9 to y. [x = 9, y = 9]',
              'Line 3: x-- assigns current value 9 to z first, then decrements x from 9 to 8. [x = 8, z = 9]'
            ],
            result: 'x = 8, y = 9, z = 9',
            explanation: 'y gets 9 (pre-decrement); z gets 9 (post-decrement before drop to 8).'
          }
        ],
        comparisonTables: [
          {
            title: 'Dry-Run Memory Trace Table',
            headers: ['Line No.', 'Statement Executed', 'Action in Memory', 'Value of a', 'Value of b', 'Value of c'],
            rows: [
              ['Line 1', 'int a = 5;', 'Allocate & initialize a', '5', 'undefined', 'undefined'],
              ['Line 2', 'int b = a++;', 'b = 5 (old a), then a = 6', '6', '5', 'undefined'],
              ['Line 3', 'int c = ++a;', 'a = 7 (new a), then c = 7', '7', '5', '7'],
              ['Line 4', 'cout << a << b << c;', 'Print final values', '7', '5', '7']
            ]
          },
          {
            title: 'PUMA\'S REBL TAC Precedence Mnemonic',
            headers: ['Letter', 'Operator Category', 'Operators', 'Associativity'],
            rows: [
              ['P', 'Postfix', '() [] . -> ++ --', 'Left-to-Right'],
              ['U', 'Unary / Prefix', '++ -- + - ! ~ * & sizeof', 'Right-to-Left'],
              ['M', 'Multiplicative', '* / %', 'Left-to-Right'],
              ['A', 'Additive', '+ -', 'Left-to-Right'],
              ['S', 'Shift', '<< >>', 'Left-to-Right'],
              ['R', 'Relational', '< <= > >=', 'Left-to-Right'],
              ['E', 'Equality', '== !=', 'Left-to-Right'],
              ['B', 'Bitwise', '& ^ |', 'Left-to-Right'],
              ['L', 'Logical', '&& ||', 'Left-to-Right'],
              ['T', 'Ternary', '?:', 'Right-to-Left'],
              ['A', 'Assignment', '= += -= *= /= %=', 'Right-to-Left'],
              ['C', 'Comma', ',', 'Left-to-Right']
            ]
          }
        ],
        codeSnippet: isCpp
          ? `#include <iostream>
using namespace std;

int main() {
    int a = 5;
    cout << "Step 1: Initial a = " << a << endl;

    int b = a++;
    cout << "Step 2: After int b = a++:" << endl;
    cout << "        b = " << b << " (received old value of a)" << endl;
    cout << "        a = " << a << " (incremented after assignment)" << endl;

    int c = ++a;
    cout << "Step 3: After int c = ++a:" << endl;
    cout << "        a = " << a << " (incremented before assignment)" << endl;
    cout << "        c = " << c << " (received new value of a)" << endl;

    cout << "\\nFinal Memory Values: a = " << a << ", b = " << b << ", c = " << c << endl;
    return 0;
}`
          : `#include <stdio.h>

int main() {
    int a = 5;
    printf("Step 1: Initial a = %d\\n", a);

    int b = a++;
    printf("Step 2: After int b = a++:\\n");
    printf("        b = %d (received old value of a)\\n", b);
    printf("        a = %d (incremented after assignment)\\n", a);

    int c = ++a;
    printf("Step 3: After int c = ++a:\\n");
    printf("        a = %d (incremented before assignment)\\n", a);
    printf("        c = %d (received new value of a)\\n", c);

    printf("\\nFinal Memory Values: a = %d, b = %d, c = %d\\n", a, b, c);
    return 0;
}`,
        lineByLineExplanation: [
          { line: 'int a = 5;', explanation: 'Line 1: Allocates variable a and assigns 5.' },
          { line: 'int b = a++;', explanation: 'Line 2: Postfix increment. Assigns current value 5 to b, then increments a to 6.' },
          { line: 'int c = ++a;', explanation: 'Line 3: Prefix increment. Increments a from 6 to 7 first, then assigns 7 to c.' },
          { line: 'cout << a << b << c;', explanation: 'Line 4: Outputs final values: 7, 5, 7.' }
        ],
        expectedOutput: `Step 1: Initial a = 5
Step 2: After int b = a++:
        b = 5 (received old value of a)
        a = 6 (incremented after assignment)
Step 3: After int c = ++a:
        a = 7 (incremented before assignment)
        c = 7 (received new value of a)

Final Memory Values: a = 7, b = 5, c = 7`,
        pointsToRemember: [
          'In `b = a++`, b gets the old value (5), then a becomes 6.',
          'In `c = ++a`, a becomes 7 first, then c gets 7.',
          'Remember the memory mnemonic: PUMA\'S REBL TAC for precedence order.',
          'Avoid unsequenced expressions like `a = ++a + a++` which cause undefined behavior.'
        ],
        commonMistakes: [
          'Thinking `b = a++` gives `b = 6`. It does not! Postfix assigns the old value first.',
          'Writing complex expressions that modify the same variable twice without a sequence point.'
        ],
        revisionNotes: [
          'Pre-increment: ++x (increments first, then returns new value).',
          'Post-increment: x++ (returns old value, then increments).',
          'Classic trace: a=5 -> b=a++ (b=5, a=6) -> c=++a (a=7, c=7).',
          'PUMA mnemonic helps remember complete C/C++ precedence.'
        ],
        examNotes: {
          marks1Questions: [
            { q: 'What are the final values of `a` and `b` after: `int a = 3; int b = a++;`?', a: 'a = 4, b = 3', type: 'syntax' },
            { q: 'What does the "P" stand for in PUMA\'S REBL TAC?', a: 'Postfix operators ((), [], ->, ., ++, --).', type: 'definition' },
            { q: 'True or False: `b = ++a;` assigns the incremented value to b.', a: 'True. Pre-increment increments a first and then assigns the updated value to b.', type: 'true_false' }
          ],
          marks2Questions: [
            { q: 'Explain why `int b = a++;` assigns the old value of `a` to `b`.', a: 'Postfix increment (a++) has the property of evaluating the expression using the current, un-incremented value of the variable. After the assignment expression completes, the variable `a` is incremented in memory.' },
            { q: 'State the precedence and associativity of postfix vs prefix increment operators.', a: 'Postfix increment (a++) has Precedence 1 (highest) with Left-to-Right associativity. Prefix increment (++a) has Precedence 2 with Right-to-Left associativity.' }
          ],
          marks4Questions: [
            {
              q: 'Given the code snippet below, draw the step-by-step dry-run table showing values of a, b, and c:\nint a = 5;\nint b = a++;\nint c = ++a;',
              a: 'Dry Run Table:\n1. After `int a = 5;`: a = 5, b = unassigned, c = unassigned.\n2. After `int b = a++;`: b = 5, a = 6, c = unassigned.\n3. After `int c = ++a;`: a = 7, c = 7, b = 5.\nFinal values: a = 7, b = 5, c = 7.'
            }
          ],
          marks6Questions: [
            {
              q: 'Write a C++ program to demonstrate the difference between prefix and postfix increment and decrement inside assignment expressions. Provide dry run and output.',
              theory: 'Tests understanding of pre vs post evaluation order when combined with assignment statements.',
              algorithm: [
                '1. Start and declare integer variables a = 5, b, c, x = 10, y, z.',
                '2. Assign b = a++ and print a, b.',
                '3. Assign c = ++a and print a, c.',
                '4. Assign y = --x and print x, y.',
                '5. Assign z = x-- and print x, z.',
                '6. Terminate.'
              ],
              sourceCode: `#include <iostream>
using namespace std;

int main() {
    int a = 5;
    int b = a++;
    int c = ++a;

    cout << "--- Increment Trace ---" << endl;
    cout << "a = " << a << ", b = " << b << ", c = " << c << endl;

    int x = 10;
    int y = --x;
    int z = x--;

    cout << "\\n--- Decrement Trace ---" << endl;
    cout << "x = " << x << ", y = " << y << ", z = " << z << endl;

    return 0;
}`,
              sampleInput: 'None',
              expectedOutput: `--- Increment Trace ---
a = 7, b = 5, c = 7

--- Decrement Trace ---
x = 8, y = 9, z = 9`,
              explanation: 'In increment trace: b gets 5 (a becomes 6), c gets 7 (a becomes 7). In decrement trace: y gets 9 (x becomes 9), z gets 9 (x becomes 8).'
            }
          ]
        }
      },
      quiz: {
        question: 'What are the values of a, b, and c after: `int a = 5; int b = a++; int c = ++a;`?',
        options: ['a = 7, b = 5, c = 7', 'a = 7, b = 6, c = 7', 'a = 6, b = 5, c = 6', 'a = 7, b = 5, c = 6'],
        correctIndex: 0,
        explanation: 'In b = a++, b gets 5 and a becomes 6. In c = ++a, a becomes 7 and c gets 7. Final: a = 7, b = 5, c = 7.'
      },
      published: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },

    // =========================================================================
    // STAGE 5: Operator Bug Hunter
    // =========================================================================
    {
      id: `${topicId}-s5`,
      topicId,
      unitId,
      courseId,
      stageNumber: 5,
      title: 'Operator Bug Hunter',
      subtitle: '= vs ==, Div-by-Zero, Float Modulus & Syntax Traps',
      content: {
        learningObjectives: [
          'Identify and repair the 5 most common operator bugs in C/C++.',
          'Distinguish accidental assignment in conditions (`if (a = b)`) from equality checks (`if (a == b)`).',
          'Detect and fix floating-point modulus compile-time errors.',
          'Prevent catastrophic division-by-zero runtime crashes (SIGFPE) using defensive guards.',
          'Identify token spacing syntax errors in compound operators (`+ =` vs `+=`).',
          'Debug uninitialized accumulator variables and understand undefined behavior.'
        ],
        definitions: [
          '**Syntax Error**: A violation of programming language grammatical rules that prevents compilation (e.g. `price % 2.5` or `x + = 10`).',
          '**Logical Error**: A flaw in program logic that produces incorrect results even though code compiles (e.g. `if (balance = 100)`).',
          '**Runtime Error / SIGFPE**: An error that occurs during program execution causing OS termination, such as division by zero.',
          '**Defensive Programming**: Writing guard conditions (e.g. `if (b != 0)`) to ensure code behaves safely under all input conditions.'
        ],
        terminology: [
          { term: 'SIGFPE', definition: 'Signal Floating-Point Exception: OS interrupt triggered by division by zero.' },
          { term: 'Lvalue Required', definition: 'Compiler error when trying to assign to a non-modifiable entity.' },
          { term: 'Garbage Value', definition: 'Unpredictable leftover memory data present in an uninitialized local variable.' }
        ],
        explanation: `Even experienced developers make operator mistakes. In this stage, you master debugging the 5 most critical operator traps:

### The 5 Classic Operator Pitfalls:
1. **Accidental Assignment in \`if\` conditions (\`=\` vs \`==\`)**:
   - *Bug*: \`if (balance = 100)\` assigns 100 to balance! Because 100 is non-zero (true), the condition ALWAYS fires, granting unauthorized access!
   - *Fix*: Use equality operator: \`if (balance == 100)\`.
2. **Applying Modulus (%) to Floating-Point Types**:
   - *Bug*: \`float rem = 10.5 % 3;\` causes compile error: *"invalid operands of types 'float' and 'int' to binary 'operator%'"*.
   - *Fix*: Modulus strictly requires integers. For floating-point remainder, cast to int or use \`fmod()\` from \`<cmath>\`.
3. **Fatal Division by Zero (SIGFPE Crash)**:
   - *Bug*: \`int avg = sum / count;\` when \`count == 0\` causes an immediate program crash.
   - *Fix*: Always guard division: \`if (count != 0) { avg = sum / count; }\`.
4. **Spacing Between Compound Operator Tokens**:
   - *Bug*: \`score + = 10;\` fails compilation because \`+ =\` is split into two separate tokens.
   - *Fix*: Remove space: \`score += 10;\`.
5. **Using Compound Assignment on Uninitialized Variables**:
   - *Bug*: \`int total; total += 10;\` reads garbage memory and adds 10, producing unpredictable garbage.
   - *Fix*: Always initialize: \`int total = 0;\`.`,
        realLifeExample: `In 1996, the European Space Agency's Ariane 5 rocket exploded 37 seconds after liftoff due to a 64-bit floating-point to 16-bit integer conversion overflow bug, destroying a $500 million satellite payload!
Careful defensive coding around arithmetic and operators protects systems from fatal failures.`,
        syntax: `// Bug Repairs:
if (balance == 100) { ... }  // Equality check, not assignment
int rem = (int)price % 5;    // Cast float to integer for %
if (b != 0) { q = a / b; }   // Defensive zero-division guard
total += 10;                 // No spaces in compound operator
int sum = 0; sum += val;     // Initialize accumulator first!`,
        solvedExamples: [
          {
            title: 'Bug Case 1: Equality vs Assignment',
            problem: 'Fix: `int status = 0; if (status = 1) { cout << "Active"; }`',
            dryRunSteps: [
              'Original code uses single = which assigns 1 to status.',
              'The expression (status = 1) evaluates to 1 (true), so the block always executes.',
              'Fix: Replace = with == comparison operator: `if (status == 1)`.'
            ],
            result: 'Fixed: `if (status == 1)`',
            explanation: '`==` compares without modifying the variable.'
          },
          {
            title: 'Bug Case 2: Guarding Division',
            problem: 'Fix: `int average = total / studentCount;` when studentCount may be zero.',
            dryRunSteps: [
              'If studentCount is 0, CPU attempts hardware division by zero and triggers SIGFPE.',
              'Fix: Add defensive conditional check: `if (studentCount != 0) { average = total / studentCount; } else { average = 0; }`.'
            ],
            result: 'Fixed with non-zero guard condition.',
            explanation: 'Always guard divisor before executing / or %.'
          }
        ],
        comparisonTables: [
          {
            title: 'Operator Bug Diagnostics & Repair Guide',
            headers: ['Trap ID', 'Buggy Code Pattern', 'Compiler / Runtime Symptom', 'Corrected Solution'],
            rows: [
              ['Trap 1', 'if (x = 5)', 'Logical error: assigns 5 and always evaluates true', 'if (x == 5)'],
              ['Trap 2', 'float r = 10.5 % 3;', 'Compile error: invalid operands to binary operator%', 'int r = (int)10.5 % 3;'],
              ['Trap 3', 'int res = a / 0;', 'Runtime Crash: Floating point exception (SIGFPE)', 'if (b != 0) res = a / b;'],
              ['Trap 4', 'score + = 10;', 'Compile error: expected expression before = token', 'score += 10;'],
              ['Trap 5', 'int total; total += 5;', 'Logical error: adds 5 to unpredictable garbage value', 'int total = 0; total += 5;']
            ]
          }
        ],
        codeSnippet: isCpp
          ? `#include <iostream>
using namespace std;

int main() {
    cout << "--- 5 OPERATOR BUGS REPAIRED ---" << endl;

    // Trap 1: Equality vs Assignment
    int balance = 0;
    if (balance == 100) {
        cout << "Balance is 100" << endl;
    } else {
        cout << "Bug 1 Fixed: Correctly compared balance using ==" << endl;
    }

    // Trap 2: Modulus with integer cast
    float price = 19.95;
    int remainder = (int)price % 5;
    cout << "Bug 2 Fixed: Cast to int -> 19 % 5 = " << remainder << endl;

    // Trap 3: Zero-division guard
    int count = 0, total = 50;
    if (count != 0) {
        cout << "Average: " << total / count << endl;
    } else {
        cout << "Bug 3 Fixed: Guarded against zero division!" << endl;
    }

    // Trap 4 & 5: Clean initialized compound assignment
    int score = 0;
    score += 25;
    cout << "Bug 4 & 5 Fixed: Initialized score with 0, score += 25 is " << score << endl;

    return 0;
}`
          : `#include <stdio.h>

int main() {
    printf("--- 5 OPERATOR BUGS REPAIRED ---\\n");

    // Trap 1: Equality vs Assignment
    int balance = 0;
    if (balance == 100) {
        printf("Balance is 100\\n");
    } else {
        printf("Bug 1 Fixed: Correctly compared balance using ==\\n");
    }

    // Trap 2: Modulus with integer cast
    float price = 19.95;
    int remainder = (int)price % 5;
    printf("Bug 2 Fixed: Cast to int -> 19 %% 5 = %d\\n", remainder);

    // Trap 3: Zero-division guard
    int count = 0, total = 50;
    if (count != 0) {
        printf("Average: %d\\n", total / count);
    } else {
        printf("Bug 3 Fixed: Guarded against zero division!\\n");
    }

    // Trap 4 & 5: Clean initialized compound assignment
    int score = 0;
    score += 25;
    printf("Bug 4 & 5 Fixed: Initialized score with 0, score += 25 is %d\\n", score);

    return 0;
}`,
        lineByLineExplanation: [
          { line: 'if (balance == 100)', explanation: 'Fixes Trap 1: uses == comparison instead of accidental assignment =.' },
          { line: '(int)price % 5', explanation: 'Fixes Trap 2: casts float to int so modulus % is legally defined.' },
          { line: 'if (count != 0)', explanation: 'Fixes Trap 3: guards against division by zero.' },
          { line: 'int score = 0; score += 25;', explanation: 'Fixes Traps 4 & 5: eliminates space in += and initializes accumulator with 0.' }
        ],
        expectedOutput: `--- 5 OPERATOR BUGS REPAIRED ---
Bug 1 Fixed: Correctly compared balance using ==
Bug 2 Fixed: Cast to int -> 19 % 5 = 4
Bug 3 Fixed: Guarded against zero division!
Bug 4 & 5 Fixed: Initialized score with 0, score += 25 is 25`,
        pointsToRemember: [
          'Always use double == inside conditional if statements.',
          'Never use % on float or double operands.',
          'Always verify divisor != 0 before dividing.',
          'Never put spaces inside compound operators: +=, -=, *=, /=, %%=.'
        ],
        commonMistakes: [
          'Writing `if (x = 0)` and expecting it to compare. It sets x to 0 and evaluates to false!',
          'Assuming uninitialized local variables default to zero. In C/C++, they hold random garbage memory!'
        ],
        revisionNotes: [
          'Single = is assignment; double == is equality.',
          'Division by zero triggers fatal SIGFPE runtime signal.',
          'Modulus is strictly an integer operation.',
          'Initialize accumulators with 0 before +=.'
        ],
        examNotes: {
          marks1Questions: [
            { q: 'What is the error in: `float x = 5.5; int rem = x % 2;`?', a: 'Compilation error: modulus operator (%) is not defined for floating-point types.', type: 'syntax' },
            { q: 'What happens when dividing by zero in C/C++ at runtime?', a: 'The program crashes immediately due to a Floating-Point Exception (SIGFPE).', type: 'definition' },
            { q: 'What is the syntax error in `count + = 1;`?', a: 'Invalid token separation; there must be no space between `+` and `=` in compound operators.', type: 'syntax' }
          ],
          marks2Questions: [
            { q: 'Why is `if (a = 5)` considered a dangerous logical bug in C/C++?', a: 'Single `=` is the assignment operator. Writing `if (a = 5)` assigns 5 to `a` and evaluates to 5 (non-zero/true). This means the if-block executes unconditionally regardless of what `a` was previously, and unintentionally alters `a`.' },
            { q: 'How should a programmer guard against division by zero in an arithmetic program?', a: 'By wrapping the division operation in a conditional check: `if (divisor != 0) { result = dividend / divisor; } else { /* handle error */ }`.' }
          ],
          marks4Questions: [
            {
              q: 'Locate and correct the four errors in the following C++ code snippet:\nint main() {\n  float num = 10.5;\n  int count;\n  count + = 5;\n  int rem = num % 2;\n  if (count = 5) cout << "Five";\n}',
              a: 'Errors & Corrections:\n1. `int count;` is uninitialized -> Correct: `int count = 0;`\n2. `count + = 5;` has space -> Correct: `count += 5;`\n3. `num % 2;` uses float with % -> Correct: `(int)num % 2;`\n4. `if (count = 5)` uses assignment -> Correct: `if (count == 5)`'
            }
          ],
          marks6Questions: [
            {
              q: 'Write a robust C++ program to calculate the average score of a student. Demonstrate defensive coding by handling zero subjects, validating positive scores, and using compound operators safely.',
              theory: 'Defensive programming requires input validation before performing division to prevent SIGFPE exceptions.',
              algorithm: [
                '1. Start and prompt user for number of subjects.',
                '2. Read subjects count.',
                '3. If subjects <= 0, display error and terminate safely.',
                '4. Initialize totalScore = 0.',
                '5. Loop through each subject, read score, and add using totalScore += score.',
                '6. Compute average = (float)totalScore / subjects.',
                '7. Display total score and average.',
                '8. Terminate.'
              ],
              sourceCode: `#include <iostream>
using namespace std;

int main() {
    int subjects;
    cout << "Enter number of subjects: ";
    cin >> subjects;

    // Defensive validation against zero or negative subjects
    if (subjects <= 0) {
        cout << "Error: Number of subjects must be greater than zero!" << endl;
        return 1;
    }

    int totalScore = 0; // Initialized accumulator
    for (int i = 1; i <= subjects; ++i) {
        int score;
        cout << "Enter score for subject " << i << ": ";
        cin >> score;
        if (score < 0) {
            cout << "Warning: Negative score detected, resetting to 0." << endl;
            score = 0;
        }
        totalScore += score; // Safe compound assignment
    }

    float average = (float)totalScore / subjects; // Floating-point division
    cout << "\\n--- Final Report ---" << endl;
    cout << "Total Score:   " << totalScore << endl;
    cout << "Average Score: " << average << endl;

    return 0;
}`,
              sampleInput: '3\n85\n90\n95',
              expectedOutput: `Total Score:   270
Average Score: 90`,
              explanation: 'Validates subjects > 0, initializes totalScore to 0, uses += safely, and casts to float for accurate decimal average.'
            }
          ]
        }
      },
      quiz: {
        question: 'Which of the following will cause a compilation error in C++?',
        options: ['float r = 10.5 % 3;', 'float r = 10.5 / 3;', 'int r = 10 % 3;', 'int r = 10 / 3;'],
        correctIndex: 0,
        explanation: 'Modulus operator (%) is strictly forbidden on floating-point operands and causes a compile-time error.'
      },
      published: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },

    // =========================================================================
    // STAGE 6: Ultimate Coding Boss
    // =========================================================================
    {
      id: `${topicId}-s6`,
      topicId,
      unitId,
      courseId,
      stageNumber: 6,
      title: 'Ultimate Coding Boss',
      subtitle: 'Mini Shopping & Score System + Comprehensive Mock Exam',
      content: {
        learningObjectives: [
          'Synthesize all operator concepts: Arithmetic, Assignment, Increment/Decrement, and Precedence.',
          'Design and build a complete Mini Shopping and Score Management System.',
          'Demonstrate mastery in handling user inputs, boundary conditions, and defensive checks.',
          'Complete the Comprehensive Final Mock Examination covering all 6 stages.',
          'Earn the prestigious Operator Master Achievement Badge.'
        ],
        definitions: [
          '**System Integration**: Combining multiple programming paradigms (arithmetic math, compound assignment accumulation, increment/decrement controls, defensive validation) into a unified application.',
          '**Mock Examination**: A comprehensive evaluation matching university question patterns (theory, definitions, output predictions, and practical coding).'
        ],
        terminology: [
          { term: 'Operator Master', definition: 'Certification of full proficiency across all C/C++ operators, precedence, and evaluation mechanics.' },
          { term: 'Billing Pipeline', definition: 'The multi-step algorithmic calculation: Subtotal = Price * Quantity -> Discount -> Tax -> Final Bill.' }
        ],
        explanation: `Welcome to the **Ultimate Coding Boss**! 
You have traveled from basic arithmetic to compound assignment, prefix/postfix execution order, and bug diagnostics.

### The Boss Mission: Mini Shopping & Score Management System
You will build an end-to-end commercial billing and customer loyalty score system that:
1. **Accepts Product Price** (\`int price\`) and validates positive pricing.
2. **Accepts Product Quantity** (\`int quantity\`) and supports increment/decrement adjustments (\`++quantity\`, \`--quantity\`).
3. **Calculates Raw Subtotal** using arithmetic multiplication (\`price * quantity\`).
4. **Applies Loyalty Discount** using compound subtraction (\`subtotal -= discountAmount\`).
5. **Applies 5% Tax** using compound addition (\`subtotal += taxAmount\`).
6. **Updates Customer Loyalty Score** using increment operations.
7. **Handles all boundary edge cases** defensively (zero quantity, zero price, negative inputs).

Upon completing the coding lab and passing the Final Mock Examination, you will unlock the **Operator Master Badge**!`,
        realLifeExample: `This is the core business logic running inside supermarket cash registers, e-commerce checkout carts (Amazon, Flipkart), and food delivery apps (Zomato, Swiggy)!
Every transaction runs arithmetic multiplication, discount deduction via \`-=\`, tax addition via \`+=\`, and loyalty point increments via \`++\`.`,
        syntax: `// Complete Integrated Pipeline:
int rawTotal = price * quantity;
int discount = (rawTotal * discountPct) / 100;
rawTotal -= discount;           // Compound deduction
int tax = (rawTotal * 5) / 100; // 5% GST
rawTotal += tax;                // Compound addition
loyaltyPoints += rawTotal / 50; // Loyalty bonus`,
        solvedExamples: [
          {
            title: 'Complete Commercial Billing Walkthrough',
            problem: 'Price = ₹250, Quantity = 2, Discount = 10%, Tax = 5%',
            dryRunSteps: [
              'Step 1: Subtotal = 250 * 2 = ₹500.',
              'Step 2: Discount = (500 * 10) / 100 = ₹50.',
              'Step 3: After discount: subtotal -= 50 -> ₹450.',
              'Step 4: Tax = (450 * 5) / 100 = ₹22.',
              'Step 5: Final Bill: subtotal += 22 -> ₹472.'
            ],
            result: 'Final Total Bill: ₹472',
            explanation: 'Demonstrates real-world sequential application of arithmetic and compound operators.'
          }
        ],
        comparisonTables: [
          {
            title: 'Complete Topic Operators Reference Summary',
            headers: ['Category', 'Operators', 'Precedence', 'Associativity', 'Key Rules'],
            rows: [
              ['Postfix', '++ --', 'Level 1', 'Left-to-Right', 'Uses current value, then modifies variable'],
              ['Prefix', '++ -- + -', 'Level 2', 'Right-to-Left', 'Modifies variable first, then evaluates'],
              ['Multiplicative', '* / %', 'Level 3', 'Left-to-Right', '% requires integers; / truncates if int/int'],
              ['Additive', '+ -', 'Level 4', 'Left-to-Right', 'Standard addition & subtraction'],
              ['Assignment', '= += -= *= /= %=', 'Level 14', 'Right-to-Left', 'v op= exp expands to v = v op (exp)']
            ]
          }
        ],
        codeSnippet: isCpp
          ? `#include <iostream>
using namespace std;

int main() {
    int price = 250;
    int quantity = 2;
    int discountPct = 10;
    int loyaltyPoints = 50;

    cout << "========================================" << endl;
    cout << "   CODEVIVA ULTIMATE SHOPPING SYSTEM    " << endl;
    cout << "========================================" << endl;

    // Defensive input check
    if (price <= 0 || quantity <= 0) {
        cout << "Error: Price and Quantity must be positive!" << endl;
        return 1;
    }

    // Complimentary item adjustment via pre-increment
    ++quantity;
    cout << "Loyalty Promo: Complimentary item added!" << endl;
    cout << "Adjusted Quantity: " << quantity << endl;

    // Step 1: Subtotal
    int subtotal = price * quantity;
    cout << "Unit Price:        ₹" << price << endl;
    cout << "Raw Subtotal:      ₹" << subtotal << endl;

    // Step 2: Discount via -=
    int discount = (subtotal * discountPct) / 100;
    subtotal -= discount;
    cout << "Discount (" << discountPct << "%):    -₹" << discount << endl;

    // Step 3: Tax via +=
    int tax = (subtotal * 5) / 100;
    subtotal += tax;
    cout << "GST (5%):          +₹" << tax << endl;

    // Step 4: Loyalty point update via ++
    ++loyaltyPoints;
    cout << "----------------------------------------" << endl;
    cout << "FINAL PAYABLE:     ₹" << subtotal << endl;
    cout << "Loyalty Balance:   " << loyaltyPoints << " pts" << endl;
    cout << "========================================" << endl;

    return 0;
}`
          : `#include <stdio.h>

int main() {
    int price = 250;
    int quantity = 2;
    int discountPct = 10;
    int loyaltyPoints = 50;

    printf("========================================\\n");
    printf("    CODEVIVA SHOPPING & BILLING SYSTEM   \\n");
    printf("========================================\\n");

    if (price <= 0 || quantity <= 0) {
        printf("Error: Price and Quantity must be positive!\\n");
        return 1;
    }

    // Complimentary item via pre-increment
    ++quantity;
    printf("Loyalty Promo: Complimentary item added!\\n");
    printf("Adjusted Quantity: %d\\n", quantity);

    int subtotal = price * quantity;
    printf("Unit Price:        Rs. %d\\n", price);
    printf("Raw Subtotal:      Rs. %d\\n", subtotal);

    int discount = (subtotal * discountPct) / 100;
    subtotal -= discount;
    printf("Discount (%d%%):    -Rs. %d\\n", discountPct, discount);

    int tax = (subtotal * 5) / 100;
    subtotal += tax;
    printf("GST (5%%):          +Rs. %d\\n", tax);

    ++loyaltyPoints;
    printf("----------------------------------------\\n");
    printf("FINAL PAYABLE:     Rs. %d\\n", subtotal);
    printf("Loyalty Balance:   %d pts\\n", loyaltyPoints);
    printf("========================================\\n");

    return 0;
}`,
        lineByLineExplanation: [
          { line: '++quantity;', explanation: 'Pre-increments quantity from 2 to 3 to reflect complimentary promotion.' },
          { line: 'int subtotal = price * quantity;', explanation: 'Calculates raw subtotal using arithmetic multiplication.' },
          { line: 'subtotal -= discount;', explanation: 'Applies discount directly using compound subtraction assignment.' },
          { line: 'subtotal += tax;', explanation: 'Applies 5% tax directly using compound addition assignment.' },
          { line: '++loyaltyPoints;', explanation: 'Increments customer loyalty score by 1.' }
        ],
        expectedOutput: `========================================
   CODEVIVA ULTIMATE SHOPPING SYSTEM    
========================================
Loyalty Promo: Complimentary item added!
Adjusted Quantity: 3
Unit Price:        ₹250
Raw Subtotal:      ₹750
Discount (10%):    -₹75
GST (5%):          +₹33
----------------------------------------
FINAL PAYABLE:     ₹708
Loyalty Balance:   51 pts
========================================`,
        pointsToRemember: [
          'Professional systems combine arithmetic, compound assignment, increment/decrement, and boundary checks.',
          'Always validate user inputs against division by zero and negative values.',
          'PUMA\'S REBL TAC dictates the order of operations in every expression.',
          'Congratulations on completing all 6 stages of Operator Mastery!'
        ],
        commonMistakes: [
          'Forgetting parentheses in discount calculation, leading to integer truncation to 0 (e.g. `10 / 100 * total` evaluates to `0 * total = 0`).',
          'Not validating inputs, leading to negative bills or zero-division crashes.'
        ],
        revisionNotes: [
          'Arithmetic (+, -, *, /, %) perform fundamental calculations.',
          'Compound assignment (+=, -=, *=, /=, %=) update memory in-place.',
          'Prefix increments before expression; Postfix increments after expression.',
          'Operator precedence controls execution order; parentheses override precedence.'
        ],
        examNotes: {
          marks1Questions: [
            { q: 'What is the precedence of assignment operators relative to arithmetic operators?', a: 'Assignment operators have significantly lower precedence (Level 14) than arithmetic operators (Levels 3 and 4).', type: 'syntax' },
            { q: 'What is an Lvalue?', a: 'An Lvalue is an expression that refers to a modifiable memory location (such as a variable name) that can appear on the left side of an assignment operator.', type: 'definition' },
            { q: 'Which operator has the lowest precedence in C/C++?', a: 'The comma operator (,) has Precedence Level 15 (lowest).', type: 'definition' }
          ],
          marks2Questions: [
            { q: 'What is operator associativity? Why is it needed?', a: 'Associativity is the rule that specifies whether operations of the same precedence level are evaluated from Left-to-Right or Right-to-Left. It is needed to resolve ambiguity when multiple operators of identical priority appear in an expression (e.g., in `100 / 5 % 2`, Left-to-Right associativity evaluates `(100 / 5) % 2`).' },
            { q: 'Explain the order of evaluation for `a + b * c - d / e`.', a: '1. First pass (High Priority): `b * c` is computed, then `d / e` is computed.\n2. Second pass (Low Priority): `a + (b * c)` is computed, and then `(d / e)` is subtracted from the result.' }
          ],
          marks4Questions: [
            {
              q: 'Evaluate the expression `x = 9 - 12 / 3 + 3 * 2 - 1` step-by-step showing the two-pass evaluation procedure.',
              a: 'Two-Pass Evaluation Procedure:\nPass 1 (High priority: *, /):\n- Step 1: 12 / 3 = 4 -> expression becomes: 9 - 4 + 3 * 2 - 1\n- Step 2: 3 * 2 = 6 -> expression becomes: 9 - 4 + 6 - 1\nPass 2 (Low priority: +, - from Left to Right):\n- Step 3: 9 - 4 = 5 -> expression becomes: 5 + 6 - 1\n- Step 4: 5 + 6 = 11 -> expression becomes: 11 - 1\n- Step 5: 11 - 1 = 10.\nFinal value of x = 10.'
            }
          ],
          marks6Questions: [
            {
              q: 'Write a comprehensive C++ program for a Supermarket Cash Register that accepts item price and quantity, applies promo discounts and taxes, handles quantity modifications using increment/decrement, and prints an itemized bill.',
              theory: 'Integrates all categories of C/C++ operators: arithmetic (+, -, *, /), compound assignment (+=, -=), increment/decrement (++), and relational/logical guards.',
              algorithm: [
                '1. Start and prompt user for item price and quantity.',
                '2. Check if price <= 0 or quantity <= 0; if so, display error and terminate.',
                '3. Calculate subtotal = price * quantity.',
                '4. If subtotal >= 500, apply 10% discount: subtotal -= (subtotal * 10) / 100.',
                '5. Add 5% GST: subtotal += (subtotal * 5) / 100.',
                '6. Display itemized receipt with final payable.',
                '7. Terminate.'
              ],
              sourceCode: `#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    float price;
    int quantity;

    cout << "Enter Item Price: ₹";
    cin >> price;
    cout << "Enter Quantity:   ";
    cin >> quantity;

    if (price <= 0 || quantity <= 0) {
        cout << "Error: Invalid inputs. Price and quantity must be positive!" << endl;
        return 1;
    }

    float subtotal = price * quantity;
    float discount = 0.0;

    // 10% discount for orders >= ₹500
    if (subtotal >= 500.0) {
        discount = subtotal * 0.10;
        subtotal -= discount;
    }

    // 5% GST
    float tax = subtotal * 0.05;
    subtotal += tax;

    cout << fixed << setprecision(2);
    cout << "\\n====================================" << endl;
    cout << "          INVOICE RECEIPT           " << endl;
    cout << "====================================" << endl;
    cout << "Item Quantity:       " << quantity << endl;
    cout << "Discount Applied:   -₹" << discount << endl;
    cout << "GST Tax (5%):       +₹" << tax << endl;
    cout << "------------------------------------" << endl;
    cout << "TOTAL AMOUNT DUE:    ₹" << subtotal << endl;
    cout << "====================================" << endl;

    return 0;
}`,
              sampleInput: '300\n2',
              expectedOutput: `====================================
          INVOICE RECEIPT           
====================================
Item Quantity:       2
Discount Applied:   -₹60.00
GST Tax (5%):       +₹27.00
------------------------------------
TOTAL AMOUNT DUE:    ₹567.00
====================================`,
              explanation: 'Subtotal is 600. Discount 10% is 60, leaving 540. 5% tax is 27. Total amount due is 567.00.'
            }
          ]
        },
        mockExam: {
          title: 'Comprehensive University Examination: Operators & Expressions',
          totalMarks: 50,
          durationMinutes: 45,
          questions: [
            {
              id: 'me-1',
              question: 'Which of the following is NOT an arithmetic operator in C/C++?',
              options: ['+', '-', '%', '&&'],
              correctAnswer: '&&',
              explanation: '&& is a logical AND operator, not an arithmetic operator.',
              conceptCategory: 'Arithmetic Operators',
              marks: 2
            },
            {
              id: 'me-2',
              question: 'What is the result of the integer division `19 / 4` in C/C++?',
              options: ['4.75', '4', '5', '3'],
              correctAnswer: '4',
              explanation: 'Integer division discards any decimal fraction: 19 / 4 = 4.',
              conceptCategory: 'Integer Division',
              marks: 2
            },
            {
              id: 'me-3',
              question: 'What is the result of `19 % 4`?',
              options: ['3', '4', '1', '4.75'],
              correctAnswer: '3',
              explanation: '19 = (4 * 4) + 3, so the integer remainder is 3.',
              conceptCategory: 'Modulus',
              marks: 2
            },
            {
              id: 'me-4',
              question: 'The statement `x += y + 1;` is strictly equivalent to which of the following?',
              options: ['x = x + y + 1;', 'x = x + (y + 1);', 'x = y + 1;', 'x = x * (y + 1);'],
              correctAnswer: 'x = x + (y + 1);',
              explanation: 'v op= exp is strictly equivalent to v = v op (exp) where the entire right-hand expression is parenthesized.',
              conceptCategory: 'Assignment Operators',
              marks: 3
            },
            {
              id: 'me-5',
              question: 'Given `int a = 5; int b = a++; int c = ++a;`, what are the final values of a, b, and c?',
              options: ['a = 7, b = 5, c = 7', 'a = 7, b = 6, c = 7', 'a = 6, b = 5, c = 6', 'a = 7, b = 5, c = 6'],
              correctAnswer: 'a = 7, b = 5, c = 7',
              explanation: 'b gets 5 (a becomes 6); c gets 7 (a becomes 7).',
              conceptCategory: 'Pre vs Post Increment',
              marks: 5
            },
            {
              id: 'me-6',
              question: 'What is the order of precedence from highest to lowest for arithmetic operators?',
              options: ['Multiplication, Division, Modulus before Addition and Subtraction', 'Addition before Multiplication', 'Modulus after Subtraction', 'All have equal precedence'],
              correctAnswer: 'Multiplication, Division, Modulus before Addition and Subtraction',
              explanation: 'High priority (*, /, %) precede low priority (+, -).',
              conceptCategory: 'Operator Precedence',
              marks: 3
            },
            {
              id: 'me-7',
              question: 'Evaluate the expression `x = 9 - 12 / 3 + 3 * 2 - 1`:',
              options: ['10', '16', '8', '12'],
              correctAnswer: '10',
              explanation: '12/3 = 4, 3*2 = 6 -> 9 - 4 + 6 - 1 = 5 + 6 - 1 = 10.',
              conceptCategory: 'Expression Evaluation',
              marks: 5
            },
            {
              id: 'me-8',
              question: 'What happens if you apply the modulus operator to float operands (e.g. `10.5 % 3`)?',
              options: ['Compilation error', 'Runtime exception', 'Returns 1.5', 'Returns 1'],
              correctAnswer: 'Compilation error',
              explanation: 'Modulus operator % can strictly operate only on integer types.',
              conceptCategory: 'Bug Prevention',
              marks: 3
            },
            {
              id: 'me-9',
              question: 'What is the associative rule for assignment operators?',
              options: ['Right-to-Left', 'Left-to-Right', 'Top-to-Bottom', 'Non-associative'],
              correctAnswer: 'Right-to-Left',
              explanation: 'Assignment operators (=, +=, -=, etc.) evaluate from right to left.',
              conceptCategory: 'Associativity',
              marks: 2
            },
            {
              id: 'me-10',
              question: 'What is printed by: `int x = 10; cout << (x > 5 ? x++ : ++x);`?',
              options: ['10', '11', '12', '9'],
              correctAnswer: '10',
              explanation: '10 > 5 is true, so x++ is evaluated. Postfix returns current value 10, then increments x to 11.',
              conceptCategory: 'Conditional & Postfix',
              marks: 3
            }
          ]
        }
      },
      quiz: {
        question: 'Which sequence of operators is used in: `int tot = p * q; tot -= d; ++q;`?',
        options: [
          'Multiplication, compound subtraction, pre-increment',
          'Addition, assignment, post-decrement',
          'Multiplication, equality comparison, pre-increment',
          'Division, subtraction, post-increment'
        ],
        correctIndex: 0,
        explanation: 'p * q is arithmetic multiplication, tot -= d is compound subtraction assignment, and ++q is pre-increment.'
      },
      published: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
  ];
}
