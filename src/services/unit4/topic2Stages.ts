import { Stage } from '@/types';

const NOW = '2026-12-09T00:00:00Z';

export const topic2Stages: Stage[] = [
  // =========================================================================
  // TOPIC 2 • STAGE 1: What Are 2D & Multi-Dimensional Arrays? (Pages 4–5, Q7–Q8)
  // =========================================================================
  {
    id: 'c-u4-t2-s1',
    topicId: 'c-u4-t2',
    unitId: 'c-unit-4',
    courseId: 'c',
    stageNumber: 1,
    title: 'Two-Dimensional Arrays (Tables & Matrices)',
    subtitle: 'Rows × Columns Grid Addressing with `mat[row][col]` (Pages 4–5)',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'From One Row of Lockers to a Whole Spreadsheet Table!',
        scenario:
          'A 1D array tracks 1 student’s 3 subject marks. What if you want marks for **4 students × 3 subjects**, or a **3×3 Tic-Tac-Toe board**? A **2D Array (`mat[rows][cols]`)** organizes boxes in rows and columns!',
        hookQuestion: 'In `int mat[2][3] = { {1, 4, 2}, {3, 6, 8} };`, which index picks the value `8`?',
        missionGoal:
          'Understand 2D matrix declarations, 0-based [row][col] addressing, and why 2D/3D arrays exist (Pages 4–5, Q7–Q8).'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-IV • Section 2: Multi-Dimensional Arrays (Pages 4–5, Q7–Q8)',
        definition:
          'A Two-Dimensional (2D) array is an array of 1D arrays arranged as a table (matrix) of rows and columns: `type array_name[row_size][column_size];`. A 3D array stacks multiple 2D tables (`arr[depth][row][col]`).',
        keyPoints: [
          'First bracket `[row]` picks the horizontal row (`0` to `rows - 1`).',
          'Second bracket `[col]` picks the vertical column (`0` to `cols - 1`).',
          'Total elements inside `a[R][C]` = `R × C` (e.g., `int matrix[2][3]` holds `2 × 3 = 6` integers!).'
        ]
      },
      learningObjectives: [
        'Locate any element cleanly via [row][col] coordinates.',
        'Compute element count and total byte size of 2D arrays (R × C × sizeof(type)).'
      ],
      terminology: [
        { term: '2D Array / Matrix', definition: 'Grid of elements indexed by two subscripts: `[row][column]`.' },
        { term: '3D Array', definition: 'Stack of 2D grids (`name[size1][size2][size3]`, Page 5), holding `size1 × size2 × size3` items.' }
      ],
      explanation: `Think of \`int grid[2][3]\` like a **2-floor apartment building with 3 rooms per floor**:
- **Row \`0\`** (Ground Floor): \`grid[0][0]=1\`, \`grid[0][1]=4\`, \`grid[0][2]=2\`
- **Row \`1\`** (First Floor): \`grid[1][0]=3\`, \`grid[1][1]=6\`, \`grid[1][2]=8\`

### Need for Multi-Dimensional Arrays (Question Bank #8)
1. Store **math matrices** (rotation transforms, linear equations).
2. Store **spreadsheets & mark sheets** (Students × Subjects).
3. Store **2D pixels & game maps** (Chess 8×8, Tic-Tac-Toe 3×3) or **3D RGB video frames** (\`frame[time][y][x]\`)!`,
      realLifeExample:
        'A cinema seating plan uses `seat[row][col]` so ticket `B-5` maps directly to `seat[1][4]`!',
      visualDemo: {
        visualType: 'memory-boxes',
        title: '2D Matrix Layout: int m[2][3] (Page 4)',
        caption: 'First bracket selects Row; second bracket selects Column.',
        steps: [
          { label: 'Row 0: m[0][0..2]', detail: '[1] [4] [2] sit first in contiguous RAM.' },
          { label: 'Row 1: m[1][0..2]', detail: '[3] [6] [8] sit immediately after Row 0 (Row-Major order!).' }
        ]
      },
      gameConfig: {
        mode: 'predict-output',
        title: 'Read the Exact Cell Inside `mat[2][3]`!',
        instructions: 'Always read [ROW][COLUMN] starting from 0!',
        challenges: [
          {
            id: 'd2-1',
            prompt: 'PDF Page 4 matrix example:',
            code: 'int m[2][3] = { {1, 4, 2}, {3, 6, 8} };\nprintf("%d %d", m[0][2], m[1][1]);',
            options: ['2 6', '4 3', '2 3', '4 6'],
            correctIndex: 0,
            explanation: 'm[0][2] is Row 0 Col 2 = 2; m[1][1] is Row 1 Col 1 = 6!'
          },
          {
            id: 'd2-2',
            prompt: 'How many total bytes does `int a[4][3];` occupy (if 1 int = 4 bytes)?',
            code: 'int a[4][3];\nprintf("%zu", sizeof(a));',
            options: ['12', '48', '16', '7'],
            correctIndex: 1,
            explanation: '4 rows × 3 cols = 12 ints × 4 bytes each = 48 bytes!'
          }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int matrix[2][3] = { {1, 4, 2}, {3, 6, 8} };

    printf("Row 0 Col 1 = %d\\n", matrix[0][1]);
    printf("Row 1 Col 2 = %d\\n", matrix[1][2]);
    printf("Total ints  = %zu\\n", sizeof(matrix) / sizeof(int));
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'int matrix[2][3] = { {1, 4, 2}, {3, 6, 8} };', explanation: 'Creates a 2-row by 3-column integer table.' },
        { line: 'matrix[1][2]', explanation: 'Reads Row 1 (2nd row), Column 2 (3rd column) -> 8.' }
      ],
      expectedOutput: 'Row 0 Col 1 = 4\nRow 1 Col 2 = 8\nTotal ints  = 6',
      codingLab: {
        title: 'Access Diagonal & Corner Cells in a 2×3 Matrix',
        challenge:
          'Given `int m[2][3] = {{1, 7, 2}, {9, 3, 8}};`, print top-right `m[0][2]` (`2`), bottom-left `m[1][0]` (`9`), and sum of bottom row -> `TR: 2 | BL: 9 | Row1Sum: 20`.',
        starterCode: `#include <stdio.h>

int main() {
    int m[2][3] = {{1, 7, 2}, {9, 3, 8}};
    int r1Sum = 0; // Add m[1][0] + m[1][1] + m[1][2]

    printf("TR: %d | BL: %d | Row1Sum: %d\\n", m[0][2], m[1][0], r1Sum);
    return 0;
}`,
        expectedOutput: 'TR: 2 | BL: 9 | Row1Sum: 20',
        validationKeywords: ['m[1][0]', 'm[1][1]', 'm[1][2]'],
        hints: [
          'int r1Sum = m[1][0] + m[1][1] + m[1][2];'
        ]
      },
      practiceQuestions: [
        {
          id: 'u4-t2-s1-q1',
          difficulty: 'Easy',
          question: 'How many total elements can `int table[3][4];` hold?',
          options: ['7', '12', '3', '4'],
          correctIndex: 1,
          hint: 'Multiply rows × columns!',
          explanation: '3 rows × 4 columns = 12 integers.'
        },
        {
          id: 'u4-t2-s1-q2',
          difficulty: 'Medium',
          question: 'In C, how should you visualize `int mat[3][5];`?',
          options: [
            '5 rows and 3 columns',
            '3 rows and 5 columns (indexed [0..2][0..4])',
            'A 1D list of 8 items',
            'Compile Error'
          ],
          correctIndex: 1,
          hint: 'First dimension = Rows, Second dimension = Columns!',
          explanation: 'mat[3][5] has 3 rows (0..2) and 5 columns (0..4).'
        },
        {
          id: 'u4-t2-s1-q3',
          difficulty: 'Difficult',
          question: 'What is `x[1][1][0]` in a 3D array `int x[2][2][2] = { {{1,2},{3,4}}, {{5,6},{7,8}} };`?',
          options: ['3', '5', '7', '6'],
          correctIndex: 2,
          hint: 'Grid 1 ({{5,6},{7,8}}) -> Row 1 ({7,8}) -> Col 0!',
          explanation: 'Table 1 is {{5,6},{7,8}}, row 1 is {7,8}, col 0 is 7.'
        }
      ],
      pointsToRemember: [
        '2D syntax: `type name[rows][cols];` — always `[row][col]`.',
        '3D syntax: `type name[depth][rows][cols];`.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 2 • STAGE 2: Initializing 2D Arrays — Method 1 vs Method 2 (Page 4)
  // =========================================================================
  {
    id: 'c-u4-t2-s2',
    topicId: 'c-u4-t2',
    unitId: 'c-unit-4',
    courseId: 'c',
    stageNumber: 2,
    title: 'Two Ways to Initialize 2D Arrays (And Omitting Size)',
    subtitle: 'Flat List vs Nested Row Braces `{{row0}, {row1}}` & Why `[cols]` Is Mandatory',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Why Is Nested `{{0,1,2}, {3,4,5}}` Much Safer Than Flat `{0,1,2,3,4,5}`?!',
        scenario:
          'Page 4 shows two ways to initialize a `4×3` array: Method 1 dumps all 12 numbers inside ONE `{...}`, while Method 2 groups each row inside its own `{...}`! Look what happens if a row only has 1 value!',
        hookQuestion: 'In `int a[2][3] = {{1}, {4, 5}};`, what sits in `a[0][1]` and `a[1][2]`?!',
        missionGoal:
          'Compare Method 1 vs Method 2 2D initialization (Page 4) and learn why `a[][3]` compiles while `a[2][]` fails!'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-IV • Initialization of 2D Arrays (Page 4)',
        definition:
          '2D arrays can be initialized using a flat brace list (Method 1) or nested per-row braces (Method 2). Nested braces clearly separate rows and zero-fill missing elements inside each individual row.',
        keyPoints: [
          'Method 1 (Flat): `int a[4][3] = {0,1,2,3,4,5,6,7,8,9,10,11};` fills row 0 first, then row 1...',
          'Method 2 (Nested — Preferred!): `int a[4][3] = {{0,1,2},{3,4,5},{6,7,8},{9,10,11}};`.',
          'Partial Row Fill: `{{1, 2}, {4}}` fills Row 0 as `1, 2, 0` and Row 1 as `4, 0, 0`! Flat `{1, 2, 4}` puts `4` inside Row 0 instead!',
          'Size Omission Rule: You MAY omit ONLY the first (row) count: `int m[][3] = {{1,2,3},{4,5,6}};` — NEVER omit column size `m[2][]`!'
        ]
      },
      learningObjectives: [
        'Contrast partial zero-fill behavior in flat vs nested 2D initializers.',
        'Apply the 2D omitted-dimension rule (`int a[][3]` valid, `int a[2][]` invalid).'
      ],
      terminology: [
        { term: 'Row-Major Order', definition: 'C fills Row 0 completely left-to-right before moving to Row 1.' },
        { term: 'Omitted First Dimension', definition: 'Compiler can count rows `a[][3]`, because column stride `3` tells it where every row ends.' }
      ],
      explanation: `See why **Method 2 (Nested Braces)** beats Method 1 cleanly:
- **Method 2**: \`int a[2][3] = { {1}, {5, 6} };\`
  - Row 0 = \`[1, 0, 0]\` (1 explicit, rest zeroed!)
  - Row 1 = \`[5, 6, 0]\`
- **Method 1 (Flat!)**: \`int b[2][3] = { 1, 5, 6 };\`
  - Row 0 = \`[1, 5, 6]\`!
  - Row 1 = \`[0, 0, 0]\`! *(Totally different matrix!)*

### Compiler Rule for Empty \`[ ]\` in 2D
- \`int m[][3] = {{1,2,3}, {4,5,6}};\` → **VALID** (C infers 2 rows).
- \`int m[2][] = {{1,2,3}, {4,5,6}};\` → **COMPILE ERROR!** Column width is required so C knows how wide each row is in RAM!`,
      realLifeExample:
        'A 4-level dungeon map with nested row braces clearly shows which floor each tile row belongs to!',
      visualDemo: {
        visualType: 'memory-boxes',
        title: 'Nested {{1}, {5, 6}} vs Flat {1, 5, 6}',
        caption: 'Inner braces start a new row cleanly.',
        steps: [
          { label: 'Nested {{1}, {5, 6}}', detail: 'Row 0 = [1, 0, 0] | Row 1 = [5, 6, 0]' },
          { label: 'Flat {1, 5, 6}', detail: 'Row 0 = [1, 5, 6] | Row 1 = [0, 0, 0]' }
        ]
      },
      gameConfig: {
        mode: 'predict-output',
        title: 'Predict Nested vs Flat 2D Initialization!',
        instructions: 'Check carefully whether inner { } braces wrap each row!',
        challenges: [
          {
            id: 'd2i-1',
            prompt: 'Nested braces partial row fill:',
            code: 'int a[2][3] = { {7}, {8, 9} };\nprintf("%d %d", a[0][1], a[1][1]);',
            options: ['8 9', '0 9', '7 8', '0 0'],
            correctIndex: 1,
            explanation: 'Row 0 is {7, 0, 0} -> a[0][1] = 0! Row 1 is {8, 9, 0} -> a[1][1] = 9!'
          },
          {
            id: 'd2i-2',
            prompt: 'Flat braces without inner row groups:',
            code: 'int b[2][3] = { 7, 8, 9 };\nprintf("%d %d", b[0][2], b[1][0]);',
            options: ['0 8', '9 0', '9 8', 'Compile Error'],
            correctIndex: 1,
            explanation: 'Flat list packs Row 0 full first: {7, 8, 9}, leaving Row 1 as {0, 0, 0}!'
          }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int nested[2][3] = { {1}, {4, 5} }; // Row0: 1 0 0, Row1: 4 5 0
    int inferred[][3] = { {10, 20, 30}, {40, 50, 60} }; // Rows auto = 2

    printf("nested[0][2]=%d nested[1][1]=%d\\n", nested[0][2], nested[1][1]);
    printf("inferred[1][2]=%d\\n", inferred[1][2]);
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'int nested[2][3] = { {1}, {4, 5} };', explanation: 'Nested braces isolate each row and auto-fill missing column values with 0.' },
        { line: 'int inferred[][3]', explanation: 'Omitting row dimension works when initializer rows are given; column [3] stays mandatory.' }
      ],
      expectedOutput: 'nested[0][2]=0 nested[1][1]=5\ninferred[1][2]=60',
      codingLab: {
        title: 'Create Identity 3×3 Matrix Using Nested Braces',
        challenge:
          'Initialize a `3×3` identity matrix `id[][3]` (`1` on diagonal `[0][0]`, `[1][1]`, `[2][2]`, `0` elsewhere) and print `Diagonal: 1 1 1`.',
        starterCode: `#include <stdio.h>

int main() {
    // Declare id[][3] with 3 rows using nested { } braces
    int id[][3] = { {0}, {0}, {0} }; // Fix to identity matrix!

    printf("Diagonal: %d %d %d\\n", id[0][0], id[1][1], id[2][2]);
    return 0;
}`,
        expectedOutput: 'Diagonal: 1 1 1',
        validationKeywords: ['[3]', '{1', 'id[1][1]'],
        hints: [
          'int id[][3] = { {1, 0, 0}, {0, 1, 0}, {0, 0, 1} };'
        ]
      },
      practiceQuestions: [
        {
          id: 'u4-t2-s2-q1',
          difficulty: 'Easy',
          question: 'Which 2D array declaration WITH initialization is VALID in C?',
          options: [
            'int a[][] = {{1,2}, {3,4}};',
            'int a[2][] = {{1,2}, {3,4}};',
            'int a[][2] = {{1,2}, {3,4}};',
            'int a[2][2] = ;'
          ],
          correctIndex: 2,
          hint: 'C lets you leave ONLY the VERY FIRST bracket empty when initialized!',
          explanation: 'Only the leftmost dimension (rows) can be omitted (`a[][2]`); column width MUST be specified.'
        },
        {
          id: 'u4-t2-s2-q2',
          difficulty: 'Medium',
          question: 'In `int a[2][2] = { {5}, {6} };`, what is `a[0][1] + a[1][0]`?',
          options: ['5', '6', '11', 'Garbage'],
          correctIndex: 1,
          hint: 'Row 0 is {5, 0}; Row 1 is {6, 0}.',
          explanation: 'a[0][1] = 0 and a[1][0] = 6 -> 0 + 6 = 6.'
        },
        {
          id: 'u4-t2-s2-q3',
          difficulty: 'Difficult',
          question: 'Why MUST the column size (`[3]` in `a[][3]`) always be known in C?',
          options: [
            'To compute byte offset of a[row][col] as row * COLS + col directly in RAM',
            'Because rows cannot be more than 3',
            'So printf prints commas',
            'Only needed for float arrays'
          ],
          correctIndex: 0,
          hint: 'How does C jump from Row 0 directly to Row 2 in memory?',
          explanation: 'C stores 2D arrays flat in Row-Major order; jumping to `a[r][c]` multiplies `r * COLS`, so `COLS` must be fixed at compile time.'
        }
      ],
      pointsToRemember: [
        'Use nested `{ {row0}, {row1} }` braces so rows are clear and zero-filled cleanly.',
        'You can omit rows (`a[][3]`) when initializing, NEVER columns (`a[2][]`).'
      ]
    }
  },

  // =========================================================================
  // TOPIC 2 • STAGE 3: Traversing & Filling 2D Arrays with Loops (Pages 4–5, 10–11)
  // =========================================================================
  {
    id: 'c-u4-t2-s3',
    topicId: 'c-u4-t2',
    unitId: 'c-unit-4',
    courseId: 'c',
    stageNumber: 3,
    title: 'Traversing & Filling 2D Arrays with Nested Loops',
    subtitle: 'Row Loop (`i`) + Column Loop (`j`) for 2D Grids (Pages 4–5, 10–11)',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Unit 3 Nested Loops + Unit 4 2D Arrays = Matrix Superpower!',
        scenario:
          'Pages 5 and 10 of FCP Unit-IV pair outer loop `i = 0..rows-1` with inner loop `j = 0..cols-1` to fill every cell `mat[i][j]` automatically and print neat matrices!',
        hookQuestion: 'In `int mat[3][4];`, which loop runs up to `3` and which runs up to `4`?',
        missionGoal:
          'Write clean nested loops to fill and print 2D matrices and catch swapped `[j][i]` index mistakes.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-IV • 2D Array Loops & Matrix Print (Pages 4–5, 10–11)',
        definition:
          'To visit every element of a R × C matrix in Row-Major order, use outer loop `for (i = 0; i < R; i++)` and inner loop `for (j = 0; j < C; j++)`, accessing `mat[i][j]`. Print `\\n` after the inner loop ends each row.',
        keyPoints: [
          'Always match index order to loop bounds: `i` runs `0..R-1`, `j` runs `0..C-1` -> `mat[i][j]`.',
          'Forgetting `printf("\\n");` after the inner loop prints all 9 matrix items in one flat line!',
          'FCP Page 5 Typo Fix: PDF declares `int a[m][n];` and then accidentally writes `x[i][j] = i * j + 1;` — make sure variable names (`a[i][j]`) match!'
        ],
        accuracyNote:
          'Note on FCP PDF Page 5: The snippet declares `int a[m][n];` but writes `x[i][j]` inside the loop (typo: x should be a). Always use matching array names!'
      },
      learningObjectives: [
        'Traverse any R × C 2D matrix cleanly without swapping rows/cols.',
        'Fill a 2D table dynamically using formula `a[i][j] = ...`.'
      ],
      terminology: [
        { term: 'Row-Major Traversal', definition: 'Outer loop over rows `i`, inner loop over columns `j`, accessing `a[i][j]`.' }
      ],
      explanation: `For any \`R × C\` rectangular matrix (say \`2 × 4\`):
\`\`\`c
for (int i = 0; i < 2; i++) {         // Rows: 0, 1
    for (int j = 0; j < 4; j++) {     // Cols: 0, 1, 2, 3
        printf("%d ", mat[i][j]);
    }
    printf("\\n");                     // End of row i
}
\`\`\`
Watch out on non-square matrices (like \`2 × 4\`): writing \`mat[j][i]\` when \`j = 3\` reads \`mat[3][0]\` — crashing out of bounds!`,
      realLifeExample:
        'Blurring or darkening a digital photo loops `for (y = 0; y < height; y++) for (x = 0; x < width; x++)` over every `pixel[y][x]`!',
      visualDemo: {
        visualType: 'memory-boxes',
        title: 'Printing 3×3 Matrix Row by Row (Page 10)',
        caption: 'Inner j completes Row 0, \\n starts Row 1.',
        steps: [
          { label: 'i = 0, j = 0..2', detail: 'Prints 1 2 3 -> then \\n' },
          { label: 'i = 1, j = 0..2', detail: 'Prints 4 5 6 -> then \\n' },
          { label: 'i = 2, j = 0..2', detail: 'Prints 7 8 9 -> then \\n' }
        ]
      },
      gameConfig: {
        mode: 'mistake-finder',
        title: 'Catch the 2D Traversal Bugs!',
        instructions: 'Look closely at dimensions, index order, and Page 5’s typo!',
        challenges: [
          {
            id: 'd2t-1',
            prompt: 'Dimensions are 2 rows × 4 cols (`int m[2][4];`). Spot the out-of-bounds bug:',
            code: 'for (int i = 0; i < 2; i++)\n    for (int j = 0; j < 4; j++)\n        m[j][i] = 1;',
            options: ['Must start at 1', 'm[j][i] uses j (up to 3!) as ROW index on a 2-row matrix!', '1 is invalid', 'Missing return'],
            correctIndex: 1,
            explanation: 'Row bound is 2, Col bound is 4. Writing m[j][i] puts j=2,3 in the row position -> out-of-bounds crash!'
          },
          {
            id: 'd2t-2',
            prompt: 'Why did the 3×3 matrix print `1 2 3 4 5 6 7 8 9` all on ONE horizontal line?',
            code: 'for (int i = 0; i < 3; i++) {\n    for (int j = 0; j < 3; j++) {\n        printf("%d ", m[i][j]);\n    }\n}',
            options: ['j < 3 should be j <= 3', 'Missing printf("\\n"); after the inner j loop closes!', 'i should start at 1', 'Wrong %d'],
            correctIndex: 1,
            explanation: 'Without printf("\\n") between outer iterations, all rows stay glued on one line!'
          }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int matrix[3][3] = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};
    printf("Matrix (3x3):\\n");
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 3; j++) {
            printf("%d ", matrix[i][j]);
        }
        printf("\\n");
    }
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'printf("%d ", matrix[i][j]);', explanation: 'Prints item at row i, column j across the line.' },
        { line: 'printf("\\n");', explanation: 'Moves cursor down to start next matrix row.' }
      ],
      expectedOutput: 'Matrix (3x3):\n1 2 3 \n4 5 6 \n7 8 9 ',
      codingLab: {
        title: 'Fill a 2×3 Grid with Formula `i * 3 + j + 1` & Print Sum',
        challenge:
          'Fill `int grid[2][3];` using nested loops (`grid[i][j] = i * 3 + j + 1;`, producing `1 2 3` and `4 5 6`) and sum all 6 cells into `sum` (`21`). Print `Sum: 21`.',
        starterCode: `#include <stdio.h>

int main() {
    int grid[2][3];
    int sum = 0;
    // Nested loops (i < 2, j < 3) filling grid[i][j] and adding to sum

    printf("Sum: %d\\n", sum);
    return 0;
}`,
        expectedOutput: 'Sum: 21',
        validationKeywords: ['grid[i][j]', 'for', 'sum'],
        hints: [
          'for (int i = 0; i < 2; i++) { for (int j = 0; j < 3; j++) { grid[i][j] = i * 3 + j + 1; sum += grid[i][j]; } }'
        ]
      },
      practiceQuestions: [
        {
          id: 'u4-t2-s3-q1',
          difficulty: 'Easy',
          question: 'When looping over `int a[3][5];`, what limits belong to outer `i` and inner `j` in `a[i][j]`?',
          options: ['i < 5, j < 3', 'i < 3, j < 5', 'i <= 3, j <= 5', 'i < 8, j < 8'],
          correctIndex: 1,
          hint: 'Outer i matches first subscript (3); inner j matches second (5).',
          explanation: 'i indexes rows (0..2) and j indexes columns (0..4).'
        },
        {
          id: 'u4-t2-s3-q2',
          difficulty: 'Medium',
          question: 'What did PDF Page 5 fill into `x[i][j] = i * j + 1;` at `i = 1, j = 2`?',
          options: ['2', '3', '4', '1'],
          correctIndex: 1,
          hint: 'Substitute i = 1 and j = 2 into 1 * 2 + 1.',
          explanation: '1 * 2 + 1 = 3.'
        },
        {
          id: 'u4-t2-s3-q3',
          difficulty: 'Difficult',
          question: 'Why is Row-Major traversal (`outer i, inner j, a[i][j]`) usually FASTER than Column-Major (`outer j, inner i, a[i][j]`) on modern CPUs?',
          options: [
            'j loops cannot decrement',
            'C stores Row 0 next to each other in RAM, so sequential Row-Major reads get maximum CPU cache hits!',
            'Column loops use floats',
            'Compiler forbids a[i][j] with outer j'
          ],
          correctIndex: 1,
          hint: 'Think of how contiguous memory works in RAM cache lines!',
          explanation: 'Adjacent columns `a[i][0], a[i][1], a[i][2]` sit side-by-side in memory, making Row-Major traversal cache-friendly!'
        }
      ],
      pointsToRemember: [
        'Use `i < ROWS` outer, `j < COLS` inner, and `mat[i][j]`.',
        'Print `\\n` right after the inner column loop finishes.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 2 • STAGE 4: Matrix Addition C[i][j] = A[i][j] + B[i][j] (Page 11)
  // =========================================================================
  {
    id: 'c-u4-t2-s4',
    topicId: 'c-u4-t2',
    unitId: 'c-unit-4',
    courseId: 'c',
    stageNumber: 4,
    title: 'Matrix Addition (`C[i][j] = A[i][j] + B[i][j]`)',
    subtitle: 'Adding Two 3×3 Matrices Element-by-Element (FCP Page 11)',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Add Matching Lockers Across Two Identical Tables!',
        scenario:
          'Page 11 of FCP Unit-IV adds `A = {{1,2,3},{4,5,6},{7,8,9}}` and `B = {{9,8,7},{6,5,4},{3,2,1}}` cell by cell into `C[3][3]`, producing `10 10 10` on every single row!',
        hookQuestion: 'Can you add a `2×3` matrix directly with a `3×2` matrix?',
        missionGoal:
          'Implement 2D matrix addition cleanly and verify the same-dimensions rule.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-IV • Matrix Addition Program (Page 11)',
        definition:
          'Matrix addition adds corresponding elements at identical positions `(i, j)` from two same-dimension matrices: `C[i][j] = A[i][j] + B[i][j]`.',
        keyPoints: [
          'Precondition: Matrix A and Matrix B MUST have identical dimensions (RowsA == RowsB AND ColsA == ColsB).',
          'Formula inside nested loops: `c[i][j] = a[i][j] + b[i][j];`.'
        ]
      },
      learningObjectives: [
        'Trace cell-by-cell addition C[i][j] = A[i][j] + B[i][j].',
        'Verify dimension compatibility before adding (or subtracting) two matrices.'
      ],
      terminology: [
        { term: 'Element-Wise Matrix Addition', definition: 'Adding two identically sized matrices position by position: C[i][j] = A[i][j] + B[i][j].' }
      ],
      explanation: `Matrix addition is super intuitive: just stack Matrix A directly on top of Matrix B and add overlapping cells!
- \`A[0][0] (1) + B[0][0] (9) = C[0][0] (10)\`
- \`A[1][2] (6) + B[1][2] (4) = C[1][2] (10)\`
Remember: BOTH matrices must have the **exact same number of rows and columns**!`,
      realLifeExample:
        'Combining January sales table (`4 stores × 5 items`) with February sales table (`4 stores × 5 items`) into a 2-month total table!',
      visualDemo: {
        visualType: 'memory-boxes',
        title: 'Adding Row 0 of Page 11 Matrices',
        caption: 'Each [i][j] adds directly across.',
        steps: [
          { label: 'Col 0', detail: 'a[0][0](1) + b[0][0](9) = c[0][0](10)' },
          { label: 'Col 1', detail: 'a[0][1](2) + b[0][1](8) = c[0][1](10)' },
          { label: 'Col 2', detail: 'a[0][2](3) + b[0][2](7) = c[0][2](10)' }
        ]
      },
      gameConfig: {
        mode: 'predict-output',
        title: 'Matrix Addition Quick Check!',
        instructions: 'Compute C[i][j] = A[i][j] + B[i][j] accurately!',
        challenges: [
          {
            id: 'ma-1',
            prompt: 'Compute C[1][0] and C[0][1]:',
            code: 'int A[2][2] = {{2, 5}, {1, 8}};\nint B[2][2] = {{3, 4}, {9, 2}};\nprintf("%d %d", A[1][0]+B[1][0], A[0][1]+B[0][1]);',
            options: ['9 10', '10 9', '5 10', '10 10'],
            correctIndex: 1,
            explanation: 'C[1][0] = 1 + 9 = 10; C[0][1] = 5 + 4 = 9!'
          },
          {
            id: 'ma-2',
            prompt: 'Can you add a 2×3 matrix A and a 3×2 matrix B in math / C?',
            code: '// A[2][3] + B[3][2] -> valid?',
            options: ['Yes, result is 3×3', 'No! Dimensions must match identically (R1==R2 and C1==C2)', 'Yes, result is 2×2', 'Only if values are ints'],
            correctIndex: 1,
            explanation: 'Matrix addition/subtraction is ONLY defined when both matrices share the exact same rows and columns.'
          }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int a[3][3] = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};
    int b[3][3] = {{9, 8, 7}, {6, 5, 4}, {3, 2, 1}};
    int c[3][3];

    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 3; j++) {
            c[i][j] = a[i][j] + b[i][j];
            printf("%d ", c[i][j]);
        }
        printf("\\n");
    }
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'c[i][j] = a[i][j] + b[i][j];', explanation: 'Adds matching cell (i, j) from A and B into C.' }
      ],
      expectedOutput: '10 10 10 \n10 10 10 \n10 10 10 ',
      codingLab: {
        title: 'Compute 2×2 Matrix Subtraction (C = A - B)',
        challenge:
          'Subtract `B = {{1, 2}, {3, 4}}` from `A = {{10, 8}, {7, 5}}` (`C[i][j] = A[i][j] - B[i][j]`) and print both rows (`9 6 \\n4 1 `).',
        starterCode: `#include <stdio.h>

int main() {
    int A[2][2] = {{10, 8}, {7, 5}};
    int B[2][2] = {{1, 2}, {3, 4}};
    int C[2][2];

    // Nested loops computing C[i][j] = A[i][j] - B[i][j] and printing cleanly
    return 0;
}`,
        expectedOutput: '9 6 \n4 1 ',
        validationKeywords: ['for', 'A[i][j] - B[i][j]'],
        hints: [
          'for (int i=0; i<2; i++) { for (int j=0; j<2; j++) { C[i][j] = A[i][j] - B[i][j]; printf("%d ", C[i][j]); } printf("\\n"); }'
        ]
      },
      practiceQuestions: [
        {
          id: 'u4-t2-s4-q1',
          difficulty: 'Easy',
          question: 'Inside the nested loops for Matrix Addition, which formula computes cell `(i, j)` of `C`?',
          options: ['c[i][j] = a[i][j] + b[j][i];', 'c[i][j] = a[i][j] + b[i][j];', 'c[i][j] = a[j][i] * b[i][j];', 'c[i] = a[i] + b[i];'],
          correctIndex: 1,
          hint: 'Positions must match on both A and B.',
          explanation: 'Element-wise addition uses matching row i and col j on both matrices.'
        },
        {
          id: 'u4-t2-s4-q2',
          difficulty: 'Medium',
          question: 'When adding two 3×4 matrices A and B, how many total additions run?',
          options: ['7', '12', '36', '3'],
          correctIndex: 1,
          hint: 'One addition per matrix cell!',
          explanation: '3 × 4 = 12 elements, so the loop performs 12 additions.'
        },
        {
          id: 'u4-t2-s4-q3',
          difficulty: 'Difficult',
          question: 'In Page 11’s code, can we print `a[i][j] + b[i][j]` directly inside the first loop instead of using a second loop just to print `c`?',
          options: [
            'No, C forbids printing inside loops',
            'Yes — computing `c[i][j] = a[i][j] + b[i][j];` and printing immediately saves an extra nested pass!',
            'Only for 2×2 matrices',
            'Only if C is global'
          ],
          correctIndex: 1,
          hint: 'Once c[i][j] is computed, nothing later in addition changes c[i][j]!',
          explanation: 'Unlike matrix multiplication (which sums k inside each cell before printing), addition finishes cell (i, j) in one step so it can print right away!'
        }
      ],
      pointsToRemember: [
        'Matrix addition/subtraction requires exact same dimensions on both matrices.',
        'Formula: C[i][j] = A[i][j] + B[i][j].'
      ]
    }
  },

  // =========================================================================
  // TOPIC 2 • STAGE 5: Matrix Multiplication (Pages 12–13)
  // =========================================================================
  {
    id: 'c-u4-t2-s5',
    topicId: 'c-u4-t2',
    unitId: 'c-unit-4',
    courseId: 'c',
    stageNumber: 5,
    title: 'Matrix Multiplication (3 Nested Loops: i, j, k)',
    subtitle: 'Row × Column Dot Product `m[i][j] += a[i][k] * b[k][j]` (Pages 12–13)',
    passingScorePercent: 60,
    xpReward: 100,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Why Is Matrix Multiply NOT Just `a[i][j] * b[i][j]`?!',
        scenario:
          'Pages 12–13 of FCP Unit-IV multiply `A = [[2,3],[4,5]]` by `B = [[5,6],[7,8]]` — and get **`[[31, 36], [55, 64]]`**! How did `2,3` and `5,7` turn into `31`?! Because matrix multiplication takes Row `i` of A dot Column `j` of B!',
        hookQuestion: 'For cell `m[0][0]`, how do `2*5` and `3*7` combine to give `31`?!',
        missionGoal:
          'Trace all 3 nested loops (`i`, `j`, `k`) in matrix multiplication cleanly and never forget resetting `t = 0;` per cell!'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-IV • Matrix Multiplication Program (Pages 12–13)',
        definition:
          'To multiply Matrix A (r1 × c1) by Matrix B (r2 × c2), we require c1 == r2. Each result cell m[i][j] equals the sum of a[i][k] * b[k][j] across k = 0..c1 - 1, computed using 3 nested loops.',
        keyPoints: [
          'Dimension rule: `A(r1 × c1) * B(r2 × c2)` works ONLY if inner dims match (`c1 == r2`), yielding result `M(r1 × c2)`. (Note Page 12 assumes square `r×c`).',
          'Index pattern: `a[i][k] * b[k][j]` — notice `k` slides horizontally across Row `i` of A and vertically down Column `j` of B!',
          'CRITICAL BUG PREVENTED: Always reset `t = 0;` (or `m[i][j] = 0;`) inside the `(i, j)` loop BEFORE the `k` loop starts!'
        ]
      },
      learningObjectives: [
        'Hand-compute a 2×2 matrix product accurately using the row-by-column dot rule.',
        'Trace the 3 nested loops `(i, j, k)` and explain why `t = 0` resets per cell.'
      ],
      terminology: [
        { term: '3-Loop Dot Product', definition: 'Outer i (row of A), middle j (col of B), inner k (summing a[i][k] * b[k][j]).' },
        { term: 'Inner Dimension Match', definition: 'Cols of A must equal Rows of B (c1 == r2) so row length matches column length.' }
      ],
      explanation: `Watch how **Page 13's example** gets \`31\`:
- **\`A\`** = \`[[2, 3], [4, 5]]\` | **\`B\`** = \`[[5, 6], [7, 8]]\`
- For **\`m[0][0]\`** (Row \`0\` of A = \`[2, 3]\`, Col \`0\` of B = \`[5, 7]\`):
  - \`k = 0\`: \`a[0][0] * b[0][0] = 2 * 5 = 10\`
  - \`k = 1\`: \`a[0][1] * b[0][1]? NO -> a[0][1] * b[1][0] = 3 * 7 = 21\`!
  - Total: \`10 + 21\` = **\`31\`**!
- Always keep index order locked in your head: **\`a[i][k] * b[k][j]\`** (the shared \`k\` sits inside!).`,
      realLifeExample:
        '3D video games multiply 4×4 transformation matrices (`Rotation × Translation × Scale`) every single frame for every vertex!',
      visualDemo: {
        visualType: 'algorithm-trace',
        title: 'Computing All 4 Cells of [[2,3],[4,5]] × [[5,6],[7,8]]',
        caption: 'Row i of A pairs with Col j of B.',
        steps: [
          { label: 'm[0][0]', detail: '2*5 + 3*7 = 10 + 21 = 31' },
          { label: 'm[0][1]', detail: '2*6 + 3*8 = 12 + 24 = 36' },
          { label: 'm[1][0]', detail: '4*5 + 5*7 = 20 + 35 = 55' },
          { label: 'm[1][1]', detail: '4*6 + 5*8 = 24 + 40 = 64' }
        ]
      },
      gameConfig: {
        mode: 'sequence',
        title: 'Order the Exact 3 Nested Loops Inside Matrix Multiplication!',
        instructions: 'Drop the 4 steps in exact nesting order from outside in.',
        sequenceItems: [
          { id: 'mm1', label: '1. Outer loop `i = 0..r1-1` (select Row i of A)', detail: 'Picks target row.' },
          { id: 'mm2', label: '2. Middle loop `j = 0..c2-1`, set `t = 0;`', detail: 'Resets accumulator for cell (i, j)!' },
          { id: 'mm3', label: '3. Inner loop `k = 0..c1-1`: `t += a[i][k] * b[k][j];`', detail: 'Sums Row i × Col j products.' },
          { id: 'mm4', label: '4. Save `m[i][j] = t;` after k loop finishes', detail: 'Stores completed dot product.' }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int a[2][2] = {{2, 3}, {4, 5}};
    int b[2][2] = {{5, 6}, {7, 8}};
    int m[2][2];

    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < 2; j++) {
            int t = 0;
            for (int k = 0; k < 2; k++) {
                t += a[i][k] * b[k][j];
            }
            m[i][j] = t;
            printf("%d ", m[i][j]);
        }
        printf("\\n");
    }
    return 0;
}`,
      lineByLineExplanation: [
        { line: 'int t = 0;', explanation: 'Resets accumulator fresh for every (i, j) cell before k runs.' },
        { line: 't += a[i][k] * b[k][j];', explanation: 'Computes Page 13 dot products -> 31, 36 and 55, 64.' }
      ],
      expectedOutput: '31 36 \n55 64 ',
      codingLab: {
        title: 'Multiply 2×2 Matrix A by [[1,2],[3,4]]',
        challenge:
          'Complete the inner `k` loop multiplying `a = {{1, 2}, {3, 4}}` and `b = {{2, 0}, {1, 2}}` (`m[0][0] = 1*2 + 2*1 = 4`). Expected output: `4 4 \\n10 8 `. ',
        starterCode: `#include <stdio.h>

int main() {
    int a[2][2] = {{1, 2}, {3, 4}};
    int b[2][2] = {{2, 0}, {1, 2}};
    int m[2][2];

    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < 2; j++) {
            int t = 0;
            // Write k loop: t += a[i][k] * b[k][j];
            m[i][j] = t;
            printf("%d ", m[i][j]);
        }
        printf("\\n");
    }
    return 0;
}`,
        expectedOutput: '4 4 \n10 8 ',
        validationKeywords: ['for', 'a[i][k] * b[k][j]'],
        hints: [
          'for (int k = 0; k < 2; k++) { t += a[i][k] * b[k][j]; }'
        ]
      },
      practiceQuestions: [
        {
          id: 'u4-t2-s5-q1',
          difficulty: 'Easy',
          question: 'Which matrix dimension pair CAN be multiplied (`A × B`)?',
          options: ['A(2×3) and B(2×3)', 'A(2×3) and B(3×4)', 'A(3×2) and B(3×2)', 'A(4×2) and B(4×3)'],
          correctIndex: 1,
          hint: 'Cols of A must equal Rows of B!',
          explanation: 'A has 3 columns and B has 3 rows -> matching inner dimensions allow 2×4 product.'
        },
        {
          id: 'u4-t2-s5-q2',
          difficulty: 'Medium',
          question: 'What goes wrong if `int t = 0;` is declared BEFORE the `i` loop and NOT reset inside `(i, j)`?',
          options: [
            'Works accurately',
            'Previous cells’ sums leak into the next cells — making m[0][1] include 31 + 36 = 67!',
            'Compile Error',
            'Zeroes the whole matrix'
          ],
          correctIndex: 1,
          hint: 'Each cell (i, j) needs its OWN fresh sum starting from 0!',
          explanation: 'Without resetting t = 0 for each cell (i, j), totals accumulate across cells wrongly.'
        },
        {
          id: 'u4-t2-s5-q3',
          difficulty: 'Difficult',
          question: 'For multiplying A(2×3) by B(3×4), what is the exact upper limit of the inner `k` loop?',
          options: ['k < 2', 'k < 3 (the shared inner dimension!)', 'k < 4', 'k < 12'],
          correctIndex: 1,
          hint: 'k steps across Row i of A (width 3) and down Col j of B (height 3)!',
          explanation: 'The shared inner dimension (cols of A == rows of B == 3) sets k = 0..2.'
        }
      ],
      pointsToRemember: [
        'Multiply A(r1 × c1) and B(r2 × c2) only when c1 == r2.',
        'Inner loop accumulates `t += a[i][k] * b[k][j];` after resetting `t = 0;` per cell.'
      ]
    }
  },

  // =========================================================================
  // TOPIC 2 • STAGE 6: Topic 2 Lab — Matrix Transpose & Row Totals
  // =========================================================================
  {
    id: 'c-u4-t2-s6',
    topicId: 'c-u4-t2',
    unitId: 'c-unit-4',
    courseId: 'c',
    stageNumber: 6,
    title: 'Topic 2 Lab: Matrix Transpose & Row-Sum Analyzer',
    subtitle: 'Flipping Rows Into Columns (`T[j][i] = A[i][j]`) & Wrapping Up 2D Arrays',
    passingScorePercent: 60,
    xpReward: 120,
    published: true,
    createdAt: NOW,
    updatedAt: NOW,
    content: {
      storyIntro: {
        title: 'Flip a Spreadsheet Sideways in One Line!',
        scenario:
          'Turning every Row into a Column (`T[j][i] = A[i][j]`) is called the **Transpose** of a matrix! Notice how clean swapping `[i][j]` to `[j][i]` is when storing into a separate transposed matrix `T[COLS][ROWS]`!',
        hookQuestion: 'If matrix `A` has size `2 × 3`, what are the dimensions of its transpose `T`?!',
        missionGoal:
          'Compute Matrix Transpose (`T[j][i] = A[i][j]`) and row totals cleanly to wrap up 2D Arrays.'
      },
      textbookNotes: {
        sectionRef: 'FCP Unit-IV • 2D Matrix Applications (Pages 4–5, 10–13)',
        definition:
          'The transpose of a R × C matrix A is a C × R matrix T where rows and columns swap: `T[j][i] = A[i][j]`.',
        keyPoints: [
          'If A is `2 × 3`, its transpose T is `3 × 2`!',
          'Rule: `t[j][i] = a[i][j];` swaps row and column subscripts.'
        ]
      },
      learningObjectives: [
        'Compute transpose T[j][i] = A[i][j] for non-square (2×3 -> 3×2) matrices accurately.',
        'Calculate per-row totals using nested loops.'
      ],
      terminology: [
        { term: 'Matrix Transpose', definition: 'Matrix formed by swapping row i and column j: T[j][i] = A[i][j].' }
      ],
      explanation: `Watch what happens to a \`2 × 3\` matrix \`A\`:
- \`A\` (2 rows × 3 cols):
  Row 0: \`1 2 3\`
  Row 1: \`4 5 6\`
- **Transpose \`T[3][2]\`** (3 rows × 2 cols):
  Row 0: \`1 4\`
  Row 1: \`2 5\`
  Row 2: \`3 6\`
Because \`A[0][1] = 2\` moves to \`T[1][0] = 2\`!`,
      realLifeExample:
        'Rotating a camera photo 90° combines Matrix Transpose (`T[j][i] = img[i][j]`) with flipping row order!',
      visualDemo: {
        visualType: 'memory-boxes',
        title: 'Swapping Indexes: A[i][j] -> T[j][i]',
        caption: 'Row 0 becomes Column 0.',
        steps: [
          { label: 'A[0][0..2] = {1, 2, 3}', detail: 'Moves into T[0][0]=1, T[1][0]=2, T[2][0]=3.' },
          { label: 'A[1][0..2] = {4, 5, 6}', detail: 'Moves into T[0][1]=4, T[1][1]=5, T[2][1]=6.' }
        ]
      },
      gameConfig: {
        mode: 'predict-output',
        title: 'Predict Transpose Dimensions & Cells!',
        instructions: 'Remember T[j][i] = A[i][j] flips rows and columns!',
        challenges: [
          {
            id: 'tr-1',
            prompt: 'Given A[2][3] = {{10, 20, 30}, {40, 50, 60}}, what sits in Transpose T[2][1]?',
            code: 'T[j][i] = A[i][j];\nprintf("%d", T[2][1]);',
            options: ['30', '60', '20', '50'],
            correctIndex: 1,
            explanation: 'T[2][1] receives A[1][2], which is Row 1 Col 2 = 60!'
          },
          {
            id: 'tr-2',
            prompt: 'If A has 4 rows and 2 columns, what size must Transpose T have?',
            code: '// T = transpose(A[4][2])',
            options: ['4 × 2', '2 × 4', '4 × 4', '2 × 2'],
            correctIndex: 1,
            explanation: 'Transpose flips R × C into C × R -> 2 rows × 4 columns!'
          }
        ]
      },
      codeSnippet: `#include <stdio.h>

int main() {
    int a[2][3] = {{1, 2, 3}, {4, 5, 6}};
    int t[3][2];

    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < 3; j++) {
            t[j][i] = a[i][j];
        }
    }

    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 2; j++) printf("%d ", t[i][j]);
        printf("\\n");
    }
    return 0;
}`,
      lineByLineExplanation: [
        { line: 't[j][i] = a[i][j];', explanation: 'Flips row i / col j into col i / row j of transpose T[3][2].' }
      ],
      expectedOutput: '1 4 \n2 5 \n3 6 ',
      codingLab: {
        title: 'Compute Diagonal Trace Sum (Square 3×3) & Transpose Cell',
        challenge:
          'Given `int m[3][3] = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};`, sum main diagonal elements (`m[i][i]` = `1 + 5 + 9 = 15`) and store `t[2][0] = m[0][2]` (`3`). Print `Diag: 15 | T[2][0]: 3`.',
        starterCode: `#include <stdio.h>

int main() {
    int m[3][3] = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};
    int t[3][3];
    int diag = 0;

    // 1. Sum main diagonal m[i][i] for i = 0..2
    // 2. Fill transpose t[j][i] = m[i][j]

    printf("Diag: %d | T[2][0]: %d\\n", diag, t[2][0]);
    return 0;
}`,
        expectedOutput: 'Diag: 15 | T[2][0]: 3',
        validationKeywords: ['m[i][i]', 't[j][i] = m[i][j]'],
        hints: [
          'for (int i = 0; i < 3; i++) { diag += m[i][i]; for (int j = 0; j < 3; j++) t[j][i] = m[i][j]; }'
        ]
      },
      practiceQuestions: [
        {
          id: 'u4-t2-s6-q1',
          difficulty: 'Easy',
          question: 'Which assignment computes the transpose element for position `(i, j)` of A?',
          options: ['t[i][j] = a[i][j];', 't[j][i] = a[i][j];', 't[i][i] = a[j][j];', 't[j][j] = a[i][j];'],
          correctIndex: 1,
          hint: 'Swap row and column indexes on the left!',
          explanation: 't[j][i] = a[i][j] exchanges rows and columns cleanly.'
        },
        {
          id: 'u4-t2-s6-q2',
          difficulty: 'Medium',
          question: 'What happens if you try to transpose a 3×3 matrix IN PLACE with `for(i=0..2) for(j=0..2) swap(a[i][j], a[j][i]);`?',
          options: [
            'Works cleanly',
            'Swaps every off-diagonal pair TWICE, restoring the original un-transposed matrix! (Inner loop should run `j = i + 1`!)',
            'Compile Error',
            'Zeroes the diagonal'
          ],
          correctIndex: 1,
          hint: 'Swapping (0,1)<->(1,0) AND later (1,0)<->(0,1) undoes the swap!',
          explanation: 'In-place square transpose must iterate ONLY the upper triangle (`for (j = i + 1; j < N; j++)`).'
        },
        {
          id: 'u4-t2-s6-q3',
          difficulty: 'Difficult',
          question: 'When calculating row-by-row sums of `m[3][4]`, where should `int rowSum = 0;` be reset?',
          options: [
            'Above outer loop i',
            'Inside outer loop i (right before inner j loop starts!)',
            'Inside inner j loop',
            'After all loops'
          ],
          correctIndex: 1,
          hint: 'Each row needs its own fresh sum starting at 0!',
          explanation: 'Resetting `rowSum = 0` inside the outer loop computes each row’s total separately.'
        }
      ],
      pointsToRemember: [
        'Transpose T[j][i] = A[i][j] turns R × C into C × R.',
        'In-place square transpose swaps only upper triangle (j > i).'
      ]
    }
  }
];
