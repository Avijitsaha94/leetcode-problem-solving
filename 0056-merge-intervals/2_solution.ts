/**
 * 56. Merge Intervals
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force - O(n^2) time, O(n) space):
 *    সর্ট না করে একটার সাথে আরেকটা ইন্টারভ্যাল ওভারল্যাপ করে কিনা তা সব জোড়ার মধ্যে
 *    খুঁজি। দুটি ইন্টারভ্যাল ওভারল্যাপ করলে তাদের মার্জ করে আবার নতুন করে চেক করি,
 *    যতক্ষণ না কোনো মার্জ বাকি থাকে।
 *    সমস্যা (Bottleneck): প্রতিবার মার্জ করার পর আবার সব জোড়া চেক করতে O(n^2) সময় লাগে।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - Sort + Greedy Merge - O(n log n) time, O(n) space):
 *    সব ইন্টারভ্যালকে তাদের শুরুর সময় (`start`) অনুযায়ী ছোট থেকে বড় সর্ট করে নিই!
 *    সর্ট করলে, ওভারল্যাপিং ইন্টারভ্যালগুলো সবসময় পাশাপাশি চলে আসে। ফলে একবার
 *    স্ক্যান করেই শেষ মার্জ করা ইন্টারভ্যালের সাথে তুলনা করে মার্জ বা পুশ করা যায়।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): intervals = [[1,3],[2,6],[8,10],[15,18]]
 *    - সর্ট করার পর একই থাকে; শুরুতে merged = [[1,3]]
 *    - [2,6]: 2 <= 3 (ওভারল্যাপ!) -> merged = [[1, max(3,6)]] = [[1,6]]
 *    - [8,10]: 8 > 6 (ওভারল্যাপ নেই) -> merged = [[1,6], [8,10]]
 *    - [15,18]: 15 > 10 -> merged = [[1,6], [8,10], [15,18]]
 * ============================================================================
 */

// --- পদ্ধতি ১: Brute Force (সহজ চিন্তা বোঝার জন্য) ---
function mergeBruteForce(intervals: number[][]): number[][] {
  // ইনপুট অ্যারে পরিবর্তন না করার জন্য কপি তৈরি করি
  const list: number[][] = intervals.map((iv) => [...iv]);
  let mergedAny: boolean = true;

  // যতক্ষণ দুটি ইন্টারভ্যাল মার্জ করা সম্ভব হচ্ছে, ততক্ষণ লুপ চালাব
  while (mergedAny) {
    mergedAny = false;
    for (let i: number = 0; i < list.length && !mergedAny; i++) {
      for (let j: number = i + 1; j < list.length; j++) {
        // দুটি ইন্টারভ্যাল [a,b] ও [c,d] ওভারল্যাপ করে যদি a <= d এবং c <= b হয়
        if (list[i][0] <= list[j][1] && list[j][0] <= list[i][1]) {
          list[i][0] = Math.min(list[i][0], list[j][0]);
          list[i][1] = Math.max(list[i][1], list[j][1]);
          list.splice(j, 1);
          mergedAny = true;
          break;
        }
      }
    }
  }

  return list;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function merge(intervals: number[][]): number[][] {
  // ১টি বা তার কম ইন্টারভ্যাল থাকলে মার্জ করার কিছু নেই
  if (intervals.length <= 1) return intervals;

  // ধাপ ১: শুরুর সময় (a[0]) অনুযায়ী ছোট থেকে বড় সর্ট করি, যাতে সম্ভাব্য ওভারল্যাপ পাশাপাশি আসে
  intervals.sort((a, b) => a[0] - b[0]);

  // প্রথম ইন্টারভ্যালের কপি দিয়ে রেজাল্ট অ্যারে শুরু করি (ইনপুট মিউটেট এড়াতে কপি নিলাম)
  const merged: number[][] = [[...intervals[0]]];

  // ধাপ ২: বাকি ইন্টারভ্যালগুলো একবার স্ক্যান করে শেষ মার্জড ইন্টারভ্যালের সাথে মেলাই
  for (let i: number = 1; i < intervals.length; i++) {
    const current: number[] = intervals[i];
    const lastMerged: number[] = merged[merged.length - 1];

    // যেহেতু সর্ট করা, current[0] >= lastMerged[0] সবসময় সত্য;
    // তাই শুধু current[0] <= lastMerged[1] হলেই ওভারল্যাপ হবে
    if (current[0] <= lastMerged[1]) {
      // Math.max নিচ্ছি কারণ current পুরোপুরি lastMerged-এর ভেতরে থাকতে পারে (যেমন [1,4] ও [2,3])
      lastMerged[1] = Math.max(lastMerged[1], current[1]);
    } else {
      // কোনো ওভারল্যাপ নেই, তাই নতুন আলাদা ইন্টারভ্যাল হিসেবে যোগ করি
      merged.push([...current]);
    }
  }

  return merged;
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
  console.log("--- LeetCode 56: Merge Intervals ---\n");

  // Test 1: Standard overlapping intervals
  assertEqual(
    merge([[1, 3], [2, 6], [8, 10], [15, 18]]),
    [[1, 6], [8, 10], [15, 18]],
    "Test 1: Standard overlapping"
  );

  // Test 2: Touching endpoints
  assertEqual(merge([[1, 4], [4, 5]]), [[1, 5]], "Test 2: Touching endpoints");

  // Test 3: Unsorted intervals
  assertEqual(merge([[4, 7], [1, 4]]), [[1, 7]], "Test 3: Unsorted intervals");

  // Test 4: Completely contained interval ([2,3] inside [1,4])
  assertEqual(merge([[1, 4], [2, 3]]), [[1, 4]], "Test 4: Contained interval");

  // Test 5: Single interval
  assertEqual(merge([[5, 10]]), [[5, 10]], "Test 5: Single interval");

  // Brute force sanity
  assertEqual(
    mergeBruteForce([[1, 3], [2, 6], [8, 10], [15, 18]]),
    [[1, 6], [8, 10], [15, 18]],
    "Brute force sanity"
  );
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
