/**
 * 86. Partition List
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force - O(n) time, O(n) space):
 *    লিস্টের প্রতিটি নোডের মান দেখে দুটো আলাদা অ্যারে বানাই: একটিতে x-এর চেয়ে
 *    ছোট মানগুলো, আরেকটিতে x বা তার চেয়ে বড় মানগুলো রাখি। তারপর দুটো অ্যারে
 *    জোড়া দিয়ে নতুন একটি Linked List তৈরি করি।
 *    সমস্যা (Bottleneck): অতিরিক্ত O(n) মেমোরি (অ্যারে ও নতুন নোড) খরচ হয়,
 *    অথচ আমরা চাইলে বিদ্যমান নোডগুলোর `next` পয়েন্টার ঘুরিয়েই কাজটা করতে পারি।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - O(n) time, O(1) space):
 *    দুটো Dummy Node (`beforeDummy` এবং `afterDummy`) নিয়ে দুটো আলাদা চেইন
 *    তৈরি করি। মূল লিস্ট একবার ঘুরে `curr.val < x` হলে `before` চেইনে, আর
 *    তা না হলে `after` চেইনে জুড়ে দিই। শেষে `after` চেইনের শেষ নোডের `next`
 *    অবশ্যই `null` করে দিই (না হলে সাইকেল তৈরি হতে পারে!), এবং `before`-এর
 *    শেষে `afterDummy.next` জুড়ে দিই।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): head = [1, 4, 3, 2, 5, 2], x = 3
 *    - curr = 1 (< 3)  -> before: [1]
 *    - curr = 4 (>= 3) -> after:  [4]
 *    - curr = 3 (>= 3) -> after:  [4, 3]
 *    - curr = 2 (< 3)  -> before: [1, 2]
 *    - curr = 5 (>= 3) -> after:  [4, 3, 5]
 *    - curr = 2 (< 3)  -> before: [1, 2, 2]
 *    - after.next = null (5 -> null), before.next = afterDummy.next -> [1, 2, 2, 4, 3, 5]
 * ============================================================================
 */

class ListNode {
  val: number;
  next: ListNode | null;
  constructor(val?: number, next?: ListNode | null) {
    this.val = val === undefined ? 0 : val;
    this.next = next === undefined ? null : next;
  }
}

// --- পদ্ধতি ১: Brute Force (অতিরিক্ত অ্যারে ব্যবহার করে সহজ চিন্তা) ---
function partitionBruteForce(head: ListNode | null, x: number): ListNode | null {
  // x-এর ছোট ও বড় মানগুলো আলাদাভাবে জমানোর জন্য দুটো অ্যারে
  const beforeVals: number[] = [];
  const afterVals: number[] = [];

  let curr: ListNode | null = head;
  while (curr !== null) {
    // মূল ক্রম (relative order) ঠিক রাখতে বাম থেকে ডানে পুশ করি
    if (curr.val < x) {
      beforeVals.push(curr.val);
    } else {
      afterVals.push(curr.val);
    }
    curr = curr.next;
  }

  // দুটো অ্যারে থেকে নতুন Linked List তৈরি করি
  const dummy = new ListNode(0);
  let tail: ListNode = dummy;
  for (const val of [...beforeVals, ...afterVals]) {
    tail.next = new ListNode(val);
    tail = tail.next;
  }
  return dummy.next;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function partition(head: ListNode | null, x: number): ListNode | null {
  // দুটো আলাদা পার্টিশনের মাথা ধরে রাখার জন্য দুটো Dummy Node;
  // এতে প্রথম নোড বসানোর সময় null-চেকের ঝামেলা থাকে না
  const beforeDummy = new ListNode(0);
  const afterDummy = new ListNode(0);

  // দুটো চেইনের শেষ প্রান্তে নতুন নোড যোগ করার জন্য টেইল পয়েন্টার
  let before: ListNode = beforeDummy;
  let after: ListNode = afterDummy;

  // মূল লিস্ট স্ক্যান করার জন্য কারেন্ট পয়েন্টার
  let curr: ListNode | null = head;

  // পুরো লিস্টের প্রতিটি নোড একবার করে দেখে সঠিক চেইনে পাঠাই
  while (curr !== null) {
    if (curr.val < x) {
      // মান x-এর ছোট হলে `before` চেইনের শেষে জুড়ে দিই
      before.next = curr;
      before = before.next;
    } else {
      // মান x বা তার বড় হলে `after` চেইনের শেষে জুড়ে দিই
      after.next = curr;
      after = after.next;
    }
    // পরের নোডে এগিয়ে যাই
    curr = curr.next;
  }

  // অত্যন্ত গুরুত্বপূর্ণ: `after` চেইনের শেষ নোডের পুরনো `next` কোনো ছোট নোডকে
  // পয়েন্ট করে থাকতে পারে; `null` না করলে লিস্টে অসীম সাইকেল (cycle) তৈরি হবে!
  after.next = null;

  // `before` চেইনের শেষে `after` চেইনের আসল শুরু (`afterDummy.next`) জুড়ে দিই
  before.next = afterDummy.next;

  // `beforeDummy`-এর পরের নোডই আমাদের চূড়ান্ত পার্টিশন করা লিস্টের হেড
  return beforeDummy.next;
}

// ----------------- Zero-Import Test Runner -----------------
function fromArray(arr: number[]): ListNode | null {
  const dummy = new ListNode(0);
  let curr = dummy;
  for (const num of arr) {
    curr.next = new ListNode(num);
    curr = curr.next;
  }
  return dummy.next;
}

function toArray(head: ListNode | null): number[] {
  const res: number[] = [];
  while (head) {
    res.push(head.val);
    head = head.next;
  }
  return res;
}

function assertEqual<T>(actual: T, expected: T, label: string): void {
  const a = JSON.stringify(actual);
  const e = JSON.stringify(expected);
  if (a !== e) {
    throw new Error(`FAIL [${label}]: got ${a}, expected ${e}`);
  }
  console.log(`PASS [${label}]: ${a}`);
}

function runTests(): void {
  console.log("--- LeetCode 86: Partition List ---\n");

  assertEqual(toArray(partition(fromArray([1, 4, 3, 2, 5, 2]), 3)), [1, 2, 2, 4, 3, 5], "Standard partition");
  assertEqual(toArray(partition(fromArray([2, 1]), 2)), [1, 2], "Two elements");
  assertEqual(toArray(partition(fromArray([5, 6, 7]), 3)), [5, 6, 7], "All >= x");
  assertEqual(toArray(partition(fromArray([]), 0)), [], "Empty list");
  assertEqual(toArray(partitionBruteForce(fromArray([1, 4, 3, 2, 5, 2]), 3)), [1, 2, 2, 4, 3, 5], "Brute force sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
