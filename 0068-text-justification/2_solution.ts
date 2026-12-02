/**
 * 68. Text Justification
 * 
 * Algorithm: Greedy Line Packing + Even Space Distribution (Quotient & Remainder)
 * Time Complexity:  O(n) - Each word and character is processed a constant number of times.
 * Space Complexity: O(n) - Output array holding the justified lines.
 * 
 * @param words    - Array of words to format
 * @param maxWidth - Exact character width of each output line
 * @returns Array of fully justified lines
 */
function fullJustify(words: string[], maxWidth: number): string[] {
  const result: string[] = [];
  let i: number = 0;

  while (i < words.length) {
    // Step 1: Greedily pack as many words as possible onto the current line
    let lettersCount: number = words[i].length;
    let j: number = i + 1;

    while (j < words.length && lettersCount + (j - i) + words[j].length <= maxWidth) {
      lettersCount += words[j].length;
      j++;
    }

    const numWords: number = j - i;
    const isLastLine: boolean = j === words.length;
    const totalSpaces: number = maxWidth - lettersCount;

    // Step 2: Format the line
    if (isLastLine || numWords === 1) {
      // Left-justified: 1 space between words, all extra spaces padded at the right end
      const joined: string = words.slice(i, j).join(" ");
      result.push(joined + " ".repeat(maxWidth - joined.length));
    } else {
      // Full-justified: distribute spaces evenly; leftmost gaps get the remainder
      const gaps: number = numWords - 1;
      const baseSpaces: number = Math.floor(totalSpaces / gaps);
      const extraSpaces: number = totalSpaces % gaps;

      let line: string = "";
      for (let k: number = i; k < j; k++) {
        line += words[k];
        if (k < j - 1) {
          const gapIndex: number = k - i;
          const spaces: number = baseSpaces + (gapIndex < extraSpaces ? 1 : 0);
          line += " ".repeat(spaces);
        }
      }
      result.push(line);
    }

    i = j;
  }

  return result;
}

// ----------------- Test Runner / Verification -----------------
function runTests(): void {
  console.log("--- Running Tests for LeetCode 68: Text Justification ---\n");

  // Test 1
  const words1 = ["This", "is", "an", "example", "of", "text", "justification."];
  console.log("Test 1 Result:", fullJustify(words1, 16));

  // Test 2 (single word line & last line)
  const words2 = ["What", "must", "be", "acknowledgment", "shall", "be"];
  console.log("Test 2 Result:", fullJustify(words2, 16));

  // Test 3
  const words3 = [
    "Science", "is", "what", "we", "understand", "well", "enough", "to", "explain",
    "to", "a", "computer.", "Art", "is", "everything", "else", "we", "do",
  ];
  console.log("Test 3 Result:", fullJustify(words3, 20));
}

runTests();
