/**
 * 35. Search Insert Position
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Linear Scan O(n) -> Binary Search O(log n))
 * ============================================================================
 * ১. সাধারণ চিন্তা (Linear Scan - O(n)):
 *    বাম থেকে ডানে ঘুরে প্রথম যে ইনডেক্সে `nums[i] >= target` পাব, সেটি রিটার্ন;
 *    না পেলে `nums.length`। কিন্তু প্রশ্ন স্পষ্টভাবে `O(log n)` চেয়েছে!
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - Binary Search, O(log n)):
 *    অ্যারেটি সাজানো (Sorted), তাই প্রতি ধাপে মাঝখানের এলিমেন্ট `mid` দেখে
 *    সার্চ স্পেস **অর্ধেক** করে দিই!
 *    - `target` পাওয়া গেলে সরাসরি `mid` রিটার্ন।
 *    - না পাওয়া গেলে লুপ শেষে (`left > right`) **`left` ইনডেক্সটিই** সবসময়
 *      ঠিক সেই জায়গা যেখানে `target` বসালে অ্যারেটি সাজানো থাকবে!
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): nums = [1, 3, 5, 6], target = 2
 *    - left=0, right=3 -> mid=1 (nums[1]=3 > 2) -> right=0
 *    - left=0, right=0 -> mid=0 (nums[0]=1 < 2) -> left=1
 *    - লুপ শেষ (`left=1 > right=0`) -> return left = 1!
 *
 * Time Complexity:  O(log n) - প্রতি ধাপে সার্চ রেঞ্জ অর্ধেক হয়।
 * Space Complexity: O(1)     - মাত্র ৩টি পয়েন্টার (`left`, `right`, `mid`)।
 * ============================================================================
 */

// --- পদ্ধতি ১: Linear Scan (সহজ চিন্তা - O(n)) ---
function searchInsertLinear(nums: number[], target: number): number {
  for (let i: number = 0; i < nums.length; i++) {
    if (nums[i] >= target) return i;
  }
  return nums.length;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function searchInsert(nums: number[], target: number): number {
  // সার্চ রেঞ্জ শুরুতে পুরো অ্যারে [0, nums.length - 1]
  let left: number = 0;
  let right: number = nums.length - 1;

  // left <= right থাকা পর্যন্ত সার্চ রেঞ্জে অন্তত ১টি এলিমেন্ট বাকি আছে
  while (left <= right) {
    // ওভারফ্লো-নিরাপদ উপায়ে মাঝের ইনডেক্স বের করি
    const mid: number = left + Math.floor((right - left) / 2);

    // লক্ষ্য সংখ্যাটি পাওয়া গেছে -> সরাসরি তার ইনডেক্স রিটার্ন করি
    if (nums[mid] === target) {
      return mid;
    }

    if (nums[mid] < target) {
      // লক্ষ্য সংখ্যাটি ডান পাশে আছে -> বাম অর্ধেক বাদ দিই
      left = mid + 1;
    } else {
      // লক্ষ্য সংখ্যাটি বাম পাশে আছে -> ডান অর্ধেক বাদ দিই
      right = mid - 1;
    }
  }

  // লুপ শেষ হওয়ার মানে target অ্যারেতে নেই; এই অবস্থায় `left`-এর বামের সব সংখ্যা
  // target-এর চেয়ে ছোট এবং ডানের সব সংখ্যা বড় -> তাই `left`-ই সঠিক ইনসার্ট পজিশন!
  return left;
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
  console.log("--- LeetCode 35: Search Insert Position ---\n");

  assertEqual(searchInsert([1, 3, 5, 6], 5), 2, "Example 1 (Found at index 2)");
  assertEqual(searchInsertLinear([1, 3, 5, 6], 5), 2, "Linear sanity");
  assertEqual(searchInsert([1, 3, 5, 6], 2), 1, "Example 2 (Insert in middle -> 1)");
  assertEqual(searchInsert([1, 3, 5, 6], 7), 4, "Example 3 (Insert at end -> 4)");
  assertEqual(searchInsert([1, 3, 5, 6], 0), 0, "Insert at beginning -> 0");
}

runTests();

export {}; // ফাইলটিকে আলাদা TypeScript মডিউল হিসেবে রাখে, যাতে অন্য ফাইলের সাথে নাম কনফ্লিক্ট না হয়
