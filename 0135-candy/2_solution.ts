/**
 * 135. Candy
 * 
 * Algorithm: Two-Pass Greedy (Left Neighbor Pass + Right Neighbor Pass)
 * Time Complexity:  O(n) - Two linear passes plus sum.
 * Space Complexity: O(n) - Auxiliary array to track candy counts per child.
 * 
 * @param ratings - Array of rating values for each child
 * @returns Minimum total candies required
 */
function candy(ratings: number[]): number {
  const n: number = ratings.length;
  if (n <= 1) return n;

  // Rule 1: Every child must have at least 1 candy
  const candies: number[] = new Array(n).fill(1);

  // Pass 1 (Left -> Right): Satisfy left-neighbor condition
  for (let i: number = 1; i < n; i++) {
    if (ratings[i] > ratings[i - 1]) {
      candies[i] = candies[i - 1] + 1;
    }
  }

  // Pass 2 (Right -> Left): Satisfy right-neighbor condition without breaking Pass 1
  for (let i: number = n - 2; i >= 0; i--) {
    if (ratings[i] > ratings[i + 1]) {
      candies[i] = Math.max(candies[i], candies[i + 1] + 1);
    }
  }

  // Sum all candies
  let totalCandies: number = 0;
  for (const count of candies) {
    totalCandies += count;
  }

  return totalCandies;
}

// ----------------- Test Runner / Verification -----------------
function runTests(): void {
  console.log("--- Running Tests for LeetCode 135: Candy ---\n");

  // Test 1: Valley in the middle
  const ratings1 = [1, 0, 2];
  console.log("Test 1 Result:", candy(ratings1), "| Expected: 5");

  // Test 2: Equal adjacent ratings
  const ratings2 = [1, 2, 2];
  console.log("Test 2 Result:", candy(ratings2), "| Expected: 4");

  // Test 3: Strictly increasing then decreasing (Peak)
  const ratings3 = [1, 3, 4, 5, 2];
  console.log("Test 3 Result:", candy(ratings3), "| Expected: 11"); // [1, 2, 3, 4, 1]

  // Test 4: Decreasing sequence
  const ratings4 = [5, 4, 3, 2, 1];
  console.log("Test 4 Result:", candy(ratings4), "| Expected: 15"); // [5, 4, 3, 2, 1]

  // Test 5: Single child
  const ratings5 = [10];
  console.log("Test 5 Result:", candy(ratings5), "| Expected: 1");
}

runTests();
