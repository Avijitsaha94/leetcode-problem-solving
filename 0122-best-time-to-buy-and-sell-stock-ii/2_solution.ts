/**
 * 122. Best Time to Buy and Sell Stock II
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force - O(2^n) time, O(n) space):
 *    প্রতিদিন আমাদের হাতে দুটো সিদ্ধান্ত থাকে: স্টক কেনা/রাখা অথবা বিক্রি/বাদ দেওয়া।
 *    রিকার্সন দিয়ে সব সম্ভাব্য কেনা-বেচার কম্বিনেশন চেষ্টা করে সর্বোচ্চ লাভ বের করা যায়।
 *    সমস্যা (Bottleneck): দিনের সংখ্যা বাড়লে কম্বিনেশন এক্সপোনেনশিয়ালি (2^n) বেড়ে যায়।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - Greedy Consecutive Gains, O(n) time, O(1) space):
 *    যেহেতু আমরা যত খুশি ততবার কিনতে ও বেচতে পারি, তাই একটি বড় উর্ধ্বগতির
 *    লাভ (যেমন ১ -> ৫ = ৪) এবং প্রতিদিনের ছোট ছোট লাভের যোগফল ((৩-১) + (৫-৩) = ৪)
 *    একই সমান! তাই যখনই আজকের দাম গতকালের চেয়ে বেশি হবে, আমরা সেই লাভটুকু
 *    যোগ করে নেব।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): prices = [7, 1, 5, 3, 6, 4]
 *    - i=1 (1 > 7? না), i=2 (5 > 1? হ্যাঁ, +4), i=3 (3 > 5? না)
 *    - i=4 (6 > 3? হ্যাঁ, +3), i=5 (4 > 6? না)
 *    - মোট লাভ = 4 + 3 = 7
 * ============================================================================
 */

// --- পদ্ধতি ১: Brute Force (সহজ চিন্তা বোঝার জন্য - Recursion) ---
function maxProfitBruteForce(prices: number[]): number {
  function solve(day: number, holding: boolean): number {
    if (day === prices.length) return 0;

    // আজ কিছু না করে পরের দিনে যাওয়া
    let best: number = solve(day + 1, holding);

    if (holding) {
      // হাতে স্টক থাকলে আজ বিক্রি করতে পারি
      best = Math.max(best, prices[day] + solve(day + 1, false));
    } else {
      // হাতে স্টক না থাকলে আজ কিনতে পারি
      best = Math.max(best, -prices[day] + solve(day + 1, true));
    }

    return best;
  }

  return solve(0, false);
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function maxProfit(prices: number[]): number {
  // মোট অর্জিত লাভ জমানোর ভেরিয়েবল
  let totalProfit: number = 0;

  // ইনডেক্স ১ থেকে শুরু করি, কারণ প্রতিটি দিনকে তার আগের দিন (i - 1) এর সাথে তুলনা করব
  for (let i: number = 1; i < prices.length; i++) {
    // গতকালের চেয়ে আজকের দাম বেশি হলেই গতকাল কিনে আজ বিক্রি করার সমান লাভ নিয়ে নিই
    if (prices[i] > prices[i - 1]) {
      totalProfit += prices[i] - prices[i - 1];
    }
  }

  return totalProfit;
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
  console.log("--- LeetCode 122: Best Time to Buy and Sell Stock II ---\n");

  assertEqual(maxProfit([7, 1, 5, 3, 6, 4]), 7, "Fluctuating prices");
  assertEqual(maxProfit([1, 2, 3, 4, 5]), 4, "Strictly increasing prices");
  assertEqual(maxProfit([7, 6, 4, 3, 1]), 0, "Strictly decreasing prices");
  assertEqual(maxProfit([10]), 0, "Single day");
  assertEqual(maxProfitBruteForce([7, 1, 5, 3, 6, 4]), 7, "Brute force sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
