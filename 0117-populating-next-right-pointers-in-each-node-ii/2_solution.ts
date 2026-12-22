/**
 * 117. Populating Next Right Pointers in Each Node II
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force - O(n) time, O(n) space):
 *    BFS (Queue) দিয়ে লেভেল বাই লেভেল ট্রাভার্স করি। প্রতিটি লেভেলে যে কয়টি
 *    নোড আছে, লুপ চালিয়ে প্রতিটি নোডের `next`-কে তার পরের নোডের দিকে
 *    পয়েন্ট করিয়ে দিই (শেষ নোডের `next` হবে `null`)।
 *    সমস্যা (Bottleneck): Queue ব্যবহার করায় অতিরিক্ত O(n) মেমোরি খরচ হচ্ছে।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - Dummy Head Linked List, O(n) time, O(1) space):
 *    উপরের লেভেলগুলো যেহেতু ইতিমধ্যেই `.next` দিয়ে একটি Linked List-এর মতো
 *    জুড়ে গেছে, তাই Queue ছাড়াই আমরা `.next` ধরে পুরো লেভেলে হাঁটতে পারি!
 *    বর্তমান লেভেলে হাঁটার সময় একটি `dummy` নোড ব্যবহার করে পরের লেভেলের সব
 *    চাইল্ড (`left`, `right`) গুলোকে `tail.next` দিয়ে জুড়ে দিই।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): [1, 2, 3, 4, 5, null, 7]
 *    - লেভেল ০ (levelStart = 1): dummy -> 2 -> 3, এরপর levelStart = 2
 *    - লেভেল ১ (levelStart = 2): 2 দেয় 4, 5; 3 দেয় 7 => dummy -> 4 -> 5 -> 7
 *    - লেভেল ২ (levelStart = 4): কোনো চাইল্ড নেই => dummy.next = null -> শেষ!
 * ============================================================================
 */

class _Node {
  val: number;
  left: _Node | null;
  right: _Node | null;
  next: _Node | null;

  constructor(val?: number, left?: _Node | null, right?: _Node | null, next?: _Node | null) {
    this.val = val === undefined ? 0 : val;
    this.left = left === undefined ? null : left;
    this.right = right === undefined ? null : right;
    this.next = next === undefined ? null : next;
  }
}

// --- পদ্ধতি ১: Brute Force (সহজ চিন্তা বোঝার জন্য - BFS Queue) ---
function connectBruteForce(root: _Node | null): _Node | null {
  if (root === null) return null;

  const queue: _Node[] = [root];

  while (queue.length > 0) {
    const levelSize: number = queue.length;
    for (let i: number = 0; i < levelSize; i++) {
      const node = queue.shift()!;
      // লেভেলের শেষ নোড ছাড়া বাকিগুলোর next হবে Queue-এর পরের নোড
      if (i < levelSize - 1) {
        node.next = queue[0];
      }
      if (node.left !== null) queue.push(node.left);
      if (node.right !== null) queue.push(node.right);
    }
  }

  return root;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function connect(root: _Node | null): _Node | null {
  // প্রতিটি লেভেলের প্রথম নোড ধরে রাখার জন্য পয়েন্টার
  let levelStart: _Node | null = root;

  // যতক্ষণ নিচে আরও লেভেল বাকি আছে ততক্ষণ লুপ চলবে
  while (levelStart != null) {
    // পরের লেভেলকে একটি Linked List হিসেবে গাঁথার জন্য dummy head;
    // এটি ব্যবহার করলে পরের লেভেলের প্রথম নোড কোনটি (left না right) তা নিয়ে আলাদা if-else লাগে না
    const dummy = new _Node(0);
    // পরের লেভেলের লিস্টের শেষ প্রান্তে নতুন নোড যোগ করার জন্য tail পয়েন্টার
    let tail: _Node = dummy;
    // বর্তমান লেভেলে বাম থেকে ডানে হাঁটার জন্য কারেন্ট পয়েন্টার
    let curr: _Node | null = levelStart;

    // বর্তমান লেভেলের প্রতিটি নোডের চাইল্ডগুলোকে পরের লেভেলের লিস্টে জুড়ে দিই
    while (curr != null) {
      if (curr.left != null) {
        tail.next = curr.left;
        tail = tail.next;
      }
      if (curr.right != null) {
        tail.next = curr.right;
        tail = tail.next;
      }
      // বর্তমান লেভেলে আগে থেকেই .next সেট করা আছে, তাই সেটি ধরেই ডানে যাই
      curr = curr.next;
    }

    // dummy.next-ই হলো পরের লেভেলের একদম বামের প্রথম নোড (চাইল্ড না থাকলে null হয়ে লুপ থামবে)
    levelStart = dummy.next ?? null;
  }

  return root;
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

function serializeNextLevels(root: _Node | null): (number | string)[] {
  const res: (number | string)[] = [];
  let levelStart: _Node | null = root;

  while (levelStart !== null) {
    let curr: _Node | null = levelStart;
    let nextLevel: _Node | null = null;

    while (curr !== null) {
      res.push(curr.val);
      if (!nextLevel) {
        nextLevel = curr.left ?? curr.right;
      }
      curr = curr.next;
    }
    res.push("#");
    levelStart = nextLevel;
  }

  return res;
}

function runTests(): void {
  console.log("--- LeetCode 117: Populating Next Right Pointers II ---\n");

  // Test 1: [1, 2, 3, 4, 5, null, 7]
  const t1 = new _Node(
    1,
    new _Node(2, new _Node(4), new _Node(5)),
    new _Node(3, null, new _Node(7))
  );
  connect(t1);
  assertEqual(serializeNextLevels(t1), [1, "#", 2, 3, "#", 4, 5, 7, "#"], "Standard tree");

  // Test 2: Empty tree
  assertEqual(connect(null), null, "Empty tree (null)");

  // Brute force sanity check
  const t3 = new _Node(
    1,
    new _Node(2, new _Node(4), new _Node(5)),
    new _Node(3, null, new _Node(7))
  );
  connectBruteForce(t3);
  assertEqual(serializeNextLevels(t3), [1, "#", 2, 3, "#", 4, 5, 7, "#"], "Brute force sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
