/**
 * 73. Set Matrix Zeroes
 * 
 * Algorithm: First Row & First Column as In-Place Markers
 * Time Complexity:  O(m * n) - Constant number of linear passes over the matrix.
 * Space Complexity: O(1)     - Only two boolean flags outside the matrix.
 * 
 * @param matrix - m x n integer matrix (modified in-place)
 */
function setZeroes(matrix: number[][]): void {
  const m: number = matrix.length;
  const n: number = matrix[0].length;

  let firstRowZero: boolean = false;
  let firstColZero: boolean = false;

  // Step 1: Record whether first row or first column originally contains a 0
  for (let c: number = 0; c < n; c++) {
    if (matrix[0][c] === 0) {
      firstRowZero = true;
      break;
    }
  }

  for (let r: number = 0; r < m; r++) {
    if (matrix[r][0] === 0) {
      firstColZero = true;
      break;
    }
  }

  // Step 2: Use row 0 and col 0 as marker arrays for the inner matrix
  for (let r: number = 1; r < m; r++) {
    for (let c: number = 1; c < n; c++) {
      if (matrix[r][c] === 0) {
        matrix[r][0] = 0;
        matrix[0][c] = 0;
      }
    }
  }

  // Step 3: Zero out inner cells based on markers
  for (let r: number = 1; r < m; r++) {
    for (let c: number = 1; c < n; c++) {
      if (matrix[r][0] === 0 || matrix[0][c] === 0) {
        matrix[r][c] = 0;
      }
    }
  }

  // Step 4: Finally update first row and first column if needed
  if (firstRowZero) {
    for (let c: number = 0; c < n; c++) {
      matrix[0][c] = 0;
    }
  }

  if (firstColZero) {
    for (let r: number = 0; r < m; r++) {
      matrix[r][0] = 0;
    }
  }
}

// ----------------- Test Runner / Verification -----------------
function runTests(): void {
  console.log("--- Running Tests for LeetCode 73: Set Matrix Zeroes ---\n");

  // Test 1: Zero in the middle
  const m1 = [
    [1, 1, 1],
    [1, 0, 1],
    [1, 1, 1],
  ];
  setZeroes(m1);
  console.log("Test 1:", JSON.stringify(m1), "| Expected: [[1,0,1],[0,0,0],[1,0,1]]");

  // Test 2: Zeros in first row
  const m2 = [
    [0, 1, 2, 0],
    [3, 4, 5, 2],
    [1, 3, 1, 5],
  ];
  setZeroes(m2);
  console.log("Test 2:", JSON.stringify(m2), "| Expected: [[0,0,0,0],[0,4,5,0],[0,3,1,0]]");

  // Test 3: Single row
  const m3 = [[1, 0, 3]];
  setZeroes(m3);
  console.log("Test 3:", JSON.stringify(m3), "| Expected: [[0,0,0]]");

  // Test 4: No zeros
  const m4 = [
    [1, 2],
    [3, 4],
  ];
  setZeroes(m4);
  console.log("Test 4:", JSON.stringify(m4), "| Expected: [[1,2],[3,4]]");
}

runTests();
