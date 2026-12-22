/**
 * 19. Remove Nth Node From End of List
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Two-Pass Approach - O(L) time, O(1) space):
 *    প্রথম পাসে পুরো লিস্ট ঘুরে মোট দৈর্ঘ্য `L` বের করি। তারপর দ্বিতীয় পাসে
 *    শুরু থেকে `L - n` ধাপ এগিয়ে টার্গেট নোডের আগের নোডে গিয়ে সেটিকে বাদ দিই।
 *    সমস্যা (Bottleneck): একই কাজ করতে লিংকড লিস্ট দুবার ট্র্যাভার্স করতে হচ্ছে।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - Fixed-Gap Two Pointers, One-Pass):
 *    `dummy` নোডে দুটি পয়েন্টার `slow` ও `fast` রাখি। প্রথমে `fast`-কে `n` ধাপ
 *    এগিয়ে দিই—তাহলে তাদের মধ্যে ব্যবধান হবে ঠিক `n`। এরপর দুজনকে একসাথে ১ ধাপ
 *    করে এগোলে যখন `fast` শেষ নোডে পৌঁছাবে, তখন `slow` ঠিক ডিলিট করার নোডটির
 *    আগের নোডে অবস্থান করবে!
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): head = [1, 2, 3, 4, 5], n = 2
 *    - dummy -> 1 -> 2 -> 3 -> 4 -> 5
 *    - fast ২ ধাপ এগোয়: fast = 2, slow = dummy (ব্যবধান ২)
 *    - একসাথে এগোয় যতক্ষণ fast.next !== null:
 *      fast=3,slow=1 -> fast=4,slow=2 -> fast=5,slow=3 (এখানে fast.next === null)
 *    - slow(3).next = 3.next.next (5) -> ফলাফল: [1, 2, 3, 5]
 *
 * Time Complexity:  O(L) - মাত্র এক পাসেই পুরো লিস্ট ট্র্যাভার্স হয়।
 * Space Complexity: O(1) - শুধু দুটি পয়েন্টার ব্যবহার করা হয়েছে।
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

// --- পদ্ধতি ১: Two-Pass (সহজ চিন্তা বোঝার জন্য) ---
function removeNthFromEndTwoPass(head: ListNode | null, n: number): ListNode | null {
  const dummy = new ListNode(0, head);
  let length: number = 0;
  let curr: ListNode | null = head;

  // প্রথম পাস: মোট নোড সংখ্যা গুনি
  while (curr !== null) {
    length++;
    curr = curr.next;
  }

  // দ্বিতীয় পাস: (length - n) ধাপ এগিয়ে টার্গেট নোডের ঠিক আগের নোডে যাই
  let prev: ListNode = dummy;
  for (let i: number = 0; i < length - n; i++) {
    prev = prev.next!;
  }

  prev.next = prev.next!.next;
  return dummy.next;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function removeNthFromEnd(head: ListNode | null, n: number): ListNode | null {
  // dummy নোড ব্যবহার করি যেন head নিজেই ডিলিট হলেও (যেমন n === L) আলাদা if না লাগে
  const dummy = new ListNode(0, head);
  // দুটি পয়েন্টারই dummy থেকে শুরু করি
  let slow: ListNode = dummy;
  let fast: ListNode = dummy;

  // প্রথমে fast-কে n ধাপ এগিয়ে দিই, যেন slow ও fast-এর মধ্যে সবসময় n ঘরের ব্যবধান থাকে
  for (let i: number = 0; i < n; i++) {
    fast = fast.next!;
  }

  // এবার দুজনকে সমান গতিতে এগোই যতক্ষণ না fast একদম শেষ নোডে (fast.next === null) পৌঁছায়।
  // এতে slow পৌঁছাবে শেষ থেকে (n + 1)-তম নোডে, অর্থাৎ ডিলিট করার নোডের ঠিক আগে!
  while (fast.next !== null) {
    slow = slow.next!;
    fast = fast.next;
  }

  // টার্গেট নোড (slow.next)-কে বাইপাস করে পরের নোডের সাথে যুক্ত করে দিই
  slow.next = slow.next!.next;

  // dummy.next-ই নতুন লিস্টের আসল head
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
  console.log("--- LeetCode 19: Remove Nth Node From End of List ---\n");

  assertEqual(toArray(removeNthFromEnd(fromArray([1, 2, 3, 4, 5]), 2)), [1, 2, 3, 5], "Remove 2nd from end");
  assertEqual(toArray(removeNthFromEnd(fromArray([1]), 1)), [], "Single node removed");
  assertEqual(toArray(removeNthFromEnd(fromArray([1, 2]), 1)), [1], "Remove tail");
  assertEqual(toArray(removeNthFromEnd(fromArray([1, 2]), 2)), [2], "Remove head");
  assertEqual(toArray(removeNthFromEndTwoPass(fromArray([1, 2, 3, 4, 5]), 2)), [1, 2, 3, 5], "Two-pass sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
