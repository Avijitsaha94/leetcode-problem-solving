/**
 * 25. Reverse Nodes in k-Group
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force - O(n) time, O(n) space):
 *    লিংকড লিস্টের সব নোডের মান একটি অ্যারেতে তুলে নিই। এরপর অ্যারেটিকে k সাইজের
 *    প্রতিটি ব্লকে ভাগ করে রিভার্স করি (শেষের দিকে k-এর কম থাকলে রিভার্স করব না),
 *    এবং শেষে অ্যারে থেকে নতুন একটি লিংকড লিস্ট তৈরি করে রিটার্ন করি।
 *    সমস্যা (Bottleneck): অতিরিক্ত O(n) মেমোরি খরচ হচ্ছে, অথচ প্রশ্ন অনুযায়ী
 *    আমরা চাইলে O(1) অতিরিক্ত স্পেসে সরাসরি পয়েন্টার ঘুরিয়েই এটি করতে পারি।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - O(n) time, O(1) space):
 *    একটি `dummy` নোড ধরে নিয়ে একের পর এক k-সাইজের গ্রুপ ইন-প্লেস রিভার্স করব:
 *    - প্রথমে `groupPrev` থেকে সামনে k ধাপ এগিয়ে `kth` নোড খুঁজি। না পেলে লুপ শেষ।
 *    - `groupNext = kth.next` সেভ করে রাখি, যাতে রিভার্সের সময় পরের গ্রুপ হারিয়ে না যায়।
 *    - `prev = groupNext` ধরে k-টি নোড রিভার্স করলে গ্রুপের নতুন টেইল নিজে থেকেই
 *      `groupNext`-এর সাথে জুড়ে যায়!
 *    - শেষে `groupPrev.next = kth` করে পরের গ্রুপের জন্য `groupPrev` আপডেট করি।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): [1, 2, 3, 4, 5], k = 2
 *    - dummy -> 1 -> 2 -> 3 -> 4 -> 5
 *    - গ্রুপ ১: groupPrev = dummy, kth = 2, groupNext = 3
 *      রিভার্সের পর: dummy -> 2 -> 1 -> 3 -> 4 -> 5, নতুন groupPrev = 1
 *    - গ্রুপ ২: groupPrev = 1, kth = 4, groupNext = 5
 *      রিভার্সের পর: dummy -> 2 -> 1 -> 4 -> 3 -> 5, নতুন groupPrev = 3
 *    - গ্রুপ ৩: 3-এর পর মাত্র ১টি নোড (5) আছে (< k), তাই লুপ থেমে যাবে -> [2, 1, 4, 3, 5]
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

// --- পদ্ধতি ১: Brute Force (সহজ চিন্তা বোঝার জন্য - O(n) space) ---
function reverseKGroupBruteForce(head: ListNode | null, k: number): ListNode | null {
  if (head === null || k <= 1) return head;

  // সব নোডের মান অ্যারেতে সংগ্রহ করি
  const vals: number[] = [];
  let curr: ListNode | null = head;
  while (curr !== null) {
    vals.push(curr.val);
    curr = curr.next;
  }

  // অ্যারের প্রতিটি পূর্ণ k-সাইজের অংশ ইন-প্লেস রিভার্স করি
  for (let i: number = 0; i + k <= vals.length; i += k) {
    let left: number = i;
    let right: number = i + k - 1;
    while (left < right) {
      const temp: number = vals[left];
      vals[left] = vals[right];
      vals[right] = temp;
      left++;
      right--;
    }
  }

  // অ্যারে থেকে নতুন লিংকড লিস্ট তৈরি করি
  const dummy = new ListNode(0);
  let tail: ListNode = dummy;
  for (const val of vals) {
    tail.next = new ListNode(val);
    tail = tail.next;
  }
  return dummy.next;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function reverseKGroup(head: ListNode | null, k: number): ListNode | null {
  // বেস কেস: লিস্ট ফাঁকা হলে বা k <= 1 হলে কোনো পরিবর্তনের দরকার নেই
  if (head === null || k <= 1) return head;

  // dummy নোড ব্যবহার করি যাতে প্রথম গ্রুপের head বদলালেও সহজে dummy.next রিটার্ন করা যায়
  const dummy = new ListNode(0, head);
  // groupPrev সবসময় বর্তমান গ্রুপের ঠিক আগের নোডটিকে নির্দেশ করে
  let groupPrev: ListNode = dummy;

  while (true) {
    // ধাপ ১: groupPrev থেকে সামনে কমপক্ষে k-টি নোড আছে কিনা চেক করি
    let kth: ListNode | null = groupPrev;
    for (let i: number = 0; i < k && kth !== null; i++) {
      kth = kth.next;
    }
    // যদি k-তম নোড null হয়, অর্থাৎ বাকি নোড সংখ্যা k-এর কম, তবে এখানেই থামি
    if (kth === null) break;

    // পরের গ্রুপের প্রথম নোডটি সংরক্ষণ করি, কারণ রিভার্স করলে kth.next বদলে যাবে
    const groupNext: ListNode | null = kth.next;

    // ধাপ ২: বর্তমান k-টি নোড রিভার্স করি।
    // prev কে groupNext দিয়ে শুরু করার কারণ: রিভার্স হওয়া গ্রুপের শেষ নোড (আগের head)
    // সরাসরি groupNext-এর সাথে যুক্ত হয়ে যাবে।
    let prev: ListNode | null = groupNext;
    let curr: ListNode | null = groupPrev.next;

    while (curr !== groupNext) {
      // পরের নোড হারানোর আগেই সেভ করি
      const nextTemp: ListNode | null = curr!.next;
      // বর্তমান নোডের পয়েন্টার উল্টে দিই
      curr!.next = prev;
      // prev এবং curr এক ধাপ সামনে এগিয়ে নিই
      prev = curr;
      curr = nextTemp;
    }

    // ধাপ ৩: রিভার্সের আগে groupPrev.next ছিল গ্রুপের প্রথম নোড, এখন সেটিই নতুন টেইল
    const newGroupTail: ListNode = groupPrev.next!;
    // groupPrev কে নতুন হেড (kth)-এর সাথে যুক্ত করি
    groupPrev.next = kth;
    // পরের ইটারেশনের জন্য groupPrev কে বর্তমান গ্রুপের শেষে নিয়ে যাই
    groupPrev = newGroupTail;
  }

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
  console.log("--- LeetCode 25: Reverse Nodes in k-Group ---\n");

  assertEqual(toArray(reverseKGroup(fromArray([1, 2, 3, 4, 5]), 2)), [2, 1, 4, 3, 5], "k = 2");
  assertEqual(toArray(reverseKGroup(fromArray([1, 2, 3, 4, 5]), 3)), [3, 2, 1, 4, 5], "k = 3");
  assertEqual(toArray(reverseKGroup(fromArray([1, 2, 3]), 1)), [1, 2, 3], "k = 1");
  assertEqual(toArray(reverseKGroup(fromArray([1, 2, 3, 4]), 2)), [2, 1, 4, 3], "Exact multiple k = 2");
  assertEqual(toArray(reverseKGroupBruteForce(fromArray([1, 2, 3, 4, 5]), 2)), [2, 1, 4, 3, 5], "Brute force sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
