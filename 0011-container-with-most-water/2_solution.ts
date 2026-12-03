/**
 * 11. Container With Most Water
 * 
 * Algorithm: Greedy Two Pointers (Shrink from the Shorter Wall)
 * Time Complexity:  O(n) - Single pass from both ends toward the middle.
 * Space Complexity: O(1) - Constant auxiliary space.
 * 
 * @param height - Array of vertical line heights
 * @returns Maximum water area achievable
 */
function maxArea(height: number[]): number {
  let left: number = 0;
  let right: number = height.length - 1;
  let maxWater: number = 0;

  while (left < right) {
    const width: number = right - left;
    const boundedHeight: number = Math.min(height[left], height[right]);
    const currentWater: number = width * boundedHeight;

    if (currentWater > maxWater) {
      maxWater = currentWater;
    }

    // Move the shorter wall inward since keeping it can never increase the area
    if (height[left] < height[right]) {
      left++;
    } else {
      right--;
    }
  }

  return maxWater;
}

// ----------------- Test Runner / Verification -----------------
function runTests(): void {
  console.log("--- Running Tests for LeetCode 11: Container With Most Water ---\n");

  // Test 1: Standard elevation bars
  console.log("Test 1:", maxArea([1, 8, 6, 2, 5, 4, 8, 3, 7]), "| Expected: 49");

  // Test 2: Minimum size
  console.log("Test 2:", maxArea([1, 1]), "| Expected: 1");

  // Test 3: Symmetric peaks
  console.log("Test 3:", maxArea([4, 3, 2, 1, 4]), "| Expected: 16");

  // Test 4: Taller lines in the middle
  console.log("Test 4:", maxArea([1, 2, 100, 100, 2, 1]), "| Expected: 100");
}

runTests();
