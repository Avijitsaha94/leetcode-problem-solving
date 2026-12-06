/**
 * 76. Minimum Window Substring
 * 
 * Algorithm: Variable-Size Sliding Window with Satisfied-Character Counter
 * Time Complexity:  O(|s| + |t|) - Each character enters and leaves the window at most once.
 * Space Complexity: O(|t|)       - Frequency maps bounded by character set size (<= 52 letters).
 * 
 * @param s - Source string to search inside
 * @param t - Target characters (including duplicates) that must all be present
 * @returns Minimum window substring of s containing all characters of t, or ""
 */
function minWindow(s: string, t: string): string {
  if (t.length === 0 || s.length < t.length) return "";

  // Step 1: Count required frequency of each character in t
  const need = new Map<string, number>();
  for (const char of t) {
    need.set(char, (need.get(char) || 0) + 1);
  }

  const required: number = need.size; // Number of unique characters in t to satisfy
  const window = new Map<string, number>();

  let formed: number = 0; // How many unique characters currently meet their required count
  let left: number = 0;
  let minLen: number = Infinity;
  let minStart: number = 0;

  // Step 2: Expand window with right pointer
  for (let right: number = 0; right < s.length; right++) {
    const char: string = s[right];
    window.set(char, (window.get(char) || 0) + 1);

    // Character frequency just reached the exact required count
    if (need.has(char) && window.get(char) === need.get(char)) {
      formed++;
    }

    // Step 3: Shrink window from the left while all requirements remain satisfied
    while (left <= right && formed === required) {
      const currentLen: number = right - left + 1;
      if (currentLen < minLen) {
        minLen = currentLen;
        minStart = left;
      }

      const leftChar: string = s[left];
      window.set(leftChar, window.get(leftChar)! - 1);

      // Removing leftChar broke the requirement for that character
      if (need.has(leftChar) && window.get(leftChar)! < need.get(leftChar)!) {
        formed--;
      }

      left++;
    }
  }

  return minLen === Infinity ? "" : s.slice(minStart, minStart + minLen);
}

// ----------------- Test Runner / Verification -----------------
function runTests(): void {
  console.log("--- Running Tests for LeetCode 76: Minimum Window Substring ---\n");

  // Test 1: Classic example
  console.log('Test 1 ("ADOBECODEBANC", "ABC"):', JSON.stringify(minWindow("ADOBECODEBANC", "ABC")), '| Expected: "BANC"');

  // Test 2: Exact single character match
  console.log('Test 2 ("a", "a"):', JSON.stringify(minWindow("a", "a")), '| Expected: "a"');

  // Test 3: Insufficient duplicates in s
  console.log('Test 3 ("a", "aa"):', JSON.stringify(minWindow("a", "aa")), '| Expected: ""');

  // Test 4: Duplicates in t satisfied in middle
  console.log('Test 4 ("aaflslflsldkalskaaa", "aaa"):', JSON.stringify(minWindow("aaflslflsldkalskaaa", "aaa")), '| Expected: "aaa"');

  // Test 5: Not all characters present
  console.log('Test 5 ("abcdef", "abz"):', JSON.stringify(minWindow("abcdef", "abz")), '| Expected: ""');
}

runTests();
