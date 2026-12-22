/**
 * 2. Add Two Numbers
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force - BigInt / String Conversion):
 *    দুটি লিস্টের অঙ্কগুলো উল্টে দিয়ে দুটি পুরো সংখ্যায় (যেমন BigInt) রূপান্তর করে
 *    যোগ করি, তারপর যোগফলকে আবার উল্টো করে নতুন Linked List বানাই।
 *    সমস্যা (Bottleneck): Linked List-এর দৈর্ঘ্য ১০০+ হতে পারে, তাই সাধারণ `number`
 *    ওভারফ্লো করবে এবং BigInt/String রূপান্তরে অযথা বাড়তি মেমরি ও সময় খরচ হয়।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - O(max(m, n)) time, O(max(m, n)) space):
 *    লিস্ট দুটি আগে থেকেই উল্টো (ones, tens, hundreds...) ক্রমে আছে!
 *    তাই ছোটবেলার হাতের যোগের মতো বাম থেকে ডানে এক পাসেই `val1 + val2 + carry`
 *    যোগ করে নতুন নোড তৈরি করতে পারি। `dummy` নোড ব্যবহার করলে head সামলানোর ঝামেলা থাকে না।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): l1 = [2, 4, 3], l2 = [5, 6, 4]
 *    - ধাপ ১: 2 + 5 + 0 = 7 -> carry = 0, node(7)
 *    - ধাপ ২: 4 + 6 + 0 = 10 -> carry = 1, node(0)
 *    - ধাপ ৩: 3 + 4 + 1 = 8 -> carry = 0, node(8)
 *    - ফলাফল: [7, 0, 8] (অর্থাৎ 342 + 465 = 807)
 *
 * Time Complexity:  O(max(m, n)) - দুটি লিস্ট একবার করে স্ক্যান হয়।
 * Space Complexity: O(max(m, n)) - ফলাফলের নতুন লিস্টের দৈর্ঘ্য সর্বোচ্চ max(m, n) + 1।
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

// --- পদ্ধতি ১: Brute Force (BigInt-এ রূপান্তর করে যোগ) ---
function addTwoNumbersBruteForce(l1: ListNode | null, l2: ListNode | null): ListNode | null {
  const listToBigInt = (node: ListNode | null): bigint => {
    let digits = "";
    // প্রতিটি নোডের অঙ্ক সামনে যোগ করি যাতে সংখ্যাটি সোজা ক্রমে আসে
    while (node !== null) {
      digits = node.val.toString() + digits;
      node = node.next;
    }
    return BigInt(digits || "0");
  };

  const sumStr = (listToBigInt(l1) + listToBigInt(l2)).toString();
  const dummy = new ListNode(0);
  let curr: ListNode = dummy;

  // যোগফলের স্ট্রিং শেষ থেকে পড়ে উল্টো ক্রমে লিস্ট বানাই
  for (let i = sumStr.length - 1; i >= 0; i--) {
    curr.next = new ListNode(Number(sumStr[i]));
    curr = curr.next;
  }
  return dummy.next;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function addTwoNumbers(l1: ListNode | null, l2: ListNode | null): ListNode | null {
  // dummy নোড দিয়ে নতুন লিস্ট শুরু করি, যাতে প্রথম নোড যোগ করার সময় null চেক না লাগে
  const dummy = new ListNode(0);
  // current পয়েন্টার দিয়ে নতুন লিস্টের শেষ প্রান্ত ট্র্যাক করি
  let current: ListNode = dummy;
  // হাতে থাকা সংখ্যা (carry) শুরুতে ০ রাখি
  let carry: number = 0;

  // দুটি লিস্টের কোনোটি বাকি থাকলে অথবা শেষে carry > 0 থাকলে লুপ চলবেই
  // (যেমন 99 + 1 = 100-এর ক্ষেত্রে শেষের 1 তৈরি করতে carry > 0 চেক জরুরি)
  while (l1 !== null || l2 !== null || carry > 0) {
    // একটি লিস্ট আগে শেষ হয়ে গেলে তার অঙ্ক ০ ধরে নিই, যেন অন্য লিস্টের সাথে যোগ করা যায়
    const val1: number = l1 ? l1.val : 0;
    const val2: number = l2 ? l2.val : 0;

    // বর্তমান অবস্থানের দুই অঙ্ক এবং আগের carry একসাথে যোগ করি
    const sum: number = val1 + val2 + carry;

    // দশকের ঘরের অঙ্কটি পরের ধাপের carry হবে (যেমন 17 হলে carry = 1)
    carry = Math.floor(sum / 10);

    // এককের ঘরের অঙ্ক (sum % 10) দিয়ে নতুন নোড বানিয়ে লিস্টে যুক্ত করি
    current.next = new ListNode(sum % 10);
    // current-কে নতুন তৈরি নোডে এগিয়ে নিই
    current = current.next;

    // যেসব লিস্ট এখনো শেষ হয়নি, তাদের পয়েন্টার এক ধাপ সামনে এগিয়ে দিই
    if (l1) l1 = l1.next;
    if (l2) l2 = l2.next;
  }

  // dummy হলো কাল্পনিক মাথা, আসল উত্তর dummy.next থেকে শুরু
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
  console.log("--- LeetCode 2: Add Two Numbers ---\n");

  assertEqual(toArray(addTwoNumbers(fromArray([2, 4, 3]), fromArray([5, 6, 4]))), [7, 0, 8], "Standard addition (342 + 465)");
  assertEqual(toArray(addTwoNumbers(fromArray([0]), fromArray([0]))), [0], "Both zeros");
  assertEqual(
    toArray(addTwoNumbers(fromArray([9, 9, 9, 9, 9, 9, 9]), fromArray([9, 9, 9, 9]))),
    [8, 9, 9, 9, 0, 0, 0, 1],
    "Different lengths with cascading carry"
  );
  assertEqual(toArray(addTwoNumbers(fromArray([9, 9]), fromArray([1]))), [0, 0, 1], "Final carry creates extra node");
  assertEqual(toArray(addTwoNumbersBruteForce(fromArray([2, 4, 3]), fromArray([5, 6, 4]))), [7, 0, 8], "Brute force sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
