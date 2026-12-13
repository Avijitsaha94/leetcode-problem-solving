/**
 * 150. Evaluate Reverse Polish Notation
 * 
 * Algorithm: Stack (LIFO) + Operator Dispatch Table
 * Time Complexity:  O(n) - Each token is processed once.
 * Space Complexity: O(n) - Stack holds operands during evaluation.
 * 
 * @param tokens - Postfix arithmetic expression tokens
 * @returns Evaluated integer result
 */
function evalRPN(tokens: string[]): number {
  const operators: Record<string, (a: number, b: number) => number> = {
    "+": (a, b) => a + b,
    "-": (a, b) => a - b,
    "*": (a, b) => a * b,
    "/": (a, b) => Math.trunc(a / b), // Truncate toward zero (not Math.floor)
  };

  const stack: number[] = [];

  for (const token of tokens) {
    if (token in operators) {
      // Pop b first (right operand), then a (left operand)
      const b: number = stack.pop()!;
      const a: number = stack.pop()!;
      stack.push(operators[token](a, b));
    } else {
      stack.push(Number(token));
    }
  }

  return stack[0];
}

// ----------------- Test Runner / Verification -----------------
function runTests(): void {
  console.log("--- Running Tests for LeetCode 150: Evaluate Reverse Polish Notation ---\n");

  console.log("Test 1:", evalRPN(["2", "1", "+", "3", "*"]), "| Expected: 9");
  console.log("Test 2:", evalRPN(["4", "13", "5", "/", "+"]), "| Expected: 6");
  console.log(
    "Test 3:",
    evalRPN(["10", "6", "9", "3", "+", "-11", "*", "/", "*", "17", "+", "5", "+"]),
    "| Expected: 22"
  );
  // Negative truncation toward zero test: -3 / 2 = -1.5 -> -1 (not -2)
  console.log("Test 4 (negative division):", evalRPN(["-3", "2", "/"]), "| Expected: -1");
}

runTests();
