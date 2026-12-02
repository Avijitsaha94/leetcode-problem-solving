/**
 * 151. Reverse Words in a String
 * 
 * Algorithm: Reverse Two-Pointers (Right-to-Left Word Extraction)
 * Time Complexity:  O(n) - Single pass from right to left.
 * Space Complexity: O(n) - Stores extracted words (strings are immutable in JS/TS).
 * 
 * @param s - Input string containing words and extra spaces
 * @returns String with words in reversed order separated by a single space
 */
function reverseWords(s: string): string {
  const words: string[] = [];
  let i: number = s.length - 1;

  while (i >= 0) {
    // Step 1: Skip spaces
    while (i >= 0 && s[i] === " ") {
      i--;
    }

    // Stop if we reached the beginning of the string
    if (i < 0) break;

    // Step 2: Mark the end index of the current word and scan to its start
    const end: number = i;
    while (i >= 0 && s[i] !== " ") {
      i--;
    }

    // Extract the word and append it to result list
    words.push(s.slice(i + 1, end + 1));
  }

  return words.join(" ");
}

// ----------------- Test Runner / Verification -----------------
function runTests(): void {
  console.log("--- Running Tests for LeetCode 151: Reverse Words in a String ---\n");

  // Test 1: Standard sentence
  console.log("Test 1:", JSON.stringify(reverseWords("the sky is blue")), '| Expected: "blue is sky the"');

  // Test 2: Leading and trailing spaces
  console.log("Test 2:", JSON.stringify(reverseWords("  hello world  ")), '| Expected: "world hello"');

  // Test 3: Multiple spaces between words
  console.log("Test 3:", JSON.stringify(reverseWords("a good   example")), '| Expected: "example good a"');

  // Test 4: Single word with spaces
  console.log("Test 4:", JSON.stringify(reverseWords("   TypeScript   ")), '| Expected: "TypeScript"');

  // Test 5: Alphanumeric words
  console.log("Test 5:", JSON.stringify(reverseWords("  LeetCode 151  is   fun ")), '| Expected: "fun is 151 LeetCode"');
}

runTests();
