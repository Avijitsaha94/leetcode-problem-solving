/**
 * 106. Construct Binary Tree from Inorder and Postorder Traversal
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force - O(n^2) time, O(n^2) or O(n) space):
 *    `postorder`-এর শেষ উপাদানটি হলো রুট। `inorder`-এ লিনিয়ার সার্চ (`indexOf`)
 *    করে রুট খুঁজে `.slice()` দিয়ে বাম ও ডান সাব-ট্রি আলাদা করি।
 *    সমস্যা (Bottleneck): প্রতি ধাপে লিনিয়ার সার্চ ও স্লাইসিংয়ের কারণে O(n^2)
 *    সময় লাগতে পারে।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - O(n) time, O(n) space):
 *    `inorder`-এর মান -> ইনডেক্স Hash Map-এ রাখি (O(1) লুকআপ)। আর `postorder`
 *    হলো Left -> Right -> Root, তাই **পেছন দিক থেকে** পড়লে ক্রমটা হয়
 *    Root -> Right -> Left! এজন্য `postorderIdx` শেষ থেকে কমাব, এবং রুট
 *    তৈরির পর অবশ্যই আগে `root.right` ও পরে `root.left` তৈরি করব।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): inorder = [9,3,15,20,7], postorder = [9,15,7,20,3]
 *    - postorderIdx=4 -> root=3, mid=1
 *    - ডান [2..4]: postorderIdx=3 -> root=20, mid=3 -> ডান 7 (idx 2), বাম 15 (idx 1)
 *    - বাম [0..0]: postorderIdx=0 -> root=9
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

// --- পদ্ধতি ১: Brute Force (লিনিয়ার সার্চ ও অ্যারে slice ব্যবহার করে) ---
function buildTreeBruteForce(inorder: number[], postorder: number[]): TreeNode | null {
  if (inorder.length === 0 || postorder.length === 0) return null;

  const rootVal: number = postorder[postorder.length - 1];
  const root = new TreeNode(rootVal);
  const mid: number = inorder.indexOf(rootVal);

  root.left = buildTreeBruteForce(inorder.slice(0, mid), postorder.slice(0, mid));
  root.right = buildTreeBruteForce(inorder.slice(mid + 1), postorder.slice(mid, postorder.length - 1));
  return root;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function buildTree(inorder: number[], postorder: number[]): TreeNode | null {
  // inorder-এ প্রতিটি মানের ইনডেক্স O(1) সময়ে খুঁজে পাওয়ার জন্য Hash Map
  const inorderIndex = new Map<number, number>();
  for (let i: number = 0; i < inorder.length; i++) {
    inorderIndex.set(inorder[i], i);
  }

  // Postorder হলো Left -> Right -> Root; তাই শেষ দিক থেকে পড়লে Root -> Right -> Left পাই
  let postorderIdx: number = postorder.length - 1;

  function build(inLeft: number, inRight: number): TreeNode | null {
    // সাব-ট্রির রেঞ্জ খালি হলে null রিটার্ন করি
    if (inLeft > inRight) return null;

    // পেছন থেকে বর্তমান মানটিই এই সাব-ট্রির রুট
    const rootVal: number = postorder[postorderIdx--];
    const root = new TreeNode(rootVal);

    // inorder-এ রুটটির অবস্থান বের করে ডান ও বাম অংশ আলাদা করি
    const mid: number = inorderIndex.get(rootVal)!;

    // অত্যন্ত গুরুত্বপূর্ণ: পোস্টঅর্ডার উল্টো দিক থেকে পড়ায় রুটের ঠিক আগেই
    // ডান সাব-ট্রি আসে, তাই অবশ্যই `root.right` আগে ও `root.left` পরে বানাতে হবে!
    root.right = build(mid + 1, inRight);
    root.left = build(inLeft, mid - 1);

    return root;
  }

  return build(0, inorder.length - 1);
}

// ----------------- Zero-Import Test Runner -----------------
function toInorder(root: TreeNode | null, res: number[] = []): number[] {
  if (!root) return res;
  toInorder(root.left, res);
  res.push(root.val);
  toInorder(root.right, res);
  return res;
}

function toPostorder(root: TreeNode | null, res: number[] = []): number[] {
  if (!root) return res;
  toPostorder(root.left, res);
  toPostorder(root.right, res);
  res.push(root.val);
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
  console.log("--- LeetCode 106: Construct Binary Tree (Inorder + Postorder) ---\n");

  const in1 = [9, 3, 15, 20, 7];
  const post1 = [9, 15, 7, 20, 3];
  const tree1 = buildTree(in1, post1);
  assertEqual(toInorder(tree1), in1, "Test 1 Inorder");
  assertEqual(toPostorder(tree1), post1, "Test 1 Postorder");

  const in2 = [-1];
  const post2 = [-1];
  const tree2 = buildTree(in2, post2);
  assertEqual(toPostorder(tree2), [-1], "Test 2 Single node");

  const treeBf = buildTreeBruteForce(in1, post1);
  assertEqual(toPostorder(treeBf), post1, "Brute force sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
