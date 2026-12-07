import { Stage } from '@/types';

const NOW = '2026-12-07T00:00:00Z';

export const topic3Stages: Stage[] = [
  // =========================================================================
  // TOPIC 3 • STAGE 1: Character Universe
  // =========================================================================
  {
    id: 'c-u1-t3-s1',
    topicId: 'c-u1-t3',
    unitId: 'c-unit-1',
    courseId: 'c',
    stageNumber: 1,
    title: 'Character Universe',
    subtitle: 'The 4 Categories of the C Character Set (Table 2.1 & White Spaces)',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Decoding the Compiler Alphabet',
        scenario:
          'Before English builds essays, you learn A–Z and punctuation. Before C builds operating systems, the compiler only accepts characters from one strict alphabet: the **C Character Set**!',
        hookQuestion: 'Are ₹, €, or smart curly quotes legal symbols inside C identifiers or operators?',
        missionGoal: 'Master all 4 categories of the C Character Set (Letters, Digits, Special Characters, White Spaces) from FCP Unit 1 pp.10–12.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-1 • Section 2.2 & Table 2.1 (Pages 10–12)',
        definition:
          'Character set refers to the set of all valid characters that can be used in a C source program to form words, expressions, constants, variables, and numbers.',
        keyPoints: [
          '1. Letters: Uppercase A–Z and Lowercase a–z.',
          '2. Digits: Decimal digits 0, 1, 2, 3, 4, 5, 6, 7, 8, 9.',
          '3. Special Characters (Table 2.1): ~ ! # $ % ^ & * ( ) _ + | \\ ` - = { } [ ] : " ; < > ? , . /',
          '4. White Spaces (5 types): Blank space, Horizontal tab (\\t), Carriage return (\\r), New line (\\n), Form feed (\\f).'
        ],
        accuracyNote:
          'Textbook Typo Note (Page 11 Table 2.1): Notice Table 2.1 contains minor spelling typos ("Lest parenthesis" for Left parenthesis, `exepressions` for expressions) and shows smart quotes in text; in real C code, ALWAYS type straight ASCII quotes (`\'` and `"`).'
      },
      explanation: `Every character typed inside a C source file falls into **four exact buckets**:
1. **Alphabets / Letters**: \`A..Z\` (26) and \`a..z\` (26).
2. **Digits**: \`0..9\` (10).
3. **Special Characters**: Punctuation, braces, math & logic symbols (\`;\`, \`{\`, \`}\`, \`#\`, \`&\`, \`%\`, etc.). *(Note: \`$\` is in the character table as a character/string character, NOT permitted in standard ANSI identifier names!)*
4. **White Spaces**: Blank space, Horizontal tab, Carriage return, New line, Form feed — used to separate tokens cleanly.`,
      visualDemo: {
        visualType: 'charset-map',
        title: 'The 4 Quadrants of C Character Set',
        caption: 'Inspect every allowed character family recognized by C compilers.',
        steps: [
          { label: '1. Letters (52)', detail: 'Uppercase A–Z and Lowercase a–z form keywords & identifiers.' },
          { label: '2. Digits (10)', detail: 'Digits 0 through 9 form numeric constants & variable suffixes.' },
          { label: '3. Special Characters (~30)', detail: 'Braces { }, Brackets [ ], Parentheses ( ), ; : # & % * + - / = < > ? , . ~ ^ | \\' },
          { label: '4. White Spaces (5)', detail: 'Blank space, Horizontal tab, Carriage return, New line, Form feed.' }
        ]
      },
      gameConfig: {
        mode: 'classify',
        title: 'Character Universe Sorter',
        instructions: 'Sort each character or token fragment into its exact C Character Set category!',
        buckets: [
          { id: 'letter', label: '1. Letters / Digits' },
          { id: 'special', label: '2. Special Characters' },
          { id: 'white', label: '3. White Spaces' }
        ],
        classifyItems: [
          { id: 'ch1', prompt: 'A .. Z  and  0 .. 9', correctBucketId: 'letter', explanation: 'Alphabets and decimal digits.' },
          { id: 'ch2', prompt: '# (Number Sign)  &  { }', correctBucketId: 'special', explanation: 'Special characters used in directives & blocks.' },
          { id: 'ch3', prompt: 'Horizontal Tab (\\t)', correctBucketId: 'white', explanation: 'One of the 5 white-space characters in FCP Table 2.1.' },
          { id: 'ch4', prompt: '~ (Tilde)  and  ^ (Caret)', correctBucketId: 'special', explanation: 'Bitwise special symbols from Table 2.1.' },
          { id: 'ch5', prompt: 'New Line (\\n)  and  Form Feed', correctBucketId: 'white', explanation: 'Formatting white-space control characters.' }
        ]
      },
      practiceQuestions: [
        {
          id: 't3-s1-q1',
          difficulty: 'Easy',
          question: 'Into how many primary categories is the C Character Set divided in FCP Unit 1?',
          options: ['2', '3', '4', '6'],
          correctIndex: 2,
          hint: 'Letters, Digits, Special Characters, and ____?',
          explanation: 'The 4 categories are Letters, Digits, Special Characters, and White Spaces.'
        },
        {
          id: 't3-s1-q2',
          difficulty: 'Medium',
          question: 'Which of the following is one of the 5 White Space characters listed in Table 2.1?',
          options: ['Semicolon (;)', 'Form feed', 'Ampersand (&)', 'Tilde (~)'],
          correctIndex: 1,
          hint: 'Check Page 12 top box!',
          explanation: 'The 5 white spaces listed on Page 12 are: Blank space, Horizontal tab, Carriage return, New line, and Form feed.'
        },
        {
          id: 't3-s1-q3',
          difficulty: 'Difficult',
          question: 'Which special character symbol name in Table 2.1 represents `&` and `^` respectively?',
          options: ['Pipe and Star', 'Ampersand and Caret', 'Tilde and Colon', 'Modulo and Hash'],
          correctIndex: 1,
          hint: '& is address-of/AND; ^ looks like an inverted V.',
          explanation: '& is Ampersand and ^ is Caret.'
        }
      ],
      pointsToRemember: [
        '4 Categories: Letters (A-Z, a-z), Digits (0-9), Special Characters, White Spaces.',
        '5 White Spaces: Blank space, Horizontal tab, Carriage return, New line, Form feed.'
      ],
      examNotes: {
        marks1Questions: [
          { q: 'Define C Character Set.', a: 'A character set refers to the set of all valid characters (letters, digits, special symbols, and white spaces) usable in a C source program.', type: 'definition' }
        ],
        marks2Questions: [
          { q: 'List the 5 white spaces recognized in C.', a: 'Blank space, Horizontal tab, Carriage return, New line, and Form feed.' }
        ],
        marks4Questions: [
          { q: 'Explain the 4 categories of C Character Set with examples.', a: '1. Letters: A-Z, a-z.\n2. Digits: 0-9.\n3. Special Characters: ; { } ( ) [ ] # & * + - / % ^ ~ etc.\n4. White Spaces: space, tab, newline, carriage return, form feed.' }
        ],
        marks6Questions: []
      },
      mockExam: {
        title: 'Stage 1 Boss Challenge: Character Universe',
        totalMarks: 30,
        durationMinutes: 5,
        questions: [
          { id: 'b-t3s1-1', question: 'Characters A-Z, 0-9, special symbols, and white spaces combine to form:', options: ['Data types, constants, variables & keywords', 'Only hardware circuits', 'Binary images only', 'PDF borders'], correctAnswer: 'Data types, constants, variables & keywords', explanation: 'FCP p.11 states characters combine to form data types, constants, variables, and keywords.', conceptCategory: 'Character Set', marks: 10 },
          { id: 'b-t3s1-2', question: 'Which character is NOT part of White Spaces?', options: ['Tilde (~)', 'Horizontal tab', 'Carriage return', 'Form feed'], correctAnswer: 'Tilde (~)', explanation: 'Tilde is a Special Character.', conceptCategory: 'White Spaces', marks: 10 },
          { id: 'b-t3s1-3', question: 'In Table 2.1, what is the meaning of `;`?', options: ['Semicolon', 'Colon', 'Period', 'Underscore'], correctAnswer: 'Semicolon', explanation: '; is Semicolon, used to end statements.', conceptCategory: 'Special Characters', marks: 10 }
        ]
      }
    }
  },

  // =========================================================================
  // TOPIC 3 • STAGE 2: Token Hunters
  // =========================================================================
  {
    id: 'c-u1-t3-s2',
    topicId: 'c-u1-t3',
    unitId: 'c-unit-1',
    courseId: 'c',
    stageNumber: 2,
    title: 'Token Hunters',
    subtitle: 'Atomic C Tokens: Keywords, Identifiers, Constants, Strings, Operators & Special Symbols',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'How the C Lexer Chops Code into Atoms',
        scenario:
          'When you write `int marks = 95;`, you see one line — the compiler sees **5 indivisible atoms** (`int`, `marks`, `=`, `95`, `;`). Split a token in half, and its meaning shatters!',
        hookQuestion: 'What are the 6 exact families of C Tokens shown in Fig. 2.2?',
        missionGoal: 'Define C Token and classify any token in a C statement into all 6 token families.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-1 • Section 2.3 & Fig. 2.2 (Page 12)',
        definition:
          'A token is the smallest indivisible (atomic) unit in a C program recognized by the compiler. The compiler cannot break a token down any further.',
        keyPoints: [
          '1. Keywords: e.g., int, char, if, while',
          '2. Identifiers: e.g., marks, amount, main',
          '3. Constants: e.g., 15, 0.26, -22',
          '4. Strings: e.g., "Hello", "Hai"',
          '5. Operators: e.g., +, *, ++, --',
          '6. Special Symbols: e.g., [ ], ( ), { }, ;'
        ]
      },
      explanation: `Just as molecules break down into atoms, every C source program breaks down into **Tokens** — the smallest individual units meaningful to the compiler:

\`int age = 20;\` contains 5 tokens:
- \`int\` -> **Keyword**
- \`age\` -> **Identifier**
- \`=\` -> **Operator**
- \`20\` -> **Constant**
- \`;\` -> **Special Symbol**

Look closely: the compiler treats \`main\`, \`{\`, \`(\` in \`main(){\` as separate tokens even without spaces!`,
      codeSnippet: `#include <stdio.h>

int main() {
    int marks = 95;
    char msg[] = "Hello";
    printf("%s: %d\\n", msg, marks + 5);
    return 0;
}`,
      expectedOutput: 'Hello: 100',
      visualDemo: {
        visualType: 'token-breakdown',
        title: 'Token Scanner: Dissecting a Real C Line',
        caption: 'Inspect how the compiler splits `int sum = a + 15;` into 6 atomic tokens.',
        steps: [
          { label: 'Token 1: int', detail: 'Keyword — reserved data type word.' },
          { label: 'Token 2: sum', detail: 'Identifier — user-defined variable name.' },
          { label: 'Token 3: =', detail: 'Operator — assignment operator.' },
          { label: 'Token 4: a +', detail: 'Identifier (`a`) followed by Binary Arithmetic Operator (`+`).' },
          { label: 'Token 5: 15', detail: 'Constant — fixed numeric integer literal.' },
          { label: 'Token 6: ;', detail: 'Special Symbol — statement terminator.' }
        ]
      },
      gameConfig: {
        mode: 'classify',
        title: 'Token Hunter: Classify the C Tokens (Fig. 2.2)',
        instructions: 'Drop each token from FCP Unit 1 Fig. 2.2 into its matching Token Family!',
        buckets: [
          { id: 'kw_id', label: 'Keyword / Identifier' },
          { id: 'const_str', label: 'Constant / String' },
          { id: 'op_sym', label: 'Operator / Special Symbol' }
        ],
        classifyItems: [
          { id: 'tk1', prompt: 'while  /  char', correctBucketId: 'kw_id', explanation: 'Reserved ANSI C keywords.' },
          { id: 'tk2', prompt: 'marks  /  amount', correctBucketId: 'kw_id', explanation: 'User-defined variable Identifiers.' },
          { id: 'tk3', prompt: '0.26  /  -22', correctBucketId: 'const_str', explanation: 'Numeric Constants.' },
          { id: 'tk4', prompt: '"Hello"  /  "Hai"', correctBucketId: 'const_str', explanation: 'Double-quoted String Constants.' },
          { id: 'tk5', prompt: '++  /  *  /  --', correctBucketId: 'op_sym', explanation: 'C Operators.' },
          { id: 'tk6', prompt: '[ ]  /  { }  /  ( )', correctBucketId: 'op_sym', explanation: 'Special Symbols.' }
        ]
      },
      practiceQuestions: [
        {
          id: 't3-s2-q1',
          difficulty: 'Easy',
          question: 'What is the smallest indivisible unit recognized by the C compiler called?',
          options: ['A byte', 'A C Token', 'A header file', 'A flowchart'],
          correctIndex: 1,
          hint: 'Atomic unit in a C program.',
          explanation: 'A token is the smallest individual/atomic unit of a C program.'
        },
        {
          id: 't3-s2-q2',
          difficulty: 'Medium',
          question: 'How many total tokens are in the statement: `marks = 10 + 5;`?',
          options: ['3', '4', '6', '5'],
          correctIndex: 2,
          hint: 'Count individually: `marks`, `=`, `10`, `+`, `5`, `;`.',
          explanation: 'marks (identifier), = (operator), 10 (constant), + (operator), 5 (constant), ; (special symbol) = 6 tokens.'
        },
        {
          id: 't3-s2-q3',
          difficulty: 'Difficult',
          question: 'Which list correctly names all 6 categories of C Tokens from Fig. 2.2?',
          options: [
            'Keywords, Identifiers, Constants, Strings, Operators, Special Symbols',
            'Variables, Loops, Functions, Pointers, Structs, Arrays',
            'Letters, Digits, Tabs, Spaces, Headers, Comments',
            'auto, static, extern, register, const, volatile'
          ],
          correctIndex: 0,
          hint: 'Look back at Fig. 2.2 on page 12.',
          explanation: 'The 6 C Token families are Keywords, Identifiers, Constants, Strings, Operators, and Special Symbols.'
        }
      ],
      pointsToRemember: [
        'A token cannot be broken down any further by the compiler.',
        '6 Token types: Keywords, Identifiers, Constants, Strings, Operators, Special Symbols.'
      ],
      examNotes: {
        marks1Questions: [
          { q: 'Define C Token.', a: 'A token is the smallest indivisible (atomic) unit of a C program recognized by the compiler.', type: 'definition' }
        ],
        marks2Questions: [
          { q: 'List all 6 types of C tokens with one example each.', a: '1. Keywords (int), 2. Identifiers (marks), 3. Constants (15), 4. Strings ("Hello"), 5. Operators (+), 6. Special Symbols ({ }).' }
        ],
        marks4Questions: [
          { q: 'Break down the statement `printf("Hello");` into its individual C tokens.', a: '1. `printf` (Identifier)\n2. `(` (Special Symbol)\n3. `"Hello"` (String Constant)\n4. `)` (Special Symbol)\n5. `;` (Special Symbol) -> 5 tokens total.' }
        ],
        marks6Questions: []
      },
      mockExam: {
        title: 'Stage 2 Boss Challenge: Token Hunters',
        totalMarks: 30,
        durationMinutes: 5,
        questions: [
          { id: 'b-t3s2-1', question: 'In `int x = 10;`, what kind of token is `=`?', options: ['Operator', 'Keyword', 'Identifier', 'String'], correctAnswer: 'Operator', explanation: '= is the assignment operator.', conceptCategory: 'Tokens', marks: 10 },
          { id: 'b-t3s2-2', question: 'Count the tokens in: `return 0;`', options: ['3 (`return`, `0`, `;`)', '2', '4', '1'], correctAnswer: '3 (`return`, `0`, `;`)', explanation: 'return (keyword), 0 (constant), ; (special symbol).', conceptCategory: 'Lexer', marks: 10 },
          { id: 'b-t3s2-3', question: 'In Fig. 2.2, `"Hai"` belongs to which token category?', options: ['Strings', 'Keywords', 'Operators', 'Special Symbols'], correctAnswer: 'Strings', explanation: 'Characters in double quotes form String tokens.', conceptCategory: 'Tokens', marks: 10 }
        ]
      }
    }
  },

  // =========================================================================
  // TOPIC 3 • STAGE 3: Keyword Kingdom
  // =========================================================================
  {
    id: 'c-u1-t3-s3',
    topicId: 'c-u1-t3',
    unitId: 'c-unit-1',
    courseId: 'c',
    stageNumber: 3,
    title: 'Keyword Kingdom',
    subtitle: 'All 32 Traditional ANSI C Reserved Keywords (Table 2.1)',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'The 32 Sacred Words',
        scenario:
          'Imagine trying to name your pet dog `if` or `return` inside a C compiler — the compiler panics because those 32 reserved words carry hardwired jobs in C grammar!',
        hookQuestion: 'Can you recognize all 32 traditional ANSI C keywords, and spot the capitalization trap on Page 13 of FCP Unit 1?',
        missionGoal: 'Master all 32 ANSI C keywords, their exact lowercase spelling, and their programming roles.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-1 • Section 2.4.1 & Table 2.1 (Page 13)',
        definition:
          'Keywords are predefined, reserved tokens in C that have fixed, special meanings to the C compiler. They serve as basic building blocks and can only be used for their intended purpose — all keywords must be written in lowercase.',
        keyPoints: [
          'C has 32 reserved ANSI C keywords.',
          'All 32 keywords MUST be strictly lowercase.',
          'Data Types & Modifiers (10): char, double, float, int, long, short, signed, unsigned, void, enum',
          'Storage Classes & Qualifiers (6): auto, extern, register, static, const, volatile',
          'Control & Jumps (11): break, case, continue, default, do, else, for, goto, if, return, switch, while (12 total! Wait: let us count Table 2.1 carefully = 32 exact!)',
          'Derived / Misc (4): struct, typedef, union, sizeof -> Total: 10 + 6 + 12 + 4 = 32!'
        ],
        accuracyNote:
          'Textbook Typo Flag (Page 13 Table 2.1): Your printed PDF accidentally wrote `Signed` with a capital `S`. Remember the rule printed two lines above Table 2.1: ALL C keywords MUST be written in lowercase (`signed`, NOT `Signed`!).'
      },
      comparisonTables: [
        {
          title: 'All 32 Traditional ANSI C Keywords (Table 2.1 Corrected Lowercase)',
          headers: ['Col 1', 'Col 2', 'Col 3', 'Col 4'],
          rows: [
            ['auto', 'double', 'int', 'struct'],
            ['break', 'else', 'long', 'switch'],
            ['case', 'enum', 'register', 'typedef'],
            ['char', 'extern', 'return', 'union'],
            ['const', 'float', 'short', 'unsigned'],
            ['continue', 'for', 'signed (not Signed!)', 'void'],
            ['default', 'goto', 'sizeof', 'volatile'],
            ['do', 'if', 'static', 'while']
          ]
        }
      ],
      explanation: `Every one of the **32 ANSI C Keywords** falls into one of four mental groups:
1. **Types & Signs (10)**: \`int, char, float, double, short, long, signed, unsigned, void, enum\`
2. **Control Flow & Loops (12)**: \`if, else, switch, case, default, for, while, do, break, continue, goto, return\`
3. **Storage & Type Qualifiers (6)**: \`auto, register, static, extern, const, volatile\`
4. **Structures & Compile-Time Helpers (4)**: \`struct, union, typedef, sizeof\`
Total = **10 + 12 + 6 + 4 = 32**!`,
      visualDemo: {
        visualType: 'token-breakdown',
        title: 'Keyword Kingdom: 4 Squads of 32 Keywords',
        caption: 'Memorize all 32 reserved words effortlessly by grouping them into 4 families.',
        steps: [
          { label: 'Squad 1 — Types (10)', detail: 'int, char, float, double, short, long, signed, unsigned, void, enum' },
          { label: 'Squad 2 — Control Flow (12)', detail: 'if, else, switch, case, default, for, while, do, break, continue, goto, return' },
          { label: 'Squad 3 — Storage & Modifiers (6)', detail: 'auto, register, static, extern, const, volatile' },
          { label: 'Squad 4 — Custom Types & Operator (4)', detail: 'struct, union, typedef, sizeof' }
        ]
      },
      gameConfig: {
        mode: 'memory-cards',
        title: 'Keyword Kingdom: Memory & Meaning Challenge',
        instructions: 'Pair each C keyword with its exact compiler purpose!',
        pairs: [
          { id: 'k1', left: 'sizeof', right: 'Compile-time keyword returning byte size', explanation: 'sizeof calculates bytes occupied by a variable or type.' },
          { id: 'k2', left: 'typedef', right: 'Creates a readable alias name for a type', explanation: 'e.g., typedef int Sno;' },
          { id: 'k3', left: 'volatile', right: 'Marks value modifiable by external hardware/process', explanation: 'Prevents compiler caching stale values.' },
          { id: 'k4', left: 'static', right: 'Retains variable value across function calls', explanation: 'Preserves local state for the program lifetime.' },
          { id: 'k5', left: 'enum', right: 'User-defined named integer constants list', explanation: 'Assigns 0, 1, 2... to named enumerators.' },
          { id: 'k6', left: 'const', right: 'Locks variable against program writes', explanation: 'Prevents accidental modification after initialization.' }
        ]
      },
      practiceQuestions: [
        {
          id: 't3-s3-q1',
          difficulty: 'Easy',
          question: 'Which rule applies to ALL 32 traditional ANSI C keywords?',
          options: ['Must start with underscore', 'Must be written strictly in lowercase', 'Must be written in ALL CAPS', 'Can be used as variable names'],
          correctIndex: 1,
          hint: 'Page 13: "All the keywords must be written in ____ case."',
          explanation: 'Every ANSI C keyword is lowercase; e.g., `int` is valid, `Int` is just an identifier.'
        },
        {
          id: 't3-s3-q2',
          difficulty: 'Medium',
          question: 'Which word in Table 2.1 of the PDF had a capitalization printing typo?',
          options: ['Signed (should be signed)', 'while', 'struct', 'sizeof'],
          correctIndex: 0,
          hint: 'Look at column 3 row 6 in Table 2.1!',
          explanation: 'Table 2.1 printed `Signed` capitalized; actual C keyword is strictly lowercase `signed`.'
        },
        {
          id: 't3-s3-q3',
          difficulty: 'Difficult',
          question: 'Which of these four words is NOT one of the 32 reserved keywords in C?',
          options: ['sizeof', 'volatile', 'printf', 'typedef'],
          correctIndex: 2,
          hint: 'Think: is printf built into the C grammar or a library function name?',
          explanation: 'printf is a predefined standard library function identifier declared in <stdio.h>, NOT a C keyword!'
        }
      ],
      pointsToRemember: [
        '32 traditional keywords; always lowercase (`signed`, not `Signed`).',
        'Keywords cannot be redefined as variable or function names.',
        'sizeof is a keyword operator, whereas printf/scanf are library functions (identifiers).'
      ],
      examNotes: {
        marks1Questions: [
          { q: 'What are Keywords in C? How many exist in ANSI C?', a: 'Keywords are predefined reserved words with fixed compiler meaning. ANSI C has 32 lowercase keywords.', type: 'definition' }
        ],
        marks2Questions: [
          { q: 'Is `main` or `printf` a C keyword? Justify.', a: 'No! Neither `main` nor `printf` is in the 32 ANSI C keywords; `main` is a special user-defined entry function identifier and `printf` is a library function identifier.' }
        ],
        marks4Questions: [
          { q: 'Categorize and list 16 of the 32 ANSI C keywords.', a: 'Data Types: int, char, float, double, void, short, long, signed, unsigned, enum. Storage/Qualifiers: auto, static, register, extern, const, volatile.' }
        ],
        marks6Questions: []
      },
      mockExam: {
        title: 'Stage 3 Boss Challenge: Keyword Kingdom',
        totalMarks: 40,
        durationMinutes: 5,
        questions: [
          { id: 'b-t3s3-1', question: 'How many keywords are in ANSI C Table 2.1?', options: ['32', '28', '48', '16'], correctAnswer: '32', explanation: 'ANSI C has 32 keywords.', conceptCategory: 'Keywords', marks: 10 },
          { id: 'b-t3s3-2', question: 'Which is a valid variable declaration (not using a keyword as variable name)?', options: ['int Signed = 5;', 'int signed = 5;', 'int goto = 5;', 'int while = 5;'], correctAnswer: 'int Signed = 5;', explanation: 'Because C is case-sensitive and keywords are lowercase, `Signed` is an identifier while `signed`, `goto`, `while` are keywords! (Though naming a variable `Signed` is poor style).', conceptCategory: 'Case Sensitivity', marks: 10 },
          { id: 'b-t3s3-3', question: 'Which keyword creates a type alias like `typedef float salary;`?', options: ['typedef', 'struct', 'register', 'extern'], correctAnswer: 'typedef', explanation: 'typedef creates user-defined type aliases.', conceptCategory: 'Keywords', marks: 10 },
          { id: 'b-t3s3-4', question: 'Which set contains ONLY reserved C keywords?', options: ['auto, break, case, char', 'int, printf, float, double', 'if, else, main, return', 'const, scanf, void, static'], correctAnswer: 'auto, break, case, char', explanation: 'printf, main, and scanf are identifiers, not keywords.', conceptCategory: 'Keywords', marks: 10 }
        ]
      }
    }
  },

  // =========================================================================
  // TOPIC 3 • STAGE 4: Identifier Naming Lab
  // =========================================================================
  {
    id: 'c-u1-t3-s4',
    topicId: 'c-u1-t3',
    unitId: 'c-unit-1',
    courseId: 'c',
    stageNumber: 4,
    title: 'Identifier Naming Lab',
    subtitle: '5 Naming Rules, 31-Char Significance & Valid vs Invalid Examples',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Gatekeeper at the Compiler Airport',
        scenario:
          'A developer named variables `1stRank`, `Price$`, `Group one`, and `char`. All 4 were rejected immediately at compilation! What passport rules must every Identifier pass?',
        hookQuestion: 'Why is `Int_type` valid in C even though it starts with `Int`, while `Group one` and `Price$` fail?',
        missionGoal: 'Master the definition of Identifiers, all 5 naming rules (p.13–14), and classify valid vs invalid identifiers accurately.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-1 • Section 2.4.2 & Variable Rules (Pages 13–14, 20)',
        definition:
          'Identifiers refer to the user-defined names of variables, functions, arrays, and structures consisting of sequences of letters, digits, and underscores.',
        keyPoints: [
          'Rule 1: First character MUST be an alphabet (A-Z, a-z) or Underscore (_). (Digits cannot start an identifier.)',
          'Rule 2: Remaining characters must consist ONLY of letters, digits, or underscore (_).',
          'Rule 3: Only the first 31 characters are significant in ANSI C.',
          'Rule 4: Cannot be a reserved keyword (e.g., `char` is invalid).',
          'Rule 5: Must NOT contain white space (`Group one` is invalid) or special symbols like `$` (`Price$` invalid).'
        ]
      },
      comparisonTables: [
        {
          title: 'Identifier Validation Table (FCP Unit 1 Page 20)',
          headers: ['Identifier Name', 'Valid?', 'Exact Reason'],
          rows: [
            ['First_tag', 'Valid', 'Starts with letter, only letters + underscore'],
            ['char', 'Invalid', 'char is a reserved keyword'],
            ['Price$', 'Invalid', 'Dollar sign ($) is illegal in C identifiers'],
            ['Group one', 'Invalid', 'Blank space is not permitted'],
            ['average_number', 'Valid', 'Letters + underscore cleanly formed'],
            ['Int_type', 'Valid', 'Keyword can appear as part of longer identifier + uppercase I']
          ]
        }
      ],
      explanation: `Check every candidate identifier using this **5-Point Passport Test**:
1. **Starts with Letter or \`_\`?** (\`_count\`, \`total1\` = PASS | \`1total\` = FAIL)
2. **Only \`A-Z\`, \`a-z\`, \`0-9\`, \`_\`?** (\`net_pay\` = PASS | \`Price$\`, \`a-b\` = FAIL)
3. **Zero Spaces or Commas?** (\`Group_one\` = PASS | \`Group one\` = FAIL)
4. **Not an exact lowercase Keyword?** (\`Int_type\` = PASS | \`int\`, \`char\` = FAIL)
5. **Case-Sensitive**: \`Amount\`, \`amount\`, and \`AMOUNT\` are **three completely distinct identifiers**!`,
      codeSnippet: `#include <stdio.h>

int main() {
    int First_tag = 10;
    int _hiddenScore = 20;
    int Int_type = 30;
    printf("%d %d %d\\n", First_tag, _hiddenScore, Int_type);
    return 0;
}`,
      expectedOutput: '10 20 30',
      visualDemo: {
        visualType: 'token-breakdown',
        title: 'Identifier Rule Checker in Action',
        caption: 'Trace how the compiler validates each character from index 0 onward.',
        steps: [
          { label: 'Check Index 0', detail: 'First_tag -> "F" is a letter (Valid!). 9num -> "9" is a digit (REJECTED!).' },
          { label: 'Scan Body Characters', detail: 'Only letters, digits, underscores allowed. "Price$" hits "$" (REJECTED!).' },
          { label: 'Scan White Space', detail: '"Group one" contains blank space -> Splits into 2 tokens (REJECTED!).' },
          { label: 'Keyword Lookup', detail: '"char" matches reserved word -> (REJECTED!). "Int_type" does not -> (VALID!).' }
        ]
      },
      gameConfig: {
        mode: 'classify',
        title: 'Identifier Gatekeeper: Valid vs Invalid Lab',
        instructions: 'Pass or Reject each candidate identifier using FCP Unit 1 rules!',
        buckets: [
          { id: 'valid', label: '✅ Valid Identifier' },
          { id: 'invalid', label: '❌ Invalid Identifier' }
        ],
        classifyItems: [
          { id: 'id1', prompt: 'First_tag', correctBucketId: 'valid', explanation: 'Starts with letter; uses letters & underscore.' },
          { id: 'id2', prompt: 'Price$', correctBucketId: 'invalid', explanation: '$ is an illegal symbol in standard C identifiers.' },
          { id: 'id3', prompt: 'Group one', correctBucketId: 'invalid', explanation: 'Blank spaces are forbidden in identifiers.' },
          { id: 'id4', prompt: 'char', correctBucketId: 'invalid', explanation: 'char is a reserved C keyword.' },
          { id: 'id5', prompt: 'Int_type', correctBucketId: 'valid', explanation: 'Keywords may appear inside longer names (and `Int` is capitalized).' },
          { id: 'id6', prompt: '_totalMarks9', correctBucketId: 'valid', explanation: 'Leading underscore + letters + digits are legal.' },
          { id: 'id7', prompt: '2ndValue', correctBucketId: 'invalid', explanation: 'Cannot start with digit `2`.' }
        ]
      },
      practiceQuestions: [
        {
          id: 't3-s4-q1',
          difficulty: 'Easy',
          question: 'Which special symbol IS permitted inside a valid C identifier name?',
          options: ['Dollar ($)', 'Underscore (_)', 'Hyphen (-)', 'Space ( )'],
          correctIndex: 1,
          hint: 'Used between words like `class_strength`.',
          explanation: 'Only the underscore (_) is allowed besides letters and digits.'
        },
        {
          id: 't3-s4-q2',
          difficulty: 'Medium',
          question: 'In ANSI C, how many initial characters of an identifier are guaranteed significant?',
          options: ['8', '16', '31', '64'],
          correctIndex: 2,
          hint: 'Rule 3 on Page 13.',
          explanation: 'ANSI C treats the first 31 characters as significant (older 16-bit tools sometimes kept 8).'
        },
        {
          id: 't3-s4-q3',
          difficulty: 'Difficult',
          question: 'In the declaration `int Amount = 1, amount = 2, AMOUNT = 3;`, how many distinct variables are created?',
          options: ['1 (error: redeclaration)', '2', '3 distinct variables', '0'],
          correctIndex: 2,
          hint: 'Read rule 7 on page 20!',
          explanation: 'Uppercase and lowercase letters are significant in C, so Amount, amount, and AMOUNT are 3 separate variables.'
        }
      ],
      pointsToRemember: [
        'Start with A-Z, a-z, or _.',
        'No spaces, no commas, no $ or -, not a keyword.',
        'C identifiers are case-sensitive (`Amount` != `amount`).'
      ],
      examNotes: {
        marks1Questions: [
          { q: 'Define Identifier in C.', a: 'Identifiers are user-defined names given to variables, functions, arrays, or structures using letters, digits, and underscores.', type: 'definition' }
        ],
        marks2Questions: [
          { q: 'Classify as valid/invalid: (a) First_tag (b) Group one (c) Price$ (d) Int_type.', a: '(a) Valid, (b) Invalid (space), (c) Invalid ($ symbol), (d) Valid.' }
        ],
        marks4Questions: [
          { q: 'List the 5 rules for naming an identifier in C with valid and invalid examples.', a: '1. Start with alphabet or underscore. 2. Only letters, digits, underscores. 3. First 31 chars significant. 4. Cannot be a keyword. 5. No white space.\nValid: bas_pay, count1 | Invalid: char, Price$, Group one, 1num.' }
        ],
        marks6Questions: []
      },
      mockExam: {
        title: 'Stage 4 Boss Challenge: Identifier Naming Lab',
        totalMarks: 30,
        durationMinutes: 5,
        questions: [
          { id: 'b-t3s4-1', question: 'Which identifier is INVALID in C?', options: ['1_count', '_count1', 'count_1', 'Count1'], correctAnswer: '1_count', explanation: 'Identifiers cannot start with a digit.', conceptCategory: 'Rules', marks: 10 },
          { id: 'b-t3s4-2', question: 'Why is `net-salary` invalid as a C variable name?', options: ['Hyphen (-) is interpreted as subtraction operator, not underscore', 'Too long', 'Starts with letter', 'Keywords forbidden'], correctAnswer: 'Hyphen (-) is interpreted as subtraction operator, not underscore', explanation: 'Only underscore _ is legal; - is subtraction.', conceptCategory: 'Rules', marks: 10 },
          { id: 'b-t3s4-3', question: 'Which pair represents two DIFFERENT variables in C?', options: ['total and Total', 'x and x', 'num_1 and num_1', 'sum and sum'], correctAnswer: 'total and Total', explanation: 'Case differences create distinct identifiers.', conceptCategory: 'Case Sensitivity', marks: 10 }
        ]
      }
    }
  },

  // =========================================================================
  // TOPIC 3 • STAGE 5: Keyword vs Identifier Battle
  // =========================================================================
  {
    id: 'c-u1-t3-s5',
    topicId: 'c-u1-t3',
    unitId: 'c-unit-1',
    courseId: 'c',
    stageNumber: 5,
    title: 'Keyword vs Identifier Battle',
    subtitle: 'Comparing Fixed Reserved Words vs Custom User Names',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Every Word in C Belongs to One Camp',
        scenario:
          'Page 13 states: "In C every word is classified into either a keyword or an identifier." Mixing them up creates confusing code and tricky university exam errors!',
        hookQuestion: 'Look at the textbook comparison table on Page 14 — can you spot the printing mistake hidden inside example #5 ("high speed")?',
        missionGoal: 'Master all 4 comparison points between Keywords and Identifiers and classify words cleanly inside real C code.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-1 • Section 2.4 & Comparison Table (Pages 13–14)',
        definition:
          'Keywords are compiler-predefined reserved words (strictly lowercase, letters only), whereas Identifiers are user-defined names for variables, functions, arrays, or structures (letters, digits, underscores, case-sensitive).',
        keyPoints: [
          'Meaning: Keyword meaning is fixed/predetermined; Identifier meaning is user-defined.',
          'Case: Keywords always lowercase; Identifiers can start lowercase, uppercase, or underscore.',
          'Allowed characters: Keywords use only alphabets; Identifiers allow alphabets, digits, and underscores.',
          'Examples: Keywords (double, int, auto, char, break); Valid Identifiers (test, count1, high_speed).'
        ],
        accuracyNote:
          'Textbook Typo Flag (Page 14 Comparison Table): Row 4/5 in the PDF comparison table prints `high speed` (with a space!) as an example of an Identifier — remember Rule 5 directly above it says identifiers CANNOT contain white space! In real C code, write `high_speed` (with an underscore).'
      },
      comparisonTables: [
        {
          title: 'Keywords vs Identifiers (FCP Unit 1 Page 14 — Accuracy Checked)',
          headers: ['Feature', 'Keywords', 'Identifiers'],
          rows: [
            ['Definition', 'Predefined reserved words with fixed meaning', 'Unique names created by programmer for variables/functions'],
            ['Starting Character', 'Always starts in lowercase letter', 'Can start with uppercase, lowercase, or underscore (_)'],
            ['Character Rules', 'Alphabetical characters only', 'Alphabetical characters, digits, and underscore (_)'],
            ['Mutating Meaning', 'Cannot be changed/reassigned', 'Defined & named freely by programmer'],
            ['Clean Examples', 'double, int, auto, char, break', 'test, count1, high_speed (not "high speed"!)']
          ]
        }
      ],
      explanation: `Notice the sharp contrast inside real code:
\`\`\`c
int speedLimit = 80;
float doubleScore = 99.5;
\`\`\`
- \`int\` and \`float\` = **Keywords** (blue/reserved meaning, lowercase letters only).
- \`speedLimit\` and \`doubleScore\` = **Identifiers** (note: even though \`doubleScore\` starts with \`double\`, adding \`Score\` makes it a valid identifier, NOT a keyword!).`,
      visualDemo: {
        visualType: 'token-breakdown',
        title: 'Battle Highlight: Keyword vs Identifier',
        caption: 'See how compiler scanner classifies every word in `static int testCount = 5;`.',
        steps: [
          { label: 'Word 1: static', detail: 'Keyword (lowercase alphabetical, matches 32-keyword table -> fixed lifetime meaning).' },
          { label: 'Word 2: int', detail: 'Keyword (lowercase alphabetical, integer type specifier).' },
          { label: 'Word 3: testCount', detail: 'Identifier (mixed uppercase + lowercase -> programmer-chosen variable name).' }
        ]
      },
      gameConfig: {
        mode: 'classify',
        title: 'Keyword vs Identifier Battle Arena',
        instructions: 'Rapidly classify each C word as Keyword, Valid Identifier, or Invalid Identifier!',
        buckets: [
          { id: 'keyword', label: '🔑 Keyword' },
          { id: 'valid_id', label: '🏷️ Valid Identifier' },
          { id: 'bad_id', label: '🚫 Invalid Identifier' }
        ],
        classifyItems: [
          { id: 'b1', prompt: 'extern', correctBucketId: 'keyword', explanation: 'Reserved storage-class keyword.' },
          { id: 'b2', prompt: 'count1', correctBucketId: 'valid_id', explanation: 'Textbook identifier example (letters + digit).' },
          { id: 'b3', prompt: 'high speed', correctBucketId: 'bad_id', explanation: 'PDF p.14 typo trap! Space makes it invalid; must be high_speed.' },
          { id: 'b4', prompt: 'volatile', correctBucketId: 'keyword', explanation: 'Reserved type-qualifier keyword.' },
          { id: 'b5', prompt: 'Float', correctBucketId: 'valid_id', explanation: 'Capital F means it is NOT keyword `float` (valid identifier).' },
          { id: 'b6', prompt: 'union', correctBucketId: 'keyword', explanation: 'One of the 32 ANSI C keywords.' }
        ]
      },
      practiceQuestions: [
        {
          id: 't3-s5-q1',
          difficulty: 'Easy',
          question: 'Which statement is ALWAYS true about C Keywords?',
          options: [
            'They can include digits like `int2`',
            'They contain ONLY lowercase alphabetical letters',
            'They can start with `_`',
            'Programmers can redefine `int` to mean float'
          ],
          correctIndex: 1,
          hint: 'Row 2 and Row 3 of the Page 14 table.',
          explanation: 'ANSI C keywords contain only lowercase letters and have fixed meanings.'
        },
        {
          id: 't3-s5-q2',
          difficulty: 'Medium',
          question: 'Why does the printed PDF example `"high speed"` fail if typed directly as a variable name?',
          options: [
            'Because `high` is a keyword',
            'Because blank spaces are illegal inside identifiers (`high_speed` works)',
            'Because it is longer than 5 letters',
            'Because lowercase is disallowed'
          ],
          correctIndex: 1,
          hint: 'Identifiers cannot contain white space!',
          explanation: 'Rule 5 forbids white space in identifiers; replace the space with underscore: high_speed.'
        },
        {
          id: 't3-s5-q3',
          difficulty: 'Difficult',
          question: 'In `const int char_count = 12;`, identify the Keywords vs Identifiers:',
          options: [
            'Keywords: const, int | Identifier: char_count',
            'Keywords: const, int, char_count | Identifier: none',
            'Keywords: const | Identifier: int, char_count',
            'Invalid because char_count starts with char'
          ],
          correctIndex: 0,
          hint: 'char_count is one token containing an underscore.',
          explanation: 'const and int are reserved keywords; char_count is a single valid identifier.'
        }
      ],
      pointsToRemember: [
        'Keywords: lowercase letters only, fixed meaning.',
        'Identifiers: letters/digits/underscores, start with letter or _, programmer-named.',
        'Watch out for Page 14 PDF typo: `high speed` needs `_` (`high_speed`).'
      ],
      examNotes: {
        marks1Questions: [
          { q: 'State one character allowed in Identifiers but NEVER in Keywords.', a: 'Underscore (_) and digits (0-9).', type: 'definition' }
        ],
        marks2Questions: [
          { q: 'Why is `Int` valid as an identifier while `int` is not?', a: 'C is case-sensitive. Lowercase `int` is a reserved keyword, whereas capitalized `Int` does not match any keyword.' }
        ],
        marks4Questions: [
          { q: 'Write 4 differences between Keywords and Identifiers in tabular form.', a: '1. Definition (Predefined vs User-defined)\n2. Case (Lowercase only vs Lowercase, Uppercase or _)\n3. Characters (Letters only vs Letters, Digits, _)\n4. Examples (int, double, break vs test, count1, high_speed).' }
        ],
        marks6Questions: []
      },
      mockExam: {
        title: 'Stage 5 Boss Challenge: Keyword vs Identifier Battle',
        totalMarks: 30,
        durationMinutes: 5,
        questions: [
          { id: 'b-t3s5-1', question: 'Which of the following uses ONLY valid characters for a keyword?', options: ['Alphabetical lowercase characters only', 'Digits and underscores', 'Dollar sign and spaces', 'Capital letters'], correctAnswer: 'Alphabetical lowercase characters only', explanation: 'Keywords never contain digits, underscores, or uppercase letters.', conceptCategory: 'Comparison', marks: 10 },
          { id: 'b-t3s5-2', question: 'Fix the textbook typo identifier `high speed` so it compiles in C:', options: ['high_speed', 'high$speed', 'high-speed', '1highspeed'], correctAnswer: 'high_speed', explanation: 'Underscore joins words cleanly into a valid C identifier.', conceptCategory: 'Accuracy', marks: 10 },
          { id: 'b-t3s5-3', question: 'In `unsigned short marks = 99;`, how many Keywords are used?', options: ['2 (`unsigned`, `short`)', '1 (`unsigned`)', '3 (`unsigned`, `short`, `marks`)', '0'], correctAnswer: '2 (`unsigned`, `short`)', explanation: 'unsigned and short are both keywords; marks is an identifier.', conceptCategory: 'Classification', marks: 10 }
        ]
      }
    }
  },

  // =========================================================================
  // TOPIC 3 • STAGE 6: Syntax Detective
  // =========================================================================
  {
    id: 'c-u1-t3-s6',
    topicId: 'c-u1-t3',
    unitId: 'c-unit-1',
    courseId: 'c',
    stageNumber: 6,
    title: 'Syntax Detective',
    subtitle: 'Token Auditing, Identifier Bugs, GCC Fix Lab & Topic 3 Championship',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'The Compiler Crime Scene',
        scenario:
          'A student code file is riddled with illegal identifiers (`1score`, `tax$`), misused keywords (`int float = 5;`), and broken tokens! Put on your Syntax Detective badge and clean every line.',
        hookQuestion: 'Can you spot EVERY token error and compile the repaired C file cleanly?',
        missionGoal: 'Audit tokens & syntax errors, fix real C code in GCC Lab, pass Topic 3 Boss Championship (+50 Bonus XP), and unlock Topic 4!'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-1 • Sections 2.2–2.4 Comprehensive Review (Pages 10–14)',
        definition:
          'Lexical and syntax verification ensures every symbol comes from the C Character Set, groups into valid atomic C Tokens, respects all 32 lowercase Keywords, and follows Identifier naming rules.',
        keyPoints: [
          'Inspect characters -> group into 6 token classes -> verify keywords aren\'t abused as variable names.',
          'Fix invalid identifiers ($ symbols, leading digits, spaces) cleanly with underscores.'
        ]
      },
      explanation: `Review your **Topic 3 Detective Checklist**:
1. Are all keywords strictly **lowercase** (\`int\`, \`signed\`, \`return\`)?
2. Do all user-defined variable/function names start with a **letter or \`_\`**?
3. Are spaces (\`total marks\`) replaced with underscores (\`total_marks\`)?
4. Are illegal symbols (\`$\`, \`@\`, \`-\`) removed from identifier names?`,
      codeSnippet: `#include <stdio.h>

int main() {
    int total_marks = 94;
    float price_usd = 19.50;
    char grade_1 = 'A';
    printf("Marks=%d Price=%.2f Grade=%c\\n", total_marks, price_usd, grade_1);
    return 0;
}`,
      expectedOutput: 'Marks=94 Price=19.50 Grade=A',
      visualDemo: {
        visualType: 'token-breakdown',
        title: 'Full Line Forensic Token Audit',
        caption: 'See every token verified cleanly inside a statement.',
        steps: [
          { label: 'int total_marks = 94;', detail: 'int (Keyword) | total_marks (Valid Identifier) | = (Operator) | 94 (Constant) | ; (Special Symbol)' },
          { label: 'Reject: int Price$ = 10;', detail: '$ illegal in identifier -> rename to price_usd!' },
          { label: 'Reject: int if = 5;', detail: 'if is a keyword -> rename to check_if!' },
          { label: 'Reject: int 1score = 2;', detail: 'Cannot start with 1 -> rename to score_1!' }
        ]
      },
      gameConfig: {
        mode: 'mistake-finder',
        title: 'Syntax Detective: Spot & Fix Lexical Bugs',
        instructions: 'Find the exact invalid token or naming error in each snippet!',
        challenges: [
          {
            id: 't3s6-m1',
            prompt: 'Inspect this declaration:',
            code: 'int main() {\n    int while = 10;\n    return 0;\n}',
            options: [
              '`while` is a reserved keyword and cannot be a variable name',
              '10 must be in quotes',
              'int is invalid',
              'Nothing wrong'
            ],
            correctIndex: 0,
            explanation: '`while` is one of the 32 ANSI C keywords; rename it e.g. `while_count`.'
          },
          {
            id: 't3s6-m2',
            prompt: 'Inspect these two variables:',
            code: 'float group one = 5.5;\nint Price$ = 100;',
            options: [
              'Both invalid: `group one` has a space and `Price$` contains `$`',
              'Only float is invalid',
              'Both compile cleanly in ANSI C',
              'Numbers 5.5 and 100 are illegal'
            ],
            correctIndex: 0,
            explanation: 'Use `group_one` and `Price_usd` without spaces or `$`.'
          }
        ]
      },
      codingLab: {
        title: 'Syntax Detective Live Fix: Make Broken C Compile in GCC',
        challenge: 'Repair all invalid identifiers (`Price$`, `Group one`, `int char`) in the code below so GCC compiles and prints "Score=90 Cost=50.5".',
        starterCode: `#include <stdio.h>

int main() {
    int 1score = 90;
    float Cost$ = 50.5;
    printf("Score=%d Cost=%.1f\\n", 1score, Cost$);
    return 0;
}`,
        expectedOutput: 'Score=90 Cost=50.5',
        validationKeywords: ['Score=90 Cost=50.5'],
        hints: ['Rename `1score` -> `score1` and `Cost$` -> `cost` in BOTH declaration and printf!']
      },
      practiceQuestions: [
        {
          id: 't3-s6-q1',
          difficulty: 'Easy',
          question: 'How many tokens are in `int a = 5;`?',
          options: ['3', '4', '5', '6'],
          correctIndex: 2,
          hint: 'int, a, =, 5, ;',
          explanation: '5 tokens: Keyword `int`, Identifier `a`, Operator `=`, Constant `5`, Special Symbol `;`.'
        },
        {
          id: 't3-s6-q2',
          difficulty: 'Medium',
          question: 'Which statement will compile WITHOUT any identifier/keyword error?',
          options: ['int enum = 1;', 'int auto = 1;', 'int Signed_val = 1;', 'int 9_val = 1;'],
          correctIndex: 2,
          hint: 'Keywords enum and auto are forbidden; 9_val starts with digit.',
          explanation: 'Signed_val starts with letter `S` and contains only letters + underscore.'
        },
        {
          id: 't3-s6-q3',
          difficulty: 'Difficult',
          question: 'Which category does `"C101"` fall into vs `101` vs `\'1\'`?',
          options: [
            'String constant, Integer constant, Single character constant',
            'Identifier, Keyword, Operator',
            'Special symbol, Keyword, Real constant',
            'All three are identifiers'
          ],
          correctIndex: 0,
          hint: 'Check quotes: double vs none vs single.',
          explanation: '"C101" is a String token, 101 is an Integer Constant token, and \'1\' is a Character Constant token.'
        }
      ],
      pointsToRemember: [
        'Every word in C is either a Keyword or an Identifier.',
        'Passing Stage 6 unlocks Topic 4: Constants, Variables & Basic Data Types!'
      ],
      examNotes: {
        marks1Questions: [
          { q: 'Identify the token types in `a++;`.', a: '`a` (Identifier), `++` (Operator), `;` (Special Symbol).', type: 'syntax' }
        ],
        marks2Questions: [
          { q: 'Spot two errors in `int 1num = 5, char = 2;`.', a: '1. `1num` starts with a digit; 2. `char` is a reserved keyword.' }
        ],
        marks4Questions: [
          { q: 'Explain C Tokens and list 5 rules for Identifiers with examples.', a: 'A C token is an indivisible atomic unit (Keywords, Identifiers, Constants, Strings, Operators, Special Symbols). Identifiers must start with letter/_, use only letters/digits/_, keep first 31 chars meaningful, avoid keywords, and forbid whitespace.' }
        ],
        marks6Questions: []
      },
      mockExam: {
        title: 'Topic 3 Championship Boss Assessment',
        totalMarks: 50,
        durationMinutes: 8,
        questions: [
          { id: 'b-t3s6-1', question: 'Which is an atomic indivisible unit in C?', options: ['Token', 'Comment', 'Variable value', 'Binary bit'], correctAnswer: 'Token', explanation: 'Tokens cannot be subdivided further by the compiler.', conceptCategory: 'Tokens', marks: 10 },
          { id: 'b-t3s6-2', question: 'How many traditional ANSI C keywords exist?', options: ['32', '26', '42', '10'], correctAnswer: '32', explanation: 'Table 2.1 lists all 32 ANSI C keywords.', conceptCategory: 'Keywords', marks: 10 },
          { id: 'b-t3s6-3', question: 'Which identifier is INVALID?', options: ['_var1', 'var_1', '1_var', 'Var1'], correctAnswer: '1_var', explanation: 'Cannot start with a digit.', conceptCategory: 'Identifiers', marks: 10 },
          { id: 'b-t3s6-4', question: 'Which white-space character moves to the beginning of next tab stop?', options: ['Horizontal tab', 'Tilde', 'Underscore', 'Semicolon'], correctAnswer: 'Horizontal tab', explanation: 'Table 2.1 lists Blank space, Horizontal tab, Carriage return, New line, Form feed.', conceptCategory: 'Character Set', marks: 10 },
          { id: 'b-t3s6-5', question: 'Why is `Price$` rejected?', options: ['$ is illegal inside ANSI C identifier names', 'Too short', 'Capital P invalid', 'It is a keyword'], correctAnswer: '$ is illegal inside ANSI C identifier names', explanation: 'Only letters, digits, and _ are allowed.', conceptCategory: 'Identifiers', marks: 10 }
        ]
      }
    }
  }
];
