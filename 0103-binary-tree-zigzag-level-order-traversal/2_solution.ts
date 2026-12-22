/**
 * 103. Binary Tree Zigzag Level Order Traversal
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Naive BFS + Reverse - O(n) time, O(n) space):
 *    সাধারণ BFS দিয়ে প্রতিটি লেভেল বাম থেকে ডানে সংগ্রহ করি, আর প্রতি বিজোড়
 *    লেভেলের অ্যারেটিকে শেষে `.reverse()` করে উল্টে দিই।
 *    সমস্যা (Bottleneck): বিজোড় লেভেলগুলোর জন্য অতিরিক্ত রিভার্স পাস চালাতে হয়।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - O(n) time, O(n) space):
 *    আমরা আগে থেকেই প্রতিটি লেভেলের সাইজ (`levelSize`) জানি! তাই `new Array(levelSize)`
 *    বানিয়ে `leftToRight` ফ্ল্যাগ অনুযায়ী মানটি সরাসরি `i` (বাম থেকে ডান) অথবা
 *    `levelSize - 1 - i` (ডান থেকে বাম) ইনডেক্সে বসিয়ে দিই। এতে কোনো
 *    `.reverse()` ছাড়াই O(1)-এ সঠিক পজিশনে মান বসে যায়!
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): [3, 9, 20, null, null, 15, 7]
 *    - লেভেল ০ (leftToRight = true):  [3] -> ফ্ল্যাগ উল্টে false
 *    - লেভেল ১ (leftToRight = false): i=0 (9) -> idx 1, i=1 (20) -> idx 0 -> [20, 9]
 *    - লেভেল ২ (leftToRight = true):  [15, 7]
 *    - ফলাফল: [[3], [20, 9], [15, 7]]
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

// --- পদ্ধতি ১: Naive BFS (প্রতি জোড়-বিজোড় ধাপে .reverse() ব্যবহার করে) ---
function zigzagLevelOrderNaive(root: TreeNode | null): number[][] {
  if (root === null) return [];
  const result: number[][] = [];
  const queue: TreeNode[] = [root];
  let head: number = 0;
  let leftToRight: boolean = true;

  while (head < queue.length) {
    const levelSize: number = queue.length - head;
    const currentLevel: number[] = [];
    for (let i: number = 0; i < levelSize; i++) {
      const node: TreeNode = queue[head++];
      currentLevel.push(node.val);
      if (node.left !== null) queue.push(node.left);
      if (node.right !== null) queue.push(node.right);
    }
    if (!leftToRight) currentLevel.reverse();
    result.push(currentLevel);
    leftToRight = !leftToRight;
  }
  return result;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function zigzagLevelOrder(root: TreeNode | null): number[][] {
  // ট্রি খালি হলে ফাঁকা অ্যারে রিটার্ন করি
  if (root === null) return [];

  const result: number[][] = [];
  const queue: TreeNode[] = [root];

  // shift()-এর O(n) খরচ এড়াতে head ইনডেক্স পয়েন্টার ব্যবহার করি
  let head: number = 0;

  // প্রথম লেভেল বাম থেকে ডানে (true), পরেরটি ডান থেকে বামে (false) — এভাবে পালাক্রমে চলবে
  let leftToRight: boolean = true;

  while (head < queue.length) {
    const levelSize: number = queue.length - head;

    // লেভেলের সাইজ আগে থেকেই জানা থাকায় আগেভাগে নির্দিষ্ট সাইজের অ্যারে তৈরি করি,
    // যাতে ডান থেকে বামে বসানোর সময়ও সরাসরি ইনডেক্স দিয়ে মান রাখা যায়
    const currentLevel: number[] = new Array<number>(levelSize);

    for (let i: number = 0; i < levelSize; i++) {
      const node: TreeNode = queue[head++];

      // দিক অনুযায়ী সরাসরি আসল ইনডেক্স হিসাব করি (কোনো .reverse() লাগবে না)
      const insertIndex: number = leftToRight ? i : levelSize - 1 - i;
      currentLevel[insertIndex] = node.val;

      // কিউতে সন্তানদের সবসময় বাম থেকে ডানেই রাখি, শুধু অ্যারেতে বসানোর দিক বদলাই
      if (node.left !== null) queue.push(node.left);
      if (node.right !== null) queue.push(node.right);
    }

    result.push(currentLevel);

    // পরের লেভেলের জন্য দিক উল্টে দিই
    leftToRight = !leftToRight;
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
  console.log("--- LeetCode 103: Binary Tree Zigzag Level Order Traversal ---\n");

  const t1 = new TreeNode(
    3,
    new TreeNode(9),
    new TreeNode(20, new TreeNode(15), new TreeNode(7))
  );
  assertEqual(zigzagLevelOrder(t1), [[3], [20, 9], [15, 7]], "Standard zigzag");

  const t2 = new TreeNode(1);
  assertEqual(zigzagLevelOrder(t2), [[1]], "Single node");

  assertEqual(zigzagLevelOrder(null), [], "Empty tree");

  const t4 = new TreeNode(
    1,
    new TreeNode(2, new TreeNode(4), null),
    new TreeNode(3, null, new TreeNode(5))
  );
  assertEqual(zigzagLevelOrder(t4), [[1], [3, 2], [4, 5]], "3-level zigzag");
  assertEqual(zigzagLevelOrderNaive(t1), [[3], [20, 9], [15, 7]], "Naive BFS+reverse sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
