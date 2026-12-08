/**
 * 290. Word Pattern
 * 
 * Algorithm: Bidirectional Hash Map (1-to-1 Char <-> Word Bijection)
 * Time Complexity:  O(n + m) - Splitting s of length m and scanning n pattern characters.
 * Space Complexity: O(n + m) - Storing split words and bidirectional maps.
 * 
 * @param pattern - Pattern string of lowercase letters
 * @param s       - Space-separated words string
 * @returns true if a strict 1-to-1 bijection exists between pattern letters and words
 */
function wordPattern(pattern: string, s: string): boolean {
  const words: string[] = s.split(" ");
  if (pattern.length !== words.length) return false;

  // Use Map instead of plain {} to avoid JS prototype keys like "constructor" or "toString"
  const charToWord = new Map<string, string>();
  const wordToChar = new Map<string, string>();

  for (let i: number = 0; i < pattern.length; i++) {
    const ch: string = pattern[i];
    const word: string = words[i];

    if (
      (charToWord.has(ch) && charToWord.get(ch) !== word) ||
      (wordToChar.has(word) && wordToChar.get(word) !== ch)
    ) {
      return false;
    }

    charToWord.set(ch, word);
    wordToChar.set(word, ch);
  }

  return true;
}

// ----------------- Test Runner / Verification -----------------
function runTests(): void {
  console.log("--- Running Tests for LeetCode 290: Word Pattern ---\n");

  // Test 1
  console.log('Test 1 ("abba", "dog cat cat dog"):', wordPattern("abba", "dog cat cat dog"), "| Expected: true");

  // Test 2
  console.log('Test 2 ("abba", "dog cat cat fish"):', wordPattern("abba", "dog cat cat fish"), "| Expected: false");

  // Test 3
  console.log('Test 3 ("aaaa", "dog cat cat dog"):', wordPattern("aaaa", "dog cat cat dog"), "| Expected: false");

  // Test 4: Two different letters mapping to the same word
  console.log('Test 4 ("abba", "dog dog dog dog"):', wordPattern("abba", "dog dog dog dog"), "| Expected: false");

  // Test 5: Classic JS object prototype key trap ("constructor")
  console.log('Test 5 ("abba", "dog constructor constructor dog"):', wordPattern("abba", "dog constructor constructor dog"), "| Expected: true");
}

runTests();
