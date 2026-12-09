/**
 * 57. Insert Interval
 * 
 * Algorithm: Three-Phase Linear Sweep (Before, Merge Overlaps, After)
 * Time Complexity:  O(n) - Single linear pass (leverages pre-sorted input, no sorting needed).
 * Space Complexity: O(n) - Stores the output list of intervals.
 * 
 * @param intervals   - Pre-sorted, non-overlapping list of [start, end] pairs
 * @param newInterval - New [start, end] interval to insert and merge
 * @returns Updated sorted list of non-overlapping intervals
 */
function insert(intervals: number[][], newInterval: number[]): number[][] {
  const result: number[][] = [];
  const n: number = intervals.length;
  let i: number = 0;

  // Copy newInterval so we don't mutate the caller's input array
  const merged: number[] = [newInterval[0], newInterval[1]];

  // Phase 1: Add all intervals that end strictly before `merged` starts
  while (i < n && intervals[i][1] < merged[0]) {
    result.push(intervals[i]);
    i++;
  }

  // Phase 2: Merge all overlapping intervals into `merged`
  while (i < n && intervals[i][0] <= merged[1]) {
    merged[0] = Math.min(merged[0], intervals[i][0]);
    merged[1] = Math.max(merged[1], intervals[i][1]);
    i++;
  }
  result.push(merged);

  // Phase 3: Add all remaining intervals that start strictly after `merged` ends
  while (i < n) {
    result.push(intervals[i]);
    i++;
  }

  return result;
}

// ----------------- Test Runner / Verification -----------------
function runTests(): void {
  console.log("--- Running Tests for LeetCode 57: Insert Interval ---\n");

  // Test 1: Merges with first interval
  console.log("Test 1:", JSON.stringify(insert([[1, 3], [6, 9]], [2, 5])), "| Expected: [[1,5],[6,9]]");

  // Test 2: Merges across multiple intervals
  console.log("Test 2:", JSON.stringify(insert([[1, 2], [3, 5], [6, 7], [8, 10], [12, 16]], [4, 8])), "| Expected: [[1,2],[3,10],[12,16]]");

  // Test 3: Empty intervals array
  console.log("Test 3:", JSON.stringify(insert([], [5, 7])), "| Expected: [[5,7]]");

  // Test 4: No overlap (insert strictly at the beginning)
  console.log("Test 4:", JSON.stringify(insert([[3, 5], [8, 10]], [1, 2])), "| Expected: [[1,2],[3,5],[8,10]]");

  // Test 5: No overlap (insert strictly in the middle)
  console.log("Test 5:", JSON.stringify(insert([[1, 2], [8, 10]], [4, 6])), "| Expected: [[1,2],[4,6],[8,10]]");
}

runTests();
