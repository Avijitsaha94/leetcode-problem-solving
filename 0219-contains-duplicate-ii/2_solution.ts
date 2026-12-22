/**
 * 219. Contains Duplicate II
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force - O(n * k) time, O(1) space):
 *    প্রতিটি ইনডেক্স `i`-এর জন্য পরের সর্বোচ্চ `k` ঘর পর্যন্ত (`i + 1` থেকে `i + k`)
 *    চেক করে দেখি কোনো ডুপ্লিকেট মান আছে কিনা।
 *    সমস্যা (Bottleneck): `k` বড় হলে প্রতিটি উপাদানের জন্য বারবার `k` সংখ্যক ঘর
 *    স্ক্যান করতে গিয়ে সময় O(n * k) বা খারাপ ক্ষেত্রে O(n^2) হয়ে যায়।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - O(n) time, O(min(n, k)) space):
 *    আমরা ঠিক শেষ `k`টি উপাদানকে একটি Fixed-Size Sliding Window-এর মতো করে
 *    `Set`-এ রাখব! বর্তমান সংখ্যাটি `Set`-এ থাকলে দূরত্ব অবশ্যই `<= k` -> `true`।
 *    আর `Set`-এর সাইজ `k`-এর বেশি হয়ে গেলে সবচেয়ে পুরনো উপাদান `nums[i - k]`
 *    মুছে ফেলব।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): nums = [1, 2, 3, 1], k = 3
 *    - i=0 (1): window={} -> নেই -> add(1) -> window={1}
 *    - i=1 (2): window={1} -> নেই -> add(2) -> window={1,2}
 *    - i=2 (3): window={1,2} -> নেই -> add(3) -> window={1,2,3} (size 3 <= k)
 *    - i=3 (1): window={1,2,3} -> 1 আছে! -> return true!
 *
 * Time Complexity:  O(n)         - অ্যারের ওপর দিয়ে একবার লুপ চলে ও Set অপারেশন O(1)।
 * Space Complexity: O(min(n, k)) - Set-এ কখনোই k-এর বেশি উপাদান থাকে না।
 * ============================================================================
 */

// --- পদ্ধতি ১: Brute Force (সহজ চিন্তা বোঝার জন্য) ---
function containsNearbyDuplicateBruteForce(nums: number[], k: number): boolean {
  for (let i: number = 0; i < nums.length; i++) {
    // শুধু i + 1 থেকে সর্বোচ্চ i + k বা অ্যারের শেষ পর্যন্ত চেক করলেই যথেষ্ট
    const limit: number = Math.min(nums.length - 1, i + k);
    for (let j: number = i + 1; j <= limit; j++) {
      if (nums[i] === nums[j]) {
        return true;
      }
    }
  }
  return false;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function containsNearbyDuplicate(nums: number[], k: number): boolean {
  // শেষ k সংখ্যক উপাদান মনে রাখার জন্য Sliding Window হিসেবে Hash Set ব্যবহার করি
  const window = new Set<number>();

  for (let i: number = 0; i < nums.length; i++) {
    // Set-এ আগে থেকেই nums[i] থাকা মানেই হলো শেষ k ঘরের মধ্যেই এর ডুপ্লিকেট আছে
    if (window.has(nums[i])) {
      return true;
    }

    // বর্তমান সংখ্যাটি উইন্ডোতে যোগ করি
    window.add(nums[i]);

    // উইন্ডোর সাইজ k-এর বেশি হলে সবচেয়ে পুরনো উপাদান (যা এখন k+1 দূরে) মুছে ফেলি।
    // ফলে পরের ধাপে Set-এ কেবল সর্বোচ্চ k দূরত্বের উপাদানগুলোই থাকবে (k=0 হলেও ঠিকমতো মুছে যাবে!)
    if (window.size > k) {
      window.delete(nums[i - k]);
    }
  }

  // পুরো অ্যারেতে k দূরত্বের মধ্যে কোনো ডুপ্লিকেট পাওয়া যায়নি
  return false;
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
  console.log("--- LeetCode 219: Contains Duplicate II ---\n");

  assertEqual(containsNearbyDuplicate([1, 2, 3, 1], 3), true, "Duplicate at distance 3 (k=3)");
  assertEqual(containsNearbyDuplicate([1, 0, 1, 1], 1), true, "Duplicate at distance 1 (k=1)");
  assertEqual(containsNearbyDuplicate([1, 2, 3, 1, 2, 3], 2), false, "Distance > k (k=2)");
  assertEqual(containsNearbyDuplicate([1, 1], 0), false, "k = 0 (distinct indices cannot have dist 0)");
  assertEqual(containsNearbyDuplicate([99, 99], 5), true, "k larger than array length");
  assertEqual(containsNearbyDuplicateBruteForce([1, 2, 3, 1], 3), true, "Brute force sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
