/**
 * 121. Best Time to Buy and Sell Stock
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force - O(n^2) time, O(1) space):
 *    দুটো nested loop চালিয়ে প্রতিটি কেনার দিন i এবং তার পরের বেচার দিন j (j > i)
 *    এর জন্য `prices[j] - prices[i]` হিসাব করে সর্বোচ্চ লাভ বের করি।
 *    সমস্যা (Bottleneck): প্রতিদিনের দামের জন্য পরের সব দিন বারবার চেক করায় O(n^2) সময় লাগে।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - Greedy One Pass, O(n) time, O(1) space):
 *    যেকোনো দিন বিক্রি করে সর্বোচ্চ লাভ করতে চাইলে আমাদের তার আগের দিনগুলোর
 *    সবচেয়ে কম দামে (`minPrice`) কিনতে হতো! তাই বাম থেকে ডানে একবার হাঁটার
 *    সময়ই আমরা এ পর্যন্ত দেখা সর্বনিম্ন দাম (`minPrice`) ট্র্যাক রাখব এবং
 *    প্রতিদিন বিক্রি করলে কত লাভ হয় তা দিয়ে `maxProfit` আপডেট করব।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): prices = [7, 1, 5, 3, 6, 4]
 *    - i=0 (7): minPrice = 7, maxProfit = 0
 *    - i=1 (1): minPrice = 1, maxProfit = 0
 *    - i=2 (5): লাভ = 5 - 1 = 4 -> maxProfit = 4
 *    - i=3 (3): লাভ = 3 - 1 = 2 -> maxProfit = 4
 *    - i=4 (6): লাভ = 6 - 1 = 5 -> maxProfit = 5
 *    - i=5 (4): লাভ = 4 - 1 = 3 -> maxProfit = 5 -> return 5
 * ============================================================================
 */

// --- পদ্ধতি ১: Brute Force (সহজ চিন্তা বোঝার জন্য) ---
function maxProfitBruteForce(prices: number[]): number {
  let bestProfit: number = 0;
  // কেনার দিন i ধরি
  for (let i: number = 0; i < prices.length; i++) {
    // বেচার দিন j অবশ্যই i-এর পরে হতে হবে
    for (let j: number = i + 1; j < prices.length; j++) {
      const profit: number = prices[j] - prices[i];
      if (profit > bestProfit) {
        bestProfit = profit;
      }
    }
  }
  return bestProfit;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function maxProfit(prices: number[]): number {
  // এ পর্যন্ত দেখা সবচেয়ে কম কেনার দাম; শুরুতে Infinity যাতে প্রথম দামই এর চেয়ে ছোট হয়
  let minPrice: number = Infinity;
  // কোনো লাভ সম্ভব না হলে উত্তর ০ হতে হবে, তাই শুরুতে ০ রাখি
  let maxProfit: number = 0;

  // পুরো অ্যারে একবারই বাম থেকে ডানে স্ক্যান করি
  for (let i: number = 0; i < prices.length; i++) {
    const currentPrice: number = prices[i];

    // আজকের দাম যদি এ পর্যন্ত দেখা সর্বনিম্ন দামের চেয়েও কম হয়, তবে আজ কেনাই সেরা
    if (currentPrice < minPrice) {
      minPrice = currentPrice;
    } else {
      // নাহলে আজ বিক্রি করলে কত লাভ হতো তা হিসাব করে সর্বোচ্চ লাভ আপডেট করি
      const currentProfit: number = currentPrice - minPrice;
      if (currentProfit > maxProfit) {
        maxProfit = currentProfit;
      }
    }
  }

  return maxProfit;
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
  console.log("--- LeetCode 121: Best Time to Buy and Sell Stock ---\n");

  assertEqual(maxProfit([7, 1, 5, 3, 6, 4]), 5, "Standard fluctuating prices");
  assertEqual(maxProfit([7, 6, 4, 3, 1]), 0, "Decreasing prices");
  assertEqual(maxProfit([10]), 0, "Single price");
  assertEqual(maxProfit([2, 4, 1, 7]), 6, "Valley and Peak (Buy at 1, Sell at 7)");
  assertEqual(maxProfitBruteForce([7, 1, 5, 3, 6, 4]), 5, "Brute force sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
