/**
 * 92. Reverse Linked List II
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force - O(n) time, O(n) space):
 *    পুরো Linked List-এর মানগুলো একটি অ্যারেতে কপি করি, অ্যারের `[left-1 .. right-1]`
 *    অংশটুকু উল্টে (reverse) দিই, এবং মানগুলো আবার লিস্টের নোডগুলোতে বসিয়ে দিই।
 *    সমস্যা (Bottleneck): অতিরিক্ত O(n) মেমোরি লাগে এবং প্রশ্ন অনুযায়ী নোডের মান
 *    বদলানোর চেয়ে পয়েন্টার ঘুরিয়ে One-Pass-এ করাই আসল উদ্দেশ্য।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - O(n) time, O(1) space):
 *    একটি `dummy` হেড নিয়ে `left`-এর ঠিক আগের নোডে `prev` এবং `left` পজিশনের
 *    নোডে `curr` বসাই। এরপর `(right - left)` বার `curr`-এর ঠিক পরের নোডটি
 *    (`nextNode`) তুলে এনে `prev`-এর ঠিক পরে (সাব-লিস্টের শুরুতে) বসিয়ে দিই।
 *    এতে একবারেই সাব-লিস্টটি ইন-প্লেস উল্টে যায়!
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): [1, 2, 3, 4, 5], left = 2, right = 4
 *    - prev = 1, curr = 2
 *    - ধাপ ১ (i=0): nextNode = 3 -> 3-কে 1-এর পরে আনি -> 1 -> 3 -> 2 -> 4 -> 5
 *    - ধাপ ২ (i=1): nextNode = 4 -> 4-কে 1-এর পরে আনি -> 1 -> 4 -> 3 -> 2 -> 5
 *    - ফলাফল: [1, 4, 3, 2, 5]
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

// --- পদ্ধতি ১: Brute Force (অ্যারেতে মান নিয়ে অংশবিশেষ উল্টানো) ---
function reverseBetweenBruteForce(head: ListNode | null, left: number, right: number): ListNode | null {
  if (head === null || left === right) return head;

  // সব নোডের মান অ্যারেতে জমা করি
  const vals: number[] = [];
  let curr: ListNode | null = head;
  while (curr !== null) {
    vals.push(curr.val);
    curr = curr.next;
  }

  // অ্যারের [left - 1, right - 1] অংশটুকু দুই পয়েন্টার দিয়ে উল্টাই
  let l: number = left - 1;
  let r: number = right - 1;
  while (l < r) {
    const temp: number = vals[l];
    vals[l] = vals[r];
    vals[r] = temp;
    l++;
    r--;
  }

  // উল্টানো মানগুলো আবার লিস্টে বসিয়ে দিই
  curr = head;
  let idx: number = 0;
  while (curr !== null) {
    curr.val = vals[idx++];
    curr = curr.next;
  }
  return head;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function reverseBetween(head: ListNode | null, left: number, right: number): ListNode | null {
  // খালি লিস্ট বা মাত্র ১টি নোড উল্টাতে হলে কোনো পরিবর্তনের দরকার নেই
  if (head === null || left === right) return head;

  // left = 1 হলেও যেন `prev` একটি নিরাপদ আগের নোড পায়, তাই dummy হেড ব্যবহার করি
  const dummy = new ListNode(0, head);
  let prev: ListNode = dummy;

  // ধাপ ১: `prev`-কে ঠিক `left` পজিশনের আগের নোডে নিয়ে যাই
  for (let i: number = 0; i < left - 1; i++) {
    prev = prev.next!;
  }

  // `curr` সবসময় `left` পজিশনের নোডটিকে ধরে রাখবে (যা উল্টানোর পর সাব-লিস্টের শেষ নোড হবে)
  const curr: ListNode = prev.next!;

  // ধাপ ২: (right - left) বার `curr.next`-কে সামনে এনে `prev`-এর ঠিক পরে বসাই
  for (let i: number = 0; i < right - left; i++) {
    // যে নোডটিকে তুলে সামনে আনব তাকে ধরে রাখি
    const nextNode: ListNode = curr.next!;

    // ১) `curr`-এর পরের লিংক কেটে `nextNode`-এর পরের নোডে জুড়ে দিই
    curr.next = nextNode.next;

    // ২) `nextNode`-এর পরের লিংক সাব-লিস্টের বর্তমান শুরুর (`prev.next`) দিকে দিই
    nextNode.next = prev.next;

    // ৩) `prev`-এর পরের লিংক হিসেবে `nextNode`-কে নতুন শুরু বানাই
    prev.next = nextNode;
  }

  // dummy-এর পরের নোডই চূড়ান্ত লিস্টের হেড
  return dummy.next;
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
  console.log("--- LeetCode 92: Reverse Linked List II ---\n");

  assertEqual(toArray(reverseBetween(fromArray([1, 2, 3, 4, 5]), 2, 4)), [1, 4, 3, 2, 5], "Middle sublist");
  assertEqual(toArray(reverseBetween(fromArray([5]), 1, 1)), [5], "Single node");
  assertEqual(toArray(reverseBetween(fromArray([1, 2, 3]), 1, 3)), [3, 2, 1], "Reverse from head");
  assertEqual(toArray(reverseBetween(fromArray([3, 5]), 1, 2)), [5, 3], "Reverse entire 2-node list");
  assertEqual(toArray(reverseBetweenBruteForce(fromArray([1, 2, 3, 4, 5]), 2, 4)), [1, 4, 3, 2, 5], "Brute force sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
