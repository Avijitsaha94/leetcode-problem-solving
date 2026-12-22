/**
 * 242. Valid Anagram
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force / Sorting - O(n log n) time, O(n) space):
 *    দুটি স্ট্রিংকে অক্ষর অনুযায়ী Sort করে দেখি দুটো হুবহু এক হয় কিনা।
 *    সমস্যা (Bottleneck): Sorting করতে O(n log n) সময় এবং নতুন অ্যারে বানাতে
 *    O(n) অতিরিক্ত জায়গা লাগে।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - O(n) time, O(1) space):
 *    যেহেতু স্ট্রিংয়ে শুধু ছোট হাতের ইংরেজি অক্ষর ('a'-'z') আছে, তাই ২৬ সাইজের
 *    একটি ফিক্সড ফ্রিকোয়েন্সি অ্যারে নেব। একই লুপে `s`-এর অক্ষরের জন্য +1 এবং
 *    `t`-এর অক্ষরের জন্য -1 করব। শেষে সব ঘরের মান ০ হলেই দুটো অ্যানাগ্রাম!
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): s = "anagram", t = "nagaram"
 *    - দৈর্ঘ্য সমান (7 === 7)
 *    - প্রতিটি অক্ষরে s এর জন্য +1 ও t এর জন্য -1:
 *      'a' (+3, -3 = 0), 'n' (+1, -1 = 0), 'g' (+1, -1 = 0), 'r' (+1, -1 = 0), 'm' (+1, -1 = 0)
 *    - সব ২৬টি ঘরই ০ -> return true
 * ============================================================================
 */

// --- পদ্ধতি ১: Brute Force / Sorting (সহজ চিন্তা বোঝার জন্য) ---
function isAnagramBruteForce(s: string, t: string): boolean {
  // দৈর্ঘ্য আলাদা হলে কখনোই অ্যানাগ্রাম হতে পারে না
  if (s.length !== t.length) return false;
  // দুটি স্ট্রিং সাজিয়ে (sort) পাশাপাশি মিলিয়ে দেখি
  return s.split("").sort().join("") === t.split("").sort().join("");
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function isAnagram(s: string, t: string): boolean {
  // অ্যানাগ্রাম হতে হলে দুটি স্ট্রিংয়ে সমান সংখ্যক অক্ষর থাকতেই হবে
  if (s.length !== t.length) return false;

  // 'a' থেকে 'z' পর্যন্ত ২৬টি অক্ষরের ব্যালেন্স রাখার জন্য ফিক্সড অ্যারে (O(1) space)
  const counts: number[] = new Array(26).fill(0);
  // 'a'-এর ASCII কোড (97) ধরে রাখি যাতে 'a'->0, 'b'->1... ইনডেক্সে ম্যাপ করা যায়
  const aCode: number = "a".charCodeAt(0);

  // এক পাসে s-এর প্রতিটি অক্ষরে +1 এবং t-এর প্রতিটি অক্ষরে -1 করি
  for (let i: number = 0; i < s.length; i++) {
    counts[s.charCodeAt(i) - aCode]++;
    counts[t.charCodeAt(i) - aCode]--;
  }

  // সব অক্ষরের +1 ও -1 কাটাকাটি হয়ে ০ না হলে কোনো অক্ষরের সংখ্যায় গরমিল আছে
  for (const count of counts) {
    if (count !== 0) {
      return false;
    }
  }

  // সবগুলো ঘর ০ মানে দুটি স্ট্রিংয়েই হুবহু একই অক্ষর সমান সংখ্যায় আছে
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
  console.log("--- Running Tests for LeetCode 242: Valid Anagram ---\n");

  assertEqual(isAnagram("anagram", "nagaram"), true, "Valid anagram");
  assertEqual(isAnagram("rat", "car"), false, "Different characters");
  assertEqual(isAnagram("ab", "a"), false, "Different lengths");
  assertEqual(isAnagram("aacc", "ccac"), false, "Same letters with different counts");
  assertEqual(isAnagram("z", "z"), true, "Single character match");
  assertEqual(isAnagramBruteForce("anagram", "nagaram"), true, "Brute force sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
