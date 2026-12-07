/**
 * 36. Valid Sudoku
 * 
 * Algorithm: Single-Pass Hash Set Validation with 3x3 Sub-Box Mapping
 * Time Complexity:  O(1) - Always scans fixed 9x9 = 81 cells.
 * Space Complexity: O(1) - Fixed 27 sets holding at most 9 digits each.
 * 
 * @param board - 9x9 Sudoku grid with digits '1'-'9' and '.'
 * @returns true if filled cells satisfy all Sudoku rules, false otherwise
 */
function isValidSudoku(board: string[][]): boolean {
  const rows: Set<string>[] = Array.from({ length: 9 }, () => new Set<string>());
  const cols: Set<string>[] = Array.from({ length: 9 }, () => new Set<string>());
  const boxes: Set<string>[] = Array.from({ length: 9 }, () => new Set<string>());

  for (let r: number = 0; r < 9; r++) {
    for (let c: number = 0; c < 9; c++) {
      const val: string = board[r][c];
      if (val === ".") continue;

      // Map (r, c) into sub-box index 0..8
      const boxIndex: number = Math.floor(r / 3) * 3 + Math.floor(c / 3);

      // Check if digit already exists in current row, column, or 3x3 sub-box
      if (rows[r].has(val) || cols[c].has(val) || boxes[boxIndex].has(val)) {
        return false;
      }

      rows[r].add(val);
      cols[c].add(val);
      boxes[boxIndex].add(val);
    }
  }

  return true;
}

// ----------------- Test Runner / Verification -----------------
function runTests(): void {
  console.log("--- Running Tests for LeetCode 36: Valid Sudoku ---\n");

  const validBoard: string[][] = [
    ["5", "3", ".", ".", "7", ".", ".", ".", "."],
    ["6", ".", ".", "1", "9", "5", ".", ".", "."],
    [".", "9", "8", ".", ".", ".", ".", "6", "."],
    ["8", ".", ".", ".", "6", ".", ".", ".", "3"],
    ["4", ".", ".", "8", ".", "3", ".", ".", "1"],
    ["7", ".", ".", ".", "2", ".", ".", ".", "6"],
    [".", "6", ".", ".", ".", ".", "2", "8", "."],
    [".", ".", ".", "4", "1", "9", ".", ".", "5"],
    [".", ".", ".", ".", "8", ".", ".", "7", "9"],
  ];

  // Test 1: Valid board
  console.log("Test 1 (Valid Board):", isValidSudoku(validBoard), "| Expected: true");

  // Test 2: Duplicate in top-left 3x3 box and column 0
  const invalidBoxBoard = validBoard.map((row) => [...row]);
  invalidBoxBoard[0][0] = "8";
  console.log("Test 2 (Invalid Box/Col):", isValidSudoku(invalidBoxBoard), "| Expected: false");

  // Test 3: Duplicate in same row
  const invalidRowBoard = validBoard.map((row) => [...row]);
  invalidRowBoard[0][2] = "5";
  console.log("Test 3 (Invalid Row):", isValidSudoku(invalidRowBoard), "| Expected: false");

  // Test 4: Completely empty board
  const emptyBoard: string[][] = Array.from({ length: 9 }, () => Array(9).fill("."));
  console.log("Test 4 (Empty Board):", isValidSudoku(emptyBoard), "| Expected: true");
}

runTests();
