/**
 * 222. Count Complete Tree Nodes
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force - O(n) time, O(h) space):
 *    সাধারণ যেকোনো বাইনারি ট্রির মতো `1 + count(left) + count(right)` দিয়ে
 *    ট্রি-র প্রতিটি নোড ঘুরে গুনে ফেলি।
 *    সমস্যা (Bottleneck): এটি Complete Binary Tree হওয়ার বিশেষ বৈশিষ্ট্য কাজে
 *    লাগায় না, ফলে সব `n`টি নোডই ভিজিট করতে হয় (প্রশ্ন চায় O(n)-এর চেয়ে দ্রুত)।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - O((log n)^2) time, O(log n) space):
 *    একটি Complete Binary Tree-এর একদম বাম ধার (`leftHeight`) আর একদম ডান
 *    ধার (`rightHeight`) সমান হলে সেটি অবশ্যই একটি Perfect Binary Tree!
 *    আর উচ্চতা `h`-এর Perfect Binary Tree-তে মোট নোড সংখ্যা সরাসরি `2^h - 1`
 *    সূত্র দিয়ে O(1)-এ বের করা যায় (কোনো ভেতরের নোড ভিজিট না করেই!)।
 *    আর সমান না হলে রিকার্সন করলে বাম বা ডান সাবট্রি দুটির অন্তত একটি অবশ্যই
 *    Perfect হবেই, তাই মোট রিকার্সন ধাপ `O(log n)`-এর বেশি হবে না।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): [1, 2, 3, 4, 5, 6]
 *    - root(1): leftHeight=3 (1->2->4), rightHeight=2 (1->3->null) -> সমান নয়
 *    - বাম সাবট্রি(2): leftHeight=2 (2->4), rightHeight=2 (2->5) -> সমান! -> (2^2 - 1) = 3
 *    - ডান সাবট্রি(3): leftHeight=2 (3->6), rightHeight=1 (3) -> সমান নয় -> 1 + 1 + 0 = 2
 *    - মোট: 1 + 3 + 2 = 6!
 *
 * Time Complexity:  O((log n)^2) - প্রতিটি O(log n) লেভেলে উচ্চতা মাপতে O(log n) সময় লাগে।
 * Space Complexity: O(log n)     - রিকার্সন কল স্ট্যাকের গভীরতা ট্রির উচ্চতার সমান।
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

// --- পদ্ধতি ১: Brute Force (সব নোড ভিজিট করে গোনা - O(n)) ---
function countNodesBruteForce(root: TreeNode | null): number {
  if (root === null) return 0;
  return 1 + countNodesBruteForce(root.left) + countNodesBruteForce(root.right);
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function countNodes(root: TreeNode | null): number {
  // বেস কেস: খালি ট্রিতে কোনো নোড নেই
  if (root === null) return 0;

  // শুধু বাম দিকের ধার ধরে নিচে নেমে বাম পাশের গভীরতা মাপি
  let leftHeight: number = 0;
  let leftPtr: TreeNode | null = root;
  while (leftPtr !== null) {
    leftHeight++;
    leftPtr = leftPtr.left;
  }

  // শুধু ডান দিকের ধার ধরে নিচে নেমে ডান পাশের গভীরতা মাপি
  let rightHeight: number = 0;
  let rightPtr: TreeNode | null = root;
  while (rightPtr !== null) {
    rightHeight++;
    rightPtr = rightPtr.right;
  }

  // Complete Binary Tree-তে দুই ধারের উচ্চতা সমান হওয়ার অর্থ পুরো সাবট্রি-ই ভরাট (Perfect)।
  // তাই ভেতরের নোড না গুনেই সরাসরি (2^leftHeight - 1) সূত্র বসিয়ে দিতে পারি!
  if (leftHeight === rightHeight) {
    return (1 << leftHeight) - 1;
  }

  // উচ্চতা সমান না হলে রিকার্সিভলি বাম ও ডান সাবট্রির নোড গুনি;
  // এদের মধ্যে অন্তত একটি সাবট্রি পরের ধাপেই Perfect হিসেবে শর্টকাটে শেষ হয়ে যাবে
  return 1 + countNodes(root.left) + countNodes(root.right);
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
  console.log("--- LeetCode 222: Count Complete Tree Nodes ---\n");

  // Test 1: [1, 2, 3, 4, 5, 6]
  const t1 = new TreeNode(
    1,
    new TreeNode(2, new TreeNode(4), new TreeNode(5)),
    new TreeNode(3, new TreeNode(6), null)
  );
  assertEqual(countNodes(t1), 6, "Complete tree [1,2,3,4,5,6]");

  // Test 2: Empty tree
  assertEqual(countNodes(null), 0, "Empty tree (null)");

  // Test 3: Single node
  assertEqual(countNodes(new TreeNode(1)), 1, "Single node [1]");

  // Test 4: Perfect binary tree [1, 2, 3, 4, 5, 6, 7]
  const t4 = new TreeNode(
    1,
    new TreeNode(2, new TreeNode(4), new TreeNode(5)),
    new TreeNode(3, new TreeNode(6), new TreeNode(7))
  );
  assertEqual(countNodes(t4), 7, "Perfect 7 nodes");

  // Brute force sanity
  assertEqual(countNodesBruteForce(t1), 6, "Brute force sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
