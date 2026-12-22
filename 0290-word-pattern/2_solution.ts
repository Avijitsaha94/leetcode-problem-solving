/**
 * 290. Word Pattern
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force - O(n^2 + m) time, O(m) space):
 *    `s`-কে স্পেস দিয়ে ভাগ করে `words` অ্যারে বানাই। এরপর প্রতিটি জোড়া `(i, j)`
 *    পরীক্ষা করে দেখি `pattern[i] === pattern[j]` হওয়া আর `words[i] === words[j]`
 *    হওয়া সবসময় একসাথে ঘটে কিনা।
 *    সমস্যা (Bottleneck): সব জোড়া `(i, j)` চেক করতে O(n^2) সময় লাগে।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - O(n + m) time, O(n + m) space):
 *    একমুখী ম্যাপিং যথেষ্ট নয়! কারণ `"abba"` ও `"dog dog dog dog"`-এ `a -> dog` এবং
 *    `b -> dog` হতে পারে, যা ১-টু-১ (bijection) নিয়ম ভাঙে। তাই আমরা দুটি Hash Map
 *    নেব: `charToWord` এবং `wordToChar`। লুপ চালিয়ে উভয় দিকে মিল আছে কিনা
 *    O(1) সময়ে চেক করব।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): pattern = "abba", s = "dog cat cat dog"
 *    - i = 0: 'a' <-> "dog" (দুটি ম্যাপেই নেই -> সেভ করি)
 *    - i = 1: 'b' <-> "cat" (দুটি ম্যাপেই নেই -> সেভ করি)
 *    - i = 2: 'b' -> "cat" (মিলেছে!), "cat" -> 'b' (মিলেছে!)
 *    - i = 3: 'a' -> "dog" (মিলেছে!), "dog" -> 'a' (মিলেছে!)
 *    - সব মিলেছে -> return true
 * ============================================================================
 */

// --- পদ্ধতি ১: Brute Force (সহজ চিন্তা বোঝার জন্য) ---
function wordPatternBruteForce(pattern: string, s: string): boolean {
  const words: string[] = s.split(" ");
  if (pattern.length !== words.length) return false;

  // প্রতিটি জোড়া (i, j)-এর জন্য অক্ষর সমান হলে শব্দও সমান হতে হবে (এবং উল্টোটাও)
  for (let i: number = 0; i < pattern.length; i++) {
    for (let j: number = i + 1; j < pattern.length; j++) {
      const sameChar = pattern[i] === pattern[j];
      const sameWord = words[i] === words[j];
      if (sameChar !== sameWord) {
        return false;
      }
    }
  }
  return true;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function wordPattern(pattern: string, s: string): boolean {
  // স্পেস দিয়ে ভাগ করে শব্দের অ্যারে বানাই
  const words: string[] = s.split(" ");
  // অক্ষরের সংখ্যা আর শব্দের সংখ্যা সমান না হলে ১-টু-১ মিল অসম্ভব
  if (pattern.length !== words.length) return false;

  // সাধারণ JS object `{}`-এর বদলে Map নিচ্ছি, কারণ `{}` নিলে "constructor" বা
  // "toString"-এর মতো prototype key আসলে ভুল ফলাফল দেয়!
  const charToWord = new Map<string, string>();
  const wordToChar = new Map<string, string>();

  for (let i: number = 0; i < pattern.length; i++) {
    const ch: string = pattern[i];
    const word: string = words[i];

    // দুই দিক থেকেই Bijection যাচাই করি:
    // ১) অক্ষরটি আগে দেখা হয়ে থাকলে তার সাথে অবশ্যই এই শব্দই থাকতে হবে
    // ২) শব্দটি আগে দেখা হয়ে থাকলে তার সাথে অবশ্যই এই অক্ষরই থাকতে হবে
    if (
      (charToWord.has(ch) && charToWord.get(ch) !== word) ||
      (wordToChar.has(word) && wordToChar.get(word) !== ch)
    ) {
      return false;
    }

    // কোনো অসঙ্গতি নেই, তাই দুই ম্যাপেই জোড়াটি সেভ করে রাখি
    charToWord.set(ch, word);
    wordToChar.set(word, ch);
  }

  return true;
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
  console.log("--- Running Tests for LeetCode 290: Word Pattern ---\n");

  assertEqual(wordPattern("abba", "dog cat cat dog"), true, "Valid bijection");
  assertEqual(wordPattern("abba", "dog cat cat fish"), false, "Mismatch word");
  assertEqual(wordPattern("aaaa", "dog cat cat dog"), false, "Same char different words");
  assertEqual(wordPattern("abba", "dog dog dog dog"), false, "Different chars same word");
  assertEqual(
    wordPattern("abba", "dog constructor constructor dog"),
    true,
    "JS object prototype key trap ('constructor')"
  );
  assertEqual(wordPatternBruteForce("abba", "dog cat cat dog"), true, "Brute force sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
