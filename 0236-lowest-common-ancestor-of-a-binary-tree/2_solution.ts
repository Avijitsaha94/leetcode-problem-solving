/**
 * 236. Lowest Common Ancestor of a Binary Tree
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Path Comparison - O(n) time, O(n) space):
 *    আমরা `root` থেকে `p` পর্যন্ত যাওয়ার পুরো পথ (`pathP[]`) এবং `root` থেকে `q`
 *    পর্যন্ত যাওয়ার পুরো পথ (`pathQ[]`) দুটো আলাদা অ্যারেতে বের করতে পারি।
 *    এরপর শুরু থেকে দুটি অ্যারে মিলিয়ে দেখি শেষ কোন নোডটি দুজনের পথেই কমন ছিল—
 *    সেটিই LCA!
 *    সমস্যা (Bottleneck): দুবার পুরো ট্রি খুঁজতে হয় এবং দুটি পথের অ্যারে স্টোর
 *    করার জন্য বাড়তি O(h) থেকে O(n) মেমোরি ও কাজ করতে হয়।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - O(n) time, O(h) space):
 *    একইসাথে বটম-আপ (Post-Order DFS) দিয়ে নিচ থেকে উপরে তথ্য পাঠাব:
 *    - যদি বর্তমান নোড `null`, `p`, অথবা `q` হয়, তবে সরাসরি `root` রিটার্ন করব।
 *    - বাম ও ডান সাবট্রি থেকে উত্তর আসার পর: যদি *দুটো* দিক থেকেই নন-নাল
 *      নোড আসে, তার মানে `p` এক পাশে আর `q` অন্য পাশে আছে—সুতরাং বর্তমান
 *      নোডটিই তাদের Lowest Common Ancestor!
 *    - আর যদি শুধু এক পাশ থেকে নন-নাল আসে (মানে দুজনই ওই এক পাশের সাবট্রিতে
 *      আছে বা একজন আরেকজনের পূর্বপুরুষ), তবে সেই নন-নাল উত্তরটিই উপরে পাঠাব।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): p = 5, q = 1 (root = 3)
 *    - root(3) কল করে বামে(5) ও ডানে(1)
 *    - বামে root===5 -> সরাসরি 5 রিটার্ন (নিচে আর নামার দরকারই নেই!)
 *    - ডানে root===1 -> সরাসরি 1 রিটার্ন
 *    - root(3)-এ left=5 (non-null) ও right=1 (non-null) -> দুদিকেই পাওয়া গেছে -> return 3!
 *
 * Time Complexity:  O(n) - প্রতিটি নোড সর্বোচ্চ একবার ভিজিট হয়।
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

// --- পদ্ধতি ১: Path Comparison Approach (সহজ চিন্তা বোঝার জন্য) ---
function lowestCommonAncestorPath(
  root: TreeNode | null,
  p: TreeNode | null,
  q: TreeNode | null
): TreeNode | null {
  function findPath(
    node: TreeNode | null,
    target: TreeNode | null,
    path: TreeNode[]
  ): boolean {
    if (node === null) return false;
    path.push(node);
    if (node === target) return true;
    if (findPath(node.left, target, path) || findPath(node.right, target, path)) {
      return true;
    }
    path.pop();
    return false;
  }

  const pathP: TreeNode[] = [];
  const pathQ: TreeNode[] = [];
  findPath(root, p, pathP);
  findPath(root, q, pathQ);

  let lca: TreeNode | null = null;
  const minLen = Math.min(pathP.length, pathQ.length);
  for (let i = 0; i < minLen; i++) {
    if (pathP[i] === pathQ[i]) {
      lca = pathP[i];
    } else {
      break;
    }
  }
  return lca;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function lowestCommonAncestor(
  root: TreeNode | null,
  p: TreeNode | null,
  q: TreeNode | null
): TreeNode | null {
  // বেস কেস: ট্রি শেষ হলে null, অথবা বর্তমান নোডটিই p বা q হলে সরাসরি সেটিকে রিটার্ন করি।
  // লক্ষ্য করুন: যদি p নিজেই q-এর পূর্বপুরুষ হয়, তবে p-তে পৌঁছেই রিটার্ন করে দেওয়া সঠিক
  // কারণ সেক্ষেত্রে p-ই তাদের LCA (নিচে আর q খোঁজার দরকার পড়ে না)।
  if (root === null || root === p || root === q) {
    return root;
  }

  // বাম এবং ডান সাবট্রিতে p বা q আছে কিনা খুঁজে আনি
  const left: TreeNode | null = lowestCommonAncestor(root.left, p, q);
  const right: TreeNode | null = lowestCommonAncestor(root.right, p, q);

  // যদি বাম ও ডান উভয় পাশ থেকেই নন-নাল রেজাল্ট আসে, এর অর্থ p ও q বর্তমান নোডের
  // দুই বিপরীত সাবট্রিতে রয়েছে—তাই এই root-ই তাদের সবচেয়ে কাছের সাধারণ পূর্বপুরুষ (LCA)!
  if (left !== null && right !== null) {
    return root;
  }

  // নাহলে যেকোনো এক পাশে পাওয়া ফলাফল (অথবা দুদিকেই না পেলে null) উপরে পাঠিয়ে দিই
  return left !== null ? left : right;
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
  console.log("--- LeetCode 236: Lowest Common Ancestor ---\n");

  const n7 = new TreeNode(7);
  const n4 = new TreeNode(4);
  const n6 = new TreeNode(6);
  const n2 = new TreeNode(2, n7, n4);
  const n5 = new TreeNode(5, n6, n2);
  const n0 = new TreeNode(0);
  const n8 = new TreeNode(8);
  const n1 = new TreeNode(1, n0, n8);
  const root = new TreeNode(3, n5, n1);

  assertEqual(lowestCommonAncestor(root, n5, n1)?.val, 3, "LCA(5, 1) -> 3");
  assertEqual(lowestCommonAncestor(root, n5, n4)?.val, 5, "LCA(5, 4) where p is ancestor -> 5");
  assertEqual(lowestCommonAncestor(root, n6, n4)?.val, 5, "LCA(6, 4) -> 5");
  assertEqual(lowestCommonAncestorPath(root, n5, n1)?.val, 3, "Path comparison sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
