/**
 * 274. H-Index
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force - O(n^2) time, O(1) space):
 *    সম্ভাব্য সর্বোচ্চ H-index হতে পারে `n` (মোট পেপারের সংখ্যা)। তাই `h = n` থেকে
 *    ০ পর্যন্ত প্রতিটি মানের জন্য পুরো `citations` অ্যারে ঘুরে গুনে দেখি অন্তত `h` টি
 *    পেপারের সাইটেশন `>= h` কিনা।
 *    সমস্যা (Bottleneck): প্রতিটি সম্ভাব্য `h`-এর জন্য পুরো অ্যারে বারবার স্ক্যান করতে হচ্ছে।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - O(n) time, O(n) space):
 *    Bucket / Counting Sort! যেহেতু H-index কখনোই `n`-এর চেয়ে বড় হতে পারে না,
 *    তাই `n` বা তার বেশি সাইটেশন পাওয়া সব পেপারকে একটিই বাক্স `buckets[n]`-এ রাখব।
 *    বাকিগুলো `buckets[c]`-তে রাখব। এরপর বড় থেকে ছোট (`h = n` থেকে `0`) এসে
 *    মোট পেপার যোগ করতে থাকব—যখনই `totalPapers >= h` হবে, সেটাই সর্বোচ্চ H-index!
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): citations = [3, 0, 6, 1, 5], n = 5
 *    - buckets = [1, 1, 0, 1, 0, 2] (কারণ 6 ও 5 দুটোই >= 5, তাই buckets[5] = 2)
 *    - h = 5: totalPapers = 2 (< 5)
 *    - h = 4: totalPapers = 2 + 0 = 2 (< 4)
 *    - h = 3: totalPapers = 2 + 1 = 3 (>= 3) -> return 3!
 * ============================================================================
 */

// --- পদ্ধতি ১: Brute Force (সহজ চিন্তা বোঝার জন্য) ---
function hIndexBruteForce(citations: number[]): number {
  const n: number = citations.length;
  // সর্বোচ্চ সম্ভাব্য h-index (n) থেকে ০ পর্যন্ত প্রতিটি মান পরীক্ষা করি
  for (let h: number = n; h >= 0; h--) {
    let count: number = 0;
    for (const c of citations) {
      if (c >= h) count++;
    }
    // অন্তত h টি পেপারের সাইটেশন >= h হলেই এটিই সবচেয়ে বড় H-index
    if (count >= h) return h;
  }
  return 0;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function hIndex(citations: number[]): number {
  const n: number = citations.length;
  // buckets[i] গুনে রাখবে ঠিক i সংখ্যক সাইটেশন পাওয়া পেপার কয়টি আছে।
  // buckets[n] গুনে রাখবে n বা তার বেশি সাইটেশন পাওয়া পেপার কয়টি (কারণ h-index <= n)।
  const buckets: number[] = new Array(n + 1).fill(0);

  // প্রতিটি পেপারকে তার সাইটেশন অনুযায়ী সঠিক bucket-এ রাখি
  for (const c of citations) {
    if (c >= n) {
      buckets[n]++;
    } else {
      buckets[c]++;
    }
  }

  // সবচেয়ে বড় সম্ভাব্য H-index (n) থেকে নিচে নামতে থাকি যাতে প্রথম বৈধ মানটাই সর্বোচ্চ হয়
  let totalPapers: number = 0;
  for (let h: number = n; h >= 0; h--) {
    // h বা তার বেশি সাইটেশন পাওয়া পেপারের সংখ্যা ক্রমশ যোগ করতে থাকি
    totalPapers += buckets[h];
    // যদি অন্তত h টি পেপারের সাইটেশন h বা তার বেশি হয়, তবে হুবহু h-ই উত্তর
    if (totalPapers >= h) {
      return h;
    }
  }

  return 0;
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
  console.log("--- Running Tests for LeetCode 274: H-Index ---\n");

  assertEqual(hIndex([3, 0, 6, 1, 5]), 3, "Standard case");
  assertEqual(hIndex([1, 3, 1]), 1, "Small citation numbers");
  assertEqual(hIndex([0, 0, 0]), 0, "All zeros");
  assertEqual(hIndex([100, 200, 300]), 3, "All citations higher than paper count");
  assertEqual(hIndex([0]), 0, "Single paper with 0 citations");
  assertEqual(hIndexBruteForce([3, 0, 6, 1, 5]), 3, "Brute force sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
