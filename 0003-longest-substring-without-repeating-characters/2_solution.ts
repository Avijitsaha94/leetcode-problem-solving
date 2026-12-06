/**
 * 3. Longest Substring Without Repeating Characters
 * 
 * Algorithm: Sliding Window with Hash Map (Direct Index Jump)
 * Time Complexity:  O(n)          - Single pass over the string.
 * Space Complexity: O(min(n, m))  - Map holds at most m unique characters in the charset.
 * 
 * @param s - Input string
 * @returns Length of the longest substring with all unique characters
 */
function lengthOfLongestSubstring(s: string): number {
  const lastSeen = new Map<string, number>();
  let left: number = 0;
  let maxLength: number = 0;

  for (let right: number = 0; right < s.length; right++) {
    const char: string = s[right];

    // If char appeared before AND is inside the current window [left..right], jump left past it
    if (lastSeen.has(char) && lastSeen.get(char)! >= left) {
      left = lastSeen.get(char)! + 1;
    }

    lastSeen.set(char, right);
    maxLength = Math.max(maxLength, right - left + 1);
  }

  return maxLength;
}

// ----------------- Test Runner / Verification -----------------
function runTests(): void {
  console.log("--- Running Tests for LeetCode 3: Longest Substring Without Repeating Characters ---\n");

  // Test 1: Standard repeating pattern
  console.log('Test 1 ("abcabcbb"):', lengthOfLongestSubstring("abcabcbb"), "| Expected: 3");

  // Test 2: All identical characters
  console.log('Test 2 ("bbbbb"):', lengthOfLongestSubstring("bbbbb"), "| Expected: 1");

  // Test 3: Substring vs subsequence trap
  console.log('Test 3 ("pwwkew"):', lengthOfLongestSubstring("pwwkew"), "| Expected: 3");

  // Test 4: Empty string
  console.log('Test 4 (""):', lengthOfLongestSubstring(""), "| Expected: 0");

  // Test 5: Classic "abba" backward-jump trap
  console.log('Test 5 ("abba"):', lengthOfLongestSubstring("abba"), "| Expected: 2");
}

runTests();
