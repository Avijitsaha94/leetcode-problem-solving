/**
 * 209. Minimum Size Subarray Sum
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force - O(n^2) time, O(1) space):
 *    দুটো nested loop চালিয়ে প্রতিটি সম্ভাব্য সাব-অ্যারে `[i..j]`-এর যোগফল বের
 *    করি। যোগফল `>= target` হলে তার দৈর্ঘ্য দিয়ে `minLength` আপডেট করি।
 *    সমস্যা (Bottleneck): প্রতিটি শুরুর পয়েন্ট `i`-এর জন্য বারবার যোগফল নতুন করে
 *    হিসাব করতে হচ্ছে, যাতে সময় O(n^2) লাগে।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - O(n) time, O(1) space):
 *    যেহেতু সব সংখ্যাই ধনাত্মক (positive), তাই সাব-অ্যারে বাড়ালে যোগফল সবসময়
 *    বাড়ে আর কমালে কমে! এই সুবিধার কারণে Variable-Size Sliding Window ব্যবহার
 *    করব: `right` দিয়ে উইন্ডো বড় করব, আর যেই `windowSum >= target` হবে, অমনি
 *    `left` ডানে সরিয়ে উইন্ডো যতোটা সম্ভব ছোট করার চেষ্টা করব।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): target = 7, nums = [2, 3, 1, 2, 4, 3]
 *    - right=0..3: [2,3,1,2] sum=8 >= 7 -> minLen=4, left সরে 1 হয় (sum=6)
 *    - right=4: [3,1,2,4] sum=10 >= 7 -> left সরে 2 (sum=7, minLen=3) -> left সরে 3 (sum=6)
 *    - right=5: [2,4,3] sum=9 >= 7 -> left সরে 4 (sum=7, minLen=2) -> left সরে 5 (sum=3) -> উত্তর 2!
 *
 * Time Complexity:  O(n) - প্রতিটি উপাদান উইন্ডোতে একবার যোগ হয় ও সর্বোচ্চ একবার বাদ পড়ে।
 * Space Complexity: O(1) - কোনো বাড়তি অ্যারে বা ম্যাপ লাগে না।
 * ============================================================================
 */

// --- পদ্ধতি ১: Brute Force (সহজ চিন্তা বোঝার জন্য) ---
function minSubArrayLenBruteForce(target: number, nums: number[]): number {
  let minLength: number = Infinity;

  for (let i: number = 0; i < nums.length; i++) {
    let currentSum: number = 0;
    for (let j: number = i; j < nums.length; j++) {
      currentSum += nums[j];
      if (currentSum >= target) {
        minLength = Math.min(minLength, j - i + 1);
        // সব সংখ্যা ধনাত্মক, তাই এর পরে আরও নিলে দৈর্ঘ্য বড়ই হবে; এখানেই থামা যায়
        break;
      }
    }
  }

  return minLength === Infinity ? 0 : minLength;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function minSubArrayLen(target: number, nums: number[]): number {
  // উইন্ডোর বাম প্রান্ত এবং বর্তমান উইন্ডোর যোগফল ট্র্যাক করি
  let left: number = 0;
  let windowSum: number = 0;
  // শুরুতে ন্যূনতম দৈর্ঘ্য অসীম ধরে নিই যাতে প্রথম বৈধ সাব-অ্যারে সহজেই এটিকে আপডেট করে
  let minLength: number = Infinity;

  // right পয়েন্টার দিয়ে উইন্ডোটি ডান দিকে বড় করতে থাকি
  for (let right: number = 0; right < nums.length; right++) {
    // নতুন উপাদানটি উইন্ডোর যোগফলে যোগ করি
    windowSum += nums[right];

    // যতক্ষণ যোগফল target-এর সমান বা বেশি আছে, ততক্ষণ বাম দিক থেকে উইন্ডো ছোট করি
    // কারণ আমাদের লক্ষ্য হলো শর্ত পূরণকারী *সবচেয়ে ছোট* সাব-অ্যারে খুঁজে বের করা
    while (windowSum >= target) {
      // বর্তমান বৈধ উইন্ডোর দৈর্ঘ্য (right - left + 1) দিয়ে সর্বনিম্ন দৈর্ঘ্য আপডেট করি
      minLength = Math.min(minLength, right - left + 1);
      // বাম পাশের উপাদান বাদ দিয়ে উইন্ডো সংকুচিত করি
      windowSum -= nums[left];
      left++;
    }
  }

  // যদি কখনোই target-এ পৌঁছানো না যায় তবে minLength Infinity থাকবে, সেক্ষেত্রে 0 রিটার্ন করব
  return minLength === Infinity ? 0 : minLength;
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
  console.log("--- LeetCode 209: Minimum Size Subarray Sum ---\n");

  assertEqual(minSubArrayLen(7, [2, 3, 1, 2, 4, 3]), 2, "Standard minimal window");
  assertEqual(minSubArrayLen(4, [1, 4, 4]), 1, "Single element satisfies target");
  assertEqual(minSubArrayLen(11, [1, 1, 1, 1, 1, 1, 1, 1]), 0, "Total sum less than target");
  assertEqual(minSubArrayLen(15, [1, 2, 3, 4, 5]), 5, "Exact full array needed");
  assertEqual(minSubArrayLen(7, [1, 1, 1, 1, 7]), 1, "Minimal subarray at the end");
  assertEqual(minSubArrayLenBruteForce(7, [2, 3, 1, 2, 4, 3]), 2, "Brute force sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
