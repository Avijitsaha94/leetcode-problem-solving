/**
 * 56. Merge Intervals
 * 
 * Algorithm: Sort by Start Time + Greedy Linear Merge
 * Time Complexity:  O(n log n) - Dominated by sorting the intervals.
 * Space Complexity: O(n)       - Stores the merged output list (plus sort stack).
 * 
 * @param intervals - Array of [start, end] pairs (possibly unsorted)
 * @returns Array of merged non-overlapping intervals
 */
function merge(intervals: number[][]): number[][] {
  if (intervals.length <= 1) return intervals;

  // Step 1: Sort intervals by their start time ascending
  intervals.sort((a, b) => a[0] - b[0]);

  const merged: number[][] = [[...intervals[0]]];

  // Step 2: Scan once and either merge with the last interval or append as new
  for (let i: number = 1; i < intervals.length; i++) {
    const current: number[] = intervals[i];
    const lastMerged: number[] = merged[merged.length - 1];

    // Overlap occurs if current interval starts on or before lastMerged ends
    if (current[0] <= lastMerged[1]) {
      // Take max end in case current interval is completely inside lastMerged (e.g., [1,4] & [2,3])
      lastMerged[1] = Math.max(lastMerged[1], current[1]);
    } else {
      merged.push([...current]);
    }
  }

  return merged;
}

// ----------------- Test Runner / Verification -----------------
function runTests(): void {
  console.log("--- Running Tests for LeetCode 56: Merge Intervals ---\n");

  // Test 1: Standard overlapping intervals
  console.log("Test 1:", JSON.stringify(merge([[1, 3], [2, 6], [8, 10], [15, 18]])), "| Expected: [[1,6],[8,10],[15,18]]");

  // Test 2: Touching endpoints
  console.log("Test 2:", JSON.stringify(merge([[1, 4], [4, 5]])), "| Expected: [[1,5]]");

  // Test 3: Unsorted intervals
  console.log("Test 3:", JSON.stringify(merge([[4, 7], [1, 4]])), "| Expected: [[1,7]]");

  // Test 4: Completely contained interval ([2,3] inside [1,4])
  console.log("Test 4:", JSON.stringify(merge([[1, 4], [2, 3]])), "| Expected: [[1,4]]");

  // Test 5: Single interval
  console.log("Test 5:", JSON.stringify(merge([[5, 10]])), "| Expected: [[5,10]]");
}

runTests();
