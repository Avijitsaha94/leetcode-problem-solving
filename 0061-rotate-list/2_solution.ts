/**
 * 61. Rotate List
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force - O(n * k) time, O(1) space):
 *    প্রতিবার শেষ নোডটি খুঁজে বের করে সেটিকে একদম সামনে (`head`-এর আগে) বসিয়ে দিই,
 *    এবং এই কাজটা `k` বার করি।
 *    সমস্যা (Bottleneck): `k`-এর মান `2 * 10^9` পর্যন্ত হতে পারে! লিস্টের দৈর্ঘ্যের চেয়ে
 *    অনেক বড় `k` হলে অযথা একই রোটেশন কোটি বার ঘুরে TLE খাবে।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - Circular Ring - O(n) time, O(1) space):
 *    প্রথমে একবার ঘুরে লিস্টের দৈর্ঘ্য `length` আর শেষ নোড `tail` বের করি।
 *    `k = k % length` করলে অপ্রয়োজনীয় পূর্ণ ঘূর্ণন বাদ যায়। এরপর `tail.next = head`
 *    করে লিস্টটাকে একটি বৃত্ত (Circular Ring) বানিয়ে ফেলি, আর `(length - k - 1)` তম
 *    নোডের পর লিংক ভেঙে দিলে নতুন `head` পেয়ে যাই!
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): [1, 2, 3, 4, 5], k = 2
 *    - length = 5, tail = Node(5), k = 2 % 5 = 2
 *    - রিং তৈরি: 5 -> 1 -> 2 -> 3 -> 4 -> 5 -> ...
 *    - নতুন tail ইনডেক্স = 5 - 2 - 1 = 2 (Node(3))
 *    - newHead = Node(4), Node(3).next = null -> [4, 5, 1, 2, 3]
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

// --- পদ্ধতি ১: Brute Force (সহজ চিন্তা বোঝার জন্য - ছোট k-এর জন্য) ---
function rotateRightBruteForce(head: ListNode | null, k: number): ListNode | null {
  if (head === null || head.next === null || k === 0) return head;

  let currHead: ListNode = head;
  // প্রতি ধাপে শেষ নোডটিকে সামনে এনে k বার রোটেট করি
  for (let step: number = 0; step < k; step++) {
    let prev: ListNode = currHead;
    let tail: ListNode = currHead.next!;
    while (tail.next !== null) {
      prev = tail;
      tail = tail.next;
    }
    prev.next = null;
    tail.next = currHead;
    currHead = tail;
  }
  return currHead;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function rotateRight(head: ListNode | null, k: number): ListNode | null {
  // খালি লিস্ট, ১টি নোডের লিস্ট বা k = 0 হলে রোটেট করার কিছু নেই
  if (head === null || head.next === null || k === 0) return head;

  // ধাপ ১: লিস্টের মোট দৈর্ঘ্য এবং একদম শেষ নোড (tail) খুঁজে বের করি
  let length: number = 1;
  let tail: ListNode = head;
  while (tail.next !== null) {
    tail = tail.next;
    length++;
  }

  // ধাপ ২: k অনেক বড় হতে পারে (2 * 10^9 পর্যন্ত), তাই length দিয়ে ভাগশেষ নিই;
  // ভাগশেষ ০ হলে লিস্ট আগের মতোই থাকবে
  k = k % length;
  if (k === 0) return head;

  // ধাপ ৩: শেষ নোডকে head-এর সাথে জুড়ে অস্থায়ীভাবে একটি বৃত্তাকার রিং তৈরি করি
  tail.next = head;

  // ধাপ ৪: ডানে k ঘর ঘোরানো মানে (length - k) তম নোড হবে নতুন head,
  // অর্থাৎ তার আগের নোড (length - k - 1 ইনডেক্সে) হবে নতুন tail
  let newTail: ListNode = head;
  for (let i: number = 0; i < length - k - 1; i++) {
    newTail = newTail.next!;
  }

  // নতুন head সংরক্ষণ করে newTail-এর পরের লিংক ভেঙে দিই, যাতে রিং না থাকে
  const newHead: ListNode | null = newTail.next;
  newTail.next = null;

  return newHead;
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
  console.log("--- LeetCode 61: Rotate List ---\n");

  assertEqual(
    toArray(rotateRight(fromArray([1, 2, 3, 4, 5]), 2)),
    [4, 5, 1, 2, 3],
    "Test 1 (k = 2)"
  );
  assertEqual(
    toArray(rotateRight(fromArray([0, 1, 2]), 4)),
    [2, 0, 1],
    "Test 2 (k = 4 > len)"
  );
  assertEqual(
    toArray(rotateRight(fromArray([1, 2]), 0)),
    [1, 2],
    "Test 3 (k = 0)"
  );
  assertEqual(
    toArray(rotateRight(fromArray([]), 5)),
    [],
    "Test 4 (empty)"
  );
  assertEqual(
    toArray(rotateRight(fromArray([1, 2, 3]), 6)),
    [1, 2, 3],
    "Test 5 (k = exact multiple)"
  );
  assertEqual(
    toArray(rotateRightBruteForce(fromArray([1, 2, 3, 4, 5]), 2)),
    [4, 5, 1, 2, 3],
    "Brute force sanity"
  );
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
