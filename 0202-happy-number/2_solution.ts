/**
 * 202. Happy Number
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Hash Set - O(log n) time, O(log n) space):
 *    আমরা সংখ্যার প্রতিটি অঙ্কের বর্গের যোগফল বের করে এগোতে থাকব এবং প্রতিটি নতুন
 *    সংখ্যা একটি `Set`-এ জমা রাখব। যদি যোগফল ১ হয় তবে `true`, আর যদি এমন কোনো
 *    সংখ্যা আসে যা আগেও `Set`-এ ছিল, বুঝব চক্রে (Cycle) পড়ে গেছি -> `false`।
 *    সমস্যা (Bottleneck): চক্র ধরার জন্য আমাদের আগের সব সংখ্যা মেমোরিতে (`Set`)
 *    জমিয়ে রাখতে হচ্ছে, যা O(log n) বাড়তি স্পেস নেয়।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - O(log n) time, O(1) space):
 *    লিঙ্কড লিস্টের মতোই এখানেও Floyd's Cycle Detection (Slow & Fast Pointer)
 *    ব্যবহার করব! `slow` ১ ধাপ করে এগোবে আর `fast` ২ ধাপ করে এগোবে।
 *    যদি Happy Number হয় তবে `fast` দ্রুতই ১-এ পৌঁছে যাবে; আর যদি চক্রে পড়ে তবে
 *    দৌড়ের ট্র্যাকের মতো `slow` ও `fast` কোনো এক সময় একই সংখ্যায় মিলিত হবে।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): n = 19
 *    - শুরু: slow = 19, fast = getNext(19) = 1^2 + 9^2 = 82
 *    - ধাপ ১: slow = 82, fast = getNext(getNext(82)) = getNext(68) = 100
 *    - ধাপ ২: slow = 68, fast = getNext(getNext(100)) = getNext(1) = 1
 *    - fast === 1 হয়ে গেছে -> লুপ শেষ -> return true!
 *
 * Time Complexity:  O(log n) - সংখ্যার অঙ্ক সংখ্যা log10(n); মান দ্রুত কমে ১ বা চক্রে পৌঁছায়।
 * Space Complexity: O(1)     - কোনো Hash Set ছাড়াই শুধু দুটো পয়েন্টারে কাজ হয়।
 * ============================================================================
 */

// --- পদ্ধতি ১: Hash Set Approach (সহজ চিন্তা বোঝার জন্য) ---
function isHappyWithSet(n: number): boolean {
  const seen = new Set<number>();

  while (n !== 1 && !seen.has(n)) {
    seen.add(n);
    let nextNum: number = 0;
    let temp: number = n;
    while (temp > 0) {
      const digit: number = temp % 10;
      nextNum += digit * digit;
      temp = Math.floor(temp / 10);
    }
    n = nextNum;
  }

  return n === 1;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function isHappy(n: number): boolean {
  // একটি সংখ্যার প্রতিটি অঙ্কের বর্গের যোগফল বের করার হেল্পার ফাংশন
  function getNext(num: number): number {
    let totalSum: number = 0;
    // যতক্ষণ সংখ্যাটিতে অঙ্ক বাকি আছে, ডানদিক থেকে একটি করে অঙ্ক তুলে নিই
    while (num > 0) {
      const digit: number = num % 10;
      totalSum += digit * digit;
      num = Math.floor(num / 10);
    }
    return totalSum;
  }

  // slow ১ ধাপ করে এগোবে, আর fast শুরু থেকেই ১ ধাপ এগিয়ে থাকবে (যাতে শুরুতেই slow === fast না হয়)
  let slow: number = n;
  let fast: number = getNext(n);

  // দুটি শর্তের যেকোনো একটি ঘটলেই থামব:
  // ১) fast === 1 হলে আমরা নিশ্চিত সংখ্যাটি Happy
  // ২) slow === fast হলে বুঝব আমরা একটি অসীম চক্রে আটকে গেছি (কখনো ১ হবে না)
  while (fast !== 1 && slow !== fast) {
    slow = getNext(slow);
    fast = getNext(getNext(fast));
  }

  // fast যদি ১-এ পৌঁছে থামে তবে true, নাহলে চক্রে পড়ে থেমেছে তাই false
  return fast === 1;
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
  console.log("--- LeetCode 202: Happy Number ---\n");

  assertEqual(isHappy(19), true, "Happy number (19)");
  assertEqual(isHappy(2), false, "Unhappy number cycles (2)");
  assertEqual(isHappy(1), true, "Already 1");
  assertEqual(isHappy(7), true, "Another happy number (7)");
  assertEqual(isHappy(4), false, "Another unhappy number (4)");
  assertEqual(isHappyWithSet(19), true, "HashSet approach sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
