/**
 * 33. Search in Rotated Sorted Array
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Linear Scan O(n) -> Modified Binary Search O(log n))
 * ============================================================================
 * ১. সাধারণ চিন্তা (Linear Scan - O(n)):
 *    পুরো অ্যারে ঘুরে `target` পেলে ইনডেক্স রিটার্ন, নাহলে `-1`। কিন্তু প্রশ্ন `O(log n)` চেয়েছে!
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - অন্তত একটি অর্ধেক সবসময় সাজানো!):
 *    রোটেটেড সর্টেড অ্যারের মাঝখান (`mid`) দিয়ে কাটলে **বাম অর্ধেক `[left..mid]`
 *    অথবা ডান অর্ধেক `[mid..right]` — অন্তত একটি অংশ সবসময়ই পুরোপুরি সর্টেড থাকে!**
 *    - যদি `nums[left] <= nums[mid]` হয় -> **বাম অংশ সর্টেড!**
 *      - `target` কি `[nums[left], nums[mid])`-এর ভেতরে? হ্যাঁ -> বামে যাই; না -> ডানে যাই!
 *    - নাহলে -> **ডান অংশ সর্টেড!**
 *      - `target` কি `(nums[mid], nums[right]]`-এর ভেতরে? হ্যাঁ -> ডানে যাই; না -> বামে যাই!
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): nums = [4, 5, 6, 7, 0, 1, 2], target = 0
 *    - left=0, right=6, mid=3 (7): nums[0]=4 <= 7 -> বাম [4..7] সর্টেড। 0 এখানে নেই -> left=4
 *    - left=4, right=6, mid=5 (1): nums[4]=0 <= 1 -> বাম [0..1] সর্টেড। 0 এখানে আছে! -> right=4
 *    - left=4, right=4, mid=4 (0): nums[4] === 0 -> return 4!
 *
 * Time Complexity:  O(log n) - প্রতি ধাপে সার্চ রেঞ্জ অর্ধেক হয়।
 * Space Complexity: O(1)     - মাত্র ৩টি পয়েন্টার।
 * ============================================================================
 */

// --- পদ্ধতি ১: Linear Scan (O(n)) ---
function searchLinear(nums: number[], target: number): number {
  for (let i: number = 0; i < nums.length; i++) {
    if (nums[i] === target) return i;
  }
  return -1;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function search(nums: number[], target: number): number {
  let left: number = 0;
  let right: number = nums.length - 1;

  while (left <= right) {
    const mid: number = left + Math.floor((right - left) / 2);

    // লক্ষ্য সংখ্যাটি পাওয়া গেছে -> সরাসরি ইনডেক্স রিটার্ন করি
    if (nums[mid] === target) {
      return mid;
    }

    // চেক করি কোন অর্ধেকটি সর্টেড:
    // `<=` জরুরি (২-এলিমেন্ট কেস [3, 1]-এ left===mid হলে বাম অংশটিই সর্টেড ধরতে হবে!)
    if (nums[left] <= nums[mid]) {
      // বাম অর্ধেক [left..mid] পুরোপুরি সর্টেড
      if (nums[left] <= target && target < nums[mid]) {
        // target এই সর্টেড বাম অর্ধেকের ভেতরে আছে
        right = mid - 1;
      } else {
        // target ডান অর্ধেকে আছে
        left = mid + 1;
      }
    } else {
      // ডান অর্ধেক [mid..right] পুরোপুরি সর্টেড
      if (nums[mid] < target && target <= nums[right]) {
        // target এই সর্টেড ডান অর্ধেকের ভেতরে আছে
        left = mid + 1;
      } else {
        // target বাম অর্ধেকে আছে
        right = mid - 1;
      }
    }
  }

  // পুরো অ্যারেতে target পাওয়া যায়নি
  return -1;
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
  console.log("--- LeetCode 33: Search in Rotated Sorted Array ---\n");

  assertEqual(search([4, 5, 6, 7, 0, 1, 2], 0), 4, "Example 1 (target=0 -> 4)");
  assertEqual(searchLinear([4, 5, 6, 7, 0, 1, 2], 0), 4, "Linear sanity");
  assertEqual(search([4, 5, 6, 7, 0, 1, 2], 3), -1, "Example 2 (target=3 -> -1)");
  assertEqual(search([1], 0), -1, "Example 3 (single element miss)");
  assertEqual(search([3, 1], 1), 1, "2-element rotation trap ([3,1], target=1 -> 1)");
}

runTests();

export {}; // ফাইলটিকে আলাদা TypeScript মডিউল হিসেবে রাখে, যাতে অন্য ফাইলের সাথে নাম কনফ্লিক্ট না হয়
