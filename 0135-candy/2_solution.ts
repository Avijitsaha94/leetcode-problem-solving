/**
 * 135. Candy
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force - O(n^2) time, O(n) space):
 *    সবাইকে ১টি করে ক্যান্ডি দিয়ে শুরু করি। এরপর বারবার পুরো অ্যারে স্ক্যান করে
 *    দেখি কোনো বাচ্চার রেটিং তার বাম বা ডান পাশের বাচ্চার চেয়ে বেশি কিন্তু ক্যান্ডি
 *    বেশি নয় কিনা—থাকলে `neighbour + 1` করি। কোনো পরিবর্তন না হওয়া পর্যন্ত চালাই।
 *    সমস্যা (Bottleneck): ক্রমবর্ধমান বা ক্রমহ্রাসমান অ্যারেতে O(n^2) বার স্ক্যান করতে হয়।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - Two-Pass Greedy, O(n) time, O(n) space):
 *    বাম ও ডান—দুই পাশের শর্ত একসাথে না ভেবে আলাদাভাবে দুটো পাসে মেটাব!
 *    (ক) পাস ১ (বাম -> ডান): কেবল বাম পাশের প্রতিবেশীর চেয়ে রেটিং বেশি হলে `candies[i] = candies[i-1] + 1`।
 *    (খ) পাস ২ (ডান -> বাম): ডান পাশের প্রতিবেশীর চেয়ে রেটিং বেশি হলে `candies[i] = Math.max(candies[i], candies[i+1] + 1)`।
 *    `Math.max` ব্যবহার করায় পাস ১-এ পাওয়া বড় মানটি নষ্ট হয় না, ফলে উভয় শর্তই পূরণ হয়!
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): ratings = [1, 3, 4, 5, 2]
 *    - শুরুতে: [1, 1, 1, 1, 1]
 *    - পাস ১ (বাম -> ডান): [1, 2, 3, 4, 1]
 *    - পাস ২ (ডান -> বাম): i=3 (5 > 2): max(4, 1+1) = 4 -> [1, 2, 3, 4, 1]
 *    - মোট ক্যান্ডি = 1 + 2 + 3 + 4 + 1 = 11
 * ============================================================================
 */

// --- পদ্ধতি ১: Brute Force (সহজ চিন্তা বোঝার জন্য) ---
function candyBruteForce(ratings: number[]): number {
  const n: number = ratings.length;
  const candies: number[] = new Array(n).fill(1);
  let changed: boolean = true;

  // যতক্ষণ কোনো বাচ্চার ক্যান্ডি বাড়াতে হচ্ছে ততক্ষণ বারবার স্ক্যান করি
  while (changed) {
    changed = false;
    for (let i: number = 0; i < n; i++) {
      if (i > 0 && ratings[i] > ratings[i - 1] && candies[i] <= candies[i - 1]) {
        candies[i] = candies[i - 1] + 1;
        changed = true;
      }
      if (i < n - 1 && ratings[i] > ratings[i + 1] && candies[i] <= candies[i + 1]) {
        candies[i] = candies[i + 1] + 1;
        changed = true;
      }
    }
  }

  return candies.reduce((sum, c) => sum + c, 0);
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function candy(ratings: number[]): number {
  const n: number = ratings.length;
  // ০ বা ১ জন বাচ্চা থাকলে প্রতিজনকে ১টি করে দিলেই হয় (মোট n টি)
  if (n <= 1) return n;

  // শর্ত ১: প্রত্যেক বাচ্চাকে অন্তত ১টি করে ক্যান্ডি দিতে হবে
  const candies: number[] = new Array(n).fill(1);

  // পাস ১ (বাম থেকে ডান): বাম পাশের প্রতিবেশীর চেয়ে রেটিং বেশি হলে তার চেয়ে ১টি বেশি ক্যান্ডি দিই
  for (let i: number = 1; i < n; i++) {
    if (ratings[i] > ratings[i - 1]) {
      candies[i] = candies[i - 1] + 1;
    }
  }

  // পাস ২ (ডান থেকে বাম): ডান পাশের প্রতিবেশীর চেয়ে রেটিং বেশি হলে ক্যান্ডি ঠিক করি;
  // Math.max ব্যবহার করি যাতে পাস ১-এ পাওয়া বাম-দিকের শর্ত ভেঙে না যায়
  for (let i: number = n - 2; i >= 0; i--) {
    if (ratings[i] > ratings[i + 1]) {
      candies[i] = Math.max(candies[i], candies[i + 1] + 1);
    }
  }

  // সব বাচ্চার ক্যান্ডি যোগ করে সর্বনিম্ন মোট সংখ্যা বের করি
  let totalCandies: number = 0;
  for (const count of candies) {
    totalCandies += count;
  }

  return totalCandies;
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
  console.log("--- LeetCode 135: Candy ---\n");

  assertEqual(candy([1, 0, 2]), 5, "Valley in the middle");
  assertEqual(candy([1, 2, 2]), 4, "Equal adjacent ratings");
  assertEqual(candy([1, 3, 4, 5, 2]), 11, "Peak in the middle");
  assertEqual(candy([5, 4, 3, 2, 1]), 15, "Strictly decreasing");
  assertEqual(candy([10]), 1, "Single child");
  assertEqual(candyBruteForce([1, 3, 4, 5, 2]), 11, "Brute force sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
