/**
 * 30. Substring with Concatenation of All Words
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force - O(n * k * wordLen) time, O(k * wordLen) space):
 *    `s`-এর প্রতিটি ইনডেক্স `i` (0 থেকে n - totalLen) থেকে শুরু করে `wordCount`-টি
 *    শব্দ কেটে নিই এবং প্রতিবার একটি নতুন ফ্রিকোয়েন্সি ম্যাপ বানিয়ে `targetFreq`-এর
 *    সাথে মিলিয়ে দেখি। (এখানে k = wordCount)
 *    সমস্যা (Bottleneck): প্রতিটি ইনডেক্স `i`-এর জন্য নতুন করে সব শব্দ স্ক্যান করতে
 *    হচ্ছে, আগের উইন্ডোর কাজ পরের ধাপে রি-ইউজ করা হচ্ছে না।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - O(n * wordLen) time, O(m * wordLen) space):
 *    যেহেতু প্রতিটি শব্দের দৈর্ঘ্য সমান (`wordLen`), তাই স্ট্রিংকে শব্দে ভাগ করার
 *    মাত্র `wordLen`-টি ইউনিক অ্যালাইনমেন্ট বা `offset` (0 থেকে `wordLen - 1`) আছে!
 *    প্রতিটি `offset`-এর জন্য আমরা শব্দ-ভিত্তিক স্লাইডিং উইন্ডো চালাব:
 *    - অচেনা শব্দ পেলে পুরো উইন্ডো রিসেট করে `left = right + wordLen` করব।
 *    - কোনো শব্দ প্রয়োজনের চেয়ে বেশিবার এলে বাম দিক (`left`) থেকে শব্দ বাদ দিয়ে
 *      উইন্ডো ছোট করব, যতক্ষণ না কাউন্ট ঠিক হয়।
 *    - `matchedWords === wordCount` হলেই `left` ইনডেক্স উত্তরে যোগ করব।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): s = "barfoothefoobarman", words = ["foo", "bar"]
 *    - wordLen = 3, wordCount = 2, targetFreq = {foo: 1, bar: 1}
 *    - offset = 0:
 *      - right = 0: "bar" -> seen={bar:1}, matched=1
 *      - right = 3: "foo" -> seen={bar:1, foo:1}, matched=2 === wordCount -> push(0)
 *      - right = 6: "the" (নেই!) -> reset seen={}, matched=0, left=9
 *      - right = 9: "foo" -> seen={foo:1}, matched=1
 *      - right = 12: "bar" -> seen={foo:1, bar:1}, matched=2 -> push(9)
 *    - ফলাফল: [0, 9]
 * ============================================================================
 */

// --- পদ্ধতি ১: Brute Force (প্রতিটি ইনডেক্স থেকে নতুন করে চেক - O(n * k * wordLen)) ---
function findSubstringBruteForce(s: string, words: string[]): number[] {
  const result: number[] = [];
  if (s.length === 0 || words.length === 0) return result;

  const wordLen: number = words[0].length;
  const wordCount: number = words.length;
  const totalLen: number = wordLen * wordCount;
  if (s.length < totalLen) return result;

  const targetFreq = new Map<string, number>();
  for (const w of words) {
    targetFreq.set(w, (targetFreq.get(w) || 0) + 1);
  }

  for (let i: number = 0; i <= s.length - totalLen; i++) {
    const seen = new Map<string, number>();
    let j: number = 0;
    while (j < wordCount) {
      const start: number = i + j * wordLen;
      const word: string = s.slice(start, start + wordLen);
      const targetCount: number = targetFreq.get(word) || 0;
      if (targetCount === 0) break;

      const newCount: number = (seen.get(word) || 0) + 1;
      if (newCount > targetCount) break;
      seen.set(word, newCount);
      j++;
    }
    if (j === wordCount) result.push(i);
  }
  return result;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function findSubstring(s: string, words: string[]): number[] {
  const result: number[] = [];
  // বেস কেস: ইনপুট ফাঁকা হলে কোনো উত্তর সম্ভব নয়
  if (s.length === 0 || words.length === 0) return result;

  const wordLen: number = words[0].length;
  const wordCount: number = words.length;
  // সবগুলো শব্দ মিলে মোট যে দৈর্ঘ্যের সাবস্ট্রিং তৈরি হবে
  const totalLen: number = wordLen * wordCount;

  // মূল স্ট্রিং যদি মোট প্রয়োজনীয় দৈর্ঘ্যের চেয়ে ছোট হয়, তবে ম্যাচ অসম্ভব
  if (s.length < totalLen) return result;

  // প্রতিটি শব্দ কতবার করে প্রয়োজন তার একটি ফ্রিকোয়েন্সি ম্যাপ তৈরি করি
  const targetFreq = new Map<string, number>();
  for (const word of words) {
    targetFreq.set(word, (targetFreq.get(word) || 0) + 1);
  }

  // যেহেতু প্রতিটি শব্দের দৈর্ঘ্য wordLen, তাই কেবল 0 থেকে wordLen-1 পর্যন্ত অফসেট থেকেই
  // সব সম্ভাব্য word-aligned উইন্ডো কভার হয়ে যায়
  for (let offset: number = 0; offset < wordLen; offset++) {
    let left: number = offset;
    let matchedWords: number = 0;
    const seenFreq = new Map<string, number>();

    // right পয়েন্টারকে wordLen ধাপ করে সামনে এগিয়ে নিই
    for (let right: number = offset; right + wordLen <= s.length; right += wordLen) {
      const word: string = s.slice(right, right + wordLen);

      if (!targetFreq.has(word)) {
        // অচেনা শব্দ পেলে বর্তমান উইন্ডো আর বৈধ থাকতে পারে না; তাই সব রিসেট করে
        // ঠিক এই শব্দের পর থেকেই নতুন উইন্ডো শুরু করি
        seenFreq.clear();
        matchedWords = 0;
        left = right + wordLen;
      } else {
        // বৈধ শব্দ পেলে উইন্ডোর ফ্রিকোয়েন্সি ও ম্যাচ সংখ্যা বাড়াই
        seenFreq.set(word, (seenFreq.get(word) || 0) + 1);
        matchedWords++;

        // যদি এই শব্দটি প্রয়োজনের চেয়ে বেশিবার উইন্ডোতে ঢুকে যায়, তবে অতিরিক্ত
        // কপি বের না হওয়া পর্যন্ত বাম দিক (left) থেকে শব্দ সরাতে থাকি
        while (seenFreq.get(word)! > targetFreq.get(word)!) {
          const leftWord: string = s.slice(left, left + wordLen);
          seenFreq.set(leftWord, seenFreq.get(leftWord)! - 1);
          matchedWords--;
          left += wordLen;
        }

        // উইন্ডোতে ঠিক wordCount-টি বৈধ শব্দ থাকলে শুরুর ইনডেক্স (left) সেভ করি
        if (matchedWords === wordCount) {
          result.push(left);
        }
      }
    }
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
  console.log("--- LeetCode 30: Substring with Concatenation of All Words ---\n");

  assertEqual(findSubstring("barfoothefoobarman", ["foo", "bar"]), [0, 9], "Basic concatenation");
  assertEqual(findSubstring("wordgoodgoodgoodbestword", ["word", "good", "best", "word"]), [], "No valid concatenation");
  assertEqual(findSubstring("barfoofoobarthefoobarman", ["bar", "foo", "the"]), [6, 9, 12], "Overlapping valid substrings");
  assertEqual(
    findSubstring("aaaaaaaaaaaaaa", ["aa", "aa"]).sort((a, b) => a - b),
    [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    "Single-character pattern with duplicates"
  );
  assertEqual(findSubstringBruteForce("barfoothefoobarman", ["foo", "bar"]), [0, 9], "Brute force sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
