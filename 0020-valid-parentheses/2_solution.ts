/**
 * 20. Valid Parentheses
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force - Repeated Pair Replacement, O(n^2) time):
 *    স্ট্রিং থেকে বারবার পাশাপাশি থাকা বৈধ জোড়া "()", "{}", "[]" মুছে ফেলি
 *    যতক্ষণ না আর কিছু মোছা যায়। শেষে স্ট্রিং ফাঁকা হলে true, নাহলে false।
 *    সমস্যা (Bottleneck): প্রতিটি রিপিটেশনে পুরো স্ট্রিং স্ক্যান ও নতুন স্ট্রিং
 *    তৈরি করতে O(n) লাগে, যা সব মিলিয়ে O(n^2) সময় নেয়।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - LIFO Stack, O(n) time, O(n) space):
 *    সবচেয়ে শেষে খোলা ব্র্যাকেটটিই সবার আগে বন্ধ হতে হবে (Last-In, First-Out)!
 *    তাই ওপেনিং ব্র্যাকেট দেখলে Stack-এ রাখব, আর ক্লোজিং ব্র্যাকেট দেখলে Stack-এর
 *    সবার উপরের (`pop()`) ব্র্যাকেটের সাথে মেলে কিনা দেখব। শেষে Stack ফাঁকা থাকলেই Valid!
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): s = "([])"
 *    - '(' -> push '(' -> stack: ['(']
 *    - '[' -> push '[' -> stack: ['(', '[']
 *    - ']' -> pop '[' === matchingOpen[']'] -> stack: ['(']
 *    - ')' -> pop '(' === matchingOpen[')'] -> stack: []
 *    - শেষে stack ফাঁকা -> return true
 *
 * Time Complexity:  O(n) - স্ট্রিং-এর প্রতিটি অক্ষর একবারই প্রসেস হয়।
 * Space Complexity: O(n) - সবচেয়ে খারাপ ক্ষেত্রে স্ট্যাকে nটি ওপেনিং ব্র্যাকেট থাকতে পারে।
 * ============================================================================
 */

// --- পদ্ধতি ১: Brute Force (সহজ চিন্তা বোঝার জন্য) ---
function isValidBruteForce(s: string): boolean {
  let prev: string = "";
  let curr: string = s;

  // কোনো পরিবর্তন হওয়া বন্ধ না হওয়া পর্যন্ত পাশাপাশি থাকা জোড়াগুলো মুছে ফেলি
  while (curr !== prev) {
    prev = curr;
    curr = curr.replace("()", "").replace("{}", "").replace("[]", "");
  }

  return curr.length === 0;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function isValid(s: string): boolean {
  // দ্রুত বাতিল (Guard): বিজোড় দৈর্ঘ্যের স্ট্রিং কখনোই জোড়ায় জোড়ায় ব্যালেন্সড হতে পারে না
  if (s.length % 2 !== 0) return false;

  // প্রতিটি ক্লোজিং ব্র্যাকেটের বিপরীতে কোন ওপেনিং ব্র্যাকেট দরকার তার ম্যাপ
  const matchingOpen: Record<string, string> = {
    ")": "(",
    "}": "{",
    "]": "[",
  };

  // অ-বন্ধ (unclosed) ওপেনিং ব্র্যাকেটগুলো ক্রমানুসারে রাখার জন্য Stack
  const stack: string[] = [];

  for (const char of s) {
    if (char in matchingOpen) {
      // ক্লোজিং ব্র্যাকেট পেলে স্ট্যাক ফাঁকা থাকতে পারবে না এবং শীর্ষ উপাদানটিই এর জোড়া হতে হবে
      if (stack.length === 0 || stack.pop() !== matchingOpen[char]) {
        return false;
      }
    } else {
      // ওপেনিং ব্র্যাকেট হলে ভবিষ্যতে ক্লোজ করার জন্য স্ট্যাকে পুশ করি
      stack.push(char);
    }
  }

  // সব ব্র্যাকেট ঠিকমতো বন্ধ হয়ে গেলে স্ট্যাকে আর কোনো ওপেনিং ব্র্যাকেট অবশিষ্ট থাকবে না
  return stack.length === 0;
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
  console.log("--- LeetCode 20: Valid Parentheses ---\n");

  assertEqual(isValid("()"), true, "Single pair");
  assertEqual(isValid("()[]{}"), true, "Multiple sequential pairs");
  assertEqual(isValid("(]"), false, "Mismatched pair");
  assertEqual(isValid("([])"), true, "Nested valid pairs");
  assertEqual(isValid("([)]"), false, "Interleaved invalid pairs");
  assertEqual(isValid("(("), false, "Unclosed opening brackets");
  assertEqual(isValidBruteForce("([])"), true, "Brute force sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
