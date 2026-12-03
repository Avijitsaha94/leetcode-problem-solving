/**
 * 392. Is Subsequence
 * 
 * Algorithm: Two Pointers (Parallel String Matching)
 * Time Complexity:  O(|t|) - Single pass through target string t with early exit.
 * Space Complexity: O(1)   - Constant auxiliary space.
 * 
 * @param s - Candidate subsequence string
 * @param t - Target string
 * @returns true if s is a subsequence of t, false otherwise
 */
function isSubsequence(s: string, t: string): boolean {
  if (s.length === 0) return true;
  if (s.length > t.length) return false;

  let i: number = 0; // Pointer for s

  // Pointer j scans through t; stop early once all characters of s are matched
  for (let j: number = 0; j < t.length && i < s.length; j++) {
    if (s[i] === t[j]) {
      i++;
    }
  }

  return i === s.length;
}

// ----------------- Test Runner / Verification -----------------
function runTests(): void {
  console.log("--- Running Tests for LeetCode 392: Is Subsequence ---\n");

  // Test 1: Valid subsequence
  console.log('Test 1 ("abc", "ahbgdc"):', isSubsequence("abc", "ahbgdc"), "| Expected: true");

  // Test 2: Invalid subsequence
  console.log('Test 2 ("axc", "ahbgdc"):', isSubsequence("axc", "ahbgdc"), "| Expected: false");

  // Test 3: Empty s (always a subsequence)
  console.log('Test 3 ("", "ahbgdc"):', isSubsequence("", "ahbgdc"), "| Expected: true");

  // Test 4: Wrong order
  console.log('Test 4 ("aec", "abcde"):', isSubsequence("aec", "abcde"), "| Expected: false");

  // Test 5: s longer than t
  console.log('Test 5 ("abcd", "ab"):', isSubsequence("abcd", "ab"), "| Expected: false");
}

runTests();
