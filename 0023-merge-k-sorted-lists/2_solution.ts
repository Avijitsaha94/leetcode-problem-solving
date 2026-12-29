/**
 * 23. Merge k Sorted Lists
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Sequential O(N * k) -> Iterative Divide & Conquer O(N log k))
 * ============================================================================
 * ১. সাধারণ চিন্তা (একের পর এক মার্জ - O(N * k) time):
 *    `L0` এর সাথে `L1` মার্জ করি, তারপর সেই বড় লিস্টের সাথে `L2`, তারপর `L3`...
 *    সমস্যা (Bottleneck): প্রথম লিস্টের নোডগুলো প্রতি রাউন্ডে বারবার স্ক্যান হয়,
 *    তাই `k` বড় হলে সময় লাগে O(N * k)!
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - টুর্নামেন্ট ব্র্যাকেট / Divide & Conquer):
 *    একের পর এক না করে **জোড়ায় জোড়ায় (Pairwise)** মার্জ করি (`interval = 1, 2, 4, ...`)!
 *    - রাউন্ড ১ (`interval=1`): `(L0, L1) -> L0`, `(L2, L3) -> L2`, ...
 *    - রাউন্ড ২ (`interval=2`): `(L0, L2) -> L0`, `(L4, L6) -> L4`, ...
 *    প্রতিটি রাউন্ডে লিস্টের সংখ্যা অর্ধেক হয় -> মোট `log k` রাউন্ড, আর প্রতি রাউন্ডে
 *    সব নোড ঠিক একবার ভিজিট হয় -> **O(N log k)** সময় ও **O(1)** অতিরিক্ত স্পেস!
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): [[1,4,5], [1,3,4], [2,6]]
 *    - interval=1: merge(lists[0], lists[1]) -> lists[0]=[1,1,3,4,4,5]; lists[2]=[2,6]
 *    - interval=2: merge(lists[0], lists[2]) -> lists[0]=[1,1,2,3,4,4,5,6]!
 *
 * Time Complexity:  O(N log k) - যেখানে N = মোট নোড সংখ্যা, k = লিস্টের সংখ্যা।
 * Space Complexity: O(1)       - ইটারেটিভ হওয়ায় আলাদা Heap বা রিকার্সন স্ট্যাক লাগে না!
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

// হেল্পার: দুটি সাজানো লিঙ্কড লিস্টকে O(1) স্পেসে মার্জ করে (LeetCode 21)
function mergeTwoLists(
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

  // বাকি থাকা অংশ সরাসরি শেষে জুড়ে দিই
  tail.next = l1 !== null ? l1 : l2;

  return dummy.next;
}

// --- পদ্ধতি ১: একে একে (Sequential) মার্জ (O(N * k) time) ---
function mergeKListsSequential(lists: Array<ListNode | null>): ListNode | null {
  if (lists.length === 0) return null;
  let merged: ListNode | null = lists[0];
  for (let i: number = 1; i < lists.length; i++) {
    merged = mergeTwoLists(merged, lists[i]);
  }
  return merged;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function mergeKLists(lists: Array<ListNode | null>): ListNode | null {
  // এজ কেস: লিস্ট অ্যারে খালি হলে সরাসরি null রিটার্ন করি
  if (lists.length === 0) return null;

  // interval = বর্তমান রাউন্ডে কোন দুটি লিস্ট জোড়া হবে তার দূরত্ব (1, 2, 4, 8...)
  let interval: number = 1;

  // interval >= lists.length হলে সব লিস্ট lists[0]-এ মার্জ হয়ে গেছে
  while (interval < lists.length) {
    // প্রতিটি জোড়া (i, i + interval) মার্জ করে ফলাফল lists[i]-তে রেখে দিই
    for (let i: number = 0; i + interval < lists.length; i += interval * 2) {
      lists[i] = mergeTwoLists(lists[i], lists[i + interval]);
    }
    // পরের রাউন্ডে লিস্ট সংখ্যা অর্ধেক হয়ে যায়, তাই দূরত্ব দ্বিগুণ করি
    interval *= 2;
  }

  // সবগুলো লিস্ট মার্জ হয়ে এখন lists[0]-তেই আছে
  return lists[0];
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
  console.log("--- LeetCode 23: Merge k Sorted Lists ---\n");

  const ex1 = [buildList([1, 4, 5]), buildList([1, 3, 4]), buildList([2, 6])];
  assertEqual(
    toArray(mergeKLists(ex1)),
    [1, 1, 2, 3, 4, 4, 5, 6],
    "Example 1 (Pairwise D&C)"
  );

  const ex1Seq = [buildList([1, 4, 5]), buildList([1, 3, 4]), buildList([2, 6])];
  assertEqual(
    toArray(mergeKListsSequential(ex1Seq)),
    [1, 1, 2, 3, 4, 4, 5, 6],
    "Sequential sanity"
  );

  assertEqual(toArray(mergeKLists([])), [], "Example 2 (Empty lists array)");
  assertEqual(toArray(mergeKLists([null])), [], "Example 3 (Array with single null list)");
  assertEqual(
    toArray(mergeKLists([null, buildList([-1, 0]), null, buildList([2])])),
    [-1, 0, 2],
    "Mixed empty and non-empty lists"
  );
}

runTests();

export {}; // ফাইলটিকে আলাদা TypeScript মডিউল হিসেবে রাখে, যাতে অন্য ফাইলের সাথে নাম কনফ্লিক্ট না হয়
