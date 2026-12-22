/**
 * 125. Valid Palindrome
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force - O(n) time, O(n) space):
 *    ইনপুট স্ট্রিং থেকে কেবল alphanumeric অক্ষরগুলো নিয়ে lowercase করে একটি
 *    নতুন স্ট্রিং বানাই, তারপর সেটিকে উল্টে (reverse) আসল পরিষ্কার স্ট্রিংয়ের
 *    সাথে তুলনা করি।
 *    সমস্যা (Bottleneck): নতুন স্ট্রিং ও তার রিভার্স কপি বানাতে অতিরিক্ত O(n) মেমোরি লাগে।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - Two Pointers, O(n) time, O(1) space):
 *    নতুন স্ট্রিং না বানিয়েই আমরা দুপাশ থেকে দুটো পয়েন্টার (`left` ও `right`)
 *    চালিয়ে মাঝের দিকে আসব। পথে কোনো non-alphanumeric অক্ষর পড়লে সেটিকে
 *    স্কিপ করে যাব, আর দুপাশের বৈধ অক্ষর দুটোকে ছোট হাতের (lowercase) করে
 *    মিলিয়ে দেখব।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): s = "A man, a plan, a canal: Panama"
 *    - left=0 ('A'), right=29 ('a'): 'a' === 'a' -> মিলেছে, সামনে আগাই
 *    - left=1 (' '), স্কিপ করে left=2 ('m'); right=28 ('m'): 'm' === 'm'
 *    - এভাবে মাঝখানে left >= right পর্যন্ত সব মিললে -> return true
 * ============================================================================
 */

// --- পদ্ধতি ১: Brute Force (সহজ চিন্তা বোঝার জন্য) ---
function isPalindromeBruteForce(s: string): boolean {
  // কেবল অক্ষর ও সংখ্যাগুলো ছোট হাতের করে নতুন স্ট্রিংয়ে জমাই
  const cleaned: string[] = [];
  for (let i: number = 0; i < s.length; i++) {
    const ch = s[i].toLowerCase();
    if ((ch >= "a" && ch <= "z") || (ch >= "0" && ch <= "9")) {
      cleaned.push(ch);
    }
  }
  const forward: string = cleaned.join("");
  const backward: string = cleaned.reverse().join("");
  return forward === backward;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function isPalindrome(s: string): boolean {
  // Regex-এর ঝামেলা ও অতিরিক্ত মেমোরি এড়াতে ASCII কোড দিয়ে alphanumeric চেক করি
  function isAlphaNumeric(char: string): boolean {
    const code: number = char.charCodeAt(0);
    return (
      (code >= 48 && code <= 57) ||  // '0' - '9'
      (code >= 65 && code <= 90) ||  // 'A' - 'Z'
      (code >= 97 && code <= 122)    // 'a' - 'z'
    );
  }

  // স্ট্রিংয়ের দুই প্রান্ত থেকে তুলনা শুরু করার জন্য দুটি পয়েন্টার
  let left: number = 0;
  let right: number = s.length - 1;

  // যতক্ষণ দুই পয়েন্টার একে অপরকে অতিক্রম না করে ততক্ষণ চেক চলবে
  while (left < right) {
    // বাম দিকে কোনো স্পেস বা চিহ্ন থাকলে তা স্কিপ করি; left < right গার্ড দেই যাতে বাউন্ডারির বাইরে না যায়
    while (left < right && !isAlphaNumeric(s[left])) {
      left++;
    }

    // একইভাবে ডান দিকেও অপ্রয়োজনীয় অক্ষর স্কিপ করি
    while (left < right && !isAlphaNumeric(s[right])) {
      right--;
    }

    // বড়/ছোট হাতের পার্থক্য দূর করতে দুটোকেই lowercase করে তুলনা করি; না মিললেই palindrome নয়
    if (s[left].toLowerCase() !== s[right].toLowerCase()) {
      return false;
    }

    // মিলে গেছে, তাই দুই প্রান্ত থেকেই ভেতরের দিকে এক ধাপ করে এগোই
    left++;
    right--;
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
  console.log("--- LeetCode 125: Valid Palindrome ---\n");

  assertEqual(isPalindrome("A man, a plan, a canal: Panama"), true, "Classic palindrome sentence");
  assertEqual(isPalindrome("race a car"), false, "Not a palindrome");
  assertEqual(isPalindrome(" "), true, "Only spaces / punctuation");
  assertEqual(isPalindrome("0P"), false, "Numbers and letters");
  assertEqual(isPalindrome("1a2b2a1"), true, "Alphanumeric palindrome");
  assertEqual(isPalindromeBruteForce("A man, a plan, a canal: Panama"), true, "Brute force sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
