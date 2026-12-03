/**
 * 167. Two Sum II - Input Array Is Sorted
 * 
 * Algorithm: Opposite-End Two Pointers (Sorted Array)
 * Time Complexity:  O(n) - Single pass converging from both ends.
 * Space Complexity: O(1) - Constant auxiliary space.
 * 
 * @param numbers - 1-indexed sorted array of integers
 * @param target  - Target sum
 * @returns 1-indexed positions [index1, index2] of the two numbers
 */
function twoSum(numbers: number[], target: number): number[] {
  let left: number = 0;
  let right: number = numbers.length - 1;

  while (left < right) {
    const sum: number = numbers[left] + numbers[right];

    if (sum === target) {
      // Return 1-indexed positions as required by the problem
      return [left + 1, right + 1];
    } else if (sum < target) {
      // Sum is too small -> move left pointer right to increase sum
      left++;
    } else {
      // Sum is too large -> move right pointer left to decrease sum
      right--;
    }
  }

  return [];
}

// ----------------- Test Runner / Verification -----------------
function runTests(): void {
  console.log("--- Running Tests for LeetCode 167: Two Sum II ---\n");

  // Test 1
  console.log("Test 1:", twoSum([2, 7, 11, 15], 9), "| Expected: [1, 2]");

  // Test 2
  console.log("Test 2:", twoSum([2, 3, 4], 6), "| Expected: [1, 3]");

  // Test 3: Negative numbers
  console.log("Test 3:", twoSum([-1, 0], -1), "| Expected: [1, 2]");

  // Test 4: Duplicate values forming target
  console.log("Test 4:", twoSum([1, 3, 3, 7], 6), "| Expected: [2, 3]");
}

runTests();
