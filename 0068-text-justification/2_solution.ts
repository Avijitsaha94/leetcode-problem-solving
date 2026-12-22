/**
 * 68. Text Justification
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Simulation Problem - কোন আলাদা Brute Force নেই):
 *    এটি একটি সরাসরি সিমুলেশন ও গ্রিডি (Greedy) ফরম্যাটিং সমস্যা, যেখানে নিয়মই হলো
 *    প্রতিটি লাইনে যত বেশি সম্ভব শব্দ নিতে হবে (তাই DP বা ব্যাকট্র্যাকিংয়ের প্রয়োজন নেই)।
 *    একটি সাধারণ কিন্তু ঝামেলাপূর্ণ উপায় হতে পারত প্রতিটি লাইনের শেষে একটা একটা করে স্পেস
 *    ঘুরে ঘুরে যোগ করা, তবে তাতে অপ্রয়োজনীয় স্ট্রিং কনক্যাটেনেশন বাড়ে।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - Greedy Packing + Quotient/Remainder - O(n) time, O(n) space):
 *    - ধাপ ১: প্রতিটি লাইনের জন্য বাম থেকে ডানে ততক্ষণ শব্দ নেব যতক্ষণ `শব্দের দৈর্ঘ্য + ন্যূনতম স্পেস <= maxWidth` থাকে।
 *    - ধাপ ২: শেষ লাইন বা ১-শব্দের লাইন হলে বাম-দিক থেকে সাজিয়ে ডানে বাকি স্পেস দেব (Left-justified)।
 *    - ধাপ ৩: অন্যথায় ভাগফল (`totalSpaces / gaps`) আর ভাগশেষ (`totalSpaces % gaps`) বের করে
 *      বামের `extraSpaces` সংখ্যক গ্যাপে ১টি করে বেশি স্পেস দেব।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): words = ["This","is","an","example"], maxWidth = 16
 *    - প্রথম লাইনে "This", "is", "an" (দৈর্ঘ্য 4+2+2 = 8, ন্যূনতম স্পেস 2, মোট 10 <= 16); "example" নিলে 10+1+7=18 > 16।
 *    - totalSpaces = 16 - 8 = 8, gaps = 2 -> baseSpaces = 4, extraSpaces = 0 -> "This    is    an"
 * ============================================================================
 */

// --- Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function fullJustify(words: string[], maxWidth: number): string[] {
  const result: string[] = [];
  let i: number = 0;

  while (i < words.length) {
    // ধাপ ১: বর্তমান লাইনে গ্রিডিভাবে যত বেশি সম্ভব শব্দ প্যাক করি
    // প্রথম শব্দটি সবসময় থাকবেই (কারণ প্রশ্নে প্রতি শব্দের দৈর্ঘ্য <= maxWidth)
    let lettersCount: number = words[i].length;
    let j: number = i + 1;

    // (j - i) হলো নতুন শব্দ যোগ করার জন্য প্রয়োজনীয় ন্যূনতম ১টি করে স্পেসের সংখ্যা
    while (j < words.length && lettersCount + (j - i) + words[j].length <= maxWidth) {
      lettersCount += words[j].length;
      j++;
    }

    const numWords: number = j - i;
    const isLastLine: boolean = j === words.length;
    const totalSpaces: number = maxWidth - lettersCount;

    // ধাপ ২: লাইনটি ফরম্যাট করি
    if (isLastLine || numWords === 1) {
      // শেষ লাইন বা মাত্র ১টি শব্দ থাকলে Left-justified হবে:
      // শব্দগুলোর মাঝে ১টি স্পেস এবং বাকি সব স্পেস একদম ডানে বসবে
      const joined: string = words.slice(i, j).join(" ");
      result.push(joined + " ".repeat(maxWidth - joined.length));
    } else {
      // Full-justified: সব গ্যাপে সমানভাবে স্পেস ভাগ করে দিই;
      // ভাগশেষ (extraSpaces) থাকলে নিয়ম অনুযায়ী বামের গ্যাপগুলো ১টি করে বেশি পাবে
      const gaps: number = numWords - 1;
      const baseSpaces: number = Math.floor(totalSpaces / gaps);
      const extraSpaces: number = totalSpaces % gaps;

      let line: string = "";
      for (let k: number = i; k < j; k++) {
        line += words[k];
        // শেষ শব্দের পর কোনো গ্যাপ নেই
        if (k < j - 1) {
          const gapIndex: number = k - i;
          const spaces: number = baseSpaces + (gapIndex < extraSpaces ? 1 : 0);
          line += " ".repeat(spaces);
        }
      }
      result.push(line);
    }

    // পরের লাইন শুরু হবে j ইনডেক্সের শব্দ থেকে
    i = j;
  }

  return result;
}

// ----------------- Zero-Import Test Runner -----------------
function assertEqual<T>(actual: T, expected: T, label: string): void {
  const a = JSON.stringify(actual);
  const e = JSON.stringify(expected);
  if (a !== e) {
    throw new Error(`FAIL [${label}]: got ${a}, expected ${e}`);
  }
  console.log(`PASS [${label}]: ${a}`);
}

function runTests(): void {
  console.log("--- LeetCode 68: Text Justification ---\n");

  // Test 1
  const words1 = ["This", "is", "an", "example", "of", "text", "justification."];
  assertEqual(
    fullJustify(words1, 16),
    ["This    is    an", "example  of text", "justification.  "],
    "Test 1: Standard justification"
  );

  // Test 2 (single word line & last line)
  const words2 = ["What", "must", "be", "acknowledgment", "shall", "be"];
  assertEqual(
    fullJustify(words2, 16),
    ["What   must   be", "acknowledgment  ", "shall be        "],
    "Test 2: Single word line & last line"
  );

  // Test 3
  const words3 = [
    "Science", "is", "what", "we", "understand", "well", "enough", "to", "explain",
    "to", "a", "computer.", "Art", "is", "everything", "else", "we", "do",
  ];
  assertEqual(
    fullJustify(words3, 20),
    [
      "Science  is  what we",
      "understand      well",
      "enough to explain to",
      "a  computer.  Art is",
      "everything  else  we",
      "do                  ",
    ],
    "Test 3: Longer paragraph"
  );
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
