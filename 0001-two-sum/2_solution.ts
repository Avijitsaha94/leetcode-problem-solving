/**
 * 1. Two Sum
 * 
 * Algorithm: Single-Pass Hash Map (Complement Lookup)
 * Time Complexity:  O(n) - Single pass through nums with O(1) average Map lookups.
 * Space Complexity: O(n) - Stores visited numbers and their indices in a Map.
 * 
 * @param nums   - Array of integers (unsorted)
 * @param target - Target sum
 * @returns Indices [i, j] of the two numbers adding up to target
 */
function twoSum(nums: number[], target: number): number[] {
  // Maps value -> its index in nums
  const seen = new Map<number, number>();

  for (let i: number = 0; i < nums.length; i++) {
    const complement: number = target - nums[i];

    // Check BEFORE inserting nums[i] so we never use the same element twice
    if (seen.has(complement)) {
      return [seen.get(complement)!, i];
    }

    seen.set(nums[i], i);
  }

  return [];
}

// ----------------- Test Runner / Verification -----------------
function runTests(): void {
  console.log("--- Running Tests for LeetCode 1: Two Sum ---\n");

  // Test 1
  console.log("Test 1:", twoSum([2, 7, 11, 15], 9), "| Expected: [0, 1]");

  // Test 2: Self-complement trap (3 + 3 = 6)
  console.log("Test 2:", twoSum([3, 2, 4], 6), "| Expected: [1, 2]");

  // Test 3: Duplicate values forming target
  console.log("Test 3:", twoSum([3, 3], 6), "| Expected: [0, 1]");

  // Test 4: Negative numbers
  console.log("Test 4:", twoSum([-3, 4, 3, 90], 0), "| Expected: [0, 2]");
}

runTests();
