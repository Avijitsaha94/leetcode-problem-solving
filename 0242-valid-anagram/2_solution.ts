/**
 * 242. Valid Anagram
 * 
 * Algorithm: Single-Loop Frequency Balance Array (+1 for s, -1 for t)
 * Time Complexity:  O(n) - Single pass through both strings + fixed 26-letter check.
 * Space Complexity: O(1) - Fixed 26-element frequency array.
 * 
 * @param s - First string
 * @param t - Second string
 * @returns true if t is a valid anagram of s, false otherwise
 */
function isAnagram(s: string, t: string): boolean {
  if (s.length !== t.length) return false;

  const counts: number[] = new Array(26).fill(0);
  const aCode: number = "a".charCodeAt(0); // 97

  // Increment for s and decrement for t simultaneously in a single pass
  for (let i: number = 0; i < s.length; i++) {
    counts[s.charCodeAt(i) - aCode]++;
    counts[t.charCodeAt(i) - aCode]--;
  }

  // If every bucket balances back to 0, both strings have identical letter counts
  for (const count of counts) {
    if (count !== 0) {
      return false;
    }
  }

  return true;
}

// ----------------- Test Runner / Verification -----------------
function runTests(): void {
  console.log("--- Running Tests for LeetCode 242: Valid Anagram ---\n");

  // Test 1: Valid anagram
  console.log('Test 1 ("anagram", "nagaram"):', isAnagram("anagram", "nagaram"), "| Expected: true");

  // Test 2: Different characters
  console.log('Test 2 ("rat", "car"):', isAnagram("rat", "car"), "| Expected: false");

  // Test 3: Different lengths
  console.log('Test 3 ("ab", "a"):', isAnagram("ab", "a"), "| Expected: false");

  // Test 4: Same letters with different counts
  console.log('Test 4 ("aacc", "ccac"):', isAnagram("aacc", "ccac"), "| Expected: false");

  // Test 5: Single character match
  console.log('Test 5 ("z", "z"):', isAnagram("z", "z"), "| Expected: true");
}

runTests();
