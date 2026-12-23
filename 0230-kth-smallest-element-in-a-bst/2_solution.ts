/**
 * 230. Kth Smallest Element in a BST
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force - O(n) time, O(n) space):
 *    ট্রি-তে In-Order Traversal চালিয়ে সবগুলো n-টি নোডের ভ্যালু একটি অ্যারেতে
 *    জমা করি, তারপর `values[k - 1]` রিটার্ন করি।
 *    সমস্যা (Bottleneck): যদি ১,০০,০০০ নোড থাকে আর `k = 1` হয়, তবুও পুরো ট্রি
 *    ট্রাভার্স করে বিশাল অ্যারে বানাতে হচ্ছে!
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - Iterative In-Order + Early Exit, O(h + k) time, O(h) space):
 *    BST-তে In-Order Traversal (`Left -> Root -> Right`) ছোট থেকে বড় অর্ডারে
 *    নোড ভিজিট করে। তাই আমরা Stack দিয়ে ইটারেটিভ In-Order চালাব এবং প্রতিবার
 *    একটি নোড পপ করার সময় `k` ১ করে কমাব। `k === 0` হলেই বাকি ট্রি আর না ঘুরে
 *    সাথে সাথে উত্তর রিটার্ন করে দেব!
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): root = [3, 1, 4, null, 2], k = 2
 *    - বাম প্রান্ত বরাবর পুশ: stack = [3, 1], curr = null
 *    - পপ 1 -> k = 1 (এখনো ০ হয়নি), ডান চাইল্ড 2-তে যাই
 *    - পুশ 2: stack = [3, 2], curr = null
 *    - পপ 2 -> k = 0! সাথে সাথে return 2! (নোড 3 ও 4 আর ভিজিটই হলো না)
 *
 * Time Complexity:  O(h + k) - শুরুতে ট্রি-র উচ্চতা h পর্যন্ত নামি, তারপর kটি নোড পপ করি।
 * Space Complexity: O(h)     - Stack-এ সর্বোচ্চ ট্রি-র উচ্চতা h পরিমাণ নোড থাকে।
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
function kthSmallestBruteForce(root: TreeNode | null, k: number): number {
  const sortedValues: number[] = [];

  // পুরো BST In-Order-এ ঘুরে সব মান অ্যারেতে রাখি
  function inorder(node: TreeNode | null): void {
    if (node === null) return;
    inorder(node.left);
    sortedValues.push(node.val);
    inorder(node.right);
  }

  inorder(root);
  // 1-indexed হওয়ায় k - 1 ইনডেক্সের মান রিটার্ন করি
  return sortedValues[k - 1];
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function kthSmallest(root: TreeNode | null, k: number): number {
  // রিকার্সনের বদলে নিজে একটি Stack রাখছি, যাতে k-তম নোড পাওয়ামাত্র Early Exit করতে পারি
  const stack: TreeNode[] = [];
  // বর্তমানে কোন নোড থেকে বাম দিকে নামছি তা ট্র্যাক করার পয়েন্টার
  let curr: TreeNode | null = root;

  // curr থাকা পর্যন্ত অথবা stack-এ পেন্ডিং নোড থাকা পর্যন্ত লুপ চলবে
  while (curr !== null || stack.length > 0) {
    // ১. যতদূর সম্ভব বাম দিকে নামতে থাকি (কারণ সবচেয়ে ছোট মান একদম বামে থাকে)
    while (curr !== null) {
      stack.push(curr);
      curr = curr.left;
    }

    // ২. সবচেয়ে বামের পেন্ডিং নোডটি পপ করি — এটিই পরবর্তী ক্ষুদ্রতম (next smallest) মান
    curr = stack.pop()!;

    // একটি ছোট নোড ভিজিট হয়ে গেল, তাই k ১ কমাই
    k--;
    // যদি k === 0 হয়, তবে আমরা ঠিক k-তম ছোট নোডে পৌঁছে গেছি! বাকি ট্রি না দেখেই রিটার্ন
    if (k === 0) {
      return curr.val;
    }

    // ৩. এই নোডের ডান সাবট্রি থাকলে এবার তার বাম প্রান্তে যাওয়ার জন্য curr = curr.right করি
    curr = curr.right;
  }

  // কনস্ট্রেইন্ট অনুযায়ী 1 <= k <= n থাকায় কখনো এখানে পৌঁছাবে না
  return -1;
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
  console.log("--- LeetCode 230: Kth Smallest Element in a BST ---\n");

  // Test 1: [3, 1, 4, null, 2], k = 1 -> 1
  const t1 = new TreeNode(
    3,
    new TreeNode(1, null, new TreeNode(2)),
    new TreeNode(4)
  );
  assertEqual(kthSmallest(t1, 1), 1, "Example 1 (k=1)");
  assertEqual(kthSmallest(t1, 2), 2, "Right child of left subtree (k=2)");
  assertEqual(kthSmallestBruteForce(t1, 2), 2, "Brute force sanity (k=2)");

  // Test 2: [5, 3, 6, 2, 4, null, null, 1], k = 3 -> 3
  const t2 = new TreeNode(
    5,
    new TreeNode(3, new TreeNode(2, new TreeNode(1)), new TreeNode(4)),
    new TreeNode(6)
  );
  assertEqual(kthSmallest(t2, 3), 3, "Example 2 (k=3)");
  assertEqual(kthSmallest(t2, 6), 6, "Largest element (k=6)");
}

runTests();

export {}; // ফাইলটিকে আলাদা TypeScript মডিউল হিসেবে রাখে, যাতে অন্য ফাইলের সাথে নাম কনফ্লিক্ট না হয়
