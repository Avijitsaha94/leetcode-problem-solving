/**
 * 13. Roman to Integer
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Naive Approach - Explicit Two-Char Pair Checks):
 *    প্রতি ধাপে ২ অক্ষর করে দেখে ৬টি বিয়োগভিত্তিক জোড়া ("IV", "IX", "XL", "XC",
 *    "CD", "CM") আলাদাভাবে মেলানো এবং মিললে `i += 2` করা, না মিললে ১ অক্ষর যোগ করা।
 *    সমস্যা (Bottleneck): ৬টি জোড়ার জন্য বাড়তি কোড ও কন্ডিশন লিখতে হয়।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - Lookahead Comparison, O(n) time, O(1) space):
 *    রোমান সংখ্যায় সাধারণত বড় মান আগে বসে। যদি কখনো দেখি বর্তমান অক্ষরের মান তার
 *    ঠিক পরের অক্ষরের মানের চেয়ে ছোট (`current < next`, যেমন IV-এ 1 < 5), তাহলে
 *    বুঝতে হবে এটি বিয়োগের নিয়ম! তখন `current`-কে যোগ না করে বিয়োগ করে দেব;
 *    আর পরের ধাপে `next` তো এমনিতেই যোগ হবে—ফলে `5 - 1 = 4` ঠিকই মিলবে!
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): s = "MCMXCIV"
 *    - M(1000) >= C(100) -> +1000 (total=1000)
 *    - C(100) < M(1000)  -> -100  (total=900)
 *    - M(1000) >= X(10)  -> +1000 (total=1900)
 *    - X(10) < C(100)    -> -10   (total=1890)
 *    - C(100) >= I(1)    -> +100  (total=1990)
 *    - I(1) < V(5)       -> -1    (total=1989)
 *    - V(5), পরেরটি 0     -> +5    (total=1994)
 *
 * Time Complexity:  O(n) - স্ট্রিং-এর প্রতিটি অক্ষর একবার করে পড়া হয় (n <= 15)।
 * Space Complexity: O(1) - ৭টি প্রতীকের ফিক্সড ম্যাপ।
 * ============================================================================
 */

// --- Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function romanToInt(s: string): number {
  // ৭টি মূল রোমান প্রতীকের মানের লুকআপ ম্যাপ
  const romanMap: Record<string, number> = {
    I: 1,
    V: 5,
    X: 10,
    L: 50,
    C: 100,
    D: 500,
    M: 1000,
  };

  let total: number = 0;

  // বাম থেকে ডানে প্রতিটি অক্ষর স্ক্যান করি
  for (let i: number = 0; i < s.length; i++) {
    // বর্তমান অক্ষরের মান
    const current: number = romanMap[s[i]];
    // পরের অক্ষরের মান; শেষ অক্ষরের পর আর কিছু না থাকায় ০ ধরি (যেন শেষ অক্ষর সবসময় যোগ হয়)
    const next: number = i + 1 < s.length ? romanMap[s[i + 1]] : 0;

    // ছোট মান আগে বসলে সেটি বিয়োগের অংশ (যেমন IX-এ I), তাই total থেকে বাদ দিই;
    // নাহলে সাধারণ নিয়মে যোগ করি
    if (current < next) {
      total -= current;
    } else {
      total += current;
    }
  }

  return total;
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
  console.log("--- LeetCode 13: Roman to Integer ---\n");

  assertEqual(romanToInt("III"), 3, "Simple addition");
  assertEqual(romanToInt("LVIII"), 58, "Standard descending order");
  assertEqual(romanToInt("MCMXCIV"), 1994, "Multiple subtractive pairs");
  assertEqual(romanToInt("IX"), 9, "Single subtractive pair");
  assertEqual(romanToInt("MMMCMXCIX"), 3999, "Maximum standard value");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
