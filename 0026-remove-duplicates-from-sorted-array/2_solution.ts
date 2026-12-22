/**
 * 26. Remove Duplicates from Sorted Array
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force - O(n) time, O(n) space):
 *    একটি Set ব্যবহার করে অ্যারের সব ইউনিক সংখ্যা সংগ্রহ করি (যেহেতু অ্যারে সর্টেড,
 *    Set অর্ডার ধরে রাখবে), তারপর সেগুলো আবার `nums` অ্যারের শুরুতে কপি করি।
 *    সমস্যা (Bottleneck): অতিরিক্ত O(n) মেমোরি খরচ হচ্ছে, কিন্তু প্রশ্ন অনুযায়ী
 *    আমাদেরকে O(1) অতিরিক্ত স্পেসে ইন-প্লেস সমাধান করতে হবে।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - O(n) time, O(1) space):
 *    অ্যারেটি আগে থেকেই সর্টেড, তাই একই মানের সংখ্যাগুলো পাশাপাশি থাকে।
 *    আমরা দুটি পয়েন্টার ব্যবহার করব:
 *    - `writeIndex`: পরবর্তী ইউনিক সংখ্যা কোথায় বসবে তা নির্দেশ করে (শুরু হবে 1 থেকে)।
 *    - `readIndex`: পুরো অ্যারে স্ক্যান করবে। যখনই `nums[readIndex]` আগের বসানো
 *      ইউনিক সংখ্যার (`nums[writeIndex - 1]`) চেয়ে আলাদা হবে, তখন সেটিকে
 *      `nums[writeIndex]`-এ বসিয়ে `writeIndex` এক ধাপ বাড়াব।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): nums = [1, 1, 2]
 *    - শুরুতে writeIndex = 1
 *    - readIndex = 1: nums[1] (1) === nums[0] (1) -> ডুপ্লিকেট, স্কিপ
 *    - readIndex = 2: nums[2] (2) !== nums[0] (1) -> nums[1] = 2, writeIndex = 2
 *    - লুপ শেষ -> return 2, প্রথম ২টি এলিমেন্ট [1, 2]
 * ============================================================================
 */

// --- পদ্ধতি ১: Brute Force (সহজ চিন্তা বোঝার জন্য - O(n) space) ---
function removeDuplicatesBruteForce(nums: number[]): number {
  if (nums.length === 0) return 0;

  // Set স্বয়ংক্রিয়ভাবে ডুপ্লিকেট বাদ দিয়ে ইউনিক এলিমেন্টগুলো রাখে
  const uniqueSet = new Set<number>(nums);
  let idx: number = 0;

  // ইউনিক এলিমেন্টগুলো মূল অ্যারের শুরুতে বসিয়ে দিই
  for (const val of uniqueSet) {
    nums[idx++] = val;
  }

  return uniqueSet.size;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function removeDuplicates(nums: number[]): number {
  // অ্যারে ফাঁকা হলে ০টি ইউনিক এলিমেন্ট আছে
  if (nums.length === 0) return 0;

  // প্রথম এলিমেন্ট (ইনডেক্স ০) সবসময় ইউনিক, তাই পরবর্তী ইউনিক মান ইনডেক্স ১ থেকে লেখা শুরু হবে
  let writeIndex: number = 1;

  // ইনডেক্স ১ থেকে শেষ পর্যন্ত প্রতিটি এলিমেন্ট পড়ে দেখব
  for (let readIndex: number = 1; readIndex < nums.length; readIndex++) {
    // যেহেতু অ্যারে সর্টেড, নতুন মানটি কেবল সর্বশেষ লেখা ইউনিক মানের (writeIndex - 1) সাথে
    // তুলনা করলেই বোঝা যাবে এটি ইউনিক কিনা
    if (nums[readIndex] !== nums[writeIndex - 1]) {
      // নতুন ইউনিক সংখ্যা পাওয়া গেছে, সেটিকে writeIndex পজিশনে বসিয়ে দিই
      nums[writeIndex] = nums[readIndex];
      // পরবর্তী ইউনিক সংখ্যার জন্য writeIndex এক ঘর সামনে বাড়াই
      writeIndex++;
    }
  }

  // writeIndex-ই হলো মোট ইউনিক এলিমেন্টের সংখ্যা (k)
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
  console.log("--- LeetCode 26: Remove Duplicates from Sorted Array ---\n");

  const nums1 = [1, 1, 2];
  const k1 = removeDuplicates(nums1);
  assertEqual({ k: k1, prefix: nums1.slice(0, k1) }, { k: 2, prefix: [1, 2] }, "Basic duplicates");

  const nums2 = [0, 0, 1, 1, 1, 2, 2, 3, 3, 4];
  const k2 = removeDuplicates(nums2);
  assertEqual({ k: k2, prefix: nums2.slice(0, k2) }, { k: 5, prefix: [0, 1, 2, 3, 4] }, "Multiple duplicates");

  const nums3 = [1, 2, 3, 4, 5];
  const k3 = removeDuplicates(nums3);
  assertEqual({ k: k3, prefix: nums3.slice(0, k3) }, { k: 5, prefix: [1, 2, 3, 4, 5] }, "No duplicates");

  const nums4 = [42];
  const k4 = removeDuplicates(nums4);
  assertEqual({ k: k4, prefix: nums4.slice(0, k4) }, { k: 1, prefix: [42] }, "Single element");

  const nums5 = [1, 1, 2];
  const k5 = removeDuplicatesBruteForce(nums5);
  assertEqual({ k: k5, prefix: nums5.slice(0, k5) }, { k: 2, prefix: [1, 2] }, "Brute force sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
