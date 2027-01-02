/**
 * 34. Find First and Last Position of Element in Sorted Array
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Linear Scan O(n) -> Dual Boundary Binary Search O(log n))
 * ============================================================================
 * ১. সাধারণ চিন্তা (Linear Scan - O(n)):
 *    বাম থেকে ডানে ঘুরে `target` প্রথম ও শেষ কোথায় দেখা গেল তা ট্র্যাক করা।
 *    কিন্তু প্রশ্ন স্পষ্টভাবে `O(log n)` চেয়েছে!
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - 2টি Binary Search, ১টি শেয়ার্ড হেল্পার!):
 *    সাধারণ Binary Search-এ `nums[mid] === target` পেলেই আমরা থেমে যাই।
 *    কিন্তু এখানে থামব না! একটি হেল্পার `findBound(isFirst)` দুবার চালাব:
 *      - **প্রথম অবস্থান (`isFirst = true`):** `target` পেলে `bound = mid` সেভ করে
 *        আরও বামে খুঁজি (`right = mid - 1`)।
 *      - **শেষ অবস্থান (`isFirst = false`):** `target` পেলে `bound = mid` সেভ করে
 *        আরও ডানে খুঁজি (`left = mid + 1`)।
 *    *(বোনাস: প্রথম অবস্থান `-1` হলে ২য় সার্চ না চালিয়েই সরাসরি `[-1, -1]`!)*
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): nums = [5, 7, 7, 8, 8, 10], target = 8
 *    - findBound(true):  mid=2 (7<8)->L=3; mid=4 (8)->bound=4,R=3; mid=3 (8)->bound=3,R=2 -> 3!
 *    - findBound(false): mid=2 (7<8)->L=3; mid=4 (8)->bound=4,L=5; mid=5 (10>8)->R=4 -> 4!
 *    - ফাইনাল উত্তর: [3, 4]!
 *
 * Time Complexity:  O(log n) - সর্বোচ্চ ২টি Binary Search চলে।
 * Space Complexity: O(1)     - মাত্র কয়েকটি পয়েন্টার।
 * ============================================================================
 */

// --- পদ্ধতি ১: Linear Scan (O(n)) ---
function searchRangeLinear(nums: number[], target: number): number[] {
  let first: number = -1;
  let last: number = -1;
  for (let i: number = 0; i < nums.length; i++) {
    if (nums[i] === target) {
      if (first === -1) first = i;
      last = i;
    }
  }
  return [first, last];
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function searchRange(nums: number[], target: number): number[] {
  // isFirst = true হলে প্রথম ইনডেক্স, false হলে শেষ ইনডেক্স খুঁজে বের করার হেল্পার
  function findBound(isFirst: boolean): number {
    let left: number = 0;
    let right: number = nums.length - 1;
    let bound: number = -1;

    while (left <= right) {
      const mid: number = left + Math.floor((right - left) / 2);

      if (nums[mid] === target) {
        // একটি ম্যাচ পাওয়া গেছে -> এটিকে আপাতত উত্তর ধরে রাখি, তবে থামব না!
        bound = mid;
        if (isFirst) {
          // আরও আগে (বামপাশে) কোনো target আছে কি না দেখতে ডান সীমানা কমিয়ে দিই
          right = mid - 1;
        } else {
          // আরও পরে (ডানপাশে) কোনো target আছে কি না দেখতে বাম সীমানা বাড়িয়ে দিই
          left = mid + 1;
        }
      } else if (nums[mid] < target) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }

    return bound;
  }

  // প্রথমে target-এর শুরু ইনডেক্স খুঁজি
  const first: number = findBound(true);
  // শুরুটাই না পাওয়া গেলে target অ্যারেতে নেই -> ২য় সার্চ না চালিয়েই [-1, -1]
  if (first === -1) {
    return [-1, -1];
  }

  // শেষে target-এর শেষ ইনডেক্স খুঁজি
  const last: number = findBound(false);
  return [first, last];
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
  console.log("--- LeetCode 34: Find First and Last Position of Element in Sorted Array ---\n");

  assertEqual(searchRange([5, 7, 7, 8, 8, 10], 8), [3, 4], "Example 1 (target=8 -> [3,4])");
  assertEqual(searchRangeLinear([5, 7, 7, 8, 8, 10], 8), [3, 4], "Linear sanity");
  assertEqual(searchRange([5, 7, 7, 8, 8, 10], 6), [-1, -1], "Example 2 (missing -> [-1,-1])");
  assertEqual(searchRange([], 0), [-1, -1], "Example 3 (empty -> [-1,-1])");
  assertEqual(searchRange([7, 7, 7, 7], 7), [0, 3], "All identical elements");
}

runTests();

export {}; // ফাইলটিকে আলাদা TypeScript মডিউল হিসেবে রাখে, যাতে অন্য ফাইলের সাথে নাম কনফ্লিক্ট না হয়
