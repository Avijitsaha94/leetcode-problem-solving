/**
 * 80. Remove Duplicates from Sorted Array II
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force / Extra Space - O(n) time, O(n) space):
 *    একটি নতুন অ্যারে বা Map দিয়ে প্রতিটি সংখ্যা সর্বোচ্চ ২ বার করে নিয়ে নতুন
 *    অ্যারেতে রাখি, তারপর আসল `nums` অ্যারেতে কপি করে দিই।
 *    সমস্যা (Bottleneck): প্রশ্ন বলেছে অতিরিক্ত মেমোরি ছাড়া **In-place (O(1) space)** করতে!
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - Two Pointers - O(n) time, O(1) space):
 *    যেহেতু অ্যারেটি আগে থেকেই **Sorted**, তাই একই সংখ্যা পাশাপাশি থাকে।
 *    `writeIndex` দিয়ে আমাদের তৈরি হওয়া বৈধ অংশের শেষ অবস্থান ট্র্যাক করব।
 *    প্রথম ২টি এলিমেন্ট (ইনডেক্স ০ ও ১) সবসময়ই বৈধ! ইনডেক্স ২ থেকে `readIndex` চালিয়ে
 *    চেক করব `nums[readIndex] !== nums[writeIndex - 2]` কিনা। যদি সমান না হয়,
 *    তার মানে আমাদের বৈধ অংশে এই সংখ্যাটি এখনো ২ বারের কম আছে -> তাই লিখে দিই!
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): nums = [1, 1, 1, 2, 2, 3]
 *    - শুরুতে writeIndex = 2
 *    - readIndex = 2 (val 1): nums[2](1) === nums[0](1) -> স্কিপ!
 *    - readIndex = 3 (val 2): nums[3](2) !== nums[0](1) -> nums[2]=2, writeIndex=3
 *    - readIndex = 4 (val 2): nums[4](2) !== nums[1](1) -> nums[3]=2, writeIndex=4
 *    - readIndex = 5 (val 3): nums[5](3) !== nums[2](2) -> nums[4]=3, writeIndex=5 -> return 5
 * ============================================================================
 */

// --- পদ্ধতি ১: Brute Force / Extra Space (সহজ চিন্তা বোঝার জন্য) ---
function removeDuplicatesExtraSpace(nums: number[]): number {
  const counts = new Map<number, number>();
  const valid: number[] = [];

  for (const num of nums) {
    const c: number = counts.get(num) || 0;
    if (c < 2) {
      valid.push(num);
      counts.set(num, c + 1);
    }
  }

  for (let i: number = 0; i < valid.length; i++) {
    nums[i] = valid[i];
  }
  return valid.length;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function removeDuplicates(nums: number[]): number {
  // ২টি বা তার কম এলিমেন্ট থাকলে কোনো সংখ্যাই ২ বারের বেশি থাকতে পারে না
  if (nums.length <= 2) return nums.length;

  // writeIndex: পরবর্তী বৈধ এলিমেন্ট যেখানে লেখা হবে;
  // প্রথম দুটি এলিমেন্ট (ইনডেক্স ০ এবং ১) সবসময়ই অনুমোদিত, তাই ২ থেকে শুরু
  let writeIndex: number = 2;

  // readIndex ২ থেকে শুরু করে পুরো অ্যারে একবার স্ক্যান করি
  for (let readIndex: number = 2; readIndex < nums.length; readIndex++) {
    // আমাদের বৈধ অংশটি sorted; তাই যদি বর্তমান সংখ্যা writeIndex - 2 অবস্থানের
    // সংখ্যার সমান হয়, তার মানে ঐ সংখ্যা ইতিমধ্যেই ২ বার নেওয়া হয়ে গেছে!
    // সমান না হলেই কেবল সংখ্যাটি ২ বারের কম আছে, তাই writeIndex-এ বসিয়ে দিই
    if (nums[readIndex] !== nums[writeIndex - 2]) {
      nums[writeIndex] = nums[readIndex];
      writeIndex++;
    }
  }

  return writeIndex;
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
  console.log("--- LeetCode 80: Remove Duplicates from Sorted Array II ---\n");

  // Test 1
  const nums1 = [1, 1, 1, 2, 2, 3];
  const k1 = removeDuplicates(nums1);
  assertEqual([k1, nums1.slice(0, k1)], [5, [1, 1, 2, 2, 3]], "Test 1: [1,1,1,2,2,3]");

  // Test 2
  const nums2 = [0, 0, 1, 1, 1, 1, 2, 3, 3];
  const k2 = removeDuplicates(nums2);
  assertEqual([k2, nums2.slice(0, k2)], [7, [0, 0, 1, 1, 2, 3, 3]], "Test 2: [0,0,1,1,1,1,2,3,3]");

  // Test 3: Array with 2 or fewer elements
  const nums3 = [1, 1];
  const k3 = removeDuplicates(nums3);
  assertEqual([k3, nums3.slice(0, k3)], [2, [1, 1]], "Test 3: [1,1]");

  // Test 4: All same elements
  const nums4 = [5, 5, 5, 5, 5];
  const k4 = removeDuplicates(nums4);
  assertEqual([k4, nums4.slice(0, k4)], [2, [5, 5]], "Test 4: [5,5,5,5,5]");

  // Extra space sanity
  const nums5 = [1, 1, 1, 2, 2, 3];
  const k5 = removeDuplicatesExtraSpace(nums5);
  assertEqual([k5, nums5.slice(0, k5)], [5, [1, 1, 2, 2, 3]], "Extra space sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
