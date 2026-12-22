/**
 * 45. Jump Game II
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force / Recursion - O(2^n) time, O(n) stack space):
 *    ইনডেক্স `0` থেকে শুরু করে প্রতিটি ইনডেক্স `i`-তে `1` থেকে `nums[i]` পর্যন্ত
 *    সবগুলো সম্ভাব্য জাম্প রিকার্সিভলি চেষ্টা করে দেখি কোন পথে সবচেয়ে কম জাম্পে
 *    `n - 1` ইনডেক্সে পৌঁছানো যায়। (Memoization দিলে O(n^2) হয়)।
 *    সমস্যা (Bottleneck): প্রতিটি ধাপে সবগুলো অপশন এক্সপ্লোর করায় সময় অনেক
 *    বেশি লাগে, অথচ আমরা সবসময় সবচেয়ে দূরে যাওয়া রেঞ্জটি বেছে নিলেই পারি।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - Greedy / BFS Level Window - O(n) time, O(1) space):
 *    প্রতিটি জাম্পকে একটি BFS লেভেল বা উইন্ডো `[0..currentEnd]` হিসেবে চিন্তা করি:
 *    - বর্তমান জাম্পের সীমানার মধ্যে ঘুরে ঘুরে দেখি পরের জাম্পে সর্বোচ্চ কতদূর
 *      (`farthest = max(farthest, i + nums[i])`) যাওয়া সম্ভব।
 *    - যখনই `i === currentEnd` (অর্থাৎ বর্তমান জাম্পের শেষ সীমায় পৌঁছে গেছি),
 *      তখন বাধ্য হয়ে ১টি জাম্প বাড়াই (`jumps++`) এবং নতুন সীমা সেট করি
 *      `currentEnd = farthest`।
 *    - `n - 2` পর্যন্ত লুপ চালালেই যথেষ্ট, কারণ `n - 1`-এ পৌঁছে গেলে আর জাম্প লাগে না।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): nums = [2, 3, 1, 1, 4]
 *    - শুরুতে jumps = 0, currentEnd = 0, farthest = 0
 *    - i = 0: farthest = max(0, 0+2) = 2; i === currentEnd (0) -> jumps = 1, currentEnd = 2
 *    - i = 1: farthest = max(2, 1+3) = 4
 *    - i = 2: farthest = max(4, 2+1) = 4; i === currentEnd (2) -> jumps = 2, currentEnd = 4 >= 4 -> break!
 *    - return 2
 * ============================================================================
 */

// --- পদ্ধতি ১: Brute Force (রিকার্সিভ সব পথ পরীক্ষা - O(2^n) worst case) ---
function jumpBruteForce(nums: number[]): number {
  const n: number = nums.length;

  function dfs(pos: number): number {
    if (pos >= n - 1) return 0;
    let minJumps: number = Infinity;
    for (let step: number = 1; step <= nums[pos]; step++) {
      minJumps = Math.min(minJumps, 1 + dfs(pos + step));
    }
    return minJumps;
  }

  return dfs(0);
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function jump(nums: number[]): number {
  const n: number = nums.length;
  // ১টি বা ০টি এলিমেন্ট থাকলে আমরা শুরু থেকেই শেষ ইনডেক্সে আছি, কোনো জাম্প লাগবে না
  if (n <= 1) return 0;

  let jumps: number = 0;
  // বর্তমান জাম্পের ভেতর আমরা সর্বোচ্চ যে ইনডেক্স পর্যন্ত যেতে পারি
  let currentEnd: number = 0;
  // বর্তমান উইন্ডোর যেকোনো ঘর থেকে পরবর্তী জাম্পে সর্বোচ্চ যতদূর যাওয়া সম্ভব
  let farthest: number = 0;

  // n - 2 পর্যন্ত লুপ চালাব, কারণ n - 1 ইনডেক্সে পৌঁছে গেলে নতুন জাম্পের দরকার নেই;
  // i === n - 1 পর্যন্ত গেলে অপ্রয়োজনীয়ভাবে আরও ১টি জাম্প যোগ হতে পারে
  for (let i: number = 0; i < n - 1; i++) {
    // বর্তমান উইন্ডোতে চলার সময় সবচেয়ে দূরবর্তী গন্তব্য আপডেট করতে থাকি
    farthest = Math.max(farthest, i + nums[i]);

    // যখন বর্তমান জাম্পের শেষ সীমায় পৌঁছে যাই, তখন পরের লেভেলে যাওয়ার জন্য ১টি জাম্প নিই
    if (i === currentEnd) {
      jumps++;
      currentEnd = farthest;

      // নতুন সীমা যদি ইতোমধ্যেই শেষ ইনডেক্স (n - 1) ছুঁয়ে ফেলে বা ছাড়িয়ে যায়, তবে কাজ শেষ
      if (currentEnd >= n - 1) {
        break;
      }
    }
  }

  return jumps;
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
  console.log("--- LeetCode 45: Jump Game II ---\n");

  assertEqual(jump([2, 3, 1, 1, 4]), 2, "Standard case");
  assertEqual(jump([2, 3, 0, 1, 4]), 2, "Jump over zero");
  assertEqual(jump([0]), 0, "Single element");
  assertEqual(jump([10, 1, 1, 1]), 1, "Reach in 1 jump");
  assertEqual(jump([1, 1, 1, 1]), 3, "Linear jumps");
  assertEqual(jumpBruteForce([2, 3, 1, 1, 4]), 2, "Brute force sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
