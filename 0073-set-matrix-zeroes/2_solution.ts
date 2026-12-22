/**
 * 73. Set Matrix Zeroes
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force / Extra Space - O(m * n) time, O(m + n) space):
 *    কোন কোন সারি (`row`) এবং কলাম (`col`) শূন্য করতে হবে তা মনে রাখার জন্য
 *    দুটো আলাদা boolean অ্যারে (বা Set) নিই। প্রথম পাসে কোথায় ০ আছে তা নোট করি,
 *    দ্বিতীয় পাসে ওই সারি ও কলামগুলো ০ করে দিই।
 *    সমস্যা (Bottleneck): অতিরিক্ত O(m + n) স্পেস ব্যবহার হচ্ছে, অথচ প্রশ্ন চায় O(1) স্পেস!
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - In-Place Markers - O(m * n) time, O(1) space):
 *    আলাদা অ্যারে না বানিয়ে ম্যাট্রিক্সের নিজের **প্রথম সারি (row 0)** আর **প্রথম কলাম (col 0)**-কেই
 *    মার্কার হিসেবে ব্যবহার করব!
 *    - তবে row 0 ও col 0-এর নিজের ভেতর আগে থেকেই ০ ছিল কিনা তা মনে রাখতে মাত্র ২টি
 *      বুলিয়ান ফ্ল্যাগ (`firstRowZero`, `firstColZero`) আলাদা রাখব।
 *    - এরপর ভেতরের অংশ `(1..m-1, 1..n-1)` স্ক্যান করে `matrix[r][c] === 0` পেলে
 *      `matrix[r][0] = 0` ও `matrix[0][c] = 0` মার্ক করব।
 *    - শেষে মার্কার দেখে ভেতরের সেল ও তারপর প্রথম সারি/কলাম আপডেট করব।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): [[1,1,1],[1,0,1],[1,1,1]]
 *    - firstRowZero = false, firstColZero = false
 *    - (1,1) এ 0 -> matrix[1][0] = 0, matrix[0][1] = 0
 *    - ভেতরের সেল আপডেট: row 1 আর col 1 শূন্য -> [[1,0,1],[0,0,0],[1,0,1]]
 * ============================================================================
 */

// --- পদ্ধতি ১: Brute Force / O(m+n) Space (সহজ চিন্তা বোঝার জন্য) ---
function setZeroesExtraSpace(matrix: number[][]): void {
  const m: number = matrix.length;
  const n: number = matrix[0].length;
  const zeroRows: boolean[] = new Array(m).fill(false);
  const zeroCols: boolean[] = new Array(n).fill(false);

  // প্রথম পাস: কোন কোন সারি ও কলামে ০ আছে তা নোট করি
  for (let r: number = 0; r < m; r++) {
    for (let c: number = 0; c < n; c++) {
      if (matrix[r][c] === 0) {
        zeroRows[r] = true;
        zeroCols[c] = true;
      }
    }
  }

  // দ্বিতীয় পাস: নোট করা সারি বা কলামের সব ঘর ০ করে দিই
  for (let r: number = 0; r < m; r++) {
    for (let c: number = 0; c < n; c++) {
      if (zeroRows[r] || zeroCols[c]) {
        matrix[r][c] = 0;
      }
    }
  }
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function setZeroes(matrix: number[][]): void {
  const m: number = matrix.length;
  const n: number = matrix[0].length;

  // প্রথম সারি ও প্রথম কলামকে মার্কার হিসেবে ব্যবহার করার আগে তাদের নিজেদের আসল অবস্থা সেভ রাখি
  let firstRowZero: boolean = false;
  let firstColZero: boolean = false;

  // ধাপ ১: প্রথম সারিতে আগে থেকেই কোনো ০ ছিল কিনা চেক করি
  for (let c: number = 0; c < n; c++) {
    if (matrix[0][c] === 0) {
      firstRowZero = true;
      break;
    }
  }

  // প্রথম কলামে আগে থেকেই কোনো ০ ছিল কিনা চেক করি
  for (let r: number = 0; r < m; r++) {
    if (matrix[r][0] === 0) {
      firstColZero = true;
      break;
    }
  }

  // ধাপ ২: ভেতরের ম্যাট্রিক্স (r >= 1, c >= 1) স্ক্যান করে ০ পেলে row 0 ও col 0-তে মার্কার বসাই
  for (let r: number = 1; r < m; r++) {
    for (let c: number = 1; c < n; c++) {
      if (matrix[r][c] === 0) {
        matrix[r][0] = 0;
        matrix[0][c] = 0;
      }
    }
  }

  // ধাপ ৩: মার্কার অনুযায়ী ভেতরের সেলগুলো ০ করি;
  // (row 0 ও col 0 এখনই বদলাবো না, নাহলে অন্য সেলের মার্কার নষ্ট হয়ে যাবে!)
  for (let r: number = 1; r < m; r++) {
    for (let c: number = 1; c < n; c++) {
      if (matrix[r][0] === 0 || matrix[0][c] === 0) {
        matrix[r][c] = 0;
      }
    }
  }

  // ধাপ ৪: সবশেষে শুরুতে সেভ করা ফ্ল্যাগ দেখে প্রথম সারি ও প্রথম কলাম আপডেট করি
  if (firstRowZero) {
    for (let c: number = 0; c < n; c++) {
      matrix[0][c] = 0;
    }
  }

  if (firstColZero) {
    for (let r: number = 0; r < m; r++) {
      matrix[r][0] = 0;
    }
  }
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
  console.log("--- LeetCode 73: Set Matrix Zeroes ---\n");

  // Test 1: Zero in the middle
  const m1 = [
    [1, 1, 1],
    [1, 0, 1],
    [1, 1, 1],
  ];
  setZeroes(m1);
  assertEqual(m1, [[1, 0, 1], [0, 0, 0], [1, 0, 1]], "Test 1: Zero in middle");

  // Test 2: Zeros in first row
  const m2 = [
    [0, 1, 2, 0],
    [3, 4, 5, 2],
    [1, 3, 1, 5],
  ];
  setZeroes(m2);
  assertEqual(m2, [[0, 0, 0, 0], [0, 4, 5, 0], [0, 3, 1, 0]], "Test 2: Zeros in first row");

  // Test 3: Single row
  const m3 = [[1, 0, 3]];
  setZeroes(m3);
  assertEqual(m3, [[0, 0, 0]], "Test 3: Single row");

  // Test 4: No zeros
  const m4 = [
    [1, 2],
    [3, 4],
  ];
  setZeroes(m4);
  assertEqual(m4, [[1, 2], [3, 4]], "Test 4: No zeros");

  // Extra space sanity
  const m5 = [
    [1, 1, 1],
    [1, 0, 1],
    [1, 1, 1],
  ];
  setZeroesExtraSpace(m5);
  assertEqual(m5, [[1, 0, 1], [0, 0, 0], [1, 0, 1]], "Extra space sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
