/**
 * 918. Maximum Sum Circular Subarray
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force O(n^2) -> Dual Kadane's Algorithm O(n))
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force - O(n^2)):
 *    প্রতিটি ইনডেক্স `i` থেকে শুরু করে `(i + k) % n` দিয়ে ঘুরিয়ে সব সার্কুলার
 *    সাব-অ্যারের যোগফল চেক করা।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - মাত্র ২টি কেস!):
 *    সার্কুলার অ্যারেতে সর্বোচ্চ সাব-অ্যারে হতে পারে ২ভাবে:
 *      - **কেস ১ (সাধারণ, মোড় না নেওয়া):** হুবহু **53. Maximum Subarray**-এর `maxSum`।
 *      - **কেস ২ (শেষ থেকে শুরুতে ঘুরে আসা / Wrap-around):**
 *        দুই প্রান্তের যোগফল সর্বোচ্চ হওয়া মানেই মাঝখানের অংশের যোগফল **সর্বনিম্ন**!
 *        অর্থাৎ, `wrapSum = totalSum - minSum`!
 *    একই লুপে আমরা একসাথে `maxSum` (Kadane's max), `minSum` (Kadane's min) এবং
 *    `totalSum` বের করব!
 *
 * ৩. গুরুত্বপূর্ণ এজ-কেস (সব সংখ্যা ঋণাত্মক হলে):
 *    `nums = [-3, -2, -3]` হলে `totalSum = -8`, `minSum = -8`, `maxSum = -2`।
 *    তখন `totalSum - minSum = 0` হয়ে যায় (যা খালি সাব-অ্যারে বোঝায় — অবৈধ!)।
 *    তাই **`if (maxSum < 0) return maxSum;`** চেক করা আবশ্যক!
 *
 * Time Complexity:  O(n) - পুরো অ্যারে মাত্র একবার স্ক্যান হয়।
 * Space Complexity: O(1) - শুধু কয়েকটি ভেরিয়েবল।
 * ============================================================================
 */

// --- পদ্ধতি ১: Brute Force (সব সার্কুলার সাব-অ্যারে চেক - O(n^2)) ---
function maxSubarraySumCircularBruteForce(nums: number[]): number {
  const n: number = nums.length;
  let best: number = nums[0];

  for (let start: number = 0; start < n; start++) {
    let sum: number = 0;
    for (let len: number = 0; len < n; len++) {
      sum += nums[(start + len) % n];
      best = Math.max(best, sum);
    }
  }

  return best;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function maxSubarraySumCircular(nums: number[]): number {
  // শুরুতে সব ট্র্যাকার nums[0] দিয়ে সেট করি (সব ঋণাত্মক হলেও সঠিক উত্তর পেতে)
  let currentMax: number = nums[0];
  let maxSum: number = nums[0];

  let currentMin: number = nums[0];
  let minSum: number = nums[0];

  let totalSum: number = nums[0];

  for (let i: number = 1; i < nums.length; i++) {
    const num: number = nums[i];

    // ১. সাধারণ Kadane's Max: মোড় না নেওয়া (non-wrapping) সর্বোচ্চ সাব-অ্যারে
    currentMax = Math.max(num, currentMax + num);
    maxSum = Math.max(maxSum, currentMax);

    // ২. উল্টো Kadane's Min: মাঝখানের সর্বনিম্ন সাব-অ্যারে খুঁজে বের করি
    currentMin = Math.min(num, currentMin + num);
    minSum = Math.min(minSum, currentMin);

    // ৩. পুরো অ্যারের মোট যোগফল রাখি
    totalSum += num;
  }

  // গুরুত্বপূর্ণ এজ কেস: সব সংখ্যাই ঋণাত্মক হলে (maxSum < 0),
  // totalSum === minSum হয়ে (totalSum - minSum = 0) খালি সাব-অ্যারে রিটার্ন করে ফেলত!
  // তাই তখন সরাসরি maxSum (সবচেয়ে বড় একক ঋণাত্মক সংখ্যা) রিটার্ন করি।
  if (maxSum < 0) {
    return maxSum;
  }

  // সাধারণ maxSum এবং ঘুরে আসা (totalSum - minSum)-এর মধ্যে বড়টি রিটার্ন করি
  return Math.max(maxSum, totalSum - minSum);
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
  console.log("--- LeetCode 918: Maximum Sum Circular Subarray ---\n");

  assertEqual(
    maxSubarraySumCircular([1, -2, 3, -2]),
    3,
    "Example 1 (Non-wrapping max = 3)"
  );
  assertEqual(
    maxSubarraySumCircular([5, -3, 5]),
    10,
    "Example 2 (Wrapping max = 5 + 5 = 10)"
  );
  assertEqual(
    maxSubarraySumCircularBruteForce([5, -3, 5]),
    10,
    "Brute force sanity"
  );
  assertEqual(
    maxSubarraySumCircular([-3, -2, -3]),
    -2,
    "Example 3 (All-negative trap -> -2)"
  );
}

runTests();

export {}; // ফাইলটিকে আলাদা TypeScript মডিউল হিসেবে রাখে, যাতে অন্য ফাইলের সাথে নাম কনফ্লিক্ট না হয়
