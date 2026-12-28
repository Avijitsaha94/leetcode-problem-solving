/**
 * 52. N-Queens II
 *
 * ============================================================================
 * চিন্তা করার ধাপ (বোর্ড স্ক্যান Naive -> O(1) Set-ভিত্তিক Backtracking)
 * ============================================================================
 * ১. সাধারণ চিন্তা (বোর্ড বানিয়ে প্রতিবার স্ক্যান):
 *    একটি `n x n` বোর্ড বানিয়ে প্রতিবার কোনো ঘরে কুইন বসানোর আগে ওপরের সব সারি
 *    এবং দুই কর্ণ বরাবর লুপ চালিয়ে চেক করা -> প্রতিটি চেকে O(n) সময় নষ্ট হয়।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - Row-by-Row + O(1) Math Invariant):
 *    - প্রতি সারিতে (`row = 0..n-1`) **ঠিক ১টি করে কুইন** বসাব -> সারি-সংঘর্ষ অটোমেটিক শূন্য!
 *    - আর ৩টি Set রাখব মাত্র O(1) সময়ে সংঘর্ষ ধরার জন্য:
 *      ১) `cols`: একই কলাম হলে `col` একই।
 *      ২) `diag1` (`\` কর্ণ): বাম-উপর থেকে ডান-নিচ কর্ণে **`row - col` সবসময় ধ্রুবক!**
 *      ৩) `diag2` (`/` কর্ণ): ডান-উপর থেকে বাম-নিচ কর্ণে **`row + col` সবসময় ধ্রুবক!**
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): n = 4
 *    - row=0, col=1: cols={1}, d1={-1}, d2={1}
 *    - row=1, col=3: cols={1,3}, d1={-1,-2}, d2={1,4}
 *    - row=2, col=0: cols={1,3,0}, d1={-1,-2,2}, d2={1,4,2}
 *    - row=3, col=2: নিরাপদ! row===4 -> count++ (1ম সমাধান)। একইভাবে ২য়টি মিলে উত্তর 2!
 *
 * Time Complexity:  O(n!) - প্রতিটি সারিতে কলাম ও কর্ণের বাধায় অনেক শাখা আগেই কেটে যায়।
 * Space Complexity: O(n)  - ৩টি Set এবং রিকার্সন স্ট্যাকের গভীরতা n।
 * ============================================================================
 */

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function totalNQueens(n: number): number {
  // মোট বৈধ সমাধানের সংখ্যা
  let count: number = 0;

  // কোন কোন কলাম, প্রধান কর্ণ (\) এবং বিপরীত কর্ণ (/) ইতিমধ্যে দখল হয়ে গেছে তা O(1)-এ ট্র্যাক করি
  const cols = new Set<number>();
  const diag1 = new Set<number>(); // row - col সবসময় সমান থাকে (\ কর্ণ)
  const diag2 = new Set<number>(); // row + col সবসময় সমান থাকে (/ কর্ণ)

  // প্রতিটি সারিতে ঠিক ১টি করে কুইন বসানোর ব্যাকট্র্যাকিং ফাংশন
  function backtrack(row: number): void {
    // বেস কেস: ০ থেকে n - 1 সব সারিতে সফলভাবে কুইন বসানো শেষ!
    if (row === n) {
      count++;
      return;
    }

    // বর্তমান সারির প্রতিটি কলামে কুইন বসিয়ে চেষ্টা করি
    for (let col: number = 0; col < n; col++) {
      const d1: number = row - col;
      const d2: number = row + col;

      // এই কলাম বা দুই কর্ণের যেকোনো একটিতে আগে থেকেই কুইন থাকলে এখানে বসানো যাবে না
      if (cols.has(col) || diag1.has(d1) || diag2.has(d2)) {
        continue;
      }

      // ১. Choose: কুইন বসিয়ে কলাম ও দুই কর্ণ দখল করি
      cols.add(col);
      diag1.add(d1);
      diag2.add(d2);

      // ২. Explore: পরের সারিতে (row + 1) যাই
      backtrack(row + 1);

      // ৩. Un-choose (Backtrack): পরের কলামের জন্য কুইনটি তুলে নিয়ে চিহ্নগুলো মুছে দিই
      cols.delete(col);
      diag1.delete(d1);
      diag2.delete(d2);
    }
  }

  // ০ নম্বর সারি থেকে শুরু করি
  backtrack(0);

  return count;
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
  console.log("--- LeetCode 52: N-Queens II ---\n");

  assertEqual(totalNQueens(1), 1, "Example 2 (n=1 -> 1)");
  assertEqual(totalNQueens(2), 0, "n=2 (Impossible -> 0)");
  assertEqual(totalNQueens(3), 0, "n=3 (Impossible -> 0)");
  assertEqual(totalNQueens(4), 2, "Example 1 (n=4 -> 2)");
  assertEqual(totalNQueens(8), 92, "Classic 8-Queens (n=8 -> 92)");
}

runTests();

export {}; // ফাইলটিকে আলাদা TypeScript মডিউল হিসেবে রাখে, যাতে অন্য ফাইলের সাথে নাম কনফ্লিক্ট না হয়
