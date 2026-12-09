import { Unit, Quiz } from '@/types';

export const cUnit4: Unit = {
  id: 'c-unit-4',
  courseId: 'c',
  unitNumber: 4,
  title: 'Arrays and Strings',
  description:
    'Master 1D and 2D arrays, compile-time and run-time initialization, matrix addition and multiplication, character arrays, null-terminated strings, safe terminal I/O, <string.h> functions, palindrome strings, plus searching & sorting algorithms.',
  estimatedHours: 8.0,
  quizId: 'quiz-c-4',
  published: true,
  topics: [
    {
      id: 'c-u4-t1',
      unitId: 'c-unit-4',
      courseId: 'c',
      order: 1,
      title: 'One-Dimensional Arrays',
      summary:
        'Store fixed-size sequential collections of the same type using 0-based indexing, compile-time and runtime initialization, array traversal, sum/average, min/max, and element insertion.',
      content: {
        definition:
          'An array is a fixed-size sequential collection of homogeneous (same-type) elements stored contiguously in memory and accessed through a 0-based index from 0 to size - 1.',
        syntax:
          'type array_name[size];\nint nums[5] = {10, 20, 30, 40, 50};\nnums[0] = 99; // first element',
        codeSnippet: `#include <stdio.h>

int main() {
    int arr[5] = {10, 20, 30, 40, 50};
    int sum = 0;
    for (int i = 0; i < 5; i++) {
        sum += arr[i];
    }
    printf("Sum = %d | Avg = %.2f\\n", sum, (float)sum / 5);
    return 0;
}`,
        keyConcepts: [
          'Homogeneous fixed-size elements placed in contiguous RAM slots.',
          'Zero-based indexing: valid indexes for size N are 0 through N - 1.',
          'Compile-time partial initialization ({10, 20} for size 5) fills remaining elements with 0; uninitialized local arrays contain garbage.',
          'Run-time initialization uses loops with scanf("%d", &arr[i]);.'
        ],
        quickRevision: [
          'First element is arr[0]; last element of size N is arr[N - 1].',
          'Initialize max/min trackers to arr[0], NOT 0 (handles all-negative arrays safely!).',
          'Inserting at position pos shifts elements right from index n - 1 down to pos.'
        ]
      }
    },
    {
      id: 'c-u4-t2',
      unitId: 'c-unit-4',
      courseId: 'c',
      order: 2,
      title: 'Two-Dimensional & Multi-Dimensional Arrays',
      summary:
        'Represent tables, grids, and matrices with type name[rows][cols]; initialize flat or row-nested, traverse row × column, and implement matrix addition, multiplication, and transpose.',
      content: {
        definition:
          'A two-dimensional (2D) array is an array of arrays arranged in rows and columns (a matrix), indexed as mat[row][col] from [0][0] up to [rows-1][cols-1]. Multi-dimensional 3D arrays stack 2D grids.',
        syntax:
          'int mat[2][3] = { {1, 4, 2}, {3, 6, 8} };\nmat[1][2] = 99; // row index 1, column index 2',
        codeSnippet: `#include <stdio.h>

int main() {
    int a[2][2] = {{1, 2}, {3, 4}};
    int b[2][2] = {{5, 6}, {7, 8}};
    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < 2; j++) {
            printf("%d ", a[i][j] + b[i][j]);
        }
        printf("\\n");
    }
    return 0;
}`,
        keyConcepts: [
          'Nested braces {{row0}, {row1}} make 2D row boundaries clear and zero-pad partial rows cleanly.',
          'Outer loop iterates rows (i); inner loop iterates columns (j).',
          'Matrix addition requires matching dimensions (R × C); Matrix multiplication A(r1×c1) × B(r2×c2) requires c1 == r2 and sums k = 0..c1-1.'
        ],
        quickRevision: [
          'Row-major storage: row 0 sits together in memory before row 1.',
          'When omitting size in 2D init, rows may be omitted a[][3], NEVER columns!',
          'Reset accumulator t = 0 inside every (i, j) cell during matrix multiplication.'
        ]
      }
    },
    {
      id: 'c-u4-t3',
      unitId: 'c-unit-4',
      courseId: 'c',
      order: 3,
      title: 'Character Arrays & String Fundamentals',
      summary:
        'Understand how C stores strings as null-terminated char arrays (\'\\0\'), declare/initialize safely, contrast scanf("%s") vs fgets(), count characters, and check palindrome strings.',
      content: {
        definition:
          'C has no built-in string keyword type. A C string is a 1D character array terminated by the null character \'\\0\', so a word of length N needs at least N + 1 bytes.',
        syntax:
          'char s1[] = "HOME";               // 5 bytes: H O M E \\0\nchar s2[5] = {\'H\',\'O\',\'M\',\'E\',\'\\0\'};',
        codeSnippet: `#include <stdio.h>

int main() {
    char word[] = "HOME";
    int len = 0;
    while (word[len] != '\\0') len++;
    printf("%s has %d chars (uses %zu bytes)\\n", word, len, sizeof(word));
    return 0;
}`,
        keyConcepts: [
          'Always reserve +1 slot for the automatic null terminator \'\\0\'.',
          'scanf("%s", str) requires NO & (array decays to pointer) and stops at the first whitespace; fgets(str, sizeof(str), stdin) safely reads full lines with spaces.',
          'gets() is unsafe (no bounds check) and removed in C11 — prefer fgets().'
        ],
        quickRevision: [
          'String "HOME" has 4 visible letters -> sizeof("HOME") is 5 bytes because of \'\\0\'.',
          'A char array without \'\\0\' is a plain char array, NOT a valid C string for %s or strlen().',
          'Two-pointer loop (l = 0, h = len - 1) cleanly checks string palindromes.'
        ]
      }
    },
    {
      id: 'c-u4-t4',
      unitId: 'c-unit-4',
      courseId: 'c',
      order: 4,
      title: 'Standard String Library Functions (string.h)',
      summary:
        'Master <string.h> essentials: strlen() (excluding \'\\0\'), strcpy() vs = copy error, strcat() concatenation, strcmp() equality == 0, and portable reversal alternatives to Turbo-C strrev().',
      content: {
        definition:
          'The <string.h> header provides standard string utilities operating on null-terminated char arrays: strlen (length excluding \'\\0\'), strcpy (copy), strcat (append), and strcmp (lexicographical comparison returning 0 on match).',
        syntax:
          '#include <string.h>\nsize_t len = strlen(s);\nstrcpy(dest, src);\nstrcat(dest, src);\nint cmp = strcmp(s1, s2); // 0 if identical',
        codeSnippet: `#include <stdio.h>
#include <string.h>

int main() {
    char s1[30] = "Hello, ";
    char s2[] = "C!";
    strcat(s1, s2);
    printf("%s (len=%zu)\\n", s1, strlen(s1));
    return 0;
}`,
        keyConcepts: [
          'strlen(s) counts characters BEFORE \'\\0\' (returns size_t -> print with %zu).',
          'Never write s2 = s1; or if (s1 == s2) in C! Use strcpy(s2, s1) and if (strcmp(s1, s2) == 0).',
          'Ensure destination buffer in strcpy/strcat has enough space for the combined string + \'\\0\'.'
        ],
        quickRevision: [
          'if (strcmp(a, b) == 0) means EQUAL (note 0 = equal, NOT 1!).',
          'strrev() is non-standard (missing on GCC/Linux); use a simple 2-pointer swap loop for portable code.',
          'Order of arguments: destination ALWAYS comes first -> strcpy(dest, src), strcat(dest, src).'
        ]
      }
    },
    {
      id: 'c-u4-t5',
      unitId: 'c-unit-4',
      courseId: 'c',
      order: 5,
      title: 'Array Operations: Searching & Sorting',
      summary:
        'Apply arrays and loops to classic data operations: Linear Search, fast Binary Search on sorted arrays, Bubble Sort, Selection Sort, array element deletion, and string sorting.',
      content: {
        definition:
          'Searching locates a target value index inside an array (Linear Search works on any array; Binary Search halves sorted arrays in O(log n) steps), while Sorting rearranges elements into ascending/descending order.',
        syntax:
          '// Bubble Sort adjacent swap\nif (a[j] > a[j + 1]) {\n    int tmp = a[j]; a[j] = a[j + 1]; a[j + 1] = tmp;\n}',
        codeSnippet: `#include <stdio.h>

int main() {
    int a[5] = {40, 10, 50, 20, 30}, key = 20, pos = -1;
    for (int i = 0; i < 5; i++) {
        if (a[i] == key) { pos = i; break; }
    }
    printf("Found %d at index %d\\n", key, pos);
    return 0;
}`,
        keyConcepts: [
          'Linear Search checks index 0..n-1 sequentially and stops early with break; once found.',
          'Binary Search computes mid = low + (high - low) / 2 and REQUIRES the array to be sorted beforehand!',
          'Bubble Sort compares adjacent elements (a[j] > a[j+1]); Selection Sort selects the minimum index per pass for a single swap.'
        ],
        quickRevision: [
          'Linear Search works on unsorted or sorted arrays; Binary Search works ONLY on sorted arrays.',
          'Bubble Sort largest element settles ("bubbles") to the end after each pass.',
          'Deleting an element at pos shifts subsequent elements LEFT: a[i] = a[i + 1].'
        ]
      }
    }
  ]
};

export const cUnit4Quiz: Quiz = {
  id: 'quiz-c-4',
  unitId: 'c-unit-4',
  courseId: 'c',
  unitTitle: 'Unit 4: Arrays and Strings',
  title: 'Unit 4 Comprehensive Assessment',
  passingScorePercent: 70,
  questions: [
    {
      id: 'q-c4-1',
      question: 'What are the valid index bounds for an array declared as `int marks[10];` in C?',
      options: ['1 to 10', '0 to 9', '0 to 10', '-1 to 9'],
      correctIndex: 1,
      explanation: 'C arrays use 0-based indexing: size 10 creates slots marks[0] through marks[9].'
    },
    {
      id: 'q-c4-2',
      question: 'Given `int a[5] = {10, 20};`, what values sit in `a[2]`, `a[3]`, and `a[4]`?',
      options: ['Random garbage values', '0, 0, 0', '20, 20, 20', 'Compile Error'],
      correctIndex: 1,
      explanation: 'When a partial initializer list is supplied, C automatically zero-fills all remaining elements!'
    },
    {
      id: 'q-c4-3',
      question: 'In `int mat[2][3] = { {1, 4, 2}, {3, 6, 8} };`, what is `mat[1][0]`?',
      options: ['4', '1', '3', '6'],
      correctIndex: 2,
      explanation: 'Row index 1 is {3, 6, 8} and column index 0 of that row is 3.'
    },
    {
      id: 'q-c4-4',
      question: 'To multiply matrix A (size 2 × 3) by matrix B (size 3 × 4), what is the size of the result matrix C?',
      options: ['3 × 3', '2 × 4', '4 × 2', 'Cannot be multiplied'],
      correctIndex: 1,
      explanation: 'Inner dimensions match (3 == 3), and the product matrix has dimensions (rows of A) × (cols of B) = 2 × 4.'
    },
    {
      id: 'q-c4-5',
      question: 'How many bytes of memory does `char str[] = "HOME";` occupy in C?',
      options: ['4 bytes', '5 bytes (includes automatic \'\\0\')', '8 bytes', '1 byte'],
      correctIndex: 1,
      explanation: 'Every string literal automatically ends with the hidden null character \'\\0\', making "HOME" take 4 + 1 = 5 bytes.'
    },
    {
      id: 'q-c4-6',
      question: 'If the user types `Dennis Ritchie` when running `scanf("%s", name);`, what gets stored in `name`?',
      options: ['Dennis Ritchie', 'Dennis (stops at first space)', 'Ritchie', 'Compile Error'],
      correctIndex: 1,
      explanation: 'scanf("%s") stops reading at the first whitespace character; use fgets() to read full sentences with spaces.'
    },
    {
      id: 'q-c4-7',
      question: 'If `char a[20] = "Program";`, what does `strlen(a)` return?',
      options: ['20', '8', '7 (excludes \'\\0\')', '6'],
      correctIndex: 2,
      explanation: 'strlen() counts characters before \'\\0\' (7), ignoring remaining unused buffer capacity (20) and \'\\0\'.'
    },
    {
      id: 'q-c4-8',
      question: 'Which condition accurately checks whether two C strings `s1` and `s2` contain identical characters?',
      options: ['if (s1 == s2)', 'if (strcmp(s1, s2))', 'if (strcmp(s1, s2) == 0)', 'if (strcpy(s1, s2))'],
      correctIndex: 2,
      explanation: '== compares memory addresses, and strcmp() returns 0 (zero difference!) when both strings match identically.'
    },
    {
      id: 'q-c4-9',
      question: 'Which precondition is STRICTLY REQUIRED before running Binary Search on an array?',
      options: [
        'All values must be positive',
        'The array must already be sorted in order',
        'Array length must be even',
        'Array must be 2-dimensional'
      ],
      correctIndex: 1,
      explanation: 'Binary Search compares the midpoint against key to discard half the array — which works ONLY when elements are sorted.'
    },
    {
      id: 'q-c4-10',
      question: 'Why did the swap(char *str1, char *str2) function on PDF Page 23 fail to swap the strings printed in main()?',
      options: [
        'Missing #include <string.h>',
        'Pass-by-value swapped ONLY local copies of the pointers inside swap(), leaving main()\'s pointers unchanged',
        'C strings cannot hold more than 5 letters',
        'scanf is required'
      ],
      correctIndex: 1,
      explanation: 'C passes pointer arguments by value; to swap two callers\' pointers you must pass char ** (pointer to pointer)!'
    }
  ]
};
