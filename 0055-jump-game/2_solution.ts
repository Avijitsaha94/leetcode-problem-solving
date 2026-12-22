/**
 * 55. Jump Game
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force - O(2^n) time, O(n) space):
 *    প্রতিটি পজিশন `pos` থেকে ১ থেকে `nums[pos]` পর্যন্ত প্রতিটি সম্ভাব্য জাম্প
 *    রিকার্শন (DFS/Backtracking) দিয়ে ট্রাই করে দেখি শেষ ইনডেক্সে পৌঁছানো যায় কিনা।
 *    সমস্যা (Bottleneck): একই ইনডেক্সে বিভিন্ন পথ দিয়ে বারবার আসা হয়, ফলে
 *    সময়ের জটিলতা এক্সপোনেনশিয়াল O(2^n) হয়ে যায়।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - Greedy - O(n) time, O(1) space):
 *    কোন পথে লাফ দেব তা মনে রাখার দরকার নেই! শুধু ট্র্যাক রাখব বাম থেকে ডানে
 *    যাওয়ার সময় আমরা সর্বোচ্চ কত দূর (`maxReach`) পর্যন্ত পৌঁছাতে পারছি।
 *    কোনো ইনডেক্স `i` যদি `maxReach`-এর বাইরে পড়ে যায় (`i > maxReach`), তার মানে
 *    ওখানে পৌঁছানোর কোনো রাস্তাই নেই -> সাথে সাথে `false`!
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): nums = [2, 3, 1, 1, 4]
 *    - i = 0: 0 <= maxReach(0), maxReach = max(0, 0+2) = 2
 *    - i = 1: 1 <= maxReach(2), maxReach = max(2, 1+3) = 4 (>= lastIndex 4 -> return true!)
 * ============================================================================
 */

// --- পদ্ধতি ১: Brute Force (সহজ চিন্তা বোঝার জন্য) ---
function canJumpBruteForce(nums: number[]): boolean {
  // নির্দিষ্ট ইনডেক্স pos থেকে শেষ ইনডেক্সে পৌঁছানো যায় কিনা তা রিকার্সিভলি চেক করি
  function canReachFrom(pos: number): boolean {
    // বেস কেস: শেষ ইনডেক্সে বা তার পরে পৌঁছে গেলে উত্তর true
    if (pos >= nums.length - 1) return true;

    // বর্তমান পজিশন থেকে সর্বোচ্চ কতদূর যাওয়া যায় তা বের করি (অ্যারের বাইরে না গিয়ে)
    const farthestJump: number = Math.min(pos + nums[pos], nums.length - 1);

    // ১ ধাপ থেকে শুরু করে সর্বোচ্চ ধাপ পর্যন্ত প্রতিটি রাস্তা ট্রাই করি
    for (let nextPos: number = pos + 1; nextPos <= farthestJump; nextPos++) {
      if (canReachFrom(nextPos)) return true;
    }

    // কোনো রাস্তা থেকেই শেষ পর্যন্ত যাওয়া না গেলে false
    return false;
  }

  return canReachFrom(0);
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function canJump(nums: number[]): boolean {
  // শুরুতে আমরা ০ ইনডেক্সে আছি, তাই এখন পর্যন্ত সর্বোচ্চ পৌঁছানোর সীমা ০
  let maxReach: number = 0;

  // বাম থেকে ডানে প্রতিটি ইনডেক্স একবার করে ভিজিট করব
  for (let i: number = 0; i < nums.length; i++) {
    // ইনভ্যারিয়েন্ট চেক: বর্তমান ইনডেক্স i যদি maxReach-এর চেয়ে বড় হয়,
    // তার মানে আগের কোনো পজিশন থেকেই i পর্যন্ত লাফ দিয়ে আসা সম্ভব হয়নি (০ দিয়ে আটকে গেছি)
    if (i > maxReach) {
      return false;
    }

    // বর্তমান ইনডেক্স i থেকে লাফ দিলে (i + nums[i]) পর্যন্ত যাওয়া যায়;
    // তাই আগের maxReach আর নতুন সম্ভাবনার মধ্যে বড়টা আপডেট করি
    maxReach = Math.max(maxReach, i + nums[i]);

    // আর্লি এক্সিট: যদি ইতিমধ্যেই শেষ ইনডেক্স (nums.length - 1) বা তার পরে পৌঁছানো যায়,
    // তাহলে বাকি অ্যারে আর চেক করার দরকার নেই
    if (maxReach >= nums.length - 1) {
      return true;
    }
  }

  return true;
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
  console.log("--- LeetCode 55: Jump Game ---\n");

  // Test 1: Reachable
  assertEqual(canJump([2, 3, 1, 1, 4]), true, "Test 1: Reachable");

  // Test 2: Unreachable (trapped by zero)
  assertEqual(canJump([3, 2, 1, 0, 4]), false, "Test 2: Unreachable (trapped by zero)");

  // Test 3: Single element (already at last index)
  assertEqual(canJump([0]), true, "Test 3: Single element [0]");

  // Test 4: Jump directly over zeros
  assertEqual(canJump([2, 0, 0]), true, "Test 4: Jump over zeros");

  // Brute force sanity
  assertEqual(canJumpBruteForce([2, 3, 1, 1, 4]), true, "Brute force reachable");
  assertEqual(canJumpBruteForce([3, 2, 1, 0, 4]), false, "Brute force unreachable");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
