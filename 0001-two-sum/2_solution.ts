/**
 * 1. Two Sum
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force - O(n^2) time, O(1) space):
 *    দুটো nested loop চালিয়ে প্রতিটি জোড়া (i, j) যোগ করে দেখি target হয় কিনা।
 *    সমস্যা (Bottleneck): প্রতিটি সংখ্যার জন্য তার বাকি সঙ্গী (target - nums[i])
 *    খুঁজতে পুরো অ্যারের বাকি অংশ বারবার লিনিয়ারভাবে স্ক্যান করতে হচ্ছে।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - O(n) time, O(n) space):
 *    ভেতরের লুপ দিয়ে খোঁজার বদলে আমরা একটি Hash Map ব্যবহার করব!
 *    বাম থেকে ডানে যাওয়ার সময় আমরা আগে দেখা প্রতিটি সংখ্যা এবং তার ইনডেক্স
 *    মনে রাখব (`value -> index`)। তাহলে (target - current) আগে দেখেছি কিনা
 *    তা মাত্র O(1) সময়ে চেক করা যাবে।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): nums = [2, 7, 11, 15], target = 9
 *    - i = 0, current = 2, complement = 7 -> seen {} তে 7 নেই -> seen.set(2, 0)
 *    - i = 1, current = 7, complement = 2 -> seen {2:0} তে 2 আছে! -> return [0, 1]
 * ============================================================================
 */

// --- পদ্ধতি ১: Brute Force (সহজ চিন্তা বোঝার জন্য) ---
function twoSumBruteForce(nums: number[], target: number): number[] {
  // প্রথম সংখ্যার জন্য ০ থেকে শেষ পর্যন্ত প্রতিটি ইনডেক্স ধরি
  for (let i: number = 0; i < nums.length; i++) {
    // দ্বিতীয় সংখ্যা সবসময় i + 1 থেকে শুরু করি, যাতে একই এলিমেন্ট দুবার না নিই এবং পুরনো জোড়া রিপিট না হয়
    for (let j: number = i + 1; j < nums.length; j++) {
      // দুটোর যোগফল target হলেই তাদের ইনডেক্স রিটার্ন করে দিই
      if (nums[i] + nums[j] === target) {
        return [i, j];
      }
    }
  }
  return [];
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function twoSum(nums: number[], target: number): number[] {
  // আগে দেখা সংখ্যাগুলো মনে রাখার জন্য Map: key = সংখ্যার মান, value = তার ইনডেক্স।
  // কেন value কে key বানালাম? কারণ আমরা "প্রয়োজনীয় মান (complement)" দিয়ে খুঁজে তার ইনডেক্স বের করব।
  const seen = new Map<number, number>();

  // পুরো অ্যারে একবারই বাম থেকে ডানে স্ক্যান করব
  for (let i: number = 0; i < nums.length; i++) {
    // বর্তমান সংখ্যাটি ধরে রাখি
    const current: number = nums[i];

    // যদি current + partner === target হয়, তবে partner অবশ্যই (target - current) হতে হবে
    const complement: number = target - current;

    // গুরুত্বপূর্ণ: current কে Map-এ রাখার আগেই complement চেক করতে হবে!
    // কেন? ধরুন target = 6 এবং current = 3; আগে রাখলে 3 নিজের সাথেই ম্যাচ হয়ে [i, i] রিটার্ন করত (ভুল)।
    if (seen.has(complement)) {
      // complement আগে দেখা হয়ে গেছে, তাই Map থেকে তার আগের ইনডেক্স ও বর্তমান i রিটার্ন করি
      return [seen.get(complement)!, i];
    }

    // এখনো জোড়া মেলেনি, তাই পরের সংখ্যাগুলোর সুবিধার জন্য current ও তার ইনডেক্স সেভ করে রাখি
    seen.set(current, i);
  }

  // টাইপ-সেফটির জন্য রিটার্ন (প্রশ্নমতে সবসময় ১টি উত্তর থাকবেই)
  return [];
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
  console.log("--- LeetCode 1: Two Sum ---\n");

  assertEqual(twoSum([2, 7, 11, 15], 9), [0, 1], "Basic pair");
  assertEqual(twoSum([3, 2, 4], 6), [1, 2], "Self-complement trap (3+3=6)");
  assertEqual(twoSum([3, 3], 6), [0, 1], "Duplicate values");
  assertEqual(twoSum([-3, 4, 3, 90], 0), [0, 2], "Negative numbers");
  assertEqual(twoSumBruteForce([2, 7, 11, 15], 9), [0, 1], "Brute force sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
