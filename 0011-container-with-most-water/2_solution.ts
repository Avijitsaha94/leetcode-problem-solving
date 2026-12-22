/**
 * 11. Container With Most Water
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force - O(n^2) time, O(1) space):
 *    দুটি nested loop চালিয়ে প্রতিটি জোড়া `(i, j)`-এর জন্য পানির পরিমাণ
 *    `(j - i) * min(height[i], height[j])` বের করে সর্বোচ্চটি রাখি।
 *    সমস্যা (Bottleneck): n = 10^5 হলে n^2 = 10^10 অপারেশন লাগে, যা TLE দেবে।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - Greedy Two Pointers, O(n) time, O(1) space):
 *    দুই প্রান্তে `left = 0` ও `right = n - 1` রাখি। পানির উচ্চতা নির্ধারিত হয়
 *    ছোট দেয়াল দিয়ে। তাই ছোট দেয়ালটি ধরে রেখে অন্য পাশ সরালে প্রস্থ কমবেই, আর উচ্চতা
 *    কখনোই ছোট দেয়ালের বেশি হতে পারবে না—মানে এরিয়া শুধু কমবেই! তাই সবসময়
 *    ছোট দেয়ালটিকে ভেতরের দিকে সরাই।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): height = [1, 8, 6, 2, 5, 4, 8, 3, 7]
 *    - left=0 (1), right=8 (7): width=8, min=1 -> area=8, left++ (1 < 7)
 *    - left=1 (8), right=8 (7): width=7, min=7 -> area=49, right-- (8 >= 7)
 *    - এরপর প্রস্থ কমতে থাকে এবং আর 49-এর বড় এরিয়া পাওয়া যায় না -> উত্তর 49।
 *
 * Time Complexity:  O(n) - দুই পয়েন্টার মিলিত হওয়ার আগে প্রতিটি এলিমেন্ট একবারই দেখে।
 * Space Complexity: O(1) - কোনো বাড়তি মেমরি লাগে না।
 * ============================================================================
 */

// --- পদ্ধতি ১: Brute Force (সহজ চিন্তা বোঝার জন্য) ---
function maxAreaBruteForce(height: number[]): number {
  let maxWater: number = 0;

  // প্রতিটি বাম দেয়াল i এবং ডান দেয়াল j-এর জোড়া পরীক্ষা করি
  for (let i: number = 0; i < height.length; i++) {
    for (let j: number = i + 1; j < height.length; j++) {
      const area: number = (j - i) * Math.min(height[i], height[j]);
      if (area > maxWater) {
        maxWater = area;
      }
    }
  }

  return maxWater;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function maxArea(height: number[]): number {
  // সর্বোচ্চ প্রস্থ থেকে শুরু করার জন্য দুই প্রান্তে দুটি পয়েন্টার রাখি
  let left: number = 0;
  let right: number = height.length - 1;
  // এখন পর্যন্ত পাওয়া সর্বোচ্চ পানির পরিমাণ
  let maxWater: number = 0;

  // পয়েন্টার দুটি একে অপরকে অতিক্রম না করা পর্যন্ত লুপ চলবে (left === right হলে প্রস্থ ০)
  while (left < right) {
    // দুই দেয়ালের মধ্যবর্তী প্রস্থ
    const width: number = right - left;
    // পানি উপচে না পড়ার জন্য ছোট দেয়ালের সমান উচ্চতাই সীমা নির্ধারণ করে
    const boundedHeight: number = Math.min(height[left], height[right]);
    // বর্তমান কনটেইনারের ক্ষেত্রফল হিসাব করি
    const currentWater: number = width * boundedHeight;

    // আগের চেয়ে বেশি পানি ধরলে maxWater আপডেট করি
    if (currentWater > maxWater) {
      maxWater = currentWater;
    }

    // লম্বা দেয়াল সরালে প্রস্থও কমবে এবং উচ্চতাও ছোট দেয়ালের বেশি হবে না (ক্ষতি নিশ্চিত)।
    // তাই বড় দেয়াল পাওয়ার আশায় সবসময় ছোট দেয়ালটিকেই ভেতরে সরাই।
    if (height[left] < height[right]) {
      left++;
    } else {
      right--;
    }
  }

  return maxWater;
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
  console.log("--- LeetCode 11: Container With Most Water ---\n");

  assertEqual(maxArea([1, 8, 6, 2, 5, 4, 8, 3, 7]), 49, "Standard elevation bars");
  assertEqual(maxArea([1, 1]), 1, "Minimum size");
  assertEqual(maxArea([4, 3, 2, 1, 4]), 16, "Symmetric peaks");
  assertEqual(maxArea([1, 2, 100, 100, 2, 1]), 100, "Taller lines in the middle");
  assertEqual(maxAreaBruteForce([1, 8, 6, 2, 5, 4, 8, 3, 7]), 49, "Brute force sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
