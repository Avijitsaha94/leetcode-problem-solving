/**
 * 82. Remove Duplicates from Sorted List II
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force / Extra Space - O(n) time, O(n) space):
 *    প্রথম পাসে একটি Hash Map-এ প্রতিটি মানের ফ্রিকোয়েন্সি গুনে রাখি। দ্বিতীয় পাসে
 *    যেসব মানের ফ্রিকোয়েন্সি ঠিক `1`, শুধু সেগুলো নিয়ে নতুন একটি লিস্ট বানাই।
 *    সমস্যা (Bottleneck): লিংকড লিস্টের ক্ষেত্রে অতিরিক্ত O(n) Map স্পেস ব্যবহার না করেই
 *    সর্টেড থাকার সুবিধা নিয়ে O(1) স্পেসে পয়েন্টার রিওয়্যার করা সম্ভব!
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - Dummy Head + Predecessor - O(n) time, O(1) space):
 *    - যেহেতু `head` নিজেই ডুপ্লিকেট হয়ে বাদ পড়তে পারে, তাই `head`-এর আগে একটি `dummy` নোড বসাই।
 *    - `prev` সবসময় শেষ নিশ্চিত হওয়া ইউনিক নোডে থাকবে, আর `curr` সামনে এগোবে।
 *    - যদি `curr.val === curr.next.val` হয়, তাহলে পুরো ডুপ্লিকেট গ্রুপটা স্কিপ করে
 *      `prev.next = curr.next` করে দিই (কিন্তু `prev` সামনে বাড়াব না, কারণ পরের গ্রুপটাও
 *      ডুপ্লিকেট হতে পারে!)।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): [1, 1, 2, 2, 3]
 *    - dummy -> 1 -> 1 -> 2 -> 2 -> 3, prev = dummy, curr = 1
 *    - 1 == 1: ডুপ্লিকেট! curr যায় দ্বিতীয় 1-এ, prev.next = 2, curr = 2 (prev এখনো dummy!)
 *    - 2 == 2: ডুপ্লিকেট! curr যায় দ্বিতীয় 2-এ, prev.next = 3, curr = 3
 *    - 3 ইউনিক: prev = 3, curr = null -> return dummy.next ([3])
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

// --- পদ্ধতি ১: Brute Force / Extra Space (সহজ চিন্তা বোঝার জন্য) ---
function deleteDuplicatesExtraSpace(head: ListNode | null): ListNode | null {
  const counts = new Map<number, number>();
  let curr: ListNode | null = head;
  while (curr !== null) {
    counts.set(curr.val, (counts.get(curr.val) || 0) + 1);
    curr = curr.next;
  }

  const dummy = new ListNode(0);
  let tail: ListNode = dummy;
  curr = head;
  while (curr !== null) {
    if (counts.get(curr.val) === 1) {
      tail.next = new ListNode(curr.val);
      tail = tail.next;
    }
    curr = curr.next;
  }
  return dummy.next;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function deleteDuplicates(head: ListNode | null): ListNode | null {
  // head নিজেও ডুপ্লিকেট হয়ে মুছে যেতে পারে, তাই dummy নোড নিলে এজ-কেস সামলানো সহজ হয়
  const dummy = new ListNode(0, head);
  // prev সবসময় সর্বশেষ নিশ্চিত ইউনিক নোডকে নির্দেশ করে
  let prev: ListNode = dummy;
  let curr: ListNode | null = head;

  while (curr !== null) {
    // পরের নোডের মান সমান হলে বুঝতে হবে একটি ডুপ্লিকেট গ্রুপ শুরু হয়েছে
    if (curr.next !== null && curr.val === curr.next.val) {
      // এই ডুপ্লিকেট মানের শেষ নোড পর্যন্ত এগিয়ে যাই
      while (curr.next !== null && curr.val === curr.next.val) {
        curr = curr.next;
      }
      // পুরো ডুপ্লিকেট গ্রুপকে বাইপাস করে দিই;
      // গুরুত্বপূর্ণ: এখানে prev সামনে বাড়াব না, কারণ curr.next-ও আরেকটি ডুপ্লিকেট গ্রুপ হতে পারে!
      prev.next = curr.next;
    } else {
      // curr-এর মান ইউনিক, তাই নিশ্চিন্তে prev-কে সামনে এগিয়ে নিই
      prev = prev.next!;
    }

    // পরের নোডে যাই
    curr = curr.next;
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
  console.log("--- LeetCode 82: Remove Duplicates from Sorted List II ---\n");

  assertEqual(
    toArray(deleteDuplicates(fromArray([1, 2, 3, 3, 4, 4, 5]))),
    [1, 2, 5],
    "Test 1: [1,2,3,3,4,4,5]"
  );
  assertEqual(
    toArray(deleteDuplicates(fromArray([1, 1, 1, 2, 3]))),
    [2, 3],
    "Test 2: [1,1,1,2,3]"
  );
  assertEqual(
    toArray(deleteDuplicates(fromArray([1, 1, 2, 2, 3]))),
    [3],
    "Test 3 (consecutive duplicate groups)"
  );
  assertEqual(
    toArray(deleteDuplicates(fromArray([1, 1, 2, 2]))),
    [],
    "Test 4 (all duplicates)"
  );
  assertEqual(
    toArray(deleteDuplicates(fromArray([]))),
    [],
    "Test 5 (empty)"
  );
  assertEqual(
    toArray(deleteDuplicatesExtraSpace(fromArray([1, 2, 3, 3, 4, 4, 5]))),
    [1, 2, 5],
    "Extra space sanity"
  );
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
