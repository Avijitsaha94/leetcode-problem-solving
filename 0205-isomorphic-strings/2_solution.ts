/**
 * 205. Isomorphic Strings
 * 
 * Algorithm: Bidirectional (1-to-1) Hash Map Mapping
 * Time Complexity:  O(n) - Single pass over the strings.
 * Space Complexity: O(1) - Bounded by the fixed ASCII character set size (at most 128/256 entries).
 * 
 * @param s - First input string
 * @param t - Second input string (same length as s)
 * @returns true if a valid 1-to-1 character bijection exists, false otherwise
 */
function isIsomorphic(s: string, t: string): boolean {
  if (s.length !== t.length) return false;

  const mapST = new Map<string, string>();
  const mapTS = new Map<string, string>();

  for (let i: number = 0; i < s.length; i++) {
    const c1: string = s[i];
    const c2: string = t[i];

    // Enforce strict 1-to-1 mapping in BOTH directions
    if (
      (mapST.has(c1) && mapST.get(c1) !== c2) ||
      (mapTS.has(c2) && mapTS.get(c2) !== c1)
    ) {
      return false;
    }

    mapST.set(c1, c2);
    mapTS.set(c2, c1);
  }

  return true;
}

// ----------------- Test Runner / Verification -----------------
function runTests(): void {
  console.log("--- Running Tests for LeetCode 205: Isomorphic Strings ---\n");

  // Test 1
  console.log('Test 1 ("egg", "add"):', isIsomorphic("egg", "add"), "| Expected: true");

  // Test 2
  console.log('Test 2 ("foo", "bar"):', isIsomorphic("foo", "bar"), "| Expected: false");

  // Test 3
  console.log('Test 3 ("paper", "title"):', isIsomorphic("paper", "title"), "| Expected: true");

  // Test 4: Two different chars in s trying to map to the same char in t
  console.log('Test 4 ("badc", "baba"):', isIsomorphic("badc", "baba"), "| Expected: false");

  // Test 5: Symbols / ASCII characters
  console.log('Test 5 ("13", "42"):', isIsomorphic("13", "42"), "| Expected: true");
}

runTests();
