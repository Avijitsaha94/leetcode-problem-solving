/**
 * 54. Spiral Matrix
 * 
 * Algorithm: Four-Boundary Shrinking Simulation (top, bottom, left, right)
 * Time Complexity:  O(m * n) - Visits every cell in the matrix exactly once.
 * Space Complexity: O(1)     - Constant auxiliary space (excluding the output array).
 * 
 * @param matrix - m x n 2D grid of integers
 * @returns Array of elements in clockwise spiral order
 */
function spiralOrder(matrix: number[][]): number[] {
  const result: number[] = [];
  if (matrix.length === 0 || matrix[0].length === 0) return result;

  let top: number = 0;
  let bottom: number = matrix.length - 1;
  let left: number = 0;
  let right: number = matrix[0].length - 1;

  while (top <= bottom && left <= right) {
    // 1. Traverse top boundary: left -> right
    for (let c: number = left; c <= right; c++) {
      result.push(matrix[top][c]);
    }
    top++;

    // 2. Traverse right boundary: top -> bottom
    for (let r: number = top; r <= bottom; r++) {
      result.push(matrix[r][right]);
    }
    right--;

    // 3. Traverse bottom boundary: right -> left (only if a row still remains)
    if (top <= bottom) {
      for (let c: number = right; c >= left; c--) {
        result.push(matrix[bottom][c]);
      }
      bottom--;
    }

    // 4. Traverse left boundary: bottom -> top (only if a column still remains)
    if (left <= right) {
      for (let r: number = bottom; r >= top; r--) {
        result.push(matrix[r][left]);
      }
      left++;
    }
  }

  return result;
}

// ----------------- Test Runner / Verification -----------------
function runTests(): void {
  console.log("--- Running Tests for LeetCode 54: Spiral Matrix ---\n");

  // Test 1: 3x3 square matrix
  console.log("Test 1 (3x3):", spiralOrder([[1, 2, 3], [4, 5, 6], [7, 8, 9]]), "| Expected: [1,2,3,6,9,8,7,4,5]");

  // Test 2: 3x4 rectangular matrix
  console.log("Test 2 (3x4):", spiralOrder([[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]), "| Expected: [1,2,3,4,8,12,11,10,9,5,6,7]");

  // Test 3: Single row (1x4)
  console.log("Test 3 (1x4):", spiralOrder([[1, 2, 3, 4]]), "| Expected: [1,2,3,4]");

  // Test 4: Single column (4x1)
  console.log("Test 4 (4x1):", spiralOrder([[1], [2], [3], [4]]), "| Expected: [1,2,3,4]");

  // Test 5: 1x1 matrix
  console.log("Test 5 (1x1):", spiralOrder([[42]]), "| Expected: [42]");
}

runTests();
