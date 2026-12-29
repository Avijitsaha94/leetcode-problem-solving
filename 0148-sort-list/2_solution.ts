/**
 * 148. Sort List
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Array Extract Naive -> Linked List Merge Sort)
 * ============================================================================
 * ১. সাধারণ চিন্তা (অ্যারেতে বের করে সর্ট - O(n log n) time, O(n) space):
 *    সব নোডের মান একটি অ্যারেতে নিয়ে `.sort()` করে আবার নোডগুলোতে বসিয়ে দেওয়া।
 *    সমস্যা (Bottleneck): অতিরিক্ত O(n) অ্যারে মেমোরি লাগে, এবং আসল পয়েন্টার
 *    মার্জিংয়ের দক্ষতা কাজে লাগে না।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - Merge Sort on Linked List):
 *    লিঙ্কড লিস্টে র‍্যান্ডম ইনডেক্স অ্যাক্সেস নেই, তাই QuickSort-এর চেয়ে **Merge Sort**
 *    সবচেয়ে সেরা! ৩টি সহজ ধাপ:
 *      ১) **Split:** Fast/Slow পয়েন্টার দিয়ে লিস্টটিকে মাঝখান থেকে দুই ভাগ করি।
 *         (গুরুত্বপূর্ণ: `fast = head.next` থেকে শুরু করতে হবে, নাহলে ২ নোডের
 *          লিস্ট ভাঙতে গিয়ে Infinite Recursion হবে!)
 *      ২) **Sort:** বাম ও ডান অর্ধেককে রিকার্সিভভাবে সর্ট করি।
 *      ৩) **Merge:** Dummy Head দিয়ে দুটি সাজানো লিস্ট জোড়া লাগাই (LeetCode 21)।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): [4, 2, 1, 3]
 *    - Split -> [4, 2] ও [1, 3]
 *    - Split -> [4], [2] -> Merge -> [2, 4]
 *    - Split -> [1], [3] -> Merge -> [1, 3]
 *    - Final Merge([2, 4], [1, 3]) -> [1, 2, 3, 4]!
 *
 * Time Complexity:  O(n log n) - log n লেভেল, প্রতি লেভেলে O(n) স্প্লিট ও মার্জ।
 * Space Complexity: O(log n)   - রিকার্সন কল স্ট্যাক (অতিরিক্ত কোনো অ্যারে লাগে না)।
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

// --- পদ্ধতি ১: অতিরিক্ত অ্যারে ব্যবহার করে সহজ সমাধান (O(n) space) ---
function sortListExtraSpace(head: ListNode | null): ListNode | null {
  const vals: number[] = [];
  let curr: ListNode | null = head;
  while (curr !== null) {
    vals.push(curr.val);
    curr = curr.next;
  }
  vals.sort((a, b) => a - b);

  curr = head;
  for (const v of vals) {
    curr!.val = v;
    curr = curr!.next;
  }
  return head;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function sortList(head: ListNode | null): ListNode | null {
  // বেস কেস: লিস্ট খালি হলে বা মাত্র ১টি নোড থাকলে সেটি আগে থেকেই সাজানো
  if (head === null || head.next === null) {
    return head;
  }

  // ধাপ ১: Fast & Slow পয়েন্টার দিয়ে মাঝখান খুঁজে লিস্টটিকে দুই ভাগে কাটি।
  // গুরুত্বপূর্ণ: `fast = head.next` কেন?
  // ২-নোড লিস্ট [2, 1]-এ `fast = head` দিলে slow পরের নোড 1-এ যেত, ফলে বাম ভাগ
  // আর ছোট হতো না (Infinite Recursion!)। `head.next` দিলে slow সবসময় বাম ভাগের শেষে থামে।
  let slow: ListNode = head;
  let fast: ListNode | null = head.next;

  while (fast !== null && fast.next !== null) {
    slow = slow.next!;
    fast = fast.next.next;
  }

  // ডান অর্ধেকের শুরু হলো slow.next; এবং slow.next = null করে দুটি ভাগ আলাদা করে দিই
  const rightStart: ListNode | null = slow.next;
  slow.next = null;

  // ধাপ ২: বাম ও ডান অর্ধেককে রিকার্সিভভাবে সর্ট করি
  const leftSorted: ListNode | null = sortList(head);
  const rightSorted: ListNode | null = sortList(rightStart);

  // ধাপ ৩: দুটি সাজানো লিস্টকে Dummy Head দিয়ে একত্র (Merge) করি (LeetCode 21)
  return mergeTwoSorted(leftSorted, rightSorted);
}

function mergeTwoSorted(
  l1: ListNode | null,
  l2: ListNode | null
): ListNode | null {
  const dummy = new ListNode(0);
  let tail: ListNode = dummy;

  while (l1 !== null && l2 !== null) {
    if (l1.val <= l2.val) {
      tail.next = l1;
      l1 = l1.next;
    } else {
      tail.next = l2;
      l2 = l2.next;
    }
    tail = tail.next;
  }

  // যেকোনো একটি লিস্টে বাকি নোড থাকলে সরাসরি শেষে জুড়ে দিই
  tail.next = l1 !== null ? l1 : l2;

  return dummy.next;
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

function buildList(arr: number[]): ListNode | null {
  const dummy = new ListNode(0);
  let tail = dummy;
  for (const v of arr) {
    tail.next = new ListNode(v);
    tail = tail.next;
  }
  return dummy.next;
}

function toArray(head: ListNode | null): number[] {
  const res: number[] = [];
  while (head !== null) {
    res.push(head.val);
    head = head.next;
  }
  return res;
}

function runTests(): void {
  console.log("--- LeetCode 148: Sort List ---\n");

  assertEqual(
    toArray(sortList(buildList([4, 2, 1, 3]))),
    [1, 2, 3, 4],
    "Example 1 ([4,2,1,3])"
  );
  assertEqual(
    toArray(sortListExtraSpace(buildList([4, 2, 1, 3]))),
    [1, 2, 3, 4],
    "Extra-space sanity"
  );
  assertEqual(
    toArray(sortList(buildList([-1, 5, 3, 4, 0]))),
    [-1, 0, 3, 4, 5],
    "Example 2 ([-1,5,3,4,0])"
  );
  assertEqual(toArray(sortList(null)), [], "Example 3 (Empty list)");
  assertEqual(toArray(sortList(buildList([2, 1]))), [1, 2], "2-node split edge case");
}

runTests();

export {}; // ফাইলটিকে আলাদা TypeScript মডিউল হিসেবে রাখে, যাতে অন্য ফাইলের সাথে নাম কনফ্লিক্ট না হয়
