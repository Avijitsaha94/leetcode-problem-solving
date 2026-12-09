/**
 * 219. Contains Duplicate II
 * 
 * Algorithm: Fixed-Size Sliding Window with Hash Set
 * Time Complexity:  O(n)          - Single pass through nums with O(1) Set operations.
 * Space Complexity: O(min(n, k))  - Set never stores more than k elements at once.
 * 
 * @param nums - Array of integers
 * @param k    - Maximum allowed index distance between duplicates
 * @returns true if a duplicate exists within distance k, false otherwise
 */
function containsNearbyDuplicate(nums: number[], k: number): boolean {
  const window = new Set<number>();

  for (let i: number = 0; i < nums.length; i++) {
    // If current number is already inside the last k elements, distance <= k
    if (window.has(nums[i])) {
      return true;
    }

    window.add(nums[i]);

    // Keep the sliding window bounded to at most k elements
    if (window.size > k) {
      window.delete(nums[i - k]);
    }
  }

  return false;
}

// ----------------- Test Runner / Verification -----------------
function runTests(): void {
  console.log("--- Running Tests for LeetCode 219: Contains Duplicate II ---\n");

  // Test 1
  console.log("Test 1 ([1,2,3,1], k=3):", containsNearbyDuplicate([1, 2, 3, 1], 3), "| Expected: true");

  // Test 2
  console.log("Test 2 ([1,0,1,1], k=1):", containsNearbyDuplicate([1, 0, 1, 1], 1), "| Expected: true");

  // Test 3
  console.log("Test 3 ([1,2,3,1,2,3], k=2):", containsNearbyDuplicate([1, 2, 3, 1, 2, 3], 2), "| Expected: false");

  // Test 4: k = 0 (distinct indices cannot have distance 0)
  console.log("Test 4 ([1,1], k=0):", containsNearbyDuplicate([1, 1], 0), "| Expected: false");

  // Test 5: k larger than array length
  console.log("Test 5 ([99, 99], k=5):", containsNearbyDuplicate([99, 99], 5), "| Expected: true");
}

runTests();
