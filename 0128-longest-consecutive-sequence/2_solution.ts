/**
 * 128. Longest Consecutive Sequence
 * 
 * Algorithm: Hash Set + Sequence-Start Detection (!numSet.has(num - 1))
 * Time Complexity:  O(n) - Each element is visited at most twice (outer set loop + inner chain expansion).
 * Space Complexity: O(n) - Hash Set storing all unique numbers.
 * 
 * @param nums - Unsorted array of integers
 * @returns Length of the longest consecutive sequence
 */
function longestConsecutive(nums: number[]): number {
  if (nums.length === 0) return 0;

  const numSet = new Set<number>(nums);
  let longest: number = 0;

  // Iterate over numSet (not nums) to automatically skip duplicate entries
  for (const num of numSet) {
    // Only begin counting when `num` is the true start of a sequence (num - 1 is absent)
    if (!numSet.has(num - 1)) {
      let current: number = num;
      let currentStreak: number = 1;

      while (numSet.has(current + 1)) {
        current++;
        currentStreak++;
      }

      if (currentStreak > longest) {
        longest = currentStreak;
      }
    }
  }

  return longest;
}

// ----------------- Test Runner / Verification -----------------
function runTests(): void {
  console.log("--- Running Tests for LeetCode 128: Longest Consecutive Sequence ---\n");

  // Test 1: Standard unsorted array
  console.log("Test 1:", longestConsecutive([100, 4, 200, 1, 3, 2]), "| Expected: 4");

  // Test 2: Sequence with duplicates
  console.log("Test 2:", longestConsecutive([0, 3, 7, 2, 5, 8, 4, 6, 0, 1]), "| Expected: 9");

  // Test 3: Small sequence with duplicate
  console.log("Test 3:", longestConsecutive([1, 0, 1, 2]), "| Expected: 3");

  // Test 4: Empty array
  console.log("Test 4:", longestConsecutive([]), "| Expected: 0");

  // Test 5: Negative consecutive numbers
  console.log("Test 5:", longestConsecutive([-3, -1, -2, 10]), "| Expected: 3");
}

runTests();
