/**
 * 39. Combination Sum
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Unsorted Backtracking -> Sorted Early-Break Pruning)
 * ============================================================================
 * ১. Combinations (77)-এর সাথে পার্থক্য কোথায়?
 *    এখানে একই সংখ্যা **যতবার খুশি ততবার** নেওয়া যাবে!
 *    তাই রিকার্সিভ কলে `i + 1`-এর বদলে আবার **`i`** পাঠাব (যাতে একই সংখ্যা আবার
 *    নেওয়া যায়, কিন্তু আগের ইনডেক্সে ফিরে গিয়ে `[2,3,2]`-এর মতো ডুপ্লিকেট না হয়!)।
 *
 * ২. অপটিমাইজেশন (Sorting + Early `break` Pruning):
 *    `candidates`-কে আগে ছোট থেকে বড় সাজিয়ে (Sort) নিলে যখনই দেখব
 *    `candidates[i] > remaining`, তখন সাথে সাথে `break` করে দেব! কারণ পরের
 *    সব সংখ্যা আরও বড়, তাই সেগুলো নিয়েও `remaining` শূন্য হবে না।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): candidates = [2, 3, 6, 7], target = 7
 *    - path=[2], rem=5 -> path=[2,2], rem=3 -> path=[2,2,2], rem=1 (2>1 -> break!)
 *                      -> path=[2,2,3], rem=0 -> PUSH [2, 2, 3]!
 *    - path=[3], rem=4 -> 3+3=6 (rem=1 -> break!)
 *    - path=[7], rem=0 -> PUSH [7]!
 *
 * Time Complexity:  O(N^(T/M + 1)) - যেখানে T = target, M = min(candidates)।
 * Space Complexity: O(T/M)         - রিকার্সন স্ট্যাক ও `path` অ্যারে (আউটপুট বাদে)।
 * ============================================================================
 */

// --- পদ্ধতি ১: সর্টিং ছাড়া ব্যাকট্র্যাকিং (বিকল্প তুলনা) ---
function combinationSumNoSort(candidates: number[], target: number): number[][] {
  const result: number[][] = [];
  const path: number[] = [];

  function backtrack(start: number, remaining: number): void {
    if (remaining === 0) {
      result.push([...path]);
      return;
    }
    if (remaining < 0) return;

    for (let i: number = start; i < candidates.length; i++) {
      path.push(candidates[i]);
      backtrack(i, remaining - candidates[i]);
      path.pop();
    }
  }

  backtrack(0, target);
  return result;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function combinationSum(candidates: number[], target: number): number[][] {
  // আগে ছোট থেকে বড় সাজিয়ে নিই, যাতে বড় সংখ্যা পেলেই লুপ `break` করতে পারি (Pruning)
  const sorted: number[] = [...candidates].sort((a, b) => a - b);
  const result: number[][] = [];
  const path: number[] = [];

  // start = কোন ইনডেক্স থেকে সংখ্যা নেওয়া শুরু করব; remaining = টার্গেট থেকে এখনো কত বাকি
  function backtrack(start: number, remaining: number): void {
    // বেস কেস: বাকি যোগফল ঠিক ০ হয়েছে -> একটি বৈধ কম্বিনেশনের কপি সেভ করি
    if (remaining === 0) {
      result.push([...path]);
      return;
    }

    for (let i: number = start; i < sorted.length; i++) {
      const num: number = sorted[i];

      // প্রুনিং: অ্যারে সাজানো থাকায় এই সংখ্যাটি remaining-এর চেয়ে বড় হলে পরের সবগুলোও বড় হবে -> break!
      if (num > remaining) break;

      // ১. Choose: সংখ্যাটি পাথে যোগ করি
      path.push(num);
      // ২. Explore: একই সংখ্যা আবার নেওয়া যাবে বলে `i + 1` নয়, সরাসরি `i` পাঠাই
      //    (কিন্তু `0` পাঠাই না, যাতে `[2,2,3]` ও `[2,3,2]` ডুপ্লিকেট না হয়)
      backtrack(i, remaining - num);
      // ৩. Un-choose (Backtrack): পরের ব্রাঞ্চের জন্য শেষ সংখ্যাটি সরিয়ে দিই
      path.pop();
    }
  }

  // ০ ইনডেক্স ও পুরো target নিয়ে শুরু করি
  backtrack(0, target);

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
  console.log("--- LeetCode 39: Combination Sum ---\n");

  assertEqual(
    combinationSum([2, 3, 6, 7], 7),
    [[2, 2, 3], [7]],
    "Example 1 ([2,3,6,7], target=7)"
  );
  assertEqual(
    combinationSumNoSort([2, 3, 6, 7], 7),
    [[2, 2, 3], [7]],
    "No-sort sanity"
  );
  assertEqual(
    combinationSum([2, 3, 5], 8),
    [[2, 2, 2, 2], [2, 3, 3], [3, 5]],
    "Example 2 ([2,3,5], target=8)"
  );
  assertEqual(combinationSum([2], 1), [], "Example 3 (No solution -> [])");
}

runTests();

export {}; // ফাইলটিকে আলাদা TypeScript মডিউল হিসেবে রাখে, যাতে অন্য ফাইলের সাথে নাম কনফ্লিক্ট না হয়
