/**
 * 138. Copy List with Random Pointer
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force - O(n^2) time, O(1) extra space):
 *    প্রথমে শুধু `next` পয়েন্টার ধরে পুরো লিস্টের একটি সাধারণ কপি বানাই।
 *    এরপর প্রতিটি নোডের `random` পয়েন্টার সেট করার জন্য মূল লিস্টের `head`
 *    থেকে গুনে দেখি `curr.random` কত নম্বর ইনডেক্সে আছে, তারপর কপি করা লিস্টের
 *    `head` থেকে ঠিক তত ধাপ এগিয়ে সেই নোডে `random` যুক্ত করি।
 *    সমস্যা (Bottleneck): প্রতিটি নোডের `random` খুঁজতে পুরো লিস্ট বারবার
 *    স্ক্যান করতে হচ্ছে, ফলে সময় লাগে O(n^2)।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - O(n) time, O(n) space):
 *    বারবার হেড থেকে গুনে খোঁজার বদলে আমরা একটি Hash Map ব্যবহার করব!
 *    `Original Node -> Cloned Node` ম্যাপিং রাখলে, প্রথম পাসে শুধু নতুন নোড
 *    তৈরি করে ম্যাপে রাখব এবং দ্বিতীয় পাসে O(1) সময়ে `next` ও `random`
 *    দুটো পয়েন্টারই সরাসরি জুড়ে দিতে পারব।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): [7(rand->null), 13(rand->7)]
 *    - Pass 1: cloneMap = { n0(7) -> c0(7), n1(13) -> c1(13) }
 *    - Pass 2:
 *      - curr = n0: c0.next = c1, c0.random = null
 *      - curr = n1: c1.next = null, c1.random = cloneMap.get(n0) = c0
 *    - Return cloneMap.get(n0) -> c0
 * ============================================================================
 */

class _Node {
  val: number;
  next: _Node | null;
  random: _Node | null;
  constructor(val?: number, next?: _Node | null, random?: _Node | null) {
    this.val = val === undefined ? 0 : val;
    this.next = next === undefined ? null : next;
    this.random = random === undefined ? null : random;
  }
}

// --- পদ্ধতি ১: Brute Force (সহজ চিন্তা বোঝার জন্য) ---
function copyRandomListBruteForce(head: _Node | null): _Node | null {
  if (head === null) return null;

  // প্রথমে শুধু next পয়েন্টার ধরে একটি সরল কপি তৈরি করি
  const dummy = new _Node(0);
  let copyCurr = dummy;
  let origCurr: _Node | null = head;
  while (origCurr !== null) {
    copyCurr.next = new _Node(origCurr.val);
    copyCurr = copyCurr.next;
    origCurr = origCurr.next;
  }

  // এবার প্রতিটি নোডের random পয়েন্টার ইনডেক্স গুনে সেট করি
  origCurr = head;
  let cloneNode: _Node | null = dummy.next;
  while (origCurr !== null && cloneNode !== null) {
    if (origCurr.random !== null) {
      // মূল লিস্টে head থেকে কত ধাপ দূরে random নোডটি আছে তা গুনি
      let steps = 0;
      let scout: _Node | null = head;
      while (scout !== null && scout !== origCurr.random) {
        scout = scout.next;
        steps++;
      }
      // কপি লিস্টেও head থেকে ঠিক তত ধাপ এগিয়ে random জুড়ে দিই
      let target: _Node | null = dummy.next;
      while (steps > 0 && target !== null) {
        target = target.next;
        steps--;
      }
      cloneNode.random = target;
    }
    origCurr = origCurr.next;
    cloneNode = cloneNode.next;
  }

  return dummy.next;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function copyRandomList(head: _Node | null): _Node | null {
  // লিস্ট খালি হলে কপিও null হবে; এই গার্ডটি না দিলে পরে null অ্যাক্সেসে এরর হবে
  if (head === null) return null;

  // মূল নোডের রেফারেন্স থেকে তার কপি নোডের রেফারেন্স O(1) সময়ে পেতে Map ব্যবহার করি
  const cloneMap = new Map<_Node, _Node>();

  // Pass 1: আগে সব নোডের শুধু মান (val) নিয়ে আলাদা কপি তৈরি করে ম্যাপে রাখি।
  // কেন আগে সব তৈরি করি? কারণ পরের ধাপে কোনো নোডের random সামনের বা পেছনের যেকোনো নোডকে নির্দেশ করতে পারে।
  let curr: _Node | null = head;
  while (curr !== null) {
    cloneMap.set(curr, new _Node(curr.val));
    curr = curr.next;
  }

  // Pass 2: সব কপি নোড তৈরি হয়ে যাওয়ায় এখন নিশ্চিন্তে next ও random পয়েন্টার জোড়া দিই
  curr = head;
  while (curr !== null) {
    // ম্যাপ থেকে বর্তমান মূল নোডের বিপরীতে তৈরি কপি নোডটি নিই
    const clone = cloneMap.get(curr)!;

    // মূল নোডের next থাকলে তার কপি নোড, আর null হলে null বসাই (যাতে নতুন লিস্টে পুরনো লিস্টের রেফারেন্স না ঢুকে যায়)
    clone.next = curr.next ? cloneMap.get(curr.next)! : null;

    // একইভাবে random পয়েন্টারটিও কপি নোডের সাথেই যুক্ত করি
    clone.random = curr.random ? cloneMap.get(curr.random)! : null;

    // পরের নোডে এগিয়ে যাই
    curr = curr.next;
  }

  // মূল head-এর বিপরীতে তৈরি কপি head-ই নতুন লিস্টের শুরু
  return cloneMap.get(head)!;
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

function runTests(): void {
  console.log("--- LeetCode 138: Copy List with Random Pointer ---\n");

  // Build Test 1: [[7,null],[13,0],[11,4],[10,2],[1,0]]
  const n0 = new _Node(7);
  const n1 = new _Node(13);
  const n2 = new _Node(11);
  const n3 = new _Node(10);
  const n4 = new _Node(1);
  n0.next = n1; n1.next = n2; n2.next = n3; n3.next = n4;
  n1.random = n0; n2.random = n4; n3.random = n2; n4.random = n0;

  const cloned = copyRandomList(n0);
  assertEqual(cloned?.val, 7, "Test 1 Head Val");
  assertEqual(cloned !== n0, true, "Test 1 Is Deep Copy (different ref)");
  assertEqual(cloned?.next?.random?.val, 7, "Test 1 Node1 Random Val");
  assertEqual(cloned?.next?.random !== n0, true, "Test 1 Node1 Random is different ref");

  // Test 2: Empty list
  assertEqual(copyRandomList(null), null, "Test 2 Empty list");

  // Brute force sanity
  const bfCloned = copyRandomListBruteForce(n0);
  assertEqual(bfCloned?.next?.random?.val, 7, "Brute force sanity");
  assertEqual(bfCloned !== n0, true, "Brute force deep copy check");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
