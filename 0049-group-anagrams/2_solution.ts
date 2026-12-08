/**
 * 49. Group Anagrams
 * 
 * Algorithm: Hash Map Grouping by 26-Letter Frequency Signature
 * Time Complexity:  O(n * k) - Where n = strs.length and k = max word length (no sorting needed).
 * Space Complexity: O(n * k) - Storing all grouped strings in the map.
 * 
 * @param strs - Array of lowercase English strings
 * @returns Grouped arrays of anagrams
 */
function groupAnagrams(strs: string[]): string[][] {
  const groups = new Map<string, string[]>();
  const aCode: number = "a".charCodeAt(0); // 97

  for (const word of strs) {
    const counts: number[] = new Array(26).fill(0);

    for (let i: number = 0; i < word.length; i++) {
      counts[word.charCodeAt(i) - aCode]++;
    }

    // Use '#' delimiter so counts like [1, 10] and [11, 0] never collide
    const signature: string = counts.join("#");

    if (!groups.has(signature)) {
      groups.set(signature, []);
    }
    groups.get(signature)!.push(word);
  }

  return Array.from(groups.values());
}

// ----------------- Test Runner / Verification -----------------
function runTests(): void {
  console.log("--- Running Tests for LeetCode 49: Group Anagrams ---\n");

  // Test 1: Multiple anagram groups
  console.log(
    "Test 1:",
    JSON.stringify(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"])),
    '| Expected groups: ["eat","tea","ate"], ["tan","nat"], ["bat"]'
  );

  // Test 2: Empty string
  console.log("Test 2:", JSON.stringify(groupAnagrams([""])), '| Expected: [[""]]');

  // Test 3: Single character
  console.log("Test 3:", JSON.stringify(groupAnagrams(["a"])), '| Expected: [["a"]]');

  // Test 4: Multiple empty strings
  console.log("Test 4:", JSON.stringify(groupAnagrams(["", ""])), '| Expected: [["",""]]');
}

runTests();
