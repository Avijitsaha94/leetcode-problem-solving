/**
 * 102. Binary Tree Level Order Traversal
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Naive BFS with shift() - O(n^2) worst-case time, O(n) space):
 *    BFS করার সময় জাভাস্ক্রিপ্টের `queue.shift()` ব্যবহার করলে প্রতিবার সামনের
 *    এলিমেন্ট সরাতে বাকি সব এলিমেন্ট বামে শিফট করতে হয় (O(n) সময়), ফলে বড়
 *    ট্রিতে মোট সময় O(n^2) হয়ে যেতে পারে।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - O(n) time, O(n) space):
 *    `queue.shift()` না করে আমরা একটি `head` ইনডেক্স পয়েন্টার রাখব! প্রতিবার
 *    `queue[head++]` দিয়ে O(1) সময়ে নোড বের করব। প্রতিটি লেভেলের শুরুতে
 *    `levelSize = queue.length - head` মেপে নিলে ঠিক ওই লেভেলের নোডগুলোই একসাথে
 *    প্রসেস করা যায়, আর তাদের সন্তানরা পরের লেভেলের জন্য কিউতে জমা হয়।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): [3, 9, 20, null, null, 15, 7]
 *    - শুরু: queue = [3], head = 0 -> levelSize = 1 -> currentLevel = [3], push 9, 20
 *    - ধাপ ২: queue = [3, 9, 20], head = 1 -> levelSize = 2 -> currentLevel = [9, 20], push 15, 7
 *    - ধাপ ৩: queue = [3, 9, 20, 15, 7], head = 3 -> levelSize = 2 -> currentLevel = [15, 7]
 *    - ফলাফল: [[3], [9, 20], [15, 7]]
 * ============================================================================
 */

class TreeNode {
  val: number;
  left: TreeNode | null;
  right: TreeNode | null;
  constructor(val?: number, left?: TreeNode | null, right?: TreeNode | null) {
    this.val = val === undefined ? 0 : val;
    this.left = left === undefined ? null : left;
    this.right = right === undefined ? null : right;
  }
}

// --- পদ্ধতি ১: Naive BFS (shift() ব্যবহার করে) ---
function levelOrderNaive(root: TreeNode | null): number[][] {
  if (root === null) return [];
  const result: number[][] = [];
  const queue: TreeNode[] = [root];

  while (queue.length > 0) {
    const levelSize: number = queue.length;
    const currentLevel: number[] = [];
    for (let i: number = 0; i < levelSize; i++) {
      // shift() প্রতিটি কলে O(n) সময় নেয়
      const node: TreeNode = queue.shift()!;
      currentLevel.push(node.val);
      if (node.left !== null) queue.push(node.left);
      if (node.right !== null) queue.push(node.right);
    }
    result.push(currentLevel);
  }
  return result;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function levelOrder(root: TreeNode | null): number[][] {
  // ট্রি খালি হলে ফাঁকা অ্যারে রিটার্ন করি
  if (root === null) return [];

  const result: number[][] = [];
  const queue: TreeNode[] = [root];

  // ইনডেক্স পয়েন্টার `head` ব্যবহার করলে `shift()`-এর O(n) খরচ ছাড়াই O(1)-এ ডিকিউ করা যায়
  let head: number = 0;

  // কিউতে প্রসেস করার মতো নোড থাকা পর্যন্ত লুপ চলবে
  while (head < queue.length) {
    // এই মুহূর্তে কিউতে থাকা ঠিক এতগুলো নোডই বর্তমান লেভেলের অংশ
    const levelSize: number = queue.length - head;
    const currentLevel: number[] = [];

    // শুধুমাত্র বর্তমান লেভেলের `levelSize` সংখ্যক নোড প্রসেস করি
    for (let i: number = 0; i < levelSize; i++) {
      const node: TreeNode = queue[head++];
      currentLevel.push(node.val);

      // পরের লেভেলের জন্য বাম ও ডান সন্তান (যদি থাকে) কিউতে যোগ করি
      if (node.left !== null) queue.push(node.left);
      if (node.right !== null) queue.push(node.right);
    }

    // বর্তমান লেভেলের সব মান চূড়ান্ত রেজাল্টে যোগ করি
    result.push(currentLevel);
  }

  return result;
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
  console.log("--- LeetCode 102: Binary Tree Level Order Traversal ---\n");

  const t1 = new TreeNode(
    3,
    new TreeNode(9),
    new TreeNode(20, new TreeNode(15), new TreeNode(7))
  );
  assertEqual(levelOrder(t1), [[3], [9, 20], [15, 7]], "Standard tree");

  const t2 = new TreeNode(1);
  assertEqual(levelOrder(t2), [[1]], "Single node");

  assertEqual(levelOrder(null), [], "Empty tree");
  assertEqual(levelOrderNaive(t1), [[3], [9, 20], [15, 7]], "Naive BFS sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
