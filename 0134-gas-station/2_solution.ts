/**
 * 134. Gas Station
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force - O(n^2) time, O(1) space):
 *    ০ থেকে n-1 পর্যন্ত প্রতিটি স্টেশনকে শুরুর স্টেশন ধরে নিয়ে বৃত্তাকার পথে
 *    n ধাপ চালিয়ে দেখি কোথাও ট্যাংক খালি (নেগেটিভ) হয় কিনা। যেখান থেকে পুরো
 *    চক্কর শেষ করা যায়, সেটিই উত্তর।
 *    সমস্যা (Bottleneck): প্রতিটি স্টেশন থেকে বারবার পুরো চক্কর সিমুলেট করায় O(n^2) সময় লাগে।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - Greedy Tank Reset, O(n) time, O(1) space):
 *    দুটো গাণিতিক সত্য আমাদের সাহায্য করে:
 *    (ক) পুরো চক্করে মোট গ্যাস যদি মোট খরচের চেয়ে কম হয় (`totalTank < 0`), তবে
 *        কোনো স্টেশন থেকেই চক্কর শেষ করা সম্ভব নয় (-1)। নাহলে একটি উত্তর থাকবেই।
 *    (খ) যদি `startIndex` থেকে শুরু করে স্টেশন `i`-তে এসে `currentTank < 0` হয়,
 *        তবে `startIndex` থেকে `i` পর্যন্ত মাঝের কোনো স্টেশন থেকেই `i`-এর পরের
 *        স্টেশনে যাওয়া সম্ভব নয়! কারণ মাঝের যেকোনো স্টেশনে আমরা >= 0 গ্যাস নিয়েই
 *        পৌঁছেছিলাম। তাই সরাসরি `startIndex = i + 1` ধরে আবার `currentTank = 0` করব।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): gas = [1,2,3,4,5], cost = [3,4,5,1,2]
 *    - i=0: net=-2 -> current=-2 (<0) -> start=1, current=0 (total=-2)
 *    - i=1: net=-2 -> current=-2 (<0) -> start=2, current=0 (total=-4)
 *    - i=2: net=-2 -> current=-2 (<0) -> start=3, current=0 (total=-6)
 *    - i=3: net=+3 -> current=3, total=-3
 *    - i=4: net=+3 -> current=6, total=0 (>=0) -> return start = 3
 * ============================================================================
 */

// --- পদ্ধতি ১: Brute Force (সহজ চিন্তা বোঝার জন্য) ---
function canCompleteCircuitBruteForce(gas: number[], cost: number[]): number {
  const n: number = gas.length;

  // প্রতিটি স্টেশনকে শুরুর বিন্দু ধরে চেষ্টা করি
  for (let start: number = 0; start < n; start++) {
    let tank: number = 0;
    let completed: boolean = true;

    for (let step: number = 0; step < n; step++) {
      const idx: number = (start + step) % n;
      tank += gas[idx] - cost[idx];
      if (tank < 0) {
        completed = false;
        break;
      }
    }

    if (completed) return start;
  }

  return -1;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function canCompleteCircuit(gas: number[], cost: number[]): number {
  // পুরো রাস্তায় মোট গ্যাস ও মোট খরচের পার্থক্য; শেষে এটি >= 0 হলেই চক্কর সম্পূর্ণ করা সম্ভব
  let totalTank: number = 0;
  // বর্তমান startIndex থেকে যাত্রা শুরু করে এখন ট্যাংকে কত গ্যাস আছে
  let currentTank: number = 0;
  // সম্ভাব্য শুরুর স্টেশনের ইনডেক্স
  let startIndex: number = 0;

  // প্রতিটি স্টেশন একবার করেই ভিজিট করি
  for (let i: number = 0; i < gas.length; i++) {
    // এই স্টেশন থেকে পরের স্টেশনে যেতে নেট গ্যাস লাভ বা ক্ষতি
    const netGain: number = gas[i] - cost[i];
    totalTank += netGain;
    currentTank += netGain;

    // যদি ট্যাংক নেগেটিভ হয়ে যায়, তবে বর্তমান startIndex (এবং এর পরের কোনো স্টেশন i পর্যন্ত) থেকে
    // পরের স্টেশনে যাওয়া সম্ভব নয়; তাই i + 1 কে নতুন শুরুর স্টেশন ধরি
    if (currentTank < 0) {
      startIndex = i + 1;
      // নতুন যাত্রার জন্য ট্যাংক আবার ০ থেকে শুরু করি
      currentTank = 0;
    }
  }

  // মোট গ্যাস মোট খরচের সমান বা বেশি হলে startIndex-ই নিশ্চিত উত্তর, নাহলে -1
  return totalTank >= 0 ? startIndex : -1;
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
  console.log("--- LeetCode 134: Gas Station ---\n");

  assertEqual(canCompleteCircuit([1, 2, 3, 4, 5], [3, 4, 5, 1, 2]), 3, "Standard circular route");
  assertEqual(canCompleteCircuit([2, 3, 4], [3, 4, 3]), -1, "Impossible route");
  assertEqual(canCompleteCircuit([5], [4]), 0, "Single station with enough gas");
  assertEqual(canCompleteCircuit([2], [3]), -1, "Single station without enough gas");
  assertEqual(canCompleteCircuit([3, 1, 1], [1, 2, 2]), 0, "Exact gas and cost");
  assertEqual(canCompleteCircuitBruteForce([1, 2, 3, 4, 5], [3, 4, 5, 1, 2]), 3, "Brute force sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
