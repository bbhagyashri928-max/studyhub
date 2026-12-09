import { Stage } from '@/types';

const NOW = '2026-12-09T00:00:00Z';

export const topic2Stages: Stage[] = [
  // =========================================================================
  // TOPIC 2 • STAGE 1: 4 Elements of Structure Declaration (Page 4)
  // =========================================================================
  {
    id: 'c-u5-t2-s1',
    topicId: 'c-u5-t2',
    unitId: 'c-unit-5',
    courseId: 'c',
    stageNumber: 1,
    title: 'Declaring Structure Variables: The 4 Mandatory Elements',
    subtitle: 'Why Members Alone Are NOT Variables Until Linked to `book1, book2, book3`',
    passingScorePercent: 60,
    xpReward: 105,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'From Blueprint on Paper to Real Bytes Inside RAM!',
        scenario:
          'Once `struct book_bank` is defined (Page 4), how do you actually reserve RAM for three different library books? Write: `struct book_bank book1, book2, book3;`!',
        hookQuestion: 'True or False (Page 4): Inside a struct definition, `pages` and `price` are ALREADY independent variables holding RAM addresses even before `book1` exists?',
        missionGoal: 'Identify all 4 syntactic elements of declaring structure variables and understand why memory allocation happens ONLY upon variable declaration.'
      },
      textbookNotes: {
        sectionRef: 'Unit-5: Structures • Section 5.2 Structure Declaration (Page 4)',
        definition:
          'After defining a structure template, declaring structure variables reserves contiguous memory slots for each variable using: `struct tag_name var1, var2, var3;`.',
        keyPoints: [
          'Element 1: Keyword `struct`',
          'Element 2: Structure tag name (`book_bank`)',
          'Element 3: Comma-separated variable list (`book1, book2, book3`)',
          'Element 4: Terminating semicolon `;`',
          'Key insight (Page 4): Structure members are NOT variables themselves and occupy NO memory until linked to a structure variable like `book1`!'
        ]
      },
      learningObjectives: [
        'Recall all 4 components of a C structure variable declaration.',
        'Distinguish memory-less template members from allocated variable instances.'
      ],
      terminology: [
        { term: 'Structure Declaration', definition: 'Statement reserving RAM for actual variables of a defined structure type.' },
        { term: 'Template Members', definition: 'Field names inside { } that only become concrete RAM slots when instantiated via variables.' }
      ],
      explanation: `### Page 4 Golden Rule: Members Reserve Zero Bytes Until Variables Exist!
Writing:
\`\`\`c
struct book_bank {
    char title[20];
    int pages;
    float price;
};
\`\`\`
does **NOT** create a variable named \`pages\` or \`price\`! Trying to write \`pages = 250;\` causes an \`undeclared identifier\` error.
Only when the compiler reads:
\`struct book_bank book1, book2, book3;\`
does it allocate **three separate full copies** of \`title, author, pages, price\` in RAM!`,
      realLifeExample:
        'A blank passport form lists "Name, Age, Nationality" (template members). Those blanks hold nobody\'s identity until an actual passport booklet is issued to Priya (`priya_passport`) or Dev (`dev_passport`)!',
      visualDemo: {
        visualType: 'memory-boxes',
        title: 'RAM Before vs After `struct book_bank book1, book2;`',
        caption: 'Only variable declaration reserves RAM.',
        steps: [
          { label: 'Template defined', detail: '0 variable bytes allocated in RAM (blueprint only!).' },
          { label: 'struct book_bank book1, book2;', detail: 'Compiler reserves full struct bytes for book1 AND another full copy for book2!' }
        ]
      },
      gameConfig: {
        mode: 'sequence',
        title: 'Order the 4 Parts of Declaring Structure Variables (Page 4)',
        instructions: 'Arrange the 4 building blocks of `struct book_bank book1, book2;` in exact left-to-right C order.',
        sequenceItems: [
          { id: 'd1', label: '1. Keyword: struct', detail: 'Required unless typedef is used' },
          { id: 'd2', label: '2. Tag Name: book_bank', detail: 'Identifies which blueprint to stamp' },
          { id: 'd3', label: '3. Variable List: book1, book2, book3', detail: 'Comma-separated variable names' },
          { id: 'd4', label: '4. Semicolon: ;', detail: 'Terminates the declaration statement' }
        ]
      },
      codeSnippet: `#include <stdio.h>

struct book_bank {
    char title[20];
    int pages;
    float price;
};

int main() {
    struct book_bank book1 = {"Basics", 200, 150.0f};
    struct book_bank book2 = {"Arrays", 310, 225.5f};

    printf("book1: %s | book2: %s\\n", book1.title, book2.title);
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'struct book_bank book1 ...;', explanation: 'Allocates first complete book block in memory.' },
        { line: 'struct book_bank book2 ...;', explanation: 'Allocates second independent block without affecting book1.' }
      ],
      expectedOutput: 'book1: Basics | book2: Arrays',
      codingLab: {
        title: 'Declare Multiple Variables Using All 4 Elements',
        challenge:
          'Inside `main()`, declare two variables `d1` and `d2` of `struct Date` (`int day, month, year;`) in ONE comma-separated declaration or initialized pair so output prints `15-8-1947 & 26-1-1950`.',
        starterCode: `#include <stdio.h>

struct Date {
    int day;
    int month;
    int year;
};

int main() {
    // Declare and initialize d1 = {15, 8, 1947} and d2 = {26, 1, 1950}

    printf("%d-%d-%d & %d-%d-%d\\n",
           d1.day, d1.month, d1.year, d2.day, d2.month, d2.year);
    return 0;
}`,
        expectedOutput: '15-8-1947 & 26-1-1950',
        validationKeywords: ['struct Date', 'd1', 'd2'],
        hints: ['struct Date d1 = {15, 8, 1947}, d2 = {26, 1, 1950};']
      },
      practiceQuestions: [
        {
          id: 'u5-t2-s1-q1',
          difficulty: 'Easy',
          question: 'Which statement correctly declares 3 variables of type `struct book_bank` in C?',
          options: [
            'book_bank book1, book2, book3;',
            'struct book_bank book1, book2, book3;',
            'struct book1, book2, book3 book_bank;',
            'struct book_bank = book1, book2, book3;'
          ],
          correctIndex: 1,
          hint: 'Recall the 4 elements: struct, tag_name, comma list, semicolon.',
          explanation: 'Keyword `struct` + tag name `book_bank` + comma-separated variable names + `;`.'
        },
        {
          id: 'u5-t2-s1-q2',
          difficulty: 'Medium',
          question: 'What happens if you try to write `pages = 100;` directly inside `main()` without a struct variable like `book1.pages`?',
          options: [
            'Sets pages of the first struct declared',
            'Compile error: `pages` is undeclared because structure members alone are not variables',
            'Sets global pages to 100',
            'Works only if pages is int'
          ],
          correctIndex: 1,
          hint: 'Page 4 states: "Remember that the members of a structure themselves are not variables."',
          explanation: 'Members exist only inside a structure variable and require dot notation like `book1.pages`.'
        },
        {
          id: 'u5-t2-s1-q3',
          difficulty: 'Difficult',
          question: 'When does the compiler actually reserve RAM bytes for structure variables?',
          options: [
            'Inside `#include <stdio.h>`',
            'When the template `struct tag { ... };` is written',
            'When structure variables (e.g., `struct book_bank book1, book2;`) are declared',
            'Only at `return 0;`'
          ],
          correctIndex: 2,
          hint: 'Template = blueprint; variable declaration = reserving memory.',
          explanation: 'Page 5: "When the compiler comes across a declaration statement, it reserves memory space for the structure variables."'
        }
      ],
      pointsToRemember: [
        'A structure declaration needs: `struct`, `tag_name`, variable list, `;`.',
        'Structure members are NOT standalone variables — memory is reserved only when structure variables are declared.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 2 • STAGE 2: Separate vs Combined Declaration Styles (Pages 4–5)
  // =========================================================================
  {
    id: 'c-u5-t2-s2',
    topicId: 'c-u5-t2',
    unitId: 'c-unit-5',
    courseId: 'c',
    stageNumber: 2,
    title: 'Two Styles: Separate Declaration vs Combined Template + Variables',
    subtitle: 'Declare Variables Right After `}` or Later Anywhere in the Program',
    passingScorePercent: 60,
    xpReward: 105,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Do You Always Need Two Separate Statements? Not Necessarily!',
        scenario:
          'Page 5 shows a neat shortcut: you can combine the structure template definition AND variable declarations into a SINGLE statement right between `}` and `;`!',
        hookQuestion: 'In `struct book_bank { ... } book1, book2, book3;`, can you STILL declare a `book4` later inside another function?!',
        missionGoal: 'Contrast separate vs combined declarations and see how keeping the tag name keeps the template reusable.'
      },
      textbookNotes: {
        sectionRef: 'Unit-5: Structures • Section 5.2 Combined Declaration (Pages 4–5)',
        definition:
          'C permits combining structure definition and variable declaration in one statement by listing variable names between closing `}` and terminating `;`.',
        keyPoints: [
          'Style A (Separate): `struct book_bank { ... };` then `struct book_bank book1, book2;` later.',
          'Style B (Combined with tag): `struct book_bank { ... } book1, book2, book3;` — valid AND still lets you declare `struct book_bank book4;` later!',
          'PDF Typo Alert (Page 5): printed notes write `int pages:` with a colon (`:`) instead of a semicolon (`;`) and `bookl` (letter l) instead of `book1`!'
        ]
      },
      learningObjectives: [
        'Write both separate and combined structure declaration forms cleanly.',
        'Declare additional tagged variables even after a combined declaration.'
      ],
      terminology: [
        { term: 'Combined Declaration', definition: 'Declaring variables directly between `}` and `;` at the end of a struct definition.' }
      ],
      explanation: `### Style A vs Style B
\`\`\`c
// Style A: Separate (Best when blueprint sits in a header / top of file)
struct Point { int x; int y; };
struct Point p1, p2;

// Style B: Combined (Defines template + creates global p1, p2 at once!)
struct Point {
    int x;
    int y;
} p1 = {3, 4}, p2 = {7, 8};
\`\`\`
Because we kept the tag name \`Point\`, \`main()\` can STILL create \`struct Point p3;\` later!`,
      realLifeExample:
        'Designing a car blueprint AND manufacturing the first 3 demo cars right on the spot — while keeping the blueprint stamped `"Model X"` so the factory can build more anytime!',
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'Reusing Tag Name After Combined Declaration',
        caption: '} p1, p2; creates initial globals while preserving struct Point.',
        steps: [
          { label: 'struct Point { int x, y; } p1 = {1, 2};', detail: 'Defines Point blueprint AND creates p1 immediately.' },
          { label: 'Inside main(): struct Point p2 = {5, 6};', detail: 'Tag name Point lets main() create extra local variables cleanly!' }
        ]
      },
      gameConfig: {
        mode: 'matching',
        title: 'Match Declaration Style to Its Property',
        instructions: 'Pair each C declaration form with its exact behavior.',
        pairs: [
          { id: 'ds1', left: 'struct A { int x; };', right: 'Template only (0 bytes of variables yet)', explanation: 'Must declare variables in a separate statement.' },
          { id: 'ds2', left: 'struct A { int x; } v1, v2;', right: 'Combined tagged (creates v1, v2 AND reusable tag A)', explanation: 'v1 and v2 exist immediately, and A stays reusable.' },
          { id: 'ds3', left: 'struct A v3;', right: 'Subsequent variable using existing tag A', explanation: 'Possible whenever tag A was provided.' },
          { id: 'ds4', left: 'int pages: (Page 5 PDF typo)', right: 'Syntax error — member lines require semicolon ;', explanation: 'Colon is illegal after regular struct members.' }
        ]
      },
      codeSnippet: `#include <stdio.h>

struct book_bank {
    char title[20];
    int pages;
    float price;
} book1 = {"C Guide", 210, 140.0f};

int main() {
    struct book_bank book2 = {"Structs", 145, 95.5f};
    printf("Global book1: %s | Local book2: %s\\n", book1.title, book2.title);
    return 0;
}`,
      lineByLineExplanation: [
        { line: '} book1 = {"C Guide", 210, 140.0f};', explanation: 'Combined declaration initializes global book1 right after `}`.' },
        { line: 'struct book_bank book2 = ...;', explanation: 'Tag book_bank stays reusable inside main().' }
      ],
      expectedOutput: 'Global book1: C Guide | Local book2: Structs',
      codingLab: {
        title: 'Use Combined Declaration + Extra Variable in main()',
        challenge:
          'Define `struct Box { int w; int h; } b1 = {10, 5};` outside `main()`, then declare `struct Box b2 = {4, 8};` inside `main()`. Print area sum `(10*5 + 4*8 = 82)` as `Total Area: 82`.',
        starterCode: `#include <stdio.h>

// Write combined struct Box definition + b1 = {10, 5};

int main() {
    // Declare b2 = {4, 8};
    int total = b1.w * b1.h + b2.w * b2.h;
    printf("Total Area: %d\\n", total);
    return 0;
}`,
        expectedOutput: 'Total Area: 82',
        validationKeywords: ['struct Box', '} b1', 'b2'],
        hints: ['struct Box { int w; int h; } b1 = {10, 5}; and inside main(): struct Box b2 = {4, 8};']
      },
      practiceQuestions: [
        {
          id: 'u5-t2-s2-q1',
          difficulty: 'Easy',
          question: 'In `struct emp { int id; } e1, e2;`, where do `e1` and `e2` go?',
          options: [
            'Before struct keyword',
            'Inside { } above int id;',
            'Between the closing } and the semicolon ;',
            'After the semicolon ;'
          ],
          correctIndex: 2,
          hint: 'Check Page 5 syntax: `} book1, book2, book3;`.',
          explanation: 'Combined declarations list variables between `}` and `;`.'
        },
        {
          id: 'u5-t2-s2-q2',
          difficulty: 'Medium',
          question: 'After `struct Point { int x, y; } p1;`, can another function declare `struct Point p2;`?',
          options: [
            'No, combined declaration locks the struct',
            'Yes — because the tag name `Point` was included!',
            'Only if p1 is int',
            'Never in C'
          ],
          correctIndex: 1,
          hint: 'What makes a structure referenceable elsewhere?',
          explanation: 'Providing the tag name `Point` keeps it visible to declare new variables later.'
        },
        {
          id: 'u5-t2-s2-q3',
          difficulty: 'Difficult',
          question: 'Spot the Page 5 PDF typo inside this snippet: `struct book_bank { int pages: float price; } book1;`',
          options: [
            'float cannot follow int',
            '`int pages:` uses a colon `:` instead of a semicolon `;`',
            '} book1; needs = 0',
            'book_bank needs quotes'
          ],
          correctIndex: 1,
          hint: 'Look closely at the punctuation right after `pages`!',
          explanation: 'Every member declaration inside `{ }` must end with `;`, not `:` (bit-fields only use `:` with a bit width integer).'
        }
      ],
      pointsToRemember: [
        'Combined `struct Tag { ... } v1, v2;` declares variables immediately while keeping `Tag` reusable.',
        'Every member inside `{ }` terminates with `;`.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 2 • STAGE 3: Anonymous (Tagless) Structures (Page 5)
  // =========================================================================
  {
    id: 'c-u5-t2-s3',
    topicId: 'c-u5-t2',
    unitId: 'c-unit-5',
    courseId: 'c',
    stageNumber: 3,
    title: 'Anonymous (Tagless) Structures: Valid Yet Limited!',
    subtitle: 'Why `struct { ... } book1, book2;` Works Once But Cannot Be Reused Elsewhere (Page 5)',
    passingScorePercent: 60,
    xpReward: 105,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'What Happens If You Leave Out the Tag Name Completely?',
        scenario:
          'Page 5 notes that the tag name is **optional** in combined declarations: `struct { int weight; float height; } s1, s2;`. It compiles! So why do notes explicitly warn: **NOT recommended**?',
        hookQuestion: 'Suppose you create `struct { int x; } a;` at line 3 — can you create another variable `b` of that EXACT same struct inside `main()` later?!',
        missionGoal: 'Understand anonymous (tagless) structures, when they compile, and why naming structures with a tag or `typedef` is strictly better.'
      },
      textbookNotes: {
        sectionRef: 'Unit-5: Structures • Section 5.2 Optional Tag Name (Page 5)',
        definition:
          'An anonymous (tagless) structure omits the tag name and declares its variables immediately (`struct { ... } v1, v2;`). Without a tag name, no additional variables of that type can be referenced elsewhere.',
        keyPoints: [
          'Tag name IS optional when variables follow immediately (`} v1, v2;`).',
          'You CANNOT write `struct { ... };` with NO tag AND NO variables (completely useless & triggers compiler warning!).',
          'Page 5 caution: Not recommended because a tagless structure cannot be referenced from anywhere else (functions, parameters, later variables).'
        ]
      },
      learningObjectives: [
        'Recognize valid vs useless tagless structure syntax.',
        'Explain why tagless structs cannot be passed easily by named parameter or reused later.'
      ],
      terminology: [
        { term: 'Anonymous (Tagless) Structure', definition: 'Struct declared without a tag name directly alongside its variables.' }
      ],
      explanation: `### Why Tagless Structs Are "Single-Use Only"
Compare:
- **Tagless:** \`struct { int weight; float height; } student1, student2;\`
  - Works for \`student1\` and \`student2\` right there!
  - Cannot write a function \`void printStudent(struct ??? s)\` — there IS NO NAME to write in the parameter!
- **Tagged or Typedef:** \`struct Student { ... };\` -> reusable across functions, parameters, and return types!`,
      realLifeExample:
        'Pouring wet concrete directly into a custom hole without saving any blueprint — you get those exact two pillars, and you can NEVER manufacture a matching replacement part later!',
      visualDemo: {
        visualType: 'flowchart-svg',
        title: 'Tagged vs Tagless Reusability',
        caption: 'Adding a tag name unlocks reuse everywhere.',
        steps: [
          { label: 'With Tag: struct st_record', detail: 'Can declare student1, pass to functions, and return from functions.' },
          { label: 'Without Tag: struct { ... } s1;', detail: 'Stuck with s1 only — zero way to name that type anywhere else!' }
        ]
      },
      gameConfig: {
        mode: 'mistake-finder',
        title: 'Spot the Tagless Struct Limitations!',
        instructions: 'Evaluate what works vs fails with tagless structures.',
        challenges: [
          {
            id: 'an-1',
            prompt: 'Can you declare another variable `b3` of this same struct inside another function?',
            code: 'struct {\n    int pages;\n} b1, b2;',
            options: ['Yes, using struct b1 b3;', 'No — it has no tag name so you cannot name its type elsewhere!', 'Yes, using b3.pages;', 'It fails to compile as written'],
            correctIndex: 1,
            explanation: 'Page 5: A structure without a tag name cannot be referenced from anywhere else.'
          },
          {
            id: 'an-2',
            prompt: 'Why is `struct { int a; };` (no tag AND no variable) flagged useless by C compilers?',
            code: 'struct {\n    int a;\n};',
            options: ['Too short', 'No tag AND no variable exist — you can NEVER create a variable of this type!', 'a must be float', 'Missing main'],
            correctIndex: 1,
            explanation: 'Without either a variable right now or a tag name for later, the definition cannot be used at all!'
          }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    struct {
        int weight;
        float height;
    } student = {60, 180.75f};

    printf("Weight: %d | Height: %.2f\\n", student.weight, student.height);
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'struct { ... } student = {60, 180.75f};', explanation: 'Tagless struct from PDF Page 9 works for `student` right here, though no second `struct ???` declaration can reuse it later.' }
      ],
      expectedOutput: 'Weight: 60 | Height: 180.75',
      codingLab: {
        title: 'Upgrade an Anonymous Struct Into a Reusable Tagged Struct',
        challenge:
          'Refactor the anonymous struct below by giving it tag name `Record` so BOTH `s1 = {55, 170.5f}` AND `struct Record s2 = {68, 178.0f};` compile and print `s1: 55 | s2: 68`.',
        starterCode: `#include <stdio.h>

int main() {
    // Add tag name Record so s2 can reuse the same blueprint!
    struct {
        int weight;
        float height;
    } s1 = {55, 170.5f};

    // Declare s2 = {68, 178.0f} using struct Record

    printf("s1: %d | s2: %d\\n", s1.weight, s2.weight);
    return 0;
}`,
        expectedOutput: 's1: 55 | s2: 68',
        validationKeywords: ['struct Record', 's2'],
        hints: ['struct Record { int weight; float height; } s1 = {55, 170.5f}; then struct Record s2 = {68, 178.0f};']
      },
      practiceQuestions: [
        {
          id: 'u5-t2-s3-q1',
          difficulty: 'Easy',
          question: 'Is omitting the tag name in `struct { int x; } a, b;` valid syntax in C?',
          options: [
            'Never valid — compile error',
            'Valid when variables are declared immediately, though not recommended',
            'Valid only inside loops',
            'Valid only for strings'
          ],
          correctIndex: 1,
          hint: 'See Page 5: "The use of tag name is optional here... However, this approach is not recommended..."',
          explanation: 'C allows tagless structs with immediate variables, but without a tag they cannot be referenced elsewhere.'
        },
        {
          id: 'u5-t2-s3-q2',
          difficulty: 'Medium',
          question: 'Why does Page 5 say tagless structures are NOT recommended?',
          options: [
            'They run slower',
            'A structure without a tag name cannot be referenced from anywhere else in the program',
            'Members default to garbage differently',
            'Strings fail inside them'
          ],
          correctIndex: 1,
          hint: 'Read the final bullet on Page 5!',
          explanation: 'Without a tag name (or typedef), functions or later code blocks cannot refer to that structure type.'
        },
        {
          id: 'u5-t2-s3-q3',
          difficulty: 'Difficult',
          question: 'What happens if you declare two separate anonymous structs `{ int x; } a;` and `{ int x; } b;` in C and write `a = b;`?',
          options: [
            'Copies x cleanly',
            'Compile error: each anonymous struct defines a DISTINCT incompatible type in C!',
            'Compares x',
            'Swaps a and b'
          ],
          correctIndex: 1,
          hint: 'C uses name equivalence for structs, not structural matching!',
          explanation: 'Two separate tagless struct definitions are treated as completely unrelated types by the C compiler.'
        }
      ],
      pointsToRemember: [
        'Tagless `struct { ... } v1;` compiles, yet cannot be reused anywhere else.',
        'Always provide a tag name (or `typedef`) in real programs.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 2 • STAGE 4: Independent Variable Copies & Memory Storage
  // =========================================================================
  {
    id: 'c-u5-t2-s4',
    topicId: 'c-u5-t2',
    unitId: 'c-unit-5',
    courseId: 'c',
    stageNumber: 4,
    title: 'Independent RAM Copies & Global vs Local Structure Variables',
    subtitle: 'Why Editing `book1.pages` Never Touches `book2.pages` + Default Garbage vs Zero',
    passingScorePercent: 60,
    xpReward: 110,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Do `book1` and `book2` Share the Same `pages` Box or Have Their Own?',
        scenario:
          'When you write `struct book_bank book1, book2;`, each variable receives its **own independent copy** of every field in RAM! Changing `book1.pages = 500` leaves `book2.pages` untouched.',
        hookQuestion: 'What starts inside an uninitialized **local** `struct Box b1;` inside `main()` vs an uninitialized **global** `struct Box g1;` outside `main()`?!',
        missionGoal: 'Verify independent variable storage in RAM and contrast uninitialized local (garbage) vs global/static (0) struct defaults.'
      },
      textbookNotes: {
        sectionRef: 'Unit-5: Structures • Variable Storage & Scope Rules',
        definition:
          'Each declared structure variable occupies its own separate contiguous memory block; modifying one variable’s members never affects any other instance.',
        keyPoints: [
          'Every instance owns separate fields (`b1.price` vs `b2.price`).',
          'Uninitialized LOCAL structure variables hold **garbage** values — always initialize!',
          'Uninitialized GLOBAL or `static` structure variables automatically start at `0` / `\\0`.'
        ]
      },
      learningObjectives: [
        'Trace independent edits across multiple structure variables.',
        'Prevent uninitialized local member garbage bugs.'
      ],
      terminology: [
        { term: 'Instance Isolation', definition: 'Each structure variable holds separate RAM slots for all template members.' }
      ],
      explanation: `### Global vs Local Uninitialized Structs
Just like scalar variables (\`int\`) and arrays from Units 1 & 4:
- \`struct Point g;\` declared **outside \`main()\`** -> \`g.x == 0, g.y == 0\`.
- \`struct Point l;\` declared **inside \`main()\`** with no \`= {...}\` -> \`l.x\` and \`l.y\` hold **garbage RAM bits**!
- Always initialize (\`struct Point l = {0};\`) before reading local struct members!`,
      realLifeExample:
        'Two identical notebooks (`book1`, `book2`): writing a price inside `book1` does not magically write onto `book2`!',
      visualDemo: {
        visualType: 'memory-boxes',
        title: 'Two Separate Memory Blocks for book1 & book2',
        caption: 'Independent RAM offsets keep every record isolated.',
        steps: [
          { label: 'book1 (@2000)', detail: 'book1.pages = 250 | book1.price = 120.50' },
          { label: 'book2 (@2044)', detail: 'book2.pages = 400 | book2.price = 350.00' }
        ]
      },
      gameConfig: {
        mode: 'predict-output',
        title: 'Trace Independent Struct Variables',
        instructions: 'Predict exact values after mutating one variable!',
        challenges: [
          {
            id: 'iv-1',
            prompt: 'After modifying `p2.x = 99;`, what does `p1.x` print?',
            code: 'struct Pt { int x, y; };\nstruct Pt p1 = {10, 20};\nstruct Pt p2 = p1;\np2.x = 99;\nprintf("%d %d", p1.x, p2.x);',
            options: ['99 99', '10 99', '99 10', '10 20'],
            correctIndex: 1,
            explanation: 'p2 = p1 copied values into p2\'s OWN memory box — updating p2.x never mutates p1.x!'
          },
          {
            id: 'iv-2',
            prompt: 'What is inside global `struct S { int count; float val; } g;` with no initializer?',
            code: 'struct S { int count; float val; } g;\nint main() { printf("%d %.1f", g.count, g.val); }',
            options: ['Garbage', '0 0.0', 'Compile error', '1 1.0'],
            correctIndex: 1,
            explanation: 'Global variables (static storage duration) are zero-initialized automatically by C!'
          }
        ]
      },
      codeSnippet: `#include <stdio.h>

struct Box {
    int width;
    int height;
} gBox; // Global: starts at {0, 0}

int main() {
    struct Box b1 = {10, 20};
    struct Box b2 = b1;
    b2.width = 99; // Does NOT change b1.width

    printf("gBox: %d %d | b1.w: %d | b2.w: %d\\n",
           gBox.width, gBox.height, b1.width, b2.width);
    return 0;
}`,
      lineByLineExplanation: [
        { line: '} gBox;', explanation: 'Global struct automatically zero-initialized to {0, 0}.' },
        { line: 'b2.width = 99;', explanation: 'Changes only b2; b1.width stays 10.' }
      ],
      expectedOutput: 'gBox: 0 0 | b1.w: 10 | b2.w: 99',
      codingLab: {
        title: 'Verify Independent Instances & Zero Init {0}',
        challenge:
          'Initialize local `struct Box a = {0};` (so both `w` and `h` start at `0`) and `struct Box b = {5, 6};`, update `a.w = 12;`, and print `a:(12,0) b:(5,6)`.',
        starterCode: `#include <stdio.h>

struct Box { int w; int h; };

int main() {
    // Initialize a = {0} and b = {5, 6}, then set a.w = 12;

    printf("a:(%d,%d) b:(%d,%d)\\n", a.w, a.h, b.w, b.h);
    return 0;
}`,
        expectedOutput: 'a:(12,0) b:(5,6)',
        validationKeywords: ['struct Box a', '{0}', 'a.w = 12'],
        hints: ['struct Box a = {0}, b = {5, 6}; a.w = 12;']
      },
      practiceQuestions: [
        {
          id: 'u5-t2-s4-q1',
          difficulty: 'Easy',
          question: 'If `struct Pt a = {1, 2}, b = {3, 4};`, changing `a.x = 50` sets `b.x` to:',
          options: ['50', '3 (b is completely independent)', '0', 'Compile error'],
          correctIndex: 1,
          hint: 'Each struct variable has its own RAM allocation.',
          explanation: 'Variables a and b sit in separate memory locations.'
        },
        {
          id: 'u5-t2-s4-q2',
          difficulty: 'Medium',
          question: 'What values sit in an uninitialized local variable `struct Pt loc;` inside `main()`?',
          options: ['All zeros', 'Unpredictable garbage values', 'All -1', 'Null pointers'],
          correctIndex: 1,
          hint: 'Compare local (automatic) storage vs global/static storage.',
          explanation: 'Automatic local variables hold whatever leftover bits sat on the stack frame.'
        },
        {
          id: 'u5-t2-s4-q3',
          difficulty: 'Difficult',
          question: 'How can you cleanly zero ALL members of a local struct `struct personal p1;` in one statement?',
          options: ['struct personal p1 = NULL;', 'struct personal p1 = {0};', 'struct personal p1 = ;', 'Impossible'],
          correctIndex: 1,
          hint: 'Think partial initialization Rule 4!',
          explanation: 'Setting `{0}` initializes member 0 to 0 and fills all remaining numeric/char members with 0 / \\0.'
        }
      ],
      pointsToRemember: [
        'Each structure variable gets its own separate RAM copy.',
        'Global structs auto-zero; local uninitialized structs start with garbage unless initialized like `{0}`.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 2 • STAGE 5: Spotting Declaration Syntax Bugs
  // =========================================================================
  {
    id: 'c-u5-t2-s5',
    topicId: 'c-u5-t2',
    unitId: 'c-unit-5',
    courseId: 'c',
    stageNumber: 5,
    title: 'Debug Workshop: Catching Struct Declaration Syntax Traps',
    subtitle: 'Spot Missing Semicolons, Member Comma Shortcuts Gone Wrong & Space-Split Tag Names',
    passingScorePercent: 60,
    xpReward: 115,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Why Do Beginners Lose Easy Marks on Struct Definitions?!',
        scenario:
          'Even the printed PDF notes have sneaky syntax traps (`struct book bank`, `int pages:`, missing `;` after `}`, `bookl` instead of `book1`). Learn to spot every compiler trap in seconds!',
        hookQuestion: 'Which is VALID inside `struct Box`: `int w, h;` OR `int w = 5;`?!',
        missionGoal: 'Catch and repair the 5 most frequent C struct declaration & syntax errors.'
      },
      textbookNotes: {
        sectionRef: 'Unit-5: Structures • Syntax Verification Checklist (Pages 2–6)',
        definition:
          'Valid C structure templates forbid member initializers (`=`), require valid identifier tag names (no spaces), terminate every member declaration with `;`, and close with `};`.',
        keyPoints: [
          'Trap 1: Missing `;` after closing brace `}` -> cryptic error on `int main()`.',
          'Trap 2: Space inside tag name (`struct book bank`) -> parse error.',
          'Trap 3: Colon `:` instead of semicolon `;` on member line (`int pages:`).',
          'Trap 4: Initializing member inside template (`struct Box { int w = 5; };`) -> ILLEGAL in C!'
        ]
      },
      learningObjectives: [
        'Diagnose compiler errors on malformed struct definitions.',
        'Verify clean member syntax (`int w, h;` ok, `int w = 5;` illegal).'
      ],
      terminology: [
        { term: 'Member Initializer Error', definition: 'C rule forbidding default values (`= 5`) inside a struct template definition.' }
      ],
      explanation: `### Top 4 Compiler Errors in Struct Code
1. \`struct Tag { int x; }\` *(forgot \`;\`)* -> fails on whatever line comes NEXT!
2. \`struct my book { ... };\` *(space in tag name)* -> must be \`my_book\`.
3. \`struct Tag { int x = 10; };\` -> **COMPILE ERROR!** Templates describe shape only — values go in variables (\`struct Tag t = {10};\`).
4. \`Tag t1;\` without \`struct\` *(unless typedef was declared)* -> \`unknown type name 'Tag'\`!`,
      realLifeExample:
        'You cannot write "Mr. Sharma\'s balance = Rs 500" directly onto an empty blank bank account application template — you fill it ONLY on an individual person\'s form!',
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'Fixing Broken Struct Snippets',
        caption: 'Compare buggy PDF/beginner lines against clean compiling C.',
        steps: [
          { label: 'Broken: struct book bank { int pages: int x = 1; }', detail: '3 errors: space in tag, colon :, initializer = 1, missing ;!' },
          { label: 'Fixed: struct book_bank { int pages; int x; };', detail: 'Underscore tag, semicolons on members, no = 1, trailing };!' }
        ]
      },
      gameConfig: {
        mode: 'mistake-finder',
        title: 'Find the Exact Compiler Error!',
        instructions: 'Inspect each broken struct declaration and identify why GCC rejects it.',
        challenges: [
          {
            id: 'sb-1',
            prompt: 'Why does GCC reject this template?',
            code: 'struct item {\n    int qty = 10;\n    float price;\n};',
            options: ['float price invalid', 'Cannot initialize `qty = 10` inside the struct template!', 'Missing var name', 'Needs typedef'],
            correctIndex: 1,
            explanation: 'C forbids member initialization inside struct templates; initialize on variables instead.'
          },
          {
            id: 'sb-2',
            prompt: 'Why does `book b1;` fail inside `main()` here?',
            code: 'struct book { int pages; };\nint main() {\n    book b1;\n}',
            options: ['Missing semicolon', '`book` needs `struct book b1;` because typedef was not used!', 'pages cannot be int', 'Missing braces'],
            correctIndex: 1,
            explanation: 'Without typedef, C requires `struct book b1;`.'
          }
        ]
      },
      codeSnippet: `#include <stdio.h>

struct book_bank {
    int pages;
    float price;
}; // Semicolon required, no member '=' allowed here!

int main() {
    struct book_bank b1 = {250, 120.50f};
    printf("%d pages, Rs %.2f\\n", b1.pages, b1.price);
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'struct book_bank {', explanation: 'Underscore links words cleanly into one valid C identifier.' },
        { line: '};', explanation: 'Closes template properly before main().' }
      ],
      expectedOutput: '250 pages, Rs 120.50',
      codingLab: {
        title: 'Debug & Fix All 3 Errors in the Broken Struct Program',
        challenge:
          'Repair the broken code in the starter editor (tag space, template `=`, and missing `struct` keyword / `;`) so it compiles cleanly and outputs `ID: 7 | Fee: 450.00`.',
        starterCode: `#include <stdio.h>

// Fix the tag name, remove '= 7', and close with semicolon
struct stu record {
    int id = 7;
    float fee;
}

int main() {
    stu_record s = {7, 450.0f};
    printf("ID: %d | Fee: %.2f\\n", s.id, s.fee);
    return 0;
}`,
        expectedOutput: 'ID: 7 | Fee: 450.00',
        validationKeywords: ['struct stu_record', 'int id;', '};'],
        hints: ['Change `struct stu record` to `struct stu_record`, remove `= 7`, end template with `};`, and declare `struct stu_record s = {7, 450.0f};`.']
      },
      practiceQuestions: [
        {
          id: 'u5-t2-s5-q1',
          difficulty: 'Easy',
          question: 'Which line is ILLEGAL inside a C structure template definition?',
          options: ['int id;', 'char name[20];', 'int count = 0;', 'double real, img;'],
          correctIndex: 2,
          hint: 'See Page 10: "C language does not permit the initialization of individual structure members within the template."',
          explanation: 'Default member values (`= 0`) cannot appear inside a C struct template.'
        },
        {
          id: 'u5-t2-s5-q2',
          difficulty: 'Medium',
          question: 'Which line accurately declares a valid structure tag name?',
          options: ['struct 1book', 'struct book bank', 'struct book_bank', 'struct float'],
          correctIndex: 2,
          hint: 'Apply standard C identifier rules (no leading digit, no spaces, no keywords).',
          explanation: 'book_bank uses valid identifier characters and underscores.'
        },
        {
          id: 'u5-t2-s5-q3',
          difficulty: 'Difficult',
          question: 'Why does forgetting `;` at `}` of `struct Point { int x; int y; }` produce an error mentioning `main` when `int main()` follows next?',
          options: [
            'main cannot follow structs',
            'Compiler tries to interpret `main` as a variable declared between `}` and `;`!',
            'Point becomes a macro',
            'int becomes illegal'
          ],
          correctIndex: 1,
          hint: 'Remember combined declaration syntax `{ ... } var;`!',
          explanation: 'Without `;`, C parses whatever tokens follow `}` as variable declarations of that struct.'
        }
      ],
      pointsToRemember: [
        'Never put `= value` inside a struct template; never omit `};`; never put spaces in tag names.',
        'Always include the `struct` keyword in variable declarations unless `typedef` was created.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 2 • STAGE 6: Topic 2 Lab — Employee Records & Sizes
  // =========================================================================
  {
    id: 'c-u5-t2-s6',
    topicId: 'c-u5-t2',
    unitId: 'c-unit-5',
    courseId: 'c',
    stageNumber: 6,
    title: 'Topic 2 Lab: Declare & Inspect Multiple Employee Instances',
    subtitle: 'Combine Global/Local Scope, Separate Declarations & Member Comparison in GCC',
    passingScorePercent: 60,
    xpReward: 125,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Put Section 5.2 Variable Declarations to Work!',
        scenario:
          'Build an Employee payroll mini-tool with two declared instances `e1` and `e2`, compare their salaries using `.salary`, and confirm which employee earns more!',
        hookQuestion: 'Can you compare `if (e1 > e2)` directly in C or MUST you compare `if (e1.salary > e2.salary)`?!',
        missionGoal: 'Declare multiple struct variables cleanly and compare them via specific members.'
      },
      textbookNotes: {
        sectionRef: 'Unit-5: Structures • Section 5.2 Practical Mastery',
        definition:
          'Declaring multiple variables (`e1, e2`) lets programs read, store, and compare distinct real-world records cleanly.',
        keyPoints: [
          'Compare structs via explicit members (`e1.salary > e2.salary`).',
          'Each declared variable allocates its own complete set of members.'
        ]
      },
      learningObjectives: [
        'Declare multiple struct variables in separate or combined form.',
        'Compare attributes across distinct structure instances.'
      ],
      terminology: [
        { term: 'Member-Wise Comparison', definition: 'Comparing specific numeric/string fields between two struct variables.' }
      ],
      explanation: `### Comparing Two Struct Records
Since C does NOT allow \`e1 > e2\`, simply write:
\`if (e1.salary > e2.salary) { ... }\`
Each variable carries its own independent \`.salary\` float!`,
      realLifeExample:
        'Comparing two job offers compares `offer1.salary` vs `offer2.salary` cleanly.',
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'Comparing Two Employee Structs',
        caption: 'Inspects e1.salary vs e2.salary directly.',
        steps: [
          { label: 'e1 = {101, "Aarav", 48000}', detail: 'Employee 1 record' },
          { label: 'e2 = {102, "Diya", 54000}', detail: 'e2.salary > e1.salary is TRUE -> Diya earns more!' }
        ]
      },
      gameConfig: {
        mode: 'predict-output',
        title: 'Compare Struct Instances Correctly',
        instructions: 'Predict which branch runs when comparing struct fields!',
        challenges: [
          {
            id: 't2l-1',
            prompt: 'Which employee gets printed?',
            code: 'struct Emp { int id; float sal; } a = {1, 3000}, b = {2, 4500};\nprintf("%d", (a.sal > b.sal) ? a.id : b.id);',
            options: ['1', '2', '4500', 'Compile error'],
            correctIndex: 1,
            explanation: '3000 > 4500 is false, so ternary picks b.id = 2.'
          },
          {
            id: 't2l-2',
            prompt: 'What happens if you write `if (a > b)` instead of `if (a.sal > b.sal)`?',
            code: 'if (a > b) printf("a bigger");',
            options: ['Compares sal automatically', 'Compile error: invalid operands to binary >', 'Compares id', 'Returns 0'],
            correctIndex: 1,
            explanation: 'Relational operators like >, <, == cannot operate on whole structs directly.'
          }
        ]
      },
      codeSnippet: `#include <stdio.h>

struct Employee {
    int id;
    char name[20];
    float salary;
};

int main() {
    struct Employee e1 = {101, "Aarav", 48000.0f};
    struct Employee e2 = {102, "Diya", 54000.0f};

    if (e1.salary > e2.salary) {
        printf("Higher: %s (%.2f)\\n", e1.name, e1.salary);
    } else {
        printf("Higher: %s (%.2f)\\n", e2.name, e2.salary);
    }
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'if (e1.salary > e2.salary)', explanation: 'Compares scalar float members directly.' }
      ],
      expectedOutput: 'Higher: Diya (54000.00)',
      codingLab: {
        title: 'Find Older / Higher Salary Employee Between e1 and e2',
        challenge:
          'Complete the comparison between `e1 = {1, "Neha", 62000.0f}` and `e2 = {2, "Raj", 58000.0f}` so your code prints the higher earner as `Top: Neha (62000.00)`.',
        starterCode: `#include <stdio.h>

struct Employee {
    int id;
    char name[20];
    float salary;
};

int main() {
    struct Employee e1 = {1, "Neha", 62000.0f};
    struct Employee e2 = {2, "Raj", 58000.0f};

    // Declare struct Employee top; assign whichever has higher salary using e1.salary >= e2.salary

    printf("Top: %s (%.2f)\\n", top.name, top.salary);
    return 0;
}`,
        expectedOutput: 'Top: Neha (62000.00)',
        validationKeywords: ['struct Employee top', 'salary'],
        hints: ['struct Employee top = (e1.salary >= e2.salary) ? e1 : e2;']
      },
      practiceQuestions: [
        {
          id: 'u5-t2-s6-q1',
          difficulty: 'Easy',
          question: 'How do you find which of two `struct Book` variables `b1`, `b2` has more pages?',
          options: ['b1 > b2', 'b1.pages > b2.pages', 'pages(b1) > pages(b2)', 'b1 == b2'],
          correctIndex: 1,
          hint: 'Access each variable\'s `.pages` member.',
          explanation: 'Relational checks compare individual members.'
        },
        {
          id: 'u5-t2-s6-q2',
          difficulty: 'Medium',
          question: 'Can `struct Employee top = e1;` copy all 3 fields (`id`, `name`, `salary`) in one line?',
          options: [
            'No, because name is a char array',
            'Yes — structure initialization/assignment copies ALL members, including embedded arrays!',
            'Only id copies',
            'Requires <string.h>'
          ],
          correctIndex: 1,
          hint: 'Think ahead to whole-structure copy!',
          explanation: 'Copying a whole struct copies every byte/member inside it cleanly, even internal char arrays.'
        },
        {
          id: 'u5-t2-s6-q3',
          difficulty: 'Difficult',
          question: 'Why does `struct Employee e1, e2;` work cleanly even if `e1` and `e2` live in separate stack frames or functions?',
          options: [
            'Tag name is global scope if defined above main()',
            'They become ints',
            'Tagless structs do the same',
            'Memory is shared'
          ],
          correctIndex: 0,
          hint: 'Where is `struct Employee` usually placed so all functions see it?',
          explanation: 'Defining the template globally above functions makes the tag visible throughout the file.'
        }
      ],
      pointsToRemember: [
        'Compare structure records via specific members (`e1.salary > e2.salary`).',
        'Tag definitions placed above `main()` are visible to every helper function below.'
      ]
    }
  }
];
