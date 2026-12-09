import { Stage } from '@/types';

const NOW = '2026-12-09T00:00:00Z';

export const topic1Stages: Stage[] = [
  // =========================================================================
  // TOPIC 1 • STAGE 1: What Are Arrays? (No C code — Pure Visual Concept)
  // =========================================================================
  {
    id: 'c-u4-t1-s1',
    topicId: 'c-u4-t1',
    unitId: 'c-unit-4',
    courseId: 'c',
    stageNumber: 1,
    title: 'What Are Arrays? (Think Numbered Locker Row!)',
    subtitle: 'Fixed-Size Same-Type Lists, 0-Based Indexing & Advantages vs Limits',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Store 60 Student Marks Without Declaring m1, m2, m3 ... m60!',
        scenario:
          'Suppose your class has 60 students. Creating 60 separate variables (`mark1`, `mark2` ... `mark60`) is a nightmare to print or average! An **Array** gives you one row of 60 numbered lockers under a SINGLE name like `marks`!',
        hookQuestion: 'In C, what index number sits on the VERY FIRST locker of a 10-element array?!',
        missionGoal:
          'Understand what an array is (Pages 1–2, Question Bank #1–#6), its 0-based indexing rule, advantages, and fixed-size limit.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-IV • Introduction & 1-D Array Basics (Pages 1–2, Q1–Q6)',
        definition:
          'An array in C is a fixed-size sequential collection of elements of the SAME data type stored side by side in contiguous memory and accessed by a 0-based index from 0 to size - 1.',
        keyPoints: [
          'Homogeneous rule: Every locker holds the SAME type (all int, all float, or all char — never mixed!).',
          'Zero-based index: For `int a[10];`, valid slots run from `a[0]` (first) to `a[9]` (tenth)!',
          'Fixed size: You MUST choose the array size upfront — a standard C array CANNOT grow or shrink at runtime (Q5).'
        ]
      },
      learningObjectives: [
        'Explain why arrays store homogeneous elements contiguously under one name.',
        'Identify first (index 0) and last (index size - 1) valid positions for any array.',
        'Contrast advantages (instant O(1) index access, loop friendly) vs disadvantages (fixed size, uniform type).'
      ],
      terminology: [
        { term: 'Array', definition: 'One named row of fixed-size, same-type memory slots arranged side by side.' },
        { term: 'Index (Subscript)', definition: 'Position number inside [ ], ALWAYS starting at 0 in C (0, 1, 2, ... size - 1).' },
        { term: 'Contiguous Memory', definition: 'All slots sit directly next to each other in RAM with no gaps.' }
      ],
      explanation: `Think of an array like a **row of school lockers** painted the same color and size, labeled \`#0, #1, #2, ...\`:

### 1. Four Golden Properties of Every C Array (Q1, Q3, Q4, Q5)
1. **Same Data Type Only**: Every item in \`int marks[5]\` must be \`int\` (homogeneous). You cannot store text in locker 0 and decimals in locker 1.
2. **Contiguous Storage**: All 5 boxes sit side-by-side in RAM — so finding locker \`#3\` takes just one instant address calculation!
3. **Always Starts at Index \`0\`**: If an array has size \`10\` (like Page 2 Fig 1D-Array), the first box is \`Number[0]\` and the **last** box is **\`Number[9]\`** — NEVER \`Number[10]\`!
4. **Fixed Size at Creation**: Standard C arrays cannot resize at runtime (Question Bank #5) and start with **garbage** if declared locally without initial values (Question Bank #6)!`,
      realLifeExample:
        'A hotel hallway with Room 0, Room 1, Room 2... holding identical beds lets guests jump straight to Room 4 instead of knocking on doors 0..3!',
      comparisonTables: [
        {
          title: 'Advantages vs Disadvantages of Arrays (Q4, Q5, Q6)',
          headers: ['Aspect', 'Advantage (+)', 'Disadvantage / Limit (-)'],
          rows: [
            ['Access Speed', 'Instant random access via index arr[i]', 'Wastes unused space if allocated too big'],
            ['Loops', 'One for loop processes 1,000 items easily', 'Cannot resize dynamically after creation (fixed size)'],
            ['Memory Layout', 'Compact side-by-side RAM blocks', 'Inserting/deleting in middle requires shifting items'],
            ['Default Values (Q6)', 'Global/static or partial-init default to 0', 'Local uninitialized array holds random garbage!']
          ]
        }
      ],
      visualDemo: {
        visualType: 'memory-boxes',
        title: 'Inside RAM: Number[0..9] Locker Row (Page 2)',
        caption: 'Contiguous slots numbered 0 through 9 with zero gaps.',
        steps: [
          { label: 'Index 0 (First)', detail: 'Number[0] = 11 (starts at base address)' },
          { label: 'Index 4 (Middle)', detail: 'Number[4] = 55 (5th item in the list!)' },
          { label: 'Index 9 (Last)', detail: 'Number[9] = 100 (Index 10 is OUT OF BOUNDS!)' }
        ]
      },
      gameConfig: {
        mode: 'matching',
        title: 'Match Every Array Property to Its Meaning (Q1–Q6)',
        instructions: 'Pair each question from FCP Unit-IV Question Bank with its exact answer.',
        pairs: [
          { id: 'ar1', left: 'First index of `float score[30];`', right: 'score[0]', explanation: 'All C arrays begin at index 0.' },
          { id: 'ar2', left: 'Last valid index of `float score[30];`', right: 'score[29]', explanation: 'Size 30 has valid slots 0 through 29.' },
          { id: 'ar3', left: 'Can a regular C array resize at runtime? (Q5)', right: 'No — its size is fixed!', explanation: 'Use dynamic allocation (Unit 5/malloc) if size must change later.' },
          { id: 'ar4', left: 'Default content of local `int a[5];` (Q6)', right: 'Unpredictable garbage values', explanation: 'Local auto variables are not zeroed unless initialized.' }
        ]
      },
      practiceQuestions: [
        {
          id: 'u4-t1-s1-q1',
          difficulty: 'Easy',
          question: 'Which statement BEST defines an array in C?',
          options: [
            'A variable storing multiple values of DIFFERENT data types',
            'A fixed-size sequential collection of elements of the SAME data type',
            'A loop that repeats automatically',
            'A dynamic list that doubles size automatically'
          ],
          correctIndex: 1,
          hint: 'See FCP Unit-IV Page 1 line 1!',
          explanation: 'An array stores a fixed-size sequential collection of homogeneous (same-type) elements.'
        },
        {
          id: 'u4-t1-s1-q2',
          difficulty: 'Medium',
          question: 'For `int items[8];`, what is the position index of the 5th element?',
          options: ['items[5]', 'items[4]', 'items[6]', 'items[3]'],
          correctIndex: 1,
          hint: 'Count carefully starting from 0: 1st=0, 2nd=1, 3rd=2, 4th=3, 5th=?',
          explanation: 'Because C arrays start at index 0, the Nth element always sits at index N - 1 (5th item -> items[4]).'
        },
        {
          id: 'u4-t1-s1-q3',
          difficulty: 'Difficult',
          question: 'If an uninitialized local array `int a[4];` is declared inside `main()`, what values are stored in it initially?',
          options: ['All zeros (0)', 'Unpredictable garbage values left in RAM', '1, 2, 3, 4', 'NULL'],
          correctIndex: 1,
          hint: 'Think of Question Bank #6 on Page 25!',
          explanation: 'Local (automatic) arrays without initializers contain garbage RAM values; only static/global or partially initialized arrays default missing slots to 0.'
        }
      ],
      pointsToRemember: [
        'Arrays hold fixed-size, same-type elements in contiguous RAM.',
        'Valid indexes for size N are 0 through N - 1.',
        'Local uninitialized arrays start with garbage values — always initialize!'
      ]
    }
  },

  // =========================================================================
  // TOPIC 1 • STAGE 2: Declaring & Initializing 1D Arrays (Page 2)
  // =========================================================================
  {
    id: 'c-u4-t1-s2',
    topicId: 'c-u4-t1',
    unitId: 'c-unit-4',
    courseId: 'c',
    stageNumber: 2,
    title: 'Declaring & Compile-Time Array Initialization',
    subtitle: 'Full Init, Partial Zero-Fill ({10, 20}) & Auto-Sized Arrays (`int a[] = {...}`)',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Four Ways to Fill Lockers Right When Creating Them!',
        scenario:
          'When you write `int nums[3] = {0, 1, 2};` (PDF Page 2), every slot gets a known value at compile time. What happens if you give FEWER values than the size (`int x[5] = {10, 20};`), or leave the `[ ]` size blank?!',
        hookQuestion: 'In `int x[5] = {10, 20};`, do `x[2]`, `x[3]`, and `x[4]` hold garbage or `0`?!',
        missionGoal:
          'Declare and initialize 1D arrays accurately at compile time (Page 2) and know full, partial, auto-sized, and illegal syntax.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-IV • Declaration & Compile-Time Initialization (Page 2)',
        definition:
          'An array is declared as `type array_name[size];` and can be compile-time initialized with curly braces: `type name[size] = {val0, val1, ...};`. If fewer initializers than size are given, remaining elements are automatically set to 0.',
        keyPoints: [
          'Full init: `int rollnumbers[4] = {2, 5, 6, 7};` or `float area[5] = {23.4, 6.8, 5.5, 7.3, 2.4};`.',
          'Partial zero-fill: `int zeros[5] = {0};` or `int b[5] = {10, 20};` sets all unspecified trailing slots cleanly to 0!',
          'Auto size: `int nums[] = {10, 20, 30};` lets GCC count size 3 automatically — NEVER write `int nums[];` empty with no `{}`!'
        ]
      },
      learningObjectives: [
        'Write valid int, float, and char array declarations and brace initializers.',
        'Predict automatic zero-fill on partially initialized arrays.'
      ],
      terminology: [
        { term: 'Compile-Time Initialization', definition: 'Filling array values inside { } right in the source code when declaring it.' },
        { term: 'Partial Initialization Zero-Fill', definition: 'Giving >= 1 values in { } for a larger array sets every leftover slot to 0 automatically.' }
      ],
      explanation: `Follow these **4 Easy Rules** for Compile-Time Array Init (Page 2):

1. **Exact Match**: \`int nums[3] = {0, 1, 2};\` → \`nums[0]=0, nums[1]=1, nums[2]=2\`.
2. **Pro Zero Trick**: \`int score[100] = {0};\` → fills **ALL 100 slots with 0** in one tiny line!
3. **Skip the Size Safely**: \`int x[] = {5, 10, 15, 20};\` → C automatically gives \`x\` size \`4\`.
4. **NEVER Do These Two**:
   - \`int arr[];\` (no size AND no \`{...}\`) → **Compile Error!**
   - \`int arr[3] = {1, 2, 3, 4, 5};\` (too many items!) → **Error/Excess elements!**`,
      realLifeExample:
        'A scoreboard initialized as `int wickets[10] = {0};` guarantees every player starts cleanly at 0 without leftover RAM junk!',
      comparisonTables: [
        {
          title: '1D Array Declaration & Init Cheat Sheet',
          headers: ['Declaration', 'Valid?', 'Values in Memory'],
          rows: [
            ['int a[4] = {2, 5, 6, 7};', 'Yes', '2, 5, 6, 7'],
            ['int b[5] = {2, 5};', 'Yes', '2, 5, 0, 0, 0 (auto zero-filled!)'],
            ['int c[] = {10, 20, 30};', 'Yes', 'Size auto = 3 (10, 20, 30)'],
            ['int d[2] = {1, 2, 3};', 'Error / Excess', 'More values than slots!'],
            ['int e[];', 'Compile Error', 'Storage size of e isn\'t known!']
          ]
        }
      ],
      visualDemo: {
        visualType: 'memory-boxes',
        title: 'Partial Initialization: int b[5] = {2, 5};',
        caption: 'Remaining boxes automatically fill with 0.',
        steps: [
          { label: 'b[0], b[1]', detail: 'Explicitly set to 2 and 5.' },
          { label: 'b[2], b[3], b[4]', detail: 'Automatically zero-filled -> 0, 0, 0!' }
        ]
      },
      gameConfig: {
        mode: 'predict-output',
        title: 'Predict Values Inside Initialized Arrays!',
        instructions: 'Watch for partial initialization zero-fill and size rules!',
        challenges: [
          {
            id: 'ai-1',
            prompt: 'What sits inside b[3] right after partial init?',
            code: 'int b[5] = {10, 20};\nprintf("%d %d", b[1], b[3]);',
            options: ['20 garbage', '20 0', '10 0', 'Compile Error'],
            correctIndex: 1,
            explanation: 'Providing at least one value inside { } causes C to set all unmentioned elements (b[2], b[3], b[4]) to 0!'
          },
          {
            id: 'ai-2',
            prompt: 'How many total bytes does `int x[] = {4, 8, 12, 16};` take (with 4-byte ints)?',
            code: 'int x[] = {4, 8, 12, 16};\nprintf("%zu", sizeof(x));',
            options: ['4', '16', '8', 'Compile Error'],
            correctIndex: 1,
            explanation: 'C counts 4 ints in {4, 8, 12, 16} -> 4 elements × 4 bytes = 16 bytes!'
          }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int nums[3] = {0, 1, 2};          // Full init (Page 2)
    int partial[5] = {10, 20};        // Rest are 0!

    printf("Full: %d %d %d\\n", nums[0], nums[1], nums[2]);
    printf("Partial[3] (auto 0): %d\\n", partial[3]);
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'int nums[3] = {0, 1, 2};', explanation: 'Assigns index 0, 1, 2 directly at compile time.' },
        { line: 'int partial[5] = {10, 20};', explanation: 'Sets partial[0]=10, partial[1]=20, and automatically zeroes partial[2..4].' }
      ],
      expectedOutput: 'Full: 0 1 2\nPartial[3] (auto 0): 0',
      codingLab: {
        title: 'Create Partial & Auto-Sized Arrays',
        challenge:
          'Declare `int scores[4] = {95, 88};` (partial zero-fill) and `int autoArr[] = {5, 10, 15};`, then print `scores[3]` and array count (`sizeof(autoArr)/sizeof(autoArr[0])`) -> `Last: 0 | Count: 3`.',
        starterCode: `#include <stdio.h>

int main() {
    // 1. Declare scores[4] = {95, 88};
    // 2. Declare autoArr[] = {5, 10, 15};
    int count = 0; // Compute using sizeof

    printf("Last: %d | Count: %d\\n", scores[3], count);
    return 0;
}`,
        expectedOutput: 'Last: 0 | Count: 3',
        validationKeywords: ['scores[4]', 'autoArr[]', 'sizeof'],
        hints: [
          'int scores[4] = {95, 88}; int autoArr[] = {5, 10, 15};',
          'int count = sizeof(autoArr) / sizeof(autoArr[0]);'
        ]
      },
      practiceQuestions: [
        {
          id: 'u4-t1-s2-q1',
          difficulty: 'Easy',
          question: 'Which declaration lets C automatically count the size from the initializer list?',
          options: ['int a[];', 'int a[] = {1, 2, 3, 4};', 'int a() = {1, 2};', 'array int a[4];'],
          correctIndex: 1,
          hint: 'You can leave [ ] empty ONLY when you provide values inside { }!',
          explanation: 'int a[] = {1, 2, 3, 4}; automatically creates size 4.'
        },
        {
          id: 'u4-t1-s2-q2',
          difficulty: 'Medium',
          question: 'What is stored in `nums[4]` after `int nums[5] = {7};` executes?',
          options: ['7', '0', 'Garbage', 'Compile Error'],
          correctIndex: 1,
          hint: 'Partial initializer sets remaining slots to 0!',
          explanation: 'nums[0] gets 7, and nums[1..4] are automatically set to 0.'
        },
        {
          id: 'u4-t1-s2-q3',
          difficulty: 'Difficult',
          question: 'Which of these causes a compile error in C?',
          options: [
            'int a[5] = {0};',
            'int a[] = {5, 10};',
            'int a[5]; a = {1, 2, 3, 4, 5};',
            'float f[3] = {1.5f, 2.5f, 3.5f};'
          ],
          correctIndex: 2,
          hint: 'Can you assign `{ ... }` AFTER the declaration line with `=`?',
          explanation: 'Brace initializer lists `{...}` work ONLY on the declaration line — writing `a = {1,2,3,4,5};` on a separate line fails compilation!'
        }
      ],
      pointsToRemember: [
        'Partial init `{10, 20}` zeroes all remaining slots automatically.',
        'You can omit `[size]` ONLY when `{values}` are provided on the same line.',
        'Brace lists `{...}` work only at declaration, not later reassignment.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 1 • STAGE 3: Run-Time Input & Traversing Arrays Forward/Reverse (Pages 3, 6)
  // =========================================================================
  {
    id: 'c-u4-t1-s3',
    topicId: 'c-u4-t1',
    unitId: 'c-unit-4',
    courseId: 'c',
    stageNumber: 3,
    title: 'Run-Time Loops & Reverse Printing Arrays',
    subtitle: 'Dynamic Input with `scanf("%d", &nums[i])` + Forward (`0..n-1`) & Reverse (`n-1..0`) Loops',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Why Are `for` Loops & Arrays Best Friends?!',
        scenario:
          'Writing `printf("%d", nums[0]); printf("%d", nums[1]); ...` breaks down as soon as you have 50 elements! Using a loop index `i` (`0` to `size - 1`) lets ONE 2-line loop fill, print, or reverse an array of ANY length!',
        hookQuestion: 'In `scanf("%d", &nums[i]);`, why do we still need `&` before `nums[i]`?!',
        missionGoal:
          'Perform runtime initialization with loops (Page 3), print forward and reverse (Page 6), and avoid out-of-bounds bugs.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-IV • Run-Time Init & Forward/Reverse Print (Pages 3, 6)',
        definition:
          'Run-time (dynamic) initialization fills array elements during execution using a loop and scanf("%d", &arr[i]). Traversing runs from index 0 to size - 1 (forward) or size - 1 down to 0 (reverse).',
        keyPoints: [
          '&nums[i] is needed in scanf("%d", &nums[i]) because nums[i] is a single int variable!',
          'Forward loop: `for (i = 0; i < size; i++)` (uses `<`, NOT `<= size`!).',
          'Reverse print (Page 6): `for (i = 9; i >= 0; i--)` — NEVER stop at `i > 0`, or you miss `arr[0]`!'
        ]
      },
      learningObjectives: [
        'Write safe forward (`0..n-1`) and reverse (`n-1..0`) array traversal loops.',
        'Catch classic off-by-one array bounds bugs (`i <= n` and `i > 0`).'
      ],
      terminology: [
        { term: 'Array Traversal', definition: 'Visiting every element in an array one by one using a loop counter as the index.' },
        { term: 'Out-of-Bounds Bug', definition: 'Accessing arr[size] or arr[-1] reads/corrupts random memory outside the array!' }
      ],
      explanation: `Watch the **two bounds** you must ALWAYS protect when looping an array of size \`N\`:

1. **Going Forward** → \`for (int i = 0; i < N; i++)\`
   - Never write \`i <= N\`! At \`i = N\`, \`arr[N]\` steps **one past** the end of the array!
2. **Going Backward (Page 6 Reverse Print)** → \`for (int i = N - 1; i >= 0; i--)\`
   - Start at **\`N - 1\`** (NOT \`N\`!), and stop at **\`i >= 0\`** (if you wrote \`i > 0\`, \`arr[0]\` gets skipped!).`,
      realLifeExample:
        'An audio playlist plays tracks 0..N-1 forward or N-1..0 in reverse history order using one simple loop!',
      visualDemo: {
        visualType: 'memory-boxes',
        title: 'Index Bounds Check on Size 5 (a[0..4])',
        caption: 'Valid indexes stop at 4; index 5 is outside the locker row.',
        steps: [
          { label: 'Forward i = 0; i < 5; i++', detail: 'Visits 0, 1, 2, 3, 4 safely.' },
          { label: 'Reverse i = 4; i >= 0; i--', detail: 'Visits 4, 3, 2, 1, 0 safely.' }
        ]
      },
      gameConfig: {
        mode: 'mistake-finder',
        title: 'Catch the Array Loop Boundary Bugs!',
        instructions: 'Every array has size 5 (indexes 0..4). Find what breaks each loop!',
        challenges: [
          {
            id: 'ob-1',
            prompt: 'Spot the Out-of-Bounds bug on int a[5]:',
            code: 'int a[5] = {10, 20, 30, 40, 50};\nfor (int i = 0; i <= 5; i++) printf("%d ", a[i]);',
            options: ['Missing return 0', 'i <= 5 reads a[5] which is OUT OF BOUNDS! Must be i < 5!', 'Needs scanf', 'Starts at 0 wrong'],
            correctIndex: 1,
            explanation: 'Valid indexes for size 5 are 0, 1, 2, 3, 4 — using i <= 5 accesses invalid a[5]!'
          },
          {
            id: 'ob-2',
            prompt: 'Reverse print misses the first element! Why?',
            code: 'int a[5] = {10, 20, 30, 40, 50};\nfor (int i = 4; i > 0; i--) printf("%d ", a[i]);',
            options: ['Starts at 4 wrong', 'Condition i > 0 stops BEFORE index 0! Must be i >= 0!', 'i-- should be i++', 'Prints out of bounds'],
            correctIndex: 1,
            explanation: 'Because 0 > 0 is false, a[0] (10) never prints! Always write i >= 0 when going backwards.'
          }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int array[10] = {1, 2, 3, 4, 5, 6, 7, 8, 9, 0};

    printf("Forward: ");
    for (int i = 0; i < 10; i++) printf("%d ", array[i]);

    printf("\\nReverse: ");
    for (int i = 9; i >= 0; i--) printf("%d ", array[i]);
    printf("\\n");
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'for (int i = 0; i < 10; i++)', explanation: 'Walks safely from index 0 up to 9.' },
        { line: 'for (int i = 9; i >= 0; i--)', explanation: 'Walks safely backwards from index 9 down to 0.' }
      ],
      expectedOutput: 'Forward: 1 2 3 4 5 6 7 8 9 0 \nReverse: 0 9 8 7 6 5 4 3 2 1 ',
      codingLab: {
        title: 'Double Every Array Element & Print in Reverse',
        challenge:
          'For `int nums[5] = {2, 4, 6, 8, 10};`, double each slot (`nums[i] *= 2;`) in a forward loop, then print all 5 elements in REVERSE (`20 16 12 8 4 `).',
        starterCode: `#include <stdio.h>

int main() {
    int nums[5] = {2, 4, 6, 8, 10};
    // 1. Forward loop doubling each nums[i]
    // 2. Reverse loop (4 down to 0) printing "%d "

    return 0;
}`,
        expectedOutput: '20 16 12 8 4 ',
        validationKeywords: ['i < 5', 'i >= 0', 'i--'],
        hints: [
          'for (int i = 0; i < 5; i++) nums[i] *= 2;',
          'for (int i = 4; i >= 0; i--) printf("%d ", nums[i]);'
        ]
      },
      practiceQuestions: [
        {
          id: 'u4-t1-s3-q1',
          difficulty: 'Easy',
          question: 'Which `scanf` statement accurately reads an integer into the 3rd position (index 2) of `int nums[5];`?',
          options: ['scanf("%d", nums[2]);', 'scanf("%d", &nums[2]);', 'scanf("%d", &nums);', 'scanf("%s", &nums[2]);'],
          correctIndex: 1,
          hint: 'nums[2] is a plain int, so scanf needs & before nums[2]!',
          explanation: '&nums[2] passes the memory address of element 2 to scanf.'
        },
        {
          id: 'u4-t1-s3-q2',
          difficulty: 'Medium',
          question: 'Which loop header prints ALL 6 elements of `int arr[6];` in reverse order?',
          options: [
            'for (int i = 6; i >= 0; i--)',
            'for (int i = 5; i >= 0; i--)',
            'for (int i = 5; i > 0; i--)',
            'for (int i = 6; i > 0; i--)'
          ],
          correctIndex: 1,
          hint: 'Last valid index of size 6 is 5; first valid index is 0!',
          explanation: 'Starts at 5 (size - 1) and includes 0 (i >= 0).'
        },
        {
          id: 'u4-t1-s3-q3',
          difficulty: 'Difficult',
          question: 'Why does accessing `arr[10]` on `int arr[10];` cause dangerous bugs in C rather than a neat error message?',
          options: [
            'C converts index 10 to 0',
            'C does NO automatic array bounds checking at runtime — accessing out of bounds corrupts adjacent RAM / causes undefined behavior!',
            'arr[10] always holds NULL',
            'GCC deletes the loop'
          ],
          correctIndex: 1,
          hint: 'Think why C is fast: no runtime range checks!',
          explanation: 'C prioritizes speed over bounds checks, so out-of-bounds reads/writes silently touch neighboring memory.'
        }
      ],
      pointsToRemember: [
        'Run-time input uses loop + scanf("%d", &arr[i]);.',
        'Forward traversal: `0` to `< N`. Reverse traversal: `N - 1` down to `>= 0`.',
        'C never bounds-checks array indexes automatically!'
      ]
    }
  },

  // =========================================================================
  // TOPIC 1 • STAGE 4: Sum & Average of Array Elements (Pages 7–8)
  // =========================================================================
  {
    id: 'c-u4-t1-s4',
    topicId: 'c-u4-t1',
    unitId: 'c-unit-4',
    courseId: 'c',
    stageNumber: 4,
    title: 'Sum & Average of an Array (Pages 7–8)',
    subtitle: 'Adding All Lockers Safely & Fixing the Integer Division + Typo Traps',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Compute Class Totals & Averages cleanly!',
        scenario:
          'Pages 7–8 of FCP Unit-IV compute the **Sum (`45`)** and **Average (`4.50`)** of `{1, 2, 3, 4, 5, 6, 7, 8, 9, 0}` — AND Page 8 contains a classic C mistake to watch out for!',
        hookQuestion: 'If `sum = 45` (`int`) and count = `10` (`int`), why MUST we cast `(float)sum / 10` instead of writing `sum / 10`?!',
        missionGoal:
          'Compute exact array sum and floating-point average cleanly, and catch PDF Page 7–8 typos.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-IV • Sum & Average Programs (Pages 7–8, Q9)',
        definition:
          'Summing an array initializes `sum = 0`, adds every `arr[i]` via a loop, and computes average as `(float)sum / n` so C preserves decimal precision.',
        keyPoints: [
          'Always initialize `int sum = 0;` before accumulating `sum += array[i];`.',
          'Divide with `(float)sum / count` (not `sum / count`, which turns 45 / 10 into 4.00 instead of 4.50!).'
        ],
        accuracyNote:
          'FCP PDF Pages 7–8 Typo Fixes: Page 7 has "intsum, i;" (missing space -> int sum = 0, i;), and Page 8 writes "(float)sum / loop;" using undeclared variable `loop` instead of `10`. Fixed in our live C lab!'
      },
      learningObjectives: [
        'Implement sum and floating-point average cleanly for any 1D array.',
        'Apply explicit (float) type casting on array division.'
      ],
      terminology: [
        { term: 'Array Accumulator', definition: 'Adding every element arr[0..n-1] into sum starting at 0.' }
      ],
      explanation: `Follow **Pages 7–8** to compute Sum and Average cleanly:
1. Initialize \`int sum = 0;\`.
2. Loop \`i = 0..n-1\`: \`sum += array[i];\`. (For \`{1..9, 0}\`, \`sum = 45\`).
3. Compute Average: **\`float avg = (float)sum / 10;\`** → \`45.0 / 10 = 4.50\`! (Without \`(float)\`, \`45 / 10\` chops off \`.5\` and prints \`4.00\`!)`,
      realLifeExample:
        'A gradebook averages 5 subject marks `[80, 91, 85, 78, 90]` = `424 / 5.0 = 84.80%` using this exact loop + cast!',
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'Accumulating Sum & Casted Average',
        caption: 'Add elements 0..9, then cast before dividing.',
        steps: [
          { label: 'sum = 0', detail: 'Loops add 1 + 2 + ... + 9 + 0 = 45.' },
          { label: '(float)45 / 10', detail: 'Gives exact 4.50 (whereas int 45 / 10 would truncate to 4!).' }
        ]
      },
      gameConfig: {
        mode: 'predict-output',
        title: 'Trace Array Sum & Average!',
        instructions: 'Watch loop start/end bounds and integer vs float division!',
        challenges: [
          {
            id: 'sa-1',
            prompt: 'PDF Page 8 bug test without float cast:',
            code: 'int a[4] = {2, 3, 4, 4};\nint s = 0;\nfor (int i = 0; i < 4; i++) s += a[i];\nfloat avg = s / 4;\nprintf("%.2f", avg);',
            options: ['3.25', '3.00', '4.00', '13.00'],
            correctIndex: 1,
            explanation: 'Sum is 13 (int). 13 / 4 runs integer division = 3 BEFORE storing into avg -> prints 3.00!'
          },
          {
            id: 'sa-2',
            prompt: 'Sum only EVEN values inside the array:',
            code: 'int a[5] = {3, 4, 7, 10, 2}, sum = 0;\nfor (int i = 0; i < 5; i++) {\n    if (a[i] % 2 == 0) sum += a[i];\n}\nprintf("%d", sum);',
            options: ['26', '16', '10', '6'],
            correctIndex: 1,
            explanation: 'Even numbers are 4 + 10 + 2 = 16!'
          }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int array[10] = {1, 2, 3, 4, 5, 6, 7, 8, 9, 0};
    int sum = 0;

    for (int i = 0; i < 10; i++) {
        sum = sum + array[i];
    }
    float avg = (float)sum / 10;
    printf("Sum = %d | Average = %.2f\\n", sum, avg);
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'sum = sum + array[i];', explanation: 'Collects total sum = 45 across all 10 array boxes.' },
        { line: 'float avg = (float)sum / 10;', explanation: 'Casts sum to float first so average preserves .50 -> 4.50.' }
      ],
      expectedOutput: 'Sum = 45 | Average = 4.50',
      codingLab: {
        title: 'Calculate Sum & Exact Average of 4 Marks',
        challenge:
          'Given `int marks[4] = {80, 91, 85, 89};` (sum = `345`), compute `sum` and casted `avg` (`345 / 4.0 = 86.25`). Print `Total: 345 | Avg: 86.25`.',
        starterCode: `#include <stdio.h>

int main() {
    int marks[4] = {80, 91, 85, 89};
    int total = 0;
    float avg = 0.0f;

    // Loop i = 0..3 to add marks[i], then compute float avg

    printf("Total: %d | Avg: %.2f\\n", total, avg);
    return 0;
}`,
        expectedOutput: 'Total: 345 | Avg: 86.25',
        validationKeywords: ['for', 'total', 'float'],
        hints: [
          'for (int i = 0; i < 4; i++) total += marks[i];',
          'avg = (float)total / 4;'
        ]
      },
      practiceQuestions: [
        {
          id: 'u4-t1-s4-q1',
          difficulty: 'Easy',
          question: 'When `sum = 45` and array length is `10`, why does `(float)sum / 10` print `4.50` while `sum / 10` prints `4.00`?',
          options: [
            'float multiplies by 1.1',
            '(float)sum converts numerator to float BEFORE /, preserving decimals instead of truncating int/int',
            'sum / 10 gives remainder 5',
            'printf %.2f rounds down'
          ],
          correctIndex: 1,
          hint: 'Think back to Unit 2 integer division!',
          explanation: 'Casting sum to float promotes / to floating-point division so 45.0 / 10 = 4.5.'
        },
        {
          id: 'u4-t1-s4-q2',
          difficulty: 'Medium',
          question: 'What bug occurred on FCP Unit-IV Page 8 line `avg = (float)sum / loop;`?',
          options: [
            'Missing semicolon',
            'Variable `loop` was never declared (should be 10, the array size!)',
            'avg must be int',
            'sum cannot be cast'
          ],
          correctIndex: 1,
          hint: 'Look at the declarations at the top of Page 8!',
          explanation: 'Page 8 only declared `array[10]`, `sum`, `i`, and `avg` — dividing by `10` fixes the undeclared `loop` typo.'
        },
        {
          id: 'u4-t1-s4-q3',
          difficulty: 'Difficult',
          question: 'Why does writing `(float)(sum / 10)` STILL lose the decimal `.50`?',
          options: [
            'Inner parentheses divide int 45 / int 10 = 4 FIRST, and only convert 4 to 4.0f afterwards!',
            'Parentheses aren\'t allowed with casts',
            '10 is too small',
            'avg becomes 0'
          ],
          correctIndex: 0,
          hint: 'Look at the order: inner (sum / 10) executes BEFORE the outside cast!',
          explanation: 'Always cast one operand BEFORE dividing: `(float)sum / 10`, never `(float)(sum / 10)`!'
        }
      ],
      pointsToRemember: [
        'Initialize sum = 0 before looping array elements.',
        'Compute average using `(float)sum / count`, NOT `(float)(sum / count)`!'
      ]
    }
  },

  // =========================================================================
  // TOPIC 1 • STAGE 5: Finding Largest & Smallest Element (Pages 9–10)
  // =========================================================================
  {
    id: 'c-u4-t1-s5',
    topicId: 'c-u4-t1',
    unitId: 'c-unit-4',
    courseId: 'c',
    stageNumber: 5,
    title: 'Find Largest & Smallest Element in an Array',
    subtitle: 'Why Initializing to `arr[0]` Works for Negative Numbers While `0` Fails! (Pages 9–10)',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Why Did `int largest = 0;` Say the Largest Temperature of {-5, -12, -3} Was 0?!',
        scenario:
          'Look closely at Pages 9–10 of FCP Unit-IV! The pseudocode box says `"Set largest to 0"`, while the C source code right below wisely writes **`largest = array[0];`** and **`smallest = array[0];`**! Can you see why starting at `array[0]` is a hundred times safer?!',
        hookQuestion: 'If `array = {5, 12, 9}` and you mistakenly started `smallest = 0;`, what wrong answer would it print?!',
        missionGoal:
          'Implement Min/Max array scanning starting at `array[0]` (Pages 9–10) and spot the `0`-initialization trap.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-IV • Largest & Smallest Array Element (Pages 9–10)',
        definition:
          'To find the largest or smallest value in an array, initialize `best = arr[0]`, loop `i` from `1` to `size - 1`, and update `best = arr[i]` whenever a strictly larger (or smaller) item is encountered.',
        keyPoints: [
          'ALWAYS initialize `largest = arr[0];` and `smallest = arr[0];` (NEVER hardcode 0!).',
          'Start comparison loop at `i = 1` (since `arr[0]` is already checked as the starting champion!).',
          'Note Page 9–10 pseudocode mismatch: Step 3 says "Set largest/smallest to 0", which fails if all numbers are negative (for max) or positive (for min) — always follow the C code `array[0]`!'
        ]
      },
      learningObjectives: [
        'Explain why initializing min/max to 0 fails on all-positive min or all-negative max.',
        'Trace champion updates across `array[1..n-1]` accurately.'
      ],
      terminology: [
        { term: 'Champion Variable (max / min)', definition: 'Starts holding `arr[0]` and updates whenever a new challenger beats it.' }
      ],
      explanation: `Think of Finding the Largest like a **"King of the Hill"** game:
1. Put the very first element on the throne immediately: \`int largest = arr[0];\`
2. Every other item (\`i = 1\` up to \`n - 1\`) challenges the king:
   - \`if (arr[i] > largest) largest = arr[i];\`
3. For Smallest, flip \`>\` to \`<\`:
   - \`if (arr[i] < smallest) smallest = arr[i];\`

### Why Hardcoding \`smallest = 0\` Fails!
Suppose \`arr = {4, 8, 2, 9}\`. If \`smallest = 0\`, is any item \`< 0\`? **NO!** Your program wrongly reports \`Smallest = 0\` even though \`0\` isn't even inside the array! Starting at \`arr[0]\` (= \`4\`) fixes it cleanly -> finds \`2\`!`,
      realLifeExample:
        'Leaderboard high score and lowest lap time trackers start with Player 0’s score as baseline and scan Players 1..N-1.',
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'King of the Hill Trace on {4, 8, 2, 9}',
        caption: 'Start champion at index 0 -> compare indices 1, 2, 3.',
        steps: [
          { label: 'Init', detail: 'max = a[0] (4), min = a[0] (4)' },
          { label: 'i = 1 (val 8)', detail: '8 > 4 -> max = 8 | min stays 4' },
          { label: 'i = 2 (val 2)', detail: '2 < 4 -> min = 2 | max stays 8' },
          { label: 'i = 3 (val 9)', detail: '9 > 8 -> max = 9! Final: max=9, min=2' }
        ]
      },
      gameConfig: {
        mode: 'predict-output',
        title: 'Spot the Min/Max Bug & Trace Outputs!',
        instructions: 'Watch the starting value of largest/smallest carefully!',
        challenges: [
          {
            id: 'mm-1',
            prompt: 'Student initialized smallest = 0 on positive array {12, 45, 7, 19}:',
            code: 'int a[4] = {12, 45, 7, 19};\nint smallest = 0;\nfor (int i = 0; i < 4; i++) {\n    if (a[i] < smallest) smallest = a[i];\n}\nprintf("%d", smallest);',
            options: ['7', '12', '0 (Bug! No item is < 0!)', '19'],
            correctIndex: 2,
            explanation: 'None of {12, 45, 7, 19} are smaller than 0 — so 0 stays undefeated! Always initialize to a[0]!'
          },
          {
            id: 'mm-2',
            prompt: 'All-negative temperatures initialized properly at a[0]:',
            code: 'int t[4] = {-12, -5, -20, -8};\nint maxT = t[0];\nfor (int i = 1; i < 4; i++) {\n    if (t[i] > maxT) maxT = t[i];\n}\nprintf("%d", maxT);',
            options: ['-20', '-5', '0', '-12'],
            correctIndex: 1,
            explanation: 'Starting at -12, comparing -5 > -12 sets maxT = -5 cleanly!'
          }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int array[10] = {1, 2, 3, 4, 5, 6, 7, 8, 9, 0};
    int largest = array[0];
    int smallest = array[0];

    for (int i = 1; i < 10; i++) {
        if (array[i] > largest)  largest = array[i];
        if (array[i] < smallest) smallest = array[i];
    }
    printf("Largest = %d | Smallest = %d\\n", largest, smallest);
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'int largest = array[0]; int smallest = array[0];', explanation: 'Sets both trackers safely to real array element 0.' },
        { line: 'for (int i = 1; i < 10; i++)', explanation: 'Scans remaining items 1..9 in one single pass!' }
      ],
      expectedOutput: 'Largest = 9 | Smallest = 0',
      codingLab: {
        title: 'Find Max, Min & Their Index Positions in One Pass',
        challenge:
          'Given `int scores[5] = {-10, -3, -25, -1, -8};`, find `maxVal` (`-1`) and `minVal` (`-25`) initializing BOTH from `scores[0]`! Print `Max: -1 | Min: -25`.',
        starterCode: `#include <stdio.h>

int main() {
    int scores[5] = {-10, -3, -25, -1, -8};
    int maxVal = 0; // BUG: fix to scores[0]!
    int minVal = 0; // BUG: fix to scores[0]!

    // Loop i = 1..4 updating maxVal and minVal

    printf("Max: %d | Min: %d\\n", maxVal, minVal);
    return 0;
}`,
        expectedOutput: 'Max: -1 | Min: -25',
        validationKeywords: ['scores[0]', 'for', '>', '<'],
        hints: [
          'Set int maxVal = scores[0]; int minVal = scores[0];',
          'for (int i = 1; i < 5; i++) { if (scores[i] > maxVal) maxVal = scores[i]; if (scores[i] < minVal) minVal = scores[i]; }'
        ]
      },
      practiceQuestions: [
        {
          id: 'u4-t1-s5-q1',
          difficulty: 'Easy',
          question: 'What initial value MUST you assign to `largest` and `smallest` before scanning `arr`?',
          options: ['0', '-1', 'arr[0]', '100'],
          correctIndex: 2,
          hint: 'Only a value already inside the array works for both negative and positive arrays!',
          explanation: 'Initializing to `arr[0]` guarantees accurate results whether elements are positive, zero, or all negative.'
        },
        {
          id: 'u4-t1-s5-q2',
          difficulty: 'Medium',
          question: 'Once `int max = arr[0];` is set, from which index does the comparison loop usually start?',
          options: ['i = 0', 'i = 1', 'i = 2', 'i = n'],
          correctIndex: 1,
          hint: 'We already stored arr[0] as the initial max!',
          explanation: 'Starting at `i = 1` skips comparing `arr[0]` with itself.'
        },
        {
          id: 'u4-t1-s5-q3',
          difficulty: 'Difficult',
          question: 'How would you find BOTH the largest value AND its index location cleanly?',
          options: [
            'Save `maxIdx = 0;` and inside `if (arr[i] > arr[maxIdx]) maxIdx = i;`',
            'Sort the array first (which loses the original index!)',
            'Check `arr[0] == arr[1]`',
            'Use a 2D array'
          ],
          correctIndex: 0,
          hint: 'Track the index `maxIdx` instead of just the value!',
          explanation: 'Tracking `maxIdx` preserves both the winning value (`arr[maxIdx]`) AND where it originally lived!'
        }
      ],
      pointsToRemember: [
        'Initialize `max = arr[0]` and `min = arr[0]` — NEVER 0!',
        'Loop `i = 1..n-1` to find both max and min in a single pass.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 1 • STAGE 6: Topic 1 Lab — Insert Element at Specific Position (Q10)
  // =========================================================================
  {
    id: 'c-u4-t1-s6',
    topicId: 'c-u4-t1',
    unitId: 'c-unit-4',
    courseId: 'c',
    stageNumber: 6,
    title: 'Topic 1 Lab: Insert Element at Any Position (Q10)',
    subtitle: 'Shifting Lockers Right Without Overwriting Existing Data (Question Bank #10)',
    passingScorePercent: 60,
    xpReward: 120,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'How Do You Squeeze a New Person Into the Middle of a Full Bench?!',
        scenario:
          'Question Bank #10 on Page 25 asks: *"Write a program to insert an element in a specific position in the array."* If you simply write `a[2] = 99;`, you ERASE what was in `a[2]`! First everyone from `n-1` down to `2` must **step one locker right**!',
        hookQuestion: 'To shift `a[2..4]` right into `a[3..5]`, MUST the loop run backwards (`4 -> 2`) or forwards (`2 -> 4`)?!',
        missionGoal:
          'Shift array elements backward safely to insert an item at index `pos` without overwriting data.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-IV • Question Bank #10: Array Insertion (Page 25)',
        definition:
          'Inserting value `val` at 0-based index `pos` in an array of `n` elements (with capacity > n) shifts `a[n-1]` down to `a[pos]` one slot right (`a[i+1] = a[i]`), writes `a[pos] = val`, and increments `n++`.',
        keyPoints: [
          'Ensure array capacity > n (e.g., `int a[10] = {10, 20, 30, 40, 50}; int n = 5;`).',
          'Shift BACKWARDS (`for (int i = n - 1; i >= pos; i--) a[i + 1] = a[i];`) so nothing gets overwritten!',
          'Place new element `a[pos] = val;` and update `n++;`.'
        ]
      },
      learningObjectives: [
        'Explain why shifting right MUST iterate backwards from n - 1 down to pos.',
        'Insert an element cleanly into any valid 0-based index pos.'
      ],
      terminology: [
        { term: 'Right-Shift Insertion', definition: 'Moving items backwards from n-1 down to pos so slot `pos` opens without erasing old data.' }
      ],
      explanation: `Imagine 4 kids sitting in seats \`0, 1, 2, 3\` (\`[10, 20, 30, 40]\`), and seat \`4\` is empty. We want \`99\` in seat \`1\`:
- **WRONG (Forward shift)**: copy \`a[1]\` into \`a[2]\` (\`[10, 20, 20, 40]\`) → **\`30\` got erased forever!**
- **RIGHT (Backward shift from \`n - 1\` down to \`pos\`)**:
  1. \`i = 3\`: \`a[4] = a[3]\` (\`40\` moves to seat \`4\`)
  2. \`i = 2\`: \`a[3] = a[2]\` (\`30\` moves to seat \`3\`)
  3. \`i = 1\`: \`a[2] = a[1]\` (\`20\` moves to seat \`2\`)
  4. Now seat \`1\` is free! Set \`a[1] = 99;\` and \`n++;\` → **\`[10, 99, 20, 30, 40]\`**!`,
      realLifeExample:
        'Adding a song into "Play Next" at index 1 in a fixed-buffer music queue shifts every upcoming track down 1 slot from back to front!',
      visualDemo: {
        visualType: 'memory-boxes',
        title: 'Right-Shifting {10, 20, 30, 40} to Insert 99 at Index 1',
        caption: 'Back-to-front shift saves every element.',
        steps: [
          { label: 'Shift i=3 -> a[4]=40', detail: '[10, 20, 30, 40, 40]' },
          { label: 'Shift i=2 -> a[3]=30', detail: '[10, 20, 30, 30, 40]' },
          { label: 'Shift i=1 -> a[2]=20', detail: '[10, 20, 20, 30, 40]' },
          { label: 'Place 99 at pos=1', detail: '[10, 99, 20, 30, 40] (n = 5!)' }
        ]
      },
      gameConfig: {
        mode: 'sequence',
        title: 'Order the Steps to Insert 99 at Index 1 of `[10, 20, 30, 40]`',
        instructions: 'Arrange the shifts in back-to-front order so NO value is overwritten!',
        sequenceItems: [
          { id: 'ins1', label: 'Start with a[4] = a[3] (moves 40 right)', detail: 'Empty slot 4 receives last item 40 first.' },
          { id: 'ins2', label: 'Next move 30 right: a[3] = a[2]', detail: 'Slot 3 is safe to overwrite now.' },
          { id: 'ins3', label: 'Next move 20 right: a[2] = a[1]', detail: 'Opens target slot index 1.' },
          { id: 'ins4', label: 'Assign a[1] = 99 and increment n++', detail: 'Final array: [10, 99, 20, 30, 40].' }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int a[10] = {10, 20, 30, 40};
    int n = 4, pos = 1, val = 99;

    for (int i = n - 1; i >= pos; i--) {
        a[i + 1] = a[i]; // Shift right from back to front!
    }
    a[pos] = val;
    n++;

    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'for (int i = n - 1; i >= pos; i--) a[i + 1] = a[i];', explanation: 'Moves items backward without overwriting.' },
        { line: 'a[pos] = val; n++;', explanation: 'Places 99 at index 1 and grows active count from 4 to 5.' }
      ],
      expectedOutput: '10 99 20 30 40 ',
      codingLab: {
        title: 'Insert 50 at Index 2 Into {10, 20, 30, 40}',
        challenge:
          'Start with `int a[10] = {10, 20, 30, 40}; int n = 4, pos = 2, val = 50;`. Shift backward from `n - 1` down to `pos`, insert `val`, increment `n++`, and print `10 20 50 30 40 `.',
        starterCode: `#include <stdio.h>

int main() {
    int a[10] = {10, 20, 30, 40};
    int n = 4, pos = 2, val = 50;

    // 1. Shift elements right from n - 1 down to pos
    // 2. Insert a[pos] = val and n++

    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    return 0;
}`,
        expectedOutput: '10 20 50 30 40 ',
        validationKeywords: ['i--', 'a[i + 1]', 'n++'],
        hints: [
          'for (int i = n - 1; i >= pos; i--) a[i + 1] = a[i];',
          'a[pos] = val; n++;'
        ]
      },
      practiceQuestions: [
        {
          id: 'u4-t1-s6-q1',
          difficulty: 'Easy',
          question: 'When inserting an item at index `pos`, in which direction must you shift existing elements?',
          options: ['Left (0 toward n)', 'Right (starting from last index n-1 down to pos)', 'Swap first and last only', 'No shifting needed'],
          correctIndex: 1,
          hint: 'Start from the empty end slot `n` and pull backwards!',
          explanation: 'Shifting backwards from n - 1 down to pos guarantees no item gets overwritten.'
        },
        {
          id: 'u4-t1-s6-q2',
          difficulty: 'Medium',
          question: 'What happens if you mistakenly shift FORWARD (`for (i = pos; i < n; i++) a[i + 1] = a[i];`) on `{10, 20, 30, 40}` at `pos = 1`?',
          options: [
            'Works cleanly',
            'Every slot copies 20 forward, erasing 30 and 40 into `{10, 20, 20, 20, 20}`!',
            'Compile Error',
            'Array reverses'
          ],
          correctIndex: 1,
          hint: 'Trace a[2] = a[1] (now 20), then a[3] = a[2] (copies 20 again!)!',
          explanation: 'Forward shifting duplicates the first element across the entire suffix, wiping out 30 and 40!'
        },
        {
          id: 'u4-t1-s6-q3',
          difficulty: 'Difficult',
          question: 'Why must `a` be declared bigger than `n` (e.g., `int a[10]` when `n = 4`) before inserting an element?',
          options: [
            'So printf works',
            'Because C arrays have fixed capacity — inserting an extra element into a full array (`a[4]` size 4) overflows bounds!',
            'So index starts at 1',
            'GCC requires multiples of 10'
          ],
          correctIndex: 1,
          hint: 'Remember Q5: regular C arrays cannot resize at runtime!',
          explanation: 'Writing a[n] when array capacity == n corrupts memory; capacity must exceed n.'
        }
      ],
      pointsToRemember: [
        'Insert at `pos` shifts back-to-front (`i = n - 1` down to `pos`).',
        'Ensure array capacity > current size `n` before inserting.'
      ]
    }
  }
];
