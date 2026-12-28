/**
 * 77. Combinations
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Basic Backtracking -> Backtracking with Pruning)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Basic Backtracking):
 *    `start` থেকে `n` পর্যন্ত প্রতিটি সংখ্যা বেছে নিয়ে `path`-এ রাখি, পরের ধাপে
 *    `i + 1` থেকে খুঁজি (যাতে `[1,2]` ও `[2,1]` ডুপ্লিকেট না হয়), এবং ফিরে এসে
 *    `path.pop()` করি।
 *    সমস্যা (Bottleneck): যদি `n = 4, k = 2` হয় এবং `path = []`, তবুও লুপ `i = 4`
 *    পর্যন্ত যায় — অথচ ৪-এর পর আর কোনো সংখ্যাই বাকি নেই! এতে অযথা ডেড-এন্ড
 *    রিকার্সন কল হয়।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - Upper-Bound Pruning):
 *    আরও কয়টি সংখ্যা দরকার: `remaining = k - path.length`।
 *    তাহলে `i`-এর সর্বোচ্চ মান হতে পারে: `maxStart = n - remaining + 1`!
 *    এর চেয়ে বড় `i` নিলে বাকি সংখ্যাগুলো দিয়ে কখনোই `k` সাইজের কম্বিনেশন বানানো সম্ভব নয়।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): n = 4, k = 2
 *    - start=1, remaining=2, maxStart = 4 - 2 + 1 = 3 (4 নিতেই হবে না!)
 *      - i=1 -> path=[1], remaining=1, maxStart=4 -> [1,2], [1,3], [1,4]
 *      - i=2 -> path=[2], remaining=1, maxStart=4 -> [2,3], [2,4]
 *      - i=3 -> path=[3], remaining=1, maxStart=4 -> [3,4]
 *
 * Time Complexity:  O(C(n, k) * k) - প্রতিটি বৈধ কম্বিনেশন কপি করতে O(k)।
 * Space Complexity: O(k)           - রিকার্সন স্ট্যাক ও `path` অ্যারে (আউটপুট ছাড়া)।
 * ============================================================================
 */

// --- পদ্ধতি ১: প্রুনিং ছাড়া সাধারণ ব্যাকট্র্যাকিং (বিকল্প তুলনা) ---
function combineNoPruning(n: number, k: number): number[][] {
  const result: number[][] = [];
  const path: number[] = [];

  function backtrack(start: number): void {
    if (path.length === k) {
      result.push([...path]);
      return;
    }

    for (let i: number = start; i <= n; i++) {
      path.push(i);
      backtrack(i + 1);
      path.pop();
    }
  }

  backtrack(1);
  return result;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function combine(n: number, k: number): number[][] {
  const result: number[][] = [];
  // বর্তমান কম্বিনেশনের সংখ্যাগুলো রাখার মিউটেবল অ্যারে
  const path: number[] = [];

  function backtrack(start: number): void {
    // বেস কেস: path-এ ঠিক kটি সংখ্যা জমে গেছে -> একটি কপি (snapshot) সেভ করি
    if (path.length === k) {
      // [...path] না দিলে পরের pop()-এ রেজাল্টের ভেতরের অ্যারেও বদলে যাবে!
      result.push([...path]);
      return;
    }

    // কম্বিনেশন পূর্ণ করতে এখনো কয়টি সংখ্যা বাকি আছে
    const remaining: number = k - path.length;
    // প্রুনিং সীমা: এর চেয়ে বড় সংখ্যা থেকে শুরু করলে পর্যাপ্ত সংখ্যা আর অবশিষ্ট থাকবে না
    const maxStart: number = n - remaining + 1;

    for (let i: number = start; i <= maxStart; i++) {
      // ১. Choose: বর্তমান সংখ্যাটি বেছে নিই
      path.push(i);
      // ২. Explore: সবসময় (i + 1) থেকে খুঁজি যাতে অর্ডার ডুপ্লিকেট ([1,2] ও [2,1]) না হয়
      backtrack(i + 1);
      // ৩. Un-choose (Backtrack): পরের সংখ্যার জন্য শেষ মানটি সরিয়ে দিই
      path.pop();
    }
  }

  // রেঞ্জ [1, n] হওয়ায় 1 থেকে ব্যাকট্র্যাকিং শুরু করি
  backtrack(1);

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
  console.log("--- LeetCode 77: Combinations ---\n");

  assertEqual(
    combine(4, 2),
    [[1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4]],
    "Example 1 (n=4, k=2)"
  );
  assertEqual(
    combineNoPruning(4, 2),
    [[1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4]],
    "No-pruning sanity (n=4, k=2)"
  );
  assertEqual(combine(1, 1), [[1]], "Example 2 (n=1, k=1)");
  assertEqual(combine(3, 3), [[1, 2, 3]], "k === n (single combination)");
}

runTests();

export {}; // ফাইলটিকে আলাদা TypeScript মডিউল হিসেবে রাখে, যাতে অন্য ফাইলের সাথে নাম কনফ্লিক্ট না হয়
