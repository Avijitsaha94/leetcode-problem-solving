/**
 * 104. Maximum Depth of Binary Tree
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Iterative BFS Level Counting - O(n) time, O(n) space):
 *    BFS দিয়ে লেভেল বাই লেভেল ট্রাভার্স করে মোট কয়টি লেভেল আছে তা গুনে ফেলি।
 *    সমস্যা (Bottleneck): বড় বা প্রশস্ত ট্রিতে কিউ-তে O(n) নোড ধরে রাখতে হয়,
 *    অথচ ব্যালেন্সড ট্রিতে রিকার্সিভ DFS মাত্র O(log n) কল-স্ট্যাক নেয়।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - O(n) time, O(h) space):
 *    কোনো নোডের সর্বোচ্চ গভীরতা (Maximum Depth) হলো তার বাম ও ডান সাব-ট্রির
 *    গভীরতার মধ্যে যেটি বড় তার সাথে ১ যোগফল (`1 + max(left, right)`)।
 *    সাব-ট্রি ফাঁকা (`null`) হলে গভীরতা ০ — এটাই আমাদের Base Case।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): [3, 9, 20, null, null, 15, 7]
 *    - maxDepth(9)  = 1 + max(0, 0) = 1
 *    - maxDepth(15) = 1, maxDepth(7) = 1 -> maxDepth(20) = 1 + max(1, 1) = 2
 *    - maxDepth(3)  = 1 + max(1, 2) = 3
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

// --- পদ্ধতি ১: Iterative BFS (লেভেল গুনে গভীরতা বের করা) ---
function maxDepthBFS(root: TreeNode | null): number {
  if (root === null) return 0;
  const queue: TreeNode[] = [root];
  let head: number = 0;
  let depth: number = 0;

  while (head < queue.length) {
    const levelSize: number = queue.length - head;
    for (let i: number = 0; i < levelSize; i++) {
      const node: TreeNode = queue[head++];
      if (node.left !== null) queue.push(node.left);
      if (node.right !== null) queue.push(node.right);
    }
    depth++;
  }
  return depth;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function maxDepth(root: TreeNode | null): number {
  // Base case: ফাঁকা সাব-ট্রির কোনো নোড নেই, তাই তার গভীরতা ০
  if (root === null) return 0;

  // বর্তমান নোডের গভীরতা = ১ (নিজের জন্য) + বাম ও ডান সাব-ট্রির মধ্যে যেটি বেশি গভীর
  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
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
  console.log("--- LeetCode 104: Maximum Depth of Binary Tree ---\n");

  const t1 = new TreeNode(
    3,
    new TreeNode(9),
    new TreeNode(20, new TreeNode(15), new TreeNode(7))
  );
  assertEqual(maxDepth(t1), 3, "Standard tree");

  const t2 = new TreeNode(1, null, new TreeNode(2));
  assertEqual(maxDepth(t2), 2, "Right-skewed 2 nodes");

  assertEqual(maxDepth(null), 0, "Empty tree");
  assertEqual(maxDepth(new TreeNode(42)), 1, "Single node");
  assertEqual(maxDepthBFS(t1), 3, "BFS alternative sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
