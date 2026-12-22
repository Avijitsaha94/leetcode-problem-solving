/**
 * 238. Product of Array Except Self
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force - O(n^2) time, O(1) extra space):
 *    প্রতিটি ইনডেক্স i-এর জন্য আরেকটি লুপ চালিয়ে i বাদে বাকি সব উপাদান গুণ করি।
 *    (নোট: সব উপাদানের গুণফল বের করে ভাগ করা সহজ মনে হলেও প্রশ্নে ভাগ (/) নিষিদ্ধ
 *    এবং অ্যারেতে ০ থাকলে ভাগ করলে এরর বা ভুল উত্তর আসবে।)
 *    সমস্যা (Bottleneck): প্রতিটি ইনডেক্সের জন্য পুরো অ্যারে বারবার গুণ করতে হচ্ছে।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - O(n) time, O(1) extra space):
 *    যেকোনো ইনডেক্স i-এর উত্তর হলো = (i-এর বামের সব সংখ্যার গুণফল) × (i-এর ডানের সব সংখ্যার গুণফল)।
 *    আমরা আলাদা prefix ও suffix অ্যারে না বানিয়ে সরাসরি `answer` অ্যারেতেই প্রথমে
 *    বাম দিকের গুণফল (Prefix) রাখব। এরপর ডান থেকে বামে এসে একটি `suffix` ভ্যারিয়েবল
 *    দিয়ে ডান দিকের গুণফল গুণ করে দেব! এতে অতিরিক্ত মেমোরি O(1) থাকে।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): nums = [1, 2, 3, 4]
 *    - Pass 1 (Prefix): answer = [1, 1, 2, 6]
 *      (যেমন: index 2-এর বামে 1*2 = 2, index 3-এর বামে 1*2*3 = 6)
 *    - Pass 2 (Suffix, ডান থেকে বামে, suffix = 1):
 *      - i = 3: answer[3] = 6 * 1 = 6,   suffix = 1 * 4 = 4
 *      - i = 2: answer[2] = 2 * 4 = 8,   suffix = 4 * 3 = 12
 *      - i = 1: answer[1] = 1 * 12 = 12, suffix = 12 * 2 = 24
 *      - i = 0: answer[0] = 1 * 24 = 24, suffix = 24 * 1 = 24
 *    - ফলাফল: [24, 12, 8, 6]
 * ============================================================================
 */

// --- পদ্ধতি ১: Brute Force (সহজ চিন্তা বোঝার জন্য) ---
function productExceptSelfBruteForce(nums: number[]): number[] {
  const n: number = nums.length;
  const answer: number[] = new Array(n);

  // প্রতিটি ইনডেক্স i-এর জন্য উত্তর বের করি
  for (let i: number = 0; i < n; i++) {
    let prod: number = 1;
    // j লুপ চালিয়ে i বাদে বাকি সব সংখ্যা গুণ করি
    for (let j: number = 0; j < n; j++) {
      if (i !== j) {
        prod *= nums[j];
      }
    }
    // JavaScript-এ -0 এড়াতে 0 হলে সরাসরি 0 বসাই
    answer[i] = prod === 0 ? 0 : prod;
  }

  return answer;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function productExceptSelf(nums: number[]): number[] {
  const n: number = nums.length;
  // ফলাফল রাখার জন্য অ্যারে (প্রশ্নমতে output array অতিরিক্ত space হিসেবে গণ্য হয় না)
  const answer: number[] = new Array(n);

  // ধাপ ১: বাম থেকে ডানে গিয়ে প্রতিটি ঘরের বামের সব সংখ্যার গুণফল (Prefix) রাখি
  // ০ নম্বর ইনডেক্সের বামে কোনো সংখ্যা নেই, তাই গুণের identity হিসেবে ১ বসাই
  answer[0] = 1;
  for (let i: number = 1; i < n; i++) {
    // i-এর বামের গুণফল = (i-1)-এর বামের গুণফল × nums[i-1]
    answer[i] = answer[i - 1] * nums[i - 1];
  }

  // ধাপ ২: ডান থেকে বামে এসে ডানের সব সংখ্যার গুণফল (Suffix) দিয়ে গুণ করি
  // শুরুতে শেষ ঘরের ডানে কিছু নেই, তাই suffix = 1
  let suffix: number = 1;
  for (let i: number = n - 1; i >= 0; i--) {
    // বামের গুণফল (answer[i]) আর ডানের গুণফল (suffix) একসাথে গুণ করি
    const val = answer[i] * suffix;
    // ঋণাত্মক সংখ্যার সাথে ০ গুণ হলে JS-এ -0 হতে পারে, তাই === 0 হলে পরিষ্কার 0 বসাই
    answer[i] = val === 0 ? 0 : val;
    // পরের বামের ঘরের জন্য বর্তমান nums[i] কে suffix-এ যুক্ত করি
    suffix *= nums[i];
  }

  return answer;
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
  console.log("--- Running Tests for LeetCode 238: Product of Array Except Self ---\n");

  assertEqual(productExceptSelf([1, 2, 3, 4]), [24, 12, 8, 6], "Standard positive numbers");
  assertEqual(productExceptSelf([-1, 1, 0, -3, 3]), [0, 0, 9, 0, 0], "Contains zero");
  assertEqual(productExceptSelf([5, 2]), [2, 5], "Two elements");
  assertEqual(productExceptSelf([0, 4, 0]), [0, 0, 0], "Multiple zeros");
  assertEqual(productExceptSelfBruteForce([1, 2, 3, 4]), [24, 12, 8, 6], "Brute force sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
