import { Unit, Quiz } from '@/types';

export const cUnit1: Unit = {
  id: 'c-unit-1',
  courseId: 'c',
  unitNumber: 1,
  title: 'Introduction to Program Planning & C Programming',
  description:
    'Master the fundamentals of problem solving with algorithms and flowcharts, explore C history, tokens, 32 keywords, identifiers, constants, variables, data types, storage classes, and variable modifiers.',
  estimatedHours: 6.0,
  quizId: 'quiz-c-1',
  published: true,
  topics: [
    {
      id: 'c-u1-t1',
      unitId: 'c-unit-1',
      courseId: 'c',
      order: 1,
      title: 'Program Design Tools – Algorithms & Flowcharts',
      summary:
        'Learn how program design plans solutions before coding using step-by-step Algorithms (Finiteness, Definiteness, Effectiveness, Generality, Input/Output) and pictorial Flowcharts (Oval, Parallelogram, Rectangle, Diamond, Circle, Arrow).',
      content: {
        definition:
          'Program design is the process of creating a plan or a set of instructions for a computer program that enables it to solve a particular problem using tools like algorithms and flowcharts.',
        syntax:
          'Step 1: Start -> Input Data -> Process / Decision -> Output Result -> Stop',
        codeSnippet: `#include <stdio.h>\n\nint main() {\n    int num1 = 15, num2 = 25, sum;\n    sum = num1 + num2;\n    printf("Sum = %d\\n", sum);\n    return 0;\n}`,
        keyConcepts: [
          'Five characteristics of algorithms: Finiteness, Definiteness, Effectiveness, Generality, Input/Output',
          'Standard algorithms: Addition, Area of Circle, Swapping two numbers, Largest of three numbers',
          'Six standard flowchart symbols: Oval (Terminal), Parallelogram (I/O), Rectangle (Process), Diamond (Decision), Circle (Connector), Arrow (Flow)',
          'Flowchart construction for Area of Circle and Even/Odd decision logic'
        ],
        quickRevision: [
          'Algorithm = ordered, finite, step-by-step English instructions on paper.',
          'Flowchart = graphical/pictorial representation of an algorithm.',
          'Diamond checks YES/NO branches; Rectangle shows processing/assignment.'
        ],
        practicalLink: 'c-pr-2'
      }
    },
    {
      id: 'c-u1-t2',
      unitId: 'c-unit-1',
      courseId: 'c',
      order: 2,
      title: 'History & Structure of C Program',
      summary:
        'Trace the evolution from ALGOL 60 -> CPL -> BCPL -> B -> C by Dennis Ritchie (1972, AT&T Bell Labs), explore C importance/applications, dissect a complete C program, and master coding -> compiling -> linking -> executing.',
      content: {
        definition:
          'C is a middle-level, structured, portable programming language developed by Dennis Ritchie at AT&T Bell Laboratories in 1972, evolving from ALGOL 60, CPL, BCPL, and B.',
        syntax:
          '#include <stdio.h>\nint main() {\n    /* Statements */\n    return 0;\n}',
        codeSnippet: `#include <stdio.h>\n\nint main() {\n    printf("Welcome to DIT\\n");\n    return 0;\n}`,
        keyConcepts: [
          'Evolution timeline: ALGOL 60 (1960) -> CPL -> BCPL (1967) -> B (1970) -> Traditional C (1972) -> K&R C (1978) -> ANSI C (1983) -> ISO C (1990) -> C99',
          'Features: Efficiency, Portability, Speed, Control, Capability & only 32 keywords',
          'Structure: #include <stdio.h>, main(), braces { }, comments /* */, printf(), semicolon ;, return 0',
          'Development & execution pipeline: Specify -> Algorithm -> Code -> Compile -> Link -> Execute -> Debug'
        ],
        quickRevision: [
          'Every C program must have exactly one main() entry function.',
          'All statements terminate with a semicolon (;).',
          'Linker attaches compiled object code with C standard library routines like printf().'
        ],
        practicalLink: 'c-pr-1'
      }
    },
    {
      id: 'c-u1-t3',
      unitId: 'c-unit-1',
      courseId: 'c',
      order: 3,
      title: 'C Tokens, Keywords & Identifiers',
      summary:
        'Master the 4 categories of the C Character Set, the 6 atomic C Token families, all 32 ANSI C reserved keywords, identifier naming rules, and keyword vs identifier distinctions.',
      content: {
        definition:
          'A C Token is the smallest indivisible (atomic) unit of a C program recognized by the compiler: Keywords, Identifiers, Constants, Strings, Operators, and Special Symbols.',
        syntax:
          'Valid Identifier: [A-Za-z_][A-Za-z0-9_]* (first 31 chars significant in ANSI C, not a keyword, no spaces)',
        codeSnippet: `#include <stdio.h>\n\nint main() {\n    int first_tag = 100;\n    float average_number = 87.5;\n    printf("Count = %d, Avg = %.1f\\n", first_tag, average_number);\n    return 0;\n}`,
        keyConcepts: [
          'Character Set: Letters (A-Z, a-z), Digits (0-9), 29 Special Characters, 5 White Spaces',
          '6 C Token types: Keywords, Identifiers, Constants, Strings, Operators, Special Symbols',
          'All 32 traditional ANSI C keywords must be written in lowercase (note textbook typo "Signed" -> lowercase signed)',
          'Identifier naming rules & invalid examples (char, Price$, Group one)'
        ],
        quickRevision: [
          'C has 32 reserved keywords in ANSI C, always lowercase.',
          'Identifiers can start with a letter or underscore (_), never a digit or $.',
          'Every token is atomic: the compiler cannot break it further.'
        ],
        practicalLink: 'c-pr-2'
      }
    },
    {
      id: 'c-u1-t4',
      unitId: 'c-unit-1',
      courseId: 'c',
      order: 4,
      title: 'Constants, Variables & Basic Data Types',
      summary:
        'Master Numeric/Character/String/Backslash constants, Primary/Derived/User-defined types (including typedef, enum, arrays, functions, structures, pointers), variable declarations, initialization, scanf(), and #define symbolic constants.',
      content: {
        definition:
          'Constants are fixed values that never change during execution, whereas Variables are named memory locations that can store different values during execution, governed by Data Types.',
        syntax:
          '#define PI 3.14159\ntypedef int Sno;\nenum day {Monday = 1, Tuesday};\nint count = 0;',
        codeSnippet: `#include <stdio.h>\n#define PI 3.14159\n\ntypedef int Marks;\nenum Grade { PASS = 50, TOP = 90 };\n\nint main() {\n    Marks score = TOP;\n    float area = PI * 5 * 5;\n    printf("Score=%d Area=%.2f\\n", score, area);\n    return 0;\n}`,
        keyConcepts: [
          'Constants: Decimal/Octal (0...)/Hex (0x...), Real, Single Char (ASCII), String (\\0), 12 Escape Sequences',
          'Data types: Primary (int, short, long, signed, unsigned, float, double, long double, char, void), Derived (arrays, functions, structures, pointers), User-defined (typedef, enum)',
          'Variable declaration syntax, multiple initialization (p = q = s = 0), and scanf()',
          'Symbolic constants using #define rules & invalid #define pitfalls'
        ],
        quickRevision: [
          'String "A" ends with \\0 (2 bytes), whereas char \'A\' is 1 byte ASCII 65.',
          '#define directives never end with a semicolon and never use =.',
          'typedef creates type aliases; enum assigns integer constants starting from 0 by default.'
        ],
        practicalLink: 'c-pr-2'
      }
    },
    {
      id: 'c-u1-t5',
      unitId: 'c-unit-1',
      courseId: 'c',
      order: 5,
      title: 'Storage Classes & Variable Modifiers',
      summary:
        'Master Local vs Global variables, the 4 C Storage Classes (auto, register, static, extern), and type qualifiers const and volatile including volatile const.',
      content: {
        definition:
          'Storage classes determine a variable\'s memory location, scope (visibility), lifetime, and default initial value, while const and volatile control mutability and hardware optimization.',
        syntax:
          'auto int a; | register int r; | static int count = 0; | extern int g;\nconst int size = 40; | volatile int date; | volatile const int port = 100;',
        codeSnippet: `#include <stdio.h>\n\nvoid counter(void) {\n    static int calls = 0;\n    calls++;\n    printf("Call #%d\\n", calls);\n}\n\nint main() {\n    const int MAX = 3;\n    for (int i = 0; i < MAX; i++) counter();\n    return 0;\n}`,
        keyConcepts: [
          'Scope, Lifetime & Visibility: Global (Data segment, default 0) vs Local (Stack, garbage value)',
          'Four storage class specifiers: auto, register, static, extern',
          'const qualifier: prevents program modification and aids compiler optimization',
          'volatile and volatile const qualifiers: prevents stale caching when hardware/external code alters memory'
        ],
        quickRevision: [
          'static retains its value between function calls and lives for the whole program.',
          'static and extern default to 0; auto and register hold garbage/indeterminate values unless initialized.',
          'volatile const means the program cannot write to it, but external hardware can.'
        ],
        practicalLink: 'c-pr-4'
      }
    }
  ]
};

export const cUnit1Quiz: Quiz = {
  id: 'quiz-c-1',
  unitId: 'c-unit-1',
  courseId: 'c',
  unitTitle: 'Unit 1: Introduction to Program Planning & C Programming',
  title: 'Unit 1 Comprehensive Assessment',
  passingScorePercent: 70,
  questions: [
    {
      id: 'q-c1-1',
      question: 'Which characteristic of an algorithm requires that it must terminate after a finite number of steps?',
      options: ['Definiteness', 'Finiteness', 'Generality', 'Effectiveness'],
      correctIndex: 1,
      explanation: 'Finiteness states that an algorithm must always terminate after executing a finite number of steps.'
    },
    {
      id: 'q-c1-2',
      question: 'Which flowchart symbol is used to represent Input/Output operations such as READ or PRINT?',
      options: ['Oval', 'Rectangle', 'Parallelogram', 'Diamond'],
      correctIndex: 2,
      explanation: 'Parallelogram represents Input/Output, Oval is Terminal (Start/End), Rectangle is Process, and Diamond is Decision.'
    },
    {
      id: 'q-c1-3',
      question: 'Who designed and wrote the C programming language in 1972 at AT&T Bell Laboratories?',
      options: ['Ken Thompson', 'Martin Richards', 'Dennis Ritchie', 'Niklaus Wirth'],
      correctIndex: 2,
      explanation: 'Dennis Ritchie developed C in 1972 at AT&T Bell Laboratories, inheriting ideas from BCPL (Martin Richards) and B (Ken Thompson).'
    },
    {
      id: 'q-c1-4',
      question: 'How many reserved keywords exist in traditional ANSI C?',
      options: ['16', '24', '32', '64'],
      correctIndex: 2,
      explanation: 'Traditional ANSI C has exactly 32 reserved keywords, all written in lowercase.'
    },
    {
      id: 'q-c1-5',
      question: 'Which of the following is a VALID C identifier according to naming rules?',
      options: ['Price$', 'Group one', 'First_tag', 'char'],
      correctIndex: 2,
      explanation: 'First_tag uses only letters and underscore. Price$ has an illegal $, Group one contains a space, and char is a keyword.'
    },
    {
      id: 'q-c1-6',
      question: 'What character is automatically placed at the end of every C string constant to mark its termination?',
      options: ["'\\n'", "'\\0'", "'\\t'", "'\\a'"],
      correctIndex: 1,
      explanation: "The null character '\\0' (ASCII 0) terminates every C string constant."
    },
    {
      id: 'q-c1-7',
      question: 'Which #define directive is VALID in C?',
      options: ['#define X=2.5', '# define MAX 10', '#define N 25;', '#define PI 3.14159'],
      correctIndex: 3,
      explanation: '#define PI 3.14159 is valid. #define forbids =, spaces between # and define, and trailing semicolons.'
    },
    {
      id: 'q-c1-8',
      question: 'What are the default values of uninitialized auto (local) and static variables respectively in C?',
      options: ['0 and 0', 'Garbage value and 0', '0 and Garbage value', 'Null and -1'],
      correctIndex: 1,
      explanation: 'Uninitialized auto (automatic local) variables contain garbage/indeterminate values, whereas static and global/extern variables default to 0.'
    },
    {
      id: 'q-c1-9',
      question: 'Which combination of type qualifiers ensures the program cannot modify a variable while external hardware may change it?',
      options: ['static const', 'auto register', 'volatile const', 'extern signed'],
      correctIndex: 2,
      explanation: 'const blocks writes from the C program, while volatile forces the compiler to re-read memory on every access.'
    },
    {
      id: 'q-c1-10',
      question: 'In an enum declaration `enum day {Monday=1, Tuesday, Wednesday};`, what integer value does Wednesday get automatically?',
      options: ['1', '2', '3', '4'],
      correctIndex: 2,
      explanation: 'When Monday is explicitly set to 1, successive constants increment by 1: Tuesday = 2, Wednesday = 3.'
    }
  ]
};
