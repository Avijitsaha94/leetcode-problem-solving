/**
 * 88. Merge Sorted Array
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force - O((m + n) log(m + n)) time, O(1) extra space):
 *    `nums1`-এর শেষের ফাঁকা `n`টি জায়গায় `nums2`-এর সব এলিমেন্ট বসিয়ে দিই,
 *    তারপর পুরো `nums1` অ্যারেটিকে `sort()` করে দিই।
 *    সমস্যা (Bottleneck): দুটো অ্যারে আগে থেকেই সাজানো (sorted) থাকার সুবিধাটি
 *    আমরা কাজে লাগালাম না, তাই অকারণে `O((m + n) log(m + n))` সময় লাগল।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - O(m + n) time, O(1) space):
 *    সামনে থেকে মার্জ করতে গেলে `nums1`-এর এলিমেন্টগুলোকে বারবার ডানে সরাতে
 *    হতো (বা অতিরিক্ত অ্যারে লাগত)। তার বদলে আমরা **পেছন (শেষ) দিক থেকে**
 *    বড় সংখ্যাগুলো বসানো শুরু করব! যেহেতু `nums1`-এর শেষের `n`টি ঘর খালি,
 *    তাই পেছন থেকে বড় মান বসালে `nums1`-এর কোনো দরকারি মান মুছে যাবে না।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): nums1 = [1, 2, 3, 0, 0, 0], m = 3, nums2 = [2, 5, 6], n = 3
 *    - p1 = 2 (3), p2 = 2 (6), p = 5 -> 6 > 3 -> nums1[5] = 6, p2 = 1, p = 4
 *    - p1 = 2 (3), p2 = 1 (5), p = 4 -> 5 > 3 -> nums1[4] = 5, p2 = 0, p = 3
 *    - p1 = 2 (3), p2 = 0 (2), p = 3 -> 3 > 2 -> nums1[3] = 3, p1 = 1, p = 2
 *    - p1 = 1 (2), p2 = 0 (2), p = 2 -> 2 >= 2 -> nums1[2] = 2, p2 = -1 -> শেষ!
 *    - ফলাফল: [1, 2, 2, 3, 5, 6]
 * ============================================================================
 */

// --- পদ্ধতি ১: Brute Force (কপি করে sort করা) ---
function mergeBruteForce(nums1: number[], m: number, nums2: number[], n: number): void {
  // nums2-এর সব মান nums1-এর শেষের ফাঁকা অংশে বসাই
  for (let i: number = 0; i < n; i++) {
    nums1[m + i] = nums2[i];
  }
  // পুরো nums1-কে ছোট থেকে বড় সাজাই
  nums1.sort((a, b) => a - b);
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function merge(nums1: number[], m: number, nums2: number[], n: number): void {
  // nums1-এর আসল (valid) অংশের শেষ ইনডেক্স
  let p1: number = m - 1;

  // nums2-এর শেষ ইনডেক্স
  let p2: number = n - 1;

  // nums1-এর একদম শেষ ঘর, যেখান থেকে বড় মানগুলো পেছন দিক দিয়ে বসানো শুরু হবে
  let p: number = m + n - 1;

  // যতক্ষণ nums2-তে বসানোর মতো উপাদান বাকি আছে ততক্ষণ লুপ চালাব;
  // কারণ p2 < 0 হয়ে গেলে nums1-এর বাকি ছোট মানগুলো আগে থেকেই সঠিক জায়গায় আছে!
  while (p2 >= 0) {
    // nums1-এ উপাদান বাকি থাকলে এবং সেটি nums2-এর উপাদানের চেয়ে বড় হলে
    if (p1 >= 0 && nums1[p1] > nums2[p2]) {
      // বড় মানটি শেষের খালি ঘর p-তে বসাই এবং p1 এক ঘর বামে সরাই
      nums1[p] = nums1[p1];
      p1--;
    } else {
      // হয় nums1 শেষ (p1 < 0), অথবা nums2[p2] বড় বা সমান; তাই nums2[p2] বসাই
      nums1[p] = nums2[p2];
      p2--;
    }
    // প্রতিটি ধাপে p এক ঘর বামে সরিয়ে পরবর্তী খালি জায়গা নির্দেশ করি
    p--;
  }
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
  console.log("--- LeetCode 88: Merge Sorted Array ---\n");

  const nums1_1 = [1, 2, 3, 0, 0, 0];
  merge(nums1_1, 3, [2, 5, 6], 3);
  assertEqual(nums1_1, [1, 2, 2, 3, 5, 6], "Standard merge");

  const nums1_2 = [1];
  merge(nums1_2, 1, [], 0);
  assertEqual(nums1_2, [1], "Empty nums2");

  const nums1_3 = [0];
  merge(nums1_3, 0, [1], 1);
  assertEqual(nums1_3, [1], "Empty nums1 (m = 0)");

  const nums1_4 = [4, 5, 6, 0, 0, 0];
  merge(nums1_4, 3, [1, 2, 3], 3);
  assertEqual(nums1_4, [1, 2, 3, 4, 5, 6], "nums2 all smaller");

  const nums1_bf = [1, 2, 3, 0, 0, 0];
  mergeBruteForce(nums1_bf, 3, [2, 5, 6], 3);
  assertEqual(nums1_bf, [1, 2, 2, 3, 5, 6], "Brute force sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
