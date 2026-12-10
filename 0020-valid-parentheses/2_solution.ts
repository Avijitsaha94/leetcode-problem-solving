/**
 * 20. Valid Parentheses
 * 
 * Algorithm: Stack (LIFO) + Closing-to-Opening Lookup Map
 * Time Complexity:  O(n) - Single pass through the string.
 * Space Complexity: O(n) - Stack holds at most n/2 opening brackets in worst case.
 * 
 * @param s - String of bracket characters '()[]{}'
 * @returns true if all brackets are properly matched and nested, false otherwise
 */
function isValid(s: string): boolean {
  // Odd-length strings can never be balanced
  if (s.length % 2 !== 0) return false;

  const matchingOpen: Record<string, string> = {
    ")": "(",
    "}": "{",
    "]": "[",
  };

  const stack: string[] = [];

  for (const char of s) {
    if (char in matchingOpen) {
      // Closing bracket: must match the most recent unclosed opening bracket
      if (stack.length === 0 || stack.pop() !== matchingOpen[char]) {
        return false;
      }
    } else {
      // Opening bracket: push onto stack
      stack.push(char);
    }
  }

  // Valid only if no unclosed opening brackets remain
  return stack.length === 0;
}

// ----------------- Test Runner / Verification -----------------
function runTests(): void {
  console.log("--- Running Tests for LeetCode 20: Valid Parentheses ---\n");

  console.log('Test 1 ("()"):', isValid("()"), "| Expected: true");
  console.log('Test 2 ("()[]{}"):', isValid("()[]{}"), "| Expected: true");
  console.log('Test 3 ("(]"):', isValid("(]"), "| Expected: false");
  console.log('Test 4 ("([])"):', isValid("([])"), "| Expected: true");
  console.log('Test 5 ("([)]"):', isValid("([)]"), "| Expected: false");
  console.log('Test 6 ("(("):', isValid("(("), "| Expected: false");
}

runTests();
