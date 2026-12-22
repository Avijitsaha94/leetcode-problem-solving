/**
 * 27. Remove Element
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force - O(n) time, O(n) space):
 *    একটি নতুন খালি অ্যারে নিই, মূল অ্যারে থেকে `val` বাদে বাকি সব সংখ্যা সেখানে রাখি,
 *    তারপর নতুন অ্যারের মানগুলো আবার `nums`-এর শুরুতে কপি করে দিই।
 *    সমস্যা (Bottleneck): অতিরিক্ত O(n) মেমোরি ব্যবহার হচ্ছে, কিন্তু আমাদের O(1)
 *    স্পেসে ইন-প্লেস সমাধান করতে হবে।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - O(n) time, O(1) space):
 *    দুটি পয়েন্টার ব্যবহার করব:
 *    - `k` (Writer): পরবর্তী বৈধ (`!== val`) সংখ্যাটি কোথায় বসবে তা ট্র্যাক করে।
 *    - `i` (Reader): পুরো অ্যারে স্ক্যান করে। যখনই `nums[i] !== val` হবে,
 *      তখনই সেটিকে `nums[k]`-তে বসিয়ে `k` এক ধাপ বাড়িয়ে দেব।
 *    এতে একবারের স্ক্যানেই কোনো অতিরিক্ত মেমোরি ছাড়া কাজ শেষ হয়।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): nums = [3, 2, 2, 3], val = 3
 *    - শুরুতে k = 0
 *    - i = 0: nums[0] = 3 === val -> স্কিপ (k = 0)
 *    - i = 1: nums[1] = 2 !== val -> nums[0] = 2, k = 1
 *    - i = 2: nums[2] = 2 !== val -> nums[1] = 2, k = 2
 *    - i = 3: nums[3] = 3 === val -> স্কিপ (k = 2)
 *    - return 2, প্রথম ২টি এলিমেন্ট [2, 2]
 * ============================================================================
 */

// --- পদ্ধতি ১: Brute Force (সহজ চিন্তা বোঝার জন্য - O(n) space) ---
function removeElementBruteForce(nums: number[], val: number): number {
  const filtered: number[] = [];

  // val ছাড়া বাকি সব এলিমেন্ট নতুন অ্যারেতে জমা করি
  for (let i: number = 0; i < nums.length; i++) {
    if (nums[i] !== val) {
      filtered.push(nums[i]);
    }
  }

  // বৈধ এলিমেন্টগুলো মূল অ্যারের শুরুতে কপি করি
  for (let i: number = 0; i < filtered.length; i++) {
    nums[i] = filtered[i];
  }

  return filtered.length;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function removeElement(nums: number[], val: number): number {
  // Writer পয়েন্টার: বৈধ (!== val) এলিমেন্টগুলো অ্যারের শুরু থেকে কোথায় বসবে তা মনে রাখে
  let k: number = 0;

  // Reader পয়েন্টার: ০ থেকে শেষ পর্যন্ত প্রতিটি এলিমেন্ট যাচাই করে
  for (let i: number = 0; i < nums.length; i++) {
    // যদি বর্তমান সংখ্যাটি মুছে ফেলার টার্গেট (val) না হয়, তবেই সেটিকে সামনে রাখব
    if (nums[i] !== val) {
      // বৈধ সংখ্যাটিকে k পজিশনে ওভাররাইট করি (i >= k হওয়ায় কোনো অদেখা এলিমেন্ট নষ্ট হবে না)
      nums[k] = nums[i];
      // পরের বৈধ সংখ্যার জন্য লেখার পজিশন ১ বাড়াই
      k++;
    }
  }

  // k হলো val বাদে মোট বৈধ সংখ্যার পরিমাণ
  return k;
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
  console.log("--- LeetCode 27: Remove Element ---\n");

  const nums1 = [3, 2, 2, 3];
  const k1 = removeElement(nums1, 3);
  assertEqual({ k: k1, prefix: nums1.slice(0, k1) }, { k: 2, prefix: [2, 2] }, "Basic removal");

  const nums2 = [0, 1, 2, 2, 3, 0, 4, 2];
  const k2 = removeElement(nums2, 2);
  assertEqual({ k: k2, prefix: nums2.slice(0, k2) }, { k: 5, prefix: [0, 1, 3, 0, 4] }, "Multiple occurrences");

  const nums3: number[] = [];
  const k3 = removeElement(nums3, 1);
  assertEqual({ k: k3, prefix: nums3.slice(0, k3) }, { k: 0, prefix: [] }, "Empty array");

  const nums4 = [7, 7, 7, 7];
  const k4 = removeElement(nums4, 7);
  assertEqual({ k: k4, prefix: nums4.slice(0, k4) }, { k: 0, prefix: [] }, "All elements match val");

  const nums5 = [3, 2, 2, 3];
  const k5 = removeElementBruteForce(nums5, 3);
  assertEqual({ k: k5, prefix: nums5.slice(0, k5) }, { k: 2, prefix: [2, 2] }, "Brute force sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
