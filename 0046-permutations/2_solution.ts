/**
 * 46. Permutations
 *
 * ============================================================================
 * চিন্তা করার ধাপ (`includes()` চেক -> `used[]` O(1) ব্যাকট্র্যাকিং)
 * ============================================================================
 * ১. Combinations (77) বনাম Permutations (46):
 *    - Combinations-এ ক্রম (order) গুরুত্বপূর্ণ নয় -> তাই `start` পয়েন্টার দিয়ে
 *      সামনে যাই (`i + 1`)।
 *    - Permutations-এ **ক্রম গুরুত্বপূর্ণ** (`[1,2,3]` ও `[2,1,3]` আলাদা)! তাই
 *      প্রতিটি লেভেলেই `0` থেকে `n - 1` পর্যন্ত সব সংখ্যা চেষ্টা করব, শুধু বর্তমান
 *      `path`-এ আগে থেকেই থাকা সংখ্যাগুলো বাদ দিয়ে!
 *
 * ২. অপটিমাইজেশন (`path.includes()` বনাম `used: boolean[]`):
 *    - `path.includes(nums[i])` প্রতিটি চেকের জন্য O(n) সময় নেয়।
 *    - `used: boolean[]` অ্যারে রাখলে `used[i]` মাত্র O(1) সময়ে চেক করা যায়!
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): nums = [1, 2]
 *    - শুরু: path=[], used=[false, false]
 *    - i=0 (1): used=[T, F], path=[1]
 *      - i=0 (1): used[0] true -> skip
 *      - i=1 (2): used=[T, T], path=[1, 2] -> push [1, 2] -> backtrack!
 *    - backtrack 1 -> used=[F, F], path=[]
 *    - i=1 (2): used=[F, T], path=[2] -> i=0 (1) -> push [2, 1]!
 *
 * Time Complexity:  O(n * n!) - মোট n!টি পারমুটেশন, প্রতিটি কপি করতে O(n)।
 * Space Complexity: O(n)      - used[], path[] ও রিকার্সন স্ট্যাক (আউটপুট বাদে)।
 * ============================================================================
 */

// --- পদ্ধতি ১: `path.includes()` ব্যবহার করে সহজ ভার্সন ---
function permuteWithIncludes(nums: number[]): number[][] {
  const result: number[][] = [];
  const path: number[] = [];

  function backtrack(): void {
    if (path.length === nums.length) {
      result.push([...path]);
      return;
    }

    for (let i: number = 0; i < nums.length; i++) {
      if (path.includes(nums[i])) continue; // O(n) লিনিয়ার সার্চ
      path.push(nums[i]);
      backtrack();
      path.pop();
    }
  }

  backtrack();
  return result;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function permute(nums: number[]): number[][] {
  const result: number[][] = [];
  // বর্তমান পারমুটেশনে বাছাই করা সংখ্যাগুলোর অ্যারে
  const path: number[] = [];
  // কোন ইনডেক্সের সংখ্যাটি বর্তমানে path-এ নেওয়া আছে তা O(1)-এ ট্র্যাক করার অ্যারে
  const used: boolean[] = new Array<boolean>(nums.length).fill(false);

  function backtrack(): void {
    // বেস কেস: সবগুলো সংখ্যা একবার করে নেওয়া শেষ -> একটি কপি (snapshot) সেভ করি
    if (path.length === nums.length) {
      result.push([...path]);
      return;
    }

    // যেহেতু ক্রম গুরুত্বপূর্ণ, তাই প্রতিবারই 0 থেকে শেষ পর্যন্ত সব ইনডেক্স চেক করি
    for (let i: number = 0; i < nums.length; i++) {
      // এই সংখ্যাটি আগেই বর্তমান পাথে ব্যবহৃত হয়ে থাকলে স্কিপ করি
      if (used[i]) continue;

      // ১. Choose: সংখ্যাটিকে পাথে নিই এবং used[i] = true করে মার্ক করি
      used[i] = true;
      path.push(nums[i]);

      // ২. Explore: বাকি অব্যবহৃত সংখ্যাগুলো নিয়ে পরের পজিশন পূরণ করি
      backtrack();

      // ৩. Un-choose (Backtrack): পরের ব্রাঞ্চের জন্য ঠিক উল্টো কাজ করে আগের অবস্থায় ফিরি
      path.pop();
      used[i] = false;
    }
  }

  backtrack();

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
  console.log("--- LeetCode 46: Permutations ---\n");

  assertEqual(
    permute([1, 2, 3]),
    [
      [1, 2, 3],
      [1, 3, 2],
      [2, 1, 3],
      [2, 3, 1],
      [3, 1, 2],
      [3, 2, 1],
    ],
    "Example 1 ([1,2,3])"
  );
  assertEqual(
    permuteWithIncludes([1, 2, 3]).length,
    6,
    "includes() version sanity (3! = 6)"
  );
  assertEqual(permute([0, 1]), [[0, 1], [1, 0]], "Example 2 ([0,1])");
  assertEqual(permute([1]), [[1]], "Example 3 ([1])");
}

runTests();

export {}; // ফাইলটিকে আলাদা TypeScript মডিউল হিসেবে রাখে, যাতে অন্য ফাইলের সাথে নাম কনফ্লিক্ট না হয়
