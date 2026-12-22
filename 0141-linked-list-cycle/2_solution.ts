/**
 * 141. Linked List Cycle
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force - O(n) time, O(n) space):
 *    আমরা লিস্টের শুরু থেকে হাঁটব এবং প্রতিটি দেখা নোডের রেফারেন্স একটি
 *    Hash Set-এ সেভ করে রাখব। যদি কোনো নোড আগে থেকেই Set-এ থাকে, তার মানে
 *    আমরা ঘুরে একই জায়গায় ফিরে এসেছি (Cycle আছে)।
 *    সমস্যা (Bottleneck): প্রতিটি নোড সেভ করতে O(n) অতিরিক্ত মেমরি লাগে।
 *    কিন্তু প্রশ্ন বলছে O(1) স্পেসে সমাধান করতে!
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - O(n) time, O(1) space):
 *    Floyd's Cycle Detection (কচ্ছপ ও খরগোশ / Slow & Fast Pointers)!
 *    দুটো পয়েন্টার রাখি: `slow` প্রতি ধাপে ১ ঘর এবং `fast` প্রতি ধাপে ২ ঘর
 *    এগোবে। লিস্টে কোনো সাইকেল না থাকলে `fast` সবার আগে `null`-এ পৌঁছে থেমে
 *    যাবে। আর সাইকেল থাকলে বৃত্তাকার ট্র্যাকে দ্রুতগতির `fast` একসময় অবশ্যই
 *    ধীরগতির `slow`-কে ধরে ফেলবে (দুজনের দেখা হবে)।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): [3, 2, 0, -4], pos = 1 (tail -> 2)
 *    - Start: slow = 3, fast = 3
 *    - Step 1: slow = 2, fast = 0
 *    - Step 2: slow = 0, fast = 2
 *    - Step 3: slow = -4, fast = -4 -> slow === fast! -> return true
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

// --- পদ্ধতি ১: Brute Force (সহজ চিন্তা বোঝার জন্য) ---
function hasCycleBruteForce(head: ListNode | null): boolean {
  // আগে দেখা নোডগুলোর রেফারেন্স জমা রাখার জন্য Set
  const visited = new Set<ListNode>();
  let curr: ListNode | null = head;

  while (curr !== null) {
    // একই নোড দ্বিতীয়বার পেলেই নিশ্চিত যে সাইকেল আছে
    if (visited.has(curr)) {
      return true;
    }
    visited.add(curr);
    curr = curr.next;
  }

  // লিস্টের শেষ (null) পর্যন্ত পৌঁছে গেলে কোনো সাইকেল নেই
  return false;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function hasCycle(head: ListNode | null): boolean {
  // দুটো পয়েন্টারই লিস্টের শুরু থেকে যাত্রা শুরু করবে
  let slow: ListNode | null = head;
  let fast: ListNode | null = head;

  // fast যেন ২ ধাপ লাফ দিতে গিয়ে null pointer error না খায়, তাই fast এবং fast.next দুটোই নন-নাল চেক করি
  while (fast !== null && fast.next !== null) {
    // slow ১ ধাপ এগোয়
    slow = slow!.next;

    // fast ২ ধাপ এগোয় (প্রতি ধাপে এদের দূরত্ব ১ করে কমে বা বাড়ে)
    fast = fast.next.next;

    // সাইকেল থাকলে বৃত্তের ভেতর fast অবশ্যই slow-এর সমান হয়ে যাবে;
    // এই চেকটি মুভ করার পরে করতে হবে কারণ শুরুতে দুজনেই head-এ ছিল
    if (slow === fast) {
      return true;
    }
  }

  // fast যদি লিস্টের শেষে (null) পৌঁছে যায়, তার মানে লিস্টটি খোলা (কোনো সাইকেল নেই)
  return false;
}

// ----------------- Zero-Import Test Runner -----------------
function buildList(values: number[], pos: number): ListNode | null {
  if (values.length === 0) return null;
  const nodes = values.map((v) => new ListNode(v));
  for (let i = 0; i < nodes.length - 1; i++) {
    nodes[i].next = nodes[i + 1];
  }
  if (pos >= 0 && pos < nodes.length) {
    nodes[nodes.length - 1].next = nodes[pos];
  }
  return nodes[0];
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
  console.log("--- LeetCode 141: Linked List Cycle ---\n");

  assertEqual(hasCycle(buildList([3, 2, 0, -4], 1)), true, "Test 1 ([3,2,0,-4], pos=1)");
  assertEqual(hasCycle(buildList([1, 2], 0)), true, "Test 2 ([1,2], pos=0)");
  assertEqual(hasCycle(buildList([1], -1)), false, "Test 3 ([1], pos=-1)");
  assertEqual(hasCycle(buildList([], -1)), false, "Test 4 ([], pos=-1)");
  assertEqual(hasCycleBruteForce(buildList([3, 2, 0, -4], 1)), true, "Brute force sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
