/**
 * 28. Find the Index of the First Occurrence in a String
 * 
 * Algorithm: Sliding Window / Two-Pointer Substring Matching
 * Time Complexity:  O(n * m) - Worst case when many partial matches occur (e.g., "aaaaab", "aaab").
 * Space Complexity: O(1)     - Zero extra string slicing or auxiliary allocations.
 * 
 * @param haystack - The main string to search inside
 * @param needle   - The target substring to find
 * @returns First starting index of needle in haystack, or -1 if not found
 */
function strStr(haystack: string, needle: string): number {
  const n: number = haystack.length;
  const m: number = needle.length;

  if (m === 0) return 0;
  if (m > n) return -1;

  // Slide window start i only up to (n - m), since remaining characters would be shorter than needle
  for (let i: number = 0; i <= n - m; i++) {
    let j: number = 0;

    // Match characters one by one without allocating a substring
    while (j < m && haystack[i + j] === needle[j]) {
      j++;
    }

    // If all m characters matched, return the starting index i
    if (j === m) {
      return i;
    }
  }

  return -1;
}

// ----------------- Test Runner / Verification -----------------
function runTests(): void {
  console.log("--- Running Tests for LeetCode 28: Find the Index of the First Occurrence in a String ---\n");

  // Test 1: Multiple occurrences (return first)
  console.log('Test 1 ("sadbutsad", "sad"):', strStr("sadbutsad", "sad"), "| Expected: 0");

  // Test 2: Not found
  console.log('Test 2 ("leetcode", "leeto"):', strStr("leetcode", "leeto"), "| Expected: -1");

  // Test 3: Overlapping partial match
  console.log('Test 3 ("mississippi", "issip"):', strStr("mississippi", "issip"), "| Expected: 4");

  // Test 4: Needle longer than haystack
  console.log('Test 4 ("ab", "abc"):', strStr("ab", "abc"), "| Expected: -1");

  // Test 5: Match at the very end
  console.log('Test 5 ("hello", "lo"):', strStr("hello", "lo"), "| Expected: 3");
}

runTests();
