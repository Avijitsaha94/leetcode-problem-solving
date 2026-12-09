/**
 * 452. Minimum Number of Arrows to Burst Balloons
 * 
 * Algorithm: Greedy Interval Scheduling (Sort by End Coordinate)
 * Time Complexity:  O(n log n) - Dominated by sorting the intervals.
 * Space Complexity: O(1)       - Auxiliary variables (excluding sort stack).
 * 
 * @param points - Array of [x_start, x_end] balloon diameters
 * @returns Minimum number of vertical arrows required to burst all balloons
 */
function findMinArrowShots(points: number[][]): number {
  if (points.length === 0) return 0;

  // Sort balloons by their ending coordinate ascending
  points.sort((a, b) => a[1] - b[1]);

  let arrows: number = 1;
  // Shoot the first arrow as far right as possible without missing the first balloon
  let arrowPos: number = points[0][1];

  for (let i: number = 1; i < points.length; i++) {
    // If the next balloon starts strictly after our current arrow position,
    // we need a new arrow placed at this balloon's right boundary
    if (points[i][0] > arrowPos) {
      arrows++;
      arrowPos = points[i][1];
    }
  }

  return arrows;
}

// ----------------- Test Runner / Verification -----------------
function runTests(): void {
  console.log("--- Running Tests for LeetCode 452: Minimum Number of Arrows to Burst Balloons ---\n");

  // Test 1
  console.log("Test 1:", findMinArrowShots([[10, 16], [2, 8], [1, 6], [7, 12]]), "| Expected: 2");

  // Test 2: No overlaps
  console.log("Test 2:", findMinArrowShots([[1, 2], [3, 4], [5, 6], [7, 8]]), "| Expected: 4");

  // Test 3: Touching boundaries count as overlap
  console.log("Test 3:", findMinArrowShots([[1, 2], [2, 3], [3, 4], [4, 5]]), "| Expected: 2");

  // Test 4: Single balloon
  console.log("Test 4:", findMinArrowShots([[1, 10]]), "| Expected: 1");

  // Test 5: Large 32-bit signed integer range
  console.log("Test 5:", findMinArrowShots([[-2147483646, -2147483645], [2147483646, 2147483647]]), "| Expected: 2");
}

runTests();
