/**
 * 155. Min Stack
 * 
 * Algorithm: Stack of [value, minSoFar] Pairs
 * Time Complexity:  O(1) - All operations (push, pop, top, getMin) run in constant time.
 * Space Complexity: O(n) - Stores each value along with the running minimum at that depth.
 */
class MinStack {
  // Each entry stores [value, minimum_value_at_or_below_this_level]
  private stack: [number, number][];

  constructor() {
    this.stack = [];
  }

  push(val: number): void {
    const currentMin: number =
      this.stack.length === 0
        ? val
        : Math.min(val, this.stack[this.stack.length - 1][1]);

    this.stack.push([val, currentMin]);
  }

  pop(): void {
    this.stack.pop();
  }

  top(): number {
    return this.stack[this.stack.length - 1][0];
  }

  getMin(): number {
    return this.stack[this.stack.length - 1][1];
  }
}

// ----------------- Test Runner / Verification -----------------
function runTests(): void {
  console.log("--- Running Tests for LeetCode 155: Min Stack ---\n");

  const minStack = new MinStack();
  minStack.push(-2);
  minStack.push(0);
  minStack.push(-3);

  console.log("getMin() after [-2, 0, -3]:", minStack.getMin(), "| Expected: -3");
  minStack.pop();
  console.log("top() after pop:", minStack.top(), "| Expected: 0");
  console.log("getMin() after pop:", minStack.getMin(), "| Expected: -2");

  // Duplicate minimum edge case
  minStack.push(-2);
  console.log("getMin() after pushing duplicate -2:", minStack.getMin(), "| Expected: -2");
  minStack.pop();
  console.log("getMin() after popping duplicate -2:", minStack.getMin(), "| Expected: -2");
}

runTests();
