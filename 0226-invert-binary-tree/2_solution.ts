/**
 * 226. Invert Binary Tree
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Iterative BFS / Naive Level Swap - O(n) time, O(n) space):
 *    যেহেতু ট্রির প্রতিটি নোডের বাম ও ডান চাইল্ড অদলবদল করতে হবে, তাই কমপক্ষে
 *    O(n) সময়ে সব নোড ভিজিট করতেই হবে। কিউ (Queue) ব্যবহার করে লেভেল-বাই-লেভেল
 *    ঘুরে প্রতিটি নোডের চাইল্ড অদলবদল করা যায়, তবে এতে কিউয়ের জন্য O(w) বা
 *    সর্বোচ্চ O(n/2) মেমোরি লাগে।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - O(n) time, O(h) space):
 *    রিকার্সিভ DFS ব্যবহার করে টপ-ডাউন (Pre-Order) পদ্ধতিতে প্রতিটি নোডে গিয়ে
 *    তার `left` ও `right` চাইল্ড অদলবদল (swap) করি, এবং তারপর বাম ও ডান
 *    সাবট্রি দুটির জন্যও একই ফাংশন কল করি। এতে ব্যালেন্সড ট্রিতে মাত্র O(log n)
 *    কল-স্ট্যাক স্পেস লাগে এবং কোড হয় একদম ছোট ও পরিষ্কার।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): [4, 2, 7, 1, 3, 6, 9]
 *    - root(4): 2 ও 7 swap -> বামে 7, ডানে 2
 *    - 7-এ গিয়ে: 6 ও 9 swap -> বামে 9, ডানে 6
 *    - 2-এ গিয়ে: 1 ও 3 swap -> বামে 3, ডানে 1
 *    - ফলাফল: [4, 7, 2, 9, 6, 3, 1]
 *
 * Time Complexity:  O(n) - ট্রির প্রতিটি নোড একবার ভিজিট ও সোয়াপ করা হয়।
 * Space Complexity: O(h) - রিকার্সন কল স্ট্যাকের গভীরতা ট্রির উচ্চতা `h`-এর সমান।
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

// --- পদ্ধতি ১: Iterative BFS (Queue ব্যবহার করে বিকল্প পদ্ধতি) ---
function invertTreeIterative(root: TreeNode | null): TreeNode | null {
  if (root === null) return null;

  const queue: TreeNode[] = [root];
  while (queue.length > 0) {
    const node: TreeNode = queue.shift()!;
    const temp: TreeNode | null = node.left;
    node.left = node.right;
    node.right = temp;

    if (node.left !== null) queue.push(node.left);
    if (node.right !== null) queue.push(node.right);
  }
  return root;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function invertTree(root: TreeNode | null): TreeNode | null {
  // বেস কেস: নোড null হলে উল্টানোর কিছু নেই, সরাসরি null রিটার্ন করি
  if (root === null) return null;

  // বর্তমান নোডের বাম ও ডান সাবট্রি-র রেফারেন্স অদলবদল (swap) করি
  const temp: TreeNode | null = root.left;
  root.left = root.right;
  root.right = temp;

  // এবার নতুন বাম ও ডান সাবট্রি-র ভেতরের নোডগুলোকেও একইভাবে রিকার্সিভলি উল্টে দিই
  invertTree(root.left);
  invertTree(root.right);

  // মূল রুট নোডটি রিটার্ন করি
  return root;
}

// ----------------- Zero-Import Test Runner -----------------
function levelOrder(root: TreeNode | null): (number | null)[] {
  if (!root) return [];
  const res: (number | null)[] = [];
  const queue: (TreeNode | null)[] = [root];
  while (queue.length > 0) {
    const node = queue.shift()!;
    if (node) {
      res.push(node.val);
      queue.push(node.left, node.right);
    }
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
  console.log("--- LeetCode 226: Invert Binary Tree ---\n");

  // Test 1: [4, 2, 7, 1, 3, 6, 9]
  const t1 = new TreeNode(
    4,
    new TreeNode(2, new TreeNode(1), new TreeNode(3)),
    new TreeNode(7, new TreeNode(6), new TreeNode(9))
  );
  assertEqual(levelOrder(invertTree(t1)), [4, 7, 2, 9, 6, 3, 1], "Standard 7-node tree");

  // Test 2: [2, 1, 3]
  const t2 = new TreeNode(2, new TreeNode(1), new TreeNode(3));
  assertEqual(levelOrder(invertTree(t2)), [2, 3, 1], "3-node tree [2,1,3]");

  // Test 3: Empty tree
  assertEqual(invertTree(null), null, "Empty tree (null)");

  // Iterative sanity (inverting t2 back to original [2,1,3])
  assertEqual(levelOrder(invertTreeIterative(t2)), [2, 1, 3], "Iterative BFS sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
