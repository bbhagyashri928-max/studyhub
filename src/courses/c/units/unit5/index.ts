import { Unit, Quiz } from '@/types';

export const cUnit5: Unit = {
  id: 'c-unit-5',
  courseId: 'c',
  unitNumber: 5,
  title: 'Unit 5 – Structures in C',
  description:
    'Master heterogeneous user-defined data types in C: what structures are and how they differ from arrays, defining structure templates, declaring structure variables, typedef aliases, referencing members (dot operator) and whole structures, compile-time initialization rules, and arrays of structures.',
  estimatedHours: 8.0,
  quizId: 'quiz-c-5',
  published: true,
  topics: [
    {
      id: 'c-u5-t1',
      unitId: 'c-unit-5',
      courseId: 'c',
      order: 1,
      title: 'What is Structure & Defining Templates',
      summary:
        'Why homogeneous arrays cannot pack mixed record data, defining struct tag_name templates ending with a semicolon, and comparing Arrays vs Structures.',
      content: {
        definition:
          'A structure in C is a programmer-defined constructed data type that groups logically related variables of different data types under a single name.',
        syntax: `struct tag_name {
    data_type member1;
    data_type member2;
};`,
        codeSnippet: `#include <stdio.h>

struct book_bank {
    char title[20];
    char author[15];
    int pages;
    float price;
};

int main() {
    struct book_bank b1 = {"C Guide", "Ritchie", 250, 120.50f};
    printf("%s by %s (%d pages, Rs %.2f)\\n", b1.title, b1.author, b1.pages, b1.price);
    return 0;
}`,
        keyConcepts: [
          'Arrays hold elements of the SAME type; structures pack fields of DIFFERENT types together.',
          'Defining a structure template describes a layout only and allocates zero variable memory until variables are declared.',
          'The closing brace of every struct definition MUST end with a semicolon (;).'
        ],
        quickRevision: [
          'Struct template ends with };',
          'Members have independent data types and names',
          'Real-world records: Time, Date, Book, City, Address, Inventory, Customer'
        ]
      }
    },
    {
      id: 'c-u5-t2',
      unitId: 'c-unit-5',
      courseId: 'c',
      order: 2,
      title: 'Structure Declarations & Variable Memory',
      summary:
        'Declare structure variables separately or combined with templates, understand why members alone take no RAM, and see why tagless anonymous structs are limited.',
      content: {
        definition:
          'Structure variable declaration reserves actual RAM for every member defined inside a structure template.',
        syntax: `struct book_bank book1, book2, book3;`,
        codeSnippet: `#include <stdio.h>

struct book_bank {
    char title[20];
    int pages;
    float price;
} book1 = {"Basics", 180, 99.5f};

int main() {
    struct book_bank book2 = {"Pointers", 320, 240.0f};
    printf("%s (%d) | %s (%d)\\n", book1.title, book1.pages, book2.title, book2.pages);
    return 0;
}`,
        keyConcepts: [
          'Four parts of declaration: keyword struct, tag name, comma-separated variable names, semicolon.',
          'Structure members by themselves are NOT variables and reserve no RAM until associated with a struct variable.',
          'Anonymous structs without a tag name cannot be referenced elsewhere in the program later.'
        ],
        quickRevision: [
          'Template = blueprint (0 bytes); variable = real memory instance',
          'Separate vs combined definition-and-declaration styles',
          'Tag names allow reusing the same layout across functions'
        ]
      }
    },
    {
      id: 'c-u5-t3',
      unitId: 'c-unit-5',
      courseId: 'c',
      order: 3,
      title: 'Structure Type Declarations (typedef) & Functions',
      summary:
        'Use typedef struct to create clean short type aliases, pass and return whole structures in functions, and realize complex number addition.',
      content: {
        definition:
          'typedef assigns an alias type name to a structure definition so variables can be declared cleanly without repeating the struct keyword.',
        syntax: `typedef struct {
    type member1;
    type member2;
} type_name;`,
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
    Complex sum = add(a, b);
    printf("Sum = %.1f + %.1fi\\n", sum.real, sum.img);
    return 0;
}`,
        keyConcepts: [
          'The typedef identifier is a new TYPE name alias, NOT a variable name.',
          'Functions can accept structure arguments by value and return a structure directly.',
          'Real-world example: Complex numbers with double real and double img fields added by add(c1, c2).'
        ],
        quickRevision: [
          'typedef creates a type alias ending with } TypeName;',
          'Structs can be passed to and returned from functions by value',
          'Avoid defining variable lists inside a typedef declaration'
        ]
      }
    },
    {
      id: 'c-u5-t4',
      unitId: 'c-unit-5',
      courseId: 'c',
      order: 4,
      title: 'Referencing Structure Members & Whole Structures',
      summary:
        'Connect variables and fields with the dot operator (.), assign strings with strcpy() vs numeric =, read scanf() inputs cleanly, and copy whole structs safely.',
      content: {
        definition:
          'Individual members of a structure variable are accessed via the member (dot / period) operator: var_name.member_name, while whole structs of identical type support = copy.',
        syntax: `strcpy(book1.title, "BASIC");
book1.pages = 250;
scanf("%s %d", book1.title, &book1.pages);`,
        codeSnippet: `#include <stdio.h>
#include <string.h>

struct personal {
    char name[20];
    int day;
    char month[10];
    int year;
    float salary;
};

int main() {
    struct personal p1;
    strcpy(p1.name, "M.L.Goel");
    p1.day = 10;
    strcpy(p1.month, "January");
    p1.year = 1945;
    p1.salary = 4500.0f;

    struct personal p2 = p1; // Whole-structure copy works!
    printf("%s %d %s %d %.2f\\n", p2.name, p2.day, p2.month, p2.year, p2.salary);
    return 0;
}`,
        keyConcepts: [
          'Member names like price have no meaning without a struct variable connected via dot (.): book1.price.',
          'Use strcpy(s.title, "...") for char array members, and = for scalar int/float members.',
          'In scanf(), string members (p.name) need NO &, whereas scalar members (&p.day, &p.salary) DO require &.',
          'Whole-structure assignment (p2 = p1) copies every member; direct equality comparison (p1 == p2) is illegal in C.'
        ],
        quickRevision: [
          '. is called dot / member / period operator',
          'strcpy() for strings; = for numbers',
          'Whole struct copy works; == between two structs is a compile error'
        ]
      }
    },
    {
      id: 'c-u5-t5',
      unitId: 'c-unit-5',
      courseId: 'c',
      order: 5,
      title: 'Structure Initialization Rules & Arrays of Structures',
      summary:
        'Master the 4 compile-time structure initialization rules (order match, partial trailing zero/null defaults, no template init) plus arrays of structures.',
      content: {
        definition:
          'Structure variables may be initialized at compile time with curly braces matching member order; unspecified trailing fields automatically default to 0 or \\0.',
        syntax: `struct st_record {
    int weight;
    float height;
};
struct st_record student1 = {60, 180.75f};
struct st_record student2 = {53}; // height defaults to 0.0`,
        codeSnippet: `#include <stdio.h>

struct student {
    char name[20];
    int weight;
    float height;
};

int main() {
    struct student list[2] = {
        {"Asha", 54, 165.5f},
        {"Rohan"} // weight -> 0, height -> 0.0 automatically!
    };
    printf("%s: %d kg, %.1f cm\\n", list[0].name, list[0].weight, list[0].height);
    printf("%s: %d kg, %.1f cm\\n", list[1].name, list[1].weight, list[1].height);
    return 0;
}`,
        keyConcepts: [
          'Rule 1: C forbids initializing individual members inside the struct template itself.',
          'Rule 2: Brace values { ... } must match the exact declaration order inside the template.',
          'Rule 3 & 4: Partial initialization fills ONLY trailing missing members with 0 (numbers) or \\0 (chars/strings).',
          'Combining arrays + structs (struct student list[N]) lets programs store and search multi-record lists.'
        ],
        quickRevision: [
          'Cannot initialize inside struct { int x = 5; };',
          'Partial init leaves trailing numbers = 0 and strings = "\\0"',
          'Array of structs: list[i].member'
        ]
      }
    }
  ]
};

export const cUnit5Quiz: Quiz = {
  id: 'quiz-c-5',
  unitId: 'c-unit-5',
  courseId: 'c',
  unitTitle: 'Unit 5: Structures in C',
  title: 'Unit 5 Comprehensive Assessment',
  passingScorePercent: 70,
  questions: [
    {
      id: 'q5-1',
      question: 'Why do we use a structure instead of a regular array for a student record (name, roll_no, marks)?',
      options: [
        'Arrays cannot store integers',
        'A structure packs logically related elements of DIFFERENT data types under one name',
        'Structures run faster than CPU registers',
        'Arrays cannot be used inside main()'
      ],
      correctIndex: 1,
      explanation: 'Arrays require all items to share the same type, whereas a structure packs heterogeneous types together.'
    },
    {
      id: 'q5-2',
      question: 'Which punctuation mark MUST follow the closing curly brace } of a struct template definition?',
      options: ['Colon (:)', 'Comma (,)', 'Semicolon (;)', 'Period (.)'],
      correctIndex: 2,
      explanation: 'In C, `struct tag { ... };` is a statement/declaration and must end with `;`.'
    },
    {
      id: 'q5-3',
      question: 'How much variable RAM is reserved right when you define `struct book_bank { char title[20]; int pages; };` without declaring any variable?',
      options: [
        '24 bytes immediately allocated',
        '0 bytes — defining a template only describes a layout blueprint',
        '20 bytes',
        '4 bytes'
      ],
      correctIndex: 1,
      explanation: 'Members do not occupy variable storage in RAM until you declare structure variables like `struct book_bank b1;`.'
    },
    {
      id: 'q5-4',
      question: 'What is the main drawback of defining a tagless anonymous structure `struct { int x; } a, b;`?',
      options: [
        'Syntax error in C',
        'You cannot declare more variables of that structure type elsewhere in the program later',
        'Dot operator stops working',
        'Members become read-only'
      ],
      correctIndex: 1,
      explanation: 'Without a tag name (or typedef alias), no other declaration can reference that structure type later.'
    },
    {
      id: 'q5-5',
      question: 'In `typedef struct { double real; double img; } Complex;`, what is `Complex`?',
      options: [
        'A global variable stored in RAM',
        'A new type definition alias (NOT a variable) used to declare variables like `Complex c1;`',
        'A function call',
        'A header file'
      ],
      correctIndex: 1,
      explanation: '`typedef` names a type alias; you still declare variables using `Complex c1, c2;`.'
    },
    {
      id: 'q5-6',
      question: 'Which operator connects a structure variable name to one of its members (e.g., `book1` and `price`)?',
      options: [
        ':: (scope operator)',
        '[] (subscript)',
        '. (dot / member / period operator)',
        '& (address operator)'
      ],
      correctIndex: 2,
      explanation: 'The dot operator (`book1.price`) accesses a member of a structure variable.'
    },
    {
      id: 'q5-7',
      question: 'Given `struct book { char title[20]; int pages; } b1;`, which pair of `scanf()` statements is valid?',
      options: [
        'scanf("%s", &b1.title); and scanf("%d", b1.pages);',
        'scanf("%s", b1.title); and scanf("%d", &b1.pages);',
        'scanf("%d", b1.title); and scanf("%s", &b1.pages);',
        'scanf("%s", b1);'
      ],
      correctIndex: 1,
      explanation: 'Char array `b1.title` decays to an address (no `&`), while integer `b1.pages` requires `&`.'
    },
    {
      id: 'q5-8',
      question: 'Which whole-structure operation is VALID directly in C between two variables `p1` and `p2` of the same `struct personal` type?',
      options: [
        'if (p1 == p2)',
        'p2 = p1; (copies all members at once)',
        'if (p1 < p2)',
        'p1 + p2'
      ],
      correctIndex: 1,
      explanation: 'C supports whole-struct assignment (`p2 = p1`), while direct `==` or arithmetic on whole structs is not allowed.'
    },
    {
      id: 'q5-9',
      question: 'In partial compile-time initialization `struct st_record { int weight; float height; } s = {60};`, what value does `s.height` receive?',
      options: [
        'Unpredictable garbage',
        '60.0',
        '0.0 (automatically zero-initialized)',
        'Compile error'
      ],
      correctIndex: 2,
      explanation: 'By Rule 4 of struct initialization, omitted trailing numeric members automatically default to 0.'
    },
    {
      id: 'q5-10',
      question: 'Which statement violates C structure compile-time initialization rules?',
      options: [
        'struct pt { int x; int y; } p = {3, 4};',
        'Initializing individual members inside the template: struct pt { int x = 3; int y; };',
        'Leaving trailing char array empty in partial initialization',
        'Initializing global and local variables of the same tagged struct'
      ],
      correctIndex: 1,
      explanation: 'C forbids initializing individual members directly inside the struct template definition.'
    }
  ]
};
