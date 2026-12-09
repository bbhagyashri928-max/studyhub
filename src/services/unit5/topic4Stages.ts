import { Stage } from '@/types';

const NOW = '2026-12-09T00:00:00Z';

export const topic4Stages: Stage[] = [
  // =========================================================================
  // TOPIC 4 • STAGE 1: The Dot Operator (Member / Period Operator) (Page 7)
  // =========================================================================
  {
    id: 'c-u5-t4-s1',
    topicId: 'c-u5-t4',
    unitId: 'c-unit-5',
    courseId: 'c',
    stageNumber: 1,
    title: 'Referencing Members with the Dot Operator (`.`)',
    subtitle: 'Why `price` Alone Has No Meaning & How `book1.price` Connects Variable + Field (Section 5.4)',
    passingScorePercent: 60,
    xpReward: 105,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Whose `price` Are You Talking About — `book1` or `book2`?!',
        scenario:
          'Imagine shouting `"Tell me the title!"` in a library holding 500 books — nobody knows which book you mean! In C, saying `title` alone means nothing (Page 7); connecting `book1` + `.` + `title` creates `book1.title`!',
        hookQuestion: 'What are the THREE textbook names for the `.` operator in Section 5.4 (Page 7)?!',
        missionGoal: 'Use the dot / member / period operator `.` cleanly to read and modify individual structure members.'
      },
      textbookNotes: {
        sectionRef: 'Unit-5: Structures • Section 5.4 Referencing Structure Members (Page 7)',
        definition:
          'The link between a structure variable and a member is established using the `.` operator — called the **member operator**, **dot operator**, or **period operator**.',
        keyPoints: [
          'Syntax: `struct_variable.member_name` (e.g., `book1.price`).',
          'Once connected with `.`, `book1.price` behaves identically to any normal `float` variable!',
          'You can assign, add, compare, or print `book1.price` anywhere an ordinary float works.'
        ]
      },
      learningObjectives: [
        'Recall all 3 names for the `.` operator (member, dot, period operator).',
        'Access and treat structure member expressions just like regular variables.'
      ],
      terminology: [
        { term: 'Dot Operator (.)', definition: 'Also called member operator or period operator — accesses a field on a struct variable.' }
      ],
      explanation: `### Why \`book1.price\` Works Like an Ordinary Float
- \`price\` alone -> **meaningless** (not a variable in scope!).
- \`book1.price\` -> looks up the \`book1\` block in RAM, jumps to the \`price\` compartment, and acts just like an ordinary \`float\`!
You can write:
- \`book1.price = 120.50;\`
- \`book1.price *= 0.90;\` *(10% discount!)*
- \`printf("%.2f", book1.price);\``,
      realLifeExample:
        'Writing `"book1.title"` is like saying `"Book #1\'s Title"` or `"House #4\'s Doorbell"` — you always name the owner BEFORE the dot and the part AFTER the dot!',
      visualDemo: {
        visualType: 'memory-boxes',
        title: 'Connecting Variable + Member via Dot (.)',
        caption: 'Owner on LEFT of dot, field compartment on RIGHT.',
        steps: [
          { label: 'book1', detail: 'Whole structure variable holding title, author, pages, price' },
          { label: 'book1.price', detail: 'Points specifically to book1\'s float compartment (120.50)' }
        ]
      },
      gameConfig: {
        mode: 'matching',
        title: 'Dot Operator Mastery (Page 7)',
        instructions: 'Match each C concept with its accurate meaning.',
        pairs: [
          { id: 'do1', left: 'Three names for `.`', right: 'Member / Dot / Period operator', explanation: 'Section 5.4 lists all three terms.' },
          { id: 'do2', left: 'Writing `pages = 250;` directly', right: 'Error — member must link to a variable', explanation: 'Must specify whose pages: e.g., book1.pages = 250;.' },
          { id: 'do3', left: 'Expression `book1.price`', right: 'Acts just like an ordinary float variable', explanation: 'Supports =, +=, printf, arithmetic, etc.' },
          { id: 'do4', left: 'Left side vs Right side of `.`', right: 'variable.member', explanation: 'Always put instance variable before dot and member field after dot.' }
        ]
      },
      codeSnippet: `#include <stdio.h>

struct book_bank {
    char title[20];
    int pages;
    float price;
};

int main() {
    struct book_bank book1 = {"BASIC", 250, 120.50f};
    book1.price = book1.price - 20.50f; // 20.50 discount!
    printf("%s -> %d pages, Discounted: %.2f\\n",
           book1.title, book1.pages, book1.price);
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'book1.price = book1.price - 20.50f;', explanation: 'Reads and updates float member via `.` operator.' }
      ],
      expectedOutput: 'BASIC -> 250 pages, Discounted: 100.00',
      codingLab: {
        title: 'Apply a 10% Discount Using `.price`',
        challenge:
          'Starting from `struct book_bank b = {"C Guide", 300, 200.00f};`, reduce `b.price` by `10%` (`b.price = b.price * 0.90f;`) and print `C Guide: 180.00`.',
        starterCode: `#include <stdio.h>

struct book_bank { char title[20]; int pages; float price; };

int main() {
    struct book_bank b = {"C Guide", 300, 200.00f};
    // Reduce b.price by 10%

    printf("%s: %.2f\\n", b.title, b.price);
    return 0;
}`,
        expectedOutput: 'C Guide: 180.00',
        validationKeywords: ['b.price', '0.9'],
        hints: ['b.price = b.price * 0.90f;']
      },
      practiceQuestions: [
        {
          id: 'u5-t4-s1-q1',
          difficulty: 'Easy',
          question: 'Section 5.4 gives three names for `.` — which of these is NOT one of them?',
          options: ['Dot operator', 'Member operator', 'Period operator', 'Subscript operator'],
          correctIndex: 3,
          hint: 'Subscript operator is `[ ]` used for arrays!',
          explanation: '`.` is called the member, dot, or period operator.'
        },
        {
          id: 'u5-t4-s1-q2',
          difficulty: 'Medium',
          question: 'Which expression correctly updates `pages` of structure variable `book3` to 300?',
          options: ['pages.book3 = 300;', 'book3->pages = 300;', 'book3.pages = 300;', 'book3[pages] = 300;'],
          correctIndex: 2,
          hint: 'Use `var.member` for direct struct variables (`->` is for pointers in later topics).',
          explanation: 'Direct structure variables always use the dot `.` operator.'
        },
        {
          id: 'u5-t4-s1-q3',
          difficulty: 'Difficult',
          question: 'Why does Page 7 state "title has no meaning whereas `book3.title` has a meaning"?',
          options: [
            'Because title is a C keyword',
            'Because member names exist only inside structure instances; `.` binds the field to a specific variable',
            'Because strings need <string.h>',
            'Because printf ignores title'
          ],
          correctIndex: 1,
          hint: 'Multiple book variables each have their own title field!',
          explanation: 'Without a structure variable, a member name alone does not identify any RAM variable.'
        }
      ],
      pointsToRemember: [
        'Connect variable and member via `.` (`var.member`), known as dot / member / period operator.',
        '`var.member` behaves identically to an ordinary variable of that member\'s type.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 4 • STAGE 2: Assigning Values (`strcpy` for strings vs `=` for numbers)
  // =========================================================================
  {
    id: 'c-u5-t4-s2',
    topicId: 'c-u5-t4',
    unitId: 'c-unit-5',
    courseId: 'c',
    stageNumber: 2,
    title: 'Assigning Members Later: `strcpy()` for Strings vs `=` for Numbers',
    subtitle: 'Why `book1.title = "BASIC"` Fails to Compile After Declaration (Page 7)',
    passingScorePercent: 60,
    xpReward: 110,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Why Did `struct book_bank b1 = {"BASIC", ...}` Work, Yet `b1.title = "BASIC";` Crashes the Compiler?!',
        scenario:
          'Look closely at Page 7! When initializing ALL fields at declaration (`{"BASIC", ...}`), `"BASIC"` fits right inside braces. **AFTER** declaration, `b1.title` is a `char[20]` array — so `b1.title = "BASIC";` FAILS! Page 7 uses `strcpy(book1.title, "BASIC");`!',
        hookQuestion: 'Which TWO members of `book1` on Page 7 need `strcpy()` instead of `=` when assigned individually?!',
        missionGoal: 'Assign structure members post-declaration using `strcpy()` for `char[]` strings and `=` for numbers (plus fix the Page 7 `book1.price 120.50;` typo!).'
      },
      textbookNotes: {
        sectionRef: 'Unit-5: Structures • Section 5.4 Assigning Members (Page 7)',
        definition:
          'After declaring a structure variable, numeric/char scalar members use `=` (`book1.pages = 250;`), whereas string (`char[]`) members must use `strcpy()` from `<string.h>`.',
        keyPoints: [
          '`strcpy(book1.title, "BASIC");` & `strcpy(book1.author, "Balagurusamy");`',
          '`book1.pages = 250;` & `book1.price = 120.50;`',
          'PDF Typo Alert (Page 7): line prints `book1.price 120.50;` missing the `=` operator — always write `book1.price = 120.50;`!'
        ]
      },
      learningObjectives: [
        'Use strcpy() for character-array struct fields after declaration.',
        'Catch missing = typos and illegal array assignments.'
      ],
      terminology: [
        { term: 'Post-Declaration Assignment', definition: 'Filling or updating struct members line by line after the variable was declared.' }
      ],
      explanation: `### Page 7 Assignment Rules Side by Side
- **String members (\`char[]\`):** MUST include \`<string.h>\` and call \`strcpy(book1.title, "BASIC");\`! Writing \`book1.title = "BASIC";\` produces \`assignment to expression with array type\`.
- **Scalar numeric members (\`int\`, \`float\`):** Use \`=\` directly:
  \`book1.pages = 250;\`
  \`book1.price = 120.50;\` *(don't drop \`=\` like the PDF typo on Page 7!)*`,
      realLifeExample:
        'Unit 4 taught you `strcpy(s, "Hello")` because C arrays cannot take `=` after creation — that exact rule still applies when the `char[]` array lives inside a `struct`!',
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'Assigning book1 Fields One by One (Page 7)',
        caption: 'Char arrays use strcpy(); numbers use =.',
        steps: [
          { label: 'strcpy(book1.title, "BASIC");', detail: 'Copies B-A-S-I-C-\\0 into book1.title[20].' },
          { label: 'strcpy(book1.author, "Balagurusamy");', detail: 'Copies author name into book1.author[15].' },
          { label: 'book1.pages = 250; book1.price = 120.50;', detail: 'Direct scalar assignment using =.' }
        ]
      },
      gameConfig: {
        mode: 'classify',
        title: 'Classify Post-Declaration Assignments (Valid vs Error)',
        instructions: 'Sort legal member updates from compiler errors!',
        buckets: [
          { id: 'ok', label: 'Valid C Statement', color: 'emerald' },
          { id: 'err', label: 'Compile Error', color: 'rose' }
        ],
        classifyItems: [
          { id: 'pa1', prompt: 'strcpy(book1.title, "BASIC");', correctBucketId: 'ok', explanation: 'strcpy safely copies literal text into char array member.' },
          { id: 'pa2', prompt: 'book1.title = "BASIC";', correctBucketId: 'err', explanation: 'Cannot assign to char array with = after declaration!' },
          { id: 'pa3', prompt: 'book1.pages = 250;', correctBucketId: 'ok', explanation: 'Scalar int member assigns cleanly with =.' },
          { id: 'pa4', prompt: 'book1.price 120.50; (PDF Page 7 typo)', correctBucketId: 'err', explanation: 'Missing = operator between price and 120.50!' }
        ]
      },
      codeSnippet: `#include <stdio.h>
#include <string.h>

struct book_bank {
    char title[20];
    char author[15];
    int pages;
    float price;
};

int main() {
    struct book_bank book1;

    strcpy(book1.title, "BASIC");
    strcpy(book1.author, "Balagurusamy");
    book1.pages = 250;
    book1.price = 120.50f;

    printf("%s by %s | %d pgs | %.2f\\n",
           book1.title, book1.author, book1.pages, book1.price);
    return 0;
}`,
      lineByLineExplanation: [
        { line: '#include <string.h>', explanation: 'Required for strcpy().' },
        { line: 'strcpy(book1.title, "BASIC");', explanation: 'Copies string safely into book1.title.' }
      ],
      expectedOutput: 'BASIC by Balagurusamy | 250 pgs | 120.50',
      codingLab: {
        title: 'Populate an Uninitialized `book1` Safely Line by Line',
        challenge:
          'Fill uninitialized `struct book_bank book1;` individually using `strcpy()` and `=` so it holds title `"ANSI C"`, author `"Ritchie"`, pages `272`, price `245.50f`, printing `ANSI C | Ritchie | 272 | 245.50`.',
        starterCode: `#include <stdio.h>
#include <string.h>

struct book_bank {
    char title[20];
    char author[15];
    int pages;
    float price;
};

int main() {
    struct book_bank book1;

    // Assign title, author (strcpy) and pages, price (=)

    printf("%s | %s | %d | %.2f\\n",
           book1.title, book1.author, book1.pages, book1.price);
    return 0;
}`,
        expectedOutput: 'ANSI C | Ritchie | 272 | 245.50',
        validationKeywords: ['strcpy(', 'book1.pages', 'book1.price'],
        hints: ['strcpy(book1.title, "ANSI C"); strcpy(book1.author, "Ritchie"); book1.pages = 272; book1.price = 245.50f;']
      },
      practiceQuestions: [
        {
          id: 'u5-t4-s2-q1',
          difficulty: 'Easy',
          question: 'Which function updates `book1.title` (`char title[20]`) AFTER `book1` was already declared?',
          options: ['book1.title = "BASIC";', 'strcpy(book1.title, "BASIC");', 'strcat("BASIC", book1.title);', 'scanf("BASIC", book1.title);'],
          correctIndex: 1,
          hint: 'Look at Page 7 member assignment lines!',
          explanation: 'Char array members must be copied via strcpy() after declaration.'
        },
        {
          id: 'u5-t4-s2-q2',
          difficulty: 'Medium',
          question: 'Why does `book1.price 120.50;` fail if copied verbatim from the Page 7 PDF typo?',
          options: [
            '120.50 needs quotes',
            'Missing assignment operator `=` between `book1.price` and `120.50`',
            'price cannot be float',
            'Semicolon unnecessary'
          ],
          correctIndex: 1,
          hint: 'Look right between `price` and `120.50` on Page 7!',
          explanation: 'C requires `=` for assignment: `book1.price = 120.50;`.'
        },
        {
          id: 'u5-t4-s2-q3',
          difficulty: 'Difficult',
          question: 'Wait — why did `struct book_bank b1 = {"BASIC", "Ritchie", 250, 120.5f};` NOT need `strcpy()` while `b1.title = "BASIC";` DOES need `strcpy()`?',
          options: [
            'GCC turns off arrays inside structs',
            'Brace initialization `{ ... }` runs at creation time (allowed by C), whereas `=` later is array assignment (forbidden by C)!',
            'Only global strings allow =',
            'Literals shrink inside braces'
          ],
          correctIndex: 1,
          hint: 'Remember Unit 4 string rule: initialization at declaration vs assignment afterward!',
          explanation: 'Initialization of a char array with `"..."` is valid at declaration time, whereas post-declaration assignment to an array name is illegal.'
        }
      ],
      pointsToRemember: [
        'Use `strcpy()` for `char[]` struct members after declaration; use `=` for numeric scalars.',
        'Brace init `= {"BASIC", ...}` only works at variable declaration time.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 4 • STAGE 3: Reading Members via `scanf()` (`&` Rule!) (Pages 7–8)
  // =========================================================================
  {
    id: 'c-u5-t4-s3',
    topicId: 'c-u5-t4',
    unitId: 'c-unit-5',
    courseId: 'c',
    stageNumber: 3,
    title: 'Reading Members with `scanf()`: When to Use `&` vs Skip `&`!',
    subtitle: 'Why `scanf("%s", book1.title)` Skips `&`, While `scanf("%d", &book1.pages)` Needs `&` (Page 7)',
    passingScorePercent: 60,
    xpReward: 110,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Master the #1 `scanf()` Trap Inside Structures!',
        scenario:
          'Look at Page 7 bottom: `scanf("%s", book1.title);` has **NO `&`**, while `scanf("%d", &book1.pages);` **HAS `&`**! Students always wonder: why does one use `&` and the other skip it?!',
        hookQuestion: 'Which members of `struct personal` on Page 8 get `&` inside `scanf("%s %d %s %d %f", ...)` and which skip `&`?!',
        missionGoal: 'Apply the `&` address rule accurately to struct members in `scanf()` and avoid trailing `\\n` inside `scanf` format strings.'
      },
      textbookNotes: {
        sectionRef: 'Unit-5: Structures • Keyboard Input with scanf() (Pages 7–8)',
        definition:
          '`scanf()` requires memory addresses: scalar members (`int`, `float`, `double`, single `char`) need `&var.member`, whereas array/string members (`char[]`) already evaluate to starting addresses so omit `&`.',
        keyPoints: [
          '`scanf("%s", book1.title);` -> NO `&` (because `book1.title` is a `char[20]` array!).',
          '`scanf("%d", &book1.pages);` -> `&` REQUIRED (because `book1.pages` is a single `int`).',
          'Precedence tip: `.` binds tighter than `&`, so `&book1.pages` automatically means `&(book1.pages)` — the address of `pages` inside `book1`!',
          'Practical tip: Avoid `\\n` inside `scanf("%d\\n", ...)` like Page 7 prints — trailing `\\n` makes `scanf` hang waiting for an extra non-whitespace keystroke!'
        ]
      },
      learningObjectives: [
        'Choose correctly between `var.member` and `&var.member` in `scanf()`.',
        'Avoid trailing whitespace/newlines inside `scanf()` format strings.'
      ],
      terminology: [
        { term: 'Precedence of `.` over `&`', definition: 'In `&book1.pages`, `.` runs first to pick `pages`, then `&` takes its RAM address.' }
      ],
      explanation: `### Page 8 \`scanf()\` Proof (Check All 5 Arguments!)
\`scanf("%s %d %s %d %f", person.name, &person.day, person.month, &person.year, &person.salary);\`
- \`person.name\` (\`char[20]\`) -> **NO \`&\`**
- \`&person.day\` (\`int\`) -> **NEEDS \`&\`**
- \`person.month\` (\`char[10]\`) -> **NO \`&\`**
- \`&person.year\` (\`int\`) -> **NEEDS \`&\`**
- \`&person.salary\` (\`float\`) -> **NEEDS \`&\`**`,
      realLifeExample:
        '`char[]` is ALREADY a street address (`person.name`), whereas an `int` (`person.day`) is just a value sitting inside a mailbox — so `scanf` needs `&person.day` to find its address!',
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'Deciding `&` on Every `struct personal` Member',
        caption: 'Arrays skip `&`; ints/floats/chars require `&`.',
        steps: [
          { label: 'char name[20], char month[10]', detail: 'Array members -> pass directly: person.name, person.month (NO &).' },
          { label: 'int day, int year, float salary', detail: 'Scalar members -> require address: &person.day, &person.year, &person.salary.' }
        ]
      },
      gameConfig: {
        mode: 'classify',
        title: 'Does `scanf()` Need `&` Before This Member?',
        instructions: 'Sort each struct member into Needs `&` vs No `&`!',
        buckets: [
          { id: 'amp', label: 'Needs & (&s.field)', color: 'amber' },
          { id: 'noamp', label: 'NO & Needed (s.field)', color: 'cyan' }
        ],
        classifyItems: [
          { id: 'sc1', prompt: 'person.name (char name[20]) with %s', correctBucketId: 'noamp', explanation: 'char arrays decay to pointers automatically!' },
          { id: 'sc2', prompt: 'person.day (int day) with %d', correctBucketId: 'amp', explanation: 'Scalar int needs & to pass its address.' },
          { id: 'sc3', prompt: 'person.salary (float salary) with %f', correctBucketId: 'amp', explanation: 'Scalar float needs &.' },
          { id: 'sc4', prompt: 'book1.author (char author[15]) with %s', correctBucketId: 'noamp', explanation: 'Array member already provides starting address.' }
        ]
      },
      codeSnippet: `#include <stdio.h>

struct book_bank {
    char title[20];
    int pages;
    float price;
};

int main() {
    // Tip: sscanf() parses a simulated input line just like scanf() reads keyboard!
    const char *input = "CPrimer 320 199.50";
    struct book_bank b1;

    sscanf(input, "%s %d %f", b1.title, &b1.pages, &b1.price);
    printf("Title: %s | Pages: %d | Price: %.2f\\n", b1.title, b1.pages, b1.price);
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'b1.title', explanation: 'Char array needs no &.' },
        { line: '&b1.pages, &b1.price', explanation: 'Int and float scalars require &.' }
      ],
      expectedOutput: 'Title: CPrimer | Pages: 320 | Price: 199.50',
      codingLab: {
        title: 'Parse Struct Members Cleanly Using `sscanf()` Input Rules',
        challenge:
          'Read `"Ravi 12 May 2005 3200.50"` into `struct personal p` using `sscanf(line, "%s %d %s %d %f", ...)` with exact `&` rules and print `Ravi | 12-May-2005 | 3200.50`.',
        starterCode: `#include <stdio.h>

struct personal {
    char name[20];
    int day;
    char month[10];
    int year;
    float salary;
};

int main() {
    const char *line = "Ravi 12 May 2005 3200.50";
    struct personal p;

    // Call sscanf(line, "%s %d %s %d %f", ...); applying & ONLY where needed!

    printf("%s | %d-%s-%d | %.2f\\n", p.name, p.day, p.month, p.year, p.salary);
    return 0;
}`,
        expectedOutput: 'Ravi | 12-May-2005 | 3200.50',
        validationKeywords: ['p.name', '&p.day', '&p.salary'],
        hints: ['sscanf(line, "%s %d %s %d %f", p.name, &p.day, p.month, &p.year, &p.salary);']
      },
      practiceQuestions: [
        {
          id: 'u5-t4-s3-q1',
          difficulty: 'Easy',
          question: 'Which `scanf()` correctly reads integer `pages` inside `struct book_bank book1`?',
          options: [
            'scanf("%d", book1.pages);',
            'scanf("%d", &book1.pages);',
            'scanf("%d", book1.&pages);',
            'scanf("%s", &book1.pages);'
          ],
          correctIndex: 1,
          hint: '`&` sits at the far left of `book1.pages`.',
          explanation: '`&book1.pages` passes the memory address of integer field `pages`.'
        },
        {
          id: 'u5-t4-s3-q2',
          difficulty: 'Medium',
          question: 'Why does `scanf("%s", book1.title);` omit `&`?',
          options: [
            'Strings cannot sit in RAM',
            'Array member `book1.title` already decays to the address of `book1.title[0]`',
            'scanf rejects & everywhere',
            'Only int needs &'
          ],
          correctIndex: 1,
          hint: 'Same rule as normal `char title[20]` arrays in Unit 4!',
          explanation: 'An array name evaluates to its base element address automatically.'
        },
        {
          id: 'u5-t4-s3-q3',
          difficulty: 'Difficult',
          question: 'Why should you avoid trailing `\\n` inside `scanf("%d\\n", &book1.pages);` even though Page 7 prints it?',
          options: [
            'Compile error',
            'Trailing `\\n` forces `scanf` to skip whitespace and block waiting for ANOTHER non-whitespace character!',
            'Deletes the variable',
            'Prints newline twice'
          ],
          correctIndex: 1,
          hint: 'Remember interactive terminal I/O behavior of whitespace inside `scanf()`!',
          explanation: 'Whitespace inside scanf consumes any number of whitespace chars until a non-whitespace char appears.'
        }
      ],
      pointsToRemember: [
        'In `scanf`: NO `&` for `char[]` strings (`p.name`), YES `&` for scalars (`&p.day`, `&p.salary`).',
        'Never put trailing `\\n` inside `scanf()` format strings.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 4 • STAGE 4: Page 8 Program — `struct personal` Full Example
  // =========================================================================
  {
    id: 'c-u5-t4-s4',
    topicId: 'c-u5-t4',
    unitId: 'c-unit-5',
    courseId: 'c',
    stageNumber: 4,
    title: 'PDF Page 8 Complete Program: `struct personal` Record I/O',
    subtitle: 'Trace Input -> Storage -> Formatted Output (`M.L.Goel 10 January 1945 4500.00`)',
    passingScorePercent: 60,
    xpReward: 115,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Walk Through the Full Classic Employee Personal Program on Page 8!',
        scenario:
          'Page 8 presents a full C program defining `struct personal` (`name`, `day`, `month`, `year`, `salary`), reading `"M.L.Goel 10 January 1945 4500"`, and printing `"M.L.Goel 10 January 1945 4500.00"` (plus let us fix the Page 8 PDF colon typos!).',
        hookQuestion: 'On Page 8, why did entering `4500` print out `4500.00` (or `4500.000000` with `%f`)?!',
        missionGoal: 'Trace every line of the Page 8 `struct personal` program cleanly and handle standard `int main(void)` + `;` formatting.'
      },
      textbookNotes: {
        sectionRef: 'Unit-5: Structures • Section 5.5 / Page 8 Program',
        definition:
          '`struct personal` combines strings (`name[20]`, `month[10]`), integers (`day`, `year`), and decimal (`salary`) into one employee profile record.',
        keyPoints: [
          'Input `"M.L.Goel"` has NO spaces (dots are fine!), so `%s` reads the whole token cleanly!',
          '`4500` stored into `float salary` automatically becomes `4500.0f` and prints `.00` decimals with `%.2f`!',
          'PDF Typo Alert (Page 8): `int year:` and `float salary:` printed `:` instead of `;`, and `main()` omitted `int` / `return 0;`!'
        ]
      },
      learningObjectives: [
        'Build complete struct I/O programs following modern int main() conventions.',
        'Format float fields with %.2f cleanly.'
      ],
      terminology: [
        { term: '%.2f Precision', definition: 'Format specifier displaying exactly 2 digits after decimal point (4500.00).' }
      ],
      explanation: `### Page 8 Line-by-Line Upgrade for Modern C
- Fixed \`int year;\` and \`float salary;\` *(colons on Page 8 were OCR/print typos)*.
- Used \`int main(void)\` returning \`0\`.
- Used \`%.2f\` to match Page 8's printed output \`4500.00\` cleanly (plain \`%f\` prints 6 decimals \`4500.000000\`)!`,
      realLifeExample:
        'A payroll HR form displaying `"Name JoiningDate Salary"` cleanly with fixed 2-decimal currency precision.',
      visualDemo: {
        visualType: 'memory-boxes',
        title: 'Inside `person` After Reading "M.L.Goel 10 January 1945 4500"',
        caption: 'All 5 fields populate inside one contiguous struct block.',
        steps: [
          { label: 'name / month', detail: 'person.name = "M.L.Goel" | person.month = "January"' },
          { label: 'day / year / salary', detail: '10 | 1945 | 4500.00' }
        ]
      },
      gameConfig: {
        mode: 'predict-output',
        title: 'Predict Output of Page 8 `struct personal`',
        instructions: 'Watch format specifiers and token splitting carefully!',
        challenges: [
          {
            id: 'p8-1',
            prompt: 'Why did `"M.L.Goel"` work with `%s` while `"M. L. Goel"` (with spaces) would fail?',
            code: 'scanf("%s %d", person.name, &person.day);',
            options: ['Dots are invalid', '%s stops at whitespace — no spaces inside "M.L.Goel", whereas spaces split tokens prematurely!', 'Only 5 letters work', 'day must come first'],
            correctIndex: 1,
            explanation: 'Dots (.) are ordinary characters, so `%s` reads `"M.L.Goel"` completely, whereas spaces stop `%s`.'
          },
          {
            id: 'p8-2',
            prompt: 'Which printf specifier matches Page 8 exact printed decimal format `4500.00`?',
            code: 'float salary = 4500;\nprintf("...", salary);',
            options: ['%d', '%.2f', '%2d', '%s'],
            correctIndex: 1,
            explanation: '%.2f displays 2 decimal places (`4500.00`); default `%f` displays 6 (`4500.000000`).'
          }
        ]
      },
      codeSnippet: `#include <stdio.h>

struct personal {
    char name[20];
    int day;
    char month[10];
    int year;
    float salary;
};

int main() {
    struct personal person;
    const char *sampleInput = "M.L.Goel 10 January 1945 4500";

    sscanf(sampleInput, "%s %d %s %d %f",
           person.name, &person.day, person.month, &person.year, &person.salary);

    printf("Output\\nInput Values\\n%s\\n", sampleInput);
    printf("%s %d %s %d %.2f\\n",
           person.name, person.day, person.month, person.year, person.salary);
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'sscanf(sampleInput, ...)', explanation: 'Loads all 5 heterogeneous fields cleanly into person.' },
        { line: '%.2f', explanation: 'Matches Page 8 printed salary output `4500.00`.' }
      ],
      expectedOutput: `Output
Input Values
M.L.Goel 10 January 1945 4500
M.L.Goel 10 January 1945 4500.00`,
      codingLab: {
        title: 'Run & Extend `struct personal` with Annual Salary (`salary * 12`)',
        challenge:
          'Load `"K.Sen 15 August 1998 5000"` into `struct personal person`, and print `K.Sen | Annual: 60000.00`.',
        starterCode: `#include <stdio.h>

struct personal {
    char name[20];
    int day;
    char month[10];
    int year;
    float salary;
};

int main() {
    struct personal person;
    const char *line = "K.Sen 15 August 1998 5000";

    sscanf(line, "%s %d %s %d %f",
           person.name, &person.day, person.month, &person.year, &person.salary);

    // Print Name | Annual: %.2f (person.salary * 12)

    return 0;
}`,
        expectedOutput: 'K.Sen | Annual: 60000.00',
        validationKeywords: ['person.salary', '* 12', '%.2f'],
        hints: ['printf("%s | Annual: %.2f\\n", person.name, person.salary * 12);']
      },
      practiceQuestions: [
        {
          id: 'u5-t4-s4-q1',
          difficulty: 'Easy',
          question: 'How many members does `struct personal` on Page 8 contain?',
          options: ['3', '4', '5 (name, day, month, year, salary)', '6'],
          correctIndex: 2,
          hint: 'Count the lines inside `struct personal { ... };`.',
          explanation: 'It packs name, day, month, year, and salary together.'
        },
        {
          id: 'u5-t4-s4-q2',
          difficulty: 'Medium',
          question: 'If `person.month` is `char month[10]`, why can it hold `"January"` cleanly?',
          options: [
            '"January" is 7 chars + 1 \\0 = 8 bytes <= 10 bytes capacity',
            'char arrays auto-grow',
            '\\0 is optional in structs',
            'Strings skip months'
          ],
          correctIndex: 0,
          hint: 'Check length of `"January"` + 1 byte for `\\0`!',
          explanation: '7 letters + \\0 = 8 bytes, fitting safely inside 10 bytes (even `"September"` 9 + 1 = 10!).'
        },
        {
          id: 'u5-t4-s4-q3',
          difficulty: 'Difficult',
          question: 'Wait — which full English month name could overflow `char month[10]` if entered?',
          options: ['January (7+1=8)', 'September (9+1=10)', 'May (3+1=4)', 'None — max English month is 9 letters (September) + \\0 = 10!'],
          correctIndex: 3,
          hint: 'Count letters of the longest English month: S-e-p-t-e-m-b-e-r = 9!',
          explanation: 'September has 9 chars + \\0 = 10 bytes, making char month[10] tight yet exact for all 12 months!'
        }
      ],
      pointsToRemember: [
        'Use `%.2f` for 2-decimal currency display like `4500.00`.',
        'Check Page 8 colons (`int year:`) are typos and always write semicolons `;`.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 4 • STAGE 5: Whole Structure Copy (`=`) vs Forbidden Comparison (`==`)
  // =========================================================================
  {
    id: 'c-u5-t4-s5',
    topicId: 'c-u5-t4',
    unitId: 'c-unit-5',
    courseId: 'c',
    stageNumber: 5,
    title: 'Referencing Whole Structures: Why `p2 = p1` Works Yet `p1 == p2` Fails!',
    subtitle: 'Know Every Legal vs Illegal Whole-Structure Operation in C (Section 5.5)',
    passingScorePercent: 60,
    xpReward: 120,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Can You Assign or Compare Whole Structures Without Touching Individual Fields?!',
        scenario:
          'You CANNOT copy one regular array with `b = a;`, yet C LETS you copy an entire structure with `p2 = p1;`! Strangely, if you write `if (p1 == p2)` right afterward, GCC rejects it with an error! Let us understand why!',
        hookQuestion: 'WHY does C forbid `if (p1 == p2)` on whole structs while allowing `p2 = p1;`?! (Hint: hidden padding bytes!)',
        missionGoal: 'Master which whole-structure operations C allows (`=`, pass/return by value, `sizeof`, `&`) vs forbids (`==`, `!=`, `<`, `+`).'
      },
      textbookNotes: {
        sectionRef: 'Unit-5: Structures • Section 5.5 Referencing Whole Structure',
        definition:
          'Whole-structure operations allow assignment (`s2 = s1`), passing/returning from functions, `sizeof(s1)`, and address-of (`&s1`), whereas direct relational/equality (`==`, `!=`, `<`) and arithmetic (`+`, `-`) on whole structs are FORBIDDEN.',
        keyPoints: [
          'ALLOWED: `p2 = p1;` (same struct type) — copies EVERY member, even embedded `char[]` arrays!',
          'ALLOWED: Passing `f(p1)` & returning `return p1;` by value.',
          'FORBIDDEN: `if (p1 == p2)` or `if (p1 != p2)` -> compile error because structs can contain uninitialized padding gaps!'
        ]
      },
      learningObjectives: [
        'Predict legal vs illegal whole-structure operations cleanly.',
        'Implement manual member-by-member struct comparison functions.'
      ],
      terminology: [
        { term: 'Whole-Struct Assignment', definition: 'Copying all members of one struct variable into another of identical type via `=`.' },
        { term: 'Member-Wise Equality Helper', definition: 'Function comparing fields individually (`strcmp` for strings, `==` for numbers) to check struct equality.' }
      ],
      explanation: `### Why \`==\` Fails When \`=\` Succeeds!
Compilers insert unused **padding bytes** inside structs for alignment, and those padding gaps hold random uninitialized junk! If C compared raw bytes for \`==\`, two identical records could fail equality because of garbage padding bytes. Therefore C requires **you** to compare fields explicitly:
\`\`\`c
int equal = (strcmp(p1.name, p2.name) == 0 && p1.year == p2.year);
\`\`\``,
      realLifeExample:
        'Photocopying a whole student file folder in one click (`p2 = p1;`) is supported, whereas checking "Are two students identical?" requires checking their Names and Roll Numbers field by field!',
      comparisonTables: [
        {
          title: 'Whole-Structure Operations in C',
          headers: ['Operation', 'Example', 'Valid in C?'],
          rows: [
            ['Assign whole struct', 'p2 = p1;', 'YES (same struct type)'],
            ['Pass / Return whole struct', 'res = add(c1, c2);', 'YES (by value)'],
            ['Size / Address', 'sizeof(p1), &p1', 'YES'],
            ['Compare whole struct', 'if (p1 == p2)', 'NO — Compile Error! Compare members!'],
            ['Math / Printf directly', 'p1 + p2 or printf("%?", p1)', 'NO — Operate on members!']
          ]
        }
      ],
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'Copying All Members with `p2 = p1;` vs Comparing Field-by-Field',
        caption: 'Assignment copies everything; equality checks member by member.',
        steps: [
          { label: 'p2 = p1;', detail: 'Copies name[], day, month[], year, salary in ONE statement!' },
          { label: 'p1 == p2', detail: 'Compile error! Replace with strcmp(p1.name, p2.name)==0 && p1.day==p2.day...' }
        ]
      },
      gameConfig: {
        mode: 'classify',
        title: 'Whole-Struct Operations: Legal vs Illegal',
        instructions: 'Sort each whole-struct expression under Legal in C or Compile Error!',
        buckets: [
          { id: 'legal', label: 'Legal in C', color: 'emerald' },
          { id: 'illegal', label: 'Compile Error', color: 'rose' }
        ],
        classifyItems: [
          { id: 'ws1', prompt: 'struct personal p2 = p1; (or p2 = p1; later)', correctBucketId: 'legal', explanation: 'Whole struct copy between same struct type works!' },
          { id: 'ws2', prompt: 'if (p1 == p2) printf("Same");', correctBucketId: 'illegal', explanation: 'C forbids == directly on two structures!' },
          { id: 'ws3', prompt: 'return c3; (where c3 is struct complex)', correctBucketId: 'legal', explanation: 'Returning a whole struct by value is standard C.' },
          { id: 'ws4', prompt: 'c3 = c1 + c2; (on struct complex directly)', correctBucketId: 'illegal', explanation: 'No + operator on whole structs; write an add() function!' }
        ]
      },
      codeSnippet: `#include <stdio.h>
#include <string.h>

struct Item {
    char name[15];
    int qty;
};

int sameItem(struct Item a, struct Item b) {
    return (strcmp(a.name, b.name) == 0 && a.qty == b.qty);
}

int main() {
    struct Item i1 = {"Pen", 10};
    struct Item i2;
    i2 = i1; // Legal whole-struct copy!

    printf("Equal? %s\\n", sameItem(i1, i2) ? "YES" : "NO");
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'i2 = i1;', explanation: 'Copies both name ("Pen") and qty (10) at once.' },
        { line: 'strcmp(a.name, b.name) == 0 && a.qty == b.qty', explanation: 'Safe manual equality check.' }
      ],
      expectedOutput: 'Equal? YES',
      codingLab: {
        title: 'Copy Whole Struct & Implement `sameStudent()` Equality Helper',
        challenge:
          'Copy `s1 = {101, "Anil"}` into `s2` via `s2 = s1;`, then finish `sameStudent(s1, s2)` returning `1` when `roll` matches and `strcmp(name) == 0`. Output: `Match: 1`.',
        starterCode: `#include <stdio.h>
#include <string.h>

struct Student {
    int roll;
    char name[20];
};

int sameStudent(struct Student a, struct Student b) {
    // Return 1 if a.roll == b.roll && strcmp(a.name, b.name) == 0
    return 0;
}

int main() {
    struct Student s1 = {101, "Anil"};
    struct Student s2;
    // Assign whole struct s2 = s1;

    printf("Match: %d\\n", sameStudent(s1, s2));
    return 0;
}`,
        expectedOutput: 'Match: 1',
        validationKeywords: ['s2 = s1', 'strcmp('],
        hints: ['return (a.roll == b.roll && strcmp(a.name, b.name) == 0); and inside main(): s2 = s1;']
      },
      practiceQuestions: [
        {
          id: 'u5-t4-s5-q1',
          difficulty: 'Easy',
          question: 'Which statement copies all members of `struct personal p1` into `struct personal p2` in one line?',
          options: ['strcpy(p2, p1);', 'p2 = p1;', 'p2 == p1;', 'assign(p2, p1);'],
          correctIndex: 1,
          hint: 'C supports whole-structure assignment using `=`.',
          explanation: 'Assignment `p2 = p1;` copies all members of identical struct types.'
        },
        {
          id: 'u5-t4-s5-q2',
          difficulty: 'Medium',
          question: 'Why does `if (p1 == p2)` cause a compiler error in C?',
          options: [
            'Structs hold ints',
            'C defines no built-in `==` operator for whole structures (in part due to padding bytes); compare members individually',
            'Only typedef structs allow ==',
            '== only compares pointers'
          ],
          correctIndex: 1,
          hint: 'Think padding bytes and member-by-member checks!',
          explanation: 'Whole structs cannot be compared with == directly; compare each field separately.'
        },
        {
          id: 'u5-t4-s5-q3',
          difficulty: 'Difficult',
          question: 'Suppose `struct Wrap { int arr[4]; } w1 = {{1,2,3,4}}, w2;` runs `w2 = w1;`. Why does this copy all 4 ints even though `int a[4], b[4]; b = a;` fails?',
          options: [
            'w2 = w1 copies only the address',
            'Whole-struct assignment copies every byte inside the struct, bypassing raw array non-assignability!',
            'w1 decays to int',
            'Compiler loops twice'
          ],
          correctIndex: 1,
          hint: 'Structures have value semantics even when wrapping fixed-size arrays!',
          explanation: 'When wrapped inside a struct, `w2 = w1` copies the entire embedded array cleanly.'
        }
      ],
      pointsToRemember: [
        '`p2 = p1;` whole-struct copy works cleanly (even copying internal `char[]` arrays).',
        'Direct `p1 == p2` is illegal — always write a field-by-field comparison!'
      ]
    }
  },

  // =========================================================================
  // TOPIC 4 • STAGE 6: Topic 4 Lab — Library Book Record Manager
  // =========================================================================
  {
    id: 'c-u5-t4-s6',
    topicId: 'c-u5-t4',
    unitId: 'c-unit-5',
    courseId: 'c',
    stageNumber: 6,
    title: 'Topic 4 Lab: Book Record Backup, Update & Member Formatter',
    subtitle: 'Combine `strcpy()`, Member Math & Whole-Struct Backup in One Program',
    passingScorePercent: 60,
    xpReward: 130,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Save a Backup Copy Before Editing a Book Record!',
        scenario:
          'You are managing a bookstore database: take a snapshot `backup = book1;` (whole-struct copy!), update `book1.title` via `strcpy()` and raise `book1.price`, and print BOTH old backup and updated current prices!',
        hookQuestion: 'After `backup = book1;` and calling `strcpy(book1.title, "New Title");`, does `backup.title` stay `"Old Title"` or change too?!',
        missionGoal: 'Verify value-copy isolation across whole structs containing strings and scalars in GCC.'
      },
      textbookNotes: {
        sectionRef: 'Unit-5: Structures • Sections 5.4–5.5 Synthesis Lab',
        definition:
          'Combining `s2 = s1;` snapshots with dot `.` and `strcpy()` edits enables clean undo/rollback state without extra loops.',
        keyPoints: [
          '`backup = book1;` copies `title[]`, `author[]`, `pages`, `price` into independent RAM.',
          'Subsequent `strcpy(book1.title, ...)` affects ONLY `book1`, never `backup`!'
        ]
      },
      learningObjectives: [
        'Verify independent backup copying of strings wrapped inside structs.',
        'Combine strcpy(), =, and formatted printf() cleanly.'
      ],
      terminology: [
        { term: 'Value Snapshot', definition: 'Saving an earlier state of a struct via `backup = current;` before mutating fields.' }
      ],
      explanation: `### Why \`backup = current;\` Is Independent
Because \`title[20]\` lives **directly inside** \`struct book_bank\` (not as a separate heap pointer), \`backup = book1\` copies all 20 characters into \`backup.title\`! Mutating \`book1.title\` later leaves \`backup.title\` intact!`,
      realLifeExample:
        'Hit `"Save Draft"` before editing a product catalog entry so you can compare the old edition and the new edition side by side!',
      visualDemo: {
        visualType: 'memory-boxes',
        title: 'Snapshot Isolation After Updating `book1`',
        caption: 'backup keeps old string & price safely!',
        steps: [
          { label: 'backup = book1;', detail: 'backup.title = "BASIC" | backup.price = 120.50' },
          { label: 'strcpy(book1.title, "BASIC 2E"); book1.price = 150.0f;', detail: 'book1 updates while backup still reads "BASIC" (120.50)!' }
        ]
      },
      gameConfig: {
        mode: 'predict-output',
        title: 'Snapshot Isolation Check',
        instructions: 'Predict exact output after copying and mutating embedded char[] fields!',
        challenges: [
          {
            id: 'sn-1',
            prompt: 'After `backup = b1; strcpy(b1.title, "V2");`, what prints?',
            code: 'struct B { char title[10]; } b1 = {"V1"}, backup;\nbackup = b1;\nstrcpy(b1.title, "V2");\nprintf("%s -> %s", backup.title, b1.title);',
            options: ['V2 -> V2', 'V1 -> V2', 'V1 -> V1', 'Compile error'],
            correctIndex: 1,
            explanation: 'Struct assignment copied the char array bytes into backup.title, so backup stays "V1"!'
          },
          {
            id: 'sn-2',
            prompt: 'How should `b1.price` be updated?',
            code: 'b1.price = 150.0f;',
            options: ['strcpy(b1.price, 150)', 'b1.price = 150.0f', 'b1->price = 150', 'price(b1) = 150'],
            correctIndex: 1,
            explanation: 'Numeric members use regular `=` assignment.'
          }
        ]
      },
      codeSnippet: `#include <stdio.h>
#include <string.h>

struct book_bank {
    char title[20];
    int pages;
    float price;
};

int main() {
    struct book_bank book1 = {"BASIC", 250, 120.50f};
    struct book_bank backup = book1; // Whole struct copy

    strcpy(book1.title, "BASIC 2E");
    book1.price = 150.00f;

    printf("Old: %s (%.2f) | New: %s (%.2f)\\n",
           backup.title, backup.price, book1.title, book1.price);
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'struct book_bank backup = book1;', explanation: 'Snapshots all fields independently.' },
        { line: 'strcpy(book1.title, "BASIC 2E");', explanation: 'Updates book1 without touching backup.' }
      ],
      expectedOutput: 'Old: BASIC (120.50) | New: BASIC 2E (150.00)',
      codingLab: {
        title: 'Backup & Upgrade a `book_bank` Edition',
        challenge:
          'Copy `book1 = {"C Notes", 200, 100.00f}` into `old`, update `book1.title` to `"C Notes Pro"` via `strcpy` and `book1.pages = 260;`, then print `Old: C Notes (200) | New: C Notes Pro (260)`.',
        starterCode: `#include <stdio.h>
#include <string.h>

struct book_bank {
    char title[20];
    int pages;
    float price;
};

int main() {
    struct book_bank book1 = {"C Notes", 200, 100.00f};
    struct book_bank old = book1;

    // Update book1.title with strcpy and book1.pages = 260

    printf("Old: %s (%d) | New: %s (%d)\\n",
           old.title, old.pages, book1.title, book1.pages);
    return 0;
}`,
        expectedOutput: 'Old: C Notes (200) | New: C Notes Pro (260)',
        validationKeywords: ['strcpy(', 'book1.title', 'book1.pages = 260'],
        hints: ['strcpy(book1.title, "C Notes Pro"); book1.pages = 260;']
      },
      practiceQuestions: [
        {
          id: 'u5-t4-s6-q1',
          difficulty: 'Easy',
          question: 'Which header is required before calling `strcpy(book1.title, "...");`?',
          options: ['<math.h>', '<string.h>', '<stdlib.h>', '<ctype.h>'],
          correctIndex: 1,
          hint: 'Same string header learned in Unit 4!',
          explanation: '<string.h> declares strcpy().'
        },
        {
          id: 'u5-t4-s6-q2',
          difficulty: 'Medium',
          question: 'After `old = book1; book1.pages = 300;`, what is `old.pages` if `book1.pages` started at `200`?',
          options: ['300', '200 (unchanged snapshot)', '0', '500'],
          correctIndex: 1,
          hint: 'Structs assign by value copy.',
          explanation: 'old owns separate memory and remains 200.'
        },
        {
          id: 'u5-t4-s6-q3',
          difficulty: 'Difficult',
          question: 'If `book1.title` has capacity `[20]` and you run `strcpy(book1.title, "1234567890123456789012");` (22 chars), what happens?',
          options: [
            'Struct auto-resizes to 23',
            'Buffer overflow corrupting adjacent members like pages/price in RAM!',
            'Truncates safely always',
            'Compile error'
          ],
          correctIndex: 1,
          hint: 'Members sit right next to each other inside the same struct memory block!',
          explanation: 'Writing past char title[20] overflows directly into the neighboring fields in RAM.'
        }
      ],
      pointsToRemember: [
        '`s2 = s1` creates an independent snapshot even when the struct holds `char[]` strings.',
        'Keep copied strings shorter than `sizeof(s.title) - 1` to avoid overflowing neighboring struct fields!'
      ]
    }
  }
];
