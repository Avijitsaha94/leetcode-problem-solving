/**
 * 14. Longest Common Prefix
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Naive Approach - Sort First & Last, O(S log n)):
 *    সবগুলো শব্দকে অ্যালফাবেটিক্যালি সর্ট করে শুধু প্রথম ও শেষ শব্দ তুলনা করা।
 *    অথবা প্রথম শব্দটিকে প্রিফিক্স ধরে প্রতিটি শব্দের সাথে মেলানো ও ছাঁটা।
 *    সমস্যা (Bottleneck): সর্টিং করলে অযথা O(n log n) তুলনার খরচ লাগে, আর
 *    সব শব্দের শেষে ছোট শব্দ থাকলেও শুরুতে বড় অংশ স্ক্যান হতে পারে।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - Vertical Scanning, O(S) time, O(1) space):
 *    আমরা কলাম ধরে ধরে এগোব (Vertical Scanning): প্রথম শব্দের ০ নম্বর অক্ষর
 *    সব শব্দের ০ নম্বর অক্ষরের সাথে মেলাব, তারপর ১ নম্বর, এভাবে সামনে যাব।
 *    যে কোনো একটি শব্দে অমিল পেলে বা কোনো শব্দ আগেই শেষ হয়ে গেলে ঠিক তখনই
 *    `firstWord.slice(0, i)` রিটার্ন করে থেমে যাব—বাকি অক্ষর আর দেখতেই হবে না!
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): strs = ["flower", "flow", "flight"]
 *    - i=0 ('f'): "flow"[0]='f', "flight"[0]='f' -> মিলেছে
 *    - i=1 ('l'): "flow"[1]='l', "flight"[1]='l' -> মিলেছে
 *    - i=2 ('o'): "flow"[2]='o', "flight"[2]='i' -> অমিল! return "fl"
 *
 * Time Complexity:  O(S) - যেখানে S হলো সব শব্দের মোট অক্ষরের সংখ্যা (অমিল পেলেই থামে)।
 * Space Complexity: O(1) - আউটপুট স্লাইস ছাড়া বাড়তি কোনো মেমরি লাগে না।
 * ============================================================================
 */

// --- Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function longestCommonPrefix(strs: string[]): string {
  // গার্ড: অ্যারে ফাঁকা হলে কোনো সাধারণ প্রিফিক্স থাকা সম্ভব নয়
  if (strs.length === 0) return "";

  // প্রথম শব্দটিকে রেফারেন্স হিসেবে ধরি (সাধারণ প্রিফিক্স এর চেয়ে বড় হতে পারবে না)
  const firstWord: string = strs[0];

  // কলাম ধরে প্রতিটি অক্ষরের ইনডেক্স i (0 থেকে firstWord.length - 1) স্ক্যান করি
  for (let i: number = 0; i < firstWord.length; i++) {
    // প্রথম শব্দের i-তম অক্ষরটি ধরে রাখি
    const currentChar: string = firstWord[i];

    // বাকি সব শব্দের (j = 1 থেকে শেষ পর্যন্ত) i-তম অবস্থানের সাথে তুলনা করি
    for (let j: number = 1; j < strs.length; j++) {
      // যদি কোনো শব্দ i অবস্থানের আগেই শেষ হয়ে যায় (i >= strs[j].length)
      // অথবা তার i-তম অক্ষর currentChar-এর সাথে না মেলে, তবে ০ থেকে i-এর আগ পর্যন্তই উত্তর
      if (i >= strs[j].length || strs[j][i] !== currentChar) {
        return firstWord.slice(0, i);
      }
    }
  }

  // কোনো অমিল ছাড়াই প্রথম শব্দ শেষ হলে পুরো firstWord-ই কমন প্রিফিক্স
  return firstWord;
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
  console.log("--- LeetCode 14: Longest Common Prefix ---\n");

  assertEqual(longestCommonPrefix(["flower", "flow", "flight"]), "fl", "Standard prefix");
  assertEqual(longestCommonPrefix(["dog", "racecar", "car"]), "", "No common prefix");
  assertEqual(longestCommonPrefix(["alone"]), "alone", "Single word");
  assertEqual(longestCommonPrefix(["ab", "a"]), "a", "One word is a complete prefix of others");
  assertEqual(longestCommonPrefix(["", "abc"]), "", "Contains empty string");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
