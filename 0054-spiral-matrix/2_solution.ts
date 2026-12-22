/**
 * 54. Spiral Matrix
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Simulation with Visited Matrix - O(m * n) time, O(m * n) space):
 *    একটি `m x n` সাইজের `visited` বুলিয়ান ম্যাট্রিক্স রাখি এবং ডান, নিচ, বাম,
 *    উপর — এই চারটি দিকের (`dirs`) ভেক্টর নিয়ে হাঁটি। সামনে দেয়াল বা `visited` ঘর
 *    পেলেই ডান দিকে ৯০ ডিগ্রি ঘুরে যাই।
 *    সমস্যা (Bottleneck): অতিরিক্ত O(m * n) মেমোরি খরচ হচ্ছে `visited` টেবিলের জন্য,
 *    অথচ শুধু চারটি সীমানা (boundary) মনে রাখলেই কোনো অতিরিক্ত মেমোরি লাগে না!
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - 4-Boundary Shrinking - O(m * n) time, O(1) space):
 *    চারটি চলমান সীমানা রাখব: `top`, `bottom`, `left`, `right`।
 *    প্রতি ধাপে ঘড়ির কাঁটার দিকে এক লেয়ার করে ঘুরব ও সীমানা ভেতরের দিকে সঙ্কুচিত করব:
 *    - `top` সারি বাম থেকে ডানে পড়ি -> `top++`
 *    - `right` কলাম উপর থেকে নিচে পড়ি -> `right--`
 *    - যদি এখনো সারি বাকি থাকে (`top <= bottom`), `bottom` সারি ডান থেকে বামে পড়ি -> `bottom--`
 *    - যদি এখনো কলাম বাকি থাকে (`left <= right`), `left` কলাম নিচ থেকে উপরে পড়ি -> `left++`
 *    (শেষ দুটি চেক জরুরি, নাহলে ১-সারি বা ১-কলামের ম্যাট্রিক্সে ডুপ্লিকেট পড়া হয়ে যাবে!)
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
 *    - শুরুতে top=0, bottom=2, left=0, right=2
 *    - ধাপ ১: [1, 2, 3], top=1 -> ধাপ ২: [6, 9], right=1 -> ধাপ ৩: [8, 7], bottom=1 -> ধাপ ৪: [4], left=1
 *    - পরের লুপ (top=1, bottom=1, left=1, right=1): [5], top=2 -> top > bottom ও left > right -> শেষ!
 * ============================================================================
 */

// --- পদ্ধতি ১: Brute Force (Visited ম্যাট্রিক্স সিমুলেশন - O(m * n) extra space) ---
function spiralOrderBruteForce(matrix: number[][]): number[] {
  const m: number = matrix.length;
  const n: number = matrix[0].length;
  const visited: boolean[][] = Array.from({ length: m }, () => new Array(n).fill(false));
  const dirs: number[][] = [[0, 1], [1, 0], [0, -1], [-1, 0]];
  const result: number[] = [];

  let r: number = 0;
  let c: number = 0;
  let dirIdx: number = 0;

  for (let i: number = 0; i < m * n; i++) {
    result.push(matrix[r][c]);
    visited[r][c] = true;

    const nextR: number = r + dirs[dirIdx][0];
    const nextC: number = c + dirs[dirIdx][1];

    if (nextR < 0 || nextR >= m || nextC < 0 || nextC >= n || visited[nextR][nextC]) {
      dirIdx = (dirIdx + 1) % 4;
    }
    r += dirs[dirIdx][0];
    c += dirs[dirIdx][1];
  }

  return result;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function spiralOrder(matrix: number[][]): number[] {
  const result: number[] = [];
  // ম্যাট্রিক্স ফাঁকা হলে খালি অ্যারে রিটার্ন করি
  if (matrix.length === 0 || matrix[0].length === 0) return result;

  // চারটি চলমান সীমানা যা ধীরে ধীরে কেন্দ্রের দিকে সঙ্কুচিত হবে
  let top: number = 0;
  let bottom: number = matrix.length - 1;
  let left: number = 0;
  let right: number = matrix[0].length - 1;

  // যতক্ষণ অন্তত একটি অদেখা সারি ও কলাম বাকি আছে, ততক্ষণ স্পাইরাল চলবে
  while (top <= bottom && left <= right) {
    // ১. উপরের সীমানা: বাম থেকে ডানে যাই, তারপর উপরের সারি কাজ শেষ হওয়ায় top নামাই
    for (let c: number = left; c <= right; c++) {
      result.push(matrix[top][c]);
    }
    top++;

    // ২. ডানের সীমানা: উপর থেকে নিচে যাই, তারপর ডানের কলাম কাজ শেষ হওয়ায় right বামে সরাই
    for (let r: number = top; r <= bottom; r++) {
      result.push(matrix[r][right]);
    }
    right--;

    // ৩. নিচের সীমানা: ডান থেকে বামে যাই।
    // এখানে (top <= bottom) চেক করা বাধ্যতামূলক, কারণ ধাপ ১-এ top++ করার পর যদি
    // আর কোনো সারি বাকি না থাকে (যেমন 1x4 ম্যাট্রিক্স), তবে এটি না থাকলে একই সারি উল্টো করে দুবার পড়া হতো!
    if (top <= bottom) {
      for (let c: number = right; c >= left; c--) {
        result.push(matrix[bottom][c]);
      }
      bottom--;
    }

    // ৪. বামের সীমানা: নিচ থেকে উপরে যাই।
    // এখানেও (left <= right) চেক জরুরি, কারণ ধাপ ২-এ right-- করার পর কোনো কলাম বাকি
    // না থাকলে (যেমন 4x1 ম্যাট্রিক্স) একই কলাম দুবার পড়া আটকাতে হবে।
    if (left <= right) {
      for (let r: number = bottom; r >= top; r--) {
        result.push(matrix[r][left]);
      }
      left++;
    }
  }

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
  console.log("--- LeetCode 54: Spiral Matrix ---\n");

  assertEqual(
    spiralOrder([[1, 2, 3], [4, 5, 6], [7, 8, 9]]),
    [1, 2, 3, 6, 9, 8, 7, 4, 5],
    "3x3 square matrix"
  );
  assertEqual(
    spiralOrder([[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]),
    [1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7],
    "3x4 rectangular matrix"
  );
  assertEqual(spiralOrder([[1, 2, 3, 4]]), [1, 2, 3, 4], "Single row (1x4)");
  assertEqual(spiralOrder([[1], [2], [3], [4]]), [1, 2, 3, 4], "Single column (4x1)");
  assertEqual(spiralOrder([[42]]), [42], "1x1 matrix");
  assertEqual(
    spiralOrderBruteForce([[1, 2, 3], [4, 5, 6], [7, 8, 9]]),
    [1, 2, 3, 6, 9, 8, 7, 4, 5],
    "Brute force sanity"
  );
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
