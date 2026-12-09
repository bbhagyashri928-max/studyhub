import { Stage } from '@/types';

const NOW = '2026-12-09T00:00:00Z';

export const topic1Stages: Stage[] = [
  // =========================================================================
  // TOPIC 1 • STAGE 1: What Is a Structure? (No C code — Pure Concept)
  // =========================================================================
  {
    id: 'c-u5-t1-s1',
    topicId: 'c-u5-t1',
    unitId: 'c-unit-5',
    courseId: 'c',
    stageNumber: 1,
    title: 'What Is a Structure? (Think Student ID Card!)',
    subtitle: 'Why Arrays Cannot Hold Mixed Data Types & How Structures Pack Real-World Records Together',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'An Array Holds Same-Type Items — A Real-World Record Mixes Text, Integers & Decimals!',
        scenario:
          'Imagine building a school app to store ONE student: `student_name` (text), `roll_number` (integer), and `marks` (decimal). Can a single C array store all three together? NO! Every slot in an array must share the SAME type. **Structures** let you bundle different data types under one single name!',
        hookQuestion: 'How does C group mixed fields like `author`, `title`, `price`, and `year` for a single Book under one variable?!',
        missionGoal:
          'Understand what a C structure is (Section 5.1, Page 1), why arrays alone cannot replace it, and recognize classic real-world structure records.'
      },
      textbookNotes: {
        sectionRef: 'Unit-5: Structures • Section 5.1 What is Structure (Page 1)',
        definition:
          'A structure in C is a constructed (programmer-defined) data type used to pack a collection of logically related data items of DIFFERENT data types under a single name.',
        keyPoints: [
          'Arrays represent elements of the SAME data type (`int` or `float`).',
          'Structures pack elements of DIFFERENT data types (`char[]`, `int`, `float`) together.',
          'Each individual item inside a structure is called a **member** (or field).'
        ]
      },
      learningObjectives: [
        'Explain why homogeneous arrays cannot combine mixed record attributes under one name.',
        'Identify real-world structure examples (Time, Date, Book, City, Address, Inventory, Customer).'
      ],
      terminology: [
        { term: 'Structure', definition: 'A C constructed data type for packing logically related data items of mixed types under one name.' },
        { term: 'Member (Field)', definition: 'One attribute stored inside a structure, such as roll_number or price.' },
        { term: 'Heterogeneous Record', definition: 'A single record containing different data types (text + integer + decimal).' }
      ],
      explanation: `Think of a **library book card** or **college ID card**: a single card keeps several different kinds of information clipped together!

### Point 1: Why Arrays Hit a Wall
- An array like \`int marks[5]\` can hold five integers — it **cannot** hold a book's \`title\` (text), \`pages\` (integer), and \`price\` (float) inside one locker row.
- Keeping three separate arrays (\`titles[]\`, \`pages[]\`, \`prices[]\`) is messy and error-prone when records move or sort.

### Point 2: Classic Structure Examples from Your Notes (Page 1)
Every entity in software bundles its attributes together:
1. **Time:** \`seconds, minutes, hours\`
2. **Date:** \`day, month, year\`
3. **Book:** \`author, title, price, year\`
4. **City:** \`name, country, population\`
5. **Address:** \`name, door-number, street, city\`
6. **Inventory:** \`Item, stock, value\`
7. **Customer:** \`name, telephone, city, category\``,
      realLifeExample:
        'Your school report card is a structure: Name (text), Roll No (int), Percentage (float), and Grade (char) live together on one single card!',
      comparisonTables: [
        {
          title: 'Same-Type Array vs Mixed-Type Structure',
          headers: ['Need', 'Right Tool', 'Example'],
          rows: [
            ['50 exam scores (all int)', 'Array', 'int scores[50]'],
            ['1 Student (name + roll + marks)', 'Structure', 'name (char[]), roll (int), marks (float)'],
            ['1 Date (day, month, year)', 'Structure', 'day, month, year packed together']
          ]
        }
      ],
      visualDemo: {
        visualType: 'memory-boxes',
        title: 'Packing a Student Record Under One Structure Name',
        caption: 'Mixed types live cleanly inside one named group.',
        steps: [
          { label: 'Member 1: student_name', detail: 'Text field (char[20]) = "Ananya"' },
          { label: 'Member 2: roll_number', detail: 'Whole integer (int) = 104' },
          { label: 'Member 3: marks', detail: 'Decimal (float) = 92.5' }
        ]
      },
      gameConfig: {
        mode: 'matching',
        title: 'Match Each Real-World Structure to Its Members (Page 1)',
        instructions: 'Pair each structure concept from Section 5.1 with the exact group of fields it bundles.',
        pairs: [
          { id: 'st1', left: 'Time structure', right: 'seconds, minutes, hours', explanation: 'Groups the 3 time units into one clock record.' },
          { id: 'st2', left: 'Date structure', right: 'day, month, year', explanation: 'Keeps calendar components together.' },
          { id: 'st3', left: 'Book structure', right: 'author, title, price, year', explanation: 'Stores text, price decimal, and year under one book record.' },
          { id: 'st4', left: 'Customer structure', right: 'name, telephone, city, category', explanation: 'Holds diverse customer contact details cleanly.' }
        ]
      },
      practiceQuestions: [
        {
          id: 'u5-t1-s1-q1',
          difficulty: 'Easy',
          question: 'Why does C provide structures in addition to arrays?',
          options: [
            'Arrays cannot hold integers',
            'Structures allow packing logically related data items of DIFFERENT data types under a single name',
            'Structures delete loops from C',
            'Arrays can only have 2 elements'
          ],
          correctIndex: 1,
          hint: 'See Section 5.1 Page 1!',
          explanation: 'Arrays only hold elements of the same type; structures group mixed data types together.'
        },
        {
          id: 'u5-t1-s1-q2',
          difficulty: 'Medium',
          question: 'Which set represents the members of a `City` structure listed in Unit 5 notes?',
          options: [
            'day, month, year',
            'name, country, population',
            'author, title, price',
            'seconds, minutes, hours'
          ],
          correctIndex: 1,
          hint: 'Think geography: city name, which nation, and how many people!',
          explanation: 'Page 1 lists City: name, country, population.'
        },
        {
          id: 'u5-t1-s1-q3',
          difficulty: 'Difficult',
          question: 'A variable inside a structure holding `roll_number` or `marks` is formally called a:',
          options: ['Subscript', 'Tag index', 'Structure member (element / field)', 'Loop counter'],
          correctIndex: 2,
          hint: 'Arrays have elements accessed by subscripts; structures have...?',
          explanation: 'Each attribute inside a structure definition is called a member or element.'
        }
      ],
      pointsToRemember: [
        'Arrays hold homogeneous (same-type) items; Structures hold heterogeneous (mixed-type) items.',
        'Structures organize complex real-world records cleanly under one variable name.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 1 • STAGE 2: Defining a Structure Template (Pages 1–3)
  // =========================================================================
  {
    id: 'c-u5-t1-s2',
    topicId: 'c-u5-t1',
    unitId: 'c-unit-5',
    courseId: 'c',
    stageNumber: 2,
    title: 'Defining a Structure Template (`struct tag_name { ... };`)',
    subtitle: 'Build Blueprints Like `struct book_bank` & Never Forget the Closing Semicolon',
    passingScorePercent: 60,
    xpReward: 105,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Design the Cookie Cutter Before Baking Any Cookies!',
        scenario:
          'Unlike `int x;` or `int arr[5];`, C does not know what a "Book" looks like until YOU teach it the blueprint first! Section 5.1.1 defines the blueprint using `struct tag_name { ... };`.',
        hookQuestion: 'When you write `struct book_bank { char title[20]; int pages; };`, does it allocate a variable in RAM right away?!',
        missionGoal:
          'Write clean structure template definitions (`struct book_bank`), identify tag names vs members, and avoid forgetting the trailing `;`.'
      },
      textbookNotes: {
        sectionRef: 'Unit-5: Structures • Section 5.1.1 Defining a Structure (Pages 1–3)',
        definition:
          'A structure definition describes a template format using the keyword `struct`, an optional tag name, member declarations inside `{ ... }`, and a mandatory terminating semicolon `;`.',
        keyPoints: [
          'Rule 1 (Page 2): The closing brace `}` MUST end with a semicolon `;`.',
          'Rule 2 (Page 2): Each member has its own independent data type and semicolon inside `{ }`.',
          'Rule 3 (Page 2): The tag name (`book_bank`) lets you declare variables of that structure later.',
          'Crucial note (Page 3): Defining a template declares **ZERO variables** — it only describes the format!'
        ]
      },
      learningObjectives: [
        'Write valid `struct tag_name { ... };` templates.',
        'Explain why defining a template allocates no variable storage by itself.'
      ],
      terminology: [
        { term: 'struct keyword', definition: 'C keyword that introduces a user-defined structure blueprint.' },
        { term: 'Tag Name', definition: 'Identifier after `struct` (such as `book_bank`) used to name the template.' },
        { term: 'Template', definition: 'Layout blueprint listing members without creating variables yet.' }
      ],
      explanation: `### Syntax of a Structure Definition (Page 2)
\`\`\`c
struct book_bank {
    char title[20];
    char author[15];
    int pages;
    float price;
};
\`\`\`
1. **Keyword \`struct\`**: tells C a new composite layout begins.
2. **Tag name \`book_bank\`**: must be a valid identifier (letters, digits, \`_\` — NO spaces like \`book bank\`!).
3. **4 Members**: \`title\` (20 chars), \`author\` (15 chars), \`pages\` (int), \`price\` (float).
4. **Closing \`;\`**: forgetting \`;\` after \`}\` causes confusing errors right below the closing brace!`,
      realLifeExample:
        'A house architect\'s blueprint on paper shows Bedroom, Kitchen, and Bathroom sizes — nobody can sleep in the blueprint until you build an actual house from it!',
      visualDemo: {
        visualType: 'memory-boxes',
        title: 'Template Layout Diagram: struct book_bank (Page 3)',
        caption: 'The blueprint defines 4 compartments before any variable is created.',
        steps: [
          { label: 'title', detail: 'Array of 20 characters' },
          { label: 'author', detail: 'Array of 15 characters' },
          { label: 'pages & price', detail: 'Integer (pages) + Floating-point number (price)' }
        ]
      },
      gameConfig: {
        mode: 'sequence',
        title: 'Assemble a Valid struct Template in Order',
        instructions: 'Order the 4 parts of a C structure definition from top to bottom.',
        sequenceItems: [
          { id: 't1', label: 'struct book_bank', detail: 'Keyword struct followed by valid tag_name (no spaces)' },
          { id: 't2', label: '{', detail: 'Opening curly brace' },
          { id: 't3', label: 'char title[20]; int pages; float price;', detail: 'Independent member declarations' },
          { id: 't4', label: '};', detail: 'Closing brace + MANDATORY semicolon!' }
        ]
      },
      codeSnippet: `#include <stdio.h>

struct book_bank {
    char title[20];
    char author[15];
    int pages;
    float price;
};

int main() {
    struct book_bank b1 = {"Let Us C", "Kanetkar", 400, 350.0f};
    printf("Title: %s | Pages: %d | Price: %.2f\\n", b1.title, b1.pages, b1.price);
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'struct book_bank {', explanation: 'Starts template named book_bank.' },
        { line: '};', explanation: 'Terminates the structure template statement.' }
      ],
      expectedOutput: 'Title: Let Us C | Pages: 400 | Price: 350.00',
      codingLab: {
        title: 'Define struct time_card Template & Print a Record',
        challenge:
          'Define `struct time_card` with three `int` members (`hours`, `minutes`, `seconds`), create one variable `{9, 45, 30}`, and print `09:45:30`.',
        starterCode: `#include <stdio.h>

// Define struct time_card with hours, minutes, seconds

int main() {
    struct time_card t = {9, 45, 30};
    printf("%02d:%02d:%02d\\n", t.hours, t.minutes, t.seconds);
    return 0;
}`,
        expectedOutput: '09:45:30',
        validationKeywords: ['struct time_card', 'int hours;', '};'],
        hints: ['struct time_card { int hours; int minutes; int seconds; };']
      },
      practiceQuestions: [
        {
          id: 'u5-t1-s2-q1',
          difficulty: 'Easy',
          question: 'Which punctuation mark MUST appear immediately after the closing `}` of a `struct` definition?',
          options: [':', '.', ';', ','],
          correctIndex: 2,
          hint: 'See Rule 1 on Page 2 of your notes.',
          explanation: 'A struct definition is treated as a declaration statement and must end with `;`.'
        },
        {
          id: 'u5-t1-s2-q2',
          difficulty: 'Medium',
          question: 'In `struct book_bank { ... };`, what is `book_bank` called?',
          options: ['A structure variable', 'The structure tag (tag name)', 'A member field', 'A pointer'],
          correctIndex: 1,
          hint: 'Page 3 says: "book_bank is the name of the structure and is called the structure ___."',
          explanation: 'book_bank is the structure tag name used later to declare variables.'
        },
        {
          id: 'u5-t1-s2-q3',
          difficulty: 'Difficult',
          question: 'Why does defining `struct book_bank { char title[20]; float price; };` at the top of a file NOT reserve 24 bytes for a book yet?',
          options: [
            'Because templates cannot be global',
            'Because defining a template only describes a format; memory is reserved only when variables are declared',
            'Because float takes 0 bytes',
            'Because char arrays stay on disk'
          ],
          correctIndex: 1,
          hint: 'Think blueprint vs real house!',
          explanation: 'Page 3 notes explicitly that a structure definition has not declared any variables yet.'
        }
      ],
      pointsToRemember: [
        'Every struct template MUST end with `};`.',
        'A template defines a layout only — no variable memory exists until variables are declared.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 1 • STAGE 3: Arrays vs Structures (Section 5.1.2 Pages 3–4)
  // =========================================================================
  {
    id: 'c-u5-t1-s3',
    topicId: 'c-u5-t1',
    unitId: 'c-unit-5',
    courseId: 'c',
    stageNumber: 3,
    title: 'Arrays vs Structures (Section 5.1.2 Showdown)',
    subtitle: 'Same-Type Derived vs Mixed-Type Programmer-Defined & Spotting PDF Syntax Typos',
    passingScorePercent: 60,
    xpReward: 105,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Both Are "Structured Data Types" — So What Actually Separates Them?!',
        scenario:
          'Examiners love Section 5.1.2 (Pages 3–4): comparing Arrays and Structures! Both organize multi-item data neatly, yet differ in type rules, how they are declared, and how slots are accessed.',
        hookQuestion: 'Which one lets you declare & use a variable directly without designing a template first: Array or Structure?!',
        missionGoal: 'Master all 4 textbook comparison points (Section 5.1.2) and catch typos in the printed PDF table (`Float`, space in `book bank`).'
      },
      textbookNotes: {
        sectionRef: 'Unit-5: Structures • Section 5.1.2 Arrays Vs Structures (Pages 3–4)',
        definition:
          'Arrays are derived, built-in-like collections of homogeneous elements accessed by integer subscript `[i]`, whereas structures are programmer-defined templates packing heterogeneous members accessed by `.` member name.',
        keyPoints: [
          'Data types: Array = SAME type only; Structure = DIFFERENT types allowed.',
          'Category: Array = derived data type; Structure = programmer-defined (user-defined) data type.',
          'Setup: Array declares & uses immediately (`float height[50];`); Structure needs template design first (unless combined inline).',
          'PDF Typo Alert (Pages 3–4): `Float height[50]` should be lowercase `float`, and `struct book bank` MUST use an underscore `book_bank`!'
        ]
      },
      learningObjectives: [
        'Compare Arrays vs Structures accurately for theory exams.',
        'Spot real C syntax errors like capitalized Float or spaces inside tag names.'
      ],
      terminology: [
        { term: 'Derived Data Type', definition: 'Type built directly from a base type syntax (like int[] or *).' },
        { term: 'Programmer-Defined Type', definition: 'Custom type blueprint designed by the programmer (like struct).' }
      ],
      explanation: `### Section 5.1.2 Exact Comparison Table (Pages 3–4)
Look carefully at how your notes compare them AND watch out for two printed PDF typos:
- PDF prints \`Float height[50]\` with capital \`F\` -> C is case-sensitive, so always write lowercase **\`float\`**!
- PDF prints \`struct book bank\` with a space -> identifiers CANNOT contain spaces; use **\`struct book_bank\`**!`,
      realLifeExample:
        'An egg carton holds 12 identical eggs (Array). A bento lunchbox holds rice, curry, fruit, and a spoon in custom-shaped compartments (Structure)!',
      comparisonTables: [
        {
          title: 'Arrays vs Structures (Unit 5 Section 5.1.2)',
          headers: ['Feature', 'Arrays', 'Structures'],
          rows: [
            ['Element Types', 'Related data of SAME type', 'Elements of DIFFERENT types allowed'],
            ['Type Category', 'Derived data type', 'Programmer-defined data type'],
            ['Declaration Flow', 'Declare array variable & use directly', 'Design template first before declaring variables'],
            ['Access Syntax', 'Subscript index: height[0]', 'Dot member: book1.price']
          ]
        }
      ],
      visualDemo: {
        visualType: 'memory-boxes',
        title: 'Array Locker vs Structure Compartment Box',
        caption: 'Identical boxes indexed 0..49 vs custom-labeled compartments.',
        steps: [
          { label: 'float height[50]', detail: '50 identical float lockers accessed by height[0] .. height[49].' },
          { label: 'struct book_bank b1', detail: 'Mixed boxes accessed by name: b1.title, b1.author, b1.pages, b1.price.' }
        ]
      },
      gameConfig: {
        mode: 'classify',
        title: 'Array vs Structure Classifier (Section 5.1.2)',
        instructions: 'Sort each rule into Array or Structure!',
        buckets: [
          { id: 'arr', label: 'Array', color: 'indigo' },
          { id: 'str', label: 'Structure', color: 'emerald' }
        ],
        classifyItems: [
          { id: 'as1', prompt: 'Collection of elements strictly of the SAME data type', correctBucketId: 'arr', explanation: 'Arrays are homogeneous.' },
          { id: 'as2', prompt: 'Packs elements of DIFFERENT data types under one name', correctBucketId: 'str', explanation: 'Structures are heterogeneous.' },
          { id: 'as3', prompt: 'Behaves like built-in type — declare and use right away', correctBucketId: 'arr', explanation: 'No template design step needed for int a[10];.' },
          { id: 'as4', prompt: 'Programmer-defined template designed before creating variables', correctBucketId: 'str', explanation: 'Structures require template format first.' }
        ]
      },
      codeSnippet: `#include <stdio.h>

struct book_bank {
    char title[20];
    int pages;
    float price;
};

int main() {
    float height[3] = {165.0f, 172.5f, 158.0f}; // lowercase 'float'
    struct book_bank b = {"C Notes", 110, 85.5f};

    printf("Array[1]: %.1f | Book: %s (%d pgs)\\n", height[1], b.title, b.pages);
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'float height[3]', explanation: 'Same-type array accessed via index [1].' },
        { line: 'struct book_bank b', explanation: 'Mixed-type struct accessed via .title and .pages.' }
      ],
      expectedOutput: 'Array[1]: 172.5 | Book: C Notes (110 pgs)',
      codingLab: {
        title: 'Fix the PDF Typo Snippet & Run Both Array + Struct',
        challenge:
          'Declare a valid `float temps[2] = {36.5f, 37.2f};` and `struct item { char code[6]; int qty; } box = {"A101", 12};`, then print `37.2 | A101 x 12`.',
        starterCode: `#include <stdio.h>

// Fix any tag-name spacing & define struct item

int main() {
    float temps[2] = {36.5f, 37.2f};
    struct item box = {"A101", 12};

    printf("%.1f | %s x %d\\n", temps[1], box.code, box.qty);
    return 0;
}`,
        expectedOutput: '37.2 | A101 x 12',
        validationKeywords: ['struct item', 'float temps'],
        hints: ['struct item { char code[6]; int qty; };']
      },
      practiceQuestions: [
        {
          id: 'u5-t1-s3-q1',
          difficulty: 'Easy',
          question: 'Which statement in Section 5.1.2 accurately classifies Arrays vs Structures?',
          options: [
            'Array is programmer-defined; Structure is built-in',
            'Array is a derived data type (same type); Structure is programmer-defined (mixed types)',
            'Both forbid different types',
            'Both use subscripts [0]'
          ],
          correctIndex: 1,
          hint: 'Check the first two rows of Section 5.1.2 table!',
          explanation: 'Arrays are derived homogeneous types; structures are programmer-defined heterogeneous types.'
        },
        {
          id: 'u5-t1-s3-q2',
          difficulty: 'Medium',
          question: 'Spot the compiler error if someone copies `struct book bank { int pages; };` straight from a textbook typo:',
          options: [
            'int cannot be used in struct',
            'Spaces are illegal inside a tag identifier — must be book_bank',
            'Missing void',
            'Braces should be parentheses'
          ],
          correctIndex: 1,
          hint: 'What happens if a tag name has a space in C?',
          explanation: 'Identifiers in C cannot contain spaces; write `book_bank` with an underscore.'
        },
        {
          id: 'u5-t1-s3-q3',
          difficulty: 'Difficult',
          question: 'In Section 5.1.2 table, valid subscripts for `float height[50];` span:',
          options: ['1 to 50', '0 to 49', '0 to 50', '1 to 49'],
          correctIndex: 1,
          hint: 'Page 4 explicitly says: "Any subscripts ___ to ___ are valid."',
          explanation: 'C uses 0-based indexing, so size 50 gives indices 0 through 49.'
        }
      ],
      pointsToRemember: [
        'Array = homogeneous + derived + `[index]`; Structure = heterogeneous + programmer-defined + `.member`.',
        'Always write `float` lowercase and never put spaces in struct tag names.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 1 • STAGE 4: Designing Real-World Records (Page 1 Catalog)
  // =========================================================================
  {
    id: 'c-u5-t1-s4',
    topicId: 'c-u5-t1',
    unitId: 'c-unit-5',
    courseId: 'c',
    stageNumber: 4,
    title: 'Designing Real-World Records (`Date`, `Address`, `Inventory`, `Customer`)',
    subtitle: 'Choosing Exact C Member Types for Any Real Software Domain',
    passingScorePercent: 60,
    xpReward: 110,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Turn Page 1 Bullet Ideas Into Clean Compiling C Blueprints!',
        scenario:
          'Page 1 lists seven classic structures: `Time`, `Date`, `Book`, `City`, `Address`, `Inventory`, and `Customer`. How do you pick between `int`, `float`, `long`, and `char[]` for each attribute?',
        hookQuestion: 'Should a Customer `telephone` number be stored as `int` or `char telephone[15]`?! (Think leading zeros like `022-...` or 10+ digits!)',
        missionGoal: 'Select accurate C member types when designing real-world structures.'
      },
      textbookNotes: {
        sectionRef: 'Unit-5: Structures • Section 5.1 Entity Modeling (Page 1)',
        definition:
          'Designing a structure template means choosing appropriate C scalar types (`int`, `float`, `double`, `char`) and fixed-length `char[]` strings for each real-world attribute.',
        keyPoints: [
          'Use `char[]` for names, cities, street names, and phone numbers (preserves formatting & leading zeros).',
          'Use `int` for counts, days, months, years, stock, and door numbers.',
          'Use `float`/`double` for currency (`price`, `value`, `salary`) and measurements.'
        ]
      },
      learningObjectives: [
        'Model real-world entities cleanly as C structs.',
        'Pick char[] instead of int for formatted identifiers like phone numbers or codes.'
      ],
      terminology: [
        { term: 'Member Buffer Sizing', definition: 'Choosing char field length like char name[30] large enough for text + \\0.' }
      ],
      explanation: `### Choosing Smart Member Types
- **\`Date\`**: \`int day; int month; int year;\` (or \`char month[10]\` if storing \`"January"\` like Page 8!).
- **\`Inventory\`**: \`char item[25]; int stock; float value;\`
- **\`Customer\`**: \`char name[25]; char telephone[15]; char city[20]; char category;\` (e.g., \`'A'\` VIP tier!).
- Why \`char telephone[15]\`? A regular 32-bit signed \`int\` maxes out around 2.14 billion — a 10-digit Indian phone number like \`9876543210\` **overflows \`int\`**!`,
      realLifeExample:
        'Using `char phone[15]` lets your customer record safely keep `"+91-9876543210"` without losing `+`, `-`, or leading `0`s!',
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'Modeling Inventory & Customer Records',
        caption: 'Matching each field to the safest C data type.',
        steps: [
          { label: 'char item[20]', detail: 'Product name text + null terminator \\0' },
          { label: 'int stock', detail: 'Whole item count (e.g., 45 units)' },
          { label: 'float value', detail: 'Unit price with decimals (e.g., 199.50)' }
        ]
      },
      gameConfig: {
        mode: 'matching',
        title: 'Pick the Best C Type for Each Struct Member',
        instructions: 'Match each real-world attribute to its safest C declaration.',
        pairs: [
          { id: 'mt1', left: '10-digit phone with leading 0 / +91', right: 'char telephone[16];', explanation: 'Preserves formatting and avoids 32-bit int overflow.' },
          { id: 'mt2', left: 'Inventory unit count in warehouse', right: 'int stock;', explanation: 'Whole numbers of physical items.' },
          { id: 'mt3', left: 'Book retail cost with paise/cents', right: 'float price;', explanation: 'Supports fractional decimal currency.' },
          { id: 'mt4', left: 'Calendar year (e.g., 2026)', right: 'int year;', explanation: 'Simple 4-digit whole integer.' }
        ]
      },
      codeSnippet: `#include <stdio.h>

struct Inventory {
    char item[25];
    int stock;
    float value;
};

int main() {
    struct Inventory inv = {"Keyboard", 25, 899.50f};
    printf("Item: %s | Qty: %d | Value: %.2f\\n", inv.item, inv.stock, inv.value);
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'char item[25];', explanation: 'Fits product names up to 24 chars + \\0.' },
        { line: 'int stock; float value;', explanation: 'Stores whole quantity and decimal price cleanly.' }
      ],
      expectedOutput: 'Item: Keyboard | Qty: 25 | Value: 899.50',
      codingLab: {
        title: 'Model `struct City` from Page 1',
        challenge:
          'Define `struct City` with `char name[20];`, `char country[20];`, and `long population;`, initialize `{"Pune", "India", 7200000}`, and print `Pune, India: 7200000`.',
        starterCode: `#include <stdio.h>

// Define struct City (name, country, population)

int main() {
    struct City c = {"Pune", "India", 7200000};
    printf("%s, %s: %ld\\n", c.name, c.country, c.population);
    return 0;
}`,
        expectedOutput: 'Pune, India: 7200000',
        validationKeywords: ['struct City', 'population'],
        hints: ['struct City { char name[20]; char country[20]; long population; };']
      },
      practiceQuestions: [
        {
          id: 'u5-t1-s4-q1',
          difficulty: 'Easy',
          question: 'Which member type fits `price` or `salary` best inside a struct?',
          options: ['char', 'int', 'float or double', 'void'],
          correctIndex: 2,
          hint: 'Prices can have decimal fractions like 120.50.',
          explanation: 'float or double represents fractional monetary values.'
        },
        {
          id: 'u5-t1-s4-q2',
          difficulty: 'Medium',
          question: 'Why is `char telephone[15]` safer than `int telephone` for mobile numbers?',
          options: [
            'char takes 100 bytes',
            '10-digit numbers like 9876543210 exceed typical 32-bit int limits (~2.14B) and drop leading 0s',
            'int cannot be used in structs',
            'printf cannot print ints'
          ],
          correctIndex: 1,
          hint: 'Compare max 32-bit signed int (2,147,483,647) with 9,876,543,210!',
          explanation: 'Strings safely hold arbitrarily long digits, leading zeros, and + country codes.'
        },
        {
          id: 'u5-t1-s4-q3',
          difficulty: 'Difficult',
          question: 'Why might a struct `Address` need BOTH `int door_no` AND `char street[40]`?',
          options: [
            'C requires at least 2 types',
            'Because door numbers are numeric while street names contain words/spaces',
            'Structures cannot hold two ints',
            'Otherwise semicolon fails'
          ],
          correctIndex: 1,
          hint: 'Real attributes match natural data kinds.',
          explanation: 'Structures shine precisely because numeric and string attributes stay in natural types together.'
        }
      ],
      pointsToRemember: [
        'Match each member to its safest type (`char[]` for text/phones, `int` for counts, `float`/`double` for decimals).',
        'Remember extra `+1` byte in `char name[N]` for the `\\0` string terminator.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 1 • STAGE 5: Mixing Arrays Inside Structures & Memory Footprint
  // =========================================================================
  {
    id: 'c-u5-t1-s5',
    topicId: 'c-u5-t1',
    unitId: 'c-unit-5',
    courseId: 'c',
    stageNumber: 5,
    title: 'Arrays Inside Structures & Measuring Struct Size (`sizeof`)',
    subtitle: 'How `char title[20]` and `int marks[5]` Sit Side by Side Inside One Struct Box',
    passingScorePercent: 60,
    xpReward: 115,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Structures Can Contain Arrays Too — Even Strings and Score Lists!',
        scenario:
          'Look closely at `struct book_bank` on Page 2: `char title[20]; char author[15]; int pages; float price;`. That puts TWO character arrays right inside one struct alongside `int` and `float`!',
        hookQuestion: 'If `Student` holds `char name[12]` and `int marks[3]` (12 + 3×4 bytes), why should you ALWAYS use `sizeof(struct Student)` instead of guessing bytes by hand?!',
        missionGoal: 'Access array members inside a struct (`s.marks[0]`, `s.name`) and understand alignment/padding via `sizeof`.'
      },
      textbookNotes: {
        sectionRef: 'Unit-5: Structures • Compound Members & Memory Layout',
        definition:
          'A structure may contain arrays (like `char title[20]` or `int marks[3]`) as members; access elements by chaining `.` then `[i]`: `stu.marks[i]`.',
        keyPoints: [
          'Combine `.` (member) and `[i]` (array subscript): `s1.marks[2]`.',
          'Compulsory tip: always query `sizeof(s1)` rather than assuming tight byte packing because compilers may insert **padding bytes** for CPU alignment!'
        ]
      },
      learningObjectives: [
        'Access character and numeric array elements stored inside structures.',
        'Explain why sizeof(struct ...) can exceed the raw sum of member sizes (alignment padding).'
      ],
      terminology: [
        { term: 'Chained Access (s.arr[i])', definition: 'Left-to-right access: pick member `arr` on `s`, then index `[i]`.' },
        { term: 'Structure Padding', definition: 'Unused alignment bytes compilers insert between members for fast CPU reads.' }
      ],
      explanation: `### Point 1: Reading Arrays Stored Inside Structs
Suppose \`struct Student { char name[16]; int marks[3]; };\`
- \`s.name\` is the whole string (\`printf("%s", s.name)\`).
- \`s.name[0]\` is the FIRST letter of the name!
- \`s.marks[1]\` is the SECOND subject score!

### Point 2: Why \`sizeof\` Might Surprise You!
\`char a;\` (1 byte) + \`int b;\` (4 bytes) looks like \`5\` bytes, yet \`sizeof(struct S)\` is usually **\`8\` bytes** because the compiler adds 3 hidden **padding bytes** so \`b\` starts at a 4-byte boundary!`,
      realLifeExample:
        'When packing boxes onto warehouse pallets, leaving a tiny spacer gap keeps heavy 4-byte crates neatly aligned on forklift rails!',
      visualDemo: {
        visualType: 'memory-boxes',
        title: 'Chaining Dot (.) + Bracket ([i])',
        caption: 'Select struct box -> member -> array index.',
        steps: [
          { label: 'stu', detail: 'Struct variable holding name[16] and marks[3]' },
          { label: 'stu.marks[1]', detail: 'Enters marks member inside stu, then picks slot [1]!' }
        ]
      },
      gameConfig: {
        mode: 'predict-output',
        title: 'Arrays Inside Structs Output Predictor',
        instructions: 'Trace chained member + index expressions!',
        challenges: [
          {
            id: 'as-p1',
            prompt: 'What does `b.title[0]` print?',
            code: 'struct book { char title[10]; int pages; };\nstruct book b = {"Hello", 90};\nprintf("%c %d", b.title[1], b.pages);',
            options: ['H 90', 'e 90', 'Hello 90', 'Compile error'],
            correctIndex: 1,
            explanation: 'b.title is "Hello", and index [1] is \'e\'!'
          },
          {
            id: 'as-p2',
            prompt: 'Sum of 3 subject marks inside `stu.marks[3]`:',
            code: 'struct S { int marks[3]; } s = {{80, 90, 70}};\nprintf("%d", s.marks[0] + s.marks[2]);',
            options: ['170', '150', '160', '240'],
            correctIndex: 1,
            explanation: 's.marks[0] (80) + s.marks[2] (70) = 150.'
          }
        ]
      },
      codeSnippet: `#include <stdio.h>

struct Student {
    char name[16];
    int marks[3];
};

int main() {
    struct Student s = {"Kabir", {85, 92, 88}};
    int total = s.marks[0] + s.marks[1] + s.marks[2];
    printf("%s -> Total: %d | Initial: %c | sizeof: %zu\\n",
           s.name, total, s.name[0], sizeof(s));
    return 0;
}`,
      lineByLineExplanation: [
        { line: '{"Kabir", {85, 92, 88}}', explanation: 'Nested braces initialize the char array and int array inside Student.' },
        { line: 's.name[0]', explanation: 'Reads the very first character (\'K\') of the embedded string.' }
      ],
      expectedOutput: 'Kabir -> Total: 265 | Initial: K | sizeof: 28',
      codingLab: {
        title: 'Average Embedded Subject Marks Array in a Struct',
        challenge:
          'Complete the loop over `s.marks` (3 ints: `{75, 85, 95}`) inside `struct Student` and print `Maya Avg: 85.0`.',
        starterCode: `#include <stdio.h>

struct Student {
    char name[16];
    int marks[3];
};

int main() {
    struct Student s = {"Maya", {75, 85, 95}};
    int sum = 0;

    // Loop i = 0..2 summing s.marks[i]

    printf("%s Avg: %.1f\\n", s.name, sum / 3.0);
    return 0;
}`,
        expectedOutput: 'Maya Avg: 85.0',
        validationKeywords: ['s.marks[i]', 'sum'],
        hints: ['for (int i = 0; i < 3; i++) sum += s.marks[i];']
      },
      practiceQuestions: [
        {
          id: 'u5-t1-s5-q1',
          difficulty: 'Easy',
          question: 'How do you access the 3rd mark stored inside `struct Student s` having `int marks[5]`?',
          options: ['s[2].marks', 's.marks[2]', 'marks.s[2]', 's->marks[3]'],
          correctIndex: 1,
          hint: 'Struct variable -> dot -> array member -> 0-based index [2].',
          explanation: 's.marks selects the array member, and [2] selects the 3rd (0-based) score.'
        },
        {
          id: 'u5-t1-s5-q2',
          difficulty: 'Medium',
          question: 'What does `b.author[0]` access for `struct book_bank b` (Page 2)?',
          options: ['The entire author name', 'The first character of the author string', 'The number of pages', 'An address only'],
          correctIndex: 1,
          hint: 'author is `char author[15]`.',
          explanation: 'Indexing `[0]` into `b.author` retrieves its first `char`.'
        },
        {
          id: 'u5-t1-s5-q3',
          difficulty: 'Difficult',
          question: 'Why can `sizeof(struct Demo)` be slightly larger than adding up the individual member sizes manually?',
          options: [
            'GCC double-counts ints',
            'Compilers insert alignment padding bytes between members',
            'Strings expand dynamically',
            'Semicolon adds 4 bytes'
          ],
          correctIndex: 1,
          hint: 'Think of CPU 4-byte / 8-byte alignment boundaries.',
          explanation: 'Alignment padding keeps multi-byte members on aligned memory addresses.'
        }
      ],
      pointsToRemember: [
        'Chain `structVar.arrayMember[index]` to reach elements inside embedded arrays.',
        'Always use `sizeof(structVar)` rather than assuming zero padding.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 1 • STAGE 6: Topic 1 Lab — Build & Inspect `struct book_bank`
  // =========================================================================
  {
    id: 'c-u5-t1-s6',
    topicId: 'c-u5-t1',
    unitId: 'c-unit-5',
    courseId: 'c',
    stageNumber: 6,
    title: 'Topic 1 Lab: Build & Inspect `struct book_bank` (Pages 2–3)',
    subtitle: 'Put Section 5.1 Blueprints Into Action With Live C Compilation & Output',
    passingScorePercent: 60,
    xpReward: 125,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Build the Exact Library Book Blueprint from Your PDF Notes!',
        scenario:
          'Pages 2–3 introduce `struct book_bank` with `title`, `author`, `pages`, and `price`. Let us put all 4 fields into a live C program, store two books, and compute their total combined cost!',
        hookQuestion: 'How do you access and add the prices of two separate `struct book_bank` variables `b1` and `b2`?!',
        missionGoal: 'Define `struct book_bank`, create multiple books, and combine their numeric fields cleanly.'
      },
      textbookNotes: {
        sectionRef: 'Unit-5: Structures • Section 5.1 Lab Recap (Pages 1–4)',
        definition:
          'Once a template (`struct book_bank`) is defined ending with `};`, you can instantiate multiple variables and access every heterogeneous member via the `.` operator.',
        keyPoints: [
          'Always verify valid C identifier for tag name (`book_bank`, not `book bank`).',
          'Close template with `};`.',
          'Combine numeric fields just like normal variables: `b1.price + b2.price`.'
        ]
      },
      learningObjectives: [
        'Write a complete compiling C program using struct book_bank.',
        'Perform arithmetic across members of two separate structure variables.'
      ],
      terminology: [
        { term: 'Instance', definition: 'An actual structure variable created from a structure template.' }
      ],
      explanation: `### Quick Topic 1 Recap Before Coding
1. **Why Struct?** Packs \`title\`, \`author\`, \`pages\`, \`price\` together.
2. **Template Rule:** \`struct tag_name { ... };\` — remember the trailing \`;\`.
3. **Member Arithmetic:** \`b1.pages + b2.pages\` works identically to regular \`int\` addition!`,
      realLifeExample:
        'An online bookstore shopping cart adds `book1.price + book2.price` cleanly right before checkout!',
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'Two Instances Sharing One Blueprint',
        caption: 'b1 and b2 follow the exact same struct book_bank template.',
        steps: [
          { label: 'b1', detail: '"C Basics", "Goel", 250, 120.50' },
          { label: 'b2', detail: '"Data Struct", "Sen", 310, 199.50' },
          { label: 'Combined', detail: 'Total Pages = 560 | Total Cost = 320.00' }
        ]
      },
      gameConfig: {
        mode: 'mistake-finder',
        title: 'Final Template Bug Check!',
        instructions: 'Catch the syntax error before running your Topic 1 lab!',
        challenges: [
          {
            id: 't1l-1',
            prompt: 'Why does this code fail right at `int main()`?',
            code: 'struct book_bank {\n    char title[20];\n    float price;\n}\nint main() { return 0; }',
            options: ['float price is invalid', 'Missing semicolon ; after closing } of struct book_bank!', 'char title[20] too big', 'Nothing wrong'],
            correctIndex: 1,
            explanation: 'Without `;` after `}`, the compiler reads `struct book_bank { ... } int main()` as an illegal return type / missing semicolon!'
          },
          {
            id: 't1l-2',
            prompt: 'Which declaration properly instantiates a variable from `struct book_bank`?',
            code: 'struct book_bank { int pages; };',
            options: ['book_bank b1;', 'struct book_bank b1;', 'struct b1;', 'new book_bank b1;'],
            correctIndex: 1,
            explanation: 'Without typedef, you MUST keep the `struct` keyword: `struct book_bank b1;`.'
          }
        ]
      },
      codeSnippet: `#include <stdio.h>

struct book_bank {
    char title[20];
    char author[15];
    int pages;
    float price;
};

int main() {
    struct book_bank b1 = {"BASIC", "Balagurusamy", 250, 120.50f};
    struct book_bank b2 = {"C Primer", "Ritchie", 280, 179.50f};

    printf("Total Pages: %d\\n", b1.pages + b2.pages);
    printf("Total Cost : %.2f\\n", b1.price + b2.price);
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'b1.pages + b2.pages', explanation: 'Adds integer pages from two distinct book variables.' },
        { line: 'b1.price + b2.price', explanation: 'Adds floating-point prices -> 300.00.' }
      ],
      expectedOutput: `Total Pages: 530
Total Cost : 300.00`,
      codingLab: {
        title: 'Compute Total Pages & Total Price of Two Books',
        challenge:
          'Define `struct book_bank` (`title[20]`, `author[15]`, `pages`, `price`), create `b1 = {"Algorithms", "CLRS", 400, 550.00f}` and `b2 = {"ANSI C", "K&R", 272, 250.00f}`, and print `Pages: 672 | Cost: 800.00`.',
        starterCode: `#include <stdio.h>

// Define struct book_bank

int main() {
    struct book_bank b1 = {"Algorithms", "CLRS", 400, 550.00f};
    struct book_bank b2 = {"ANSI C", "K&R", 272, 250.00f};

    // Compute totalPages and totalCost
    printf("Pages: %d | Cost: %.2f\\n", totalPages, totalCost);
    return 0;
}`,
        expectedOutput: 'Pages: 672 | Cost: 800.00',
        validationKeywords: ['struct book_bank', 'b1.pages', 'b2.price'],
        hints: ['int totalPages = b1.pages + b2.pages; float totalCost = b1.price + b2.price;']
      },
      practiceQuestions: [
        {
          id: 'u5-t1-s6-q1',
          difficulty: 'Easy',
          question: 'Without `typedef`, how do you declare `b1` of template `struct book_bank` inside `main()`?',
          options: ['book_bank b1;', 'struct book_bank b1;', 'int book_bank b1;', 'struct b1;'],
          correctIndex: 1,
          hint: 'Must include keyword `struct` plus tag name.',
          explanation: 'In C, structure tag types always require writing `struct tag_name var;` unless typedef is used.'
        },
        {
          id: 'u5-t1-s6-q2',
          difficulty: 'Medium',
          question: 'Which statement adds the integer `pages` of `b1` and `b2`?',
          options: ['b1 + b2.pages', 'b1.pages + b2.pages', 'pages(b1) + pages(b2)', 'b1->pages + b2'],
          correctIndex: 1,
          hint: 'Select `.pages` on EACH variable individually.',
          explanation: 'You must qualify each member separately with its owning structure variable name.'
        },
        {
          id: 'u5-t1-s6-q3',
          difficulty: 'Difficult',
          question: 'What happens if you try to write `b1 + b2` directly on two `struct book_bank` variables in C?',
          options: [
            'Adds all fields automatically',
            'Compile error: C does not support `+` directly on whole structs',
            'Joins titles',
            'Adds only prices'
          ],
          correctIndex: 1,
          hint: 'Does C overload `+` for structures?',
          explanation: 'C has no built-in `+` operator for whole structures — always operate on individual members.'
        }
      ],
      pointsToRemember: [
        'Use `struct book_bank b1, b2;` to instantiate variables from a template.',
        'Operate on numeric members directly (`b1.price + b2.price`), not whole structs (`b1 + b2`).'
      ]
    }
  }
];
