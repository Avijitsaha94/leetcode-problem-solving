/**
 * 15. 3Sum
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force - O(n^3) time, O(k) space):
 *    ৩টি nested loop চালিয়ে প্রতিটি ট্রিপলেট `(i, j, k)`-এর যোগফল ০ কিনা দেখি
 *    এবং ডুপ্লিকেট বাদ দেওয়ার জন্য ট্রিপলেট সর্ট করে একটি Set-এ রাখি।
 *    সমস্যা (Bottleneck): n = 3000 হলে n^3 = 2.7 * 10^10 অপারেশন লাগে (TLE)।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - Sort + Anchor + Two Pointers, O(n^2) time, O(1) space):
 *    অ্যারেটি সর্ট করে নিই! তারপর একটি সংখ্যা `nums[i]` ফিক্স করে বাকি অংশে
 *    Two Pointers (`left`, `right`) দিয়ে `nums[i] + nums[left] + nums[right] === 0`
 *    খুঁজি। সর্ট করা থাকায় যোগফল ছোট হলে `left++`, বড় হলে `right--` করব এবং
 *    পাশাপাশি থাকা ডুপ্লিকেট সংখ্যা সহজেই স্কিপ করতে পারব (Set ছাড়াই!)।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): nums = [-1, 0, 1, 2, -1, -4]
 *    - সর্ট করে: [-4, -1, -1, 0, 1, 2]
 *    - i=0 (-4): কোনো জোড়া +4 বানায় না
 *    - i=1 (-1): left=2 (-1), right=5 (2) -> sum=0 -> [-1, -1, 2]
 *                left=3 (0), right=4 (1) -> sum=0 -> [-1, 0, 1]
 *    - i=2 (-1): আগের -1-এর সমান, তাই স্কিপ!
 *    - ফলাফল: [[-1, -1, 2], [-1, 0, 1]]
 *
 * Time Complexity:  O(n^2) - সর্টিং O(n log n) + প্রতিটি অ্যাংকরের জন্য O(n) টু-পয়েন্টার।
 * Space Complexity: O(1)   - আউটপুট অ্যারে ও সর্ট স্ট্যাক ছাড়া বাড়তি মেমরি নেই।
 * ============================================================================
 */

// --- পদ্ধতি ১: Brute Force (সহজ চিন্তা বোঝার জন্য) ---
function threeSumBruteForce(nums: number[]): number[][] {
  const seen = new Set<string>();
  const result: number[][] = [];

  for (let i: number = 0; i < nums.length - 2; i++) {
    for (let j: number = i + 1; j < nums.length - 1; j++) {
      for (let k: number = j + 1; k < nums.length; k++) {
        if (nums[i] + nums[j] + nums[k] === 0) {
          const triplet = [nums[i], nums[j], nums[k]].sort((a, b) => a - b);
          const key = triplet.join(",");
          if (!seen.has(key)) {
            seen.add(key);
            result.push(triplet);
          }
        }
      }
    }
  }

  return result;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function threeSum(nums: number[]): number[][] {
  const result: number[][] = [];
  const n: number = nums.length;
  // গার্ড: ৩টির কম সংখ্যা থাকলে কোনো ট্রিপলেট তৈরিই সম্ভব নয়
  if (n < 3) return result;

  // ধাপ ১: ছোট থেকে বড় ক্রমে সর্ট করি, যাতে Two Pointers কাজ করে এবং ডুপ্লিকেট পাশাপাশি আসে
  nums.sort((a, b) => a - b);

  // প্রতিটি সংখ্যাকে প্রথম উপাদান (anchor) ধরে তার ডানপাশে বাকি দুটি খুঁজি
  for (let i: number = 0; i < n - 2; i++) {
    // অপ্টিমাইজেশন: সর্টেড অ্যারেতে সবচেয়ে ছোট সংখ্যাটিই > 0 হলে ডানের সব সংখ্যাও > 0;
    // তাই তিনটি ধনাত্মক সংখ্যার যোগফল কখনো ০ হতে পারে না -> লুপ এখানেই শেষ
    if (nums[i] > 0) break;

    // একই মানকে আবার অ্যাংকর বানালে একই ট্রিপলেট রিপিট হবে, তাই ডুপ্লিকেট অ্যাংকর স্কিপ করি
    if (i > 0 && nums[i] === nums[i - 1]) continue;

    // অ্যাংকরের ঠিক পরের ঘর থেকে শেষ প্রান্ত পর্যন্ত Two Pointers সেট করি
    let left: number = i + 1;
    let right: number = n - 1;

    // ধাপ ২: সর্টেড সাব-অ্যারেতে Two Sum II স্টাইলে বাকি দুটি সংখ্যা খুঁজি
    while (left < right) {
      const sum: number = nums[i] + nums[left] + nums[right];

      if (sum === 0) {
        // যোগফল ০ মিলে গেছে, ট্রিপলেটটি উত্তরে যোগ করি
        result.push([nums[i], nums[left], nums[right]]);

        // ডুপ্লিকেট ট্রিপলেট এড়াতে left ও right-এর সমান মানগুলো স্কিপ করি
        while (left < right && nums[left] === nums[left + 1]) left++;
        while (left < right && nums[right] === nums[right - 1]) right--;

        // ইউনিক নতুন জোড়ার খোঁজে উভয় পয়েন্টার এক ধাপ ভেতরে আনি
        left++;
        right--;
      } else if (sum < 0) {
        // যোগফল ০-এর কম, তাই বড় মানের জন্য বাম পয়েন্টার ডানে সরাই
        left++;
      } else {
        // যোগফল ০-এর বেশি, তাই ছোট মানের জন্য ডান পয়েন্টার বামে সরাই
        right--;
      }
    }
  }

  return result;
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
  console.log("--- LeetCode 15: 3Sum ---\n");

  assertEqual(threeSum([-1, 0, 1, 2, -1, -4]), [[-1, -1, 2], [-1, 0, 1]], "Multiple triplets with duplicates");
  assertEqual(threeSum([0, 1, 1]), [], "No valid triplet");
  assertEqual(threeSum([0, 0, 0]), [[0, 0, 0]], "All zeros");
  assertEqual(threeSum([0, 0, 0, 0]), [[0, 0, 0]], "Multiple duplicates of zeros");
  assertEqual(threeSum([1, 2, 3, 4]), [], "Positive numbers only (early exit)");
  assertEqual(threeSumBruteForce([-1, 0, 1, 2, -1, -4]), [[-1, 0, 1], [-1, -1, 2]], "Brute force sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
