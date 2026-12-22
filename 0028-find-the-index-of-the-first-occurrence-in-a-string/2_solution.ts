/**
 * 28. Find the Index of the First Occurrence in a String
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force with Substring Slicing - O(n * m) time, O(m) space):
 *    `haystack`-এর প্রতিটি ইনডেক্স `i` থেকে `m` দৈর্ঘ্যের সাবস্ট্রিং `slice(i, i + m)`
 *    কেটে নিয়ে `needle`-এর সাথে সরাসরি তুলনা করি।
 *    সমস্যা (Bottleneck): প্রতি ধাপে নতুন স্ট্রিং তৈরি করায় অতিরিক্ত O(m) মেমোরি খরচ
 *    হচ্ছে এবং প্রথম অক্ষর না মিললেও পুরো সাবস্ট্রিং কাটা হচ্ছে।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - O(n * m) time, O(1) space):
 *    নতুন সাবস্ট্রিং না কেটে `i` থেকে `(n - m)` পর্যন্ত স্লাইডিং উইন্ডো চালিয়ে
 *    অক্ষর-বাই-অক্ষর (`haystack[i + j] === needle[j]`) ম্যাচ করব।
 *    প্রথম অক্ষর না মিললেই সাথে সাথে পরের `i`-তে চলে যাবে (early exit), এবং কোনো
 *    অতিরিক্ত মেমোরি লাগবে না। (আরও বড় স্ট্রিংয়ের জন্য KMP অ্যালগরিদম O(n + m) দেয়,
 *    তবে ইন্টারভিউ ও সাধারণ কেসে O(1) স্পেসের টু-পয়েন্টার সবচেয়ে পরিষ্কার)।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): haystack = "mississippi", needle = "issip"
 *    - i = 0 ('m' !== 'i') -> skip
 *    - i = 1 ('i' === 'i', 's' === 's', 's' === 's', 'i' === 'i', 's' !== 'p') -> mismatch
 *    - i = 4 ('i','s','s','i','p' সব মিলেছে, j === 5) -> return 4
 * ============================================================================
 */

// --- পদ্ধতি ১: Brute Force (সাবস্ট্রিং স্লাইসিং - O(m) extra space) ---
function strStrBruteForce(haystack: string, needle: string): number {
  const n: number = haystack.length;
  const m: number = needle.length;
  if (m === 0) return 0;

  // প্রতিটি সম্ভাব্য শুরুর ইনডেক্স থেকে m দৈর্ঘ্যের সাবস্ট্রিং কেটে তুলনা করি
  for (let i: number = 0; i <= n - m; i++) {
    if (haystack.slice(i, i + m) === needle) {
      return i;
    }
  }
  return -1;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function strStr(haystack: string, needle: string): number {
  const n: number = haystack.length;
  const m: number = needle.length;

  // needle ফাঁকা হলে নিয়ম অনুযায়ী ইনডেক্স ০ রিটার্ন করতে হয়
  if (m === 0) return 0;
  // needle মূল স্ট্রিংয়ের চেয়ে বড় হলে কখনোই ম্যাচ করা সম্ভব নয়
  if (m > n) return -1;

  // কেবল (n - m) পর্যন্ত লুপ চালাব, কারণ এর পরের অংশের দৈর্ঘ্য needle-এর চেয়ে ছোট
  for (let i: number = 0; i <= n - m; i++) {
    let j: number = 0;

    // কোনো নতুন স্ট্রিং তৈরি না করেই অক্ষর-বাই-অক্ষর ম্যাচ চেক করি
    while (j < m && haystack[i + j] === needle[j]) {
      j++;
    }

    // যদি j === m হয়, তার মানে needle-এর সবগুলো অক্ষর পরপর মিলে গেছে
    if (j === m) {
      return i;
    }
  }

  // কোথাও ম্যাচ না পেলে -১ রিটার্ন করি
  return -1;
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
  console.log("--- LeetCode 28: Find the Index of the First Occurrence in a String ---\n");

  assertEqual(strStr("sadbutsad", "sad"), 0, "Multiple occurrences (return first)");
  assertEqual(strStr("leetcode", "leeto"), -1, "Not found");
  assertEqual(strStr("mississippi", "issip"), 4, "Overlapping partial match");
  assertEqual(strStr("ab", "abc"), -1, "Needle longer than haystack");
  assertEqual(strStr("hello", "lo"), 3, "Match at the very end");
  assertEqual(strStrBruteForce("mississippi", "issip"), 4, "Brute force sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
