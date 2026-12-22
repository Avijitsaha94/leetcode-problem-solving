/**
 * 392. Is Subsequence
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Naive / Brute Force - O(2^|t|) time):
 *    `t`-এর প্রতিটি অক্ষর নেওয়া বা বাদ দেওয়ার মাধ্যমে সবগুলো সম্ভাব্য subsequence
 *    তৈরি করে দেখি কোনোটা `s`-এর সমান হয় কিনা।
 *    সমস্যা (Bottleneck): `t`-এর দৈর্ঘ্য বড় হলে $2^{|t|}$ সংখ্যক subsequence তৈরি
 *    করা সম্পূর্ণ অসম্ভব (Exponential time)।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - O(|t|) time, O(1) space):
 *    Two Pointers (Greedy Matching)! `s`-এর জন্য পয়েন্টার `i` এবং `t`-এর জন্য
 *    পয়েন্টার `j` নেব। `t` স্ক্যান করার সময় যখনই `s[i] === t[j]` মিলবে, আমরা
 *    `i` কে ১ ঘর এগিয়ে দেব। প্রথম সুযোগেই ম্যাচ নিলে পরে বাকি অক্ষর মেলার সুযোগ
 *    সর্বোচ্চ থাকে। শেষে `i === s.length` হলেই `s` হলো `t`-এর subsequence।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): s = "abc", t = "ahbgdc"
 *    - j=0 ('a'): s[0]='a' মিলেছে -> i=1
 *    - j=1 ('h'): s[1]='b' মেলেনি -> i=1
 *    - j=2 ('b'): s[1]='b' মিলেছে -> i=2
 *    - j=3 ('g'): s[2]='c' মেলেনি -> i=2
 *    - j=4 ('d'): s[2]='c' মেলেনি -> i=2
 *    - j=5 ('c'): s[2]='c' মিলেছে -> i=3 (=== s.length) -> return true
 * ============================================================================
 */

// --- Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function isSubsequence(s: string, t: string): boolean {
  // খালি স্ট্রিং সব স্ট্রিংয়েরই বৈধ subsequence
  if (s.length === 0) return true;
  // s যদি t-এর চেয়ে বড় হয়, তবে কখনোই t থেকে s পাওয়া সম্ভব নয়
  if (s.length > t.length) return false;

  // s-এর কতটি অক্ষর পরপর মিলেছে তা ট্র্যাক করার পয়েন্টার
  let i: number = 0;

  // t-এর ওপর পয়েন্টার j চালিয়ে খুঁজব; s-এর সব অক্ষর মিলে গেলেই লুপ থামিয়ে দেব (Early exit)
  for (let j: number = 0; j < t.length && i < s.length; j++) {
    // বর্তমান অক্ষর মিললে s-এর পরের অক্ষর খুঁজতে i এগিয়ে নিই
    if (s[i] === t[j]) {
      i++;
    }
  }

  // i যদি s-এর শেষ পর্যন্ত পৌঁছে যায়, মানে সব অক্ষর সঠিক ক্রমে পাওয়া গেছে
  return i === s.length;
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
  console.log("--- Running Tests for LeetCode 392: Is Subsequence ---\n");

  assertEqual(isSubsequence("abc", "ahbgdc"), true, "Valid subsequence");
  assertEqual(isSubsequence("axc", "ahbgdc"), false, "Invalid subsequence");
  assertEqual(isSubsequence("", "ahbgdc"), true, "Empty s");
  assertEqual(isSubsequence("aec", "abcde"), false, "Wrong order");
  assertEqual(isSubsequence("abcd", "ab"), false, "s longer than t");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
