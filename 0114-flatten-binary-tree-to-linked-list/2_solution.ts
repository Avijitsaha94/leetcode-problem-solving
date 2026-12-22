/**
 * 114. Flatten Binary Tree to Linked List
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force - O(n) time, O(n) space):
 *    ট্রি-কে Preorder (Root -> Left -> Right) এ ট্রাভার্স করে সব নোড একটি
 *    অ্যারেতে জমা করি। এরপর অ্যারের প্রতিটি নোডের `left = null` এবং `right`
 *    পরের নোডের দিকে পয়েন্ট করিয়ে দিই।
 *    সমস্যা (Bottleneck): অতিরিক্ত O(n) মেমোরি (অ্যারে ও রিকার্সন স্ট্যাক) লাগছে।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - Morris-Style Rewiring, O(n) time, O(1) space):
 *    কোনো অতিরিক্ত মেমোরি ছাড়াই আমরা ইন-প্লেস (in-place) পয়েন্টার বদলাব!
 *    `curr`-এর যদি `left` সাব-ট্রি থাকে, তবে Preorder অনুযায়ী `curr.left`-এর
 *    একদম ডানের শেষ নোড (`predecessor`)-এর পরেই `curr.right` আসার কথা।
 *    তাই `predecessor.right = curr.right` জুড়ে দিয়ে `curr.left`-কে `curr.right`-এ
 *    সরাই এবং `curr.left = null` করে দিই।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): [1, 2, 5, 3, 4, null, 6]
 *    - curr = 1: left = 2, left-এর rightmost = 4 -> 4.right = 5, 1.right = 2, 1.left = null
 *    - curr = 2: left = 3, left-এর rightmost = 3 -> 3.right = 4, 2.right = 3, 2.left = null
 *    - curr = 3, 4, 5, 6: কারো left নেই, তাই শুধু curr = curr.right এগোবে।
 *    - ফলাফল: 1 -> 2 -> 3 -> 4 -> 5 -> 6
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

// --- পদ্ধতি ১: Brute Force (সহজ চিন্তা বোঝার জন্য) ---
function flattenBruteForce(root: TreeNode | null): void {
  if (root === null) return;

  // Preorder ক্রমে সব নোড জমা রাখার জন্য অ্যারে
  const nodes: TreeNode[] = [];

  function preorder(node: TreeNode | null): void {
    if (node === null) return;
    nodes.push(node);
    preorder(node.left);
    preorder(node.right);
  }

  preorder(root);

  // অ্যারের প্রতিটি নোডকে পরের নোডের সাথে right পয়েন্টারে জুড়ে দিই
  for (let i: number = 0; i < nodes.length - 1; i++) {
    nodes[i].left = null;
    nodes[i].right = nodes[i + 1];
  }
  // শেষ নোডের উভয় পয়েন্টার null করে দিই
  nodes[nodes.length - 1].left = null;
  nodes[nodes.length - 1].right = null;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function flatten(root: TreeNode | null): void {
  // রুট থেকে শুরু করে ডানদিকের চেইন ধরে নিচে নামার জন্য কারেন্ট পয়েন্টার
  let curr: TreeNode | null = root;

  // যতক্ষণ ট্রি-তে নোড বাকি আছে ততক্ষণ লুপ চলবে
  while (curr !== null) {
    // যদি বাম সাব-ট্রি থাকে, তবেই সেটিকে ডানে সরানোর দরকার আছে
    if (curr.left !== null) {
      // বাম সাব-ট্রির একদম ডানদিকের শেষ নোড (predecessor) খুঁজে বের করি;
      // কারণ Preorder-এ বাম সাব-ট্রি শেষ হওয়ার ঠিক পরেই curr.right আসবে
      let predecessor: TreeNode = curr.left;
      while (predecessor.right !== null) {
        predecessor = predecessor.right;
      }

      // curr-এর বর্তমান ডান সাব-ট্রিকে বাম সাব-ট্রির শেষ প্রান্তে জুড়ে দিই,
      // যাতে ডান সাব-ট্রির রেফারেন্স হারিয়ে না যায়
      predecessor.right = curr.right;

      // এবার বাম সাব-ট্রিকে ডানে সরিয়ে দিই এবং বাম পয়েন্টার null করি (প্রশ্নমতে linked list-এ left থাকবে না)
      curr.right = curr.left;
      curr.left = null;
    }

    // এখন curr.left অবশ্যই null; তাই পরের নোডে যেতে ডানদিকে এগোই
    curr = curr.right;
  }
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

function flattenedToArray(root: TreeNode | null): number[] {
  const res: number[] = [];
  let curr = root;
  while (curr !== null) {
    if (curr.left !== null) {
      throw new Error(`Left pointer at node ${curr.val} is not null!`);
    }
    res.push(curr.val);
    curr = curr.right;
  }
  return res;
}

function runTests(): void {
  console.log("--- LeetCode 114: Flatten Binary Tree to Linked List ---\n");

  // Test 1: [1, 2, 5, 3, 4, null, 6]
  const t1 = new TreeNode(
    1,
    new TreeNode(2, new TreeNode(3), new TreeNode(4)),
    new TreeNode(5, null, new TreeNode(6))
  );
  flatten(t1);
  assertEqual(flattenedToArray(t1), [1, 2, 3, 4, 5, 6], "Standard tree");

  // Test 2: Empty tree
  flatten(null);
  assertEqual(flattenedToArray(null), [], "Empty tree (null)");

  // Test 3: Single node
  const t3 = new TreeNode(0);
  flatten(t3);
  assertEqual(flattenedToArray(t3), [0], "Single node");

  // Brute force sanity check
  const t4 = new TreeNode(
    1,
    new TreeNode(2, new TreeNode(3), new TreeNode(4)),
    new TreeNode(5, null, new TreeNode(6))
  );
  flattenBruteForce(t4);
  assertEqual(flattenedToArray(t4), [1, 2, 3, 4, 5, 6], "Brute force sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
