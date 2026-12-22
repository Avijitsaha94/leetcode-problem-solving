/**
 * 100. Same Tree
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force - O(n) time, O(n) space):
 *    দুটো ট্রিকেই `null` মার্কারসহ আলাদাভাবে Preorder ট্রাভার্স করে দুটো অ্যারেতে
 *    সিরিয়ালাইজ (serialize) করি, তারপর দুটো অ্যারে এলিমেন্ট-বাই-এলিমেন্ট মিলাই।
 *    সমস্যা (Bottleneck): দুটো অ্যারে বানাতে O(n) অতিরিক্ত মেমোরি লাগে এবং শুরুতেই
 *    অমিল পেলেও পুরো ট্রি ঘুরে শেষ করতে হয়।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - O(n) time, O(h) space):
 *    দুটো ট্রিকে একসাথে (simultaneous) Recursive DFS দিয়ে তুলনা করি!
 *    প্রতিটি ধাপে `p` এবং `q` দুটোই `null` হলে `true`, একটি `null` বা মান
 *    আলাদা হলে সাথে সাথে `false` রিটার্ন করে থেমে যাই; আর মান মিললে বাম ও ডান
 *    সাব-ট্রি দুটো একইভাবে মিলিয়ে নিই।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): p = [1, 2, 3], q = [1, 2, 3]
 *    - (1, 1): মান সমান -> বাম (2, 2) ও ডান (3, 3) চেক করি
 *    - (2, 2): মান সমান -> (null, null) ও (null, null) -> true
 *    - (3, 3): মান সমান -> (null, null) ও (null, null) -> true
 *    - ফলাফল: true && true -> true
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

// --- পদ্ধতি ১: Brute Force (null সহ সিরিয়ালাইজ করে অ্যারে তুলনা) ---
function isSameTreeBruteForce(p: TreeNode | null, q: TreeNode | null): boolean {
  function serialize(node: TreeNode | null, out: (number | null)[]): void {
    if (node === null) {
      out.push(null);
      return;
    }
    out.push(node.val);
    serialize(node.left, out);
    serialize(node.right, out);
  }

  const arrP: (number | null)[] = [];
  const arrQ: (number | null)[] = [];
  serialize(p, arrP);
  serialize(q, arrQ);

  if (arrP.length !== arrQ.length) return false;
  for (let i: number = 0; i < arrP.length; i++) {
    if (arrP[i] !== arrQ[i]) return false;
  }
  return true;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function isSameTree(p: TreeNode | null, q: TreeNode | null): boolean {
  // দুটো সাব-ট্রিই ফাঁকা হলে গঠন ও মান উভয় দিক থেকেই তারা সমান
  if (p === null && q === null) return true;

  // একটি ফাঁকা ও অন্যটি পূর্ণ হলে, অথবা দুটোর মান আলাদা হলেই সাথে সাথে false (early exit)
  if (p === null || q === null || p.val !== q.val) return false;

  // রুট মিলেছে; এখন বাম সাব-ট্রি দুটো এবং ডান সাব-ট্রি দুটো উভয়ই এক হতে হবে
  return isSameTree(p.left, q.left) && isSameTree(p.right, q.right);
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
  console.log("--- LeetCode 100: Same Tree ---\n");

  const p1 = new TreeNode(1, new TreeNode(2), new TreeNode(3));
  const q1 = new TreeNode(1, new TreeNode(2), new TreeNode(3));
  assertEqual(isSameTree(p1, q1), true, "Identical trees");

  const p2 = new TreeNode(1, new TreeNode(2), null);
  const q2 = new TreeNode(1, null, new TreeNode(2));
  assertEqual(isSameTree(p2, q2), false, "Structural mismatch");

  const p3 = new TreeNode(1, new TreeNode(2), new TreeNode(1));
  const q3 = new TreeNode(1, new TreeNode(1), new TreeNode(2));
  assertEqual(isSameTree(p3, q3), false, "Value mismatch");

  assertEqual(isSameTree(null, null), true, "Both empty");
  assertEqual(isSameTreeBruteForce(p1, q1), true, "Brute force sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
