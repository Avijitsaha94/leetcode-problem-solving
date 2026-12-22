/**
 * 169. Majority Element
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force - O(n^2) time, O(1) space):
 *    প্রতিটি সংখ্যার জন্য পুরো অ্যারেতে লুপ চালিয়ে গুনে দেখি সেটি `n / 2` বারের
 *    বেশি আছে কিনা। (অথবা Hash Map দিয়ে O(n) সময় ও O(n) স্পেসে গোনা যায়)।
 *    সমস্যা (Bottleneck): nested loop-এ সময় লাগে O(n^2), আর Hash Map নিলে
 *    O(n) বাড়তি মেমরি লাগে। আমাদের লক্ষ্য O(n) সময়ে এবং O(1) মেমরিতে করা!
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - O(n) time, O(1) space):
 *    Boyer-Moore Voting Algorithm!
 *    যেহেতু Majority Element অর্ধেকের (> n/2) চেয়ে বেশি বার আছে, তাই সেটিকে
 *    বাকি সব ভিন্ন সংখ্যার সাথে একের বিপরীতে এক (1-vs-1) কাটাকাটি করলেও শেষে
 *    Majority Element-ই টিকে থাকবে!
 *    তাই `count === 0` হলে বর্তমান সংখ্যাকে নতুন `candidate` ধরি; এরপর একই
 *    সংখ্যা এলে `count++` আর অন্য সংখ্যা এলে `count--` করি।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): nums = [2, 2, 1, 1, 1, 2, 2]
 *    - 2: count=0 -> cand=2, count=1
 *    - 2: == cand -> count=2
 *    - 1: != cand -> count=1
 *    - 1: != cand -> count=0
 *    - 1: count=0 -> cand=1, count=1
 *    - 2: != cand -> count=0
 *    - 2: count=0 -> cand=2, count=1 -> Return 2
 * ============================================================================
 */

// --- পদ্ধতি ১: Brute Force (সহজ চিন্তা বোঝার জন্য) ---
function majorityElementBruteForce(nums: number[]): number {
  const majorityThreshold = Math.floor(nums.length / 2);

  for (let i = 0; i < nums.length; i++) {
    let freq = 0;
    for (let j = 0; j < nums.length; j++) {
      if (nums[j] === nums[i]) {
        freq++;
      }
    }
    if (freq > majorityThreshold) {
      return nums[i];
    }
  }

  return nums[0];
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function majorityElement(nums: number[]): number {
  // সম্ভাব্য মেজরিটি প্রার্থী এবং তার বর্তমান ভোটের ব্যালেন্স
  let candidate: number = 0;
  let count: number = 0;

  for (const num of nums) {
    // আগের প্রার্থীর সব ভোট অন্য সংখ্যাগুলোর সাথে কাটাকাটি হয়ে 0 হয়ে গেলে,
    // বর্তমান সংখ্যাকে নতুন প্রার্থী হিসেবে বেছে নিই
    if (count === 0) {
      candidate = num;
    }

    // সংখ্যাটি বর্তমান প্রার্থীর সাথে মিললে ভোট +1, আর না মিললে -1 (কাটাকাটি)
    count += num === candidate ? 1 : -1;
  }

  // প্রশ্নমতে মেজরিটি এলিমেন্ট (> n/2) সবসময় বিদ্যমান, তাই শেষ পর্যন্ত টিকে থাকা candidate-ই উত্তর
  return candidate;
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
  console.log("--- LeetCode 169: Majority Element ---\n");

  assertEqual(majorityElement([3, 2, 3]), 3, "Test 1");
  assertEqual(majorityElement([2, 2, 1, 1, 1, 2, 2]), 2, "Test 2");
  assertEqual(majorityElement([1]), 1, "Test 3: Single element");
  assertEqual(majorityElement([-1, 1, 1, 1, 2, 1]), 1, "Test 4: Negative numbers");
  assertEqual(majorityElementBruteForce([3, 2, 3]), 3, "Brute force sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
