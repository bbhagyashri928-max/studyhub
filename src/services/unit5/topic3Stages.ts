import { Stage } from '@/types';

const NOW = '2026-12-09T00:00:00Z';

export const topic3Stages: Stage[] = [
  // =========================================================================
  // TOPIC 3 • STAGE 1: Structure Type Declarations (`typedef struct`) (Page 5–6)
  // =========================================================================
  {
    id: 'c-u5-t3-s1',
    topicId: 'c-u5-t3',
    unitId: 'c-unit-5',
    courseId: 'c',
    stageNumber: 1,
    title: 'Cleaner Code with `typedef struct { ... } type_name;`',
    subtitle: 'Create Short Type Aliases So You Never Have to Type `struct` Over and Over (Section 5.3)',
    passingScorePercent: 60,
    xpReward: 105,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Tired of Typing `struct book_bank` Every Time You Declare a Variable?!',
        scenario:
          'Writing `struct book_bank b1;` and passing `(struct book_bank b1, struct book_bank b2)` gets bulky fast! Section 5.3 (Pages 5–6) solves this using `typedef` to create a clean short type alias like `Book`!',
        hookQuestion: 'When you write `typedef struct { int pages; float price; } Book;`, is `Book` a VARIABLE or a NEW TYPE NAME?!',
        missionGoal: 'Use `typedef struct { ... } type_name;` syntax cleanly and notice the closing `}` typo in PDF Page 6.'
      },
      textbookNotes: {
        sectionRef: 'Unit-5: Structures • Section 5.3 Structure Type Declaration (Pages 5–6)',
        definition:
          '`typedef` associates a concise alias `type_name` with a structure definition so variables can be declared simply as `type_name var1, var2;`.',
        keyPoints: [
          'Syntax: `typedef struct { type m1; type m2; } type_name;` (Page 6 prints `) type_name;` — always use curly `}`!).',
          'Declare variables directly: `type_name variable1, variable2;` (no need to repeat `struct`!).',
          'Rule 1 (Page 6): `type_name` is a **type definition name**, NOT a variable!',
          'Rule 2 (Page 6): You cannot define variables right at the end of a `typedef` statement.'
        ]
      },
      learningObjectives: [
        'Write valid `typedef struct { ... } Alias;` declarations.',
        'Declare variables cleanly using the created alias type.'
      ],
      terminology: [
        { term: 'typedef', definition: 'C keyword creating a shorter alias name for an existing or struct data type.' },
        { term: 'type_name Alias', definition: 'New type identifier placed before `;` in a `typedef struct` block (NOT a variable!).' }
      ],
      explanation: `### Normal \`struct\` vs \`typedef struct\`
\`\`\`c
// Without typedef:
struct Book { char title[20]; float price; };
struct Book b1, b2; // Must keep typing 'struct'!

// With typedef (Section 5.3):
typedef struct {
    char title[20];
    float price;
} Book;
Book b1, b2; // Clean, short, readable!
\`\`\`
*(PDF Typo Watch Page 6: the green syntax box accidentally shows \`)\` instead of \`}\` before \`type_name;\` and \`memberl\` — always close with curly \`}\`!)*`,
      realLifeExample:
        'Saving a friend\'s 16-digit phone number as `"Mom"` in Contacts: `"Mom"` is an alias name pointing to the number so you don\'t dial 16 digits each time!',
      comparisonTables: [
        {
          title: 'Standard struct vs typedef struct',
          headers: ['Style', 'Variable Declaration', 'Meaning of Name After }'],
          rows: [
            ['struct Book { ... } b1;', 'struct Book b2;', 'b1 IS a variable in RAM!'],
            ['typedef struct { ... } Book;', 'Book b1, b2;', 'Book IS a TYPE ALIAS (0 bytes until Book b1;!)']
          ]
        }
      ],
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'Variable Name vs Typedef Alias Name',
        caption: 'Compare `} b1;` vs `typedef ... } Book;`.',
        steps: [
          { label: 'struct { int p; } b1;', detail: 'b1 is a VARIABLE (stores data). Writing `b1 x;` is an error!' },
          { label: 'typedef struct { int p; } Book;', detail: 'Book is a TYPE NAME! Writing `Book.p` fails, while `Book b1;` creates a variable!' }
        ]
      },
      gameConfig: {
        mode: 'classify',
        title: 'Type Alias vs Real Variable Classifier',
        instructions: 'Sort each identifier/statement cleanly!',
        buckets: [
          { id: 'type', label: 'Type Name (Alias)', color: 'cyan' },
          { id: 'var', label: 'Actual Variable', color: 'emerald' }
        ],
        classifyItems: [
          { id: 'tv1', prompt: '`Student` in `typedef struct { int id; } Student;`', correctBucketId: 'type', explanation: 'typedef defines a type alias, not a variable.' },
          { id: 'tv2', prompt: '`s1` in `Student s1;`', correctBucketId: 'var', explanation: 's1 is a real variable holding RAM.' },
          { id: 'tv3', prompt: '`book1` in `struct book_bank { int p; } book1;`', correctBucketId: 'var', explanation: 'Without typedef, names after } are variables.' },
          { id: 'tv4', prompt: '`Point` in `typedef struct { int x, y; } Point;`', correctBucketId: 'type', explanation: 'Point is a new type name for declaring Point p1, p2.' }
        ]
      },
      codeSnippet: `#include <stdio.h>

typedef struct {
    char title[20];
    int pages;
    float price;
} Book;

int main() {
    Book b1 = {"C Handbook", 280, 195.0f};
    printf("%s -> %d pages, Rs %.2f\\n", b1.title, b1.pages, b1.price);
    return 0;
}`,
      lineByLineExplanation: [
        { line: '} Book;', explanation: 'Creates Book as a clean type alias (allocates 0 bytes yet).' },
        { line: 'Book b1 = ...;', explanation: 'Declares b1 without needing to write `struct`!' }
      ],
      expectedOutput: 'C Handbook -> 280 pages, Rs 195.00',
      codingLab: {
        title: 'Create `typedef` Struct Alias `Point` & Print Distance Squared',
        challenge:
          'Define `typedef struct { int x; int y; } Point;`, declare `Point p1 = {3, 4};`, and print `Point (3,4) r2=25`.',
        starterCode: `#include <stdio.h>

// Define typedef struct { int x; int y; } Point;

int main() {
    Point p1 = {3, 4};
    int r2 = p1.x * p1.x + p1.y * p1.y;
    printf("Point (%d,%d) r2=%d\\n", p1.x, p1.y, r2);
    return 0;
}`,
        expectedOutput: 'Point (3,4) r2=25',
        validationKeywords: ['typedef struct', '} Point;', 'p1.x'],
        hints: ['typedef struct { int x; int y; } Point;']
      },
      practiceQuestions: [
        {
          id: 'u5-t3-s1-q1',
          difficulty: 'Easy',
          question: 'Which keyword creates a clean type alias for a structure so you can drop `struct` when declaring variables?',
          options: ['define', 'typedef', 'alias', 'using'],
          correctIndex: 1,
          hint: 'See Section 5.3 Page 5–6.',
          explanation: 'typedef defines a new type name alias for a struct layout.'
        },
        {
          id: 'u5-t3-s1-q2',
          difficulty: 'Medium',
          question: 'Given `typedef struct { int x; int y; } Pt;`, what happens if you write `Pt.x = 5;` inside `main()`?',
          options: [
            'Sets default x to 5',
            'Compile error: `Pt` is a TYPE name, not a variable!',
            'Prints 5',
            'Valid C99 shorthand'
          ],
          correctIndex: 1,
          hint: 'Check Remember note (1) on Page 6!',
          explanation: 'You must first declare a variable like `Pt p;` and then write `p.x = 5;`.'
        },
        {
          id: 'u5-t3-s1-q3',
          difficulty: 'Difficult',
          question: 'Which Page 6 rule warns against writing `typedef struct { int x; } Pt var1;`?',
          options: [
            'Ints cannot be typedefed',
            'Remember note (2): you cannot define a variable directly alongside a typedef declaration',
            'Pt must be lowercase',
            'Only arrays allow typedef'
          ],
          correctIndex: 1,
          hint: 'Read both "(1)" and "(2)" under Remember that on Page 6!',
          explanation: 'A typedef declaration specifies type alias names only, not variables.'
        }
      ],
      pointsToRemember: [
        'In `typedef struct { ... } TypeName;`, `TypeName` is a TYPE ALIAS, never a variable.',
        'Use `TypeName v1, v2;` cleanly without repeating `struct`.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 3 • STAGE 2: Common `typedef` Mistakes & Both Tag + Alias Style
  // =========================================================================
  {
    id: 'c-u5-t3-s2',
    topicId: 'c-u5-t3',
    unitId: 'c-unit-5',
    courseId: 'c',
    stageNumber: 2,
    title: 'Mastering `typedef` Rules: Alias vs Variable Confusion',
    subtitle: 'Avoid Treating `type_name` Like a Variable & Keep Both Tag + Alias When Needed',
    passingScorePercent: 60,
    xpReward: 110,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Spot the #1 Beginner Mistake With `typedef struct`!',
        scenario:
          'Half of students switching from `struct Book { ... } b1;` to `typedef struct { ... } Book;` accidentally write `Book.pages = 100;` thinking `Book` is a variable! Let us lock in the difference forever.',
        hookQuestion: 'How can ONE struct definition work with BOTH `struct node` AND `Node` alias at the same time?!',
        missionGoal: 'Write `typedef struct Tag { ... } Alias;`, distinguish type aliases from variables, and catch typedef bugs.'
      },
      textbookNotes: {
        sectionRef: 'Unit-5: Structures • Section 5.3 Rules (Page 6)',
        definition:
          'Including an optional tag name (`typedef struct TagName { ... } AliasName;`) enables referencing the struct by `struct TagName` (e.g., self-referential pointers) OR by `AliasName`.',
        keyPoints: [
          'Cannot write `Alias.member = ...` because `Alias` is a type, not an instance.',
          'Cannot mix `typedef` with an instant variable definition (`typedef struct { ... } Type v1;` is invalid).',
          'Best practice: `typedef struct BookTag { ... } Book;` supports both styles.'
        ]
      },
      learningObjectives: [
        'Write hybrid `typedef struct Tag { ... } Alias;` declarations.',
        'Diagnose type-vs-variable syntax errors immediately.'
      ],
      terminology: [
        { term: 'Hybrid Typedef', definition: 'Declaring both a struct tag AND a typedef alias together (`typedef struct Node { ... } Node;`).' }
      ],
      explanation: `### Why Real C Code Often Keeps BOTH Tag + Typedef
\`\`\`c
typedef struct Node {
    int data;
    struct Node *next; // Needs tag 'Node' BEFORE Alias 'Node' finishes!
} Node;
\`\`\`
Notice how inside the braces, \`Node\` after \`}\` hasn't been created yet — so keeping \`struct Node\` right after \`struct\` lets C refer to it cleanly (and prepares you for Linked Lists in Data Structures!).`,
      realLifeExample:
        'Signing a contract with BOTH your official full name (`struct StudentTag`) and nickname (`Student`) so either one identifies you unambiguously!',
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'Why struct Tag Inside {} Beats Tagless Typedef',
        caption: 'The alias after } only exists AFTER the semicolon.',
        steps: [
          { label: 'Line 1: typedef struct SNode {', detail: 'Tag SNode becomes known immediately at {.' },
          { label: 'Line 4: } Node;', detail: 'Alias Node becomes known at `;`.' }
        ]
      },
      gameConfig: {
        mode: 'mistake-finder',
        title: 'Debug the `typedef struct` Code!',
        instructions: 'Spot why each `typedef` snippet fails to compile.',
        challenges: [
          {
            id: 'td-1',
            prompt: 'Why does line 4 fail?',
            code: 'typedef struct {\n    int pages;\n} Book;\nBook.pages = 250;',
            options: ['Missing semicolon', 'Book is a TYPE alias, not a variable — must declare `Book b1; b1.pages = 250;`', 'int pages invalid', 'Missing struct'],
            correctIndex: 1,
            explanation: 'Type names cannot sit before the `.` operator.'
          },
          {
            id: 'td-2',
            prompt: 'Why does GCC reject this declaration?',
            code: 'typedef struct {\n    int x;\n} Pt p1;',
            options: ['x too small', 'Cannot define variable `p1` right inside a typedef declaration!', 'Missing parentheses', 'Capital P invalid'],
            correctIndex: 1,
            explanation: 'Rule 2 (Page 6): typedef defines type names only, not variables.'
          }
        ]
      },
      codeSnippet: `#include <stdio.h>

typedef struct StudentTag {
    int roll;
    float gpa;
} Student;

int main() {
    Student s1 = {101, 9.2f};
    struct StudentTag s2 = {102, 8.8f}; // Both names refer to the exact same type!
    printf("%d (%.1f) & %d (%.1f)\\n", s1.roll, s1.gpa, s2.roll, s2.gpa);
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'typedef struct StudentTag { ... } Student;', explanation: 'Defines BOTH `struct StudentTag` and `Student` as identical types.' },
        { line: 's1 = s2; (if assigned)', explanation: 'Completely compatible because they refer to the SAME structure!' }
      ],
      expectedOutput: '101 (9.2) & 102 (8.8)',
      codingLab: {
        title: 'Fix the Typedef vs Variable Bug',
        challenge:
          'Repair the broken code so `Rect` is a valid `typedef`, declare `Rect r = {6, 4};`, and print `Area: 24`.',
        starterCode: `#include <stdio.h>

typedef struct {
    int w;
    int h;
} Rect;

int main() {
    // Fix the mistake below by declaring variable r of type Rect!
    Rect.w = 6;
    Rect.h = 4;
    printf("Area: %d\\n", Rect.w * Rect.h);
    return 0;
}`,
        expectedOutput: 'Area: 24',
        validationKeywords: ['Rect r', 'r.w * r.h'],
        hints: ['Replace Rect.w / Rect.h with: Rect r = {6, 4}; printf("Area: %d\\n", r.w * r.h);']
      },
      practiceQuestions: [
        {
          id: 'u5-t3-s2-q1',
          difficulty: 'Easy',
          question: 'After `typedef struct { int day; } Day;`, how do you declare a variable `today`?',
          options: ['typedef Day today;', 'Day today;', 'Day.today;', 'int Day today;'],
          correctIndex: 1,
          hint: 'Use `Day` just like `int` or `float`!',
          explanation: 'Day becomes a type name so `Day today;` declares a variable.'
        },
        {
          id: 'u5-t3-s2-q2',
          difficulty: 'Medium',
          question: 'In `typedef struct Stu { int id; } Student;`, are `Student s1;` and `struct Stu s2;` compatible for `s1 = s2;`?',
          options: [
            'No, different type errors',
            'Yes — `Student` is simply an alias for `struct Stu`, so they are identical types!',
            'Only for ints',
            'Compile warning'
          ],
          correctIndex: 1,
          hint: 'Does typedef invent a separate type or an alias to the same one?',
          explanation: 'typedef merely aliases `struct Stu` as `Student`, so both names represent the exact same type.'
        },
        {
          id: 'u5-t3-s2-q3',
          difficulty: 'Difficult',
          question: 'Why did PDF Page 6 say "we cannot define a variable with typedef declaration"?',
          options: [
            'Because typedef only works inside main()',
            'Because any identifier before `;` in a typedef names a TYPE alias, not a variable instance in RAM',
            'Because C lacks structs',
            'Because variables must be global'
          ],
          correctIndex: 1,
          hint: 'Check what identifier sits right after `}` when `typedef` leads the statement.',
          explanation: 'Writing `typedef` shifts the grammar slot after `}` from variable names to type-alias names.'
        }
      ],
      pointsToRemember: [
        'Never treat a `typedef` alias name like a variable (`Alias.field` is a compile error!).',
        '`typedef struct Tag { ... } Alias;` gives you BOTH reusable names cleanly.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 3 • STAGE 3: Nested Structures (Struct Inside Struct)
  // =========================================================================
  {
    id: 'c-u5-t3-s3',
    topicId: 'c-u5-t3',
    unitId: 'c-unit-5',
    courseId: 'c',
    stageNumber: 3,
    title: 'Nested Structures: Putting `Date` Inside `Employee`',
    subtitle: 'Chain Two Dots (`emp.doj.year`) Cleanly for Clean Hierarchical Records',
    passingScorePercent: 60,
    xpReward: 115,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Why Rewrite `day, month, year` Inside Every Single Structure?!',
        scenario:
          'You already defined `Date` (`day, month, year`)! Instead of copy-pasting those 3 lines inside `Student`, `Employee`, and `Book`, simply place a `Date` member **inside** `Employee`!',
        hookQuestion: 'If `Employee e;` contains `Date doj;`, how many dots do you need to read the joining year: `e.year` or `e.doj.year`?!',
        missionGoal: 'Nest one structure type inside another and access nested members cleanly using chained dot operators.'
      },
      textbookNotes: {
        sectionRef: 'Unit-5: Structures • Composition & Nested Structures',
        definition:
          'A structure variable of one type (e.g., `Date`) can be declared as a member inside another structure (`Employee`); nested fields are accessed by chaining `.`: `outer.inner.field`.',
        keyPoints: [
          'Define the inner struct (`Date`) BEFORE the outer struct (`Employee`) uses it!',
          'Initialize nested structs using nested curly braces: `{"Riya", {12, 8, 2024}}`.',
          'Access deepest fields left-to-right: `emp.doj.year`.'
        ]
      },
      learningObjectives: [
        'Compose reusable structures like Date or Address inside larger records.',
        'Trace chained dot access (`outer.inner.member`) and nested brace initialization.'
      ],
      terminology: [
        { term: 'Nested Structure', definition: 'A structure that contains another structure variable as one of its members.' },
        { term: 'Chained Dot Access', definition: 'Stepping down nested members left-to-right (e.g., `e.doj.month`).' }
      ],
      explanation: `### Building Blocks Composition
\`\`\`c
typedef struct {
    int day, month, year;
} Date;

typedef struct {
    char name[20];
    Date doj; // Nested struct!
} Employee;
\`\`\`
Inside \`main()\`:
\`Employee e = {"Neha", {15, 6, 2025}};\`
Read her joining year with **two dots**: \`e.doj.year\`!`,
      realLifeExample:
        'Like opening your "Work Folder" (`e`), opening the "Joining Date" subfolder (`.doj`), and reading the Year sheet (`.year`)!',
      visualDemo: {
        visualType: 'memory-boxes',
        title: 'Inside `Employee e = {"Neha", {15, 6, 2025}}`',
        caption: 'Follow the dots outer -> inner -> leaf field.',
        steps: [
          { label: 'e.name', detail: '"Neha"' },
          { label: 'e.doj', detail: 'Whole inner Date struct {15, 6, 2025}' },
          { label: 'e.doj.day / .month / .year', detail: '15 / 6 / 2025 via two dots!' }
        ]
      },
      gameConfig: {
        mode: 'predict-output',
        title: 'Nested Dot Chain Tracer',
        instructions: 'Follow chained dots carefully to predict the printed output!',
        challenges: [
          {
            id: 'ns-1',
            prompt: 'What gets printed here?',
            code: 'typedef struct { int d, m, y; } Date;\ntypedef struct { char n[10]; Date dob; } Stu;\nStu s = {"Om", {5, 11, 2006}};\nprintf("%d/%d", s.dob.d, s.dob.y);',
            options: ['5/11', '5/2006', '11/2006', 'Compile error'],
            correctIndex: 1,
            explanation: 's.dob.d is 5 and s.dob.y is 2006 -> "5/2006".'
          },
          {
            id: 'ns-2',
            prompt: 'Can `Date today = s.dob;` copy the nested Date out into a standalone Date variable?',
            code: 'Date today = s.dob;',
            options: ['No, nested structs cannot copy', 'Yes! s.dob has type Date, so whole-struct copy works!', 'Copies only day', 'Compile error'],
            correctIndex: 1,
            explanation: 'Since s.dob IS a Date struct, assigning it to Date today copies all 3 ints at once!'
          }
        ]
      },
      codeSnippet: `#include <stdio.h>

typedef struct {
    int day, month, year;
} Date;

typedef struct {
    char name[20];
    Date doj;
} Employee;

int main() {
    Employee e = {"Neha", {15, 6, 2025}};
    printf("%s joined on %02d-%02d-%d\\n",
           e.name, e.doj.day, e.doj.month, e.doj.year);
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'Date doj;', explanation: 'Embeds a complete Date struct inside Employee.' },
        { line: 'e.doj.day', explanation: 'Steps into doj inside e, then reads day.' }
      ],
      expectedOutput: 'Neha joined on 15-06-2025',
      codingLab: {
        title: 'Nest `struct Address` Inside `struct Customer` (Page 1)',
        challenge:
          'Define `Address` (`doorNo`, `city[20]`) nested inside `Customer` (`name[20]`, `Address addr`), create `c = {"Raj", {42, "Surat"}}`, and print `Raj @ #42, Surat`.',
        starterCode: `#include <stdio.h>

typedef struct {
    int doorNo;
    char city[20];
} Address;

// Define typedef struct Customer with char name[20] and Address addr

int main() {
    Customer c = {"Raj", {42, "Surat"}};
    printf("%s @ #%d, %s\\n", c.name, c.addr.doorNo, c.addr.city);
    return 0;
}`,
        expectedOutput: 'Raj @ #42, Surat',
        validationKeywords: ['Address addr;', '} Customer;'],
        hints: ['typedef struct { char name[20]; Address addr; } Customer;']
      },
      practiceQuestions: [
        {
          id: 'u5-t3-s3-q1',
          difficulty: 'Easy',
          question: 'How do you access `year` inside `Employee e` which has member `Date doj`?',
          options: ['e.year', 'e->doj->year', 'e.doj.year', 'doj.e.year'],
          correctIndex: 2,
          hint: 'Outer variable -> inner member -> deepest member.',
          explanation: 'Chain the dot operator from outermost to innermost: e.doj.year.'
        },
        {
          id: 'u5-t3-s3-q2',
          difficulty: 'Medium',
          question: 'Which order MUST definitions follow when `Student` contains `Date dob`?',
          options: [
            'Student first, Date after main()',
            'Date must be defined BEFORE Student uses it as a member',
            'Any order works without forward declaration',
            'Must sit inside main()'
          ],
          correctIndex: 1,
          hint: 'Compiler must know sizeof(Date) before laying out Student!',
          explanation: 'C compilers parse top-to-bottom and need Date defined before Student embeds a Date field.'
        },
        {
          id: 'u5-t3-s3-q3',
          difficulty: 'Difficult',
          question: 'Can a structure contain an instance of ITSELF directly (`struct Node { struct Node next; };`)?',
          options: [
            'Yes, infinitely deep',
            'NO — infinite size error! Only a pointer (`struct Node *next;`) to itself is legal',
            'Yes if typedef is used',
            'Only up to 3 levels'
          ],
          correctIndex: 1,
          hint: 'If a box contains an identical full-sized box inside itself forever, how big would sizeof() be?!',
          explanation: 'A struct cannot directly embed itself by value (infinite recursion); pointers have known fixed size.'
        }
      ],
      pointsToRemember: [
        'Define inner struct (`Date`) before outer struct (`Employee`).',
        'Use nested `{ ... }` braces and chained dots (`e.doj.year`).'
      ]
    }
  },

  // =========================================================================
  // TOPIC 3 • STAGE 4: Complex Numbers Using Structures (Page 6)
  // =========================================================================
  {
    id: 'c-u5-t3-s4',
    topicId: 'c-u5-t3',
    unitId: 'c-unit-5',
    courseId: 'c',
    stageNumber: 4,
    title: 'Realizing Complex Numbers with Structures (Page 6)',
    subtitle: 'Represent `a + bi` (`double real; double img;`) Cleanly in C & Spot PDF Typos',
    passingScorePercent: 60,
    xpReward: 110,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'C Has No Built-In `complex` Keyword in Old Specs — Structures Build It in 4 Lines!',
        scenario:
          'Page 6 shows how math & engineering programs realize a complex number (`real + img * i`) cleanly using a structure with `double real;` and `double img;`.',
        hookQuestion: 'Look closely at Page 6 of the PDF notes — there are TWO classic typos in `struct complex` (`/*.../` and missing `;`). Can you catch both?!',
        missionGoal: 'Model mathematical pairs like Complex numbers cleanly with structs and print `a + bi` cleanly.'
      },
      textbookNotes: {
        sectionRef: 'Unit-5: Structures • Complex Numbers Example (Page 6)',
        definition:
          'A complex number `z = x + yi` packs two floating-point parts (`double real; double img;`) inside a single `struct complex` (or `typedef struct ... Complex;`).',
        keyPoints: [
          'Two `double` fields hold real & imaginary coefficients at full precision.',
          'Print cleanly with `printf("%.2lf + %.2lfi\\n", c.real, c.img);`.',
          'PDF Typo Alert (Page 6): note misses closing `*` in `/*.../` and omits `;` right after `}` before `struct complex add(...)`!'
        ]
      },
      learningObjectives: [
        'Define and format Complex number structs in C.',
        'Catch unclosed block comments and missing struct semicolons.'
      ],
      terminology: [
        { term: 'Complex Real & Img', definition: 'Two independent double fields representing real and imaginary components of `a + bi`.' }
      ],
      explanation: `### Page 6 Code Cleaned Up for Modern GCC
\`\`\`c
struct complex { /* Declaring complex number datatype */
    double real; /* Real part */
    double img;  /* Imaginary part */
};               /* Don't forget the semicolon! */
\`\`\`
Remember: block comments start with \`/*\` and MUST end with \`*/\` (not just \`/\`!), otherwise C swallows your code as part of the comment!`,
      realLifeExample:
        'Physics, AC circuits, and 2D game physics represent every 2D vector `(x, y)` or complex wave `(real, img)` in one tiny 16-byte struct!',
      visualDemo: {
        visualType: 'memory-boxes',
        title: 'Inside `struct complex c = {3.5, -2.0};`',
        caption: 'Two 8-byte double fields stored sequentially.',
        steps: [
          { label: 'c.real (double)', detail: '3.50' },
          { label: 'c.img (double)', detail: '-2.00' }
        ]
      },
      gameConfig: {
        mode: 'mistake-finder',
        title: 'Catch the Page 6 PDF Typos!',
        instructions: 'Inspect the exact snippet from PDF Page 6 and spot every bug!',
        challenges: [
          {
            id: 'cx-1',
            prompt: 'Bug #1 in the PDF comment on Page 6:',
            code: 'struct complex /*Declaring complex datatype/\n{\n    double real;\n};',
            options: ['double invalid', 'Comment ends with `/` instead of `*/`, swallowing lines below it!', 'complex reserved keyword', 'Needs float'],
            correctIndex: 1,
            explanation: 'C block comments must close with `*/`, never a lone `/`.'
          },
          {
            id: 'cx-2',
            prompt: 'Bug #2 right after `double img;` closing brace on Page 6:',
            code: 'struct complex {\n    double real;\n    double img;\n}\nstruct complex add(...) {}',
            options: ['Missing semicolon `;` after closing `}` of struct complex!', 'Cannot have 2 doubles', 'add needs int', 'Missing void'],
            correctIndex: 0,
            explanation: 'Missing `;` causes `struct complex` return type below to fail compilation.'
          }
        ]
      },
      codeSnippet: `#include <stdio.h>

struct complex {
    double real;
    double img;
};

int main() {
    struct complex z1 = {4.5, 2.5};
    printf("z1 = %.1f + %.1fi\\n", z1.real, z1.img);
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'double real; double img;', explanation: 'Holds real and imaginary components at double precision.' }
      ],
      expectedOutput: 'z1 = 4.5 + 2.5i',
      codingLab: {
        title: 'Represent & Compute Magnitude Squared of a Complex Number',
        challenge:
          'Using `struct complex { double real; double img; };`, initialize `z = {3.0, 4.0}`, compute `mag2 = z.real * z.real + z.img * z.img`, and print `3.0 + 4.0i -> |z|^2 = 25.0`.',
        starterCode: `#include <stdio.h>

struct complex {
    double real;
    double img;
};

int main() {
    struct complex z = {3.0, 4.0};
    // Compute mag2 = z.real*z.real + z.img*z.img

    printf("%.1f + %.1fi -> |z|^2 = %.1f\\n", z.real, z.img, mag2);
    return 0;
}`,
        expectedOutput: '3.0 + 4.0i -> |z|^2 = 25.0',
        validationKeywords: ['z.real', 'z.img'],
        hints: ['double mag2 = z.real * z.real + z.img * z.img;']
      },
      practiceQuestions: [
        {
          id: 'u5-t3-s4-q1',
          difficulty: 'Easy',
          question: 'Which members define `struct complex` on Page 6?',
          options: ['int real, img;', 'double real; double img;', 'char real[10];', 'float x, y, z;'],
          correctIndex: 1,
          hint: 'Check Page 6 code snippet!',
          explanation: 'Page 6 declares `double real; double img;`.'
        },
        {
          id: 'u5-t3-s4-q2',
          difficulty: 'Medium',
          question: 'Which two typos appear in the Page 6 `struct complex` listing?',
          options: [
            'Wrong math formula',
            'Unclosed `/*.../` comment and missing `;` after closing `}`',
            'Missing main only',
            'float instead of int'
          ],
          correctIndex: 1,
          hint: 'Look closely at line 1 comment and the closing brace on Page 6.',
          explanation: 'Comments end with `*/` and struct templates end with `;`.'
        },
        {
          id: 'u5-t3-s4-q3',
          difficulty: 'Difficult',
          question: 'Why does C allow writing `double real, img;` on one line inside a struct?',
          options: [
            'Only 2 variables allowed',
            'Members of the same type can share a comma-separated list, just like regular declarations',
            'Creates an array',
            'Combines them into 1 byte'
          ],
          correctIndex: 1,
          hint: 'Regular C variable syntax applies inside struct bodies too.',
          explanation: 'Either separate lines or `double real, img;` declare two distinct double fields.'
        }
      ],
      pointsToRemember: [
        'Use `double real; double img;` to build Complex numbers in C.',
        'Always close `/* ... */` comments and end templates with `;`.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 3 • STAGE 5: Passing & Returning Whole Structs in Functions (Pages 6–7)
  // =========================================================================
  {
    id: 'c-u5-t3-s5',
    topicId: 'c-u5-t3',
    unitId: 'c-unit-5',
    courseId: 'c',
    stageNumber: 5,
    title: 'Passing & Returning Whole Structures in Functions (`add(c1, c2)`)',
    subtitle: 'Understand Call-by-Value Copying & Returning `struct complex c3` Cleanly (Pages 6–7)',
    passingScorePercent: 60,
    xpReward: 120,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'A C Function Normally Returns Just ONE Value — Structs Let You Return TWO or MORE!',
        scenario:
          'How does `add(c1, c2)` on Pages 6–7 return BOTH the sum `real` AND `img` parts at once?! By setting the function return type to `struct complex` and returning `c3`!',
        hookQuestion: 'When `c1` is passed to `add(struct complex c1, struct complex c2)`, does modifying `c1.real = 0` inside `add` erase the caller\'s `c1` in `main()`?!',
        missionGoal: 'Pass structs to functions, return structs by value, and know when call-by-value protects caller data.'
      },
      textbookNotes: {
        sectionRef: 'Unit-5: Structures • Complex Add Function (Pages 6–7)',
        definition:
          'Unlike arrays (which pass as pointers), whole structures in C pass and return **by value**: the function receives its own private copy of all members and can return a whole new struct via `return c3;`.',
        keyPoints: [
          'Return type & parameter types match the struct (`struct complex add(struct complex c1, struct complex c2)`).',
          'Inside `add`: compute `c3.real = c1.real + c2.real; c3.img = c1.img + c2.img; return c3;`.',
          'Call by value: changing `c1.real` inside `add()` does NOT change the caller\'s struct in `main()`!'
        ]
      },
      learningObjectives: [
        'Write functions taking and returning whole structures.',
        'Predict call-by-value isolation on struct parameters.'
      ],
      terminology: [
        { term: 'Pass Struct by Value', definition: 'Passing a full copy of a structure variable to a function parameter.' },
        { term: 'Return Struct by Value', definition: 'Returning a composite bundle of multiple values cleanly using `return c3;`.' }
      ],
      explanation: `### Why Structs Unlock Multi-Value Function Returns!
In Page 6–7:
\`\`\`c
struct complex add(struct complex c1, struct complex c2) {
    struct complex c3;
    c3.real = c1.real + c2.real;
    c3.img  = c1.img  + c2.img;
    return c3;
}
\`\`\`
Notice BOTH **\`real\`** and **\`img\`** travel cleanly back to \`main()\` inside \`c3\`! Also note: Page 6 prints \`c3.real = cl.real + ...\` using typo \`cl\` (lowercase L) instead of \`c1\` (digit 1) — always match parameter name \`c1\`!`,
      realLifeExample:
        'A kitchen blender takes two fruit bowls (`c1`, `c2`), creates a brand new mixed cup (`c3`), and hands back `c3` cleanly!',
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'Tracing `sum = add(a, b)`',
        caption: 'Copies a & b into add(), builds c3, returns copy back to main().',
        steps: [
          { label: 'Call add({2.5, 3.0}, {1.5, 4.5})', detail: 'c1 gets {2.5, 3.0}; c2 gets {1.5, 4.5}.' },
          { label: 'Inside add()', detail: 'c3.real = 4.0; c3.img = 7.5;' },
          { label: 'return c3;', detail: 'Returns {4.0, 7.5} directly into main\'s `sum`!' }
        ]
      },
      gameConfig: {
        mode: 'predict-output',
        title: 'Struct Pass-by-Value Output Predictor',
        instructions: 'Remember: normal struct arguments pass a COPY by value!',
        challenges: [
          {
            id: 'fn-1',
            prompt: 'Does `bump(p)` change `main`\'s `a.real`?',
            code: 'typedef struct { double real; } C;\nvoid bump(C x) { x.real = 99; }\nint main() { C a = {5}; bump(a); printf("%.0f", a.real); }',
            options: ['99', '5', '0', 'Compile error'],
            correctIndex: 1,
            explanation: 'Structs pass BY VALUE! `x` in `bump` is a temporary copy, so `a.real` remains 5.'
          },
          {
            id: 'fn-2',
            prompt: 'What does `add({1, 2}, {3, 4}).img` print?',
            code: 'Complex s = add(a, b);\nprintf("%.0f", s.img);',
            options: ['4', '6', '2', '3'],
            correctIndex: 1,
            explanation: 'c3.img = 2 + 4 = 6.'
          }
        ]
      },
      codeSnippet: `#include <stdio.h>

typedef struct {
    double real;
    double img;
} Complex;

Complex add(Complex c1, Complex c2) {
    Complex c3;
    c3.real = c1.real + c2.real;
    c3.img = c1.img + c2.img;
    return c3;
}

int main() {
    Complex a = {2.5, 3.0}, b = {1.5, 4.5};
    Complex res = add(a, b);
    printf("Sum = %.1f + %.1fi\\n", res.real, res.img);
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'Complex add(Complex c1, Complex c2)', explanation: 'Accepts two Complex structs and returns one Complex struct.' },
        { line: 'return c3;', explanation: 'Hands the combined result {4.0, 7.5} back to main().' }
      ],
      expectedOutput: 'Sum = 4.0 + 7.5i',
      codingLab: {
        title: 'Write `add(Complex c1, Complex c2)` and `sub(Complex c1, Complex c2)`',
        challenge:
          'Complete `add()` and subtract `sub()` (`c1.real - c2.real`, `c1.img - c2.img`) for `a = {5.0, 7.0}`, `b = {2.0, 3.0}` -> print `Add: 7.0+10.0i | Sub: 3.0+4.0i`.',
        starterCode: `#include <stdio.h>

typedef struct { double real; double img; } Complex;

Complex add(Complex c1, Complex c2) {
    Complex c3 = {c1.real + c2.real, c1.img + c2.img};
    return c3;
}

// Implement Complex sub(Complex c1, Complex c2)

int main() {
    Complex a = {5.0, 7.0}, b = {2.0, 3.0};
    Complex s = add(a, b);
    Complex d = sub(a, b);
    printf("Add: %.1f+%.1fi | Sub: %.1f+%.1fi\\n", s.real, s.img, d.real, d.img);
    return 0;
}`,
        expectedOutput: 'Add: 7.0+10.0i | Sub: 3.0+4.0i',
        validationKeywords: ['Complex sub', 'c1.real - c2.real', 'return'],
        hints: ['Complex sub(Complex c1, Complex c2) { Complex d = {c1.real - c2.real, c1.img - c2.img}; return d; }']
      },
      practiceQuestions: [
        {
          id: 'u5-t3-s5-q1',
          difficulty: 'Easy',
          question: 'Can a C function return a whole structure (`return c3;`) directly?',
          options: [
            'No, C functions only return int',
            'Yes — returning a struct sends back multiple values bundled cleanly',
            'Only global structs',
            'Requires array wrappers'
          ],
          correctIndex: 1,
          hint: 'See `add()` return statement on Page 7 (`return(c3);`).',
          explanation: 'C supports returning structure variables directly by value.'
        },
        {
          id: 'u5-t3-s5-q2',
          difficulty: 'Medium',
          question: 'When `struct Pt p` is passed to `void f(struct Pt q)`, how are changes to `q.x` handled?',
          options: [
            'Always changes p.x in caller',
            'Changes only local copy q.x — caller p.x is unchanged (pass by value)',
            'Causes runtime crash',
            'Clears both to 0'
          ],
          correctIndex: 1,
          hint: 'Does a struct decay into a pointer like an array, or copy by value like an int?',
          explanation: 'Unlike arrays, structures pass by value as full copies.'
        },
        {
          id: 'u5-t3-s5-q3',
          difficulty: 'Difficult',
          question: 'Unlike arrays, passing a struct containing `char name[20]` by value copies:',
          options: [
            'Only the address of name',
            'The entire struct INCLUDING all 20 characters inside `name[20]`!',
            'Nothing — compile error',
            'Only the first char'
          ],
          correctIndex: 1,
          hint: 'Arrays alone decay to pointers, EXCEPT when wrapped inside a struct passed by value!',
          explanation: 'Wrapping an array inside a struct causes pass/return/assign-by-value to copy the whole array.'
        }
      ],
      pointsToRemember: [
        'Structs pass and return by value (`return c3;` bundles multiple fields cleanly!).',
        'Unlike standalone arrays, structs do NOT decay into pointers when passed to functions.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 3 • STAGE 6: Topic 3 Lab — Typedef + Complex + Helper Functions
  // =========================================================================
  {
    id: 'c-u5-t3-s6',
    topicId: 'c-u5-t3',
    unitId: 'c-unit-5',
    courseId: 'c',
    stageNumber: 6,
    title: 'Topic 3 Lab: Complex Number Toolkit Using `typedef` & Functions',
    subtitle: 'Build `Complex` Addition & Scalar Multiplication Returning Whole Structs',
    passingScorePercent: 60,
    xpReward: 125,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Combine Everything from Topic 3 Into One Clean C Toolkit!',
        scenario:
          'You now command `typedef struct`, nested composition, and passing/returning structs from functions! Build a mini `Complex` math module implementing `add()` and `multiply()` (`(a+bi)(c+di) = (ac-bd) + (ad+bc)i`).',
        hookQuestion: 'In `(2 + 3i) * (4 + 5i)`, why does `i * i = -1` turn the real part into `2*4 - 3*5 = -7`?!',
        missionGoal: 'Write and run a multi-function `typedef struct` Complex calculator cleanly.'
      },
      textbookNotes: {
        sectionRef: 'Unit-5: Structures • Section 5.3 Synthesis Lab (Pages 5–7)',
        definition:
          '`typedef` + function struct returns let complex custom types behave cleanly like native types (`Complex res = mul(a, b);`).',
        keyPoints: [
          '`Complex mul(Complex a, Complex b)` computes `real = a.real*b.real - a.img*b.img` and `img = a.real*b.img + a.img*b.real`.',
          'Returning structs cleanly eliminates pointer boilerplate for small records.'
        ]
      },
      learningObjectives: [
        'Implement multiple algebraic helper functions over a typedef struct.',
        'Trace complex multiplication formulas step by step.'
      ],
      terminology: [
        { term: 'Value Semantics', definition: 'Data types copied/returned directly by value like Complex or Point.' }
      ],
      explanation: `### Complex Multiplication Formula
For \`a = 2 + 3i\` and \`b = 4 + 5i\`:
- \`r.real = 2*4 - 3*5 = 8 - 15 = -7\`
- \`r.img  = 2*5 + 3*4 = 10 + 12 = 22\`
Result: **\`-7.0 + 22.0i\`**!`,
      realLifeExample:
        'Electrical AC impedance calculators multiply complex voltage & current phasors using this exact 4-line struct helper!',
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'mul({2, 3}, {4, 5})',
        caption: 'Applies (ac - bd) and (ad + bc) inside one struct return.',
        steps: [
          { label: 'real = 2*4 - 3*5', detail: '-7.0' },
          { label: 'img = 2*5 + 3*4', detail: '22.0 -> returns {-7.0, 22.0}' }
        ]
      },
      gameConfig: {
        mode: 'sequence',
        title: 'Order Steps Inside `Complex add(Complex c1, Complex c2)`',
        instructions: 'Order the statements of the Page 6–7 add function cleanly.',
        sequenceItems: [
          { id: 'c1', label: 'Complex c3;', detail: 'Declare local result structure' },
          { id: 'c2', label: 'c3.real = c1.real + c2.real;', detail: 'Add real components' },
          { id: 'c3', label: 'c3.img = c1.img + c2.img;', detail: 'Add imaginary components' },
          { id: 'c4', label: 'return c3;', detail: 'Return complete structure to caller' }
        ]
      },
      codeSnippet: `#include <stdio.h>

typedef struct {
    double real;
    double img;
} Complex;

Complex mul(Complex a, Complex b) {
    Complex c;
    c.real = a.real * b.real - a.img * b.img;
    c.img  = a.real * b.img  + a.img * b.real;
    return c;
}

int main() {
    Complex x = {2.0, 3.0}, y = {4.0, 5.0};
    Complex p = mul(x, y);
    printf("Product: %.1f + %.1fi\\n", p.real, p.img);
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'a.real * b.real - a.img * b.img', explanation: 'Uses i^2 = -1 for real component.' },
        { line: 'return c;', explanation: 'Returns both double fields cleanly in one return statement.' }
      ],
      expectedOutput: 'Product: -7.0 + 22.0i',
      codingLab: {
        title: 'Write `Complex mul(Complex a, Complex b)`',
        challenge:
          'Implement `mul(Complex a, Complex b)` so multiplying `{1.0, 2.0}` and `{3.0, 4.0}` outputs `Product: -5.0 + 10.0i`.',
        starterCode: `#include <stdio.h>

typedef struct { double real; double img; } Complex;

// Write Complex mul(Complex a, Complex b) returning {ac - bd, ad + bc}

int main() {
    Complex x = {1.0, 2.0}, y = {3.0, 4.0};
    Complex p = mul(x, y);
    printf("Product: %.1f + %.1fi\\n", p.real, p.img);
    return 0;
}`,
        expectedOutput: 'Product: -5.0 + 10.0i',
        validationKeywords: ['Complex mul', 'a.real * b.real', 'return'],
        hints: ['Complex mul(Complex a, Complex b) { Complex c = {a.real * b.real - a.img * b.img, a.real * b.img + a.img * b.real}; return c; }']
      },
      practiceQuestions: [
        {
          id: 'u5-t3-s6-q1',
          difficulty: 'Easy',
          question: 'When `typedef struct { double real, img; } Complex;` is defined above `main()`, how do you declare its parameters?',
          options: [
            '(struct Complex c1, struct Complex c2)',
            '(Complex c1, Complex c2)',
            '(typedef Complex c1)',
            '(int c1)'
          ],
          correctIndex: 1,
          hint: 'Complex is already a full type alias!',
          explanation: 'Use the typedef name directly without `struct` in front.'
        },
        {
          id: 'u5-t3-s6-q2',
          difficulty: 'Medium',
          question: 'For `{1, 2} * {3, 4}`, what are `real` and `img`?',
          options: ['3 and 8', '-5 and 10', '11 and -2', '4 and 6'],
          correctIndex: 1,
          hint: 'real = 1*3 - 2*4 = -5; img = 1*4 + 2*3 = 10!',
          explanation: '1*3 - 2*4 = -5 and 1*4 + 2*3 = 10.'
        },
        {
          id: 'u5-t3-s6-q3',
          difficulty: 'Difficult',
          question: 'Why must `typedef struct { ... } Complex;` appear BEFORE functions that use `Complex` in their signatures?',
          options: [
            'Styling preference only',
            'Compiler parses top-to-bottom and must know `Complex` before reading parameter/return types!',
            'Forbids global scope',
            'Needs #define'
          ],
          correctIndex: 1,
          hint: 'Think of C single-pass / top-down parsing.',
          explanation: 'Every type must be declared before a function header references it.'
        }
      ],
      pointsToRemember: [
        'Use `typedef` structs cleanly as both parameter types and return types.',
        'Declare `typedef struct` above functions that reference the type.'
      ]
    }
  }
];
