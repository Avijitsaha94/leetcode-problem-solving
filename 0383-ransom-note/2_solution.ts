/**
 * 383. Ransom Note
 * 
 * Algorithm: Frequency Counting with Fixed 26-Letter Array
 * Time Complexity:  O(m + n) - One pass over magazine (m) and one pass over ransomNote (n).
 * Space Complexity: O(1)     - Fixed-size array of 26 lowercase English letters.
 * 
 * @param ransomNote - Target note string to construct
 * @param magazine   - Available letter pool string
 * @returns true if ransomNote can be built from magazine letters, false otherwise
 */
function canConstruct(ransomNote: string, magazine: string): boolean {
  // Early exit: if note needs more letters than magazine has, it is impossible
  if (ransomNote.length > magazine.length) return false;

  // Frequency array for 'a' (0) through 'z' (25)
  const counts: number[] = new Array(26).fill(0);
  const aCode: number = "a".charCodeAt(0); // 97

  // Step 1: Count every available letter in magazine
  for (let i: number = 0; i < magazine.length; i++) {
    counts[magazine.charCodeAt(i) - aCode]++;
  }

  // Step 2: Consume letters required by ransomNote
  for (let i: number = 0; i < ransomNote.length; i++) {
    const index: number = ransomNote.charCodeAt(i) - aCode;
    if (counts[index] === 0) {
      return false;
    }
    counts[index]--;
  }

  return true;
}

// ----------------- Test Runner / Verification -----------------
function runTests(): void {
  console.log("--- Running Tests for LeetCode 383: Ransom Note ---\n");

  // Test 1
  console.log('Test 1 ("a", "b"):', canConstruct("a", "b"), "| Expected: false");

  // Test 2
  console.log('Test 2 ("aa", "ab"):', canConstruct("aa", "ab"), "| Expected: false");

  // Test 3
  console.log('Test 3 ("aa", "aab"):', canConstruct("aa", "aab"), "| Expected: true");

  // Test 4: Note longer than magazine
  console.log('Test 4 ("hello", "hi"):', canConstruct("hello", "hi"), "| Expected: false");

  // Test 5: Reordered letters
  console.log('Test 5 ("leetcode", "edocteelxyz"):', canConstruct("leetcode", "edocteelxyz"), "| Expected: true");
}

runTests();
