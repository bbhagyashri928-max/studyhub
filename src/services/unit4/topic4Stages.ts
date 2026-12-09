import { Stage } from '@/types';

const NOW = '2026-12-09T00:00:00Z';

export const topic4Stages: Stage[] = [
  // =========================================================================
  // STAGE 4.1: <string.h> & strlen() — Counting Letters Without Counting '\0'
  // =========================================================================
  {
    id: 'c-u4-t4-s1',
    topicId: 'c-u4-t4',
    unitId: 'c-unit-4',
    courseId: 'c',
    stageNumber: 1,
    title: '<string.h> & strlen(): Measuring True Length vs Memory Size',
    subtitle: 'Let the standard string library count characters up to \\0 — and stop confusing strlen() with sizeof().',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Skip Writing a Manual Length Loop Every Single Time!',
        scenario:
          'Writing `for (i = 0; str[i] != \'\\0\'; i++);` gets repetitive fast. Just add `#include <string.h>` (PDF Page 18) to unlock battle-tested helpers like `strlen()`, `strcpy()`, `strcat()`, and `strcmp()`.',
        hookQuestion: 'For `char a[20] = "Program";` (PDF Page 19), why does `strlen(a)` return 7 while `sizeof(a)` returns 20?!',
        missionGoal: 'Use `<string.h>` and distinguish `strlen()` (letters before `\\0`) from `sizeof()` (total RAM bytes).'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-IV • Standard String Functions & strlen() (Pages 18–19)',
        definition:
          '`strlen(str)` defined in `<string.h>` counts characters sequentially from index 0 up to (but NOT including) the terminating `\\0` character and returns `size_t`.',
        keyPoints: [
          'Always `#include <string.h>` before calling `strlen()`, `strcpy()`, `strcat()`, or `strcmp()`.',
          '`strlen("Program")` = 7 (counts `P,r,o,g,r,a,m`; stops at `\\0`).',
          '`sizeof(a)` for `char a[20] = "Program";` returns 20 (allocated capacity), NOT 7!'
        ]
      },
      learningObjectives: [
        'Include <string.h> to unlock standard string manipulation functions.',
        'Compute exact character count with strlen() and print using %zu.',
        'Contrast strlen(str) against sizeof(str) across fixed-size buffers.'
      ],
      terminology: [
        { term: '<string.h>', definition: 'Standard C header declaring strlen, strcpy, strcat, strcmp, etc.' },
        { term: 'strlen(s)', definition: 'Returns number of characters in s BEFORE the first \\0.' },
        { term: 'sizeof(s)', definition: 'Compile-time byte size of the entire variable or array buffer.' }
      ],
      explanation: `### Point 1: Inside \`strlen("Program")\` (PDF Page 19)
When you write \`char a[20] = "Program";\`:
1. \`strlen(a)\` starts at index \`0\`, counts \`P, r, o, g, r, a, m\`, hits \`\\0\` at index \`7\`, and returns **\`7\`**.
2. \`sizeof(a)\` reports the **entire locker row** size (**\`20\` bytes**), even though slots \`8..19\` are unused!

### Point 2: Format Specifier Tip
\`strlen()\` returns an unsigned type \`size_t\`, so modern C uses **\`%zu\`** (or \`(int)strlen(a)\` with \`%d\`). Passing a char array that forgot \`\\0\` into \`strlen()\` causes it to walk blindly past memory bounds!`,
      realLifeExample:
        'A 20-seat school bus carrying 7 students: `strlen()` = 7 passengers on board; `sizeof()` = 20 total bus seats!',
      comparisonTables: [
        {
          title: 'strlen() vs sizeof() on char a[20] = "Program";',
          headers: ['Expression', 'Output', 'Reason'],
          rows: [
            ['strlen(a)', '7', 'Counts characters up to \\0 only'],
            ['sizeof(a)', '20', 'Full capacity of char[20] buffer in bytes'],
            ['sizeof("Program")', '8', 'Literal 7 chars + 1 hidden \\0 byte'],
            ['strlen("A\\0B")', '1', 'Stops immediately at the VERY FIRST \\0!']
          ]
        }
      ],
      visualDemo: {
        visualType: 'memory-boxes',
        title: 'Tracing strlen(a) on "Program"',
        caption: 'Counts indices 0..6 and stops right when index 7 holds \\0.',
        steps: [
          { label: 'Indices 0..6', detail: 'P r o g r a m -> 7 counted characters.' },
          { label: 'Index 7 (\\0)', detail: 'Loop terminates immediately -> strlen returns 7 (while sizeof(a[20]) is 20).' }
        ]
      },
      gameConfig: {
        mode: 'predict-output',
        title: 'strlen() vs sizeof() Detective',
        instructions: 'Predict what each C snippet prints!',
        challenges: [
          {
            id: 's41-1',
            prompt: 'PDF Page 19 check on a[20] = "Program":',
            code: 'char a[20] = "Program";\nprintf("%zu", strlen(a));',
            options: ['7', '8', '20', '19'],
            correctIndex: 0,
            explanation: '"Program" has 7 characters before \\0.'
          },
          {
            id: 's41-2',
            prompt: 'Now check sizeof on the SAME array:',
            code: 'char a[20] = "Program";\nprintf("%zu", sizeof(a));',
            options: ['7', '8', '20', '13'],
            correctIndex: 2,
            explanation: 'sizeof(a) measures total array size in bytes: 20.'
          },
          {
            id: 's41-3',
            prompt: 'Auto-sized string literal array:',
            code: 'char b[] = "Code";\nprintf("%zu %zu", strlen(b), sizeof(b));',
            options: ['4 4', '4 5', '5 5', '3 4'],
            correctIndex: 1,
            explanation: 'strlen("Code") is 4; sizeof(b) is 5 bytes (4 letters + 1 \\0).'
          }
        ]
      },
      codeSnippet: `#include <stdio.h>
#include <string.h>

int main() {
    char a[20] = "Program";
    char b[] = {'P', 'r', 'o', 'g', 'r', 'a', 'm', '\\0'};

    printf("Length of a = %zu\\n", strlen(a));
    printf("Length of b = %zu\\n", strlen(b));
    printf("sizeof(a)   = %zu bytes\\n", sizeof(a));
    printf("sizeof(b)   = %zu bytes\\n", sizeof(b));
    return 0;
}`,
      lineByLineExplanation: [
        { line: '#include <string.h>', explanation: 'Unlocks strlen() prototype.' },
        { line: 'strlen(a)', explanation: 'Returns 7 for "Program" regardless of 20-byte buffer size.' },
        { line: 'sizeof(a) vs sizeof(b)', explanation: 'a reserves 20 bytes; b reserves 8 bytes (7 + \\0).' }
      ],
      expectedOutput: `Length of a = 7
Length of b = 7
sizeof(a)   = 20 bytes
sizeof(b)   = 8 bytes`,
      codingLab: {
        title: 'Measure Length & Free Buffer Slots',
        challenge:
          'Using `char word[15] = "ArrayFun";`, compute `len = (int)strlen(word)` (`8`) and `free = (int)sizeof(word) - 1 - len` (`6`), printing `Len: 8 | Free: 6`.',
        starterCode: `#include <stdio.h>
#include <string.h>

int main() {
    char word[15] = "ArrayFun";
    // Compute len and free capacity slots

    printf("Len: %d | Free: %d\\n", len, free);
    return 0;
}`,
        expectedOutput: 'Len: 8 | Free: 6',
        validationKeywords: ['<string.h>', 'strlen('],
        hints: ['int len = (int)strlen(word); int free = (int)sizeof(word) - 1 - len;']
      },
      practiceQuestions: [
        {
          id: 'u4-t4-s1-q1',
          difficulty: 'Easy',
          question: 'Which header declares strlen(), strcpy(), strcat(), and strcmp()?',
          options: ['<ctype.h>', '<string.h>', '<stdlib.h>', '<math.h>'],
          correctIndex: 1,
          hint: 'Look at the top of PDF Page 18 string programs!',
          explanation: '<string.h> contains standard C string library prototypes.'
        },
        {
          id: 'u4-t4-s1-q2',
          difficulty: 'Medium',
          question: 'For `char s[50] = "C Lab";`, what do `strlen(s)` and `sizeof(s)` return?',
          options: ['5 and 6', '6 and 50', '5 and 50', '50 and 5'],
          correctIndex: 2,
          hint: 'Count characters in "C Lab" (including space), vs total array bytes.',
          explanation: '"C Lab" has 5 chars before \\0, while sizeof(s) is all 50 bytes.'
        },
        {
          id: 'u4-t4-s1-q3',
          difficulty: 'Difficult',
          question: 'What does `printf("%zu", strlen(x));` print for `char x[] = "A\\0BC";`?',
          options: ['4', '1', '3', '5'],
          correctIndex: 1,
          hint: 'When does strlen() decide a string ended?',
          explanation: 'strlen stops at the very first \\0 right after \'A\', returning 1.'
        }
      ],
      pointsToRemember: [
        'Include <string.h> to call strlen().',
        'strlen() counts letters BEFORE \\0; sizeof() counts total allocated bytes.',
        'For char a[20] = "Program", strlen(a) is 7 while sizeof(a) is 20.'
      ]
    }
  },

  // =========================================================================
  // STAGE 4.2: Copying Strings: strcpy() vs Why s2 = s1 Fails
  // =========================================================================
  {
    id: 'c-u4-t4-s2',
    topicId: 'c-u4-t4',
    unitId: 'c-unit-4',
    courseId: 'c',
    stageNumber: 2,
    title: 'Copying Strings with strcpy() (And Why s2 = s1 Won’t Compile)',
    subtitle: 'Destination First, Source Second — Safely Copy Text Between Character Buffers',
    passingScorePercent: 60,
    xpReward: 110,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Why Can You Write b = a for ints, But NOT for Strings?!',
        scenario:
          'Try writing `char s1[20] = "Study"; char s2[20]; s2 = s1;` — GCC refuses with an error! Array names represent fixed RAM addresses, so you must copy character by character using `strcpy(dest, src)`.',
        hookQuestion: 'In `strcpy(s2, s1);` (PDF Pages 21–22), which string gets overwritten — `s1` or `s2`?!',
        missionGoal: 'Use `strcpy(dest, src)` properly, put destination first, and respect buffer size limits.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-IV • strcpy() Function (Pages 21–22)',
        definition:
          '`strcpy(dest, src)` copies every character of `src` including the terminating `\\0` into `dest`, overwriting any previous contents of `dest`.',
        keyPoints: [
          'Argument order: DESTINATION comes FIRST, SOURCE comes SECOND (`strcpy(dest, src)`).',
          'You cannot assign arrays with `=` (`s2 = s1;` is illegal in C!).',
          '`dest` buffer size MUST be at least `strlen(src) + 1` bytes to avoid memory corruption.'
        ]
      },
      learningObjectives: [
        'Explain why direct assignment s2 = s1 fails to compile for C arrays.',
        'Apply strcpy(dest, src) in exact destination-first argument order.'
      ],
      terminology: [
        { term: 'strcpy(dest, src)', definition: 'Copies null-terminated string src into destination array dest.' },
        { term: 'Buffer Overflow', definition: 'Copying more characters than dest can hold, corrupting adjacent RAM.' }
      ],
      explanation: `### Point 1: \`strcpy(dest, src)\` Mirror Order of \`dest = src\`
Remember the order easily: **destination stays on the left**, just like assignment!
\`strcpy(s2, s1);\` copies \`'S','t','u','d','y','T','o','n','i','g','h','t','\\0'\` from \`s1\` into \`s2\`.

### Point 2: Two Mistakes That Crash Beginner Code
1. Writing \`s2 = s1;\` -> compiler error: \`assignment to expression with array type\`.
2. Writing \`strcpy("Hello", s1);\` -> crashes because string literals sit in read-only memory!`,
      realLifeExample:
        'Using `strcpy(s2, s1)` is like photocopying every page (including the blank END stamp `\\0`) from notebook `s1` into an empty notebook `s2`!',
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'strcpy(s2, s1) Copying "Study"',
        caption: 'Copies each byte plus trailing \\0 into destination s2.',
        steps: [
          { label: 'Before', detail: 's1 = "Study\\0", s2 holds uninitialized bytes.' },
          { label: 'Copy 0..5', detail: 'Copies S, t, u, d, y, AND \\0 so s2 prints cleanly as "Study".' }
        ]
      },
      gameConfig: {
        mode: 'classify',
        title: 'Valid vs Illegal String Copy Classifier',
        instructions: 'Sort valid strcpy usage from compile errors and overflows.',
        buckets: [
          { id: 'valid', label: 'Valid C Code', color: 'emerald' },
          { id: 'invalid', label: 'Bug / Compile Error', color: 'rose' }
        ],
        classifyItems: [
          { id: 'cp1', prompt: 'char s1[20]="Study", s2[20]; strcpy(s2, s1);', correctBucketId: 'valid', explanation: 'Destination s2 comes first and holds 20 bytes.' },
          { id: 'cp2', prompt: 'char s1[20]="Study", s2[20]; s2 = s1;', correctBucketId: 'invalid', explanation: 'Arrays cannot be copied using = after declaration.' },
          { id: 'cp3', prompt: 'char tiny[3]; strcpy(tiny, "StudyTonight");', correctBucketId: 'invalid', explanation: 'Buffer overflow! tiny only has 3 bytes.' },
          { id: 'cp4', prompt: 'strcpy("Goal", s1);', correctBucketId: 'invalid', explanation: 'Cannot overwrite read-only string literal.' }
        ]
      },
      codeSnippet: `#include <stdio.h>
#include <string.h>

int main() {
    char s1[20] = "StudyTonight";
    char s2[20];

    strcpy(s2, s1);
    printf("Copied s2 = %s\\n", s2);

    strcpy(s2, "C Arrays");
    printf("Updated s2 = %s\\n", s2);
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'strcpy(s2, s1);', explanation: 'Copies "StudyTonight" + \\0 into s2.' },
        { line: 'strcpy(s2, "C Arrays");', explanation: 'Replaces s2 cleanly with new text and \\0.' }
      ],
      expectedOutput: `Copied s2 = StudyTonight
Updated s2 = C Arrays`,
      codingLab: {
        title: 'Copy Source & Overwrite Safely with strcpy()',
        challenge:
          'Copy `src` (`"Unit4"`) into `char copy[20];`, print `Unit4 -> `, then overwrite `copy` with `"Done"` and print `Done\\n` -> full output `Unit4 -> Done`.',
        starterCode: `#include <stdio.h>
#include <string.h>

int main() {
    char src[] = "Unit4";
    char copy[20];

    // 1. Copy src into copy and print "%s -> "
    // 2. Copy "Done" into copy and print "%s\\n"

    return 0;
}`,
        expectedOutput: 'Unit4 -> Done',
        validationKeywords: ['strcpy(', 'Done'],
        hints: ['strcpy(copy, src); printf("%s -> ", copy); strcpy(copy, "Done"); printf("%s\\n", copy);']
      },
      practiceQuestions: [
        {
          id: 'u4-t4-s2-q1',
          difficulty: 'Easy',
          question: 'In `strcpy(dest, src)`, which array receives the copied string?',
          options: ['src (second)', 'dest (first)', 'Both change', 'Neither'],
          correctIndex: 1,
          hint: 'Destination is always the left/first parameter.',
          explanation: 'strcpy overwrites dest with the contents of src.'
        },
        {
          id: 'u4-t4-s2-q2',
          difficulty: 'Medium',
          question: 'Why does `char a[10]="Hi", b[10]; b = a;` cause a compiler error?',
          options: ['Missing <string.h>', 'Array names represent fixed addresses, so = cannot assign whole arrays', 'Different types', 'Only 10 chars allowed'],
          correctIndex: 1,
          hint: 'Can an array name sit on the left of = outside initialization?',
          explanation: 'Array expressions are non-modifiable lvalues; use strcpy(b, a) instead.'
        },
        {
          id: 'u4-t4-s2-q3',
          difficulty: 'Difficult',
          question: 'Minimum array capacity for `char dst[N];` so `strcpy(dst, "Hello");` fits safely?',
          options: ['4', '5', '6 (5 letters + \\0)', '7'],
          correctIndex: 2,
          hint: 'Never forget the invisible \\0 byte at the end!',
          explanation: '"Hello" needs 5 letters + 1 byte for \\0 = 6 bytes.'
        }
      ],
      pointsToRemember: [
        'Use strcpy(dest, src) instead of dest = src.',
        'Destination buffer MUST come first and fit strlen(src) + 1 bytes.'
      ]
    }
  },

  // =========================================================================
  // STAGE 4.3: Joining Strings with strcat() & Buffer Capacity Rules
  // =========================================================================
  {
    id: 'c-u4-t4-s3',
    topicId: 'c-u4-t4',
    unitId: 'c-unit-4',
    courseId: 'c',
    stageNumber: 3,
    title: 'Joining Strings Together with strcat() & Spotting Buffer Limits',
    subtitle: 'Append one string onto the end of another — and leave enough buffer space!',
    passingScorePercent: 60,
    xpReward: 110,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'There Is No + Operator for Joining Text in C!',
        scenario:
          'In Python you write `"Hello, " + "learners!"`, but in C `+` only adds numbers or pointers! Use `strcat(dest, src)` ("string concatenate") from PDF Pages 20–21 to attach `src` right after `dest`.',
        hookQuestion: 'On PDF Page 20, `str1 = "Hello, "` and `str2 = "learners!"` — why did the PDF comment mistakenly write `"Hello, world!"` while real C prints `"Hello, learners!"`?!',
        missionGoal: 'Append strings cleanly with `strcat()`, reserve enough buffer capacity, and spot PDF typo traps.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-IV • strcat() String Concatenation (Pages 20–21)',
        definition:
          '`strcat(dest, src)` locates the `\\0` at the end of `dest`, overwrites that `\\0` with `src[0]`, appends all characters of `src`, and places a new `\\0` at the combined end.',
        keyPoints: [
          '`dest` MUST hold enough spare room: `sizeof(dest) >= strlen(dest) + strlen(src) + 1`.',
          'PDF Page 21 joins `"Hello, "` + `"how are you?"` -> `"Hello, how are you?"`.',
          '`strcat` never inserts a space automatically — include `" "` yourself if you want separation!'
        ]
      },
      learningObjectives: [
        'Append src onto dest cleanly using strcat(dest, src).',
        'Calculate minimum required size of dest before concatenating.'
      ],
      terminology: [
        { term: 'Concatenation (strcat)', definition: 'Joining the end of dest directly onto the beginning of src.' },
        { term: 'Combined Capacity', definition: 'Minimum dest array bytes = strlen(dest) + strlen(src) + 1.' }
      ],
      explanation: `### Point 1: How \`strcat(str1, str2)\` Works Under the Hood
1. Scans \`str1\` until it reaches \`str1\`'s terminating \`'\\0'\`.
2. Overwrites that \`'\\0'\` with the very first letter of \`str2\`.
3. Copies all remaining letters of \`str2\` plus a brand-new \`'\\0'\`.

### Point 2: PDF Page 20 Typo Watch
Your notes set \`str1 = "Hello, "\` and \`str2 = "learners!"\` — the printed code outputs **\`Hello, learners!\`**, NOT the copy-pasted comment \`// Output: "Hello, world!"\`!`,
      realLifeExample:
        'Adding a trailer car onto a train: you remove the rear tail-light (`\\0`) from the engine (`dest`), hitch the second car (`src`), and move the tail-light (`\\0`) to the very back!',
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'How strcat Overwrites \\0',
        caption: 'str1\'s \\0 at index 7 is replaced by \'h\' from "how are you?".',
        steps: [
          { label: 'Step 1: Find \\0 in str1', detail: '"Hello, " has length 7 -> \\0 sits at str1[7].' },
          { label: 'Step 2: Stitch src & new \\0', detail: 'Writes "how are you?" starting at index 7 and closes with \\0.' }
        ]
      },
      gameConfig: {
        mode: 'mistake-finder',
        title: 'Fix the Broken Concatenation!',
        instructions: 'Spot real output vs memory overflow bugs in strcat snippets.',
        challenges: [
          {
            id: 'sc-1',
            prompt: 'PDF Page 20 real output check:',
            code: 'char str1[50] = "Hello, ";\nchar str2[] = "learners!";\nstrcat(str1, str2);\nprintf("%s", str1);',
            options: ['Hello, world!', 'Hello, learners!', 'learners!Hello, ', 'Compile error'],
            correctIndex: 1,
            explanation: 'strcat joins str2 ("learners!") directly onto str1 ("Hello, ").'
          },
          {
            id: 'sc-2',
            prompt: 'Why is this code unsafe?',
            code: 'char first[] = "Hi ";\nstrcat(first, "Everyone!");',
            options: ['Missing \\n', 'first[] is only 4 bytes — appending 9 chars overflows RAM!', 'strcat takes 3 arguments', 'Literal cannot be read'],
            correctIndex: 1,
            explanation: 'first[] auto-sizes to just 4 bytes, leaving 0 spare room for appending!'
          }
        ]
      },
      codeSnippet: `#include <stdio.h>
#include <string.h>

int main() {
    char str1[100] = "Hello, ";
    char str2[] = "how are you?";

    strcat(str1, str2);
    printf("%s\\n", str1);
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'char str1[100] = "Hello, ";', explanation: 'Reserves 100 bytes so str1 easily fits extra appended text.' },
        { line: 'strcat(str1, str2);', explanation: 'Modifies str1 in place while keeping str2 unchanged.' }
      ],
      expectedOutput: 'Hello, how are you?',
      codingLab: {
        title: 'Join First & Last Name with a Space Using strcat()',
        challenge:
          'Given `char first[40] = "Riya";` and `char last[] = "Patel";`, append `" "` and `last` onto `first` using `strcat`, printing `Full: Riya Patel`.',
        starterCode: `#include <stdio.h>
#include <string.h>

int main() {
    char first[40] = "Riya";
    char last[] = "Patel";

    // Join " " then last onto first

    printf("Full: %s\\n", first);
    return 0;
}`,
        expectedOutput: 'Full: Riya Patel',
        validationKeywords: ['strcat(', 'first'],
        hints: ['strcat(first, " "); strcat(first, last);']
      },
      practiceQuestions: [
        {
          id: 'u4-t4-s3-q1',
          difficulty: 'Easy',
          question: 'Which `<string.h>` function appends `str2` onto the end of `str1`?',
          options: ['strcmp(str1, str2)', 'strcat(str1, str2)', 'strcpy(str1, str2)', 'strrev(str1)'],
          correctIndex: 1,
          hint: '"cat" stands for concatenate (join).',
          explanation: 'strcat appends source string onto destination.'
        },
        {
          id: 'u4-t4-s3-q2',
          difficulty: 'Medium',
          question: 'After `char a[20] = "C"; strcat(a, "11");`, what character sits in `a[1]`?',
          options: ["'\\0'", "'1'", "'C'", "' '"],
          correctIndex: 1,
          hint: 'strcat overwrites a[1]\'s old \\0 with the start of "11".',
          explanation: 'The old \\0 at index 1 is overwritten by \'1\', forming "C11\\0".'
        },
        {
          id: 'u4-t4-s3-q3',
          difficulty: 'Difficult',
          question: 'Minimum capacity N of `char a[N] = "Hi";` so `strcat(a, "World");` does NOT overflow?',
          options: ['7', '8', '9', '5'],
          correctIndex: 1,
          hint: 'Add lengths of "Hi" (2) + "World" (5) + \\0 (1)!',
          explanation: '2 + 5 + 1 = 8 bytes minimum.'
        }
      ],
      pointsToRemember: [
        'Destination in strcat(dest, src) MUST have space for strlen(dest) + strlen(src) + 1.',
        'strcat overwrites dest\'s original \\0 and appends a new \\0 at the end.'
      ]
    }
  },

  // =========================================================================
  // STAGE 4.4: Comparing Strings: strcmp() == 0 vs Why s1 == s2 Fails
  // =========================================================================
  {
    id: 'c-u4-t4-s4',
    topicId: 'c-u4-t4',
    unitId: 'c-unit-4',
    courseId: 'c',
    stageNumber: 4,
    title: 'Comparing Strings with strcmp() (Why s1 == s2 Never Works!)',
    subtitle: 'Interpret 0, Negative, and Positive Return Values Using ASCII Dictionary Order',
    passingScorePercent: 60,
    xpReward: 115,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Why Does ("cat" == "cat") Break When Comparing Two char Arrays?!',
        scenario:
          'When two separate buffers hold `char s1[] = "cat"; char s2[] = "cat";`, writing `if (s1 == s2)` checks whether they live at the EXACT SAME RAM address — so it evaluates FALSE (Q16)! You MUST compare characters via `strcmp(s1, s2)`.',
        hookQuestion: 'Does `strcmp("cat", "cat")` return `1` or `0` when the strings match?!',
        missionGoal: 'Use `strcmp(s1, s2) == 0` accurately and decode `< 0`, `0`, and `> 0` ASCII comparisons.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-IV • strcmp() Function (Pages 18–19, Q16)',
        definition:
          '`strcmp(s1, s2)` compares strings character-by-character using ASCII codes: returns `0` if identical, `< 0` if `s1` comes before `s2` alphabetically, and `> 0` if `s1` comes after `s2`.',
        keyPoints: [
          'Always test equality with `if (strcmp(s1, s2) == 0)` — NEVER `s1 == s2`!',
          'Returning `0` means ZERO difference (EQUAL!), which evaluates false in `if (strcmp(s1, s2))` if you forget `== 0`!',
          '`strcmp` is case-sensitive: uppercase `\'A\'` (65) < lowercase `\'a\'` (97).'
        ]
      },
      learningObjectives: [
        'Explain why s1 == s2 checks memory addresses rather than characters (Q16).',
        'Interpret 0, negative, and positive return values from strcmp().'
      ],
      terminology: [
        { term: 'strcmp(s1, s2)', definition: 'Lexicographical (ASCII) string comparator returning 0, <0, or >0.' },
        { term: 'Lexicographical Order', definition: 'Dictionary-like ordering decided by first differing character\'s ASCII code.' }
      ],
      explanation: `### Point 1: Why \`0\` Means EQUAL!
Think of \`strcmp(s1, s2)\` like subtracting **\`s1 - s2\`** at the very first mismatched character:
- \`"abc" - "abc"\` -> **\`0\`** (identical -> EQUAL!).
- \`"apple" - "banana"\` -> \`'a'(97) - 'b'(98)\` = **Negative (\`< 0\`)**.
- \`"zebra" - "ant"\` -> \`'z'(122) - 'a'(97)\` = **Positive (\`> 0\`)**.`,
      realLifeExample:
        'A weighing scale comparing two bags: `0` means perfectly balanced (equal); negative tilts left; positive tilts right!',
      comparisonTables: [
        {
          title: 'Quick strcmp() Return Table',
          headers: ['Expression', 'Return Sign', 'Why?'],
          rows: [
            ['strcmp("abc", "abc")', '0', 'Zero difference across all chars up to \\0'],
            ['strcmp("apple", "banana")', '< 0 (Negative)', "'a' (97) < 'b' (98)"],
            ['strcmp("zebra", "ant")', '> 0 (Positive)', "'z' (122) > 'a' (97)"],
            ['strcmp("Apple", "apple")', '< 0 (Negative)', "Uppercase 'A' (65) < lowercase 'a' (97)"]
          ]
        }
      ],
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'Tracing strcmp("cat", "car")',
        caption: 'Compares letter by letter until finding a difference at index 2.',
        steps: [
          { label: 'Index 0 & 1 match', detail: 'c == c (99 == 99) and a == a (97 == 97) -> keep scanning.' },
          { label: 'Index 2 differs', detail: "'t'(116) - 'r'(114) > 0 -> returns positive (> 0), so \"cat\" > \"car\"." }
        ]
      },
      gameConfig: {
        mode: 'matching',
        title: 'Match Every strcmp() Call to Its Outcome!',
        instructions: 'Pair each comparison with what strcmp() returns.',
        pairs: [
          { id: 'cm1', left: 'strcmp("C", "C")', right: '0 (Identical)', explanation: 'All characters match with zero difference.' },
          { id: 'cm2', left: 'strcmp("bat", "cat")', right: 'Negative (< 0)', explanation: "'b'(98) comes before 'c'(99)." },
          { id: 'cm3', left: 'strcmp("dog", "ant")', right: 'Positive (> 0)', explanation: "'d'(100) comes after 'a'(97)." },
          { id: 'cm4', left: 'strcmp("Z", "a")', right: 'Negative (< 0)', explanation: "ASCII uppercase 'Z'(90) < lowercase 'a'(97)." }
        ]
      },
      codeSnippet: `#include <stdio.h>
#include <string.h>

int main() {
    char a[] = "apple";
    char b[] = "apple";
    char c[] = "banana";

    if (strcmp(a, b) == 0) {
        printf("%s and %s are EQUAL\\n", a, b);
    }
    if (strcmp(a, c) < 0) {
        printf("%s comes BEFORE %s\\n", a, c);
    }
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'strcmp(a, b) == 0', explanation: 'True when characters in a and b are identical.' },
        { line: 'strcmp(a, c) < 0', explanation: 'True because "apple" precedes "banana" alphabetically.' }
      ],
      expectedOutput: `apple and apple are EQUAL
apple comes BEFORE banana`,
      codingLab: {
        title: 'Verify Password Match & Alphabetical Order with strcmp()',
        challenge:
          'Verify `strcmp(input, secret) == 0` and `strcmp("alpha", "beta") < 0`, printing `Auth OK | Order OK` when both succeed.',
        starterCode: `#include <stdio.h>
#include <string.h>

int main() {
    char input[] = "c123";
    char secret[] = "c123";

    // Check equality (== 0) and order (< 0)

    return 0;
}`,
        expectedOutput: 'Auth OK | Order OK',
        validationKeywords: ['strcmp(', '== 0'],
        hints: ['if (strcmp(input, secret) == 0 && strcmp("alpha", "beta") < 0) printf("Auth OK | Order OK\\n");']
      },
      practiceQuestions: [
        {
          id: 'u4-t4-s4-q1',
          difficulty: 'Easy',
          question: 'What does `strcmp("hello", "hello")` return?',
          options: ['1', '-1', '0', '5'],
          correctIndex: 2,
          hint: '0 means ZERO difference!',
          explanation: 'Equal strings always cause strcmp() to return 0.'
        },
        {
          id: 'u4-t4-s4-q2',
          difficulty: 'Medium',
          question: 'Why does `if (str1 == str2)` fail for two C char arrays?',
          options: ['== cannot compare integers', 'It compares RAM starting addresses of the arrays rather than their text', 'C needs ===', 'Strings are floats'],
          correctIndex: 1,
          hint: 'Remember Question Bank #16!',
          explanation: 'Two separate char arrays have different memory addresses even with identical characters.'
        },
        {
          id: 'u4-t4-s4-q3',
          difficulty: 'Difficult',
          question: 'What is printed by: `if (strcmp("cat", "cat")) printf("YES"); else printf("NO");`?',
          options: ['YES', 'NO', '0', 'Compile error'],
          correctIndex: 1,
          hint: 'Remember 0 is treated as FALSE inside C if(...) conditions!',
          explanation: 'strcmp returns 0 -> false in if() -> prints NO! Always add == 0 explicitly.'
        }
      ],
      pointsToRemember: [
        'Use strcmp(s1, s2) == 0 for equality; NEVER s1 == s2.',
        '< 0 means s1 is alphabetically smaller; > 0 means s1 is larger (case-sensitive ASCII).'
      ]
    }
  },

  // =========================================================================
  // STAGE 4.5: Reversing Strings: Turbo C strrev() vs Portable Swap Loop
  // =========================================================================
  {
    id: 'c-u4-t4-s5',
    topicId: 'c-u4-t4',
    unitId: 'c-unit-4',
    courseId: 'c',
    stageNumber: 5,
    title: 'Reversing Strings: Legacy strrev() vs Portable Two-Pointer Swap',
    subtitle: 'Know PDF strrev() for Theory Exams AND Standard GCC Swap Loops That Compile Everywhere',
    passingScorePercent: 60,
    xpReward: 115,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Why Does strrev() Work in Old Textbooks But Fail on GCC?!',
        scenario:
          'Pages 18 & 22 of your PDF notes show `strrev(str)` flipping `"Hello"` into `"olleH"`. Wait: GCC / Linux / modern online compilers reject `strrev()` because it was a non-standard Turbo C extension! Master the 4-line portable swap loop so your code runs everywhere.',
        hookQuestion: 'When reversing `s[] = "Hello"`, why MUST `right` start at `strlen(s) - 1` instead of `strlen(s)`?!',
        missionGoal: 'Contrast non-standard `strrev()` with the portable 2-pointer in-place swap loop and keep `\\0` pinned at the end.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-IV • String Reversal & strrev() Notes (Pages 18, 22)',
        definition:
          'String reversal mirrors characters `0 .. len-1` in place while keeping `\\0` fixed at index `len`. Turbo C provides `strrev(s)`, whereas portable ISO C swaps outer pairs `i++` and `j--` while `i < j`.',
        keyPoints: [
          '`strrev()` is mentioned on PDF Pages 18 & 22, but is NOT part of ISO C (fails in GCC).',
          'Start `i = 0`, `j = strlen(s) - 1` (last printable character, NOT `\\0`).',
          'Swap `s[i]` and `s[j]` while `i < j` — uses O(1) extra space!'
        ]
      },
      learningObjectives: [
        'Reverse any string cleanly in GCC using two converging index pointers.',
        'Avoid moving the null terminator \\0 to the front of the string.'
      ],
      terminology: [
        { term: 'strrev()', definition: 'Legacy Turbo C/MSVC helper not included in standard GCC/ISO C.' },
        { term: 'In-Place Reversal', definition: 'Swapping elements directly inside the existing array without allocating a second buffer.' }
      ],
      explanation: `### Point 1: Why \`right = strlen(s) - 1\` (NOT \`strlen(s)\`)!
For \`"Hello"\`, \`strlen("Hello")\` is \`5\`, and \`s[5]\` holds **\`'\\0'\`**!
If you accidentally swapped \`s[0]\` with \`s[5]\`, \`'\\0'\` jumps to index \`0\`, making \`printf("%s", s)\` print **nothing at all**!

### Point 2: Half the Work, Zero Extra Array
Swapping \`(0, 4)\` and \`(1, 3)\` leaves middle letter \`'l'\` untouched -> \`"olleH"\` in just **2 swaps**!`,
      realLifeExample:
        'Reversing 5 books on a shelf in place: swap the leftmost and rightmost book, move both hands inward one slot, repeat until your hands meet in the middle!',
      visualDemo: {
        visualType: 'memory-boxes',
        title: 'Two-Pointer Swap on "Hello"',
        caption: 'Only 2 swaps reverse all 5 characters while \\0 stays safe at index 5.',
        steps: [
          { label: 'Swap i=0, j=4', detail: 'Swap H and o -> "oellH"' },
          { label: 'Swap i=1, j=3', detail: 'Swap e and l -> "olleH". Next i=2, j=2 stops!' }
        ]
      },
      gameConfig: {
        mode: 'sequence',
        title: 'Order the Portable In-Place Reverse Steps',
        instructions: 'Drag/arrange the 4 steps in exact execution order.',
        sequenceItems: [
          { id: 'r1', label: 'Compute length: len = strlen(s)', detail: 'Counts letters before \\0' },
          { id: 'r2', label: 'Set left = 0 and right = len - 1', detail: 'Points right at last real char, skipping \\0' },
          { id: 'r3', label: 'While left < right: swap s[left] and s[right]', detail: 'Temp char swap' },
          { id: 'r4', label: 'Move left++ and right--', detail: 'Converge inward toward center' }
        ]
      },
      codeSnippet: `#include <stdio.h>
#include <string.h>

int main() {
    char str[] = "Hello";
    int i = 0, j = (int)strlen(str) - 1;

    while (i < j) {
        char temp = str[i];
        str[i] = str[j];
        str[j] = temp;
        i++;
        j--;
    }
    printf("Reversed: %s\\n", str);
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'j = (int)strlen(str) - 1', explanation: 'Points at \'o\' (index 4), leaving \'\\0\' safely at index 5.' },
        { line: 'while (i < j)', explanation: 'Swaps outer letter pairs until converging at center.' }
      ],
      expectedOutput: 'Reversed: olleH',
      codingLab: {
        title: 'Portable In-Place Reverse Without strrev()',
        challenge: 'Reverse `char msg[] = "Coding";` in place using `i` and `j`, then print `gnidoC`.',
        starterCode: `#include <stdio.h>
#include <string.h>

int main() {
    char msg[] = "Coding";
    int i = 0, j = (int)strlen(msg) - 1;

    // Write while (i < j) swap loop

    printf("%s\\n", msg);
    return 0;
}`,
        expectedOutput: 'gnidoC',
        validationKeywords: ['while', 'temp'],
        hints: ['while (i < j) { char temp = msg[i]; msg[i] = msg[j]; msg[j] = temp; i++; j--; }']
      },
      practiceQuestions: [
        {
          id: 'u4-t4-s5-q1',
          difficulty: 'Easy',
          question: 'For `s[] = "abcd"`, what initial value should `right` hold in an in-place reverse?',
          options: ['4', '3 (strlen(s) - 1)', '5', '0'],
          correctIndex: 1,
          hint: 'Last visible letter is at length - 1.',
          explanation: 'Index 3 holds \'d\', while index 4 holds \\0.'
        },
        {
          id: 'u4-t4-s5-q2',
          difficulty: 'Medium',
          question: 'What happens if you mistakenly initialize `j = strlen(s)` and swap `s[0]` with `s[j]`?',
          options: ['Reversed with junk', '\\0 jumps to index 0, so printf("%s", s) prints empty string!', 'Prints normal string', 'Compile error'],
          correctIndex: 1,
          hint: 'What character is stored at s[strlen(s)]?',
          explanation: 'Moving \\0 to index 0 terminates the string before its first letter.'
        },
        {
          id: 'u4-t4-s5-q3',
          difficulty: 'Difficult',
          question: 'Why does `strrev()` appear in PDF Notes but produce linker error in GCC?',
          options: ['Removed from stdio', 'Non-standard compiler extension absent from ISO C standard library', 'Only for ints', 'Needs uppercase'],
          correctIndex: 1,
          hint: 'Difference between Turbo C extensions vs ISO standard C.',
          explanation: 'ANSI/ISO C excludes strrev(), so standard GCC requires the portable 2-pointer swap.'
        }
      ],
      pointsToRemember: [
        'Use strrev() awareness for old exam theory, and 2-pointer swap for GCC.',
        'Always initialize right = strlen(s) - 1 so \\0 stays pinned at the end.'
      ]
    }
  },

  // =========================================================================
  // STAGE 4.6: Topic 4 Lab — Reverse Words in a String (Question Bank Q17)
  // =========================================================================
  {
    id: 'c-u4-t4-s6',
    topicId: 'c-u4-t4',
    unitId: 'c-unit-4',
    courseId: 'c',
    stageNumber: 6,
    title: 'Topic 4 Lab: Reverse Words in a String (Question Bank Q17)',
    subtitle: 'Flip Word Order in a Sentence Without Scrambling Each Word’s Letters',
    passingScorePercent: 60,
    xpReward: 130,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Solve FCP Question Bank #17 Using One Brilliant 2-Pass Trick!',
        scenario:
          'Question Bank #17 asks you to reverse the **words** of a sentence: turning `"I love C"` into `"C love I"` (NOT `"C evol I"`!). How do you pull this off in place with ZERO extra arrays?',
        hookQuestion: 'If you flip every character of `"I love C"` -> `"C evol I"`, and then flip EACH word individually, what pops out?!',
        missionGoal: 'Master the classic O(n) / O(1)-space word-reversal algorithm for Question Bank #17.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-IV • Question Bank #17: Reverse Words in a String',
        definition:
          'To reverse word order in place: (1) reverse the entire string `[0 .. len - 1]`, then (2) detect each word bounded by `\' \'` or `\'\\0\'` and reverse `[start .. i - 1]`.',
        keyPoints: [
          'Pass 1 puts all words into reversed sentence order (with backwards spelling).',
          'Pass 2 flips each word\'s spelling right-side up again!',
          'Loop condition `i <= len` guarantees the LAST word ending at `\\0` gets flipped too!'
        ]
      },
      learningObjectives: [
        'Distinguish letter reversal ("C evol I") from word reversal ("C love I").',
        'Handle word boundaries at BOTH space \' \' and null terminator \'\\0\'.'
      ],
      terminology: [
        { term: 'reverseRange(s, l, r)', definition: 'Reusable helper that reverses slice s[l..r] in place.' },
        { term: 'Two-Pass Reversal', definition: 'Flip entire buffer, then flip each whitespace-delimited token back.' }
      ],
      explanation: `### Tracing \`"I love C"\` -> \`"C love I"\`
1. **Whole-sentence flip:** \`reverseRange(s, 0, len - 1)\` turns \`"I love C"\` into \`"C evol I"\`.
2. **Word-by-word flip** (whenever \`s[i] == ' ' || s[i] == '\\0'\`):
   - Word \`"C"\` -> \`"C"\`
   - Word \`"evol"\` -> \`"love"\`
   - Word \`"I"\` -> \`"I"\`
Result: **\`"C love I"\`** with **zero extra buffer**!`,
      realLifeExample:
        'Imagine 3 train cars labeled `[C-A-R] [B-U-S]`: turn the entire train around -> `[S-U-B] [R-A-C]`, then turn each individual car around -> `[B-U-S] [C-A-R]`!',
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'Two-Pass Word Flip on "I love C"',
        caption: 'Double-reversing letters inside each word cancels spelling backwards while keeping words flipped!',
        steps: [
          { label: 'Pass 1 (Whole String)', detail: '"I love C" -> "C evol I"' },
          { label: 'Pass 2 (Each Word Slice)', detail: '"C" -> "C", "evol" -> "love", "I" -> "I" => "C love I"' }
        ]
      },
      gameConfig: {
        mode: 'predict-output',
        title: 'Trace Intermediate States of Word Reversal',
        instructions: 'Predict the output after Pass 1 and Pass 2!',
        challenges: [
          {
            id: 'rw-1',
            prompt: 'After Pass 1 (whole string flip) on "Hello World", what sits inside `s`?',
            code: 'char s[] = "Hello World";\nreverseRange(s, 0, strlen(s) - 1);',
            options: ['World Hello', 'dlroW olleH', 'olleH dlroW', 'dlroW Hello'],
            correctIndex: 1,
            explanation: 'Pass 1 reverses every character end-to-end -> "dlroW olleH".'
          },
          {
            id: 'rw-2',
            prompt: 'After Pass 2 reverses "dlroW" and "olleH", what is printed?',
            code: '// Word-by-word Pass 2 completes',
            options: ['olleH dlroW', 'Hello World', 'World Hello', 'dlroW Hello'],
            correctIndex: 2,
            explanation: 'Each word becomes readable again while staying in flipped order -> "World Hello"!'
          }
        ]
      },
      codeSnippet: `#include <stdio.h>
#include <string.h>

void reverseRange(char s[], int l, int r) {
    while (l < r) {
        char t = s[l]; s[l] = s[r]; s[r] = t;
        l++; r--;
    }
}

int main() {
    char s[] = "I love C arrays";
    int len = (int)strlen(s), start = 0;

    reverseRange(s, 0, len - 1);
    for (int i = 0; i <= len; i++) {
        if (s[i] == ' ' || s[i] == '\\0') {
            reverseRange(s, start, i - 1);
            start = i + 1;
        }
    }
    printf("Words reversed: %s\\n", s);
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'reverseRange(s, 0, len - 1);', explanation: 'Pass 1 reverses full sentence.' },
        { line: 'i <= len', explanation: 'Checks \\0 at index len so the last word also gets reversed in Pass 2.' }
      ],
      expectedOutput: 'Words reversed: arrays C love I',
      codingLab: {
        title: 'Question Bank Q17: Reverse Words in "Learn C Fast"',
        challenge: 'Complete Pass 1 & Pass 2 so `char sentence[] = "Learn C Fast";` outputs exact `Fast C Learn`.',
        starterCode: `#include <stdio.h>
#include <string.h>

void reverseRange(char s[], int l, int r) {
    while (l < r) { char t = s[l]; s[l] = s[r]; s[r] = t; l++; r--; }
}

int main() {
    char sentence[] = "Learn C Fast";
    int len = (int)strlen(sentence), start = 0;

    // 1. Call reverseRange on whole string
    // 2. Loop i from 0 to len inclusive and reverse each word

    printf("%s\\n", sentence);
    return 0;
}`,
        expectedOutput: 'Fast C Learn',
        validationKeywords: ['reverseRange', 'strlen('],
        hints: ['reverseRange(sentence, 0, len - 1); for (int i = 0; i <= len; i++) { if (sentence[i] == \' \' || sentence[i] == \'\\0\') { reverseRange(sentence, start, i - 1); start = i + 1; } }']
      },
      practiceQuestions: [
        {
          id: 'u4-t4-s6-q1',
          difficulty: 'Easy',
          question: 'Reversing words (Q17) on `"Code in C"` should produce:',
          options: ['C ni edoC', 'C in Code', 'edoC ni C', 'Code C in'],
          correctIndex: 1,
          hint: 'Word order flips, letter spelling inside each word stays normal.',
          explanation: 'Word reversal turns "Code in C" into "C in Code".'
        },
        {
          id: 'u4-t4-s6-q2',
          difficulty: 'Medium',
          question: 'Why does Pass 2 run up to `i <= len` instead of `i < len`?',
          options: ['To swap \\0 out', 'To catch \\0 at s[len] and reverse the final word too', 'Otherwise strlen fails', 'To trim spaces'],
          correctIndex: 1,
          hint: 'What sits right after the last letter of the final word?',
          explanation: 'There is no space after the final word — only \\0 at index len.'
        },
        {
          id: 'u4-t4-s6-q3',
          difficulty: 'Difficult',
          question: 'How much extra array memory does two-pass in-place word reversal allocate?',
          options: ['O(n) char array', 'O(1) constant space (only loop vars & temp char)', 'O(n^2)', '2 * n bytes'],
          correctIndex: 1,
          hint: 'Every swap runs right inside sentence[].',
          explanation: 'It modifies sentence[] in place using O(1) extra memory.'
        }
      ],
      pointsToRemember: [
        'Question Bank Q17: Whole flip -> Each word flip -> O(1) extra memory!',
        'Trigger word reversal on BOTH space \' \' and null terminator \'\\0\'.'
      ]
    }
  }
];
