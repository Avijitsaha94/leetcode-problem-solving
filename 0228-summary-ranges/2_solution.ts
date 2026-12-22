/**
 * 228. Summary Ranges
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Naive Grouping - O(n) time, O(n) extra space):
 *    আমরা প্রতিটি ধারাবাহিক রেঞ্জের সবগুলো সংখ্যা আগে একটি অস্থায়ী অ্যারেতে
 *    (`number[][]`) জমিয়ে রাখতে পারি, এবং তারপর দ্বিতীয় লুপ চালিয়ে প্রতিটি গ্রুপের
 *    প্রথম ও শেষ সংখ্যা নিয়ে স্ট্রিং ফরম্যাট বানাতে পারি।
 *    সমস্যা (Bottleneck): মাঝখানের সংখ্যাগুলো আলাদা অ্যারেতে জমিয়ে রাখার কোনো
 *    প্রয়োজনই নেই—আমাদের শুধু প্রতিটি রেঞ্জের শুরু (`start`) আর শেষ (`end`) দরকার।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - O(n) time, O(1) extra space):
 *    যেহেতু অ্যারেটি আগে থেকেই Sorted এবং Unique, তাই পয়েন্টার `i` দিয়ে একটি
 *    রেঞ্জের শুরু `start = nums[i]` ধরে নিই। তারপর ভেতরের একটি `while` লুপ দিয়ে
 *    যতক্ষণ পরের সংখ্যাটি ঠিক `nums[i] + 1` হয় ততক্ষণ `i` বাড়াতে থাকি।
 *    লুপ থামলে `end = nums[i]`—এবার `start === end` হলে `"start"`, নাহলে
 *    `"start->end"` পুশ করি।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): nums = [0, 1, 2, 4, 5, 7]
 *    - i=0: start=0 -> 1, 2 পরপর আছে -> i=2 (end=2) -> "0->2", i=3
 *    - i=3: start=4 -> 5 পরপর আছে -> i=4 (end=5) -> "4->5", i=5
 *    - i=5: start=7 -> পরের সংখ্যা নেই -> i=5 (end=7) -> "7", i=6 (শেষ)
 *
 * Time Complexity:  O(n) - দুটি লুপ থাকলেও প্রতিটি উপাদান ঠিক একবারই ভিজিট হয়।
 * Space Complexity: O(1) - আউটপুট অ্যারে বাদে কোনো বাড়তি মেমোরি লাগে না।
 * ============================================================================
 */

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function summaryRanges(nums: number[]): string[] {
  // ফরম্যাট করা রেঞ্জের স্ট্রিংগুলো জমা রাখার অ্যারে
  const ranges: string[] = [];
  let i: number = 0;

  while (i < nums.length) {
    // নতুন একটি রেঞ্জের শুরুর মান সংরক্ষণ করি
    const start: number = nums[i];

    // যতক্ষণ পরের উপাদানটি অ্যারের সীমার মধ্যে আছে এবং বর্তমান মানের চেয়ে ঠিক ১ বেশি,
    // ততক্ষণ এটি একই ধারাবাহিক রেঞ্জের অংশ—তাই i এগিয়ে নিই
    while (i + 1 < nums.length && nums[i] + 1 === nums[i + 1]) {
      i++;
    }

    // ভেতরের লুপ যেখানে থামল, সেটিই বর্তমান রেঞ্জের শেষ মান
    const end: number = nums[i];

    // শুরু আর শেষ একই হলে রেঞ্জে মাত্র ১টি সংখ্যাই আছে; নাহলে "start->end" ফরম্যাটে রাখি
    if (start === end) {
      ranges.push(`${start}`);
    } else {
      ranges.push(`${start}->${end}`);
    }

    // পরের রেঞ্জ খোঁজার জন্য i-কে এক ধাপ এগিয়ে দিই
    i++;
  }

  return ranges;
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
  console.log("--- LeetCode 228: Summary Ranges ---\n");

  assertEqual(summaryRanges([0, 1, 2, 4, 5, 7]), ["0->2", "4->5", "7"], "Mixed ranges [0,1,2,4,5,7]");
  assertEqual(summaryRanges([0, 2, 3, 4, 6, 8, 9]), ["0", "2->4", "6", "8->9"], "Singles and ranges");
  assertEqual(summaryRanges([]), [], "Empty array");
  assertEqual(summaryRanges([-1]), ["-1"], "Single negative element");
  assertEqual(summaryRanges([-5, -4, -3, 0, 2]), ["-5->-3", "0", "2"], "Negative consecutive range");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
