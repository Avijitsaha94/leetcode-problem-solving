/**
 * 452. Minimum Number of Arrows to Burst Balloons
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Naive / Brute Force):
 *    সম্ভাব্য সব x-অক্ষের পয়েন্টের মধ্যে কোন ন্যূনতম সেট দিয়ে সব বেলুন ফাটানো যায়
 *    তা ব্যাকট্র্যাকিং বা সব কম্বিনেশন চেষ্টা করে দেখা।
 *    সমস্যা (Bottleneck): কো-অর্ডিনেটের রেঞ্জ $-2^{31}$ থেকে $2^{31}-1$, এবং
 *    সাবসেট খোঁজা Exponential সময়ের কাজ।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - Greedy, O(n log n) time, O(1) space):
 *    বেলুনগুলোকে তাদের শেষ প্রান্ত (`x_end`) অনুযায়ী ছোট থেকে বড় সাজাই (Sort)!
 *    প্রথম বেলুনটি ফাটাতে হলে তীরটি অবশ্যই তার `x_end`-এর মধ্যে ছুঁড়তে হবে।
 *    Greedy চাল: তীরটি যতটা সম্ভব ডানে অর্থাৎ প্রথম বেলুনের ঠিক `x_end`-এ ছুঁড়ব,
 *    যাতে পরের ওভারল্যাপ হওয়া সর্বোচ্চ সংখ্যক বেলুনও ওই এক তীরেই ফেটে যায়!
 *    পরের কোনো বেলুনের `x_start` যদি `arrowPos`-এর চেয়ে বড় হয়, তবেই নতুন তীর লাগবে।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): [[10, 16], [2, 8], [1, 6], [7, 12]]
 *    - x_end দিয়ে Sort: [[1, 6], [2, 8], [7, 12], [10, 16]]
 *    - arrows = 1, arrowPos = 6
 *    - [2, 8]: start=2 <= 6 -> ওই তীরেই ফেটেছে!
 *    - [7, 12]: start=7 > 6 -> নতুন তীর! arrows = 2, arrowPos = 12
 *    - [10, 16]: start=10 <= 12 -> ওই তীরেই ফেটেছে!
 *    - ফলাফল: 2
 * ============================================================================
 */

// --- Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function findMinArrowShots(points: number[][]): number {
  // কোনো বেলুন না থাকলে ০টি তীর লাগবে
  if (points.length === 0) return 0;

  // বেলুনগুলোকে তাদের ডান প্রান্ত (x_end) অনুযায়ী ছোট থেকে বড় সাজাই,
  // যাতে সবচেয়ে আগে শেষ হওয়া বেলুনের প্রান্তে তীর ছুঁড়ে সর্বোচ্চ ওভারল্যাপ ধরা যায়
  points.sort((a, b) => a[1] - b[1]);

  // প্রথম বেলুনের জন্য অন্তত ১টি তীর লাগবেই
  let arrows: number = 1;
  // প্রথম বেলুনটি মিস না করে যতটা সম্ভব ডানে (তার x_end-এ) তীরটি ছুঁড়ি
  let arrowPos: number = points[0][1];

  // বাকি বেলুনগুলো একে একে পরীক্ষা করি
  for (let i: number = 1; i < points.length; i++) {
    // প্রশ্নমতে সীমানা স্পর্শ করলেও (start === arrowPos) বেলুন ফাটে।
    // তাই শুধু start > arrowPos হলেই আগের তীর আর পৌঁছাবে না, নতুন তীর লাগবে।
    if (points[i][0] > arrowPos) {
      arrows++;
      // নতুন তীরটিও একইভাবে বর্তমান বেলুনের ডান প্রান্তে বসাই
      arrowPos = points[i][1];
    }
  }

  return arrows;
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
  console.log("--- Running Tests for LeetCode 452: Minimum Number of Arrows to Burst Balloons ---\n");

  assertEqual(findMinArrowShots([[10, 16], [2, 8], [1, 6], [7, 12]]), 2, "Standard overlapping");
  assertEqual(findMinArrowShots([[1, 2], [3, 4], [5, 6], [7, 8]]), 4, "No overlaps");
  assertEqual(findMinArrowShots([[1, 2], [2, 3], [3, 4], [4, 5]]), 2, "Touching boundaries");
  assertEqual(findMinArrowShots([[1, 10]]), 1, "Single balloon");
  assertEqual(
    findMinArrowShots([[-2147483646, -2147483645], [2147483646, 2147483647]]),
    2,
    "Large 32-bit signed integer range"
  );
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
