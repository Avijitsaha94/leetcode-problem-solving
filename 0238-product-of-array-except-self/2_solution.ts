/**
 * 238. Product of Array Except Self
 * 
 * Algorithm: Prefix and Suffix Products in O(1) Auxiliary Space
 * Time Complexity:  O(n) - Two passes over the array.
 * Space Complexity: O(1) - Modifies result array directly without auxiliary arrays.
 * 
 * @param nums - Array of integers
 * @returns Array where each element is product of all other elements
 */
function productExceptSelf(nums: number[]): number[] {
  const n: number = nums.length;
  const answer: number[] = new Array(n);

  // Step 1: Calculate prefix products directly into answer array
  // answer[i] stores the product of all elements to the left of index i
  answer[0] = 1;
  for (let i: number = 1; i < n; i++) {
    answer[i] = answer[i - 1] * nums[i - 1];
  }

  // Step 2: Multiply by suffix products moving from right to left
  // suffix stores the running product of all elements to the right of current index
  let suffix: number = 1;
  for (let i: number = n - 1; i >= 0; i--) {
    const val = answer[i] * suffix;
    answer[i] = val === 0 ? 0 : val;
    suffix *= nums[i];
  }

  return answer;
}

// ----------------- Test Runner / Verification -----------------
function runTests(): void {
  console.log("--- Running Tests for LeetCode 238: Product of Array Except Self ---\n");

  // Test 1: Standard positive numbers
  const nums1 = [1, 2, 3, 4];
  console.log("Test 1 Result:", productExceptSelf(nums1), "| Expected: [24, 12, 8, 6]");

  // Test 2: Contains zero
  const nums2 = [-1, 1, 0, -3, 3];
  console.log("Test 2 Result:", productExceptSelf(nums2), "| Expected: [0, 0, 9, 0, 0]");

  // Test 3: Two elements
  const nums3 = [5, 2];
  console.log("Test 3 Result:", productExceptSelf(nums3), "| Expected: [2, 5]");

  // Test 4: Multiple zeros
  const nums4 = [0, 4, 0];
  console.log("Test 4 Result:", productExceptSelf(nums4), "| Expected: [0, 0, 0]");
}

runTests();
