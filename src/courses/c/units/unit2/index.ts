import { Unit, Quiz } from '@/types';

export const cUnit2: Unit = {
  id: 'c-unit-2',
  courseId: 'c',
  unitNumber: 2,
  title: 'Operators and Expressions',
  description:
    'Master all 8 types of C operators, shorthand assignments, prefix/postfix ++/--, relational & logical decisions, bitwise & ternary operators, special operators (sizeof, comma, &/*), precedence with PUMA\'S REBL TAC, and <math.h> functions.',
  estimatedHours: 6.0,
  quizId: 'quiz-c-2',
  published: true,
  topics: [
    {
      id: 'c-u2-t1',
      unitId: 'c-unit-2',
      courseId: 'c',
      order: 1,
      title: 'Arithmetic, Assignment, Increment & Decrement Operators',
      summary:
        'Understand operators & operands, all 5 arithmetic operators (+, -, *, /, %), integer vs float division, shorthand assignment (+=, -=, *=, /=, %=), and prefix vs postfix ++/--.',
      content: {
        definition:
          'Operators are symbols that tell C to perform math, comparison, or memory work on values or variables (called operands).',
        syntax:
          'int sum = a + b;\na += 5;   /* same as a = a + 5 */\n++a; a++; /* prefix vs postfix increment */',
        codeSnippet: `#include <stdio.h>\n\nint main() {\n    int a = 10, b = 3;\n    printf("Sum=%d Div=%d Rem=%d\\n", a + b, a / b, a % b);\n    return 0;\n}`,
        keyConcepts: [
          '8 operator categories in C: Arithmetic, Relational, Logical, Assignment, Increment/Decrement, Conditional, Bitwise, Special',
          'Integer division drops decimals (10 / 3 = 3); modulus (%) gives remainder and works only on integers',
          'Shorthand assignment (v op= exp) avoids repeating the variable name',
          'Prefix (++a) changes first then uses; Postfix (a++) uses old value first then changes'
        ],
        quickRevision: [
          '% cannot be used on float or double.',
          'x += y + 1 means x = x + (y + 1).',
          '++ and -- work only on variables, never constants like 5++.'
        ],
        practicalLink: 'c-pr-3'
      }
    },
    {
      id: 'c-u2-t2',
      unitId: 'c-unit-2',
      courseId: 'c',
      order: 2,
      title: 'Relational & Logical Operators',
      summary:
        'Compare values with <, <=, >, >=, ==, !=, avoid the = vs == trap, and combine multiple conditions using && (AND), || (OR), and ! (NOT).',
      content: {
        definition:
          'Relational operators compare two quantities and return 1 (true) or 0 (false); Logical operators combine multiple conditions into one compound decision.',
        syntax:
          'a == b  /* equal check */   a != b  /* not equal */\n(a > 0) && (a % 2 == 0)   /* both must be true */',
        codeSnippet: `#include <stdio.h>\n\nint main() {\n    int a = 10, b = 3;\n    printf("a > b: %d | a == b: %d\\n", a > b, a == b);\n    printf("AND: %d | OR: %d\\n", (a > 5) && (b < 5), (a < 5) || (b == 3));\n    return 0;\n}`,
        keyConcepts: [
          'Relational expressions always evaluate to 1 (true) or 0 (false) in C',
          '= assigns a value while == compares two values for equality',
          '&& is true only if BOTH sides are true; || is true if AT LEAST ONE side is true; ! flips true/false',
          'Combining relational + logical checks powers real if-else decisions'
        ],
        quickRevision: [
          'True is 1 (any non-zero); False is 0.',
          'Never write = when you mean == inside a condition.'
        ],
        practicalLink: 'c-pr-4'
      }
    },
    {
      id: 'c-u2-t3',
      unitId: 'c-unit-2',
      courseId: 'c',
      order: 3,
      title: 'Bitwise & Conditional (Ternary) Operators',
      summary:
        'Write compact decisions with the ternary operator (? :) and manipulate individual bits using &, |, ^, ~, <<, and >>.',
      content: {
        definition:
          'The conditional operator (? :) picks between two values in one line, while bitwise operators (&, |, ^, ~, <<, >>) act directly on binary 0s and 1s.',
        syntax:
          'int max = (a > b) ? a : b;\nint andBits = 5 & 3;  /* 0101 & 0011 = 0001 (1) */',
        codeSnippet: `#include <stdio.h>\n\nint main() {\n    int a = 5, b = 3;\n    int max = (a > b) ? a : b;\n    printf("max=%d | 5&3=%d | 5<<1=%d\\n", max, a & b, a << 1);\n    return 0;\n}`,
        keyConcepts: [
          'Ternary syntax: (condition) ? value_if_true : value_if_false',
          'Bitwise operators: & (AND), | (OR), ^ (XOR), ~ (NOT), << (Left shift), >> (Right shift)',
          'Bitwise operators cannot be applied to float or double',
          'Left shift (<< 1) multiplies by 2; Right shift (>> 1) divides integer by 2'
        ],
        quickRevision: [
          'Ternary (? :) is the only C operator that takes 3 operands.',
          '& is Bitwise AND; && is Logical AND — never confuse them!'
        ],
        practicalLink: 'c-pr-3'
      }
    },
    {
      id: 'c-u2-t4',
      unitId: 'c-unit-2',
      courseId: 'c',
      order: 4,
      title: 'Special Operators (sizeof, comma, address)',
      summary:
        'Measure variable memory size in bytes with sizeof, chain left-to-right expressions with the comma (,) operator, and access addresses using & and *.',
      content: {
        definition:
          'Special operators give C low-level power: sizeof returns byte size at compile time, comma (,) runs expressions left-to-right returning the last one, and &/* work with memory addresses.',
        syntax:
          'sizeof(int)\nint val = (x = 10, y = 5, x + y); /* val = 15 */\nint *p = &a;',
        codeSnippet: `#include <stdio.h>\n\nint main() {\n    int a = 10;\n    int *p = &a;\n    int b = (a, 20);\n    printf("size=%zu b=%d *p=%d\\n", sizeof(a), b, *p);\n    return 0;\n}`,
        keyConcepts: [
          'sizeof returns number of bytes occupied by a variable, type, or constant',
          'Comma (,) evaluates left-to-right and yields the rightmost expression value',
          'Comma has the lowest precedence of all operators, so parentheses are needed in assignments',
          '& gives the memory address of a variable; * reads the value stored at that address'
        ],
        quickRevision: [
          'sizeof works at compile time and returns bytes.',
          'b = (10, 20) sets b to 20, while b = 10, 20 sets b to 10!'
        ],
        practicalLink: 'c-pr-16'
      }
    },
    {
      id: 'c-u2-t5',
      unitId: 'c-unit-2',
      courseId: 'c',
      order: 5,
      title: 'Operator Precedence, Associativity & Type Conversions',
      summary:
        'Convert math formulas to C, master Infix/Prefix/Postfix forms, trace two-pass evaluation & 15-level precedence with PUMA\'S REBL TAC, and use <math.h> functions.',
      content: {
        definition:
          'Precedence decides which operator runs first when operators differ, while Associativity decides left-to-right or right-to-left order when operators share the same priority.',
        syntax:
          '/* High: * / %  |  Low: + -  |  Parentheses () first */\ndouble r = sqrt(25.0); /* from <math.h> */',
        codeSnippet: `#include <stdio.h>\n#include <math.h>\n\nint main() {\n    int x = 10 + 20 * 30;\n    printf("x=%d sqrt(25)=%.1f\\n", x, sqrt(25.0));\n    return 0;\n}`,
        keyConcepts: [
          'C has no exponent operator (^ is bitwise XOR; use x*x or pow(x, y))',
          'Expression types: Infix (a + b), Prefix (+ a b), Postfix (a b +)',
          'Two-pass rule: Pass 1 evaluates * / % left-to-right; Pass 2 evaluates + - left-to-right',
          'PUMA\'S REBL TAC remembers precedence tiers; <math.h> provides sqrt, pow, ceil, floor, log, sin, tan'
        ],
        quickRevision: [
          'Parentheses () always evaluate first (innermost first).',
          'Multiplicative (* / %) are Left-to-Right; Assignment (= +=) is Right-to-Left.'
        ],
        practicalLink: 'c-pr-2'
      }
    }
  ]
};

export const cUnit2Quiz: Quiz = {
  id: 'quiz-c-2',
  unitId: 'c-unit-2',
  courseId: 'c',
  unitTitle: 'Unit 2: Operators and Expressions',
  title: 'Unit 2 Comprehensive Assessment',
  passingScorePercent: 70,
  questions: [
    {
      id: 'q-c2-1',
      question: 'What is the output of `10 / 3` and `10 % 3` in C?',
      options: ['3.33 and 1', '3 and 1', '3 and 3', '1 and 3'],
      correctIndex: 1,
      explanation: 'Integer division truncates the decimal part (10 / 3 = 3) and modulus gives the remainder (10 % 3 = 1).'
    },
    {
      id: 'q-c2-2',
      question: 'Which data type CANNOT be used with the modulus operator `%` in C?',
      options: ['int', 'short int', 'float / double', 'char'],
      correctIndex: 2,
      explanation: 'The modulus operator (%) works only with integer types and causes a compile error on float or double.'
    },
    {
      id: 'q-c2-3',
      question: 'What is printed by: `int x = 5; printf("%d ", x++); printf("%d", ++x);`?',
      options: ['5 6', '6 7', '5 7', '6 6'],
      correctIndex: 2,
      explanation: 'x++ prints 5 first then increments x to 6; ++x increments x to 7 first then prints 7.'
    },
    {
      id: 'q-c2-4',
      question: 'What integer value does a relational or logical expression return in C when the condition is TRUE?',
      options: ['1', '0', '-1', 'true string'],
      correctIndex: 0,
      explanation: 'In C, relational and logical expressions yield 1 for true and 0 for false.'
    },
    {
      id: 'q-c2-5',
      question: 'What is the result of `(5 > 3) && (3 < 2)` in C?',
      options: ['1', '0', '5', '3'],
      correctIndex: 1,
      explanation: '5 > 3 is true (1), but 3 < 2 is false (0). Logical AND (&&) is false (0) unless both sides are true.'
    },
    {
      id: 'q-c2-6',
      question: 'What is the value of `max` in `int a = 10, b = 5; int max = (a > b) ? a : b;`?',
      options: ['5', '10', '1', '0'],
      correctIndex: 1,
      explanation: 'Since a > b (10 > 5) is true, the conditional operator (? :) selects the middle expression a (10).'
    },
    {
      id: 'q-c2-7',
      question: 'Given `5` (binary 0101) and `3` (binary 0011), what is `5 ^ 3` and `5 << 1`?',
      options: ['7 and 2', '6 and 10', '1 and 10', '6 and 2'],
      correctIndex: 1,
      explanation: '5 ^ 3 = 0110 (6) using bitwise XOR, and 5 << 1 = 1010 (10) by shifting 1 bit left.'
    },
    {
      id: 'q-c2-8',
      question: 'What is stored in `value` after `int x, y, value; value = (x = 10, y = 5, x + y);`?',
      options: ['10', '5', '15', '0'],
      correctIndex: 2,
      explanation: 'The comma operator evaluates left-to-right (x=10, y=5, then x+y=15) and returns the rightmost value (15).'
    },
    {
      id: 'q-c2-9',
      question: 'What is the value of `100 / 5 % 2` in C?',
      options: ['10', '0', '1', '20'],
      correctIndex: 1,
      explanation: '/ and % share the same precedence and associate Left-to-Right: (100 / 5) % 2 = 20 % 2 = 0.'
    },
    {
      id: 'q-c2-10',
      question: 'Which `<math.h>` function rounds `2.3` UP to `3.0`?',
      options: ['floor(2.3)', 'ceil(2.3)', 'sqrt(2.3)', 'pow(2.3, 1)'],
      correctIndex: 1,
      explanation: 'ceil(x) rounds x up to the nearest integer (3.0), while floor(x) rounds down.'
    }
  ]
};
