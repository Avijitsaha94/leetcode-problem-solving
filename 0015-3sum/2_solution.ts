/**
 * 15. 3Sum
 * 
 * Algorithm: Sorting + Fixed Anchor + Two Sum II (Two Pointers with Duplicate Skipping)
 * Time Complexity:  O(n^2) - Sorting O(n log n) + O(n) anchor loop * O(n) two-pointer scan.
 * Space Complexity: O(1)   - Auxiliary space (excluding output array and sort stack).
 * 
 * @param nums - Array of integers
 * @returns All unique triplets summing to 0
 */
function threeSum(nums: number[]): number[][] {
  const result: number[][] = [];
  const n: number = nums.length;
  if (n < 3) return result;

  // Step 1: Sort ascending to enable Two Pointers and duplicate skipping
  nums.sort((a, b) => a - b);

  for (let i: number = 0; i < n - 2; i++) {
    // Early exit: if the smallest number is > 0, no triplet can sum to 0
    if (nums[i] > 0) break;

    // Skip duplicate anchor values
    if (i > 0 && nums[i] === nums[i - 1]) continue;

    let left: number = i + 1;
    let right: number = n - 1;

    // Step 2: Solve Two Sum II on the remaining sorted subarray
    while (left < right) {
      const sum: number = nums[i] + nums[left] + nums[right];

      if (sum === 0) {
        result.push([nums[i], nums[left], nums[right]]);

        // Skip duplicates for left and right pointers
        while (left < right && nums[left] === nums[left + 1]) left++;
        while (left < right && nums[right] === nums[right - 1]) right--;

        left++;
        right--;
      } else if (sum < 0) {
        left++;
      } else {
        right--;
      }
    }
  }

  return result;
}

// ----------------- Test Runner / Verification -----------------
function runTests(): void {
  console.log("--- Running Tests for LeetCode 15: 3Sum ---\n");

  // Test 1: Multiple triplets with duplicates in input
  console.log("Test 1:", JSON.stringify(threeSum([-1, 0, 1, 2, -1, -4])), "| Expected: [[-1,-1,2],[-1,0,1]]");

  // Test 2: No valid triplet
  console.log("Test 2:", JSON.stringify(threeSum([0, 1, 1])), "| Expected: []");

  // Test 3: All zeros
  console.log("Test 3:", JSON.stringify(threeSum([0, 0, 0])), "| Expected: [[0,0,0]]");

  // Test 4: Multiple duplicates of zeros
  console.log("Test 4:", JSON.stringify(threeSum([0, 0, 0, 0])), "| Expected: [[0,0,0]]");

  // Test 5: Positive numbers only (early exit)
  console.log("Test 5:", JSON.stringify(threeSum([1, 2, 3, 4])), "| Expected: []");
}

runTests();
