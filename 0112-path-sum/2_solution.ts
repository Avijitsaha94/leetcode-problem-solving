/**
 * 112. Path Sum
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force - O(n) time, O(n) space):
 *    ট্রি-এর প্রতিটি রুট-টু-লিফ পাথের যোগফল বের করে একটি অ্যারেতে জমা করি,
 *    তারপর দেখি সেই অ্যারেতে `targetSum` আছে কিনা।
 *    সমস্যা (Bottleneck): প্রথম পাথেই উত্তর মিললেও পুরো ট্রি ঘুরতে হয় এবং
 *    সব পাথের যোগফল রাখতে অতিরিক্ত O(n) মেমোরি লাগে।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - O(n) time, O(h) space):
 *    টপ-ডাউন DFS দিয়ে নিচে নামার সময় `targetSum` থেকে বর্তমান নোডের মান
 *    (`root.val`) বিয়োগ করে `remaining` পাঠিয়ে দিই। যখনই কোনো **পাতা নোডে**
 *    (leaf node: যার বাম ও ডান কোনো সন্তান নেই) পৌঁছাই, তখন শুধু চেক করি
 *    `root.val === targetSum` কিনা! মিললেই `||` (OR) শর্ট-সার্কিটে সাথে সাথে
 *    `true` রিটার্ন হয়ে যায়।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): [5, 4, 8, 11, null, 13, 4, 7, 2], target = 22
 *    - 5 -> remaining = 17
 *    - 4 -> remaining = 13
 *    - 11 -> remaining = 2
 *    - 2 (leaf!) -> 2 === 2 -> true!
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

// --- পদ্ধতি ১: Brute Force (সব রুট-টু-লিফ পাথের যোগফল সংগ্রহ করে খোঁজা) ---
function hasPathSumBruteForce(root: TreeNode | null, targetSum: number): boolean {
  if (root === null) return false;
  const sums: number[] = [];

  function collectSums(node: TreeNode, currentSum: number): void {
    const nextSum: number = currentSum + node.val;
    if (node.left === null && node.right === null) {
      sums.push(nextSum);
      return;
    }
    if (node.left !== null) collectSums(node.left, nextSum);
    if (node.right !== null) collectSums(node.right, nextSum);
  }

  collectSums(root, 0);
  return sums.includes(targetSum);
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function hasPathSum(root: TreeNode | null, targetSum: number): boolean {
  // ফাঁকা নোডে পৌঁছালে কোনো বৈধ পাথ পাওয়া যায়নি -> false
  if (root === null) return false;

  // শুধুমাত্র প্রকৃত পাতা নোডে (leaf node) পৌঁছালেই বাকি যোগফল মিলিয়ে দেখি;
  // মধ্যবর্তী কোনো নোডে যোগফল মিলে গেলেও তা গ্রহণযোগ্য নয়!
  if (root.left === null && root.right === null) {
    return root.val === targetSum;
  }

  // বর্তমান নোডের মান বাদ দিয়ে বাকি প্রয়োজনীয় যোগফল নিচের সন্তানদের কাছে পাঠাই
  const remaining: number = targetSum - root.val;

  // বাম অথবা ডান যেকোনো একদিকে বৈধ পাথ পেলেই true (|| থাকায় পেলেই থেমে যাবে)
  return hasPathSum(root.left, remaining) || hasPathSum(root.right, remaining);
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
  console.log("--- LeetCode 112: Path Sum ---\n");

  const t1 = new TreeNode(
    5,
    new TreeNode(4, new TreeNode(11, new TreeNode(7), new TreeNode(2))),
    new TreeNode(8, new TreeNode(13), new TreeNode(4, null, new TreeNode(1)))
  );
  assertEqual(hasPathSum(t1, 22), true, "Valid path sum = 22");

  const t2 = new TreeNode(1, new TreeNode(2), new TreeNode(3));
  assertEqual(hasPathSum(t2, 5), false, "No matching path");

  assertEqual(hasPathSum(null, 0), false, "Empty tree, target = 0");

  const t4 = new TreeNode(1, new TreeNode(2), null);
  assertEqual(hasPathSum(t4, 1), false, "Non-leaf trap [1, 2], target = 1");

  assertEqual(hasPathSumBruteForce(t1, 22), true, "Brute force sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
