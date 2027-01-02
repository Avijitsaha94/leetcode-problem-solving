/**
 * 162. Find Peak Element
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Linear Scan O(n) -> Binary Search on Slope O(log n))
 * ============================================================================
 * ১. সাধারণ চিন্তা (Linear Scan - O(n)):
 *    বাম থেকে ডানে গিয়ে প্রথম যে ইনডেক্সে `nums[i] > nums[i + 1]` পাব, সেটিই একটি
 *    পিক (Peak)! না পেলে শেষ এলিমেন্টটিই পিক। কিন্তু প্রশ্ন `O(log n)` চেয়েছে!
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - ঢাল দেখে Binary Search!):
 *    অ্যারেটি সাজানো (sorted) না হলেও Binary Search কাজ করে! কারণ দুই প্রান্তের
 *    বাইরে `-Infinity` ধরা হয়। যেকোনো `mid`-এ দাঁড়িয়ে ডানপাশের সাথে তুলনা করুন:
 *    - যদি **`nums[mid] < nums[mid + 1]`** (পাহাড় **ওপরে উঠছে**!): তবে ডানদিকে
 *      অবশ্যই একটি চূড়া (Peak) আছে -> `left = mid + 1`!
 *    - নাহলে **`nums[mid] > nums[mid + 1]`** (পাহাড় **নিচে নামছে**!): `mid` নিজেই
 *      চূড়া হতে পারে, তাই `mid`-কে না ফেলে `right = mid` করি!
 *    শেষে `left === right` হলে সেই ইনডেক্সটিই নিশ্চিতভাবে একটি Peak!
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): nums = [1, 2, 1, 3, 5, 6, 4]
 *    - left=0, right=6 -> mid=3 (3 < 5, উঠছে) -> left=4
 *    - left=4, right=6 -> mid=5 (6 > 4, নামছে) -> right=5
 *    - left=4, right=5 -> mid=4 (5 < 6, উঠছে) -> left=5
 *    - left === right === 5 -> return 5 (nums[5] = 6)!
 *
 * Time Complexity:  O(log n) - প্রতি ধাপে সার্চ রেঞ্জ অর্ধেক হয়।
 * Space Complexity: O(1)     - মাত্র ৩টি পয়েন্টার।
 * ============================================================================
 */

// --- পদ্ধতি ১: Linear Scan (O(n)) ---
function findPeakElementLinear(nums: number[]): number {
  for (let i: number = 0; i < nums.length - 1; i++) {
    if (nums[i] > nums[i + 1]) return i;
  }
  return nums.length - 1;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function findPeakElement(nums: number[]): number {
  let left: number = 0;
  let right: number = nums.length - 1;

  // left < right রাখা হয় কারণ `right = mid` (mid - 1 নয়);
  // ফলে লুপের ভেতর `mid + 1` সবসময়ই অ্যারের বৈধ সীমানার ভেতরে থাকে!
  while (left < right) {
    const mid: number = left + Math.floor((right - left) / 2);

    if (nums[mid] < nums[mid + 1]) {
      // ডানদিকে ঢাল ওপরে উঠছে -> ডান অর্ধেকে অন্তত একটি চূড়া (Peak) থাকতেই হবে
      left = mid + 1;
    } else {
      // ডানদিকে ঢাল নিচে নামছে -> mid নিজেই চূড়া হতে পারে, তাই mid-কে রেখেই বামে খুঁজি
      right = mid;
    }
  }

  // যখন left === right, তখন দুটি পয়েন্টারই ঠিক একটি Peak ইনডেক্সে মিলিত হয়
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

function isPeak(nums: number[], idx: number): boolean {
  const leftVal = idx > 0 ? nums[idx - 1] : -Infinity;
  const rightVal = idx < nums.length - 1 ? nums[idx + 1] : -Infinity;
  return nums[idx] > leftVal && nums[idx] > rightVal;
}

function runTests(): void {
  console.log("--- LeetCode 162: Find Peak Element ---\n");

  const ex1 = [1, 2, 3, 1];
  assertEqual(findPeakElement(ex1), 2, "Example 1 ([1,2,3,1] -> index 2)");
  assertEqual(findPeakElementLinear(ex1), 2, "Linear sanity");

  const ex2 = [1, 2, 1, 3, 5, 6, 4];
  assertEqual(isPeak(ex2, findPeakElement(ex2)), true, "Example 2 returns a valid peak");

  const ex3 = [42];
  assertEqual(findPeakElement(ex3), 0, "Single element is a peak (index 0)");

  const ex4 = [1, 2, 3, 4, 5];
  assertEqual(findPeakElement(ex4), 4, "Strictly increasing -> last element (index 4)");
}

runTests();

export {}; // ফাইলটিকে আলাদা TypeScript মডিউল হিসেবে রাখে, যাতে অন্য ফাইলের সাথে নাম কনফ্লিক্ট না হয়
