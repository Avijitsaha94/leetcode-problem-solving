/**
 * 209. Minimum Size Subarray Sum
 * 
 * Algorithm: Variable-Size Sliding Window
 * Time Complexity:  O(n) - Each element is added once (right) and removed at most once (left).
 * Space Complexity: O(1) - Constant auxiliary space.
 * 
 * @param target - Positive target sum
 * @param nums   - Array of positive integers
 * @returns Minimal length of a contiguous subarray with sum >= target, or 0 if none exists
 */
function minSubArrayLen(target: number, nums: number[]): number {
  let left: number = 0;
  let windowSum: number = 0;
  let minLength: number = Infinity;

  for (let right: number = 0; right < nums.length; right++) {
    // Expand the window by including nums[right]
    windowSum += nums[right];

    // Shrink the window from the left as much as possible while sum >= target
    while (windowSum >= target) {
      minLength = Math.min(minLength, right - left + 1);
      windowSum -= nums[left];
      left++;
    }
  }

  return minLength === Infinity ? 0 : minLength;
}

// ----------------- Test Runner / Verification -----------------
function runTests(): void {
  console.log("--- Running Tests for LeetCode 209: Minimum Size Subarray Sum ---\n");

  // Test 1: Standard minimal window
  console.log("Test 1:", minSubArrayLen(7, [2, 3, 1, 2, 4, 3]), "| Expected: 2");

  // Test 2: Single element satisfies target
  console.log("Test 2:", minSubArrayLen(4, [1, 4, 4]), "| Expected: 1");

  // Test 3: Total sum less than target
  console.log("Test 3:", minSubArrayLen(11, [1, 1, 1, 1, 1, 1, 1, 1]), "| Expected: 0");

  // Test 4: Exact full array needed
  console.log("Test 4:", minSubArrayLen(15, [1, 2, 3, 4, 5]), "| Expected: 5");

  // Test 5: Minimal subarray at the very end
  console.log("Test 5:", minSubArrayLen(7, [1, 1, 1, 1, 7]), "| Expected: 1");
}

runTests();
