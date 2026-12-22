/**
 * 167. Two Sum II - Input Array Is Sorted
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force - O(n^2) time, O(1) space):
 *    দুটো nested loop চালিয়ে প্রতিটি জোড়া `(i, j)` যোগ করে দেখি `target` হয়
 *    কিনা, আর হলে `[i + 1, j + 1]` রিটার্ন করি।
 *    সমস্যা (Bottleneck): অ্যারেটি যে আগে থেকেই Sorted (ছোট থেকে বড় সাজানো),
 *    সেই তথ্যটি আমরা কাজে লাগাচ্ছি না! ফলে O(n^2) সময় লাগছে।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - O(n) time, O(1) space):
 *    Sorted অ্যারের জন্য Opposite-End Two Pointers ব্যবহার করি!
 *    `left` রাখি একদম শুরুতে (সবচেয়ে ছোট মান) আর `right` রাখি একদম শেষে
 *    (সবচেয়ে বড় মান)। দুটোর যোগফল `sum` যদি:
 *    - `target` এর সমান হয় -> উত্তর পেয়ে গেছি!
 *    - `target` এর চেয়ে ছোট হয় -> যোগফল বাড়াতে হবে, তাই `left++` করি।
 *    - `target` এর চেয়ে বড় হয় -> যোগফল কমাতে হবে, তাই `right--` করি।
 *    এতে কোনো Hash Map (O(n) space) ছাড়াই O(1) স্পেসে সমাধান হয়ে যায়!
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): numbers = [2, 7, 11, 15], target = 9
 *    - left = 0 (2), right = 3 (15) -> sum = 17 > 9 -> right--
 *    - left = 0 (2), right = 2 (11) -> sum = 13 > 9 -> right--
 *    - left = 0 (2), right = 1 (7)  -> sum = 9 === 9 -> return [1, 2]
 * ============================================================================
 */

// --- পদ্ধতি ১: Brute Force (সহজ চিন্তা বোঝার জন্য) ---
function twoSumBruteForce(numbers: number[], target: number): number[] {
  for (let i: number = 0; i < numbers.length; i++) {
    for (let j: number = i + 1; j < numbers.length; j++) {
      if (numbers[i] + numbers[j] === target) {
        // প্রশ্নমতে 1-indexed পজিশন রিটার্ন করতে হবে
        return [i + 1, j + 1];
      }
    }
  }
  return [];
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function twoSum(numbers: number[], target: number): number[] {
  // বাম ও ডান প্রান্ত থেকে দুটো পয়েন্টার শুরু করি
  let left: number = 0;
  let right: number = numbers.length - 1;

  // দুটো আলাদা এলিমেন্ট নিতে হবে, তাই left < right থাকা পর্যন্ত লুপ চলবে (left === right হতে পারবে না)
  while (left < right) {
    // বর্তমান দুই প্রান্তের সংখ্যার যোগফল বের করি
    const sum: number = numbers[left] + numbers[right];

    if (sum === target) {
      // উত্তর মিলে গেছে! প্রশ্নমতে ১-ভিত্তিক (1-indexed) ইনডেক্স রিটার্ন করতে হবে
      return [left + 1, right + 1];
    } else if (sum < target) {
      // যোগফল target-এর চেয়ে কম; যেহেতু অ্যারে sorted, মান বাড়াতে বাম পয়েন্টারকে ডানে সরাই
      left++;
    } else {
      // যোগফল target-এর চেয়ে বেশি; মান কমাতে ডান পয়েন্টারকে বামে সরাই
      right--;
    }
  }

  // টাইপ-সেফটির জন্য রিটার্ন (প্রশ্নমতে সবসময় ১টি বৈধ জোড়া থাকবেই)
  return [];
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
  console.log("--- LeetCode 167: Two Sum II ---\n");

  assertEqual(twoSum([2, 7, 11, 15], 9), [1, 2], "Test 1");
  assertEqual(twoSum([2, 3, 4], 6), [1, 3], "Test 2");
  assertEqual(twoSum([-1, 0], -1), [1, 2], "Test 3: Negative numbers");
  assertEqual(twoSum([1, 3, 3, 7], 6), [2, 3], "Test 4: Duplicate values forming target");
  assertEqual(twoSumBruteForce([2, 7, 11, 15], 9), [1, 2], "Brute force sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
