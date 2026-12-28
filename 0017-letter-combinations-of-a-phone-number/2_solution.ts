/**
 * 17. Letter Combinations of a Phone Number
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Iterative Expansion vs Backtracking Decision Tree)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Iterative Expansion):
 *    শুরুতে `[""]` রাখি, তারপর প্রতিটি ডিজিটের জন্য আগের সব কম্বিনেশনের পেছনে
 *    নতুন ডিজিটের প্রতিটি অক্ষর বসিয়ে নতুন অ্যারে বানাই।
 *    সমস্যা (Bottleneck): প্রতি ধাপে অস্থায়ী (intermediate) অ্যারে ও স্ট্রিং
 *    তৈরি হয়ে বাড়তি মেমোরি খরচ হয়।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - Backtracking DFS):
 *    ডিজিটগুলোর প্রতিটি ইনডেক্সকে একটি **সিদ্ধান্ত গাছের (Decision Tree)** লেভেল
 *    হিসেবে ভাবি!
 *    - `path: string[]` অ্যারেতে একটি অক্ষর `push` করি -> পরের ডিজিটে (`index + 1`) যাই
 *      -> কাজ শেষে `pop()` করে আগের অবস্থায় ফিরে আসি (**Backtrack**)!
 *    - যখন `index === digits.length` হয়, তখন `path.join("")` করে রেজাল্টে রাখি।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): digits = "23"
 *    - index=0 ('2'="abc"): path=['a'] -> index=1 ('3'="def")
 *      - path=['a','d'] -> index=2 -> push "ad" -> pop 'd'
 *      - path=['a','e'] -> index=2 -> push "ae" -> pop 'e'
 *      - path=['a','f'] -> index=2 -> push "af" -> pop 'f'
 *    - pop 'a', এবার path=['b'] দিয়ে একইভাবে "bd","be","bf"...
 *
 * Time Complexity:  O(4^n * n) - প্রতিটি ডিজিটে সর্বোচ্চ ৪টি অক্ষর ('7'/'9') এবং join করতে O(n)।
 * Space Complexity: O(n)       - রিকার্সন স্ট্যাক ও `path` অ্যারে (আউটপুট ছাড়া)।
 * ============================================================================
 */

// --- পদ্ধতি ১: Iterative Cartesian Expansion (বিকল্প সমাধান) ---
function letterCombinationsIterative(digits: string): string[] {
  if (digits.length === 0) return [];

  const phoneMap: Record<string, string> = {
    "2": "abc", "3": "def", "4": "ghi", "5": "jkl",
    "6": "mno", "7": "pqrs", "8": "tuv", "9": "wxyz",
  };

  let combos: string[] = [""];
  for (const digit of digits) {
    const nextCombos: string[] = [];
    for (const prefix of combos) {
      for (const ch of phoneMap[digit]) {
        nextCombos.push(prefix + ch);
      }
    }
    combos = nextCombos;
  }

  return combos;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function letterCombinations(digits: string): string[] {
  // এজ কেস: ইনপুট ফাঁকা হলে কোনো কম্বিনেশন নেই, তাই সরাসরি [] রিটার্ন করি
  if (digits.length === 0) return [];

  // প্রতিটি ডিজিটের বিপরীতে ফোনের কীপ্যাড অক্ষরগুলোর ম্যাপিং
  const phoneMap: Record<string, string> = {
    "2": "abc",
    "3": "def",
    "4": "ghi",
    "5": "jkl",
    "6": "mno",
    "7": "pqrs",
    "8": "tuv",
    "9": "wxyz",
  };

  const result: string[] = [];
  // বর্তমান পাথের অক্ষরগুলো ধরে রাখার মিউটেবল বাফার (বারবার নতুন স্ট্রিং বানানো এড়াতে)
  const path: string[] = [];

  // index = বর্তমানে digits-এর কোন পজিশনের জন্য অক্ষর বাছাই করছি
  function backtrack(index: number): void {
    // বেস কেস: সবগুলো ডিজিটের জন্য অক্ষর বাছাই শেষ -> পূর্ণ স্ট্রিং তৈরি করে সেভ করি
    if (index === digits.length) {
      result.push(path.join(""));
      return;
    }

    // বর্তমান ডিজিটের সম্ভাব্য সব অক্ষর নিয়ে এক এক করে চেষ্টা করি
    const letters: string = phoneMap[digits[index]];
    for (const ch of letters) {
      // ১. Choose: বর্তমান অক্ষরটি পাথে যোগ করি
      path.push(ch);
      // ২. Explore: পরের ডিজিটের (index + 1) জন্য রিকার্সন চালাই
      backtrack(index + 1);
      // ৩. Un-choose (Backtrack): পরের অক্ষরের জন্য পাথ থেকে শেষ অক্ষরটি সরিয়ে ফেলি
      path.pop();
    }
  }

  // ০ নম্বর ডিজিট থেকে ব্যাকট্র্যাকিং শুরু করি
  backtrack(0);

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
  console.log("--- LeetCode 17: Letter Combinations of a Phone Number ---\n");

  assertEqual(
    letterCombinations("23"),
    ["ad", "ae", "af", "bd", "be", "bf", "cd", "ce", "cf"],
    'Example 1 ("23")'
  );
  assertEqual(
    letterCombinationsIterative("23"),
    ["ad", "ae", "af", "bd", "be", "bf", "cd", "ce", "cf"],
    'Iterative sanity ("23")'
  );
  assertEqual(letterCombinations(""), [], 'Example 2 ("")');
  assertEqual(letterCombinations("2"), ["a", "b", "c"], 'Example 3 ("2")');
  assertEqual(letterCombinations("7").length, 4, 'Digit "7" has 4 letters (pqrs)');
}

runTests();

export {}; // ফাইলটিকে আলাদা TypeScript মডিউল হিসেবে রাখে, যাতে অন্য ফাইলের সাথে নাম কনফ্লিক্ট না হয়
