/**
 * 58. Length of Last Word
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force / Naive - O(n) time, O(n) space):
 *    স্ট্রিংয়ের দুই পাশের বাড়তি স্পেস `trim()` দিয়ে কেটে দিয়ে, তারপর `split(" ")`
 *    দিয়ে শব্দের অ্যারে বানিয়ে একদম শেষ শব্দটির দৈর্ঘ্য রিটার্ন করি।
 *    সমস্যা (Bottleneck): `trim()` ও `split()` পুরো স্ট্রিংয়ের জন্য নতুন মেমোরি (O(n) space)
 *    তৈরি করে এবং শুরু থেকে শেষ পর্যন্ত সব শব্দই প্রসেস করে, যদিও আমাদের দরকার শুধু শেষ শব্দ।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - Reverse Traversal - O(n) time, O(1) space):
 *    কোনো অতিরিক্ত মেমোরি না নিয়ে সরাসরি স্ট্রিংয়ের একদম শেষ ইনডেক্স থেকে উল্টো দিকে স্ক্যান করব!
 *    প্রথমে শেষের বাড়তি স্পেসগুলো (`" "`) স্কিপ করব, তারপর প্রথম কোনো স্পেস বা স্ট্রিংয়ের
 *    শুরু না পাওয়া পর্যন্ত অক্ষর গুনব।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): s = "  a  "
 *    - শুরুতে i = 4, length = 0
 *    - ধাপ ১ (স্পেস স্কিপ): s[4]=" " (i=3), s[3]=" " (i=2) -> s[2]="a" তাই থামি
 *    - ধাপ ২ (অক্ষর গোনা): s[2]="a" -> length=1, i=1 -> s[1]=" " তাই থামি -> return 1
 * ============================================================================
 */

// --- পদ্ধতি ১: Brute Force / Naive (সহজ চিন্তা বোঝার জন্য) ---
function lengthOfLastWordBruteForce(s: string): number {
  // দুই পাশের স্পেস বাদ দিয়ে মাঝের এক বা একাধিক স্পেস দিয়ে ভাগ করে শব্দের অ্যারে বানাই
  const words: string[] = s.trim().split(/\s+/);
  // শেষ শব্দটির দৈর্ঘ্য রিটার্ন করি
  return words[words.length - 1].length;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function lengthOfLastWord(s: string): number {
  // একদম শেষ ইনডেক্স থেকে উল্টো দিকে যাত্রা শুরু করি
  let i: number = s.length - 1;
  let length: number = 0;

  // ধাপ ১: স্ট্রিংয়ের শেষে থাকা সব বাড়তি স্পেস স্কিপ করি, যাতে শেষ শব্দের শেষ অক্ষরে পৌঁছাতে পারি
  while (i >= 0 && s[i] === " ") {
    i--;
  }

  // ধাপ ২: এখন i শেষ শব্দের শেষ অক্ষরে আছে; স্পেস না পাওয়া বা শুরুতে (i < 0) না যাওয়া পর্যন্ত গুনি
  while (i >= 0 && s[i] !== " ") {
    length++;
    i--;
  }

  return length;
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
  console.log("--- LeetCode 58: Length of Last Word ---\n");

  assertEqual(lengthOfLastWord("Hello World"), 5, 'Test 1 ("Hello World")');
  assertEqual(
    lengthOfLastWord("   fly me   to   the moon  "),
    4,
    'Test 2 ("   fly me   to   the moon  ")'
  );
  assertEqual(lengthOfLastWord("luffy is still joyboy"), 6, 'Test 3 ("luffy is still joyboy")');
  assertEqual(lengthOfLastWord("TypeScript"), 10, 'Test 4 ("TypeScript")');
  assertEqual(lengthOfLastWord("  a  "), 1, 'Test 5 ("  a  ")');

  // Brute force sanity
  assertEqual(lengthOfLastWordBruteForce("   fly me   to   the moon  "), 4, "Brute force sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
