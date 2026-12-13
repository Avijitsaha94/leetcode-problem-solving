/**
 * 224. Basic Calculator
 * 
 * Algorithm: Stack (Context-Saving for Parentheses + Running Sign)
 * Time Complexity:  O(n) - Single pass over every character in s.
 * Space Complexity: O(n) - Stack stores [previousResult, previousSign] per nesting depth.
 * 
 * @param s - Valid arithmetic expression with +, -, (, ), digits, and spaces
 * @returns Evaluated integer result
 */
function calculate(s: string): number {
  const stack: number[] = [];
  let result: number = 0;
  let currentNumber: number = 0;
  let sign: number = 1; // 1 for '+', -1 for '-'

  for (let i: number = 0; i < s.length; i++) {
    const char: string = s[i];

    if (char >= "0" && char <= "9") {
      // Build multi-digit number
      currentNumber = currentNumber * 10 + (char.charCodeAt(0) - 48);
    } else if (char === "+") {
      result += sign * currentNumber;
      currentNumber = 0;
      sign = 1;
    } else if (char === "-") {
      result += sign * currentNumber;
      currentNumber = 0;
      sign = -1;
    } else if (char === "(") {
      // Save current level's result and sign before entering parentheses
      stack.push(result);
      stack.push(sign);
      result = 0;
      sign = 1;
    } else if (char === ")") {
      // Finish the last number inside parentheses, then combine with saved outer context
      result += sign * currentNumber;
      currentNumber = 0;

      const prevSign: number = stack.pop()!;
      const prevResult: number = stack.pop()!;
      result = prevResult + prevSign * result;
    }
  }

  // Add any trailing number at the end of the expression
  return result + sign * currentNumber;
}

// ----------------- Test Runner / Verification -----------------
function runTests(): void {
  console.log("--- Running Tests for LeetCode 224: Basic Calculator ---\n");

  console.log('Test 1 ("1 + 1"):', calculate("1 + 1"), "| Expected: 2");
  console.log('Test 2 (" 2-1 + 2 "):', calculate(" 2-1 + 2 "), "| Expected: 3");
  console.log('Test 3 ("(1+(4+5+2)-3)+(6+8)"):', calculate("(1+(4+5+2)-3)+(6+8)"), "| Expected: 23");
  console.log('Test 4 ("-(2 + 3)"):', calculate("-(2 + 3)"), "| Expected: -5");
  console.log('Test 5 ("2147483647"):', calculate("2147483647"), "| Expected: 2147483647");
}

runTests();
