/**
 * 21. Merge Two Sorted Lists
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force - Collect, Sort & Rebuild, O((m+n) log(m+n))):
 *    দুটি লিস্টের সব মান একটি অ্যারেতে তুলে সর্ট করি, তারপর নতুন করে লিংকড লিস্ট বানাই।
 *    সমস্যা (Bottleneck): লিস্ট দুটি আগে থেকেই সর্টেড—সর্টিং করে আমরা সেই
 *    তথ্য কাজে লাগাইনি এবং বাড়তি O(m + n) মেমরিও খরচ করেছি।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - Dummy Head + Pointer Splicing, O(m+n) time, O(1) space):
 *    দুটি লিস্টের বর্তমান মাথার (`list1.val` ও `list2.val`) মধ্যে ছোট নোডটিকে
 *    বেছে নিয়ে `current.next`-এ জুড়ে দিই এবং সেই লিস্টকে এক ধাপ এগিয়ে দিই।
 *    কোনো একটি লিস্ট শেষ হয়ে গেলে অন্যটির পুরো বাকি অংশ (`tail`) একবারে জুড়ে দিলেই শেষ!
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): list1 = [1, 2, 4], list2 = [1, 3, 4]
 *    - 1 <= 1 -> attach l1(1), l1=[2,4]
 *    - 2 > 1  -> attach l2(1), l2=[3,4]
 *    - 2 <= 3 -> attach l1(2), l1=[4]
 *    - 4 > 3  -> attach l2(3), l2=[4]
 *    - 4 <= 4 -> attach l1(4), l1=null
 *    - l1 শেষ -> বাকি l2([4]) জুড়ে দিই -> ফলাফল: [1, 1, 2, 3, 4, 4]
 *
 * Time Complexity:  O(m + n) - প্রতিটি নোড সর্বোচ্চ একবারই ভিজিট হয়।
 * Space Complexity: O(1)     - নতুন নোড না বানিয়ে বিদ্যমান নোডগুলোকেই জোড়া দেওয়া হয়।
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

// --- পদ্ধতি ১: Brute Force (অ্যারেতে তুলে সর্ট করে নতুন লিস্ট তৈরি) ---
function mergeTwoListsBruteForce(list1: ListNode | null, list2: ListNode | null): ListNode | null {
  const values: number[] = [];
  while (list1 !== null) {
    values.push(list1.val);
    list1 = list1.next;
  }
  while (list2 !== null) {
    values.push(list2.val);
    list2 = list2.next;
  }

  values.sort((a, b) => a - b);

  const dummy = new ListNode(0);
  let curr: ListNode = dummy;
  for (const val of values) {
    curr.next = new ListNode(val);
    curr = curr.next;
  }
  return dummy.next;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function mergeTwoLists(list1: ListNode | null, list2: ListNode | null): ListNode | null {
  // dummy নোড ব্যবহার করি যাতে প্রথম নোড কোন লিস্ট থেকে আসবে তা নিয়ে আলাদা if না লাগে
  const dummy = new ListNode(0);
  // মার্জ করা লিস্টের বর্তমান শেষ প্রান্ত ট্র্যাক করি
  let current: ListNode = dummy;

  // উভয় লিস্টেই নোড থাকা পর্যন্ত ছোট মানের নোডটি বেছে নিয়ে current-এর সাথে জুড়ে দিই
  while (list1 !== null && list2 !== null) {
    if (list1.val <= list2.val) {
      current.next = list1;
      list1 = list1.next;
    } else {
      current.next = list2;
      list2 = list2.next;
    }
    // সদ্য যুক্ত নোডে current-কে এগিয়ে নিই
    current = current.next;
  }

  // লুপ শেষে যেকোনো একটি লিস্ট বাকি থাকলে তার পুরো বাকি অংশ (ইতিমধ্যেই সর্টেড) সরাসরি জুড়ে দিই
  current.next = list1 !== null ? list1 : list2;

  // dummy.next হলো মার্জ করা লিস্টের আসল শুরু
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
  console.log("--- LeetCode 21: Merge Two Sorted Lists ---\n");

  assertEqual(toArray(mergeTwoLists(fromArray([1, 2, 4]), fromArray([1, 3, 4]))), [1, 1, 2, 3, 4, 4], "Standard merge");
  assertEqual(toArray(mergeTwoLists(fromArray([]), fromArray([]))), [], "Both empty");
  assertEqual(toArray(mergeTwoLists(fromArray([]), fromArray([0]))), [0], "One empty");
  assertEqual(toArray(mergeTwoLists(fromArray([1, 2, 3]), fromArray([4, 5]))), [1, 2, 3, 4, 5], "Non-overlapping lists");
  assertEqual(toArray(mergeTwoListsBruteForce(fromArray([1, 2, 4]), fromArray([1, 3, 4]))), [1, 1, 2, 3, 4, 4], "Brute force sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
