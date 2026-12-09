/**
 * 228. Summary Ranges
 * 
 * Algorithm: Two-Pointer / Inner Streak Grouping
 * Time Complexity:  O(n) - Each element is visited exactly once.
 * Space Complexity: O(1) - Constant auxiliary space (excluding the output array).
 * 
 * @param nums - Sorted array of unique integers
 * @returns Formatted list of minimal sorted ranges
 */
function summaryRanges(nums: number[]): string[] {
  const ranges: string[] = [];
  let i: number = 0;

  while (i < nums.length) {
    const start: number = nums[i];

    // Extend current range while the next element is consecutive (diff === 1)
    while (i + 1 < nums.length && nums[i] + 1 === nums[i + 1]) {
      i++;
    }

    const end: number = nums[i];
    if (start === end) {
      ranges.push(`${start}`);
    } else {
      ranges.push(`${start}->${end}`);
    }

    i++;
  }

  return ranges;
}

// ----------------- Test Runner / Verification -----------------
function runTests(): void {
  console.log("--- Running Tests for LeetCode 228: Summary Ranges ---\n");

  // Test 1
  console.log("Test 1:", JSON.stringify(summaryRanges([0, 1, 2, 4, 5, 7])), '| Expected: ["0->2","4->5","7"]');

  // Test 2
  console.log("Test 2:", JSON.stringify(summaryRanges([0, 2, 3, 4, 6, 8, 9])), '| Expected: ["0","2->4","6","8->9"]');

  // Test 3: Empty array
  console.log("Test 3:", JSON.stringify(summaryRanges([])), "| Expected: []");

  // Test 4: Single element
  console.log("Test 4:", JSON.stringify(summaryRanges([-1])), '| Expected: ["-1"]');

  // Test 5: Negative consecutive range
  console.log("Test 5:", JSON.stringify(summaryRanges([-5, -4, -3, 0, 2])), '| Expected: ["-5->-3","0","2"]');
}

runTests();
