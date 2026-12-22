/**
 * 189. Rotate Array
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force - O(n * k) time, O(1) space):
 *    অ্যারের শেষ এলিমেন্টটি তুলে ধরে বাকি সব এলিমেন্টকে ১ ঘর ডানে সরাই,
 *    তারপর ওই এলিমেন্টটিকে শুরুতে বসাই—এভাবে `k` বার পুনরাবৃত্তি করি।
 *    (অথবা আরেকটি O(n) অ্যারে নিয়ে `(i + k) % n` পজিশনে কপি করা যায়,
 *     কিন্তু তাতে O(n) বাড়তি স্পেস লাগে)।
 *    সমস্যা (Bottleneck): বড় অ্যারে ও বড় `k`-এর জন্য `O(n * k)` সময় TLE দেবে।
 *    আমাদের ইন-প্লেস (O(1) space) এবং O(n) সময়ে সমাধান করতে হবে!
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - O(n) time, O(1) space):
 *    ৩-ধাপের রিভার্সাল ট্রিক (3-Step Array Reversal)!
 *    ডান দিকে `k` ঘর ঘোরালে শেষ `k`টি এলিমেন্ট সামনে আসে আর প্রথম `n - k`টি
 *    এলিমেন্ট পেছনে যায়। এটা পেতে:
 *    - ধাপ ১: পুরো অ্যারে উল্টে দিই (`0` থেকে `n - 1`) -> শেষ `k`টি সামনে চলে আসে (উল্টো অর্ডারে)।
 *    - ধাপ ২: প্রথম `k`টি এলিমেন্ট আবার উল্টে দিই (`0` থেকে `k - 1`) -> সামনের অংশ সোজা হয়!
 *    - ধাপ ৩: বাকি `n - k`টি এলিমেন্ট উল্টে দিই (`k` থেকে `n - 1`) -> পেছনের অংশও সোজা হয়!
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): nums = [1, 2, 3, 4, 5, 6, 7], k = 3
 *    - Step 1 (all):   [7, 6, 5, 4, 3, 2, 1]
 *    - Step 2 (0..2):  [5, 6, 7, 4, 3, 2, 1]
 *    - Step 3 (3..6):  [5, 6, 7, 1, 2, 3, 4]
 * ============================================================================
 */

// --- পদ্ধতি ১: Brute Force (সহজ চিন্তা বোঝার জন্য) ---
function rotateBruteForce(nums: number[], k: number): void {
  const n = nums.length;
  if (n === 0) return;
  k = k % n;

  // k বার ১ ঘর করে ডানে শিফট করি
  for (let step = 0; step < k; step++) {
    const last = nums[n - 1];
    for (let i = n - 1; i > 0; i--) {
      nums[i] = nums[i - 1];
    }
    nums[0] = last;
  }
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function rotate(nums: number[], k: number): void {
  const n: number = nums.length;
  // k যদি অ্যারের দৈর্ঘ্যের চেয়ে বড় হয়, তবে n বার ঘোরানোর পর অ্যারে আগের অবস্থায় ফিরে আসে;
  // তাই শুধু ভাগশেষ (k % n) নিলেই যথেষ্ট
  k = k % n;

  // k === 0 হলে অ্যারে ঘোরানোর কিছু নেই, অযথা কাজ এড়াতে এখানেই রিটার্ন করি
  if (k === 0) return;

  // ইন-প্লেস (অতিরিক্ত মেমরি ছাড়া) start থেকে end পর্যন্ত অংশ উল্টে দেওয়ার হেল্পার
  function reverse(start: number, end: number): void {
    while (start < end) {
      const temp: number = nums[start];
      nums[start] = nums[end];
      nums[end] = temp;
      start++;
      end--;
    }
  }

  // ধাপ ১: পুরো অ্যারে উল্টে দিই, যাতে শেষের kটি এলিমেন্ট সামনের দিকে চলে আসে
  reverse(0, n - 1);

  // ধাপ ২: সামনের kটি এলিমেন্ট উল্টে তাদের আসল ক্রম ফিরিয়ে আনি
  reverse(0, k - 1);

  // ধাপ ৩: পেছনের বাকি (n - k)টি এলিমেন্ট উল্টে তাদের আসল ক্রম ফিরিয়ে আনি
  reverse(k, n - 1);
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
  console.log("--- LeetCode 189: Rotate Array ---\n");

  const nums1 = [1, 2, 3, 4, 5, 6, 7];
  rotate(nums1, 3);
  assertEqual(nums1, [5, 6, 7, 1, 2, 3, 4], "Test 1 (k=3)");

  const nums2 = [-1, -100, 3, 99];
  rotate(nums2, 2);
  assertEqual(nums2, [3, 99, -1, -100], "Test 2 (k=2)");

  const nums3 = [1, 2];
  rotate(nums3, 5); // 5 % 2 = 1 -> [2, 1]
  assertEqual(nums3, [2, 1], "Test 3 (k > length)");

  const nums4 = [1, 2, 3];
  rotate(nums4, 0);
  assertEqual(nums4, [1, 2, 3], "Test 4 (k = 0)");

  const numsBf = [1, 2, 3, 4, 5, 6, 7];
  rotateBruteForce(numsBf, 3);
  assertEqual(numsBf, [5, 6, 7, 1, 2, 3, 4], "Brute force sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
