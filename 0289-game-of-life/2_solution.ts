/**
 * 289. Game of Life
 * 
 * Algorithm: In-Place State Encoding (-1: Live->Dead, 2: Dead->Live)
 * Time Complexity:  O(m * n) - Each cell inspects up to 8 neighbors in Pass 1, then decodes in Pass 2.
 * Space Complexity: O(1)     - Strictly in-place without cloning the board.
 * 
 * @param board - m x n matrix of 0s and 1s (modified in-place)
 */
function gameOfLife(board: number[][]): void {
  const rows: number = board.length;
  const cols: number = board[0].length;

  // 8 neighbor direction offsets (horizontal, vertical, diagonal)
  const directions: [number, number][] = [
    [-1, -1], [-1, 0], [-1, 1],
    [0, -1],           [0, 1],
    [1, -1],  [1, 0],  [1, 1],
  ];

  // Pass 1: Determine transitions using temporary codes:
  //  1 ->  1 (stayed live)
  // -1 ->  was 1 (live), becomes 0 (dead)
  //  0 ->  0 (stayed dead)
  //  2 ->  was 0 (dead), becomes 1 (live)
  for (let r: number = 0; r < rows; r++) {
    for (let c: number = 0; c < cols; c++) {
      let liveNeighbors: number = 0;

      for (const [dr, dc] of directions) {
        const nr: number = r + dr;
        const nc: number = c + dc;

        if (
          nr >= 0 &&
          nr < rows &&
          nc >= 0 &&
          nc < cols &&
          Math.abs(board[nr][nc]) === 1
        ) {
          liveNeighbors++;
        }
      }

      // Rule 1 & Rule 3: Live cell dies
      if (board[r][c] === 1 && (liveNeighbors < 2 || liveNeighbors > 3)) {
        board[r][c] = -1;
      }

      // Rule 4: Dead cell becomes live
      if (board[r][c] === 0 && liveNeighbors === 3) {
        board[r][c] = 2;
      }
    }
  }

  // Pass 2: Decode temporary states back into final 0s and 1s
  for (let r: number = 0; r < rows; r++) {
    for (let c: number = 0; c < cols; c++) {
      board[r][c] = board[r][c] > 0 ? 1 : 0;
    }
  }
}

// ----------------- Test Runner / Verification -----------------
function runTests(): void {
  console.log("--- Running Tests for LeetCode 289: Game of Life ---\n");

  // Test 1
  const b1 = [
    [0, 1, 0],
    [0, 0, 1],
    [1, 1, 1],
    [0, 0, 0],
  ];
  gameOfLife(b1);
  console.log("Test 1:", JSON.stringify(b1), "| Expected: [[0,0,0],[1,0,1],[0,1,1],[0,1,0]]");

  // Test 2
  const b2 = [
    [1, 1],
    [1, 0],
  ];
  gameOfLife(b2);
  console.log("Test 2:", JSON.stringify(b2), "| Expected: [[1,1],[1,1]]");

  // Test 3: Single live cell (under-population)
  const b3 = [[1]];
  gameOfLife(b3);
  console.log("Test 3:", JSON.stringify(b3), "| Expected: [[0]]");
}

runTests();
