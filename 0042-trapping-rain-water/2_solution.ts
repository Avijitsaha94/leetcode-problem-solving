/**
 * 42. Trapping Rain Water
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force - O(n^2) time, O(1) space):
 *    প্রতিটি ইনডেক্স `i`-এর ওপরে কতটুকু পানি জমবে তা নির্ভর করে তার বামের সর্বোচ্চ
 *    দেয়াল (`leftMax`) ও ডানের সর্বোচ্চ দেয়ালের (`rightMax`) মধ্যে ছোটটির ওপর:
 *    `water[i] = min(leftMax, rightMax) - height[i]`।
 *    প্রতিটি `i`-এর জন্য বামে ও ডানে লুপ চালিয়ে `leftMax` ও `rightMax` বের করি।
 *    সমস্যা (Bottleneck): প্রতিটি ইনডেক্সের জন্য পুরো বাম ও ডান অংশ বারবার স্ক্যান
 *    করতে হচ্ছে, ফলে সময় লাগে O(n^2)।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - Two Pointers - O(n) time, O(1) space):
 *    আমাদের আসলে `leftMax` ও `rightMax` দুটোর মধ্যে **ছোটটি** জানলেই চলে!
 *    তাই দুই প্রান্ত থেকে `left` ও `right` পয়েন্টার নিয়ে ভেতরের দিকে আসব:
 *    - যদি `height[left] < height[right]` হয়, তবে ডান পাশে অন্তত `height[right]`
 *      সমান উঁচু দেয়াল আছে যা `height[left]`-এর চেয়ে বড়। অর্থাৎ বাম পাশই এখানে
 *      bottleneck! তাই শুধু `leftMax` জানলেই `left` পজিশনের পানি হিসাব করা যাবে।
 *    - নাহলে ডান পাশ bottleneck, এবং শুধু `rightMax` দিয়েই `right`-এর পানি বের হবে।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): height = [3, 0, 3]
 *    - left = 0 (3), right = 2 (3), leftMax = 0, rightMax = 0, total = 0
 *    - height[0] < height[2] মিথ্যা -> else শাখায় rightMax = 3, right = 1
 *    - height[0] (3) < height[1] (0) মিথ্যা -> else শাখায় 0 < rightMax (3) -> total += 3 - 0 = 3, right = 0
 *    - left === right -> লুপ শেষ, return 3
 * ============================================================================
 */

// --- পদ্ধতি ১: Brute Force (সহজ চিন্তা বোঝার জন্য - O(n^2) time) ---
function trapBruteForce(height: number[]): number {
  const n: number = height.length;
  let totalWater: number = 0;

  for (let i: number = 0; i < n; i++) {
    let leftMax: number = 0;
    for (let l: number = 0; l <= i; l++) {
      leftMax = Math.max(leftMax, height[l]);
    }

    let rightMax: number = 0;
    for (let r: number = i; r < n; r++) {
      rightMax = Math.max(rightMax, height[r]);
    }

    totalWater += Math.min(leftMax, rightMax) - height[i];
  }

  return totalWater;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function trap(height: number[]): number {
  // পানি আটকাতে কমপক্ষে ৩টি বার লাগে (বাম দেয়াল, মাঝের গর্ত, ডান দেয়াল)
  if (height.length < 3) return 0;

  let left: number = 0;
  let right: number = height.length - 1;
  // এখন পর্যন্ত বাম দিক থেকে দেখা সর্বোচ্চ দেয়ালের উচ্চতা
  let leftMax: number = 0;
  // এখন পর্যন্ত ডান দিক থেকে দেখা সর্বোচ্চ দেয়ালের উচ্চতা
  let rightMax: number = 0;
  let totalWater: number = 0;

  // দুই প্রান্ত থেকে পয়েন্টার দুটো একে অপরের সাথে মিলিত না হওয়া পর্যন্ত চলবে
  while (left < right) {
    if (height[left] < height[right]) {
      // ডান দিকে অন্তত height[right] উচ্চতার দেয়াল আছে যা বামের চেয়ে বড়,
      // তাই বাম পাশের পানির উচ্চতা কেবল leftMax দ্বারাই নির্ধারিত হবে
      if (height[left] >= leftMax) {
        // বর্তমান বারটিই নতুন সর্বোচ্চ বাম দেয়াল, এর ওপর পানি জমবে না
        leftMax = height[left];
      } else {
        // বামে leftMax উঁচু দেয়াল আছে আর ডানে আরও উঁচু দেয়াল আছে, তাই পানি জমবে
        totalWater += leftMax - height[left];
      }
      left++;
    } else {
      // বাম দিকে অন্তত height[left] উচ্চতার দেয়াল আছে যা ডানের সমান বা বড়,
      // তাই ডান পাশের পানির উচ্চতা কেবল rightMax দ্বারাই নির্ধারিত হবে
      if (height[right] >= rightMax) {
        // বর্তমান বারটিই নতুন সর্বোচ্চ ডান দেয়াল
        rightMax = height[right];
      } else {
        // ডানে rightMax এবং বামে আরও উঁচু দেয়াল থাকায় মাঝে পানি জমবে
        totalWater += rightMax - height[right];
      }
      right--;
    }
  }

  return totalWater;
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
  console.log("--- LeetCode 42: Trapping Rain Water ---\n");

  assertEqual(trap([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]), 6, "Standard elevation map");
  assertEqual(trap([4, 2, 0, 3, 2, 5]), 9, "Deep basin");
  assertEqual(trap([1, 2, 3, 4, 5]), 0, "Strictly increasing (no water)");
  assertEqual(trap([5, 2]), 0, "Too few bars");
  assertEqual(trap([3, 0, 3]), 3, "V-shape valley");
  assertEqual(trapBruteForce([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]), 6, "Brute force sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
