/**
 * 48. Rotate Image
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force - O(n^2) time, O(n^2) space):
 *    একটি নতুন `n x n` ম্যাট্রিক্স `res` তৈরি করি। ঘড়ির কাঁটার দিকে ৯০ ডিগ্রি
 *    ঘোরালে প্রথম সারি শেষ কলাম হয়, অর্থাৎ `res[j][n - 1 - i] = matrix[i][j]`।
 *    শেষে `res`-এর সব মান মূল `matrix`-এ কপি করে দিই।
 *    সমস্যা (Bottleneck): অতিরিক্ত O(n^2) মেমোরি খরচ হচ্ছে, অথচ প্রশ্ন অনুযায়ী
 *    আমাদের কোনো নতুন ম্যাট্রিক্স না বানিয়ে ইন-প্লেস (O(1) space) ঘুরাতে হবে।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - Transpose + Reverse - O(n^2) time, O(1) space):
 *    ৯০ ডিগ্রি ক্লকওয়াইজ রোটেশনকে দুটো সহজ ইন-প্লেস ধাপে ভেঙে ফেলা যায়:
 *    - ধাপ ১ (Transpose): মূল কর্ণ (main diagonal) বরাবর প্রতিফলন ঘটাই, অর্থাৎ
 *      `matrix[i][j]` ও `matrix[j][i]` অদলবদল করি (শুধু `j = i + 1` থেকে, যাতে
 *      দুটো ঘর দুবার swap হয়ে আগের অবস্থায় ফিরে না যায়)।
 *    - ধাপ ২ (Reverse Each Row): প্রতিটি সারি বাম থেকে ডানে উল্টে দিই।
 *    (লক্ষ্য করুন: (i, j) -> Transpose (j, i) -> Row Reverse (j, n - 1 - i), যা হুবহু ৯০°!)
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): [[1,2,3], [4,5,6], [7,8,9]]
 *    - Transpose-এর পর: [[1,4,7], [2,5,8], [3,6,9]]
 *    - প্রতিটি সারি রিভার্সের পর: [[7,4,1], [8,5,2], [9,6,3]]
 * ============================================================================
 */

// --- পদ্ধতি ১: Brute Force (নতুন ম্যাট্রিক্স ব্যবহার করে - O(n^2) space) ---
function rotateBruteForce(matrix: number[][]): void {
  const n: number = matrix.length;
  const rotated: number[][] = Array.from({ length: n }, () => new Array(n).fill(0));

  for (let i: number = 0; i < n; i++) {
    for (let j: number = 0; j < n; j++) {
      rotated[j][n - 1 - i] = matrix[i][j];
    }
  }

  for (let i: number = 0; i < n; i++) {
    for (let j: number = 0; j < n; j++) {
      matrix[i][j] = rotated[i][j];
    }
  }
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function rotate(matrix: number[][]): void {
  const n: number = matrix.length;

  // ধাপ ১: ম্যাট্রিক্সটি Transpose করি (সারিকে কলামে রূপান্তর)
  for (let i: number = 0; i < n; i++) {
    // j সবসময় i + 1 থেকে শুরু করব, কারণ কর্ণের (i === j) ঘর অদলবদল লাগে না
    // এবং পুরো ম্যাট্রিক্সে চালালে প্রতিটি জোড়া দুবার swap হয়ে আগের জায়গায় ফিরে আসত
    for (let j: number = i + 1; j < n; j++) {
      const temp: number = matrix[i][j];
      matrix[i][j] = matrix[j][i];
      matrix[j][i] = temp;
    }
  }

  // ধাপ ২: প্রতিটি সারি ইন-প্লেস উল্টে দিই (Two Pointers ব্যবহার করে)
  for (let i: number = 0; i < n; i++) {
    let left: number = 0;
    let right: number = n - 1;
    while (left < right) {
      const temp: number = matrix[i][left];
      matrix[i][left] = matrix[i][right];
      matrix[i][right] = temp;
      left++;
      right--;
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
  console.log("--- LeetCode 48: Rotate Image ---\n");

  const m1 = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
  ];
  rotate(m1);
  assertEqual(m1, [[7, 4, 1], [8, 5, 2], [9, 6, 3]], "3x3 matrix");

  const m2 = [
    [5, 1, 9, 11],
    [2, 4, 8, 10],
    [13, 3, 6, 7],
    [15, 14, 12, 16],
  ];
  rotate(m2);
  assertEqual(
    m2,
    [[15, 13, 2, 5], [14, 3, 4, 1], [12, 6, 8, 9], [16, 7, 10, 11]],
    "4x4 matrix"
  );

  const m3 = [[1]];
  rotate(m3);
  assertEqual(m3, [[1]], "1x1 matrix");

  const m4 = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
  ];
  rotateBruteForce(m4);
  assertEqual(m4, [[7, 4, 1], [8, 5, 2], [9, 6, 3]], "Brute force sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
