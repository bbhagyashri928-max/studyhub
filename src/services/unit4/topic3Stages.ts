import { Stage } from '@/types';

const NOW = '2026-12-09T00:00:00Z';

export const topic3Stages: Stage[] = [
  // =========================================================================
  // TOPIC 3 • STAGE 1: Character Array vs C String & '\0' (Pages 14–16)
  // =========================================================================
  {
    id: 'c-u4-t3-s1',
    topicId: 'c-u4-t3',
    unitId: 'c-unit-4',
    courseId: 'c',
    stageNumber: 1,
    title: 'Character Arrays & The Secret Null Character `\\0`',
    subtitle: 'Why C Has No `string` Keyword Type — And Why `"HOME"` Takes 5 Bytes Instead of 4!',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Where Does `printf("%s", str)` Know Where to Stop Printing?!',
        scenario:
          'Unlike Python or Java, C has NO built-in `string` data type! Instead, a string in C is just a 1D array of characters ending with a special stop-sign byte called the **Null Character (`\'\\0\'`)**!',
        hookQuestion: 'How many bytes of RAM does `"HOME"` actually need inside `char s[] = "HOME";`?!',
        missionGoal:
          'Understand C character arrays vs null-terminated strings (Pages 14–16) and reserve +1 byte for `\'\\0\'` every time.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-IV • Character Array & Strings (Pages 14–16, Q11–Q13)',
        definition:
          'A C string is a 1D array of characters (`char`) terminated by the null character `\'\\0\'` (ASCII 0). String functions like `printf("%s")` and `strlen()` keep reading bytes in RAM until they hit `\'\\0\'`.',
        keyPoints: [
          'Double quotes `"HOME"` automatically append `\'\\0\'` -> requires 4 + 1 = 5 bytes: \'H\', \'O\', \'M\', \'E\', \'\\0\'.',
          'Char array vs String: `{ \'c\', \'h\', \'a\', \'r\' }` WITHOUT `\'\\0\'` is ONLY a raw character array, NOT a safe C string!',
          'Null terminator `\'\\0\'` marks the end of valid string characters even inside a larger array (e.g., `char s[50] = "Hi";`).'
        ],
        accuracyNote:
          'FCP PDF Pages 14–15 Caution: Passing `char char_array[] = {\'c\',\'h\',\'a\',\'r\',\'$\',\'*\'};` (without \'\\0\') directly to puts() or strlen() invokes undefined behavior! Always include `\'\\0\'` at the end when treating a char array as a C string.'
      },
      learningObjectives: [
        'Explain why string `"character"` (9 letters) needs a 10-element char array (Pages 14–16).',
        'Distinguish `\'A\'` (single char = 1 byte) from `"A"` (2-byte string: \'A\' + \'\\0\').'
      ],
      terminology: [
        { term: 'Null Character (\'\\0\')', definition: 'Special invisible ASCII 0 byte marking the exact end of a C string.' },
        { term: 'C String', definition: 'A 1D `char` array ending cleanly with `\'\\0\'`.' }
      ],
      explanation: `Think of \`'\\0'\` like a **red stop sign** at the end of a train of letter boxes:
- \`"HOME"\` is stored across 5 contiguous RAM bytes:
  - \`str[0] = 'H'\`
  - \`str[1] = 'O'\`
  - \`str[2] = 'M'\`
  - \`str[3] = 'E'\`
  - \`str[4] = '\\0'\` *(The stop sign!)*

### Why \`'A'\` != \`"A"\` in C
- **\`'A'\`** (single quotes) = ONE integer character code (\`65\`, size **1 byte**).
- **\`"A"\`** (double quotes) = String array \`{'A', '\\0'}\` (size **2 bytes**)! Never assign \`"A"\` to a single \`char c\`!`,
      realLifeExample:
        'Using char arrays in C powers text editors, file I/O streams, and DNA base-pair matching (Page 15)!',
      visualDemo: {
        visualType: 'memory-boxes',
        title: 'Inside RAM: char str[] = "HOME"; (Page 16)',
        caption: '4 visible letters + 1 hidden \\0 stop sign = 5 bytes.',
        steps: [
          { label: 'Indexes 0..3', detail: "'H' 'O' 'M' 'E' hold ASCII codes 72, 79, 77, 69." },
          { label: 'Index 4 (Stop Sign)', detail: "'\\0' (ASCII 0) tells printf(\"%s\") to STOP here!" }
        ]
      },
      gameConfig: {
        mode: 'predict-output',
        title: 'Spot the `\\0` Null Terminator Behavior!',
        instructions: 'Remember: printf("%s") stops the VERY INSTANT it meets \'\\0\'!',
        challenges: [
          {
            id: 'str-1',
            prompt: 'How many bytes does sizeof(str) report for "HOME"?',
            code: 'char str[] = "HOME";\nprintf("%zu", sizeof(str));',
            options: ['4', '5', '8', '1'],
            correctIndex: 1,
            explanation: '4 letters + automatic \'\\0\' = 5 bytes!'
          },
          {
            id: 'str-2',
            prompt: 'Put an early \'\\0\' inside a string — what does printf("%s") print?!',
            code: 'char s[10] = "HELLO";\ns[2] = \'\\0\';\nprintf("%s", s);',
            options: ['HELLO', 'HE', 'HE LO', 'HEL'],
            correctIndex: 1,
            explanation: 'printf("%s") prints index 0 (\'H\'), index 1 (\'E\'), hits \'\\0\' at index 2 and STOPS immediately!'
          }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    char str[] = "HOME"; // 4 chars + '\\0' = 5 bytes
    printf("Text: %s\\n", str);
    printf("Memory used: %zu bytes\\n", sizeof(str));

    str[2] = '\\0'; // Move stop sign earlier!
    printf("After s[2] = '\\\\0': %s\\n", str);
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'char str[] = "HOME";', explanation: 'Automatically allocates 5 bytes including trailing \'\\0\'.' },
        { line: 'str[2] = \'\\0\';', explanation: 'Cuts visible string cleanly at index 2 -> prints "HE".' }
      ],
      expectedOutput: 'Text: HOME\nMemory used: 5 bytes\nAfter s[2] = \'\\0\': HE',
      codingLab: {
        title: 'Build a Null-Terminated Char Array & Truncate Early',
        challenge:
          'Initialize `char s[] = "CODING";` (`7` bytes total), print `sizeof(s)` (`7`), then set `s[4] = \'\\0\';` so `printf` prints `Size: 7 | Cut: CODI`.',
        starterCode: `#include <stdio.h>

int main() {
    char s[] = "CODING";
    size_t bytes = sizeof(s);
    // Truncate s after 4 characters using '\\0'

    printf("Size: %zu | Cut: %s\\n", bytes, s);
    return 0;
}`,
        expectedOutput: 'Size: 7 | Cut: CODI',
        validationKeywords: ['\\0', 'sizeof', '%s'],
        hints: [
          'Assign s[4] = \'\\0\'; before the printf line!'
        ]
      },
      practiceQuestions: [
        {
          id: 'u4-t3-s1-q1',
          difficulty: 'Easy',
          question: 'Which special character marks the end of every valid C string?',
          options: ["'\\n'", "'\\0' (Null character)", "' ' (Space)", "EOF"],
          correctIndex: 1,
          hint: 'ASCII code 0!',
          explanation: 'Every C string ends with `\'\\0\'` so functions know where text ends in RAM.'
        },
        {
          id: 'u4-t3-s1-q2',
          difficulty: 'Medium',
          question: 'How many array slots minimum MUST you allocate to safely store the word `"Computer"` (8 letters)?',
          options: ['7', '8', '9 (8 letters + 1 slot for \'\\0\')', '10'],
          correctIndex: 2,
          hint: 'Never forget the extra slot for `\'\\0\'`!',
          explanation: 'String capacity must be at least length + 1 (`9`) to hold all 8 letters plus `\'\\0\'`.'
        },
        {
          id: 'u4-t3-s1-q3',
          difficulty: 'Difficult',
          question: 'What is the danger with `char w[4] = "abcd";` or `{ \'a\', \'b\', \'c\', \'d\' }` (exact size 4, NO room for `\'\\0\'`)?',
          options: [
            'Nothing, prints abcd fine always',
            'No null terminator exists! Running printf("%s", w) reads past the array into random RAM garbage!',
            'Last character becomes a',
            'Automatically allocates 5th byte'
          ],
          correctIndex: 1,
          hint: 'Remember what happens when %s searches for `\'\\0\'` that isn\'t there!',
          explanation: 'Without \'\\0\', printf("%s") keeps reading adjacent memory bytes until it stumbles on a zero byte elsewhere (Undefined Behavior!).'
        }
      ],
      pointsToRemember: [
        'C strings are `char` arrays terminated by `\'\\0\'`.',
        'A string of N characters requires N + 1 bytes.',
        '\'A\' is a char (1 byte); "A" is a string (\'A\' + \'\\0\' = 2 bytes).'
      ]
    }
  },

  // =========================================================================
  // TOPIC 3 • STAGE 2: 4 Ways to Declare & Initialize Strings (Pages 14, 16)
  // =========================================================================
  {
    id: 'c-u4-t3-s2',
    topicId: 'c-u4-t3',
    unitId: 'c-unit-4',
    courseId: 'c',
    stageNumber: 2,
    title: '4 Ways to Declare & Initialize Strings (Page 16)',
    subtitle: 'String Literals `char c[] = "abcd";` vs Char-by-Char Braces & Size Traps',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Four Clean Initializers Shown on Page 16!',
        scenario:
          'Page 16 of your FCP Unit-IV PDF shows **4 ways** to initialize `"abcd"` into a string variable! Notice which style adds `\'\\0\'` automatically vs which style forces YOU to type `\'\\0\'` yourself!',
        hookQuestion: 'If you initialize char-by-char `char s[] = {\'a\', \'b\', \'c\'};` WITHOUT writing `\'\\0\'`, does C add `\'\\0\'` automatically?!',
        missionGoal:
          'Master all 4 string initialization forms from Page 16 and avoid the missing-`\\0` and read-only string literal traps.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-IV • Declaring & Initializing Strings (Pages 14, 16)',
        definition:
          'String variables can be initialized with double-quoted string literals (`char c[] = "abcd";` or `char c[50] = "abcd";`) where the compiler auto-appends `\'\\0\'`, or with brace character lists (`char c[] = {\'a\',\'b\',\'c\',\'d\',\'\\0\'};`) where YOU must explicitly include `\'\\0\'`.',
        keyPoints: [
          'Way 1: `char c[] = "abcd";` -> compiler makes size 5 and adds \'\\0\'.',
          'Way 2: `char c[50] = "abcd";` -> allocates 50 bytes (fits "abcd\\0" + room to append later!).',
          'Way 3: `char c[] = {\'a\', \'b\', \'c\', \'d\', \'\\0\'};` -> MUST write \'\\0\' manually!',
          'Way 4: `char c[5] = {\'a\', \'b\', \'c\', \'d\', \'\\0\'};` -> size >= 5 (one extra for \'\\0\').'
        ]
      },
      learningObjectives: [
        'Write all 4 valid string initializers accurately.',
        'Catch missing \'\\0\' in char-by-char braces and illegal array assignment (`s = "new";`).'
      ],
      terminology: [
        { term: 'Double-Quote vs Brace Init', definition: 'Double quotes ("...") add \'\\0\' automatically; char braces {\'a\',\'b\'} do NOT unless you include \'\\0\' (or leave extra trailing array capacity like s[10] = {\'a\'}).' }
      ],
      explanation: `Compare all **4 ways from Page 16**:
1. \`char c[] = "abcd";\` → Compiler sets size = \`5\`, auto-adds \`'\\0'\`. **Super clean!**
2. \`char c[50] = "abcd";\` → Great when you plan to append more text later with \`strcat()\`!
3. \`char c[] = {'a', 'b', 'c', 'd', '\\0'};\` → Valid, **ONLY** if you remember \`'\\0'\` at the end!
4. **Watch Out!** Like int arrays, once declared as \`char s[20];\`, you **CANNOT** write \`s = "hello";\` on the next line — use \`strcpy(s, "hello");\` instead!`,
      realLifeExample:
        'To build a greeting starting as "Hi, " and later add a 20-letter name, declare `char msg[50] = "Hi, ";` (Way 2) so space stays reserved!',
      visualDemo: {
        visualType: 'memory-boxes',
        title: 'Double Quotes vs Single-Char Braces',
        caption: 'compiler adds \\0 ONLY for double quotes.',
        steps: [
          { label: 'char c[] = "abcd";', detail: '5 slots: [a][b][c][d][\\0]' },
          { label: 'char c[] = {\'a\',\'b\',\'c\',\'d\'};', detail: '4 slots ONLY: [a][b][c][d] -> NO \\0!' }
        ]
      },
      gameConfig: {
        mode: 'mistake-finder',
        title: 'Catch the Broken String Initializations!',
        instructions: 'Inspect each declaration/assignment for missing \\0 or illegal = array assignment.',
        challenges: [
          {
            id: 'si-1',
            prompt: 'Why will `s = "Hello";` fail to compile here?',
            code: 'char s[20];\ns = "Hello";',
            options: ['Hello is too long', 'Arrays cannot be assigned directly using = after declaration — use strcpy(s, "Hello")!', 'Needs single quotes', 'Missing \\0'],
            correctIndex: 1,
            explanation: 'In C, arrays are non-modifiable l-values after declaration; copy text with strcpy(s, "Hello")!'
          },
          {
            id: 'si-2',
            prompt: 'Check char-by-char braces:',
            code: 'char word[] = {\'H\', \'i\'};\nprintf("%s", word);',
            options: ['Prints Hi safely', 'Unsafe! word lacks \'\\0\', so %s may print random RAM after Hi!', 'Compile Error', 'word has size 3'],
            correctIndex: 1,
            explanation: 'Single-char braces without `\'\\0\'` create a raw 2-byte char array, NOT a null-terminated string!'
          }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    char c1[] = "abcd";
    char c2[50] = "abcd";
    char c3[] = {'a', 'b', 'c', 'd', '\\0'};
    char c4[5] = {'a', 'b', 'c', 'd', '\\0'};

    printf("%s | %s | %s | %s\\n", c1, c2, c3, c4);
    printf("sizeof c1=%zu, sizeof c2=%zu\\n", sizeof(c1), sizeof(c2));
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'char c1[] = "abcd";', explanation: 'Size 5 (4 + \\0).' },
        { line: 'char c2[50] = "abcd";', explanation: 'Buffer size 50; stores "abcd\\0" cleanly in first 5 bytes.' },
        { line: 'char c3[] = {\'a\', \'b\', \'c\', \'d\', \'\\0\'};', explanation: 'Explicit \\0 finishes char-by-char array as a valid string.' }
      ],
      expectedOutput: 'abcd | abcd | abcd | abcd\nsizeof c1=5, sizeof c2=50',
      codingLab: {
        title: 'Initialize "JAVA" & "C" Two Clean Ways + Check Sizes',
        challenge:
          'Initialize `s1[] = "JAVA"` (literal) and `s2[6]` using brace syntax `{\'C\', \'\\0\'}`. Print `JAVA C | 5 6`.',
        starterCode: `#include <stdio.h>

int main() {
    // Declare s1 using string literal "JAVA", s2[6] using braces with '\\0'
    char s1[] = "";
    char s2[6] = {'\\0'};

    printf("%s %s | %zu %zu\\n", s1, s2, sizeof(s1), sizeof(s2));
    return 0;
}`,
        expectedOutput: 'JAVA C | 5 6',
        validationKeywords: ['"JAVA"', "'C'", "'\\0'"],
        hints: [
          'char s1[] = "JAVA"; char s2[6] = {\'C\', \'\\0\'};'
        ]
      },
      practiceQuestions: [
        {
          id: 'u4-t3-s2-q1',
          difficulty: 'Easy',
          question: 'Which initializer automatically inserts the `\'\\0\'` null byte for you?',
          options: ['char a[] = {\'a\', \'b\'};', 'char a[] = "ab";', 'char a[2];', 'None of them'],
          correctIndex: 1,
          hint: 'Double quotes do the magic automatically!',
          explanation: 'String literals inside `"..."` automatically include the trailing `\'\\0\'`.'
        },
        {
          id: 'u4-t3-s2-q2',
          difficulty: 'Medium',
          question: 'What is `sizeof(s)` for `char s[20] = "Hi";`?',
          options: ['2', '3', '20', '21'],
          correctIndex: 2,
          hint: 'sizeof() returns the total declared RAM capacity of the array, NOT string length!',
          explanation: 's was allocated as a 20-char array, so `sizeof(s)` is 20 (while `strlen(s)` is 2!).'
        },
        {
          id: 'u4-t3-s2-q3',
          difficulty: 'Difficult',
          question: 'Why does writing `char s[10]; s = "Code";` fail to compile?',
          options: [
            'Code is too short',
            'Array name `s` represents a fixed base address and cannot appear on the left side of `=` reassignment after declaration!',
            'Must use char*',
            'Double quotes forbidden'
          ],
          correctIndex: 1,
          hint: 'How do you copy new text into an already-declared array?',
          explanation: 'Use `strcpy(s, "Code");` from `<string.h>` instead of `s = "Code";`.'
        }
      ],
      pointsToRemember: [
        '4 init ways: `s[] = "..."`, `s[50] = "..."`, `s[] = {\'a\', \'\\0\'}`, `s[5] = {\'a\', \'\\0\'}`.',
        'Never assign `s = "text";` after declaration — use `strcpy`.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 3 • STAGE 3: Reading & Writing Strings (Pages 16–18)
  // =========================================================================
  {
    id: 'c-u4-t3-s3',
    topicId: 'c-u4-t3',
    unitId: 'c-unit-4',
    courseId: 'c',
    stageNumber: 3,
    title: 'Reading & Writing Strings (`scanf` vs `fgets` vs `gets` Danger)',
    subtitle: 'Why `scanf("%s")` Stops at Spaces, Why `gets()` Is Banned & Using Safe `fgets()`',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'User Typed "Dennis Ritchie" — Why Did C Only Save "Dennis"?!',
        scenario:
          'Page 17 of your FCP PDF shows this exact surprise: when `scanf("%s", name);` reads `"Dennis Ritchie"`, it stops at the FIRST space! Worse yet, older `gets()` causes dangerous security crashes! Meet **`fgets()`**!',
        hookQuestion: 'Why does `scanf("%s", name)` NOT put `&` in front of `name`?!',
        missionGoal:
          'Read single words (`scanf`) vs full space-filled lines (`fgets` / `scanf("%[^\\n]")`) safely, and know why `gets()` was removed from C.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-IV • Reading & Writing Strings (Pages 16–18)',
        definition:
          '`scanf("%s", str)` reads a single whitespace-delimited word. To read lines containing spaces safely without buffer overflow, C provides `fgets(str, sizeof(str), stdin)`. `puts(str)` prints a string followed by a newline.',
        keyPoints: [
          'No `&` needed in `scanf("%s", name)`! An array’s name ALREADY evaluates to its starting memory address.',
          '`scanf("%s")` stops at the FIRST space, tab, or newline -> `"Dennis Ritchie"` reads only `"Dennis"` (Page 17!).',
          '`gets()` was REMOVED in C11 because it never checks buffer size (overflow security risk!). ALWAYS use `fgets(str, sizeof(str), stdin)`!'
        ],
        accuracyNote:
          'FCP PDF Page 17 shows `scanf("%[^\\n]", &str);` — note `%[^\\n]` reads until newline (and `&str` is redundant; pass `str`), and PDF Page 18 has a missing `;` on `scanf("%s", name)` in Example 2.'
      },
      learningObjectives: [
        'Predict exact text captured by scanf("%s") vs fgets() when input contains spaces.',
        'Explain why `scanf("%s", name)` needs no `&` and why `gets()` is replaced by `fgets()`.'
      ],
      terminology: [
        { term: 'fgets(buf, size, stdin)', definition: 'Safe standard line reader that stops at `size - 1` chars or newline (including spaces!).' },
        { term: 'puts(str)', definition: 'Prints string `str` cleanly and automatically adds a newline `\\n` at the end.' }
      ],
      explanation: `Compare all **3 String Input Tools** from Pages 16–17:

1. **\`scanf("%s", name)\`** — *Single Word Only!*
   - Notice **NO \`&\`** before \`name\`!
   - Stops at the first space/Enter → Input \`"Dennis Ritchie"\` stores **ONLY \`"Dennis"\`**!
2. **\`gets(str)\`** — *Old Textbook Function (UNSAFE / Banned in C11!)*
   - Reads spaces, but has **no size limit** — typing 50 letters into \`str[20]\` crashes memory!
3. **\`fgets(str, sizeof(str), stdin)\`** — *Safe Pro Choice (Page 17 Example 2 title!)*
   - Reads **spaces cleanly** AND stops safely at \`sizeof(str) - 1\`! *(Note: \`fgets\` keeps the pressed \`'\\n'\` at the end if there was room.)*`,
      realLifeExample:
        'A user registration form uses `scanf("%s")` for a 1-word username, and `fgets()` for a Full Street Address with spaces!',
      comparisonTables: [
        {
          title: 'Comparing C String Input Functions',
          headers: ['Method', 'Reads Spaces?', 'Buffer Overflow Safe?', 'Verdict'],
          rows: [
            ['scanf("%s", s)', 'No (stops at first space)', 'Only with width like %19s', 'Use for single words'],
            ['gets(s)', 'Yes', 'NO (Removed in C11!)', 'Never use in modern C'],
            ['fgets(s, sizeof(s), stdin)', 'Yes!', 'YES (enforces max size)', 'Best way to read full lines!']
          ]
        }
      ],
      visualDemo: {
        visualType: 'memory-boxes',
        title: 'Input "Dennis Ritchie" -> scanf vs fgets',
        caption: 'See where scanf stops vs what fgets stores.',
        steps: [
          { label: 'scanf("%s", s)', detail: 'Stops at space -> saves "Dennis\\0" only!' },
          { label: 'fgets(s, sizeof(s), stdin)', detail: 'Keeps space -> saves "Dennis Ritchie\\0" safely!' }
        ]
      },
      gameConfig: {
        mode: 'classify',
        title: 'Pick the Safe / Right String I/O Method!',
        instructions: 'Sort each description or function call cleanly.',
        buckets: [
          { id: 'safe', label: 'Safe / Accurate C Practice' },
          { id: 'trap', label: 'Trap / Unsafe / Stops at Space' }
        ],
        classifyItems: [
          { id: 'io1', prompt: 'fgets(line, sizeof(line), stdin);', correctBucketId: 'safe', explanation: 'Safely reads full line with spaces within array bounds!' },
          { id: 'io2', prompt: 'gets(line);', correctBucketId: 'trap', explanation: 'Dangerous! Unbounded read removed in modern C11.' },
          { id: 'io3', prompt: 'Expecting scanf("%s", name) to read "Ada Lovelace"', correctBucketId: 'trap', explanation: '%s stops at space and saves ONLY "Ada"!' },
          { id: 'io4', prompt: 'puts(str); to display string + newline', correctBucketId: 'safe', explanation: 'Cleanly prints str followed by a newline.' }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    char firstWord[30], fullLine[40];

    scanf("%29s", firstWord); // Reads "Dennis" cleanly with width limit
    getchar();                // Consume trailing newline
    fgets(fullLine, sizeof(fullLine), stdin);

    printf("scanf %%s got : %s\\n", firstWord);
    printf("fgets got    : %s", fullLine);
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'scanf("%29s", firstWord);', explanation: 'Reads one word up to space; %29s caps at 29 chars + \\0.' },
        { line: 'fgets(fullLine, sizeof(fullLine), stdin);', explanation: 'Reads full second line including spaces safely.' }
      ],
      expectedOutput: 'scanf %s got : Dennis\nfgets got    : Ritchie Pro\n',
      codingLab: {
        title: 'Read a Full Line Safely Using fgets & Display With puts',
        challenge:
          'Use `fgets(msg, sizeof(msg), stdin);` to read `CodeViva C Rocks!` from simulated input (`stdin`) and display it cleanly using `puts(msg);`.',
        starterCode: `#include <stdio.h>

int main() {
    char msg[40];
    // 1. Read line into msg safely using fgets
    // 2. Display msg using puts

    return 0;
}`,
        stdin: 'CodeViva C Rocks!',
        expectedOutput: 'CodeViva C Rocks!',
        validationKeywords: ['fgets', 'sizeof', 'puts'],
        hints: [
          'fgets(msg, sizeof(msg), stdin);',
          'puts(msg);'
        ]
      },
      practiceQuestions: [
        {
          id: 'u4-t3-s3-q1',
          difficulty: 'Easy',
          question: 'Why do we omit `&` in `scanf("%s", name);` when `name` is a `char` array?',
          options: [
            '%s automatically adds &',
            'An array name (`name`) already acts as the memory address of element `name[0]`',
            'Strings cannot use RAM addresses',
            'scanf forbids & everywhere'
          ],
          correctIndex: 1,
          hint: 'Array names decay to pointers to element 0!',
          explanation: 'In C, `name` automatically converts to `&name[0]` when passed to `scanf("%s", name)`.'
        },
        {
          id: 'u4-t3-s3-q2',
          difficulty: 'Medium',
          question: 'What gets stored in `city` if input is `New York` and code runs `scanf("%s", city);`?',
          options: ['New York', 'New', 'York', 'Compile Error'],
          correctIndex: 1,
          hint: 'Look at PDF Page 17 ("Dennis Ritchie" -> "Dennis")!',
          explanation: '%s stops reading at whitespace, so only "New" is captured.'
        },
        {
          id: 'u4-t3-s3-q3',
          difficulty: 'Difficult',
          question: 'Why was `gets()` officially removed from the C11 standard in favor of `fgets()`?',
          options: [
            'gets() was too slow',
            'gets() accepts no maximum buffer size argument, enabling dangerous buffer overflow attacks',
            'gets() couldn\'t read spaces',
            'gets() needed <string.h>'
          ],
          correctIndex: 1,
          hint: 'Think security: what happens if someone types 500 characters into `char s[20]`?',
          explanation: 'gets() blindly keeps writing past the array end, whereas fgets(s, sizeof(s), stdin) caps input safely.'
        }
      ],
      pointsToRemember: [
        'scanf("%s", str) skips & and stops at first whitespace.',
        'Use fgets(str, sizeof(str), stdin) instead of removed gets() to read spaces safely.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 3 • STAGE 4: Walking Strings Manually With '\0' (Page 23)
  // =========================================================================
  {
    id: 'c-u4-t3-s4',
    topicId: 'c-u4-t3',
    unitId: 'c-unit-4',
    courseId: 'c',
    stageNumber: 4,
    title: 'Scanning Characters Manually Until `\\0` (Page 23)',
    subtitle: 'Looping `for (i = 0; str[i] != \'\\0\'; i++)` — Character Frequency & Length Without `<string.h>`',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'How Do You Loop Over Text When You Don’t Know Its Length?!',
        scenario:
          'Unlike an `int a[10]` array where we write `i < 10`, strings come in ALL lengths inside a buffer (`char str[1000] = "This website is awesome.";`)! Page 23 shows the secret: just keep walking while **`str[i] != \'\\0\'`**!',
        hookQuestion: 'In `"This website is awesome."`, how many times does `' + 'e' + '` appear when scanning until `\'\\0\'`?',
        missionGoal:
          'Write manual string traversal loops stopping at `\'\\0\'` for Character Frequency (Page 23) and vowel/case conversion.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-IV • Find Frequency of a Character (Page 23)',
        definition:
          'You can inspect or modify every character in a C string using `for (int i = 0; str[i] != \'\\0\'; i++)` without knowing string length beforehand, stopping cleanly when the null terminator is reached.',
        keyPoints: [
          'Core traversal loop: `for (int i = 0; str[i] != \'\\0\'; i++)` (or `while (str[i] != \'\\0\')`).',
          'Each `str[i]` is a plain `char`, so compare with `==` and single quotes (`if (str[i] == \'e\') count++;`).',
          'ASCII Uppercase/Lowercase math: lowercase letters `' + "'a'..'z'` minus `32` equal `'A'..'Z'`!"
        ],
        accuracyNote:
          'Page 23 OCR fix: PDF text shows `charstr[1000]` without space — ensure `char str[1000]`. Also remember to put `" %c"` if calling `scanf` after `fgets`!'
      },
      learningObjectives: [
        'Traverse strings manually stopping at `str[i] != \'\\0\'`.',
        'Solve Page 23 character frequency and manual length/uppercase conversion without `<string.h>`.'
      ],
      terminology: [
        { term: 'Sentinel Loop (`str[i] != \'\\0\'`)', definition: 'Looping until the special `\'\\0\'` end marker appears rather than a fixed number N.' }
      ],
      explanation: `Once you know the **\`str[i] != '\\0'\`** loop (Page 23), you can write ANY string analyzer from scratch!
- **Count Length**: \`int len = 0; while (str[len] != '\\0') len++;\`
- **Count Frequency of \`ch\` (Page 23)**:
  \`\`\`c
  for (int i = 0; str[i] != '\\0'; i++) {
      if (ch == str[i]) count++;
  }
  \`\`\`
- **Convert lowercase to UPPERCASE**:
  \`if (str[i] >= 'a' && str[i] <= 'z') str[i] -= 32;\``,
      realLifeExample:
        'Password strength checkers walk `pwd[i] != \'\\0\'` to count uppercase letters, digits, and special symbols!',
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'Tracing Character Loop on "awesome"',
        caption: 'Stop immediately at index 7 (\\0).',
        steps: [
          { label: 'i = 0..6', detail: 'Visits a, w(e no), e (match! count=1), s, o, m, e (match! count=2)' },
          { label: 'i = 7 (\'\\0\')', detail: 'str[7] != \'\\0\' is FALSE -> exits loop cleanly!' }
        ]
      },
      gameConfig: {
        mode: 'predict-output',
        title: 'Trace Manual Character Loops!',
        instructions: 'Watch ASCII manipulation and loop stop conditions carefully!',
        challenges: [
          {
            id: 'mf-1',
            prompt: 'PDF Page 23 character frequency check:',
            code: 'char s[] = "banana";\nint cnt = 0;\nfor (int i = 0; s[i] != \'\\0\'; i++) {\n    if (s[i] == \'a\') cnt++;\n}\nprintf("%d", cnt);',
            options: ['1', '2', '3', '6'],
            correctIndex: 2,
            explanation: 'Letters \'a\' appear at indexes 1, 3, 5 -> total cnt = 3!'
          },
          {
            id: 'mf-2',
            prompt: 'Manual uppercase flip on lowercase letters:',
            code: 'char s[] = "c4";\nfor (int i = 0; s[i] != \'\\0\'; i++) {\n    if (s[i] >= \'a\' && s[i] <= \'z\') s[i] -= 32;\n}\nprintf("%s", s);',
            options: ['c4', 'C4', 'C$', 'Compile Error'],
            correctIndex: 1,
            explanation: '\'c\' is between \'a\' and \'z\' so \'c\' - 32 = \'C\'; \'4\' is skipped so stays \'4\' -> "C4"!'
          }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    char str[100] = "This website is awesome.";
    char ch = 'e';
    int count = 0;

    for (int i = 0; str[i] != '\\0'; ++i) {
        if (ch == str[i]) {
            ++count;
        }
    }
    printf("Frequency of %c = %d\\n", ch, count);
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'for (int i = 0; str[i] != \'\\0\'; ++i)', explanation: 'Walks every letter until hitting null terminator.' },
        { line: 'if (ch == str[i]) ++count;', explanation: 'Counts 4 occurrences of \'e\' inside "This website is awesome.".' }
      ],
      expectedOutput: 'Frequency of e = 4',
      codingLab: {
        title: 'Count Spaces & Length Manually Without <string.h>',
        challenge:
          'Scan `char text[] = "C Arrays Are Fun";` stopping at `\'\\0\'`. Count total length `len` (`16`) and spaces `spaces` (`3`). Print `Len: 16 | Spaces: 3`.',
        starterCode: `#include <stdio.h>

int main() {
    char text[] = "C Arrays Are Fun";
    int len = 0, spaces = 0;

    // Loop while text[len] != '\\0': count spaces (' ') and increment len

    printf("Len: %d | Spaces: %d\\n", len, spaces);
    return 0;
}`,
        expectedOutput: 'Len: 16 | Spaces: 3',
        validationKeywords: ['!=', '\\0', 'spaces++'],
        hints: [
          'for (len = 0; text[len] != \'\\0\'; len++) { if (text[len] == \' \') spaces++; }'
        ]
      },
      practiceQuestions: [
        {
          id: 'u4-t3-s4-q1',
          difficulty: 'Easy',
          question: 'Which loop condition safely walks every letter of string `str` without knowing its length beforehand?',
          options: ['str[i] != 100', 'str[i] != \'\\0\'', 'str[i] > \'a\'', 'i < sizeof(int)'],
          correctIndex: 1,
          hint: 'Stop when you reach C’s string stop sign!',
          explanation: 'Checking `str[i] != \'\\0\'` walks cleanly until the exact null byte.'
        },
        {
          id: 'u4-t3-s4-q2',
          difficulty: 'Medium',
          question: 'What happens if you accidentally write `str[i] != \'0\'` (digit zero char) instead of `str[i] != \'\\0\'` (null)?',
          options: [
            'Exact same thing',
            'Bug! Stops only on character digit \'0\' (ASCII 48) and walks past string end if no \'0\' appears!',
            'Compile Error',
            'Always prints 0'
          ],
          correctIndex: 1,
          hint: 'ASCII value of digit \'0\' is 48, whereas null byte \'\\0\' is 0!',
          explanation: '\'0\' (character digit zero) is NOT the null terminator \'\\0\' (backslash zero)!'
        },
        {
          id: 'u4-t3-s4-q3',
          difficulty: 'Difficult',
          question: 'In ASCII, why does `ch -= 32;` convert lowercase `\'a\'` to `\'A\'`?',
          options: [
            'Upper and lower letters are random',
            'In ASCII, every lowercase letter (\'a\'=97) sits exactly 32 above its uppercase partner (\'A\'=65)!',
            '32 is sizeof(char)',
            'Only works for vowels'
          ],
          correctIndex: 1,
          hint: 'Compute 97 - 65!',
          explanation: '\'a\' (97) - 32 = 65 (\'A\'), \'b\' (98) - 32 = 66 (\'B\'), consistently through \'z\' (122)!'
        }
      ],
      pointsToRemember: [
        'Traverse strings manually via `str[i] != \'\\0\'`.',
        'Do not confuse null character `\'\\0\'` (ASCII 0) with digit `\'0\'` (ASCII 48).'
      ]
    }
  },

  // =========================================================================
  // TOPIC 3 • STAGE 5: Pointer Strings & Why Page 23 swap() Fails (Page 23)
  // =========================================================================
  {
    id: 'c-u4-t3-s5',
    topicId: 'c-u4-t3',
    unitId: 'c-unit-4',
    courseId: 'c',
    stageNumber: 5,
    title: 'Pointer Strings vs Arrays (And Why Page 23 `swap()` Didn\'t Swap!)',
    subtitle: 'Pass-by-Value Trap in `swap(char *str1, char *str2)` & Read-Only String Literals',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Wait — Look Closely at Page 23’s "Program to Swap Strings"!!',
        scenario:
          'Page 23 of your FCP PDF defines `void swap(char *str1, char *str2)` to swap `"science"` and `"technology"`. Plot twist: if you actually run Page 23’s code on GCC, it STILL prints **`str1 is science, str2 is technology`** UNSWAPPED!! Why?!',
        hookQuestion: 'How do you fix pointer swapping (`char **`) OR swap two char arrays (`strcpy` buffer)?!',
        missionGoal:
          'Distinguish mutable `char s[]` arrays from read-only `char *p = "literal"` pointers, and fix Page 23’s string swap cleanly.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-IV • Program to Swap Strings (Page 23 Bug Fix)',
        definition:
          '`char s[] = "hello";` creates a modifiable array in local RAM, whereas `char *p = "hello";` points to read-only literal memory. Passing `char *str1` to a function passes a COPY of the pointer by value.',
        keyPoints: [
          'Why Page 23 swap() fails: `swap(str1, str2)` only swaps local copies inside `swap()`, leaving `main()`’s `str1` and `str2` completely unchanged!',
          'Fix A (Pointer-to-Pointer): Pass `&str1, &str2` to `void swapPtr(char **a, char **b)`!',
          'Fix B (Mutable Arrays): Swap actual characters inside `char s1[30], s2[30];` using `strcpy(temp, s1); strcpy(s1, s2); strcpy(s2, temp);`!'
        ],
        accuracyNote:
          'Important PDF Page 23 Note: The "Program to Swap strings" snippet swaps pointer copies locally (printing unchanged "science" and "technology")! Our walkthrough shows how to make it truly swap!'
      },
      learningObjectives: [
        'Explain why char s[] can be edited (`s[0] = \'X\'`) while `char *p = "literal"` must NOT be modified.',
        'Fix Page 23’s broken pointer swap using `char **a, char **b` cleanly.'
      ],
      terminology: [
        { term: 'Mutable Char Array (`char s[]`)', definition: 'Editable RAM copy of a string where `s[0] = \'A\'` works safely.' },
        { term: 'String Literal Pointer (`char *p`)', definition: 'Points to read-only text constant — trying `p[0] = \'A\'` crashes at runtime!' }
      ],
      explanation: `Two HUGE pointer-vs-array truths from Page 23:

### 1. Editable vs Read-Only
- **\`char a[] = "cat";\`** → Copies \`cat\\0\` into your own editable array! Writing \`a[0] = 'b';\` turns it into \`"bat"\` safely.
- **\`char *p = "cat";\`** → Points straight into read-only constant memory! Writing \`p[0] = 'b';\` causes a **Segmentation Fault crash**! (Always write \`const char *p = "cat";\`).

### 2. Why Page 23’s \`swap(str1, str2)\` Didn’t Swap!
- Calling \`swap(str1, str2)\` hands \`swap\` **copies** of the two pointers.
- Swapping copies inside \`swap\` disappears when \`swap\` returns!
- **Real Fix**: Pass their addresses (\`&str1, &str2\`) to \`void swap(char **a, char **b)\` so \`*a\` and \`*b\` actually swap \`main()\`'s pointers!`,
      realLifeExample:
        'Dictionaries store word lists as `const char *words[]` and sort them super fast by swapping lightweight pointers (`char **`) instead of copying long words!',
      visualDemo: {
        visualType: 'memory-boxes',
        title: 'Why Page 23 swap(char *str1, char *str2) Left main() Unchanged',
        caption: 'Copies swapped inside swap(); originals untouched.',
        steps: [
          { label: 'main() has str1->"science", str2->"technology"', detail: 'Passes copies to swap().' },
          { label: 'Broken swap(str1, str2)', detail: 'Swaps local copies ONLY -> main() still prints science, technology!' },
          { label: 'Fixed swap(&str1, &str2)', detail: 'Uses char ** to update main() pointers -> technology, science!' }
        ]
      },
      gameConfig: {
        mode: 'mistake-finder',
        title: 'Catch the Pointer-String Crashes & Swap Traps!',
        instructions: 'Spot read-only literal writes and pass-by-value swap bugs.',
        challenges: [
          {
            id: 'ps-1',
            prompt: 'Why does writing p[0] = \'B\' crash here?',
            code: 'char *p = "Hello";\np[0] = \'B\';\nprintf("%s", p);',
            options: ['Wrong quotes', 'p points to a read-only string literal — modifying it causes Undefined Behavior / Crash! Use char p[] instead.', 'H is reserved', 'Needs &p'],
            correctIndex: 1,
            explanation: 'Use `char p[] = "Hello";` whenever you want to modify characters inside the string!'
          },
          {
            id: 'ps-2',
            prompt: 'PDF Page 23 swap bug:',
            code: 'void swap(char *a, char *b) { char *t = a; a = b; b = t; }\n// main calls swap(s1, s2);',
            options: ['Swaps s1 and s2 permanently', 'Swaps ONLY local parameter copies inside swap()! Need char ** with &s1, &s2', 'Compile Error', 'Erases both strings'],
            correctIndex: 1,
            explanation: 'To modify caller pointer variables in C, pass pointers-to-pointers (`&s1, &s2` -> `char **`).'
          }
        ]
      },
      codeSnippet: `#include <stdio.h>

void swapReal(char **a, char **b) {
    char *temp = *a;
    *a = *b;
    *b = temp;
}

int main() {
    char *str1 = "science";
    char *str2 = "technology";
    swapReal(&str1, &str2);
    printf("str1 is %s, str2 is %s\\n", str1, str2);
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'void swapReal(char **a, char **b)', explanation: 'Takes addresses of the caller’s pointers so swaps persist in main().' },
        { line: 'swapReal(&str1, &str2);', explanation: 'Swaps pointer targets cleanly -> prints technology then science!' }
      ],
      expectedOutput: 'str1 is technology, str2 is science',
      codingLab: {
        title: 'Fix Both Bugs: Make Text Editable & Swap Pointers!',
        challenge:
          'Fix `word` so `word[0] = \'B\';` edits `"Cat"` into `"Bat"`, AND use `swapReal(&s1, &s2)` so `s1` becomes `"C"` and `s2` becomes `"Rocks"`. Print `Bat | C Rocks`.',
        starterCode: `#include <stdio.h>

void swapReal(char **a, char **b) {
    char *t = *a; *a = *b; *b = t;
}

int main() {
    char word[] = "Cat"; // Mutable array!
    word[0] = 'B';

    char *s1 = "Rocks", *s2 = "C";
    // Call swapReal passing addresses of s1 and s2!

    printf("%s | %s %s\\n", word, s1, s2);
    return 0;
}`,
        expectedOutput: 'Bat | C Rocks',
        validationKeywords: ['swapReal', '&s1', '&s2'],
        hints: [
          'Call swapReal(&s1, &s2); right before printf!'
        ]
      },
      practiceQuestions: [
        {
          id: 'u4-t3-s5-q1',
          difficulty: 'Easy',
          question: 'Which declaration lets you safely overwrite individual characters like `s[0] = \'Z\';`?',
          options: ['char *s = "Apple";', 'const char *s = "Apple";', 'char s[] = "Apple";', '"Apple" = s;'],
          correctIndex: 2,
          hint: 'Which one copies the characters into your own writable array stack frame?',
          explanation: 'char s[] = "Apple"; allocates writable array memory; char *s = "Apple" points to read-only literal storage.'
        },
        {
          id: 'u4-t3-s5-q2',
          difficulty: 'Medium',
          question: 'Why does Page 23’s `void swap(char *str1, char *str2)` fail to change `str1` and `str2` in `main()`?',
          options: [
            'char * cannot use =',
            'C passes function arguments by value — swap only exchanged local copies of the pointers',
            'getchar() cleared them',
            'Strings cannot be swapped'
          ],
          correctIndex: 1,
          hint: 'Think how C swaps integers (`swap(&x, &y)`) — pointers work the exact same way!',
          explanation: 'Modifying a caller’s pointer requires passing its address (`&str1, &str2`) to `char **` parameters.'
        },
        {
          id: 'u4-t3-s5-q3',
          difficulty: 'Difficult',
          question: 'What is the alternative way to swap two FIXED `char a[20] = "Hello", b[20] = "World";` arrays WITHOUT changing pointers?',
          options: [
            'a = b;',
            'Use a temporary char buffer `char tmp[20];` with 3 `strcpy()` calls: `strcpy(tmp, a); strcpy(a, b); strcpy(b, tmp);`',
            'a ^ b',
            'Use sizeof'
          ],
          correctIndex: 1,
          hint: 'Array names cannot be reassigned with =, so you copy contents via temp array!',
          explanation: 'Using a third `tmp[20]` array with `strcpy` swaps array contents cleanly.'
        }
      ],
      pointsToRemember: [
        'Use `char s[] = "..."` if modifying characters; `const char *p = "..."` for read-only literals.',
        'To swap pointers inside a function, pass `&p1, &p2` to `char **` parameters.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 3 • STAGE 6: Topic 3 Lab — Palindrome String Check (Page 24)
  // =========================================================================
  {
    id: 'c-u4-t3-s6',
    topicId: 'c-u4-t3',
    unitId: 'c-unit-4',
    courseId: 'c',
    stageNumber: 6,
    title: 'Topic 3 Lab: Palindrome String Checker ("abbba")',
    subtitle: 'Walking Left Index `l++` & Right Index `h--` Together Toward the Middle (Page 24)',
    passingScorePercent: 60,
    xpReward: 120,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Two Fingers Pinning Both Ends of a Word!',
        scenario:
          'Page 24 of your FCP PDF checks whether `"abbba"` is a **Palindrome** (reads identical forward and backward)! Compare left pointer `l = 0` against right pointer `h = len - 1`, stepping inward until `l >= h`!',
        hookQuestion: 'For `"abbba"` (length `5`), what index does `h` start at: `5` or `4`?!',
        missionGoal:
          'Implement clean two-pointer string Palindrome checking (Page 24) and handle length - 1 end bounds accurately.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-IV • Palindrome String Program (Pages 24–25)',
        definition:
          'A string is a palindrome if `str[l] == str[h]` for all mirrored index pairs starting from `l = 0` and `h = len - 1` moving inward (`l++`, `h--`) while `l < h`.',
        keyPoints: [
          'End index MUST be `len - 1` (NOT `len`, which points to `\'\\0\'`!).',
          'The instant `str[l] != str[h]`, set `isPalin = 0; break;` — no need to keep checking!',
          'Works both via simple `while (l < h)` loop and via recursion (as shown on Page 24!).'
        ]
      },
      learningObjectives: [
        'Write an iterative `l < h` palindrome check cleanly without off-by-one bugs.',
        'Trace Page 24’s `"abbba"` example step by step.'
      ],
      terminology: [
        { term: 'Two-Pointer Technique', definition: 'Walking one index from front (`l = 0`) and one from back (`h = len - 1`) toward the center.' }
      ],
      explanation: `Trace **\`"abbba"\`** (Length = \`5\`, valid indexes \`0..4\`):
1. Start \`l = 0\`, \`h = 4\`: compare \`str[0] ('a') == str[4] ('a')\` → Match! Move \`l = 1, h = 3\`.
2. \`l = 1, h = 3\`: compare \`str[1] ('b') == str[3] ('b')\` → Match! Move \`l = 2, h = 2\`.
3. Now \`l < h\` (\`2 < 2\`) is **False** → Exit loop → **Palindrome!**

Remember: start \`h\` at **\`len - 1\`**, NEVER \`len\` (because \`str[len]\` holds \`'\\0'\`)!`,
      realLifeExample:
        'Mirror symmetry detectors in bioinformatics scan DNA palindromic restriction sites (`GAATTC` / reverse complement) using two-pointer checks!',
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'Two-Pointer Scan on "abbba"',
        caption: 'Pinch ends together until pointers meet.',
        steps: [
          { label: 'l=0, h=4', detail: "'a' == 'a' -> match! Step inward." },
          { label: 'l=1, h=3', detail: "'b' == 'b' -> match! Step inward." },
          { label: 'l=2, h=2', detail: 'Pointers met -> Palindrome confirmed!' }
        ]
      },
      gameConfig: {
        mode: 'sequence',
        title: 'Order the Two-Pointer Palindrome Algorithm (Page 24)',
        instructions: 'Drop the 4 steps in exact order to check any word cleanly.',
        sequenceItems: [
          { id: 'pl1', label: 'Find string length len and set l = 0, h = len - 1', detail: 'Point directly to first and last letters (before \\0).' },
          { id: 'pl2', label: 'While l < h, check if str[l] != str[h]', detail: 'Compare mirrored ends.' },
          { id: 'pl3', label: 'If mismatch, mark Not Palindrome & break;', detail: 'No need to check middle characters.' },
          { id: 'pl4', label: 'Otherwise do l++ and h--; if loop finishes -> Palindrome!', detail: 'All pairs matched!' }
        ]
      },
      codeSnippet: `#include <stdio.h>
#include <string.h>

int main() {
    char str[] = "abbba";
    int l = 0;
    int h = (int)strlen(str) - 1;
    int isPalin = 1;

    while (l < h) {
        if (str[l] != str[h]) {
            isPalin = 0;
            break;
        }
        l++;
        h--;
    }
    printf("%s -> %s\\n", str, isPalin ? "Palindrome" : "Not Palindrome");
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'int h = (int)strlen(str) - 1;', explanation: 'Last visible character sits at index len - 1 (not index len which holds \\0).' },
        { line: 'if (str[l] != str[h]) { isPalin = 0; break; }', explanation: 'Stops immediately on first non-matching mirror pair.' }
      ],
      expectedOutput: 'abbba -> Palindrome',
      codingLab: {
        title: 'Check "madam" and "code" Using Two-Pointer Palindrome Loop',
        challenge:
          'Complete the `while (l < h)` check for `char word[] = "madam";` (compute length without/with `strlen`) and print `madam: Palindrome`.',
        starterCode: `#include <stdio.h>
#include <string.h>

int main() {
    char word[] = "madam";
    int l = 0, h = (int)strlen(word) - 1;
    int ok = 1;

    // Loop while l < h checking word[l] != word[h]

    printf("%s: %s\\n", word, ok ? "Palindrome" : "Not");
    return 0;
}`,
        expectedOutput: 'madam: Palindrome',
        validationKeywords: ['while', 'l < h', 'break', 'l++', 'h--'],
        hints: [
          'while (l < h) { if (word[l] != word[h]) { ok = 0; break; } l++; h--; }'
        ]
      },
      practiceQuestions: [
        {
          id: 'u4-t3-s6-q1',
          difficulty: 'Easy',
          question: 'When checking if `char s[] = "radar";` (length 5) is a palindrome, what value must right index `h` start at?',
          options: ['5', '4 (len - 1)', '3', '0'],
          correctIndex: 1,
          hint: 'Index 5 holds `\'\\0\'`; last letter \'r\' is at index 4!',
          explanation: 'Always initialize `h = strlen(s) - 1;` so you compare the last visible letter, not \'\\0\'.'
        },
        {
          id: 'u4-t3-s6-q2',
          difficulty: 'Medium',
          question: 'In Page 24’s `isPalindrome`, why does `if (l >= h) return true;` handle BOTH 0-character and 1-character strings cleanly?',
          options: [
            'A 1-char string has l=0, h=0 (0 >= 0 is true!) and an empty string has l=0, h=-1 (0 >= -1 is true!)',
            'Only because abbba has 5 letters',
            'It skips odd lengths',
            'l starts at 1'
          ],
          correctIndex: 0,
          hint: 'Substitute `len = 1` (`l=0, h=0`) and `len = 0` (`l=0, h=-1`)!',
          explanation: 'Any string of 0 or 1 letter is trivially a palindrome and satisfies `l >= h` immediately.'
        },
        {
          id: 'u4-t3-s6-q3',
          difficulty: 'Difficult',
          question: 'For `"Madam"` (capital `M`, lowercase `m`), what does exact `str[l] != str[h]` report in C?',
          options: [
            'Palindrome',
            'Not a palindrome, because ASCII \'M\' (77) != \'m\' (109) — ASCII comparison is case-sensitive!',
            'Compile Error',
            'Skips capital letters'
          ],
          correctIndex: 1,
          hint: 'Does C treat uppercase \'M\' as equal to lowercase \'m\'?',
          explanation: 'Case-insensitive checks must convert both chars (e.g. `tolower`) first, since ASCII `\'M\' != \'m\'`.'
        }
      ],
      pointsToRemember: [
        'Start l = 0 and h = strlen(s) - 1.',
        'ASCII char comparisons are case-sensitive (\'A\' != \'a\').'
      ]
    }
  }
];
