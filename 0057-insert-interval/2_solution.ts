/**
 * 57. Insert Interval
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force - O(n log n) time, O(n) space):
 *    `newInterval`-কে `intervals` অ্যারের শেষে যোগ করে দিয়ে পুরো অ্যারেটাকে নতুন করে
 *    সর্ট করি এবং LeetCode 56-এর মতো মার্জ করি।
 *    সমস্যা (Bottleneck): প্রশ্নে বলাই আছে `intervals` আগে থেকেই সর্টেড এবং নন-ওভারল্যাপিং!
 *    তাই অযথা সর্ট করে O(n log n) সময় নষ্ট করার কোনো প্রয়োজন নেই।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - Three-Phase Linear Sweep - O(n) time, O(n) space):
 *    আগে থেকেই সর্টেড থাকার সুবিধা নিয়ে আমরা একবার লিনিয়ার স্ক্যানকে ৩টি ধাপে ভাগ করব:
 *    - ধাপ ১ (বাম দিক): `newInterval` শুরুর আগেই যেগুলো শেষ হয়ে যায়, সরাসরি রেজাল্টে রাখি।
 *    - ধাপ ২ (মাঝের ওভারল্যাপ): `newInterval`-এর সাথে যতগুলো ওভারল্যাপ করে সব একসাথে মার্জ করি।
 *    - ধাপ ৩ (ডান দিক): বাকি সব ইন্টারভ্যাল সরাসরি রেজাল্টে যোগ করে দিই।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): intervals = [[1,3],[6,9]], newInterval = [2,5]
 *    - ধাপ ১: [1,3] এর end(3) < 2? না।
 *    - ধাপ ২: [1,3] এর start(1) <= 5 -> merged = [min(2,1), max(5,3)] = [1,5]
 *             [6,9] এর start(6) <= 5? না। result.push([1,5])
 *    - ধাপ ৩: বাকি [6,9] যোগ -> result = [[1,5], [6,9]]
 * ============================================================================
 */

// --- পদ্ধতি ১: Brute Force / Naive (সর্ট করে মার্জ করা) ---
function insertBruteForce(intervals: number[][], newInterval: number[]): number[][] {
  // সব ইন্টারভ্যালের সাথে newInterval-কে যোগ করে শুরুর সময় অনুযায়ী সর্ট করি
  const combined: number[][] = [...intervals.map((iv) => [...iv]), [...newInterval]];
  combined.sort((a, b) => a[0] - b[0]);

  const merged: number[][] = [combined[0]];
  for (let i: number = 1; i < combined.length; i++) {
    const last = merged[merged.length - 1];
    if (combined[i][0] <= last[1]) {
      last[1] = Math.max(last[1], combined[i][1]);
    } else {
      merged.push(combined[i]);
    }
  }
  return merged;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function insert(intervals: number[][], newInterval: number[]): number[][] {
  const result: number[][] = [];
  const n: number = intervals.length;
  let i: number = 0;

  // ইনপুট newInterval-কে মিউটেট না করতে এর একটি কপি তৈরি করি
  const merged: number[] = [newInterval[0], newInterval[1]];

  // ধাপ ১: merged শুরু হওয়ার আগেই যে ইন্টারভ্যালগুলো শেষ হয়ে যায় (end < merged[0]),
  // তাদের কোনো ওভারল্যাপের সুযোগ নেই; তাই সরাসরি result-এ পাঠাই
  while (i < n && intervals[i][1] < merged[0]) {
    result.push(intervals[i]);
    i++;
  }

  // ধাপ ২: ধাপ ১ শেষ মানেই বর্তমান intervals[i][1] >= merged[0]।
  // এখন যতক্ষণ intervals[i][0] <= merged[1], ততক্ষণ ওভারল্যাপ আছে; তাই সবগুলোকে merged-এ মেশাই
  while (i < n && intervals[i][0] <= merged[1]) {
    merged[0] = Math.min(merged[0], intervals[i][0]);
    merged[1] = Math.max(merged[1], intervals[i][1]);
    i++;
  }
  // সব ওভারল্যাপ মার্জ করা শেষ, এবার চূড়ান্ত merged ইন্টারভ্যালটি result-এ যোগ করি
  result.push(merged);

  // ধাপ ৩: বাকি সব ইন্টারভ্যাল merged শেষ হওয়ার পরে শুরু হয়, তাই সরাসরি result-এ যোগ করি
  while (i < n) {
    result.push(intervals[i]);
    i++;
  }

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
  console.log("--- LeetCode 57: Insert Interval ---\n");

  // Test 1: Merges with first interval
  assertEqual(insert([[1, 3], [6, 9]], [2, 5]), [[1, 5], [6, 9]], "Test 1: Merge with first");

  // Test 2: Merges across multiple intervals
  assertEqual(
    insert([[1, 2], [3, 5], [6, 7], [8, 10], [12, 16]], [4, 8]),
    [[1, 2], [3, 10], [12, 16]],
    "Test 2: Merge across multiple"
  );

  // Test 3: Empty intervals array
  assertEqual(insert([], [5, 7]), [[5, 7]], "Test 3: Empty intervals");

  // Test 4: No overlap (insert strictly at the beginning)
  assertEqual(insert([[3, 5], [8, 10]], [1, 2]), [[1, 2], [3, 5], [8, 10]], "Test 4: Insert at start");

  // Test 5: No overlap (insert strictly in the middle)
  assertEqual(insert([[1, 2], [8, 10]], [4, 6]), [[1, 2], [4, 6], [8, 10]], "Test 5: Insert in middle");

  // Brute force sanity
  assertEqual(insertBruteForce([[1, 3], [6, 9]], [2, 5]), [[1, 5], [6, 9]], "Brute force sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
