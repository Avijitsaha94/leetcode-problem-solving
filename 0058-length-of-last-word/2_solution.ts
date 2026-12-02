/**
 * 58. Length of Last Word
 * 
 * Algorithm: Reverse Traversal (Scan from the end)
 * Time Complexity:  O(n) - Worst case scans entire string once; often much faster.
 * Space Complexity: O(1) - Constant auxiliary space (no trim/split allocations).
 * 
 * @param s - Input string containing words and spaces
 * @returns Length of the last word
 */
function lengthOfLastWord(s: string): number {
  let i: number = s.length - 1;
  let length: number = 0;

  // Step 1: Skip any trailing spaces at the end of the string
  while (i >= 0 && s[i] === " ") {
    i--;
  }

  // Step 2: Count characters of the last word until a space or start of string
  while (i >= 0 && s[i] !== " ") {
    length++;
    i--;
  }

  return length;
}

// ----------------- Test Runner / Verification -----------------
function runTests(): void {
  console.log("--- Running Tests for LeetCode 58: Length of Last Word ---\n");

  // Test 1: Standard sentence
  console.log('Test 1 ("Hello World"):', lengthOfLastWord("Hello World"), "| Expected: 5");

  // Test 2: Leading, multiple middle, and trailing spaces
  console.log('Test 2 ("   fly me   to   the moon  "):', lengthOfLastWord("   fly me   to   the moon  "), "| Expected: 4");

  // Test 3: Longer sentence
  console.log('Test 3 ("luffy is still joyboy"):', lengthOfLastWord("luffy is still joyboy"), "| Expected: 6");

  // Test 4: Single word with no spaces
  console.log('Test 4 ("TypeScript"):', lengthOfLastWord("TypeScript"), "| Expected: 10");

  // Test 5: Single character with spaces
  console.log('Test 5 ("  a  "):', lengthOfLastWord("  a  "), "| Expected: 1");
}

runTests();
