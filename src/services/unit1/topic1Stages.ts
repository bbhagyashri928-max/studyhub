import { Stage } from '@/types';

const NOW = '2026-12-07T00:00:00Z';

export const topic1Stages: Stage[] = [
  // =========================================================================
  // TOPIC 1 • STAGE 1: The Problem Solver
  // =========================================================================
  {
    id: 'c-u1-t1-s1',
    topicId: 'c-u1-t1',
    unitId: 'c-unit-1',
    courseId: 'c',
    stageNumber: 1,
    title: 'The Problem Solver',
    subtitle: 'Program Design Tools & Why Planning Before Coding Matters',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Why Plan Before Writing Code?',
        scenario:
          'A student tried to write a 200-line ATM cash program straight on the computer without planning first. When a user entered an odd amount like 300, the machine got stuck in an endless loop!',
        hookQuestion: 'How do programmers make sure their steps work BEFORE typing C code?',
        missionGoal: 'Understand what Program Design is, why planning stops bugs early, and the two tools: Algorithms and Flowcharts.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-1 • Section 1 & 1.1 (Page 1)',
        definition:
          'Program design means making a clear step-by-step plan before writing a computer program. Algorithms and Flowcharts are the two main tools used to plan a program.',
        keyPoints: [
          'Helps you organize your ideas clearly before typing C code.',
          'Makes writing, checking, and fixing your program much faster.',
          'Lets you test your steps on paper with simple numbers first.'
        ]
      },
      learningObjectives: [
        'Define program design and explain why planning precedes C coding.',
        'Contrast ad-hoc coding vs structured problem-solving.',
        'Identify the two classic program design tools: Algorithms and Flowcharts.',
        'Apply problem-solving decomposition to everyday computing tasks.'
      ],
      terminology: [
        { term: 'Program Design', definition: 'Making a clear plan of steps before writing code so the program solves the problem properly.' },
        { term: 'Problem Solving', definition: 'Knowing what inputs you get, what work to do, and what answer to show.' },
        { term: 'Algorithm', definition: 'Step-by-step instructions written in simple English.' },
        { term: 'Flowchart', definition: 'A picture diagram that shows program steps using boxes and arrows.' }
      ],
      explanation: `Think of building a house: nobody builds walls without drawing a plan first. Writing a C program also starts with **Program Design**.

### Why Plan Before Coding?
1. **Clear Steps**: First decide *what* steps solve the problem without worrying about C symbols like \`;\` or \`{ }\`.
2. **Catch Mistakes Early**: You can test your steps on paper with sample numbers and catch errors before running the code.
3. **Easy to Share**: Anyone can read a simple English plan or flowchart and write it in C, Python, or C++.`,
      realLifeExample:
        'Ordering food online follows a clear plan: (1) Pick items -> (2) Enter address -> (3) Pay -> (4) If payment works, send order; else ask to try again. Planning these steps stops mistakes before any code is written!',
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'From Real Problem to Working Program',
        caption: 'Step through how a clear plan turns a problem into a working solution.',
        steps: [
          { label: '1. Understand the problem', detail: 'Know what input you get and what answer you need.' },
          { label: '2. Write simple English steps (Algorithm)', detail: 'Write ordered steps from Start to Stop.' },
          { label: '3. Draw a picture plan (Flowchart)', detail: 'Show the flow with boxes and arrows and test with sample numbers.' },
          { label: '4. Write & run the program', detail: 'Turn your tested plan into working code.' }
        ]
      },
      gameConfig: {
        mode: 'sequence',
        title: 'Put the 5 Problem-Solving Steps in Order',
        instructions: 'Drag and drop each step from the bottom into the empty boxes in the right order.',
        sequenceItems: [
          { id: 'p1', label: 'Understand the problem', detail: 'Find out what input you have and what answer you want.' },
          { id: 'p2', label: 'Write the steps on paper (Algorithm)', detail: 'List the steps in simple English from Start to Stop.' },
          { id: 'p3', label: 'Draw a picture plan (Flowchart) & test it', detail: 'Use boxes and arrows, and check with sample numbers.' },
          { id: 'p4', label: 'Write the C program', detail: 'Turn your tested steps into C code.' },
          { id: 'p5', label: 'Run and fix mistakes', detail: 'Test your program and fix any errors.' }
        ]
      },
      practiceQuestions: [
        {
          id: 't1-s1-q1',
          difficulty: 'Easy',
          question: 'What is the main goal of program design tools like algorithms and flowcharts?',
          options: [
            'To make source files larger in memory',
            'To plan program logic clearly before writing code',
            'To bypass compiling a C program',
            'To replace the CPU registers'
          ],
          correctIndex: 1,
          hint: 'Think about why architects draw blueprints before building.',
          explanation: 'As taught in FCP Unit 1, program design organizes thoughts into a clear plan so writing error-free C code becomes efficient.'
        },
        {
          id: 't1-s1-q2',
          difficulty: 'Medium',
          question: 'Which two primary tools are introduced in Unit 1 Section 1.1 for explaining program process?',
          options: [
            'Compilers and Linkers',
            'Arrays and Pointers',
            'Algorithms and Flowcharts',
            'Tokens and Storage Classes'
          ],
          correctIndex: 2,
          hint: 'One is written in simple English; the other uses visual symbols.',
          explanation: 'Section 1.1 explicitly defines Algorithms (textual steps) and Flowcharts (graphical diagrams) as the two key program design tools.'
        },
        {
          id: 't1-s1-q3',
          difficulty: 'Difficult',
          question: 'A student writes C code directly without planning and forgets to check for divisor == 0 until customers report crashes. Which planning step would have caught this earliest?',
          options: [
            'Using #define for constants',
            'Dry-running the paper algorithm with boundary inputs like 0',
            'Changing variable names to uppercase',
            'Using register storage class'
          ],
          correctIndex: 1,
          hint: 'Section 1.1.1 mentions validating paper logic with paper and pencil.',
          explanation: 'Algorithms allow validating logic with paper and pencil using edge-case test data before writing code.'
        }
      ],
      pointsToRemember: [
        'Program design creates a clear solution plan before coding.',
        'Algorithms (text) and Flowcharts (diagrams) are language-independent.',
        'Dry-running logic on paper catches faults early and saves debugging time.'
      ],
      revisionNotes: [
        'Plan First -> Validate on Paper -> Code -> Compile -> Verify.',
        'Two Core Design Tools: Algorithm (English steps) + Flowchart (Standard shapes).'
      ],
      examNotes: {
        marks1Questions: [
          { q: 'Define Program Design.', a: 'Program design is the process of creating a plan or set of instructions for a computer program to solve a specific problem.', type: 'definition' },
          { q: 'Name two program design tools.', a: '1. Algorithm  2. Flowchart', type: 'definition' }
        ],
        marks2Questions: [
          { q: 'Why is program planning necessary before writing C code?', a: 'It organizes developer thoughts, makes logic easy to verify on paper with pencil before coding, catches logical errors early, and speeds up coding and maintenance.' }
        ],
        marks4Questions: [
          { q: 'Explain the role of Algorithms and Flowcharts in the art of programming with a real-life example.', a: 'An algorithm lays out ordered English steps (e.g., an ATM withdrawal checklist), while a flowchart illustrates decision paths graphically (PIN valid? Balance sufficient?). Together they let engineers verify edge cases before coding in C.' }
        ],
        marks6Questions: []
      },
      mockExam: {
        title: 'Stage 1 Boss Challenge: The Problem Solver',
        totalMarks: 30,
        durationMinutes: 5,
        questions: [
          { id: 'b-t1s1-1', question: 'Program design involves creating a ______ before writing computer code.', options: ['plan or set of instructions', 'binary executable', 'hardware register', 'syntax error'], correctAnswer: 'plan or set of instructions', explanation: 'FCP Unit 1 defines program design as creating a plan or set of instructions to solve a problem.', conceptCategory: 'Program Design', marks: 10 },
          { id: 'b-t1s1-2', question: 'Why should logic be validated on paper before coding?', options: ['To detect and fix logic faults early using dry runs', 'Because C compilers require handwritten sheets', 'To eliminate main()', 'To avoid variables'], correctAnswer: 'To detect and fix logic faults early using dry runs', explanation: 'Paper-and-pencil validation catches logic bugs before syntax debugging.', conceptCategory: 'Planning', marks: 10 },
          { id: 'b-t1s1-3', question: 'Which pair represents the two program design tools in FCP Unit 1?', options: ['Algorithm and Flowchart', 'Assembler and Loader', 'printf and scanf', 'const and volatile'], correctAnswer: 'Algorithm and Flowchart', explanation: 'Algorithms and Flowcharts are the two foundational program design tools.', conceptCategory: 'Design Tools', marks: 10 }
        ]
      }
    },
    quiz: {
      question: 'Why do programmers create an algorithm or flowchart before writing C code?',
      options: ['To plan and verify problem-solving logic cleanly', 'Because C requires flowcharts to compile', 'To bypass stdio.h', 'To create infinite loops'],
      correctIndex: 0,
      explanation: 'Planning clarifies steps and catches logic flaws on paper prior to implementation.'
    }
  },

  // =========================================================================
  // TOPIC 1 • STAGE 2: Algorithm Academy
  // =========================================================================
  {
    id: 'c-u1-t1-s2',
    topicId: 'c-u1-t1',
    unitId: 'c-unit-1',
    courseId: 'c',
    stageNumber: 2,
    title: 'Algorithm Academy',
    subtitle: 'Formal Definition & 5 Core Characteristics of Algorithms',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'The Endless Recipe Disaster',
        scenario:
          'Imagine reading a recipe that says: "Add some spice, cook until done, repeat stirring forever." It never tells you how much spice or when to stop! Computers fail in the exact same way when given vague or endless instructions.',
        hookQuestion: 'What 5 strict qualities turn casual English instructions into a valid computer Algorithm?',
        missionGoal: 'Master the textbook definition of an algorithm and all 5 characteristics: Finiteness, Definiteness, Effectiveness, Generality, and Input/Output.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-1 • Section 1.1.1 (Pages 1–2)',
        definition:
          'An algorithm is a precise, step-by-step set of ordered instructions written in simple English language for solving a computational problem.',
        keyPoints: [
          'i) Finiteness: An algorithm should terminate in a finite number of steps.',
          'ii) Definiteness: Each step of the algorithm must be precisely and unambiguously stated.',
          'iii) Effectiveness: Each step must be easily convertible into a program statement and executable in finite time.',
          'iv) Generality: The algorithm must be complete in itself to solve all problems of a given type for any valid input data.',
          'v) Input/Output: Must take zero, one, or more inputs and yield one or more output values.'
        ]
      },
      learningObjectives: [
        'Write the formal exam definition of an Algorithm.',
        'Explain all 5 characteristics (Finiteness, Definiteness, Effectiveness, Generality, Input/Output).',
        'Spot violations of algorithm rules (infinite steps, vague commands).',
        'Sequence algorithm steps logically from Start to Stop.'
      ],
      comparisonTables: [
        {
          title: 'Five Characteristics of an Algorithm (Exam Table)',
          headers: ['Characteristic', 'Meaning in Simple Words', 'Violation Example'],
          rows: [
            ['Finiteness', 'Must stop after limited steps', '"Keep printing numbers forever"'],
            ['Definiteness', 'Unambiguous exact step', '"Multiply x by a nice number"'],
            ['Effectiveness', 'Basic & convertible to code in finite time', '"Guess the lottery winner magically"'],
            ['Generality', 'Works for ANY valid input of that problem', 'Only works when x = 5'],
            ['Input / Output', '0+ inputs, >= 1 produced output', 'Produces zero result or confirmation']
          ]
        }
      ],
      explanation: `Every valid computer algorithm obeys **five golden rules** from the FCP Unit 1 syllabus:

1. **Finiteness**: Must always end after finite steps — never an infinite loop.
2. **Definiteness**: Every step has exactly one clear meaning (no guesswork).
3. **Effectiveness**: Every step must be basic enough to do with pencil & paper (and convert to C code) in finite time.
4. **Generality**: Works for all valid inputs (e.g., adding *any* \`num1, num2\`, not just \`5 + 3\`).
5. **Input / Output**: Accepts zero or more inputs and guarantees at least one meaningful output.`,
      realLifeExample: 'A vending machine algorithm takes Input (coin + item code), checks exact Price (Definiteness), finishes in seconds (Finiteness), handles any drink code (Generality), and yields Output (bottle + change).',
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'Inspecting the 5 Characteristics Live',
        caption: 'See how each step of a valid "Find Average of 2 Marks" algorithm satisfies the 5 rules.',
        steps: [
          { label: 'Input/Output', detail: 'Accept 2 valid marks: m1, m2 (Inputs >= 0) -> will output avg.' },
          { label: 'Definiteness', detail: 'Exact formula stated: sum = m1 + m2; avg = sum / 2.0 (unambiguous).' },
          { label: 'Effectiveness', detail: 'Addition & division translate directly into single C statements.' },
          { label: 'Generality', detail: 'Works whether student enters (80, 90) or (45, 72) — any valid input.' },
          { label: 'Finiteness', detail: 'Reaches Display avg and Stop in 6 finite steps!' }
        ]
      },
      gameConfig: {
        mode: 'matching',
        title: 'Algorithm Academy: Characteristic Matcher',
        instructions: 'Match each of the 5 textbook characteristics with its exact technical meaning.',
        pairs: [
          { id: 'c1', left: 'Finiteness', right: 'Terminates after a finite number of steps', explanation: 'Finiteness guarantees an algorithm never runs infinitely.' },
          { id: 'c2', left: 'Definiteness', right: 'Every step is clear and unambiguously stated', explanation: 'No vague words; each step means only one exact operation.' },
          { id: 'c3', left: 'Effectiveness', right: 'Convertible to code and doable in finite time', explanation: 'Steps must be basic enough to translate directly into C statements.' },
          { id: 'c4', left: 'Generality', right: 'Solves all instances for any valid input', explanation: 'General logic handles any valid test case, not hardcoded numbers.' },
          { id: 'c5', left: 'Input / Output', right: 'Takes 0+ inputs and yields 1+ outputs', explanation: 'Every algorithm produces at least one verifiable output.' }
        ]
      },
      practiceQuestions: [
        {
          id: 't1-s2-q1',
          difficulty: 'Easy',
          question: 'Which characteristic ensures an algorithm stops after a limited number of steps?',
          options: ['Generality', 'Finiteness', 'Portability', 'Ambiguity'],
          correctIndex: 1,
          hint: 'Finite means having an end.',
          explanation: 'Finiteness requires termination after a finite number of steps.'
        },
        {
          id: 't1-s2-q2',
          difficulty: 'Medium',
          question: 'Why is the instruction "Divide total by some positive integer" invalid in an algorithm?',
          options: ['Violates Input/Output', 'Violates Definiteness', 'Violates Finiteness', 'Too much output'],
          correctIndex: 1,
          hint: '"Some positive integer" is vague.',
          explanation: 'Definiteness demands every step be stated precisely without ambiguity.'
        },
        {
          id: 't1-s2-q3',
          difficulty: 'Difficult',
          question: 'An algorithm must have at least ____ output(s) and can take ____ input(s).',
          options: ['0, 1', '1, 0 or more', '2, 2', '1, 1 only'],
          correctIndex: 1,
          hint: 'Read FCP Unit 1 p.2 item (v) carefully!',
          explanation: 'Each algorithm takes zero, one, or more inputs and yields one or more output values.'
        }
      ],
      pointsToRemember: [
        'Memorize the 5 characteristics: Finiteness, Definiteness, Effectiveness, Generality, Input/Output.',
        'Inputs can be zero or more; Outputs must be ONE or more.',
        'Written in simple English language, independent of C/C++/Java syntax.'
      ],
      revisionNotes: [
        'Algorithm = ordered English steps on paper.',
        'FDG-EI: Finiteness, Definiteness, Generality, Effectiveness, Input/Output.'
      ],
      examNotes: {
        marks1Questions: [
          { q: 'Define Algorithm.', a: 'An algorithm is a precise, step-by-step set of ordered instructions written in simple English language for solving a computational problem.', type: 'definition' },
          { q: 'What does Definiteness mean in an algorithm?', a: 'Each step of the algorithm must be clear, precise, and unambiguous.', type: 'definition' }
        ],
        marks2Questions: [
          { q: 'Distinguish between Input and Output requirements of an algorithm.', a: 'An algorithm accepts zero, one, or more input values, and must always produce one or more output values.' }
        ],
        marks4Questions: [
          { q: 'Enlist and explain any four characteristics of an algorithm.', a: '1. Finiteness: Terminates in finite steps.\n2. Definiteness: Every step is precisely stated.\n3. Effectiveness: Easily convertible into program statements in finite time.\n4. Generality: Works for any valid input data of the given problem type.' }
        ],
        marks6Questions: []
      },
      mockExam: {
        title: 'Stage 2 Boss Challenge: Algorithm Academy',
        totalMarks: 40,
        durationMinutes: 5,
        questions: [
          { id: 'b-t1s2-1', question: 'Which characteristic means "easily convertible into program statements and doable in finite time"?', options: ['Effectiveness', 'Generality', 'Recursion', 'Visibility'], correctAnswer: 'Effectiveness', explanation: 'Effectiveness ensures steps translate into executable program statements in finite time.', conceptCategory: 'Characteristics', marks: 10 },
          { id: 'b-t1s2-2', question: 'A formula that works only when radius = 5 fails which characteristic?', options: ['Generality', 'Definiteness', 'Output', 'Syntax'], correctAnswer: 'Generality', explanation: 'Generality requires solving the problem for ANY valid input.', conceptCategory: 'Characteristics', marks: 10 },
          { id: 'b-t1s2-3', question: 'True or False: An algorithm can take ZERO external inputs.', options: ['True', 'False'], correctAnswer: 'True', explanation: 'Zero, one, or more inputs are allowed (e.g., printing first 10 numbers), though at least one output is required.', conceptCategory: 'Input/Output', marks: 10 },
          { id: 'b-t1s2-4', question: 'What language are traditional algorithms written in?', options: ['Simple English', 'Machine binary', 'Assembly only', 'Hexadecimal'], correctAnswer: 'Simple English', explanation: 'FCP Unit 1 states algorithms are ordered instructions written in simple English.', conceptCategory: 'Definition', marks: 10 }
        ]
      }
    }
  },

  // =========================================================================
  // TOPIC 1 • STAGE 3: Algorithm Builder
  // =========================================================================
  {
    id: 'c-u1-t1-s3',
    topicId: 'c-u1-t1',
    unitId: 'c-unit-1',
    courseId: 'c',
    stageNumber: 3,
    title: 'Algorithm Builder',
    subtitle: 'Addition, Area of Circle, Swapping & Largest of 3 Numbers',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'The Spilled Coffee Swap Puzzle',
        scenario:
          'You hold a cup of Coffee in your left hand (num1) and Tea in your right hand (num2). If you pour Coffee straight into the Tea cup, they mix and get ruined! How do you swap them cleanly?',
        hookQuestion: 'Why does swapping two computer variables require a 3rd temporary container (temp), and how do you write classic algorithms step-by-step?',
        missionGoal: 'Build the 4 classic FCP Unit 1 algorithms: Addition of 2 Numbers, Area of Circle, Swap 2 Numbers, and Largest of 3 Numbers — and compile them in C.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-1 • Algorithms 1–4 (Pages 2–3)',
        definition:
          'Algorithm writing expresses input acquisition, computation/comparison, and output display in numbered Start/Begin to Stop/End steps.',
        keyPoints: [
          'Algorithm 1 (Addition): Start -> Declare num1, num2, sum -> Read num1, num2 -> sum = num1 + num2 -> Display sum -> Stop.',
          'Algorithm 2 (Area of Circle): Accept R -> Compute A = 3.14 * R * R -> Display A.',
          'Algorithm 3 (Swap Two Numbers): Read num1, num2 -> temp = num1 -> num1 = num2 -> num2 = temp -> Print num1, num2.',
          'Algorithm 4 (Largest of 3): Compare NUM1, NUM2, NUM3 using nested checks to display largest.'
        ],
        accuracyNote:
          'Textbook Accuracy Note (FCP Unit 1 p.2): Algorithm 2 prints "Multiply R with 3.14 and store result in A" after A = R*R — that is a printing typo in the notes; it must multiply A (= R*R) by 3.14, i.e., Area = 3.14 * R * R (as shown correctly in Flowchart 1 on p.5!). Also in Algorithm 4 (p.3), using >= prevents skipping equal numbers like (10, 10, 5).'
      },
      explanation: `Here are the **4 Core University Algorithms** from Pages 2–3 of your study notes:

### 1. Add Two Numbers
\`Start -> Declare num1, num2, sum -> Read num1, num2 -> sum = num1 + num2 -> Display sum -> Stop\`

### 2. Area of a Circle
\`BEGIN -> Accept R -> A = 3.14 * R * R -> Display A -> END\`

### 3. Swap Two Numbers (3-Step Handshake)
If \`num1 = 10\` and \`num2 = 20\`:
- \`temp = num1\` (\`temp\` becomes \`10\`)
- \`num1 = num2\` (\`num1\` becomes \`20\`)
- \`num2 = temp\` (\`num2\` becomes \`10\`)

### 4. Largest of Three Numbers
Compare \`NUM1 > NUM2\`: if true, check \`NUM1 > NUM3\`; otherwise compare \`NUM2\` and \`NUM3\`. (Using \`>=\` handles ties safely!)`,
      syntax: `Algorithm Format:
Step 1: Start / BEGIN
Step 2: Read inputs
Step 3: Perform computation / decision
Step 4: Display output
Step 5: Stop / END`,
      codeSnippet: `#include <stdio.h>

int main() {
    int num1 = 10, num2 = 20, temp;
    printf("Before Swap: num1=%d, num2=%d\\n", num1, num2);
    temp = num1;
    num1 = num2;
    num2 = temp;
    printf("After Swap:  num1=%d, num2=%d\\n", num1, num2);
    return 0;
}`,
      expectedOutput: 'Before Swap: num1=10, num2=20\nAfter Swap:  num1=20, num2=10',
      visualDemo: {
        visualType: 'memory-boxes',
        title: 'Tracing the Swap Algorithm in Memory',
        caption: 'Watch why overwriting num1 before saving it in temp would lose data.',
        steps: [
          { label: 'Initial State', detail: 'num1 = 10, num2 = 20, temp = ?', memoryState: { num1: '10', num2: '20', temp: '?' } },
          { label: 'Step 3: temp = num1', detail: 'Back up num1 (10) safely into temp.', memoryState: { num1: '10', num2: '20', temp: '10' } },
          { label: 'Step 4: num1 = num2', detail: 'Overwrite num1 with num2 (20).', memoryState: { num1: '20', num2: '20', temp: '10' } },
          { label: 'Step 5: num2 = temp', detail: 'Copy saved 10 from temp into num2. Swapped!', memoryState: { num1: '20', num2: '10', temp: '10' } }
        ]
      },
      gameConfig: {
        mode: 'sequence',
        title: 'Algorithm Builder: Swap Two Numbers Challenge',
        instructions: 'Order the 6 steps to swap num1 and num2 without losing either value!',
        sequenceItems: [
          { id: 'sw1', label: 'Step 1: Start', detail: 'Begin execution' },
          { id: 'sw2', label: 'Step 2: READ num1, num2', detail: 'Get the two input values' },
          { id: 'sw3', label: 'Step 3: temp = num1', detail: 'Save num1 in temporary variable' },
          { id: 'sw4', label: 'Step 4: num1 = num2', detail: 'Assign num2 into num1' },
          { id: 'sw5', label: 'Step 5: num2 = temp', detail: 'Restore original num1 into num2' },
          { id: 'sw6', label: 'Step 6: PRINT num1, num2 & Stop', detail: 'Output swapped numbers and terminate' }
        ]
      },
      codingLab: {
        title: 'Build & Run: Area of a Circle in C',
        challenge: 'Write and run a C program to compute the Area of a Circle for radius r = 7 (using PI = 3.14) and print the Area.',
        starterCode: `#include <stdio.h>

int main() {
    float r = 7.0;
    float area;
    /* Formula: area = 3.14 * r * r */
    area = 3.14 * r * r;
    printf("Radius: %.1f\\n", r);
    printf("Area of Circle = %.2f\\n", area);
    return 0;
}`,
        expectedOutput: 'Radius: 7.0\nArea of Circle = 153.86',
        validationKeywords: ['153.86'],
        hints: ['Remember Algorithm 2 calculates 3.14 * R * R (not 3.14 * R).']
      },
      practiceQuestions: [
        {
          id: 't1-s3-q1',
          difficulty: 'Easy',
          question: 'Which mathematical formula correctly computes the Area of a Circle of radius R?',
          options: ['3.14 + R', '2 * 3.14 * R', '3.14 * R * R', 'R * R / 3.14'],
          correctIndex: 2,
          hint: 'Area is pi * r^2 (2 * pi * r is circumference).',
          explanation: 'Area of circle = pi * r^2 = 3.14 * R * R.'
        },
        {
          id: 't1-s3-q2',
          difficulty: 'Medium',
          question: 'If num1 = 5 and num2 = 9, what happens if you execute `num1 = num2; num2 = num1;` WITHOUT temp?',
          options: ['num1=9, num2=5', 'Both become 9', 'Both become 5', 'Compiler error'],
          correctIndex: 1,
          hint: 'num1 gets overwritten before being saved.',
          explanation: 'num1 becomes 9 (losing 5 forever), then num2 = num1 sets num2 to 9 as well.'
        },
        {
          id: 't1-s3-q3',
          difficulty: 'Difficult',
          question: 'When finding the largest among three numbers (10, 10, 4), why is >= safer than strictly > in textbook comparisons?',
          options: [
            'Because > is invalid in C',
            'Strict > ignores ties when two values are equal',
            'Because >= multiplies numbers',
            'Because integers cannot use >'
          ],
          correctIndex: 1,
          hint: 'Check what happens in Algorithm 4 when NUM1 == NUM2.',
          explanation: 'With strict >, 10 > 10 is false in both branches! Using >= handles equal numbers accurately.'
        }
      ],
      pointsToRemember: [
        'Swapping with a third variable follows the cycle: temp = a; a = b; b = temp;',
        'Area of circle = 3.14 * R * R (note FCP p.2 step 4 typo says R instead of A).',
        'Every algorithm clearly specifies Start, Input, Processing, Output, and Stop.'
      ],
      examNotes: {
        marks1Questions: [
          { q: 'Why do we use a temp variable in standard swap algorithm?', a: 'To preserve the original value of the first variable before overwriting it.', type: 'definition' }
        ],
        marks2Questions: [
          { q: 'Write an algorithm to add two numbers entered by the user.', a: 'Step 1: Start\nStep 2: Declare num1, num2, sum\nStep 3: Read num1, num2\nStep 4: sum = num1 + num2\nStep 5: Display sum\nStep 6: Stop' }
        ],
        marks4Questions: [
          { q: 'Write an algorithm to find the largest among three numbers.', a: 'Step 1: BEGIN\nStep 2: Read NUM1, NUM2, NUM3\nStep 3: If NUM1 >= NUM2 and NUM1 >= NUM3, Display NUM1 is largest; Else if NUM2 >= NUM1 and NUM2 >= NUM3, Display NUM2 is largest; Else Display NUM3 is largest.\nStep 4: END' }
        ],
        marks6Questions: [
          {
            q: 'Write an algorithm and C program to swap two numbers using a temporary variable.',
            theory: 'Swapping exchanges the contents of two memory locations safely using a temporary storage variable.',
            algorithm: ['Start', 'Read num1, num2', 'temp = num1', 'num1 = num2', 'num2 = temp', 'Print num1, num2', 'Stop'],
            sourceCode: '#include <stdio.h>\nint main() {\n    int a = 12, b = 34, temp;\n    temp = a; a = b; b = temp;\n    printf("a=%d b=%d\\n", a, b);\n    return 0;\n}',
            sampleInput: '12 34',
            expectedOutput: 'a=34 b=12',
            explanation: 'temp holds 12 while a receives 34, then b receives temp (12).'
          }
        ]
      },
      mockExam: {
        title: 'Stage 3 Boss Challenge: Algorithm Builder',
        totalMarks: 30,
        durationMinutes: 6,
        questions: [
          { id: 'b-t1s3-1', question: 'What is the output after: int a=4, b=9, t; t=a; a=b; b=t; printf("%d %d", a, b);', options: ['9 4', '4 9', '9 9', '4 4'], correctAnswer: '9 4', explanation: 'Standard 3-step swap exchanges a and b cleanly.', conceptCategory: 'Swap', marks: 10 },
          { id: 'b-t1s3-2', question: 'Correct formula for Area of Circle with radius R:', options: ['3.14 * R * R', '3.14 * R', '2 * 3.14 * R', '3.14 + R * R'], correctAnswer: '3.14 * R * R', explanation: 'Area is pi * R^2.', conceptCategory: 'Algorithms', marks: 10 },
          { id: 'b-t1s3-3', question: 'To find the largest of 3 distinct numbers using pairwise checks, at least how many comparisons are needed?', options: ['2', '1', '5', '6'], correctAnswer: '2', explanation: 'Compare first two to get candidate winner, then compare candidate winner with the 3rd.', conceptCategory: 'Logic', marks: 10 }
        ]
      }
    }
  },

  // =========================================================================
  // TOPIC 1 • STAGE 4: Flowchart Detective
  // =========================================================================
  {
    id: 'c-u1-t1-s4',
    topicId: 'c-u1-t1',
    unitId: 'c-unit-1',
    courseId: 'c',
    stageNumber: 4,
    title: 'Flowchart Detective',
    subtitle: 'Flowchart Symbols: Oval, Parallelogram, Rectangle, Diamond, Circle & Arrow',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Lost in a Diagram Maze',
        scenario:
          'When visiting an airport, universal icons (plane takeoff, baggage claim, arrow signs) guide travelers in every language. Flowcharts do the exact same thing for programmers using 6 standardized geometric shapes!',
        hookQuestion: 'Which shape tests a YES/NO question, and which shape reads keyboard input?',
        missionGoal: 'Identify all 6 standard flowchart symbols from FCP Unit 1 Table (p.4) and their exact roles.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-1 • Section 1.1.2 (Pages 3–4)',
        definition:
          'A Flowchart is a graphical/pictorial representation of an algorithm in which sequence and decisions are maintained using standard symbols and directed flow lines.',
        keyPoints: [
          'Oval (Terminal): Start / Stop / Begin / End symbol.',
          'Parallelogram (Input/Output): Making data available for processing (input) or displaying processed output.',
          'Rectangle (Process): Any computation, arithmetic, or assignment operation.',
          'Diamond (Decision): Decision or switching operation determining which alternative path (Yes/No) to follow.',
          'Circle (Connector): Connects different parts of a flowchart (useful across page breaks).',
          'Arrow (Flow): Joins two symbols and indicates direction of execution flow.'
        ]
      },
      comparisonTables: [
        {
          title: 'Standard Flowchart Symbols (FCP Unit 1 Page 4)',
          headers: ['Symbol Shape', 'Name', 'Purpose / Usage'],
          rows: [
            ['Oval', 'Terminal', 'Marks Start / Stop / Begin / End of flowchart'],
            ['Parallelogram', 'Input / Output', 'Reads input data or displays/prints output'],
            ['Rectangle', 'Process', 'Calculations, assignments, data manipulation (e.g., sum = a + b)'],
            ['Diamond', 'Decision', 'Branches flow based on condition (Yes/True or No/False)'],
            ['Circle', 'Connector', 'Links distant sections of a large flowchart cleanly'],
            ['Arrow', 'Flow Line', 'Connects boxes and dictates execution direction']
          ]
        }
      ],
      explanation: `Every programmer instantly understands a flowchart because each geometric shape carries **one specific job**:
- Never put an \`if (x > 10)\` check inside a Rectangle — Decisions ALWAYS belong inside a **Diamond**!
- Never put \`Input Radius\` inside a Rectangle — Inputs and Prints ALWAYS belong inside a **Parallelogram**!`,
      realLifeExample: 'Traffic signs use Octagon for STOP, Diamond for WARNING, and Arrows for direction. Flowchart shapes give code readers the same instant visual clarity.',
      visualDemo: {
        visualType: 'flowchart-svg',
        title: '6 Official Flowchart Shapes Gallery',
        caption: 'Click through each symbol to inspect its exact shape and engineering function.',
        steps: [
          { label: 'Oval (Terminal)', detail: 'Used exclusively for Start and End/Stop points.', symbolShape: 'oval' },
          { label: 'Parallelogram (Input/Output)', detail: 'Reads user input (e.g., Input N) or displays output (Print Sum).', symbolShape: 'parallelogram' },
          { label: 'Rectangle (Process)', detail: 'Performs arithmetic or assignment: Area = 3.14 * r * r.', symbolShape: 'rectangle' },
          { label: 'Diamond (Decision)', detail: 'Evaluates Yes/No condition such as N % 2 == 0.', symbolShape: 'diamond' },
          { label: 'Circle (Connector)', detail: 'Bridges split flowchart segments cleanly on paper.', symbolShape: 'circle' },
          { label: 'Arrow (Flow)', detail: 'Shows exact top-to-bottom or branch direction of control.', symbolShape: 'arrow' }
        ]
      },
      gameConfig: {
        mode: 'matching',
        title: 'Flowchart Detective: Symbol Identity Match',
        instructions: 'Pair all 6 flowchart shapes with their exact textbook purpose!',
        pairs: [
          { id: 'f1', left: 'Oval', right: 'Terminal (Start / Stop)', explanation: 'Oval marks entry and exit points.' },
          { id: 'f2', left: 'Parallelogram', right: 'Input / Output operations', explanation: 'Slanted Parallelogram represents READ/INPUT and DISPLAY/PRINT.' },
          { id: 'f3', left: 'Rectangle', right: 'Processing & Assignment', explanation: 'Rectangle executes math/assignments like sum = a + b.' },
          { id: 'f4', left: 'Diamond', right: 'Decision / Condition (Yes/No)', explanation: 'Diamond branches control based on a boolean check.' },
          { id: 'f5', left: 'Circle', right: 'Connector between chart parts', explanation: 'Small circle joins separate sections without crossing lines.' },
          { id: 'f6', left: 'Arrow', right: 'Directed Flow Line', explanation: 'Arrows show exact order of execution.' }
        ]
      },
      practiceQuestions: [
        {
          id: 't1-s4-q1',
          difficulty: 'Easy',
          question: 'Which symbol is ALWAYS used for Start and End in a flowchart?',
          options: ['Rectangle', 'Oval', 'Diamond', 'Circle'],
          correctIndex: 1,
          hint: 'Terminal symbol.',
          explanation: 'The Oval (Terminal) starts and terminates every flowchart.'
        },
        {
          id: 't1-s4-q2',
          difficulty: 'Medium',
          question: 'In a flowchart step "Compute Total = Price * Qty", which symbol must be drawn?',
          options: ['Parallelogram', 'Diamond', 'Rectangle', 'Circle'],
          correctIndex: 2,
          hint: 'Computation/assignment is a Process.',
          explanation: 'Assignment and calculation steps use a Rectangle (Process box).'
        },
        {
          id: 't1-s4-q3',
          difficulty: 'Difficult',
          question: 'Which symbol connects separate sections across multi-page flowcharts without messy crossing wires?',
          options: ['Oval', 'Connector (Circle)', 'Diamond', 'Parallelogram'],
          correctIndex: 1,
          hint: 'Listed as row 5 in FCP Unit 1 Table.',
          explanation: 'A small Circle acts as a Connector linking different parts of a flowchart.'
        }
      ],
      pointsToRemember: [
        'Flowchart = graphical representation of an algorithm.',
        'Oval = Start/End, Parallelogram = I/O, Rectangle = Process, Diamond = Decision.',
        'Connector (Circle) joins separated parts; Arrows enforce flow direction.'
      ],
      examNotes: {
        marks1Questions: [
          { q: 'Define Flowchart.', a: 'A flowchart is a graphical (pictorial) representation of an algorithm using standard geometric symbols and directed lines.', type: 'definition' },
          { q: 'Which symbol is used for Decision making?', a: 'Diamond symbol.', type: 'definition' }
        ],
        marks2Questions: [
          { q: 'Differentiate between Rectangle and Parallelogram in a flowchart.', a: 'Rectangle represents internal processing/calculations (e.g., x = a + b), whereas Parallelogram represents Input or Output operations (Read/Print).' }
        ],
        marks4Questions: [
          { q: 'Draw/List all six standard flowchart symbols with their names and uses.', a: '1. Oval (Terminal: Start/Stop)\n2. Parallelogram (Input/Output)\n3. Rectangle (Process/Assignment)\n4. Diamond (Decision: Yes/No branch)\n5. Circle (Connector)\n6. Arrow (Flow Direction).' }
        ],
        marks6Questions: []
      },
      mockExam: {
        title: 'Stage 4 Boss Challenge: Flowchart Detective',
        totalMarks: 30,
        durationMinutes: 5,
        questions: [
          { id: 'b-t1s4-1', question: 'To display "Even Number" on screen, which flowchart box should wrap it?', options: ['Parallelogram', 'Rectangle', 'Diamond', 'Circle'], correctAnswer: 'Parallelogram', explanation: 'Display/Print is Output -> Parallelogram.', conceptCategory: 'Symbols', marks: 10 },
          { id: 'b-t1s4-2', question: 'A condition like "Is Number % 2 == 0?" belongs inside which shape?', options: ['Diamond', 'Oval', 'Parallelogram', 'Rectangle'], correctAnswer: 'Diamond', explanation: 'Conditions with Yes/No branches always use a Diamond.', conceptCategory: 'Symbols', marks: 10 },
          { id: 'b-t1s4-3', question: 'Directed lines joining two symbols are called:', options: ['Arrows (Flow lines)', 'Connectors', 'Terminals', 'Tokens'], correctAnswer: 'Arrows (Flow lines)', explanation: 'Arrows join symbols and denote execution direction.', conceptCategory: 'Flow', marks: 10 }
        ]
      }
    }
  },

  // =========================================================================
  // TOPIC 1 • STAGE 5: Flowchart Architect
  // =========================================================================
  {
    id: 'c-u1-t1-s5',
    topicId: 'c-u1-t1',
    unitId: 'c-unit-1',
    courseId: 'c',
    stageNumber: 5,
    title: 'Flowchart Architect',
    subtitle: 'Construct Area of Circle & Even/Odd Flowcharts Interactively',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Wire Up the Logic Blueprint',
        scenario:
          'Exam papers love asking students to draw two classic flowcharts from scratch: Area of a Circle and Even/Odd Check. Mixing up shapes or leaving dangling branches costs full marks!',
        hookQuestion: 'In an Even/Odd flowchart, how do two branches converge cleanly back to a single End Oval?',
        missionGoal: 'Construct Flowchart 1 (Area of Circle) and Flowchart 2 (Even or Odd) from FCP Unit 1 Page 5 cleanly.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-1 • Flowcharts 1 & 2 (Page 5)',
        definition:
          'Flowchart construction arranges Terminal, Input/Output, Process, and Decision blocks connected by directional arrows so every execution path ends cleanly at Stop/End.',
        keyPoints: [
          'Flowchart 1 (Area of Circle): Start [Oval] -> Input: Radius [Parallelogram] -> Calculate Area = 3.14 * Radius * Radius [Rectangle] -> Display Area [Parallelogram] -> End [Oval].',
          'Flowchart 2 (Even/Odd): Start [Oval] -> Input Number [Parallelogram] -> If Number % 2 == 0 [Diamond] -> YES branch: Display "Even Number" [Parallelogram] | NO branch: Display "Odd Number" [Parallelogram] -> Both arrows merge into End [Oval].'
        ]
      },
      explanation: `Look at how shapes chain together in the two classic Page 5 Flowcharts:

### Flowchart 1: Area of a Circle (Sequential Flow)
1. **Oval**: \`Start\`
2. **Parallelogram**: \`Input: Radius\`
3. **Rectangle**: \`Calculate Area = 3.14 * Radius * Radius\`
4. **Parallelogram**: \`Display Area\`
5. **Oval**: \`End\`

### Flowchart 2: Even or Odd Check (Branching Flow)
1. **Oval**: \`Start\`
2. **Parallelogram**: \`Input Number\`
3. **Diamond**: \`If Number % 2 == 0\`
   - **Yes** -> **Parallelogram**: \`Display "Even Number"\`
   - **No** -> **Parallelogram**: \`Display "Odd Number"\`
4. Both branches flow into **Oval**: \`End\`.`,
      codeSnippet: `#include <stdio.h>

int main() {
    int number = 42;
    if (number % 2 == 0) {
        printf("%d -> Even Number\\n", number);
    } else {
        printf("%d -> Odd Number\\n", number);
    }
    return 0;
}`,
      expectedOutput: '42 -> Even Number',
      visualDemo: {
        visualType: 'flowchart-svg',
        title: 'Live Execution Trace: Even/Odd Flowchart',
        caption: 'Trace an execution path through the Oval -> Parallelogram -> Diamond -> Branch -> End.',
        steps: [
          { label: 'Start', detail: 'Execution enters Terminal Oval.', symbolShape: 'oval' },
          { label: 'Input Number (e.g. 42)', detail: 'Parallelogram reads 42 into variable number.', symbolShape: 'parallelogram' },
          { label: 'If Number % 2 == 0', detail: '42 % 2 equals 0 -> Condition is YES (True)!', symbolShape: 'diamond' },
          { label: 'Display "Even Number"', detail: 'Parallelogram prints output to console.', symbolShape: 'parallelogram' },
          { label: 'End', detail: 'Both Yes/No branches converge into End Oval.', symbolShape: 'oval' }
        ]
      },
      gameConfig: {
        mode: 'flowchart-builder',
        title: 'Flowchart Architect: Build the Area of Circle & Even/Odd Pipeline',
        instructions: 'Construct the exact sequence of Flowchart shapes for Even/Odd check from Start to End!',
        sequenceItems: [
          { id: 'fc1', label: 'Start', shape: 'oval', detail: 'Entry Terminal' },
          { id: 'fc2', label: 'Input Number', shape: 'parallelogram', detail: 'Read integer from user' },
          { id: 'fc3', label: 'Is Number % 2 == 0 ?', shape: 'diamond', detail: 'Decision node (Yes / No)' },
          { id: 'fc4', label: 'Yes: Display "Even" | No: Display "Odd"', shape: 'parallelogram', detail: 'Output matching branch' },
          { id: 'fc5', label: 'End', shape: 'oval', detail: 'Exit Terminal' }
        ]
      },
      practiceQuestions: [
        {
          id: 't1-s5-q1',
          difficulty: 'Easy',
          question: 'Which symbol immediately follows "Start" in Flowchart 1 (Area of Circle)?',
          options: ['Diamond checking R > 0', 'Parallelogram for Input: Radius', 'Rectangle for Area = 3.14 * R * R', 'Circle connector'],
          correctIndex: 1,
          hint: 'You must obtain Radius before calculating Area.',
          explanation: 'Start (Oval) -> Input: Radius (Parallelogram) -> Process Area (Rectangle) -> Display Area (Parallelogram) -> End.'
        },
        {
          id: 't1-s5-q2',
          difficulty: 'Medium',
          question: 'What condition inside the Diamond splits a number into Even vs Odd?',
          options: ['Number / 2 == 0', 'Number % 2 == 0', 'Number * 2 == 0', 'Number + 2 == 0'],
          correctIndex: 1,
          hint: 'Modulus (%) checks remainder after dividing by 2.',
          explanation: 'Even integers leave remainder 0 when divided by 2: Number % 2 == 0.'
        },
        {
          id: 't1-s5-q3',
          difficulty: 'Difficult',
          question: 'In a flowchart, how many arrows normally exit a Decision (Diamond) for binary Yes/No checks?',
          options: ['1 outgoing arrow', '2 outgoing arrows (Yes/True and No/False)', '0 outgoing arrows', '4 incoming arrows'],
          correctIndex: 1,
          hint: 'Decisions evaluate True or False paths.',
          explanation: 'One incoming arrow enters a Diamond, and two labeled branches (Yes and No) exit.'
        }
      ],
      pointsToRemember: [
        'Every flowchart begins with Start (Oval) and ends with End/Stop (Oval).',
        'Calculate steps go in Rectangle; Read/Display go in Parallelogram.',
        'Condition steps go in Diamond with labeled Yes/No arrows.'
      ],
      examNotes: {
        marks1Questions: [
          { q: 'Write the condition checked in Even/Odd flowchart.', a: 'Number % 2 == 0', type: 'syntax' }
        ],
        marks2Questions: [
          { q: 'List the 5 flowchart boxes used in Area of Circle.', a: '1. Start (Oval) -> 2. Input Radius (Parallelogram) -> 3. Area = 3.14 * R * R (Rectangle) -> 4. Display Area (Parallelogram) -> 5. End (Oval).' }
        ],
        marks4Questions: [
          { q: 'Explain the Even/Odd flowchart steps clearly.', a: 'Start (Oval) -> Input Number (Parallelogram) -> Decision (Diamond): Is Number % 2 == 0? -> If Yes: Display "Even Number" (Parallelogram) -> If No: Display "Odd Number" (Parallelogram) -> Both join End (Oval).' }
        ],
        marks6Questions: []
      },
      mockExam: {
        title: 'Stage 5 Boss Challenge: Flowchart Architect',
        totalMarks: 30,
        durationMinutes: 5,
        questions: [
          { id: 'b-t1s5-1', question: 'In Flowchart 1 (Area of Circle), which box holds "Area = 3.14 * Radius * Radius"?', options: ['Rectangle (Process)', 'Parallelogram (I/O)', 'Diamond (Decision)', 'Oval (Terminal)'], correctAnswer: 'Rectangle (Process)', explanation: 'Calculations belong inside a Rectangle.', conceptCategory: 'Flowchart', marks: 10 },
          { id: 'b-t1s5-2', question: 'What happens if Input Number is 17 in Flowchart 2?', options: ['17 % 2 != 0 -> No branch -> Odd Number', '17 % 2 == 0 -> Yes branch -> Even Number', 'Infinite loop', 'Division by zero'], correctAnswer: '17 % 2 != 0 -> No branch -> Odd Number', explanation: '17 % 2 is 1, so it takes the No branch.', conceptCategory: 'Dry Run', marks: 10 },
          { id: 'b-t1s5-3', question: 'Where do the Yes and No display boxes connect at the bottom of Flowchart 2?', options: ['End (Oval)', 'Start (Oval)', 'Another Input', 'Nowhere'], correctAnswer: 'End (Oval)', explanation: 'Every valid path must lead cleanly to End.', conceptCategory: 'Structure', marks: 10 }
        ]
      }
    }
  },

  // =========================================================================
  // TOPIC 1 • STAGE 6: Problem Solver Championship
  // =========================================================================
  {
    id: 'c-u1-t1-s6',
    topicId: 'c-u1-t1',
    unitId: 'c-unit-1',
    courseId: 'c',
    stageNumber: 6,
    title: 'Problem Solver Championship',
    subtitle: 'Topic 1 Capstone: Algorithm + Flowchart + Live C Coding Assessment',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Grand Design Challenge',
        scenario:
          'You have reached the final stage of Topic 1! To unlock Topic 2 (History & Structure of C), prove you can design an algorithm, verify its flowchart steps, spot design bugs, and execute working C code on a live compiler.',
        hookQuestion: 'Can you convert a paper algorithm directly into bug-free, running C code?',
        missionGoal: 'Complete the Topic 1 Capstone C Challenge, Quiz, and Boss Championship to earn the Topic 1 Master Badge (+50 Bonus XP) and unlock Topic 2!'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-1 • Section 1 Complete Review (Pages 1–5)',
        definition:
          'Combining Algorithms and Flowcharts yields verified, language-independent blueprints ready for C translation.',
        keyPoints: [
          'Always verify Finiteness, Definiteness, Effectiveness, Generality, and Input/Output.',
          'Use Oval -> Parallelogram -> Rectangle / Diamond -> Parallelogram -> Oval.',
          'Double-check math formulas (Area = 3.14 * r * r) and swap order (temp = a; a = b; b = temp) before coding.'
        ]
      },
      explanation: `Welcome to the **Topic 1 Championship**! Let's review every milestone you mastered across Stages 1–5:
- **Stage 1**: Program Design blueprint prevents logic failures.
- **Stage 2**: Algorithm definition & 5 rules (**F**initeness, **D**efiniteness, **E**ffectiveness, **G**enerality, **I/O**).
- **Stage 3**: Addition, Area of Circle, 3-step Swap, Largest of 3.
- **Stage 4**: 6 Flowchart symbols (Oval, Parallelogram, Rectangle, Diamond, Circle, Arrow).
- **Stage 5**: End-to-end Flowchart construction for Area & Even/Odd.

Now bring it all together in the **Stage 6 Game, C Coding Lab & Championship Assessment**!`,
      codeSnippet: `#include <stdio.h>

/* Topic 1 Capstone: Find Largest of Three Numbers & Even/Odd of Largest */
int main() {
    int a = 18, b = 45, c = 27, largest;

    if (a >= b && a >= c) {
        largest = a;
    } else if (b >= a && b >= c) {
        largest = b;
    } else {
        largest = c;
    }

    printf("Largest = %d\\n", largest);
    if (largest % 2 == 0)
        printf("%d is Even\\n", largest);
    else
        printf("%d is Odd\\n", largest);

    return 0;
}`,
      expectedOutput: 'Largest = 45\n45 is Odd',
      visualDemo: {
        visualType: 'flowchart-svg',
        title: 'Capstone Plan: Largest of 3 -> Even/Odd Check',
        caption: 'Follow how the decision diamond chains cleanly into a second decision check.',
        steps: [
          { label: 'Start', detail: 'Begin Capstone execution.', symbolShape: 'oval' },
          { label: 'Input a, b, c', detail: 'Example values: 18, 45, 27', symbolShape: 'parallelogram' },
          { label: 'Find Largest', detail: 'Compare a, b, c -> largest = 45', symbolShape: 'diamond' },
          { label: 'Check largest % 2 == 0', detail: '45 % 2 = 1 -> Odd branch', symbolShape: 'diamond' },
          { label: 'Print Result & Stop', detail: 'Largest = 45 | 45 is Odd', symbolShape: 'oval' }
        ]
      },
      gameConfig: {
        mode: 'mistake-finder',
        title: 'Design Audit: Spot the Bug in Algorithm & Flowchart',
        instructions: 'Inspect each flawed blueprint and select the accurate fix!',
        challenges: [
          {
            id: 't1s6-m1',
            prompt: 'Audit this Circle Area Algorithm from paper notes:',
            code: 'Step 1: BEGIN\nStep 2: Accept R\nStep 3: A = R * R\nStep 4: Multiply R with 3.14 and store in A\nStep 5: Display A\nStep 6: END',
            options: [
              'Step 4 overwrites A with 3.14 * R instead of 3.14 * A (3.14 * R * R)',
              'Step 2 should be Oval',
              'Missing temp variable',
              'Step 5 must come before Step 3'
            ],
            correctIndex: 0,
            explanation: 'Step 4 in the FCP Unit 1 printed notes contains a famous typo ("Multiply R with 3.14"): it must multiply A by 3.14 so Area = 3.14 * R * R!'
          },
          {
            id: 't1s6-m2',
            prompt: 'Spot the broken Swap sequence:',
            code: 'READ x, y\nx = y\ntemp = x\ny = temp\nPRINT x, y',
            options: [
              'x = y erased original x before temp saved it!',
              'PRINT must happen before READ',
              'temp needs 3 copies',
              'Nothing is wrong'
            ],
            correctIndex: 0,
            explanation: 'You must save temp = x BEFORE doing x = y!'
          }
        ]
      },
      codingLab: {
        title: 'Topic 1 Practical Assessment: Largest of Three Numbers',
        challenge: 'Compile and run the Capstone C program finding the largest among (18, 45, 27) and whether it is Odd or Even.',
        starterCode: `#include <stdio.h>

int main() {
    int a = 18, b = 45, c = 27, largest;
    if (a >= b && a >= c) largest = a;
    else if (b >= a && b >= c) largest = b;
    else largest = c;

    printf("Largest = %d\\n", largest);
    if (largest % 2 == 0) printf("%d is Even\\n", largest);
    else printf("%d is Odd\\n", largest);
    return 0;
}`,
        expectedOutput: 'Largest = 45\n45 is Odd',
        validationKeywords: ['Largest = 45', '45 is Odd'],
        hints: ['Click Compile & Run to verify GCC execution output.']
      },
      practiceQuestions: [
        {
          id: 't1-s6-q1',
          difficulty: 'Easy',
          question: 'Which tool is purely graphical/pictorial: Algorithm or Flowchart?',
          options: ['Algorithm', 'Flowchart', 'Both are strictly textual', 'Compiler'],
          correctIndex: 1,
          hint: 'Uses ovals, diamonds, and arrows.',
          explanation: 'A Flowchart is a graphical representation of an algorithm.'
        },
        {
          id: 't1-s6-q2',
          difficulty: 'Medium',
          question: 'Given a = 7, b = 3, temp = a; a = b; b = temp; — what is printed by printf("%d-%d", a, b)?',
          options: ['7-3', '3-7', '3-3', '7-7'],
          correctIndex: 1,
          hint: 'Trace temp, then a, then b.',
          explanation: 'temp=7, a=3, b=7 -> prints 3-7.'
        },
        {
          id: 't1-s6-q3',
          difficulty: 'Difficult',
          question: 'Which combination correctly pairs symbol -> operation -> C statement for checking passing marks >= 40?',
          options: [
            'Rectangle -> Print Pass -> printf',
            'Diamond -> Is marks >= 40? -> if (marks >= 40)',
            'Oval -> Compute sum -> sum = a + b',
            'Circle -> Read input -> scanf'
          ],
          correctIndex: 1,
          hint: 'Conditions use Diamond and C if statements.',
          explanation: 'Conditional checks use Diamond in flowcharts and if (...) in C.'
        }
      ],
      pointsToRemember: [
        'Algorithms validate logic with simple English steps; Flowcharts visualize control paths.',
        'Passing Stage 6 unlocks Topic 2: History & Structure of C Program!'
      ],
      examNotes: {
        marks1Questions: [
          { q: 'State one difference between Algorithm and Flowchart.', a: 'An algorithm is a step-by-step textual description in English, whereas a flowchart is a pictorial diagram using standard symbols.', type: 'definition' }
        ],
        marks2Questions: [
          { q: 'Why are arrows essential in a flowchart?', a: 'Arrows connect flowchart symbols and specify the exact direction of execution flow.' }
        ],
        marks4Questions: [
          { q: 'Compare Algorithm vs Flowchart on 4 parameters.', a: '1. Form: Textual English steps vs Graphical symbols.\n2. Debugging: Easy to trace line-by-line vs Easy to visualize branches/loops.\n3. Complexity: Simple for large logic vs Cluttered for huge programs.\n4. Connectors: Uses step numbers vs Circle connectors & arrows.' }
        ],
        marks6Questions: []
      },
      mockExam: {
        title: 'Topic 1 Championship Boss Assessment',
        totalMarks: 50,
        durationMinutes: 8,
        questions: [
          { id: 'b-t1s6-1', question: 'An algorithm must terminate in a finite number of steps. This property is called:', options: ['Finiteness', 'Definiteness', 'Generality', 'Portability'], correctAnswer: 'Finiteness', explanation: 'Finiteness guarantees termination.', conceptCategory: 'Algorithm Rules', marks: 10 },
          { id: 'b-t1s6-2', question: 'Which flowchart symbol handles scanf() / printf() I/O operations?', options: ['Parallelogram', 'Rectangle', 'Oval', 'Diamond'], correctAnswer: 'Parallelogram', explanation: 'Input and Output always use Parallelogram.', conceptCategory: 'Flowcharts', marks: 10 },
          { id: 'b-t1s6-3', question: 'Correct third-variable swap steps for x and y:', options: ['t = x; x = y; y = t;', 'x = y; y = x; t = x;', 't = x; y = x; x = y;', 'x = t; t = y; y = x;'], correctAnswer: 't = x; x = y; y = t;', explanation: 'Preserve x in t first.', conceptCategory: 'Algorithms', marks: 10 },
          { id: 'b-t1s6-4', question: 'For inputs 15, 42, 42, which expression safely catches the maximum without missing ties?', options: ['>= comparisons', 'strict > only', '== only', '< only'], correctAnswer: '>= comparisons', explanation: '>= handles ties properly.', conceptCategory: 'Largest of 3', marks: 10 },
          { id: 'b-t1s6-5', question: 'How many outputs must every valid algorithm produce?', options: ['One or more', 'Zero', 'Exactly two', 'Infinite'], correctAnswer: 'One or more', explanation: 'Every algorithm yields at least one output.', conceptCategory: 'Input/Output', marks: 10 }
        ]
      }
    }
  }
];
