/**
 * 48. Rotate Image
 * 
 * Algorithm: Transpose + Reverse Each Row (In-Place 90° Clockwise Rotation)
 * Time Complexity:  O(n^2) - Every element is swapped at most twice.
 * Space Complexity: O(1)   - Strictly in-place without allocating a second matrix.
 * 
 * @param matrix - n x n 2D matrix (modified in-place)
 */
function rotate(matrix: number[][]): void {
  const n: number = matrix.length;

  // Step 1: Transpose the matrix (reflect across main diagonal: swap [i][j] with [j][i])
  for (let i: number = 0; i < n; i++) {
    for (let j: number = i + 1; j < n; j++) {
      const temp: number = matrix[i][j];
      matrix[i][j] = matrix[j][i];
      matrix[j][i] = temp;
    }
  }

  // Step 2: Reverse each row in-place using two pointers
  for (let i: number = 0; i < n; i++) {
    let left: number = 0;
    let right: number = n - 1;
    while (left < right) {
      const temp: number = matrix[i][left];
      matrix[i][left] = matrix[i][right];
      matrix[i][right] = temp;
      left++;
      right--;
    }
  }
}

// ----------------- Test Runner / Verification -----------------
function runTests(): void {
  console.log("--- Running Tests for LeetCode 48: Rotate Image ---\n");

  // Test 1: 3x3 matrix
  const m1 = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
  ];
  rotate(m1);
  console.log("Test 1 (3x3):", JSON.stringify(m1), "| Expected: [[7,4,1],[8,5,2],[9,6,3]]");

  // Test 2: 4x4 matrix
  const m2 = [
    [5, 1, 9, 11],
    [2, 4, 8, 10],
    [13, 3, 6, 7],
    [15, 14, 12, 16],
  ];
  rotate(m2);
  console.log(
    "Test 2 (4x4):",
    JSON.stringify(m2),
    "| Expected: [[15,13,2,5],[14,3,4,1],[12,6,8,9],[16,7,10,11]]"
  );

  // Test 3: 1x1 matrix
  const m3 = [[1]];
  rotate(m3);
  console.log("Test 3 (1x1):", JSON.stringify(m3), "| Expected: [[1]]");
}

runTests();
