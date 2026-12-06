/**
 * 30. Substring with Concatenation of All Words
 * 
 * Algorithm: Word-Level Sliding Window across `wordLen` Offsets
 * Time Complexity:  O(n * wordLen) - Each offset scans s in steps of wordLen; each slice is O(wordLen).
 * Space Complexity: O(m * wordLen) - Where m is the number of unique words in `words`.
 * 
 * @param s     - Main string to search inside
 * @param words - Array of equal-length words to match in any permutation
 * @returns Array of starting indices of valid concatenated substrings
 */
function findSubstring(s: string, words: string[]): number[] {
  const result: number[] = [];
  if (s.length === 0 || words.length === 0) return result;

  const wordLen: number = words[0].length;
  const wordCount: number = words.length;
  const totalLen: number = wordLen * wordCount;

  if (s.length < totalLen) return result;

  // Build frequency map of required words
  const targetFreq = new Map<string, number>();
  for (const word of words) {
    targetFreq.set(word, (targetFreq.get(word) || 0) + 1);
  }

  // Only `wordLen` unique alignments exist because every word has fixed length `wordLen`
  for (let offset: number = 0; offset < wordLen; offset++) {
    let left: number = offset;
    let matchedWords: number = 0;
    const seenFreq = new Map<string, number>();

    for (let right: number = offset; right + wordLen <= s.length; right += wordLen) {
      const word: string = s.slice(right, right + wordLen);

      if (!targetFreq.has(word)) {
        // Invalid word breaks any ongoing window; reset completely
        seenFreq.clear();
        matchedWords = 0;
        left = right + wordLen;
      } else {
        seenFreq.set(word, (seenFreq.get(word) || 0) + 1);
        matchedWords++;

        // If this word appears more times than allowed, shrink from the left
        while (seenFreq.get(word)! > targetFreq.get(word)!) {
          const leftWord: string = s.slice(left, left + wordLen);
          seenFreq.set(leftWord, seenFreq.get(leftWord)! - 1);
          matchedWords--;
          left += wordLen;
        }

        // All words matched with exact frequencies
        if (matchedWords === wordCount) {
          result.push(left);
        }
      }
    }
  }

  return result;
}

// ----------------- Test Runner / Verification -----------------
function runTests(): void {
  console.log("--- Running Tests for LeetCode 30: Substring with Concatenation of All Words ---\n");

  // Test 1
  console.log("Test 1:", findSubstring("barfoothefoobarman", ["foo", "bar"]), "| Expected: [0, 9]");

  // Test 2
  console.log("Test 2:", findSubstring("wordgoodgoodgoodbestword", ["word", "good", "best", "word"]), "| Expected: []");

  // Test 3: Overlapping valid substrings
  console.log("Test 3:", findSubstring("barfoofoobarthefoobarman", ["bar", "foo", "the"]), "| Expected: [6, 9, 12]");

  // Test 4: Single-character words with duplicates
  console.log("Test 4:", findSubstring("aaaaaaaaaaaaaa", ["aa", "aa"]), "| Expected: [0..10]");
}

runTests();
