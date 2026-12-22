/**
 * 105. Construct Binary Tree from Preorder and Inorder Traversal
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force - O(n^2) time, O(n^2) or O(n) space):
 *    `preorder[0]` হলো রুট। `inorder` অ্যারেতে লিনিয়ার সার্চ করে রুটটির ইনডেক্স
 *    (`mid`) খুঁজি, তারপর অ্যারে `.slice()` করে বাম ও ডান সাব-ট্রির জন্য রিকার্সিভ
 *    কল দিই।
 *    সমস্যা (Bottleneck): প্রতিটি নোডের জন্য `inorder` স্ক্যান ও `.slice()` করতে
 *    O(n) সময় লাগে, ফলে skewed ট্রিতে মোট সময় O(n^2) হয়ে যায়।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - O(n) time, O(n) space):
 *    (ক) `inorder`-এর প্রতিটি মানের ইনডেক্স আগে থেকেই একটি Hash Map-এ সেভ রাখি,
 *    যাতে O(1) সময়ে `mid` খুঁজে পাই।
 *    (খ) অ্যারে `.slice()` না করে `inorder`-এর বাউন্ডারি `(inLeft, inRight)` এবং
 *    `preorder`-এর জন্য একটি চলমান কার্সর `preorderIdx` ব্যবহার করি। যেহেতু
 *    Preorder মানে Root -> Left -> Right, তাই রুট তৈরির পর অবশ্যই আগে `left`
 *    এবং তারপর `right` তৈরি করতে হবে!
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): preorder = [3,9,20,15,7], inorder = [9,3,15,20,7]
 *    - preorderIdx=0 -> root=3, inorder-এ mid=1
 *    - বাম [0..0]: preorderIdx=1 -> root=9, mid=0 -> বাম [0..-1] null, ডান [1..0] null
 *    - ডান [2..4]: preorderIdx=2 -> root=20, mid=3 -> বাম 15, ডান 7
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
function buildTreeBruteForce(preorder: number[], inorder: number[]): TreeNode | null {
  if (preorder.length === 0 || inorder.length === 0) return null;

  const rootVal: number = preorder[0];
  const root = new TreeNode(rootVal);

  // O(n) লিনিয়ার সার্চ করে inorder-এ রুটের অবস্থান খুঁজি
  const mid: number = inorder.indexOf(rootVal);

  // বাম ও ডান সাব-ট্রির জন্য নতুন slice অ্যারে বানিয়ে রিকার্সিভ কল দিই
  root.left = buildTreeBruteForce(preorder.slice(1, mid + 1), inorder.slice(0, mid));
  root.right = buildTreeBruteForce(preorder.slice(mid + 1), inorder.slice(mid + 1));
  return root;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function buildTree(preorder: number[], inorder: number[]): TreeNode | null {
  // inorder-এ প্রতিটি মানের ইনডেক্স O(1) সময়ে জানার জন্য Hash Map বানাই
  const inorderIndex = new Map<number, number>();
  for (let i: number = 0; i < inorder.length; i++) {
    inorderIndex.set(inorder[i], i);
  }

  // preorder অ্যারেতে বর্তমান রুট পজিশন নির্দেশ করার গ্লোবাল কার্সর
  let preorderIdx: number = 0;

  // inorder-এর [inLeft .. inRight] রেঞ্জের জন্য সাব-ট্রি তৈরি করার হেল্পার
  function build(inLeft: number, inRight: number): TreeNode | null {
    // রেঞ্জ উল্টে গেলে কোনো নোড বাকি নেই -> null
    if (inLeft > inRight) return null;

    // Preorder সবসময় Root -> Left -> Right ক্রমে যায়, তাই বর্তমান কার্সরই রুট
    const rootVal: number = preorder[preorderIdx++];
    const root = new TreeNode(rootVal);

    // Map থেকে O(1)-এ inorder-এ রুটটির ইনডেক্স বের করি
    const mid: number = inorderIndex.get(rootVal)!;

    // গুরুত্বপূর্ণ: Preorder-এ রুটের ঠিক পরেই বাম সাব-ট্রি থাকে,
    // তাই অবশ্যই `root.left` আগে এবং `root.right` পরে তৈরি করতে হবে!
    root.left = build(inLeft, mid - 1);
    root.right = build(mid + 1, inRight);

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

function toPreorder(root: TreeNode | null, res: number[] = []): number[] {
  if (!root) return res;
  res.push(root.val);
  toPreorder(root.left, res);
  toPreorder(root.right, res);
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
  console.log("--- LeetCode 105: Construct Binary Tree (Preorder + Inorder) ---\n");

  const pre1 = [3, 9, 20, 15, 7];
  const in1 = [9, 3, 15, 20, 7];
  const tree1 = buildTree(pre1, in1);
  assertEqual(toPreorder(tree1), pre1, "Test 1 Preorder");
  assertEqual(toInorder(tree1), in1, "Test 1 Inorder");

  const pre2 = [-1];
  const in2 = [-1];
  const tree2 = buildTree(pre2, in2);
  assertEqual(toPreorder(tree2), [-1], "Test 2 Single node");

  const treeBf = buildTreeBruteForce(pre1, in1);
  assertEqual(toPreorder(treeBf), pre1, "Brute force sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
