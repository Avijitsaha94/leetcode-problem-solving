/**
 * 42. Trapping Rain Water
 * 
 * Algorithm: Two Pointers (Left & Right Max Boundary Tracking)
 * Time Complexity:  O(n) - Single pass from both ends toward the middle.
 * Space Complexity: O(1) - Constant auxiliary space.
 * 
 * @param height - Array of non-negative integers representing bar heights
 * @returns Total units of rainwater trapped
 */
function trap(height: number[]): number {
  if (height.length < 3) return 0;

  let left: number = 0;
  let right: number = height.length - 1;
  let leftMax: number = 0;
  let rightMax: number = 0;
  let totalWater: number = 0;

  while (left < right) {
    if (height[left] < height[right]) {
      // Left side is the bottleneck; right side has at least height[right] >= height[left]
      if (height[left] >= leftMax) {
        leftMax = height[left];
      } else {
        totalWater += leftMax - height[left];
      }
      left++;
    } else {
      // Right side is the bottleneck; left side has at least height[left] >= height[right]
      if (height[right] >= rightMax) {
        rightMax = height[right];
      } else {
        totalWater += rightMax - height[right];
      }
      right--;
    }
  }

  return totalWater;
}

// ----------------- Test Runner / Verification -----------------
function runTests(): void {
  console.log("--- Running Tests for LeetCode 42: Trapping Rain Water ---\n");

  // Test 1: Standard elevation map
  const height1 = [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1];
  console.log("Test 1 Result:", trap(height1), "| Expected: 6");

  // Test 2: Deep basin
  const height2 = [4, 2, 0, 3, 2, 5];
  console.log("Test 2 Result:", trap(height2), "| Expected: 9");

  // Test 3: Strictly increasing (no water trapped)
  const height3 = [1, 2, 3, 4, 5];
  console.log("Test 3 Result:", trap(height3), "| Expected: 0");

  // Test 4: Too few bars to trap water
  const height4 = [5, 2];
  console.log("Test 4 Result:", trap(height4), "| Expected: 0");

  // Test 5: V-shape valley
  const height5 = [3, 0, 3];
  console.log("Test 5 Result:", trap(height5), "| Expected: 3");
}

runTests();
