import { Stage } from '@/types';

const NOW = '2026-12-07T00:00:00Z';

export const topic2Stages: Stage[] = [
  // =========================================================================
  // TOPIC 2 • STAGE 1: Time Travel – History of C
  // =========================================================================
  {
    id: 'c-u1-t2-s1',
    topicId: 'c-u1-t2',
    unitId: 'c-unit-1',
    courseId: 'c',
    stageNumber: 1,
    title: 'Time Travel – History of C',
    subtitle: 'ALGOL 60 -> CPL -> BCPL -> B -> C (Dennis Ritchie, 1972)',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: '1972 inside Bell Laboratories',
        scenario:
          'Before 1972, programmers either suffered with machine-specific Assembly or struggled with early abstract languages too big or too limited to build UNIX cleanly. Then Dennis Ritchie forged C!',
        hookQuestion: 'Which 4 ancestor languages shaped C between 1960 and 1972, and why is C called a "middle language"?',
        missionGoal: 'Trace the evolution timeline of C from ALGOL 60 through CPL, BCPL, B, Traditional C, K&R C, ANSI C, ISO C, and C99.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-1 • Section 2, 2.1 & 2.1.1 + Fig. 2.1 (Pages 5–6)',
        definition:
          'C is a programming language developed at AT&T Bell Laboratories of USA in 1972, designed and written by Dennis Ritchie. C combines features of both high-level languages (BASIC, PASCAL) and low-level bit/byte manipulation, making it a middle-level language.',
        keyPoints: [
          '1960 — ALGOL 60 (International Group): Designed for all applications, but too abstract and too general.',
          'CPL (Combined Programming Language, Cambridge University): Built to fix ALGOL, but turned out too big and hard to implement.',
          '1967 — BCPL (Basic CPL, Martin Richards at Cambridge): Simplified CPL, but became less powerful and too specific.',
          '1970 — B Language (Ken Thompson): Created at Bell Labs, but like BCPL was typeless and too specific.',
          '1972 — Traditional C (Dennis Ritchie at AT&T Bell Labs): Inherited best ideas of B and BCPL + data types and power.',
          'Standardization Fig. 2.1: K&R C (1978, Kernighan & Ritchie) -> ANSI C (1983, ANSI Committee) -> ANSI/ISO C (1990) -> C99 (1999).'
        ]
      },
      explanation: `C did not appear overnight — it evolved across a decade of language experiments:

1. **ALGOL 60 (1960)**: First structured international milestone, but too abstract for hardware systems.
2. **CPL (Cambridge)**: Added concrete features, but grew enormous and hard to compile.
3. **BCPL (1967, Martin Richards)**: Trimmed CPL down, making it simpler yet too rigid/specific.
4. **B (1970, Ken Thompson)**: Adapted BCPL ideas for early UNIX, still limited & typeless.
5. **Traditional C (1972, Dennis Ritchie, AT&T Bell Labs)**: Added rich data types, operators, and structured control while keeping direct memory/bit control — bridging high-level readability and low-level hardware power!`,
      comparisonTables: [
        {
          title: 'Fig. 2.1 Evolution & History of ANSI C (FCP Unit 1 Page 6)',
          headers: ['Year', 'Language Milestone', 'Creator / Committee'],
          rows: [
            ['1960', 'ALGOL', 'International Group'],
            ['1963', 'CPL', 'Cambridge University'],
            ['1967', 'BCPL', 'Martin Richards'],
            ['1970', 'B', 'Ken Thompson'],
            ['1972', 'Traditional C', 'Dennis Ritchie (AT&T Bell Labs)'],
            ['1978', 'K&R C', 'Kernighan & Ritchie'],
            ['1983', 'ANSI C', 'ANSI Committee'],
            ['1990', 'ANSI / ISO C', 'ISO Committee'],
            ['1999', 'C99', 'Standardization Committee']
          ]
        }
      ],
      visualDemo: {
        visualType: 'c-timeline',
        title: 'Interactive Time Machine: 1960 -> 1999',
        caption: 'Step across each milestone from ALGOL 60 to C99 and discover why the previous language needed an upgrade.',
        steps: [
          { label: '1960: ALGOL 60', detail: 'Too abstract & too general for practical systems coding.' },
          { label: 'Cambridge: CPL', detail: 'Reduced abstractness, but became too big & hard to implement.' },
          { label: '1967: BCPL (Martin Richards)', detail: 'Simplified CPL, but too specific and less powerful.' },
          { label: '1970: B (Ken Thompson)', detail: 'Used at Bell Labs for UNIX prototypes, still too specific.' },
          { label: '1972: Traditional C (Dennis Ritchie)', detail: 'Merged B + BCPL strengths + data types at AT&T Bell Labs!' },
          { label: '1978–1999: K&R C -> ANSI C -> ISO C -> C99', detail: 'Standardized worldwide across compilers & operating systems.' }
        ]
      },
      gameConfig: {
        mode: 'timeline',
        title: 'History Time Warp: Arrange C Ancestors Chronologically',
        instructions: 'Order the languages from earliest (1960) to latest standardization!',
        sequenceItems: [
          { id: 'h1', label: '1960 • ALGOL 60 (International Committee)', detail: 'Too abstract & general' },
          { id: 'h2', label: 'CPL (Cambridge University)', detail: 'Too big, hard to implement' },
          { id: 'h3', label: '1967 • BCPL (Martin Richards)', detail: 'Less powerful, too specific' },
          { id: 'h4', label: '1970 • B (Ken Thompson)', detail: 'Typeless precursor at Bell Labs' },
          { id: 'h5', label: '1972 • Traditional C (Dennis Ritchie)', detail: 'Developed at AT&T Bell Labs, USA' },
          { id: 'h6', label: '1978–1999 • K&R C -> ANSI C -> C99', detail: 'Formal ANSI/ISO Standardization' }
        ]
      },
      practiceQuestions: [
        {
          id: 't2-s1-q1',
          difficulty: 'Easy',
          question: 'Who developed the C language at AT&T Bell Laboratories in 1972?',
          options: ['Ken Thompson', 'Martin Richards', 'Dennis Ritchie', 'Bjarne Stroustrup'],
          correctIndex: 2,
          hint: 'Look at Section 2.1.1.',
          explanation: 'Dennis Ritchie developed C at AT&T Bell Labs in 1972.'
        },
        {
          id: 't2-s1-q2',
          difficulty: 'Medium',
          question: 'Who created BCPL (Basic Combined Programming Language) in 1967?',
          options: ['Dennis Ritchie', 'Martin Richards', 'Ken Thompson', 'Brian Kernighan'],
          correctIndex: 1,
          hint: 'Developed at Cambridge University to simplify CPL.',
          explanation: 'Martin Richards developed BCPL at Cambridge University in 1967.'
        },
        {
          id: 't2-s1-q3',
          difficulty: 'Difficult',
          question: 'Why is C described as a "middle-level" language in FCP Unit 1?',
          options: [
            'It only runs on medium-sized computers',
            'It combines high-level readability with low-level manipulation of bits, bytes, and addresses',
            'It was invented midway between 1990 and 1999',
            'It requires no compiler'
          ],
          correctIndex: 1,
          hint: 'Check page 5–6 definition.',
          explanation: 'C has high-level constructs plus low-level manipulation of bits, bytes, and memory addresses.'
        }
      ],
      pointsToRemember: [
        'Timeline order: ALGOL 60 -> CPL -> BCPL (Martin Richards) -> B (Ken Thompson) -> C (Dennis Ritchie, 1972).',
        'Developed at AT&T Bell Laboratories, USA.',
        'ANSI C standardized in 1983, ANSI/ISO C in 1990, C99 in 1999.'
      ],
      examNotes: {
        marks1Questions: [
          { q: 'Where and when was C developed?', a: 'At AT&T Bell Laboratories (USA) in 1972 by Dennis Ritchie.', type: 'definition' },
          { q: 'Expand BCPL and CPL.', a: 'CPL: Combined Programming Language; BCPL: Basic Combined Programming Language.', type: 'definition' }
        ],
        marks2Questions: [
          { q: 'Why did ALGOL 60 and CPL fail to dominate?', a: 'ALGOL 60 was too abstract and general; CPL was too large with too many features, making it hard to learn and implement.' }
        ],
        marks4Questions: [
          { q: 'Trace the evolution timeline of C from ALGOL 60 to C99.', a: 'ALGOL 60 (1960, International Group) -> CPL (Cambridge) -> BCPL (1967, Martin Richards) -> B (1970, Ken Thompson) -> Traditional C (1972, Dennis Ritchie) -> K&R C (1978) -> ANSI C (1983) -> ANSI/ISO C (1990) -> C99 (1999).' }
        ],
        marks6Questions: []
      },
      mockExam: {
        title: 'Stage 1 Boss Challenge: History of C',
        totalMarks: 30,
        durationMinutes: 5,
        questions: [
          { id: 'b-t2s1-1', question: 'Which language immediately preceded C in 1970?', options: ['B (by Ken Thompson)', 'BCPL (by Martin Richards)', 'ALGOL 60', 'PASCAL'], correctAnswer: 'B (by Ken Thompson)', explanation: 'Ken Thompson wrote B in 1970 right before Dennis Ritchie built C in 1972.', conceptCategory: 'History', marks: 10 },
          { id: 'b-t2s1-2', question: 'Who co-authored the classic 1978 book defining K&R C?', options: ['Kernighan and Ritchie', 'Richards and Thompson', 'Gates and Allen', 'Gosling and Ritchie'], correctAnswer: 'Kernighan and Ritchie', explanation: 'Fig. 2.1 lists 1978 K&R C by Kernighan and Ritchie.', conceptCategory: 'Standards', marks: 10 },
          { id: 'b-t2s1-3', question: 'True or False: C manipulates bits, bytes, and memory addresses directly.', options: ['True', 'False'], correctAnswer: 'True', explanation: 'That low-level capability alongside structured programming makes C a middle-level language.', conceptCategory: 'Middle Language', marks: 10 }
        ]
      }
    }
  },

  // =========================================================================
  // TOPIC 2 • STAGE 2: Why C Matters
  // =========================================================================
  {
    id: 'c-u1-t2-s2',
    topicId: 'c-u1-t2',
    unitId: 'c-unit-1',
    courseId: 'c',
    stageNumber: 2,
    title: 'Why C Matters',
    subtitle: 'Importance, 5 Key Features & Real-World Applications of C',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Inside Linux, MySQL & Car Engines',
        scenario:
          'Even after 50+ years, whenever your smartphone kernel boots, a microwave controller runs, or a MySQL database answers queries, C code is executing underneath!',
        hookQuestion: 'With only 32 tiny keywords, how does C remain powerful enough to build operating systems and game engines?',
        missionGoal: 'Master the 7 points of Importance of C (p.7), the 5 core Features (p.9–10), and all 6 Applications (p.10).'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-1 • Sections 2.1.2, 2.1.4, 2.1.5 (Pages 7, 9–10)',
        definition:
          'C is a robust, structured, portable, and extensible compiled language with 32 keywords whose strength lies in rich built-in functions, execution speed, and hardware-level control.',
        keyPoints: [
          'Importance (2.1.2): Robust, Efficient & fast, Portable across machines, Small keyword set (only 32), Structured programming in functions/blocks, Easy debugging/testing, Extensible (add custom functions to C library).',
          '5 Features (2.1.4): Efficiency, Portability, Speed, Control, Capability.',
          '6 Applications (2.1.5): Operating Systems (UNIX, Linux), Embedded Systems (microwaves, TVs, car engines), Game Development, Compilers & Interpreters, Databases (MySQL), Network Programming.'
        ]
      },
      explanation: `Why does every engineering university begin with **C**? Because C sits right at the sweet spot between human readability and hardware speed:
1. **Efficiency & Speed**: Compiled directly to native machine instructions with low-level memory access.
2. **Portability**: Code compiled cleanly on one OS/CPU architecture adapts easily to another.
3. **Structured & Extensible**: Programs are built from modular functions (blocks), and programmers can add their own functions to libraries.
4. **Minimal Vocabulary**: Only **32 keywords** to learn, powered by rich standard library functions (\`<stdio.h>\`, \`<math.h>\`, etc.).`,
      visualDemo: {
        visualType: 'charset-map',
        title: 'Where C Runs in the Real World',
        caption: 'Explore the 6 major engineering domains powered by C from FCP Unit 1 Section 2.1.5.',
        steps: [
          { label: '1. Operating Systems', detail: 'UNIX, Linux kernels, device drivers running close to hardware.' },
          { label: '2. Embedded Systems', detail: 'Microwaves, smart TVs, medical gear, and automotive engine controllers.' },
          { label: '3. Game Development', detail: 'High-FPS game engines and physics/graphics inner loops.' },
          { label: '4. Compilers & Interpreters', detail: 'C compilers themselves, plus Python (CPython) & interpreter cores.' },
          { label: '5. Databases & Networks', detail: 'MySQL storage engine, TCP/IP stacks, network packet tools.' }
        ]
      },
      gameConfig: {
        mode: 'matching',
        title: 'Why C Matters: Domain & Feature Matcher',
        instructions: 'Connect each C superpower or domain from Section 2.1.4–2.1.5 to its exact real-world example.',
        pairs: [
          { id: 'w1', left: 'Operating Systems', right: 'UNIX and Linux kernels', explanation: 'C interfaces closely with CPU & hardware registers.' },
          { id: 'w2', left: 'Embedded Systems', right: 'Microwaves, TVs & car engines', explanation: 'Chosen for compact memory usage and direct hardware control.' },
          { id: 'w3', left: 'Databases', right: 'MySQL database engine', explanation: 'Handles large indexed buffers at high speed.' },
          { id: 'w4', left: 'Portability', right: 'Runs across different OS/hardware with minimal change', explanation: 'Standard library guarantees consistent behavior.' },
          { id: 'w5', left: 'Extensibility', right: 'Add custom user functions alongside built-in C library', explanation: 'A C program is a modular collection of functions.' }
        ]
      },
      practiceQuestions: [
        {
          id: 't2-s2-q1',
          difficulty: 'Easy',
          question: 'How many reserved keywords make up the core vocabulary of traditional C?',
          options: ['12', '32', '64', '128'],
          correctIndex: 1,
          hint: 'Page 7 point 4: "C has very small key words (only __)"',
          explanation: 'C has only 32 traditional keywords, relying on modular functions for extensibility.'
        },
        {
          id: 't2-s2-q2',
          difficulty: 'Medium',
          question: 'Which feature allows software written in C on one computer to adapt easily to another machine or OS?',
          options: ['Portability', 'Ambiguity', 'Overloading', 'Encapsulation'],
          correctIndex: 0,
          hint: 'Think of moving code smoothly across environments.',
          explanation: 'Portability means C programs compile and run on different platforms with little or no modification.'
        },
        {
          id: 't2-s2-q3',
          difficulty: 'Difficult',
          question: 'Which statement accurately describes the structured & extensible nature of C (Section 2.1.2)?',
          options: [
            'C forbids functions and puts all code on one line',
            'A C program is a collection of functions, and programmers can add their own functions to the library',
            'C cannot create user-defined functions',
            'C is strictly an interpreted scripting language'
          ],
          correctIndex: 1,
          hint: 'Check the summary paragraph on Page 7!',
          explanation: 'C encourages thinking in modular functions/blocks and lets developers extend it with new functions.'
        }
      ],
      pointsToRemember: [
        'C is a compiled, structured, portable, extensible language with only 32 keywords.',
        '5 Features: Efficiency, Portability, Speed, Control, Capability.',
        '6 Applications: OS, Embedded, Games, Compilers, Databases (MySQL), Networking.'
      ],
      examNotes: {
        marks1Questions: [
          { q: 'Why is C called a structured programming language?', a: 'Because it breaks problems into modular functions or blocks, easing testing, debugging, and maintenance.', type: 'definition' }
        ],
        marks2Questions: [
          { q: 'List any four applications of C programming.', a: '1. Operating Systems (UNIX/Linux), 2. Embedded Systems (car engines, TVs), 3. Databases (MySQL), 4. Compilers & Network Drivers.' }
        ],
        marks4Questions: [
          { q: 'Explain any five points explaining the Importance / Features of C.', a: '1. Efficiency & Speed (compiled, low-level memory control).\n2. Portability across hardware/OS.\n3. Small keyword count (32 keywords).\n4. Structured modular function blocks.\n5. Extensibility to add user functions to libraries.' }
        ],
        marks6Questions: []
      },
      mockExam: {
        title: 'Stage 2 Boss Challenge: Why C Matters',
        totalMarks: 30,
        durationMinutes: 5,
        questions: [
          { id: 'b-t2s2-1', question: 'Which database system is cited in FCP Unit 1 as built with C?', options: ['MySQL', 'Excel', 'Firebase', 'Photoshop'], correctAnswer: 'MySQL', explanation: 'Section 2.1.5 specifically mentions MySQL.', conceptCategory: 'Applications', marks: 10 },
          { id: 'b-t2s2-2', question: 'Modular function blocks in C make which software tasks easier?', options: ['Debugging, testing, and maintenance', 'Avoiding main()', 'Removing hardware compatibility', 'Disabling compilation'], correctAnswer: 'Debugging, testing, and maintenance', explanation: 'FCP Unit 1 Page 7 point 6 highlights easier debugging, testing, and maintenance.', conceptCategory: 'Structured C', marks: 10 },
          { id: 'b-t2s2-3', question: 'Why is C popular for microwaves and car engine controllers (Embedded Systems)?', options: ['Efficiency and direct hardware control', '3D WebGL UI', 'Built-in browser DOM', 'Requires gigabytes of RAM'], correctAnswer: 'Efficiency and direct hardware control', explanation: 'Embedded hardware has tight RAM/CPU budgets and needs direct hardware manipulation.', conceptCategory: 'Embedded', marks: 10 }
        ]
      }
    }
  },

  // =========================================================================
  // TOPIC 2 • STAGE 3: Meet Your First C Program
  // =========================================================================
  {
    id: 'c-u1-t2-s3',
    topicId: 'c-u1-t2',
    unitId: 'c-unit-1',
    courseId: 'c',
    stageNumber: 3,
    title: 'Meet Your First C Program',
    subtitle: 'Simple C Program Format & Your First Output',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Saying Hello to Silicon',
        scenario:
          'Every legendary programmer — from operating system creators to game architects — started by printing one simple line of text to the console.',
        hookQuestion: 'What is the minimal skeleton every valid C program shares from top to bottom?',
        missionGoal: 'Learn the format of a simple C program (FCP Unit 1 Ex 1, pp.7–8) and run your first C output live.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-1 • Section 2.1.3 Ex 1 & Format Diagram (Pages 7–8)',
        definition:
          'A simple C program includes the standard I/O header file (#include <stdio.h>), defines the single entry-point function main() enclosed by braces { }, runs statements terminated with semicolons (;), and exits cleanly with return 0;.',
        keyPoints: [
          '#include <stdio.h> loads input/output library declarations like printf().',
          'main() tells the operating system where program execution begins.',
          '{ marks starting of the function body; } marks the ending.',
          'printf("Welcome to DIT\\n"); sends text inside double quotes to output.',
          'return 0; finishes main() and signals success back to the OS.'
        ],
        accuracyNote:
          'Textbook Note (Page 8 format diagram): Older 16-bit tutorials sometimes write `main()` without an explicit `int` return type. In modern ANSI/C99/GCC compilers, always write `int main()` with `return 0;` as shown on Page 7 Ex 1.'
      },
      explanation: `Look at Example 1 from Page 7 of your notes:
\`\`\`c
#include <stdio.h>
int main() {
    printf("Welcome to DIT\\n");
    return 0;
}
\`\`\`
Notice the clean vertical structure:
1. Header inclusion at the top (\`#include <stdio.h>\`)
2. Entry function (\`int main()\`)
3. Opening brace \`{\`
4. Program statement(s) ending in \`;\`
5. Status return (\`return 0;\`) and closing brace \`}\`.`,
      syntax: `#include <stdio.h>

int main() {
    /* program statements */
    printf("Message\\n");
    return 0;
}`,
      codeSnippet: `#include <stdio.h>

int main() {
    printf("Welcome to DIT\\n");
    printf("Hello, World from CodeViva!\\n");
    return 0;
}`,
      expectedOutput: 'Welcome to DIT\nHello, World from CodeViva!',
      visualDemo: {
        visualType: 'program-anatomy',
        title: 'Anatomy of Your First C Program',
        caption: 'Follow execution order top-to-bottom from preprocessor to exit code 0.',
        steps: [
          { label: '#include <stdio.h>', detail: 'Preprocessor pulls in Standard I/O declarations (printf).', codeHighlight: '#include <stdio.h>' },
          { label: 'int main()', detail: 'OS jumps directly to main() to begin execution.', codeHighlight: 'int main()' },
          { label: '{ ... }', detail: 'Curly braces delimit the entire function body.', codeHighlight: '{' },
          { label: 'printf("Welcome to DIT\\n");', detail: 'Sends formatted string inside quotes to terminal output.', codeHighlight: 'printf("Welcome to DIT\\n");' },
          { label: 'return 0;', detail: 'Terminates main() and reports 0 (Success) to OS.', codeHighlight: 'return 0;' }
        ]
      },
      gameConfig: {
        mode: 'sequence',
        title: 'Build Your First Program: Skeleton Order Challenge',
        instructions: 'Arrange these scrambled C lines into a valid, compilable Welcome program!',
        sequenceItems: [
          { id: 'm1', label: '#include <stdio.h>', detail: 'Load standard I/O header first' },
          { id: 'm2', label: 'int main() {', detail: 'Entry point and opening brace' },
          { id: 'm3', label: '    printf("Welcome to DIT\\n");', detail: 'Executable output statement' },
          { id: 'm4', label: '    return 0;', detail: 'Return success status to OS' },
          { id: 'm5', label: '}', detail: 'Close main() function body' }
        ]
      },
      codingLab: {
        title: 'Run Example 1: Welcome Program',
        challenge: 'Edit or run this C program to display "Welcome to DIT" and "Hello, World!" using GCC.',
        starterCode: `#include <stdio.h>

int main() {
    printf("Welcome to DIT\\n");
    printf("Hello, World!\\n");
    return 0;
}`,
        expectedOutput: 'Welcome to DIT\nHello, World!',
        validationKeywords: ['Welcome to DIT', 'Hello, World!'],
        hints: ['Ensure every printf() line ends with a semicolon (;).']
      },
      practiceQuestions: [
        {
          id: 't2-s3-q1',
          difficulty: 'Easy',
          question: 'Which special function marks the starting point of execution in every C program?',
          options: ['start()', 'printf()', 'main()', 'include()'],
          correctIndex: 2,
          hint: 'Every C program must have exactly one of this function.',
          explanation: 'main() is the mandatory entry point where C execution begins.'
        },
        {
          id: 't2-s3-q2',
          difficulty: 'Medium',
          question: 'What does `return 0;` inside main() communicate to the operating system?',
          options: [
            'The program crashed',
            'The program executed and ended successfully',
            'Zero lines were printed',
            'Restart main() again'
          ],
          correctIndex: 1,
          hint: 'Zero means no errors occurred.',
          explanation: 'Returning 0 signals successful normal termination to the OS.'
        },
        {
          id: 't2-s3-q3',
          difficulty: 'Difficult',
          question: 'If you write two functions both named `main()` inside the same C program, what happens?',
          options: [
            'Both run simultaneously',
            'Compilation/Linker error: duplicate main() definition',
            'Only the second runs',
            'It compiles silently as C++'
          ],
          correctIndex: 1,
          hint: 'Rule from Page 8: Every program must have EXACTLY one main().',
          explanation: 'Every C program must have one and only one main() function.'
        }
      ],
      pointsToRemember: [
        'One C program = one main() function.',
        'Include <stdio.h> before using printf() or scanf().',
        'Opening { starts function body; closing } finishes it.'
      ],
      examNotes: {
        marks1Questions: [
          { q: 'What is the purpose of return 0; in main()?', a: 'It terminates main() and returns exit status 0 to the OS indicating successful execution.', type: 'definition' }
        ],
        marks2Questions: [
          { q: 'Write the basic format of a simple C program.', a: '#include <stdio.h>\nint main() {\n    printf("Welcome\\n");\n    return 0;\n}' }
        ],
        marks4Questions: [
          { q: 'Write a simple C program to print "Welcome to DIT" and explain its components.', a: 'Uses #include <stdio.h> for printf, main() entry point, { } delimiters, printf() output statement ending in ;, and return 0.' }
        ],
        marks6Questions: []
      },
      mockExam: {
        title: 'Stage 3 Boss Challenge: First C Program',
        totalMarks: 30,
        durationMinutes: 5,
        questions: [
          { id: 'b-t2s3-1', question: 'What is printed by `printf("Welcome to DIT\\n");`?', options: ['Welcome to DIT', '"Welcome to DIT"', 'printf', 'Nothing'], correctAnswer: 'Welcome to DIT', explanation: 'printf prints everything between the double quotes, interpreting \\n as newline.', conceptCategory: 'printf', marks: 10 },
          { id: 'b-t2s3-2', question: 'Which symbols act as delimiters of a C function body?', options: ['{ and }', '( and )', '[ and ]', '< and >'], correctAnswer: '{ and }', explanation: 'Opening brace { and closing brace } enclose all statements of a function.', conceptCategory: 'Structure', marks: 10 },
          { id: 'b-t2s3-3', question: 'Every C statement must end with:', options: ['; (semicolon)', ': (colon)', '. (period)', ', (comma)'], correctAnswer: '; (semicolon)', explanation: 'Statements terminate with a semicolon.', conceptCategory: 'Syntax', marks: 10 }
        ]
      }
    }
  },

  // =========================================================================
  // TOPIC 2 • STAGE 4: Inside the Code
  // =========================================================================
  {
    id: 'c-u1-t2-s4',
    topicId: 'c-u1-t2',
    unitId: 'c-unit-1',
    courseId: 'c',
    stageNumber: 4,
    title: 'Inside the Code',
    subtitle: '#include, stdio.h, main(), Braces, Comments /* */, printf(), Semicolons & return 0',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'X-Raying Every Character of a C File',
        scenario:
          'Miss a single semicolon `;`, swap `{ }` for `( )`, or forget `#include <stdio.h>`, and GCC refuses to produce an executable! Knowing the exact role of every single piece puts you in total control.',
        hookQuestion: 'Why does the C compiler completely ignore text between /* and */, yet link printf() from outside your file?',
        missionGoal: 'Dissect all 7 micro-parts of a C program (#include, stdio.h, main(), { }, comments, printf(), return 0 & semicolons) interactively.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-1 • Section 2.1.3 Explanation (Pages 7–8)',
        definition:
          'A C program integrates preprocessor directives (#include <stdio.h>), function delimiters ({ }), comments (/* ... */), library calls (printf), statement terminators (;), and exit control (return 0).',
        keyPoints: [
          '#include <stdio.h>: Includes Standard Input Output header file required for printf() / scanf().',
          'main(): Special entry function; every program must have exactly one.',
          '{ and }: Function delimiters enclosing the function body.',
          '/* ... */: Non-executable comment lines completely ignored by the compiler.',
          'printf(): Predefined (already compiled) standard C library output function linked during linking.',
          'return 0: Terminates main() returning 0 (success) to OS.',
          '; (Semicolon): Statement terminator at the end of every C statement.'
        ]
      },
      explanation: `Let's examine every piece inside a C program:
- **\`#include <stdio.h>\`**: Notice NO semicolon! It is a **preprocessor directive**, not a C statement.
- **\`/* Comment */\`**: Human notes for documentation. Ignored during compilation (zero runtime cost). (C99 also added \`//\` single-line comments!)
- **\`printf()\`**: "Predefined" means someone already wrote and compiled it inside the C library; the **Linker** connects your call to it.
- **\`{ ... }\`**: Group all statements belonging to the **function body**.
- **\`;\`**: Tells the compiler one instruction has ended and another can begin.`,
      codeSnippet: `#include <stdio.h>   /* 1. Preprocessor header */

int main()           /* 2. Entry function */
{                    /* 3. Function start delimiter */
    /* Ignored by compiler: prints course banner */
    printf("Inside the C Engine!\\n"); /* 4. Predefined output */
    return 0;        /* 5. Success exit */
}                    /* 6. Function end delimiter */`,
      expectedOutput: 'Inside the C Engine!',
      visualDemo: {
        visualType: 'program-anatomy',
        title: 'Interactive Component Microscope',
        caption: 'Inspect all 7 essential C building blocks line by line.',
        steps: [
          { label: '#include <stdio.h>', detail: 'Preprocessor directive loading Standard Input Output declarations.', codeHighlight: '#include <stdio.h>' },
          { label: '/* Comment */', detail: 'Compiler strips out comment text completely; zero executable output.', codeHighlight: '/* Comment */' },
          { label: 'main()', detail: 'Single entry point recognized by OS startup code.', codeHighlight: 'main()' },
          { label: '{ and }', detail: 'Curly brace delimiters framing the function body.', codeHighlight: '{ ... }' },
          { label: 'printf(...)', detail: 'Predefined C library function linked from stdio library.', codeHighlight: 'printf("...");' },
          { label: '; (Semicolon)', detail: 'Terminates every executable statement (never put on #include!).', codeHighlight: ';' },
          { label: 'return 0;', detail: 'Ends main() cleanly and reports status 0.', codeHighlight: 'return 0;' }
        ]
      },
      gameConfig: {
        mode: 'classify',
        title: 'Code Part Inspector: Classify Every C Component',
        instructions: 'Sort each C fragment into the exact component category it belongs to!',
        buckets: [
          { id: 'header', label: 'Preprocessor / Header' },
          { id: 'delimiter', label: 'Comment / Delimiter' },
          { id: 'statement', label: 'Library Function / Exit' }
        ],
        classifyItems: [
          { id: 'c1', prompt: '#include <stdio.h>', correctBucketId: 'header', explanation: 'Directs preprocessor to include Standard Input Output header.' },
          { id: 'c2', prompt: '/* Print greeting */', correctBucketId: 'delimiter', explanation: 'Comment block ignored completely by compiler.' },
          { id: 'c3', prompt: '{  and  }', correctBucketId: 'delimiter', explanation: 'Opening & closing braces delimit the function body.' },
          { id: 'c4', prompt: 'printf("Hi\\n");', correctBucketId: 'statement', explanation: 'Predefined standard C output function statement.' },
          { id: 'c5', prompt: 'return 0;', correctBucketId: 'statement', explanation: 'Terminates main() returning 0 to the OS.' }
        ]
      },
      practiceQuestions: [
        {
          id: 't2-s4-q1',
          difficulty: 'Easy',
          question: 'What does `stdio.h` stand for?',
          options: ['Static Input Output', 'Standard Input Output header', 'System Data I/O', 'Standard Decimal Input'],
          correctIndex: 1,
          hint: 'std = standard, io = input/output, .h = header.',
          explanation: 'stdio.h stands for Standard Input Output header file.'
        },
        {
          id: 't2-s4-q2',
          difficulty: 'Medium',
          question: 'What does "predefined function" mean for printf()?',
          options: [
            'You must write printf source code from scratch every time',
            'It is already written and compiled in the C library and linked at link time',
            'It only works inside comments',
            'It skips semicolons'
          ],
          correctIndex: 1,
          hint: 'Read Section 2.1.3 item (iii) on page 8!',
          explanation: 'Predefined means already written and compiled in the standard library, then linked during linking.'
        },
        {
          id: 't2-s4-q3',
          difficulty: 'Difficult',
          question: 'Which line in C should NOT end with a semicolon (;)?',
          options: ['printf("Hi");', 'return 0;', '#include <stdio.h>', 'int x = 5;'],
          correctIndex: 2,
          hint: 'Preprocessor directives start with #.',
          explanation: '#include <stdio.h> is a preprocessor directive, not a statement, so it never takes a semicolon.'
        }
      ],
      pointsToRemember: [
        'Anything inside /* ... */ is a non-executable comment ignored by the compiler.',
        'printf() is a predefined C library function linked during linking.',
        'Every executable statement in C ends with ; while #include directives do not.'
      ],
      examNotes: {
        marks1Questions: [
          { q: 'What are comment lines in C?', a: 'Lines enclosed between /* and */ that explain code to humans and are ignored by the compiler.', type: 'definition' },
          { q: 'What is the function body?', a: 'All statements enclosed between opening brace { and closing brace } of a function.', type: 'definition' }
        ],
        marks2Questions: [
          { q: 'Why do we write #include <stdio.h> at the top of C programs?', a: 'It includes declarations for standard input/output library functions such as printf() and scanf().' }
        ],
        marks4Questions: [
          { q: 'Explain the purpose of main(), {}, printf(), and return 0 in a C program.', a: 'main() marks entry point (one per program); { } delimit the function body; printf() outputs formatted strings from standard library; return 0 terminates main and signals OS success.' }
        ],
        marks6Questions: []
      },
      mockExam: {
        title: 'Stage 4 Boss Challenge: Inside the Code',
        totalMarks: 30,
        durationMinutes: 5,
        questions: [
          { id: 'b-t2s4-1', question: 'What happens to text inside /* hello world */ during compilation?', options: ['Ignored completely by the compiler', 'Printed on screen', 'Causes syntax error', 'Stored in RAM as variable'], correctAnswer: 'Ignored completely by the compiler', explanation: 'Comments are non-executable documentation.', conceptCategory: 'Comments', marks: 10 },
          { id: 'b-t2s4-2', question: 'Which phase attaches predefined printf() code to our compiled object file?', options: ['Linking', 'Typing', 'Commenting', 'Flowcharting'], correctAnswer: 'Linking', explanation: 'The Linker resolves library function references.', conceptCategory: 'Library Linking', marks: 10 },
          { id: 'b-t2s4-3', question: 'Identify the bug: `#include <stdio.h>; int main() { return 0; }`', options: ['Unexpected semicolon on #include directive', 'Missing comment', 'return 0 is forbidden', 'stdio.h should be lowercase only if inside main'], correctAnswer: 'Unexpected semicolon on #include directive', explanation: 'Preprocessor lines end at newline, not with ; (many compilers warn or fail depending on context).', conceptCategory: 'Syntax', marks: 10 }
        ]
      }
    }
  },

  // =========================================================================
  // TOPIC 2 • STAGE 5: Compiler Challenge
  // =========================================================================
  {
    id: 'c-u1-t2-s5',
    topicId: 'c-u1-t2',
    unitId: 'c-unit-1',
    courseId: 'c',
    stageNumber: 5,
    title: 'Compiler Challenge',
    subtitle: 'Program Development Steps & Compile -> Link -> Execute Pipeline',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'From Human C Text to 1s and 0s',
        scenario:
          'CPUs cannot read English words like `printf` or `int`. Between saving `hello.c` and seeing text on screen, an invisible assembly line transforms, verifies, and links your program!',
        hookQuestion: 'What is the exact difference between Compiling a program and Linking a program?',
        missionGoal: 'Master the 6 Program Development Steps & 4 Execution Steps (FCP Unit 1 Page 9) and simulate the build pipeline.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-1 • Program Development & Execution Steps (Page 9)',
        definition:
          'Developing and running a C program moves sequentially through problem specification, algorithm design, coding, compilation, linking library functions, execution, debugging, testing, and documentation.',
        keyPoints: [
          '6 Development Steps: 1. Specifying problem -> 2. Designing algorithm -> 3. Coding -> 4. Debugging -> 5. Testing & validating -> 6. Documentation & maintenance.',
          '4 Execution Steps: 1. Creating/typing source program -> 2. Compiling program -> 3. Linking with C library functions -> 4. Running program.',
          'Legacy Turbo C Shortcuts (noted in PDF): Compile = Alt+F9, Run = Ctrl+F9.'
        ],
        accuracyNote:
          'Compiler Note: Page 9 lists Alt+F9 and Ctrl+F9, which are shortcuts for historical DOS Turbo C++. Modern systems (Linux/Windows/Judge0 GCC) use `gcc program.c -o program` and `./program`, though exam MCQs frequently test the classic Turbo C shortcuts too!'
      },
      explanation: `### Development vs Execution Pipeline
- **Development Steps (Software Lifecycle)**: Problem Statement -> Algorithm -> Coding -> Debugging -> Testing & Validating -> Documentation & Maintenance.
- **Execution Steps (Compiler Pipeline)**:
  1. **Source Code (\`.c\`)**: Typing program in an editor.
  2. **Compile**: Compiler checks syntax grammar and translates \`.c\` into machine object code (\`.obj\` / \`.o\`). Syntax errors appear here!
  3. **Link**: Linker attaches standard library implementations (like \`printf\` in \`libc\`) to produce an executable (\`.exe\` / \`a.out\`). Missing functions show Linker errors here!
  4. **Run / Execute**: OS loads executable into RAM and CPU runs instructions from \`main()\`.`,
      visualDemo: {
        visualType: 'compile-pipeline',
        title: 'Watch C Turn Into Machine Execution',
        caption: 'Simulate coding, compiling, linking, and running a C file.',
        steps: [
          { label: '1. Create hello.c', detail: 'Developer writes valid C source text on disk.' },
          { label: '2. Compile (GCC / Alt+F9)', detail: 'Syntax checked -> Object code (hello.o) generated.' },
          { label: '3. Link C Library', detail: 'Linker connects printf() machine code from Standard C Library.' },
          { label: '4. Run / Execute (./a.out / Ctrl+F9)', detail: 'Executable loads in RAM -> Outputs text on screen!' },
          { label: '5. Debug & Validate', detail: 'Check edge cases, fix logic issues, document clearly.' }
        ]
      },
      gameConfig: {
        mode: 'sequence',
        title: 'Compiler Pipeline Builder',
        instructions: 'Order all 6 Program Development & Execution stages cleanly from start to finish!',
        sequenceItems: [
          { id: 'cp1', label: '1. Specify Problem & Design Algorithm', detail: 'Understand goal and write paper steps' },
          { id: 'cp2', label: '2. Coding (Write .c Source File)', detail: 'Write syntax in C editor' },
          { id: 'cp3', label: '3. Compile Source Code', detail: 'Translate & verify syntax rules' },
          { id: 'cp4', label: '4. Link with C Standard Library', detail: 'Connect predefined functions like printf()' },
          { id: 'cp5', label: '5. Run / Execute Program', detail: 'Run binary from main() & observe output' },
          { id: 'cp6', label: '6. Debug, Test & Document', detail: 'Fix runtime/logic bugs & validate edge inputs' }
        ]
      },
      practiceQuestions: [
        {
          id: 't2-s5-q1',
          difficulty: 'Easy',
          question: 'Which step attaches predefined functions like printf() to our compiled program?',
          options: ['Algorithm design', 'Linking', 'Commenting', 'Documentation'],
          correctIndex: 1,
          hint: 'Page 9: "____ the program with functions needed from C library."',
          explanation: 'The Linker joins compiled object code with C library definitions.'
        },
        {
          id: 't2-s5-q2',
          difficulty: 'Medium',
          question: 'In classic Turbo C (FCP Unit 1 p.9), which shortcuts compile and run a C program?',
          options: ['Alt+F9 to Compile, Ctrl+F9 to Run', 'Ctrl+C and Ctrl+V', 'F1 and F12', 'Shift+F5 and Alt+F4'],
          correctIndex: 0,
          hint: 'Both use F9!',
          explanation: 'Turbo C uses Alt+F9 for Compiling and Ctrl+F9 for Running (while modern terminals use gcc).'
        },
        {
          id: 't2-s5-q3',
          difficulty: 'Difficult',
          question: 'You misspelled `pritnf("Hi");` instead of `printf("Hi");`. Which phase catches this error?',
          options: ['Linking / Compilation warning & undefined reference error', 'Documentation phase', 'Problem statement', 'Flowchart Oval'],
          correctIndex: 0,
          hint: 'Compiler checks declarations, Linker looks for the function binary.',
          explanation: 'The compiler flags an undeclared function warning/error and the linker fails with undefined reference to pritnf.'
        }
      ],
      pointsToRemember: [
        '6 Development steps: Specify problem -> Algorithm -> Code -> Debug -> Test & Validate -> Document.',
        '4 Execution steps: Type code -> Compile -> Link -> Run.',
        'Compiler translates C syntax to object code; Linker attaches C library functions.'
      ],
      examNotes: {
        marks1Questions: [
          { q: 'What are the Turbo C shortcut keys to compile and run a C program?', a: 'Compile: Alt+F9 | Run: Ctrl+F9 (modern CLI uses gcc).', type: 'definition' }
        ],
        marks2Questions: [
          { q: 'List the 4 program execution steps in order.', a: '1. Creating/typing program, 2. Compiling program, 3. Linking with C library functions, 4. Running program.' }
        ],
        marks4Questions: [
          { q: 'Explain the 6 program development steps from FCP Unit 1.', a: '1. Specifying problem statement\n2. Designing an algorithm\n3. Coding\n4. Debugging\n5. Testing and validating\n6. Documentation and maintenance.' }
        ],
        marks6Questions: []
      },
      mockExam: {
        title: 'Stage 5 Boss Challenge: Compiler Challenge',
        totalMarks: 30,
        durationMinutes: 5,
        questions: [
          { id: 'b-t2s5-1', question: 'Proper execution order for a C file:', options: ['Create -> Compile -> Link -> Run', 'Run -> Compile -> Link -> Create', 'Link -> Create -> Compile -> Run', 'Compile -> Run -> Create -> Link'], correctAnswer: 'Create -> Compile -> Link -> Run', explanation: 'Source -> Object -> Linked Executable -> Execution.', conceptCategory: 'Execution', marks: 10 },
          { id: 'b-t2s5-2', question: 'Missing a semicolon `;` on line 4 is caught during which step?', options: ['Compilation', 'Documentation', 'Problem Specification', 'Paper dry run'], correctAnswer: 'Compilation', explanation: 'Syntax violations are flagged by the compiler.', conceptCategory: 'Compiler', marks: 10 },
          { id: 'b-t2s5-3', question: 'What is Debugging?', options: ['Finding and fixing errors in code', 'Drawing ovals', 'Writing comments', 'Naming variables uppercase'], correctAnswer: 'Finding and fixing errors in code', explanation: 'Debugging locates and removes syntax or logic faults.', conceptCategory: 'Development', marks: 10 }
        ]
      }
    }
  },

  // =========================================================================
  // TOPIC 2 • STAGE 6: Build & Run Mission
  // =========================================================================
  {
    id: 'c-u1-t2-s6',
    topicId: 'c-u1-t2',
    unitId: 'c-unit-1',
    courseId: 'c',
    stageNumber: 6,
    title: 'Build & Run Mission',
    subtitle: 'Write, Compile with GCC, Debug Broken C Programs & Win Topic 2',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Emergency Bug Fix on Launch Day',
        scenario:
          'Three trainee programs failed compilation right before the lab exam! Can you spot the missing headers, missing semicolons, and broken braces, then compile and verify clean C code?',
        hookQuestion: 'How fast can you spot a missing header, bad main spelling, or unclosed string quote in broken C code?',
        missionGoal: 'Fix broken C code, compile and execute a real C program via GCC, pass Topic 2 Assessment, and unlock Topic 3!'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-1 • Section 2.1 Complete Review (Pages 5–10)',
        definition:
          'Building and running a reliable C program requires valid preprocessor headers, exact `main()` entrypoint, matched `{ }` braces, terminated statements (`;`), and passing compilation + test cases.',
        keyPoints: [
          'Check every statement ends with ; and every block closes }.',
          'Ensure #include <stdio.h> is present whenever printf() or scanf() is used.',
          'Compile with GCC and verify exact expected terminal stdout.'
        ]
      },
      explanation: `In **Stage 6: Build & Run Mission**, put your compiler instincts into action:
1. Hunt down common C startup errors in **Play to Learn**.
2. Open the **Live C Compiler Lab** and fix/run the starter challenge program via real GCC compilation.
3. Pass the **Topic 2 Boss Championship** to earn **Topic Champion (C-U1-T2)** and unlock Topic 3!`,
      codeSnippet: `#include <stdio.h>

int main() {
    printf("Hello, C Developer!\\n");
    printf("Compilation & Linking: OK\\n");
    return 0;
}`,
      expectedOutput: 'Hello, C Developer!\nCompilation & Linking: OK',
      visualDemo: {
        visualType: 'compile-pipeline',
        title: 'Compiler Error Triage Checklist',
        caption: '4 rapid diagnostic checks whenever GCC throws a compilation error.',
        steps: [
          { label: 'Error: expected ; before return', detail: 'Previous statement forgot its trailing semicolon.' },
          { label: 'Warning/Error: implicit declaration of printf', detail: 'Forgot #include <stdio.h> at line 1.' },
          { label: 'Linker Error: undefined reference to main', detail: 'Misspelled main() (e.g. mian() or missing main).' },
          { label: 'Error: missing terminating " character', detail: 'Forgot closing double quote in printf("...);' }
        ]
      },
      gameConfig: {
        mode: 'mistake-finder',
        title: 'Build & Run Rescue: Fix 3 Broken C Programs',
        instructions: 'Examine each failing snippet and choose the exact fix!',
        challenges: [
          {
            id: 't2s6-m1',
            prompt: 'Why does GCC fail on this program?',
            code: '#include <stdio.h>\nint main() {\n    printf("Welcome")\n    return 0;\n}',
            options: [
              'Missing semicolon (;) at the end of printf("Welcome")',
              'Missing <math.h>',
              'return 0 should be return 1',
              'Opening brace { is wrong'
            ],
            correctIndex: 0,
            explanation: 'Every C statement must end with ; — omitting it causes GCC: expected ";" before "return".'
          },
          {
            id: 't2s6-m2',
            prompt: 'Why does the Linker reject this program?',
            code: '#include <stdio.h>\nint mian() {\n    printf("Hello\\n");\n    return 0;\n}',
            options: [
              'Function is misspelled `mian` instead of `main`',
              'printf string is too short',
              'Missing closing brace',
              '#include is invalid'
            ],
            correctIndex: 0,
            explanation: 'Every C program must define `main()` as its exact entry point.'
          },
          {
            id: 't2s6-m3',
            prompt: 'Spot the bug before `printf` runs:',
            code: 'int main() {\n    printf("C Academy\\n);\n    return 0;\n}',
            options: [
              'Missing closing quote " in string AND missing #include <stdio.h>',
              'return 0 needs brackets',
              'int main() cannot take parameters',
              'Nothing is wrong'
            ],
            correctIndex: 0,
            explanation: 'Both #include <stdio.h> and closing " after \\n are required!'
          }
        ]
      },
      codingLab: {
        title: 'Build & Run Mission: Repair & Execute Broken Code',
        challenge: 'Fix the two syntax errors in the starter program (missing semicolon and typo) so GCC compiles cleanly and prints "Mission Complete: C Built!"',
        starterCode: `#include <stdio.h>

int main() {
    printf("Booting CodeViva C Compiler...\\n")
    printf("Mission Complete: C Built!\\n");
    return 0;
}`,
        expectedOutput: 'Booting CodeViva C Compiler...\nMission Complete: C Built!',
        validationKeywords: ['Mission Complete: C Built!'],
        hints: ['Look at the end of the first printf(...) line — add a semicolon (;).']
      },
      practiceQuestions: [
        {
          id: 't2-s6-q1',
          difficulty: 'Easy',
          question: 'Which header must be included before using printf() properly in ANSI C?',
          options: ['<math.h>', '<stdio.h>', '<stdlib.h>', '<string.h>'],
          correctIndex: 1,
          hint: 'Standard Input Output header.',
          explanation: '<stdio.h> declares printf() and scanf().'
        },
        {
          id: 't2-s6-q2',
          difficulty: 'Medium',
          question: 'What happens if a closing brace `}` of main() is accidentally deleted?',
          options: [
            'Program runs twice',
            'Compiler error: expected declaration or statement at end of input',
            'Only return 0 is skipped',
            'Output becomes uppercase'
          ],
          correctIndex: 1,
          hint: 'Braces must always balance.',
          explanation: 'Every { must have a matching }; otherwise compilation fails.'
        },
        {
          id: 't2-s6-q3',
          difficulty: 'Difficult',
          question: 'Which of these lines will compile and print `CodeViva 2026` cleanly on a new line?',
          options: [
            'printf("CodeViva 2026\\n");',
            'printf(CodeViva 2026);',
            'printf("CodeViva 2026\\n")',
            'Printf("CodeViva 2026");'
          ],
          correctIndex: 0,
          hint: 'C is case-sensitive, strings need quotes, statements need semicolons.',
          explanation: 'Option A has lowercase `printf`, double-quoted string with `\\n`, and trailing `;`.'
        }
      ],
      pointsToRemember: [
        'C is case-sensitive (`Printf` != `printf`, `Main` != `main`).',
        'Passing Stage 6 unlocks Topic 3: C Tokens, Keywords & Identifiers!'
      ],
      examNotes: {
        marks1Questions: [
          { q: 'Is C language case-sensitive?', a: 'Yes. `main` and `Main` or `printf` and `Printf` are treated as completely different names.', type: 'definition' }
        ],
        marks2Questions: [
          { q: 'Name two common compilation mistakes beginners make in a first C program.', a: '1. Forgetting the semicolon (;) at the end of statements.\n2. Omitting #include <stdio.h> or mismatching { } braces.' }
        ],
        marks4Questions: [
          { q: 'Write a complete C program displaying your Name and Roll Number on two separate lines, and explain every line.', a: '#include <stdio.h>\nint main() {\n    printf("Name: Student\\n");\n    printf("Roll No: 101\\n");\n    return 0;\n}' }
        ],
        marks6Questions: []
      },
      mockExam: {
        title: 'Topic 2 Championship Boss Assessment',
        totalMarks: 50,
        durationMinutes: 8,
        questions: [
          { id: 'b-t2s6-1', question: 'Who invented C in 1972 at AT&T Bell Labs?', options: ['Dennis Ritchie', 'Ken Thompson', 'Martin Richards', 'Charles Babbage'], correctAnswer: 'Dennis Ritchie', explanation: 'Dennis Ritchie created C in 1972.', conceptCategory: 'History', marks: 10 },
          { id: 'b-t2s6-2', question: 'Sequence of evolution before C:', options: ['ALGOL 60 -> CPL -> BCPL -> B', 'Python -> Java -> BCPL -> B', 'B -> BCPL -> CPL -> ALGOL 60', 'C++ -> C -> B'], correctAnswer: 'ALGOL 60 -> CPL -> BCPL -> B', explanation: 'FCP Unit 1 evolution path.', conceptCategory: 'Evolution', marks: 10 },
          { id: 'b-t2s6-3', question: 'Which is NOT an application of C listed in FCP Unit 1?', options: ['Operating Systems (UNIX/Linux)', 'Embedded Systems', 'Databases (MySQL)', 'Browser CSS styling engine'], correctAnswer: 'Browser CSS styling engine', explanation: 'Section 2.1.5 lists OS, Embedded, Games, Compilers, Databases, Network Programming.', conceptCategory: 'Applications', marks: 10 },
          { id: 'b-t2s6-4', question: 'What is wrong with: `int main() { Printf("Hi"); return 0; }`?', options: ['Printf must be lowercase printf', 'return 0 is illegal', 'Need square brackets []', 'Must omit quotes'], correctAnswer: 'Printf must be lowercase printf', explanation: 'C is strictly case-sensitive.', conceptCategory: 'Debugging', marks: 10 },
          { id: 'b-t2s6-5', question: 'In the execution pipeline, what runs immediately AFTER Compilation and BEFORE Running?', options: ['Linking', 'Designing flowchart', 'Deleting source file', 'Installing OS'], correctAnswer: 'Linking', explanation: 'Create -> Compile -> Link -> Run.', conceptCategory: 'Pipeline', marks: 10 }
        ]
      }
    }
  }
];
