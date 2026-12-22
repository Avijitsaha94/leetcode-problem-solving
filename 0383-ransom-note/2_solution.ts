/**
 * 383. Ransom Note
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force - O(m * n) time, O(m) space):
 *    `magazine`-কে অক্ষরের অ্যারেতে পরিণত করি। এরপর `ransomNote`-এর প্রতিটি অক্ষরের
 *    জন্য `magazine` অ্যারেতে খুঁজে দেখি সেটি আছে কিনা; পেলে সেই অক্ষরটি কেটে
 *    বাদ দিই যাতে দুবার ব্যবহার না হয়।
 *    সমস্যা (Bottleneck): প্রতিটি অক্ষর খুঁজতে পুরো `magazine` বারবার স্ক্যান হচ্ছে।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - O(m + n) time, O(1) space):
 *    যেহেতু সব অক্ষরই 'a'-'z', তাই ২৬ সাইজের একটি ফ্রিকোয়েন্সি অ্যারে নেব।
 *    প্রথমে `magazine`-এর সব অক্ষরের সংখ্যা গুনে রাখব। এরপর `ransomNote`-এর
 *    প্রতিটি অক্ষরের জন্য কাউন্ট ১ করে কমাব; কোনো অক্ষরের কাউন্ট ০ থাকলে মানে
 *    ম্যাগাজিনে ওই অক্ষর আর নেই -> `false`।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): ransomNote = "aa", magazine = "aab"
 *    - magazine থেকে counts: 'a' -> 2, 'b' -> 1
 *    - ransomNote:
 *      - 'a': counts['a'] = 2 (> 0) -> কমে 1 হয়
 *      - 'a': counts['a'] = 1 (> 0) -> কমে 0 হয়
 *    - সব অক্ষর মিলেছে -> return true
 * ============================================================================
 */

// --- পদ্ধতি ১: Brute Force (সহজ চিন্তা বোঝার জন্য) ---
function canConstructBruteForce(ransomNote: string, magazine: string): boolean {
  if (ransomNote.length > magazine.length) return false;
  // ম্যাগাজিনের অক্ষরগুলো কেটে ফেলার জন্য মিউটেবল অ্যারে বানাই
  const magChars: string[] = magazine.split("");

  for (const ch of ransomNote) {
    const idx: number = magChars.indexOf(ch);
    // অক্ষরটি না পেলে নোট বানানো অসম্ভব
    if (idx === -1) return false;
    // একবার ব্যবহার হয়ে গেলে সেটি সরিয়ে ফেলি
    magChars.splice(idx, 1);
  }
  return true;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function canConstruct(ransomNote: string, magazine: string): boolean {
  // ম্যাগাজিনের চেয়ে নোট বড় হলে কখনোই নোট বানানো সম্ভব নয় (তাড়াতাড়ি বের হয়ে যাই)
  if (ransomNote.length > magazine.length) return false;

  // 'a' (0) থেকে 'z' (25) পর্যন্ত অক্ষরের সংখ্যা রাখার ফিক্সড অ্যারে (O(1) space)
  const counts: number[] = new Array(26).fill(0);
  const aCode: number = "a".charCodeAt(0);

  // ধাপ ১: ম্যাগাজিনে কোন অক্ষর কয়টি আছে তা গুনে রাখি
  for (let i: number = 0; i < magazine.length; i++) {
    counts[magazine.charCodeAt(i) - aCode]++;
  }

  // ধাপ ২: র‍্যানসম নোটের প্রতিটি অক্ষর ম্যাগাজিনের স্টক থেকে খরচ করি
  for (let i: number = 0; i < ransomNote.length; i++) {
    const index: number = ransomNote.charCodeAt(i) - aCode;
    // স্টক ০ মানে এই অক্ষরটি ম্যাগাজিনে পর্যাপ্ত নেই
    if (counts[index] === 0) {
      return false;
    }
    // একটি অক্ষর ব্যবহার করেছি, তাই স্টক ১ কমাই
    counts[index]--;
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
  console.log("--- Running Tests for LeetCode 383: Ransom Note ---\n");

  assertEqual(canConstruct("a", "b"), false, "Single mismatch");
  assertEqual(canConstruct("aa", "ab"), false, "Insufficient duplicates");
  assertEqual(canConstruct("aa", "aab"), true, "Valid construction");
  assertEqual(canConstruct("hello", "hi"), false, "Note longer than magazine");
  assertEqual(canConstruct("leetcode", "edocteelxyz"), true, "Reordered letters");
  assertEqual(canConstructBruteForce("aa", "aab"), true, "Brute force sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
