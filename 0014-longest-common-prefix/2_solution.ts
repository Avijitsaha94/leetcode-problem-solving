/**
 * 14. Longest Common Prefix
 * 
 * Algorithm: Vertical Scanning (Character-by-Character Column Check)
 * Time Complexity:  O(S) - Where S is the sum of all characters in all strings (stops early on mismatch).
 * Space Complexity: O(1) - Constant auxiliary space (excluding output slice).
 * 
 * @param strs - Array of strings
 * @returns Longest common prefix among all strings
 */
function longestCommonPrefix(strs: string[]): string {
  if (strs.length === 0) return "";

  const firstWord: string = strs[0];

  // Scan column by column (each character index of the first word)
  for (let i: number = 0; i < firstWord.length; i++) {
    const currentChar: string = firstWord[i];

    // Compare this character with the same position in all other words
    for (let j: number = 1; j < strs.length; j++) {
      // Stop if another word ends early or has a different character
      if (i >= strs[j].length || strs[j][i] !== currentChar) {
        return firstWord.slice(0, i);
      }
    }
  }

  // Entire firstWord is a common prefix
  return firstWord;
}

// ----------------- Test Runner / Verification -----------------
function runTests(): void {
  console.log("--- Running Tests for LeetCode 14: Longest Common Prefix ---\n");

  // Test 1: Standard prefix
  console.log('Test 1:', JSON.stringify(longestCommonPrefix(["flower", "flow", "flight"])), '| Expected: "fl"');

  // Test 2: No common prefix
  console.log('Test 2:', JSON.stringify(longestCommonPrefix(["dog", "racecar", "car"])), '| Expected: ""');

  // Test 3: Single word
  console.log('Test 3:', JSON.stringify(longestCommonPrefix(["alone"])), '| Expected: "alone"');

  // Test 4: One word is a complete prefix of others
  console.log('Test 4:', JSON.stringify(longestCommonPrefix(["ab", "a"])), '| Expected: "a"');

  // Test 5: Contains empty string
  console.log('Test 5:', JSON.stringify(longestCommonPrefix(["", "abc"])), '| Expected: ""');
}

runTests();
