/**
 * 53. Maximum Subarray
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force O(n^2) -> Kadane's Algorithm O(n))
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force - O(n^2) time, O(1) space):
 *    প্রতিটি শুরুর ইনডেক্স `i` থেকে শেষের ইনডেক্স `j` পর্যন্ত সব সাব-অ্যারের
 *    যোগফল বের করে সবচেয়ে বড়টি রাখি।
 *    সমস্যা (Bottleneck): n = 10^5 হলে nested loop-এ O(n^2) সময়ে TLE দেবে!
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - Kadane's Algorithm, O(n) time, O(1) space):
 *    প্রতিটি নতুন সংখ্যা `nums[i]`-এ এসে একটাই প্রশ্ন করুন:
 *    **"আগের চলমান যোগফল (`currentSum`) সাথে নেওয়া ভালো, নাকি এখান থেকে নতুন
 *    সাব-অ্যারে শুরু করা ভালো?"**
 *    - যদি `currentSum` ঋণাত্মক (`< 0`) হয়, তবে তাকে বয়ে বেড়ালে যোগফল শুধু কমবেই!
 *      তাই ফেলে দিয়ে `nums[i]` থেকেই নতুন শুরু করি!
 *    - সূত্র: `currentSum = Math.max(nums[i], currentSum + nums[i])`
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): nums = [-2, 1, -3, 4, -1, 2, 1]
 *    - i=0 (-2): cur=-2, max=-2
 *    - i=1 ( 1): max(1, -2+1)=1,  max=1   (নতুন শুরু!)
 *    - i=2 (-3): max(-3, 1-3)=-2, max=1
 *    - i=3 ( 4): max(4, -2+4)=4,  max=4   (নতুন শুরু!)
 *    - i=4 (-1): max(-1, 4-1)=3,  max=4
 *    - i=5 ( 2): max(2, 3+2)=5,   max=5
 *    - i=6 ( 1): max(1, 5+1)=6,   max=6!
 *
 * Time Complexity:  O(n) - পুরো অ্যারে একবারই স্ক্যান হয়।
 * Space Complexity: O(1) - মাত্র দুটি ভেরিয়েবল (`currentSum`, `maxSum`)।
 * ============================================================================
 */

// --- পদ্ধতি ১: Brute Force (সব সাব-অ্যারে চেক - O(n^2)) ---
function maxSubArrayBruteForce(nums: number[]): number {
  let maxSum: number = nums[0];

  for (let i: number = 0; i < nums.length; i++) {
    let runningSum: number = 0;
    for (let j: number = i; j < nums.length; j++) {
      runningSum += nums[j];
      maxSum = Math.max(maxSum, runningSum);
    }
  }

  return maxSum;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function maxSubArray(nums: number[]): number {
  // শুরুতে 0 না নিয়ে nums[0] নিই — যাতে সব সংখ্যা ঋণাত্মক (যেমন [-3, -1, -2])
  // হলেও সঠিক উত্তর (-1) আসে!
  let currentSum: number = nums[0];
  let maxSum: number = nums[0];

  for (let i: number = 1; i < nums.length; i++) {
    const num: number = nums[i];

    // Kadane's মূল সিদ্ধান্ত: আগের যোগফল ঋণাত্মক হলে তা ফেলে দিয়ে num থেকে নতুন শুরু করি,
    // আর ধনাত্মক হলে আগের যোগফলের সাথে num যোগ করে সাব-অ্যারে বাড়িয়ে দিই
    currentSum = Math.max(num, currentSum + num);

    // এখন পর্যন্ত দেখা সর্বোচ্চ সাব-অ্যারে যোগফল আপডেট করি
    maxSum = Math.max(maxSum, currentSum);
  }

  return maxSum;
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
  console.log("--- LeetCode 53: Maximum Subarray ---\n");

  assertEqual(
    maxSubArray([-2, 1, -3, 4, -1, 2, 1, -5, 4]),
    6,
    "Example 1 (subarray [4,-1,2,1] = 6)"
  );
  assertEqual(
    maxSubArrayBruteForce([-2, 1, -3, 4, -1, 2, 1, -5, 4]),
    6,
    "Brute force sanity"
  );
  assertEqual(maxSubArray([1]), 1, "Example 2 (Single element)");
  assertEqual(maxSubArray([5, 4, -1, 7, 8]), 23, "Example 3 (All positive gain)");
  assertEqual(maxSubArray([-3, -1, -2]), -1, "All-negative array trap");
}

runTests();

export {}; // ফাইলটিকে আলাদা TypeScript মডিউল হিসেবে রাখে, যাতে অন্য ফাইলের সাথে নাম কনফ্লিক্ট না হয়
