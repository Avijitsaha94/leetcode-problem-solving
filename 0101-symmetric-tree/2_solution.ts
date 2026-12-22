/**
 * 101. Symmetric Tree
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force / Level-Order Palindrome - O(n) time, O(n) space):
 *    BFS দিয়ে প্রতি লেভেলের সব নোড (`null` সহ) একটি অ্যারেতে নিয়ে চেক করি
 *    প্রতিটি লেভেল প্যালিনড্রোম (সামনে ও পেছন থেকে সমান) কিনা।
 *    সমস্যা (Bottleneck): `null` সহ লেভেল রাখতে O(n) কিউ মেমোরি লাগে, অথচ
 *    রিকার্সিভ Mirror-DFS দিয়ে O(h) স্পেসেই কাজটা করা যায়।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - O(n) time, O(h) space):
 *    একটি ট্রি আয়নার মতো প্রতিসম (symmetric) হবে যদি তার বাম ও ডান সাব-ট্রি
 *    একে অপরের আয়না (mirror) হয়। দুটো সাব-ট্রি `left` ও `right` আয়না হবে
 *    যখন: (ক) দুটোর মান সমান, (খ) বাইরের জোড়া (`left.left`, `right.right`) আয়না,
 *    এবং (গ) ভেতরের জোড়া (`left.right`, `right.left`) আয়না।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): [1, 2, 2, 3, 4, 4, 3]
 *    - isMirror(2, 2): মান সমান
 *    - বাইরের জোড়া: isMirror(3, 3) -> true
 *    - ভেতরের জোড়া: isMirror(4, 4) -> true
 *    - ফলাফল: true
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

// --- পদ্ধতি ১: Iterative / BFS জোড়া মিলিয়ে দেখা ---
function isSymmetricBFS(root: TreeNode | null): boolean {
  if (root === null) return true;
  // কিউতে প্রতিবার আয়না-জোড়া (left, right) একসাথে রাখি
  const queue: (TreeNode | null)[] = [root.left, root.right];
  let head: number = 0;

  while (head < queue.length) {
    const left = queue[head++];
    const right = queue[head++];
    if (left === null && right === null) continue;
    if (left === null || right === null || left.val !== right.val) return false;
    queue.push(left.left, right.right);
    queue.push(left.right, right.left);
  }
  return true;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function isSymmetric(root: TreeNode | null): boolean {
  // ফাঁকা ট্রি সবসময়ই প্রতিসম (symmetric)
  if (root === null) return true;

  // দুটো সাব-ট্রি একে অপরের আয়না (mirror) কিনা তা যাচাই করার হেল্পার ফাংশন
  function isMirror(left: TreeNode | null, right: TreeNode | null): boolean {
    // দুটোই null হলে আয়না হিসেবে মিলে গেছে
    if (left === null && right === null) return true;

    // একটি null হলে বা দুটোর মান আলাদা হলেই প্রতিসম নয় -> false
    if (left === null || right === null || left.val !== right.val) return false;

    // আয়নার নিয়ম: বামের বাম ডানের ডানের সাথে (outer pair) এবং
    // বামের ডান ডানের বামের সাথে (inner pair) অবশ্যই মিলতে হবে
    return isMirror(left.left, right.right) && isMirror(left.right, right.left);
  }

  // রুটের বাম ও ডান সাব-ট্রি দিয়ে আয়না পরীক্ষা শুরু করি
  return isMirror(root.left, root.right);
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
  console.log("--- LeetCode 101: Symmetric Tree ---\n");

  const t1 = new TreeNode(
    1,
    new TreeNode(2, new TreeNode(3), new TreeNode(4)),
    new TreeNode(2, new TreeNode(4), new TreeNode(3))
  );
  assertEqual(isSymmetric(t1), true, "Symmetric tree");

  const t2 = new TreeNode(
    1,
    new TreeNode(2, null, new TreeNode(3)),
    new TreeNode(2, null, new TreeNode(3))
  );
  assertEqual(isSymmetric(t2), false, "Asymmetric tree");

  assertEqual(isSymmetric(new TreeNode(1)), true, "Single node");
  assertEqual(isSymmetricBFS(t1), true, "BFS alternative sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
