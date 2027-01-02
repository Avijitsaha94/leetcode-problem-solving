/**
 * 74. Search a 2D Matrix
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force O(m * n) -> Virtual 1D Binary Search O(log(m * n)))
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force - O(m * n)):
 *    nested loop দিয়ে ম্যাট্রিক্সের প্রতিটি ঘর স্ক্যান করে `target` খুঁজি।
 *    সমস্যা (Bottleneck): প্রশ্নের দুটি সর্টিং শর্ত কাজে লাগানো হয়নি, আর
 *    প্রশ্ন স্পষ্টভাবে `O(log(m * n))` চেয়েছে!
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - Virtual 1D Flattening):
 *    যেহেতু প্রতিটি সারি সর্টেড এবং পরের সারির প্রথম মান আগের সারির শেষ মানের
 *    চেয়ে বড়, তাই পুরো `m x n` ম্যাট্রিক্সটি আসলে **একটি লম্বা সর্টেড 1D অ্যারে**!
 *    আলাদা অ্যারে না বানিয়েই সরাসরি `0` থেকে `rows * cols - 1` পর্যন্ত Binary Search
 *    চালাই, এবং যেকোনো 1D ইনডেক্স `mid` থেকে 2D অবস্থান বের করি:
 *      - `r = Math.floor(mid / cols)`
 *      - `c = mid % cols`
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): matrix (3x4), target = 3
 *    - left=0, right=11 -> mid=5 -> r=1, c=1 -> matrix[1][1]=11 > 3 -> right=4
 *    - left=0, right=4  -> mid=2 -> r=0, c=2 -> matrix[0][2]=5  > 3 -> right=1
 *    - left=0, right=1  -> mid=0 -> r=0, c=0 -> matrix[0][0]=1  < 3 -> left=1
 *    - left=1, right=1  -> mid=1 -> r=0, c=1 -> matrix[0][1]=3 === 3 -> return true!
 *
 * Time Complexity:  O(log(m * n)) - প্রতি ধাপে সার্চ স্পেস অর্ধেক হয়।
 * Space Complexity: O(1)          - কোনো ফ্ল্যাটেনড অ্যারে বানাইনি!
 * ============================================================================
 */

// --- পদ্ধতি ১: Brute Force (nested loop - O(m * n)) ---
function searchMatrixBruteForce(matrix: number[][], target: number): boolean {
  for (let r: number = 0; r < matrix.length; r++) {
    for (let c: number = 0; c < matrix[0].length; c++) {
      if (matrix[r][c] === target) return true;
    }
  }
  return false;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function searchMatrix(matrix: number[][], target: number): boolean {
  const rows: number = matrix.length;
  const cols: number = matrix[0].length;

  // পুরো 2D ম্যাট্রিক্সকে মনে মনে [0 .. rows*cols - 1] একটি 1D সর্টেড অ্যারে ধরি
  let left: number = 0;
  let right: number = rows * cols - 1;

  while (left <= right) {
    // ওভারফ্লো-নিরাপদ মাঝের 1D ইনডেক্স
    const mid: number = left + Math.floor((right - left) / 2);

    // 1D ইনডেক্স `mid` কে 2D ম্যাট্রিক্সের [row, col] অবস্থানে রূপান্তর করি
    // ভাগফল দেয় সারি (row), আর ভাগশেষ দেয় কলাম (col)
    const r: number = Math.floor(mid / cols);
    const c: number = mid % cols;
    const val: number = matrix[r][c];

    if (val === target) {
      return true;
    }

    if (val < target) {
      // লক্ষ্য মান ডানপাশে আছে -> বাম অর্ধেক বাদ দিই
      left = mid + 1;
    } else {
      // লক্ষ্য মান বামপাশে আছে -> ডান অর্ধেক বাদ দিই
      right = mid - 1;
    }
  }

  // পুরো ম্যাট্রিক্সে target পাওয়া যায়নি
  return false;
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
  console.log("--- LeetCode 74: Search a 2D Matrix ---\n");

  const m1 = [
    [1, 3, 5, 7],
    [10, 11, 16, 20],
    [23, 30, 34, 60],
  ];
  assertEqual(searchMatrix(m1, 3), true, "Example 1 (target=3 -> true)");
  assertEqual(searchMatrixBruteForce(m1, 3), true, "Brute force sanity");
  assertEqual(searchMatrix(m1, 13), false, "Example 2 (target=13 -> false)");
  assertEqual(searchMatrix(m1, 60), true, "Last element (target=60 -> true)");
  assertEqual(searchMatrix([[1]], 1), true, "1x1 matrix found");
}

runTests();

export {}; // ফাইলটিকে আলাদা TypeScript মডিউল হিসেবে রাখে, যাতে অন্য ফাইলের সাথে নাম কনফ্লিক্ট না হয়
