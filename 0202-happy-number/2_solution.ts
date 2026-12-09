/**
 * 202. Happy Number
 * 
 * Algorithm: Floyd's Cycle Detection (Slow & Fast Pointers / Tortoise & Hare)
 * Time Complexity:  O(log n) - Number of digits is log10(n); sequence shrinks quickly into a cycle or 1.
 * Space Complexity: O(1)     - No Hash Set needed; detects cycles using two pointers.
 * 
 * @param n - Positive integer
 * @returns true if n is a happy number, false if it enters a non-1 cycle
 */
function isHappy(n: number): boolean {
  function getNext(num: number): number {
    let totalSum: number = 0;
    while (num > 0) {
      const digit: number = num % 10;
      totalSum += digit * digit;
      num = Math.floor(num / 10);
    }
    return totalSum;
  }

  let slow: number = n;
  let fast: number = getNext(n);

  // Stop when fast reaches 1 (happy) or slow catches up to fast (cycle detected)
  while (fast !== 1 && slow !== fast) {
    slow = getNext(slow);
    fast = getNext(getNext(fast));
  }

  return fast === 1;
}

// ----------------- Test Runner / Verification -----------------
function runTests(): void {
  console.log("--- Running Tests for LeetCode 202: Happy Number ---\n");

  // Test 1: Happy number
  console.log("Test 1 (n = 19):", isHappy(19), "| Expected: true");

  // Test 2: Unhappy number (cycles)
  console.log("Test 2 (n = 2):", isHappy(2), "| Expected: false");

  // Test 3: Already 1
  console.log("Test 3 (n = 1):", isHappy(1), "| Expected: true");

  // Test 4: Another happy number
  console.log("Test 4 (n = 7):", isHappy(7), "| Expected: true");

  // Test 5: Another unhappy number
  console.log("Test 5 (n = 4):", isHappy(4), "| Expected: false");
}

runTests();
