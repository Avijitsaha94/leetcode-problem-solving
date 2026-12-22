/**
 * 128. Longest Consecutive Sequence
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force - O(n^3) time, O(1) space):
 *    অ্যারের প্রতিটি সংখ্যা `num` ধরে নিয়ে, লিনিয়ার সার্চ (`includes`) চালিয়ে দেখি
 *    `num + 1`, `num + 2`... অ্যারেতে আছে কিনা এবং সর্বোচ্চ দৈর্ঘ্য মাপি।
 *    (আরেকটি পদ্ধতি: সর্ট করলে `O(n log n)` সময় লাগে, যা প্রশ্নমতে O(n) সীমা ভাঙে।)
 *    সমস্যা (Bottleneck): প্রতিটি সংখ্যার জন্য বারবার অ্যারে স্ক্যান করায় প্রচুর সময় নষ্ট হয়।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - Hash Set + Sequence Start, O(n) time, O(n) space):
 *    প্রথমে সব সংখ্যা একটি `Set`-এ রাখি যাতে O(1) সময়ে খোঁজা যায়।
 *    মূল ট্রিক: কোনো সংখ্যা `num` যদি কোনো ক্রমের মাঝখানের সংখ্যা হয় (অর্থাৎ
 *    `num - 1` সেটে আগে থেকেই থাকে), তবে সেখান থেকে গোনা শুরু করার কোনো মানে নেই!
 *    আমরা কেবল তখনই গুনব যখন `!numSet.has(num - 1)` — অর্থাৎ `num` নিজেই একটি
 *    নতুন ধারাবাহিক ক্রমের একদম শুরুর সংখ্যা। এতে প্রতিটি সংখ্যা সর্বোচ্চ ২ বার ভিজিট হয়।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): nums = [100, 4, 200, 1, 3, 2]
 *    - numSet = {100, 4, 200, 1, 3, 2}
 *    - 100: 99 নেই -> শুরু! 101 নেই -> streak = 1
 *    - 4: 3 আছে -> স্কিপ
 *    - 200: 199 নেই -> শুরু! 201 নেই -> streak = 1
 *    - 1: 0 নেই -> শুরু! 2, 3, 4 আছে -> streak = 4 -> longest = 4
 *    - 3: 2 আছে -> স্কিপ; 2: 1 আছে -> স্কিপ -> return 4
 * ============================================================================
 */

// --- পদ্ধতি ১: Brute Force (সহজ চিন্তা বোঝার জন্য) ---
function longestConsecutiveBruteForce(nums: number[]): number {
  let longest: number = 0;

  for (let i: number = 0; i < nums.length; i++) {
    let current: number = nums[i];
    let streak: number = 1;

    // পরের সংখ্যাটি অ্যারেতে আছে কিনা তা লিনিয়ারভাবে খুঁজে দেখি
    while (nums.includes(current + 1)) {
      current++;
      streak++;
    }

    if (streak > longest) {
      longest = streak;
    }
  }

  return longest;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function longestConsecutive(nums: number[]): number {
  // খালি অ্যারে হলে কোনো ক্রম থাকা সম্ভব নয়
  if (nums.length === 0) return 0;

  // O(1) সময়ে সংখ্যা খোঁজার জন্য এবং ডুপ্লিকেট বাদ দেওয়ার জন্য Hash Set তৈরি করি
  const numSet = new Set<number>(nums);
  let longest: number = 0;

  // মূল nums-এর বদলে numSet-এর ওপর লুপ চালাই, যাতে ডুপ্লিকেট সংখ্যার জন্য অযথা কাজ না হয়
  for (const num of numSet) {
    // কেবল তখনই গোনা শুরু করি যখন (num - 1) সেটে নেই;
    // এর মানে num-ই হলো এই ধারাবাহিক ক্রমের একদম শুরুর সংখ্যা (এতে O(n) টাইম নিশ্চিত হয়)
    if (!numSet.has(num - 1)) {
      let current: number = num;
      let currentStreak: number = 1;

      // শুরুর সংখ্যা থেকে এক এক করে পরের সংখ্যাগুলো সেটে আছে কিনা তা চেক করি
      while (numSet.has(current + 1)) {
        current++;
        currentStreak++;
      }

      // পাওয়া ক্রমটি এ পর্যন্ত পাওয়া সবচেয়ে বড় ক্রমের চেয়ে বড় হলে আপডেট করি
      if (currentStreak > longest) {
        longest = currentStreak;
      }
    }
  }

  return longest;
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
  console.log("--- LeetCode 128: Longest Consecutive Sequence ---\n");

  assertEqual(longestConsecutive([100, 4, 200, 1, 3, 2]), 4, "Standard unsorted array");
  assertEqual(longestConsecutive([0, 3, 7, 2, 5, 8, 4, 6, 0, 1]), 9, "Sequence with duplicates");
  assertEqual(longestConsecutive([1, 0, 1, 2]), 3, "Small sequence with duplicate");
  assertEqual(longestConsecutive([]), 0, "Empty array");
  assertEqual(longestConsecutive([-3, -1, -2, 10]), 3, "Negative consecutive numbers");
  assertEqual(longestConsecutiveBruteForce([100, 4, 200, 1, 3, 2]), 4, "Brute force sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
