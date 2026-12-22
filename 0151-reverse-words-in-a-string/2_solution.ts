/**
 * 151. Reverse Words in a String
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Naive / Built-in - O(n) time, O(n) space):
 *    স্ট্রিংয়ের দুই পাশের স্পেস `trim()` করে, রেজেক্স `/\s+/` দিয়ে শব্দগুলোকে
 *    `split` করে অ্যারে বানাই, তারপর `reverse()` করে `" "` দিয়ে `join` করি।
 *    সমস্যা (Bottleneck): রেজেক্স ইঞ্জিন ও একাধিক ইন্টারমিডিয়েট অ্যারে তৈরি হয়;
 *    ইন্টারভিউতে সাধারণত রেজেক্স/বিল্ট-ইন চেইন ছাড়া ম্যানুয়াল পয়েন্টার দিয়ে
 *    শব্দ আলাদা করার দক্ষতা দেখা হয়।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - O(n) time, O(n) space):
 *    ডান দিক (শেষ) থেকে বাম দিকে একটাই লুপ চালাব!
 *    প্রতি ধাপে প্রথমে বাড়তি স্পেসগুলো স্কিপ করব, তারপর একটি শব্দের শেষ ও শুরু
 *    ইনডেক্স চিহ্নিত করে `slice` দিয়ে শব্দটি তুলে অ্যারেতে রাখব। শেষে সব শব্দ
 *    একটি করে স্পেস দিয়ে জোড়া দিলেই উল্টানো বাক্য তৈরি হয়ে যাবে।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): s = "  hello world  "
 *    - ডান থেকে স্পেস স্কিপ -> i = 12 ('d')
 *    - end = 12, বামে গিয়ে স্পেস পেল i = 7 -> slice(8, 13) = "world"
 *    - স্পেস স্কিপ -> i = 6 ('o')
 *    - end = 6, বামে গিয়ে স্পেস পেল i = 1 -> slice(2, 7) = "hello"
 *    - সামনের স্পেস স্কিপ -> i = -1 -> break
 *    - Return "world hello"
 * ============================================================================
 */

// --- পদ্ধতি ১: Naive / Built-in (সহজ চিন্তা বোঝার জন্য) ---
function reverseWordsNaive(s: string): string {
  // দুই পাশের স্পেস কেটে, এক বা একাধিক স্পেস দিয়ে ভাগ করে উল্টে জোড়া দিই
  return s.trim().split(/\s+/).reverse().join(" ");
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function reverseWords(s: string): string {
  // উল্টানো ক্রমে পাওয়া শব্দগুলো জমা রাখার অ্যারে
  const words: string[] = [];

  // ডান দিক থেকে স্ক্যান শুরু করি যাতে শব্দগুলো স্বাভাবিকভাবেই উল্টো অর্ডারে পাওয়া যায়
  let i: number = s.length - 1;

  while (i >= 0) {
    // ধাপ ১: শব্দের ডান পাশের সব বাড়তি স্পেস এড়িয়ে যাই
    while (i >= 0 && s[i] === " ") {
      i--;
    }

    // স্পেস পেরোতে গিয়ে স্ট্রিংয়ের শুরুর আগেই চলে এলে আর কোনো শব্দ বাকি নেই
    if (i < 0) break;

    // ধাপ ২: এখানে অবশ্যই একটি শব্দের শেষ অক্ষর আছে; শেষ ইনডেক্সটি ধরে রাখি
    const end: number = i;

    // এবার বাম দিকে হাঁটতে থাকি যতক্ষণ না পরের স্পেস বা স্ট্রিংয়ের শুরু পাওয়া যায়
    while (i >= 0 && s[i] !== " ") {
      i--;
    }

    // i এখন শব্দের ঠিক আগের স্পেস (বা -1) এ আছে, তাই শব্দটি হবে (i + 1) থেকে (end + 1) পর্যন্ত
    words.push(s.slice(i + 1, end + 1));
  }

  // সব শব্দকে ঠিক একটি করে স্পেস দিয়ে যুক্ত করে রিটার্ন করি (অতিরিক্ত কোনো স্পেস থাকবে না)
  return words.join(" ");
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
  console.log("--- LeetCode 151: Reverse Words in a String ---\n");

  assertEqual(reverseWords("the sky is blue"), "blue is sky the", "Test 1: Standard sentence");
  assertEqual(reverseWords("  hello world  "), "world hello", "Test 2: Leading and trailing spaces");
  assertEqual(reverseWords("a good   example"), "example good a", "Test 3: Multiple spaces between words");
  assertEqual(reverseWords("   TypeScript   "), "TypeScript", "Test 4: Single word with spaces");
  assertEqual(reverseWords("  LeetCode 151  is   fun "), "fun is 151 LeetCode", "Test 5: Alphanumeric words");
  assertEqual(reverseWordsNaive("  hello world  "), "world hello", "Naive sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
