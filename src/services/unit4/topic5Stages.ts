import { Stage } from '@/types';

const NOW = '2026-12-09T00:00:00Z';

export const topic5Stages: Stage[] = [
  // =========================================================================
  // STAGE 5.1: Linear Search — Sequential Scan Through an Array
  // =========================================================================
  {
    id: 'c-u4-t5-s1',
    topicId: 'c-u4-t5',
    unitId: 'c-unit-4',
    courseId: 'c',
    stageNumber: 1,
    title: 'Linear Search: Checking Every Element One by One',
    subtitle: 'Search Any Unsorted or Sorted Array Cleanly Using Sentinel -1 and Early Break',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'How Do You Find an Item in an Unsorted List?',
        scenario:
          'Suppose attendance roll numbers are stored in random order `[108, 102, 104, 101]`. Without sorting first, how can you find if `104` is present? Open each slot from index `0` rightward until it matches!',
        hookQuestion: 'Why is printing "Not Found" inside an `else` block inside the search `for` loop a classic beginner bug?!',
        missionGoal: 'Write clean Linear Search (`foundIdx = -1`, `break;`, post-loop check) and analyze O(n) comparisons.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-IV • Searching Operations: Linear Search',
        definition:
          'Linear (sequential) search scans elements `arr[0] .. arr[n - 1]` one by one until `arr[i] == key` (returning `i`) or the loop reaches `n` (returning `-1`).',
        keyPoints: [
          'Works on BOTH unsorted and sorted arrays.',
          'Initialize `int foundIdx = -1;` because `-1` can never be a real index.',
          'Check `if (foundIdx == -1)` AFTER the loop finishes — never print "Not Found" inside the loop!'
        ]
      },
      learningObjectives: [
        'Implement Linear Search with index tracking and early break.',
        'Count best-case O(1) vs worst-case O(n) comparisons.'
      ],
      terminology: [
        { term: 'Linear Search', definition: 'Checking array slots sequentially from index 0 until match or end.' },
        { term: 'Sentinel (-1)', definition: 'Placeholder index meaning "target not seen yet".' }
      ],
      explanation: `### Point 1: Step-by-Step Linear Search Recipe
1. Set \`int foundIdx = -1;\`
2. Loop \`i = 0\` to \`n - 1\`: if \`arr[i] == key\`, save \`foundIdx = i;\` and **\`break;\`**.
3. **Outside** the loop: if \`foundIdx != -1\` print index, else print \`Not Found\`.

### Point 2: Best vs Worst Case
- Best case: target is at \`arr[0]\` -> **1 comparison** (\`O(1)\`).
- Worst case: target is at \`arr[n - 1]\` or absent -> **\`n\` comparisons** (\`O(n)\`).`,
      realLifeExample:
        'Looking for your house key inside a row of 5 unlabeled drawers by opening Drawer 0, Drawer 1, Drawer 2... left to right until you see it!',
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'Linear Search for 30 in [10, 50, 30, 20]',
        caption: 'Checks indices 0, 1, matches 30 at index 2 and breaks.',
        steps: [
          { label: 'i = 0: 10 != 30', detail: 'Continue scanning.' },
          { label: 'i = 1: 50 != 30', detail: 'Continue scanning.' },
          { label: 'i = 2: 30 == 30!', detail: 'Set foundIdx = 2 and break; immediately!' }
        ]
      },
      gameConfig: {
        mode: 'mistake-finder',
        title: 'Spot the Linear Search Bug!',
        instructions: 'Find what is wrong or how many checks occur in each snippet.',
        challenges: [
          {
            id: 'ls-1',
            prompt: 'Searching for 30 in {10, 20, 30}: what goes wrong here?',
            code: 'for (int i = 0; i < 3; i++) {\n    if (a[i] == 30) printf("Found");\n    else printf("Not Found ");\n}',
            options: ['Prints only Found', 'Prints Not Found Not Found Found', 'Infinite loop', 'Compile error'],
            correctIndex: 1,
            explanation: 'Because else is INSIDE the loop, it prints "Not Found " for i=0 and i=1 before matching at i=2!'
          },
          {
            id: 'ls-2',
            prompt: 'Worst-case comparisons when key is missing from 100 items?',
            code: 'int n = 100, key = 999;',
            options: ['1', '7', '50', '100'],
            correctIndex: 3,
            explanation: 'Every one of the 100 elements must be inspected.'
          }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int arr[] = {14, 7, 29, 3, 29, 11};
    int n = 6, key = 29, foundIdx = -1;

    for (int i = 0; i < n; i++) {
        if (arr[i] == key) {
            foundIdx = i;
            break;
        }
    }
    if (foundIdx != -1) printf("Found %d at index %d\\n", key, foundIdx);
    else printf("%d not found\\n", key);
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'int foundIdx = -1;', explanation: 'Sentinel marking "not found yet".' },
        { line: 'break;', explanation: 'Exits immediately on first match (index 2).' }
      ],
      expectedOutput: 'Found 29 at index 2',
      codingLab: {
        title: 'Search Key & Count Comparisons',
        challenge: 'Search for `key = 42` inside `int nums[] = {15, 8, 42, 19, 7};` (`n = 5`), counting checks `comps`, printing `Index: 2 | Comps: 3`.',
        starterCode: `#include <stdio.h>

int main() {
    int nums[] = {15, 8, 42, 19, 7};
    int n = 5, key = 42, idx = -1, comps = 0;

    // Increment comps on each check, store idx and break on match

    printf("Index: %d | Comps: %d\\n", idx, comps);
    return 0;
}`,
        expectedOutput: 'Index: 2 | Comps: 3',
        validationKeywords: ['for', 'break', '== key'],
        hints: ['for (int i = 0; i < n; i++) { comps++; if (nums[i] == key) { idx = i; break; } }']
      },
      practiceQuestions: [
        {
          id: 'u4-t5-s1-q1',
          difficulty: 'Easy',
          question: 'Does Linear Search require the input array to be sorted?',
          options: ['Yes, ascending', 'Yes, descending', 'No — works on sorted or unsorted arrays', 'Only char arrays'],
          correctIndex: 2,
          hint: 'Sequential scanning checks all elements regardless of order.',
          explanation: 'Linear Search inspects every slot one by one, so sorted order is not needed.'
        },
        {
          id: 'u4-t5-s1-q2',
          difficulty: 'Medium',
          question: 'Why initialize `foundIdx = -1;` instead of `0`?',
          options: ['Faster CPU speed', '0 is a valid first array index, so you could not tell "found at 0" from "not found"', '-1 is boolean true', 'C forbids 0'],
          correctIndex: 1,
          hint: 'What if the target actually sits at arr[0]?',
          explanation: '-1 sits outside valid 0..n-1 array indices.'
        },
        {
          id: 'u4-t5-s1-q3',
          difficulty: 'Difficult',
          question: 'What are best-case and worst-case time complexities of Linear Search?',
          options: ['Best O(log n), Worst O(1)', 'Best O(1), Worst O(n)', 'Best O(n), Worst O(n^2)', 'Always O(n)'],
          correctIndex: 1,
          hint: 'What if the key sits at index 0 vs missing?',
          explanation: 'Best case checks arr[0] once O(1); worst case scans all n elements O(n).'
        }
      ],
      pointsToRemember: [
        'Linear Search works on unsorted arrays with O(n) worst-case time.',
        'Check foundIdx == -1 AFTER the loop finishes.'
      ]
    }
  },

  // =========================================================================
  // STAGE 5.2: Binary Search — Divide & Conquer on Sorted Arrays
  // =========================================================================
  {
    id: 'c-u4-t5-s2',
    topicId: 'c-u4-t5',
    unitId: 'c-unit-4',
    courseId: 'c',
    stageNumber: 2,
    title: 'Binary Search: Splitting a Sorted Array in Half Every Step',
    subtitle: 'Jump to the Middle (`mid`) and Cut Search Space by 50% Each Comparison (`O(log n)`)',
    passingScorePercent: 60,
    xpReward: 120,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'How Do You Search 1,000 Numbers in Just 10 Guesses?!',
        scenario:
          'When opening a 1,000-page dictionary to `"Mango"`, you open near the MIDDLE (`M`), see if `"Mango"` sits left or right, and discard half the book! Binary Search repeats this halving step until `mid` lands right on the target.',
        hookQuestion: 'What happens if you run Binary Search on an **UNSORTED** array like `[40, 10, 90, 20]`?!',
        missionGoal: 'Master the `low`, `high`, `mid` Binary Search loop (`while (low <= high)`), its sorted prerequisite, and O(log n) power.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-IV • Searching Operations: Binary Search',
        definition:
          'Binary Search finds a key in a **SORTED** array by repeatedly checking `mid = low + (high - low) / 2` and narrowing either `low = mid + 1` or `high = mid - 1` until `low > high`.',
        keyPoints: [
          'STRICT REQUIREMENT: The array MUST be sorted beforehand!',
          'Loop condition MUST be `while (low <= high)` (with `<=`, NOT `<`).',
          'Never write `low = mid` or `high = mid` — always skip `mid` (`mid + 1` / `mid - 1`) to prevent infinite loops!'
        ]
      },
      learningObjectives: [
        'Trace low, high, and mid indices across iterations of Binary Search.',
        'Recognize why Binary Search achieves O(log n) complexity on sorted arrays.'
      ],
      terminology: [
        { term: 'low / high / mid', definition: 'Left bound, right bound, and midpoint (low + (high - low) / 2) of active window.' },
        { term: 'O(log n)', definition: 'Doubling the array size adds just ONE extra step!' }
      ],
      explanation: `### The 3 Decisions Inside \`while (low <= high)\`
1. \`a[mid] == key\` -> **Found!** Save \`mid\` and \`break;\`.
2. \`a[mid] < key\` -> Key is larger -> discard left half with **\`low = mid + 1;\`**.
3. \`a[mid] > key\` -> Key is smaller -> discard right half with **\`high = mid - 1;\`**.`,
      realLifeExample:
        'High-Low number guessing between 1 and 100: always guess 50 first — after "Higher!" or "Lower!" you instantly rule out half the possibilities!',
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'Binary Search on [10, 20, 30, 35, 50, 70, 90]',
        caption: 'Watch low, high, and mid close in exponentially fast.',
        steps: [
          { label: 'key = 35', detail: 'low=0, high=6 -> mid=3 -> arr[3]=35 == 35! Found in 1 step!' },
          { label: 'key = 70', detail: 'Step 1: arr[3]=35 < 70 -> low=4. Step 2: mid=(4+6)/2=5 -> arr[5]=70!' }
        ]
      },
      gameConfig: {
        mode: 'predict-output',
        title: 'Binary Search Midpoint Tracer',
        instructions: 'Trace low, high, and mid on `[5, 12, 18, 25, 31, 40, 55]` (indices 0..6)!',
        challenges: [
          {
            id: 'bs-1',
            prompt: 'Searching key = 40: Round 1 has low=0, high=6 (mid=3, arr[3]=25). Next update?',
            code: 'if (arr[mid] < key) low = ...; else high = ...;',
            options: ['high = 2', 'low = 4', 'low = 3', 'Stop'],
            correctIndex: 1,
            explanation: '25 < 40 means key lies in right half, so low = mid + 1 = 4.'
          },
          {
            id: 'bs-2',
            prompt: 'Searching key = 5: Round 1 checks mid=3 (25 > 5 -> high=2). What value sits at Round 2 mid?',
            code: 'low = 0, high = 2 -> mid = (0 + 2) / 2 = ?',
            options: ['12 (index 1)', '18 (index 2)', '5 (index 0)', '31'],
            correctIndex: 0,
            explanation: '(0 + 2) / 2 = 1 -> checks arr[1] = 12 in Round 2!'
          }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int a[] = {5, 12, 18, 25, 31, 40, 55};
    int n = 7, key = 40, low = 0, high = n - 1, found = -1;

    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (a[mid] == key) { found = mid; break; }
        else if (a[mid] < key) low = mid + 1;
        else high = mid - 1;
    }
    printf("Found %d at index %d\\n", key, found);
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'while (low <= high)', explanation: 'Checks even the last single element when low == high.' },
        { line: 'low = mid + 1 / high = mid - 1', explanation: 'Moves past already-checked mid to avoid infinite loops.' }
      ],
      expectedOutput: 'Found 40 at index 5',
      codingLab: {
        title: 'Binary Search & Step Counter',
        challenge: 'Locate `key = 18` inside `int sorted[] = {4, 11, 18, 27, 35, 49, 62, 70};` (`n = 8`), counting `steps` per iteration -> print `Index: 2 | Steps: 3`.',
        starterCode: `#include <stdio.h>

int main() {
    int sorted[] = {4, 11, 18, 27, 35, 49, 62, 70};
    int n = 8, key = 18;
    int low = 0, high = n - 1, idx = -1, steps = 0;

    // Write while (low <= high) binary search incrementing steps

    printf("Index: %d | Steps: %d\\n", idx, steps);
    return 0;
}`,
        expectedOutput: 'Index: 2 | Steps: 3',
        validationKeywords: ['low <= high', 'mid'],
        hints: ['mid=(0+7)/2=3(27)->high=2; mid=(0+2)/2=1(11)->low=2; mid=(2+2)/2=2(18)->idx=2, break (3 steps)!']
      },
      practiceQuestions: [
        {
          id: 'u4-t5-s2-q1',
          difficulty: 'Easy',
          question: 'What MUST be true about an array before running Binary Search?',
          options: ['Even length', 'Must already be sorted', 'All positive ints', 'All unique primes'],
          correctIndex: 1,
          hint: 'Can you skip half a list if values are scrambled?',
          explanation: 'Binary Search relies strictly on sorted order.'
        },
        {
          id: 'u4-t5-s2-q2',
          difficulty: 'Medium',
          question: 'Why update `low = mid + 1` instead of `low = mid`?',
          options: ['Faster math', 'Prevents infinite loops when low and high are adjacent, since mid is already checked', 'Compiler rule', 'Saves memory'],
          correctIndex: 1,
          hint: 'What happens if low=2, high=3 -> mid=2 and you set low=mid=2 forever?',
          explanation: 'Excluding mid guarantees the search interval shrinks every round.'
        },
        {
          id: 'u4-t5-s2-q3',
          difficulty: 'Difficult',
          question: 'Worst-case comparisons for Binary Search on 1,024 sorted elements?',
          options: ['512', '100', 'About 10–11 (log2 1024 = 10)', '1,024'],
          correctIndex: 2,
          hint: '2 to what power equals 1,024?',
          explanation: 'Halving 1,024 ten times reaches 1 element -> O(log n).'
        }
      ],
      pointsToRemember: [
        'Binary Search requires a SORTED array and runs in O(log n).',
        'Use while (low <= high) and update low = mid + 1 or high = mid - 1.'
      ]
    }
  },

  // =========================================================================
  // STAGE 5.3: Bubble Sort — Bubbling Largest Element to Right
  // =========================================================================
  {
    id: 'c-u4-t5-s3',
    topicId: 'c-u4-t5',
    unitId: 'c-unit-4',
    courseId: 'c',
    stageNumber: 3,
    title: 'Bubble Sort: Swapping Neighbors Until Everything Is Ordered',
    subtitle: 'Compare Adjacent Pairs (a[j], a[j+1]) Each Pass and Stop Early When Already Sorted',
    passingScorePercent: 60,
    xpReward: 120,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Heavy Air Bubbles Rise to the Top — Biggest Numbers Bubble Right!',
        scenario:
          'Binary Search fails unless your array is sorted first! **Bubble Sort** repeatedly steps through neighbors side-by-side (`a[j]` and `a[j + 1]`) and swaps them if they are out of order.',
        hookQuestion: 'In `for (j = 0; j < n - 1 - i; j++)`, why must we subtract BOTH `- 1` AND `- i`?!',
        missionGoal: 'Write Bubble Sort ascending & descending loops accurately with out-of-bounds protection and early exit.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-IV • Sorting Operations: Bubble Sort',
        definition:
          'Bubble Sort performs up to `n - 1` passes comparing adjacent pairs `(a[j], a[j + 1])` for `j = 0 .. n - 2 - i`, swapping whenever `a[j] > a[j + 1]` (ascending).',
        keyPoints: [
          'After Pass 1 (`i = 0`), the LARGEST element is locked in its final slot `a[n - 1]`.',
          '`- 1` stops `a[j + 1]` from stepping past `n - 1`; `- i` skips already-sorted right items.',
          'Adding `swapped` flag lets an already-sorted array finish in just 1 pass (`O(n)`)!'
        ]
      },
      learningObjectives: [
        'Trace every adjacent comparison and swap inside a Bubble Sort pass.',
        'Switch between ascending (>) and descending (<) order by changing one operator.'
      ],
      terminology: [
        { term: 'Adjacent Swap', definition: 'Swapping neighbor values a[j] and a[j + 1] via a temp variable.' },
        { term: 'Early Exit (swapped flag)', definition: 'Breaking out early when a full pass makes zero swaps.' }
      ],
      explanation: `### Tracing Pass 1 on \`[5, 1, 4, 2]\`
- \`j = 0\`: \`(5, 1)\` -> swap -> \`[1, 5, 4, 2]\`
- \`j = 1\`: \`(5, 4)\` -> swap -> \`[1, 4, 5, 2]\`
- \`j = 2\`: \`(5, 2)\` -> swap -> \`[1, 4, 2, | 5]\` — notice \`5\` is now locked at the end!

Want **descending** (largest first)? Flip just one character: \`if (a[j] < a[j + 1])\`.`,
      realLifeExample:
        'A teacher lining students up by height: comparing two neighbors at a time lets the tallest student walk straight to the back of the line on the very first round!',
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'Bubble Sort Passes on [5, 1, 4, 2]',
        caption: 'Sorted region grows from right to left one element per pass.',
        steps: [
          { label: 'Pass 0 (i=0)', detail: '5 bubbles to end -> [1, 4, 2, | 5]' },
          { label: 'Pass 1 (i=1)', detail: '4 bubbles next to 5 -> [1, 2, | 4, 5]' },
          { label: 'Pass 2 (i=2)', detail: 'No swaps -> Done! [1, 2, 4, 5]' }
        ]
      },
      gameConfig: {
        mode: 'sequence',
        title: 'Trace Pass 1 of Bubble Sort on [8, 3, 6, 2]',
        instructions: 'Order every step of Pass 1 from start to locked 8.',
        sequenceItems: [
          { id: 'bs1', label: 'Start: [8, 3, 6, 2]', detail: 'Initial array' },
          { id: 'bs2', label: 'j=0 swaps 8 & 3 -> [3, 8, 6, 2]', detail: '8 > 3 -> swap' },
          { id: 'bs3', label: 'j=1 swaps 8 & 6 -> [3, 6, 8, 2]', detail: '8 > 6 -> swap' },
          { id: 'bs4', label: 'j=2 swaps 8 & 2 -> [3, 6, 2, 8]', detail: '8 locked at end of Pass 1!' }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int a[] = {5, 1, 4, 2, 8}, n = 5;

    for (int i = 0; i < n - 1; i++) {
        int swapped = 0;
        for (int j = 0; j < n - 1 - i; j++) {
            if (a[j] > a[j + 1]) {
                int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;
                swapped = 1;
            }
        }
        if (!swapped) break;
    }
    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'j < n - 1 - i', explanation: 'Protects a[j+1] bounds and skips last i sorted elements.' },
        { line: 'if (!swapped) break;', explanation: 'Stops immediately once array is sorted.' }
      ],
      expectedOutput: '1 2 4 5 8 ',
      codingLab: {
        title: 'Descending Bubble Sort Lab',
        challenge: 'Sort `int scores[] = {12, 45, 7, 30, 19};` (`n = 5`) into **descending** order (biggest first), printing `45 30 19 12 7`.',
        starterCode: `#include <stdio.h>

int main() {
    int scores[] = {12, 45, 7, 30, 19};
    int n = 5;

    // Sort descending (swap when scores[j] < scores[j + 1])

    for (int i = 0; i < n; i++) printf("%d%s", scores[i], i < n - 1 ? " " : "\\n");
    return 0;
}`,
        expectedOutput: '45 30 19 12 7',
        validationKeywords: ['scores[j + 1]', '<'],
        hints: ['for (int i = 0; i < n - 1; i++) for (int j = 0; j < n - 1 - i; j++) if (scores[j] < scores[j + 1]) { int t = scores[j]; scores[j] = scores[j + 1]; scores[j + 1] = t; }']
      },
      practiceQuestions: [
        {
          id: 'u4-t5-s3-q1',
          difficulty: 'Easy',
          question: 'In ascending Bubble Sort, after Pass 1 finishes, which item is guaranteed settled?',
          options: ['Smallest at index 0', 'Largest at index n - 1', 'Middle value', 'None'],
          correctIndex: 1,
          hint: 'Which direction do larger elements travel?',
          explanation: 'The largest value gets bubbled all the way to a[n - 1] in Pass 1.'
        },
        {
          id: 'u4-t5-s3-q2',
          difficulty: 'Medium',
          question: 'Why must inner loop use `j < n - 1 - i` rather than `j < n`?',
          options: ['Save memory', 'Avoids reading a[n] out of bounds and skips last i already-sorted items', 'Forbids n', 'For descending only'],
          correctIndex: 1,
          hint: 'What happens to a[j + 1] if j equals n - 1?',
          explanation: 'a[j + 1] would overflow array bounds when j = n - 1.'
        },
        {
          id: 'u4-t5-s3-q3',
          difficulty: 'Difficult',
          question: 'How many swaps run on an already-sorted 100-item array with the `swapped` flag?',
          options: ['0 swaps (breaks after 1 pass)', '4,950 swaps', '99 swaps', '100 swaps'],
          correctIndex: 0,
          hint: 'If no pair is out of order in Pass 0, swapped stays 0!',
          explanation: 'Zero swaps trigger !swapped -> breaks after 1 pass O(n).'
        }
      ],
      pointsToRemember: [
        'Use j < n - 1 - i so a[j + 1] stays inside valid indices.',
        'Swap with > for ascending and < for descending.'
      ]
    }
  },

  // =========================================================================
  // STAGE 5.4: Selection Sort — Picking minIdx Once per Pass
  // =========================================================================
  {
    id: 'c-u4-t5-s4',
    topicId: 'c-u4-t5',
    unitId: 'c-unit-4',
    courseId: 'c',
    stageNumber: 4,
    title: 'Selection Sort: Finding the Smallest Index & Swapping Once',
    subtitle: 'Cut Down Swaps to O(n) by Tracking `minIdx` Across the Pass',
    passingScorePercent: 60,
    xpReward: 120,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Why Swap 10 Times When 1 Swap Gets the Job Done?!',
        scenario:
          'Bubble Sort swaps neighbors on nearly every step. **Selection Sort** calmly scans the unsorted right side to spot the **index** of the smallest number (`minIdx`), then performs just **ONE swap** at the end of the entire pass!',
        hookQuestion: 'On `[20, 15, 5, 2]`, how many swaps does Selection Sort actually perform to finish sorting ALL 4 items?!',
        missionGoal: 'Implement Selection Sort cleanly using `minIdx`, compare it to Bubble Sort, and minimize memory writes.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-IV • Sorting Operations: Selection Sort',
        definition:
          'Selection Sort divides the array into a sorted left prefix (`0..i-1`) and unsorted right suffix (`i..n-1`), finding `minIdx` in `j = i + 1 .. n - 1` and swapping `a[i]` with `a[minIdx]` once per pass.',
        keyPoints: [
          'Store the **INDEX** (`minIdx = i`), not the value — so you know which box to swap with `a[i]`.',
          'At most `n - 1` swaps total (O(n) writes vs O(n^2) in Bubble Sort).',
          'Checking `if (minIdx != i)` skips redundant self-swaps!'
        ]
      },
      learningObjectives: [
        'Write Selection Sort outer/inner loops using minIdx.',
        'Compare Bubble Sort vs Selection Sort swap counts and behavior.'
      ],
      terminology: [
        { term: 'minIdx', definition: 'Index of the smallest remaining element discovered during inner loop j.' },
        { term: 'In-Place O(n) Swaps', definition: 'At most 1 swap executed per outer pass.' }
      ],
      explanation: `### Point 1: Bubble Sort vs Selection Sort Showdown
1. **Bubble Sort** locks largest items on the RIGHT and swaps many times per pass.
2. **Selection Sort** locks smallest items on the LEFT and performs **at most 1 swap per pass**!`,
      realLifeExample:
        'Organizing cards in your hand: scan all remaining cards to find the lowest number, and trade it once with the front slot!',
      comparisonTables: [
        {
          title: 'Bubble Sort vs Selection Sort',
          headers: ['Metric', 'Bubble Sort', 'Selection Sort'],
          rows: [
            ['Grows sorted region from', 'RIGHT (largest first)', 'LEFT (smallest first)'],
            ['Swaps per pass', 'Up to n - 1 - i', 'At most 1 swap per pass!'],
            ['Best case (already sorted)', 'O(n) with flag', 'O(n^2) checks (0 swaps)']
          ]
        }
      ],
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'Selection Sort on [29, 10, 14, 37, 13]',
        caption: 'Selects minimum index once per pass and swaps with slot i.',
        steps: [
          { label: 'Pass i=0: min 10 (idx 1)', detail: 'Swap 29 & 10 -> [10, | 29, 14, 37, 13]' },
          { label: 'Pass i=1: min 13 (idx 4)', detail: 'Swap 29 & 13 -> [10, 13, | 14, 37, 29]' },
          { label: 'Pass i=2 & 3', detail: '14 stays put, 37 swaps 29 -> [10, 13, 14, 29, 37]' }
        ]
      },
      gameConfig: {
        mode: 'classify',
        title: 'Bubble Sort vs Selection Sort Classifier',
        instructions: 'Sort each property under the correct sorting algorithm.',
        buckets: [
          { id: 'bubble', label: 'Bubble Sort', color: 'indigo' },
          { id: 'selection', label: 'Selection Sort', color: 'amber' }
        ],
        classifyItems: [
          { id: 'bs-c1', prompt: 'Swaps adjacent neighbors (a[j], a[j+1]) inside inner loop', correctBucketId: 'bubble', explanation: 'Adjacent comparison & immediate swap is Bubble Sort.' },
          { id: 'bs-c2', prompt: 'Tracks minIdx in inner loop and executes at most 1 swap after it', correctBucketId: 'selection', explanation: 'Minimizes memory swaps!' },
          { id: 'bs-c3', prompt: 'Locks largest element at n - 1 on the very first pass', correctBucketId: 'bubble', explanation: 'Largest item bubbles right.' },
          { id: 'bs-c4', prompt: 'Locks smallest element at index 0 on the very first pass', correctBucketId: 'selection', explanation: 'Smallest item moves to index 0.' }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int a[] = {29, 10, 14, 37, 13}, n = 5;

    for (int i = 0; i < n - 1; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++) {
            if (a[j] < a[minIdx]) minIdx = j;
        }
        if (minIdx != i) {
            int t = a[i]; a[i] = a[minIdx]; a[minIdx] = t;
        }
    }
    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'int minIdx = i;', explanation: 'Starts by assuming a[i] is smallest.' },
        { line: 'if (minIdx != i)', explanation: 'Swaps only when a strictly smaller item exists rightward.' }
      ],
      expectedOutput: '10 13 14 29 37 ',
      codingLab: {
        title: 'Selection Sort + Actual Swap Counter',
        challenge:
          'Sort `int a[] = {20, 15, 5, 2};` (`n = 4`) ascending using Selection Sort while incrementing `swaps++` only when `minIdx != i`. Print `2 5 15 20 | Swaps: 2`.',
        starterCode: `#include <stdio.h>

int main() {
    int a[] = {20, 15, 5, 2};
    int n = 4, swaps = 0;

    // Selection sort incrementing swaps when minIdx != i

    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    printf("| Swaps: %d\\n", swaps);
    return 0;
}`,
        expectedOutput: '2 5 15 20 | Swaps: 2',
        validationKeywords: ['minIdx', 'swaps++'],
        hints: ['Pass 0 swaps 20 & 2 -> [2, 15, 5, 20] (swaps=1); Pass 1 swaps 15 & 5 -> [2, 5, 15, 20] (swaps=2); Pass 2 already sorted -> total 2 swaps!']
      },
      practiceQuestions: [
        {
          id: 'u4-t5-s4-q1',
          difficulty: 'Easy',
          question: 'What does `minIdx` track during Selection Sort?',
          options: ['The smallest element value', 'The INDEX of the smallest element found so far', 'Number of passes', 'Average'],
          correctIndex: 1,
          hint: 'We need the position to swap with a[i].',
          explanation: 'Saving the index lets us execute a single swap at the end of the pass.'
        },
        {
          id: 'u4-t5-s4-q2',
          difficulty: 'Medium',
          question: 'Maximum swaps Selection Sort makes on any 6-element array?',
          options: ['36', '15', '5 (n - 1)', '6'],
          correctIndex: 2,
          hint: 'Outer loop runs n - 1 times with <= 1 swap each.',
          explanation: 'At most n - 1 = 5 swaps occur.'
        },
        {
          id: 'u4-t5-s4-q3',
          difficulty: 'Difficult',
          question: 'After Pass 0 (`i = 0`) of Selection Sort on `[20, 5, 15, 2]`, what is the array?',
          options: ['[5, 20, 15, 2]', '[2, 5, 15, 20]', '[5, 15, 2, 20]', '[2, 20, 5, 15]'],
          correctIndex: 1,
          hint: 'Minimum is 2 at index 3; swap index 0 and index 3!',
          explanation: 'Swapping 20 (idx 0) with 2 (idx 3) turns [20, 5, 15, 2] into [2, 5, 15, 20]!'
        }
      ],
      pointsToRemember: [
        'Selection Sort performs at most n - 1 total swaps.',
        'Inner loop searches j = i + 1 .. n - 1 for minIdx.'
      ]
    }
  },

  // =========================================================================
  // STAGE 5.5: Deleting an Element (Left Shift) & Duplicate Counting
  // =========================================================================
  {
    id: 'c-u4-t5-s5',
    topicId: 'c-u4-t5',
    unitId: 'c-unit-4',
    courseId: 'c',
    stageNumber: 5,
    title: 'Deleting an Element (Left Shift) & Counting Duplicate Values',
    subtitle: 'Contrast Right-Shift Insertion vs Left-Shift Deletion and Count Element Frequencies',
    passingScorePercent: 60,
    xpReward: 120,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'You Learned Insert (Shift Right) — Now Master Delete (Shift Left)!',
        scenario:
          'Suppose `a = [10, 99, 20, 30]` and you want to erase index `1` (`99`). Since fixed C arrays cannot drop a byte out of the middle of RAM, you pull later items one slot **LEFT** (`a[i] = a[i + 1]`) and decrease count `n--`!',
        hookQuestion: 'Should a deletion loop walk FORWARD (`pos -> n - 2`) or BACKWARD (`n - 2 -> pos`)?!',
        missionGoal: 'Delete cleanly at any 0-based index without reading out of bounds, and count duplicates cleanly.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-IV • Array Deletion & Frequency/Duplicate Counting',
        definition:
          'Deleting at valid 0-based index `pos` shifts `a[i] = a[i + 1]` forward from `i = pos` up to `n - 2`, then decrements active count `n--`.',
        keyPoints: [
          'Insert shifts RIGHT backward (`n - 1` down to `pos`); Delete shifts LEFT forward (`pos` up to `n - 2`).',
          'Stop at `i < n - 1` so `a[i + 1]` never reads past `a[n - 1]`.',
          'Always decrement `n--` so old leftover duplicate at the end isn\'t printed!'
        ]
      },
      learningObjectives: [
        'Implement array deletion via forward left-shift and n--.',
        'Track visited items cleanly when counting duplicate frequencies.'
      ],
      terminology: [
        { term: 'Left Shift', definition: 'Copying a[i + 1] into a[i] forward from deleted index to close the gap.' },
        { term: 'Logical Size (n)', definition: 'Number of active elements tracked inside a larger static array capacity.' }
      ],
      explanation: `### Insertion vs Deletion Side by Side
- **Insert at \`pos\`:** Move items **RIGHT** backward (\`i = n - 1\` down to \`pos\`) -> \`a[i + 1] = a[i]\` -> place new value -> \`n++\`.
- **Delete at \`pos\`:** Move items **LEFT** forward (\`i = pos\` up to \`n - 2\`) -> \`a[i] = a[i + 1]\` -> \`n--\`.`,
      realLifeExample:
        'When person #1 leaves a theater row of 4 seated friends, friends #2 and #3 scoot ONE seat left to fill the gap, and only 3 seats remain occupied!',
      comparisonTables: [
        {
          title: 'Insert vs Delete Loop Directions',
          headers: ['Operation', 'Assignment', 'Loop Direction', 'Count Update'],
          rows: [
            ['Insert at pos', 'a[i + 1] = a[i]', 'Backward (n - 1 down to pos)', 'n++'],
            ['Delete at pos', 'a[i] = a[i + 1]', 'Forward (pos up to n - 2)', 'n--']
          ]
        }
      ],
      visualDemo: {
        visualType: 'memory-boxes',
        title: 'Deleting Index 1 from [10, 20, 30, 40]',
        caption: 'Pulls 30->1 and 40->2 forward, then reduces n from 4 to 3.',
        steps: [
          { label: 'Before (n=4, pos=1)', detail: '[10, 20, 30, 40]' },
          { label: 'i=1 & i=2 shift left', detail: 'a[1]=30, a[2]=40 -> then n-- leaves active [10, 30, 40] (n=3).' }
        ]
      },
      gameConfig: {
        mode: 'matching',
        title: 'Match Every Detail to Insertion or Deletion',
        instructions: 'Pair each code rule with the operation it drives.',
        pairs: [
          { id: 'id1', left: 'a[i + 1] = a[i] (Shift RIGHT)', right: 'Insertion (backward loop)', explanation: 'Opens empty slot at pos without losing right elements.' },
          { id: 'id2', left: 'a[i] = a[i + 1] (Shift LEFT)', right: 'Deletion (forward loop)', explanation: 'Overwrites deleted value at pos and closes gap.' },
          { id: 'id3', left: 'n++ after placing item', right: 'Insertion length update', explanation: 'Array now holds one more item.' },
          { id: 'id4', left: 'n-- after shifting', right: 'Deletion length update', explanation: 'Array now holds one fewer item.' }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int a[10] = {10, 20, 30, 40, 50};
    int n = 5, pos = 2;

    for (int i = pos; i < n - 1; i++) {
        a[i] = a[i + 1];
    }
    n--;

    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'for (int i = pos; i < n - 1; i++)', explanation: 'Stops at n - 2 so a[i + 1] remains valid.' },
        { line: 'n--;', explanation: 'Shrinks active element count from 5 to 4.' }
      ],
      expectedOutput: '10 20 40 50 ',
      codingLab: {
        title: 'Delete Index 1 cleanly with Left Shift',
        challenge: 'Delete index `1` (`99`) from `int a[10] = {10, 99, 20, 30};` (`n = 4`) and print `10 20 30`.',
        starterCode: `#include <stdio.h>

int main() {
    int a[10] = {10, 99, 20, 30};
    int n = 4, pos = 1;

    // Shift left from pos to n - 2 and decrement n

    for (int i = 0; i < n; i++) printf("%d%s", a[i], i < n - 1 ? " " : "\\n");
    return 0;
}`,
        expectedOutput: '10 20 30',
        validationKeywords: ['a[i] = a[i + 1]', 'n--'],
        hints: ['for (int i = pos; i < n - 1; i++) a[i] = a[i + 1]; n--;']
      },
      practiceQuestions: [
        {
          id: 'u4-t5-s5-q1',
          difficulty: 'Easy',
          question: 'Which assignment pulls elements LEFT during deletion at index `pos`?',
          options: ['a[i + 1] = a[i]', 'a[i] = a[i + 1]', 'a[pos] = 0', 'a[i] = a[i - 1]'],
          correctIndex: 1,
          hint: 'Each slot gets the value from its right neighbor.',
          explanation: 'Copying a[i + 1] left into a[i] overwrites the deleted entry.'
        },
        {
          id: 'u4-t5-s5-q2',
          difficulty: 'Medium',
          question: 'Why must the deletion loop stop at `i < n - 1`?',
          options: ['Saves 1 iteration', 'Prevents a[i + 1] from reading outside active elements at a[n]', 'Otherwise n flips sign', 'Forbids < n'],
          correctIndex: 1,
          hint: 'At i = n - 1, what is a[i + 1]?',
          explanation: 'At i = n - 2, a[n - 2] receives a[n - 1] cleanly without overflowing.'
        },
        {
          id: 'u4-t5-s5-q3',
          difficulty: 'Difficult',
          question: 'If you forget `n--` after left-shifting `{10, 99, 20, 30}` at index 1, what prints?',
          options: ['10 20 30', '10 20 30 30 (stale duplicate 30 at index 3!)', '10 99 20 30', 'Compile error'],
          correctIndex: 1,
          hint: 'What remained inside a[3] after moving 30 into a[2]?',
          explanation: 'Without n--, slot a[3] (still 30) prints a duplicate tail.'
        }
      ],
      pointsToRemember: [
        'Delete uses forward left-shift (a[i] = a[i + 1]) + n--.',
        'Insert uses backward right-shift (a[i + 1] = a[i]) + n++.'
      ]
    }
  },

  // =========================================================================
  // STAGE 5.6: Unit 4 Capstone — 2D String Sorting (strcmp/strcpy) + Binary Search
  // =========================================================================
  {
    id: 'c-u4-t5-s6',
    topicId: 'c-u4-t5',
    unitId: 'c-unit-4',
    courseId: 'c',
    stageNumber: 6,
    title: 'Unit 4 Capstone: Sorting Names (2D char Array) + Binary Search',
    subtitle: 'Unite 2D Arrays, <string.h>, Sorting & Binary Search in One Real-World C Program',
    passingScorePercent: 60,
    xpReward: 150,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'You Now Command Every Array & String Superpower in C!',
        scenario:
          'How do phone contact apps sort names alphabetically and search your list instantaneously? Put ALL of Unit 4 together: store names in a 2D `char names[4][20]` array, compare rows with `strcmp()`, swap rows with `strcpy()`, and locate `"Riya"` with Binary Search!',
        hookQuestion: 'When sorting strings inside `char names[4][20]`, why must you use `strcpy(temp, names[j])` instead of `temp = names[j]`?!',
        missionGoal: 'Combine 2D char arrays, `<string.h>` (`strcmp`, `strcpy`), Bubble Sort, and Binary Search cleanly!'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-IV • Complete Mastery Capstone (Pages 1–25)',
        definition:
          'A list of `N` strings is stored as a 2D `char arr[N][MAXLEN]` matrix, sorted alphabetically via `strcmp(arr[j], arr[j+1]) > 0` and 3-step `strcpy()` swaps, then searched in O(log N) with Binary Search.',
        keyPoints: [
          '`char names[4][20]` creates 4 string buffers, each up to 19 letters + `\\0`.',
          'Compare strings with `strcmp(...) > 0` (NOT `>`).',
          'Swap strings with `strcpy(temp, names[j])`, etc. (NOT `=`).'
        ]
      },
      learningObjectives: [
        'Store and index lists of strings cleanly in a 2D char matrix.',
        'Sort strings alphabetically and apply alphabetical Binary Search.'
      ],
      terminology: [
        { term: '2D String Array', definition: 'char names[rows][cols] holding multiple null-terminated strings row by row.' },
        { term: '3-Step strcpy() Swap', definition: 'Exchanging two string rows via a char temp[cols] buffer.' }
      ],
      explanation: `### Unit 4 Complete Victory Map
- **Numbers ->** use \`>\` and \`=\` in Bubble/Selection Sort + Binary Search.
- **Strings (\`char names[N][20]\`) ->** swap those operators for **\`strcmp(...) > 0\`** and **\`strcpy(...)\`**! Everything else in your sorting & Binary Search logic stays **100% identical**!`,
      realLifeExample:
        'Your smartphone contact directory: stores names in a grid (`names[N][20]`), keeps them A–Z sorted (`strcmp` + `strcpy`), and jumps to any friend via Binary Search!',
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'Sorting Names with strcmp + strcpy',
        caption: '3-step strcpy swaps "Zara" and "Anil" alphabetically.',
        steps: [
          { label: 'Compare: strcmp("Zara", "Anil") > 0', detail: "'Z' > 'A' -> positive! Needs swap." },
          { label: 'Swap via temp[20]', detail: 'strcpy(temp, names[0]); strcpy(names[0], names[1]); strcpy(names[1], temp);' },
          { label: 'Result', detail: 'Anil, Kabir, Riya, Zara -> Sorted & Binary-Search ready!' }
        ]
      },
      gameConfig: {
        mode: 'predict-output',
        title: 'Capstone Bug & Output Check',
        instructions: 'Verify string sorting & binary search rules!',
        challenges: [
          {
            id: 'cp-1',
            prompt: 'Which line will FAIL to compile when swapping rows of `char names[4][20]`?',
            code: 'char temp[20];\ntemp = names[j];',
            options: ['char temp[20];', 'temp = names[j]; (Arrays cannot use =!)', 'strcmp(names[j], names[j+1])', 'printf("%s", names[0]);'],
            correctIndex: 1,
            explanation: 'Use strcpy(temp, names[j]) instead of =.'
          },
          {
            id: 'cp-2',
            prompt: 'After sorting {"Zara", "Anil", "Riya", "Kabir"} alphabetically, what sits at `names[2]`?',
            code: '// Sorted A -> Z (indices 0..3)',
            options: ['Anil', 'Kabir', 'Riya', 'Zara'],
            correctIndex: 2,
            explanation: '0: Anil, 1: Kabir, 2: Riya, 3: Zara!'
          }
        ]
      },
      codeSnippet: `#include <stdio.h>
#include <string.h>

int main() {
    char names[4][20] = {"Zara", "Anil", "Riya", "Kabir"};
    int n = 4;
    char temp[20];

    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - 1 - i; j++) {
            if (strcmp(names[j], names[j + 1]) > 0) {
                strcpy(temp, names[j]);
                strcpy(names[j], names[j + 1]);
                strcpy(names[j + 1], temp);
            }
        }
    }
    for (int i = 0; i < n; i++) printf("%s ", names[i]);
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'char names[4][20]', explanation: '4 strings of up to 19 chars + \\0 each.' },
        { line: 'strcmp(...) > 0 & strcpy(...)', explanation: 'Alphabetical comparison and safe row swap.' }
      ],
      expectedOutput: 'Anil Kabir Riya Zara ',
      codingLab: {
        title: 'Capstone: Sort Names A-Z + Binary Search for "Riya"',
        challenge:
          'Sort `names` alphabetically, then run Binary Search using `strcmp` to find `"Riya"` (`index 2`). Print `Sorted: Anil Kabir Riya Zara | Riya at 2`.',
        starterCode: `#include <stdio.h>
#include <string.h>

int main() {
    char names[4][20] = {"Zara", "Anil", "Riya", "Kabir"};
    int n = 4, found = -1;
    char temp[20];

    // 1. Bubble sort names alphabetically using strcmp & strcpy
    // 2. Binary search for "Riya" using strcmp(names[mid], "Riya")

    printf("Sorted:");
    for (int i = 0; i < n; i++) printf(" %s", names[i]);
    printf(" | Riya at %d\\n", found);
    return 0;
}`,
        expectedOutput: 'Sorted: Anil Kabir Riya Zara | Riya at 2',
        validationKeywords: ['strcmp(', 'strcpy(', 'mid'],
        hints: ['In binary search: int cmp = strcmp(names[mid], "Riya"); if (cmp == 0) { found = mid; break; } else if (cmp < 0) low = mid + 1; else high = mid - 1;']
      },
      practiceQuestions: [
        {
          id: 'u4-t5-s6-q1',
          difficulty: 'Easy',
          question: 'In `char names[5][20]`, what do `5` and `20` mean?',
          options: ['5 chars, 20 words', '5 strings (rows), each up to 20 bytes capacity (19 chars + \\0)', '25 words', '5 pointers only'],
          correctIndex: 1,
          hint: 'Row = string index, Column = character slots per string.',
          explanation: '5 rows store 5 strings, each fitting 19 chars + \\0.'
        },
        {
          id: 'u4-t5-s6-q2',
          difficulty: 'Medium',
          question: 'In Binary Search on sorted `names[]`, if `strcmp(names[mid], target) < 0`, update:',
          options: ['high = mid - 1', 'low = mid + 1', 'return mid', 'swap names[mid]'],
          correctIndex: 1,
          hint: 'names[mid] comes BEFORE target alphabetically!',
          explanation: 'Target must sit alphabetically AFTER mid -> low = mid + 1.'
        },
        {
          id: 'u4-t5-s6-q3',
          difficulty: 'Difficult',
          question: 'Which pair of `<string.h>` functions is required to sort `names[N][20]` alphabetically?',
          options: ['Only == and =', 'strcmp() to compare order and strcpy() to swap rows', 'strcat() and strlen()', 'Only scanf()'],
          correctIndex: 1,
          hint: 'One compares two strings, one copies buffer contents.',
          explanation: 'strcmp checks alphabetical order and strcpy executes 3-step string swaps.'
        }
      ],
      pointsToRemember: [
        'Use char names[N][SIZE] for lists of strings.',
        'Compare with strcmp(), swap with strcpy(), and search sorted names in O(log n) with Binary Search!'
      ]
    }
  }
];
