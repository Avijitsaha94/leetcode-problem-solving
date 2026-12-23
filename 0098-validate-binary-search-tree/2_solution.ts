/**
 * 98. Validate Binary Search Tree
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force - O(n) time, O(n) space):
 *    ট্রি-তে In-Order Traversal (`Left -> Root -> Right`) চালিয়ে সব মান একটি
 *    অ্যারেতে রাখি, তারপর চেক করি অ্যারেটি পুরোপুরি ছোট থেকে বড় সাজানো (strictly
 *    increasing) আছে কি না।
 *    সমস্যা (Bottleneck): কোনো জায়গায় ভুল থাকলেও পুরো ট্রি ঘুরে O(n) অ্যারে বানাতে হয়;
 *    তাছাড়া অনেকেই ভুল করে শুধু `left < root < right` চেক করে, যা `[5,4,6,null,null,3,7]`-এ
 *    ফেল করে (কারণ `3` ডান সাবট্রিতে থেকেও রুটের `5`-এর চেয়ে ছোট!)।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - Top-Down Range Bounds, O(n) time, O(h) space):
 *    প্রতিটি নোডের জন্য একটি বৈধ রেঞ্জ `(minBound, maxBound)` ওপর থেকে নিচে পাঠাই!
 *    - বাম চাইল্ডে গেলে সর্বোচ্চ সীমা হয় `node.val` -> `(minBound, node.val)`।
 *    - ডান চাইল্ডে গেলে সর্বনিম্ন সীমা হয় `node.val` -> `(node.val, maxBound)`।
 *    কোনো নোড এই রেঞ্জের বাইরে গেলেই সাথে সাথে `false` রিটার্ন!
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): root = [5, 4, 6, null, null, 3, 7]
 *    - node=5: রেঞ্জ (-Inf, +Inf) -> বৈধ
 *    - node=6 (5-এর ডানে): রেঞ্জ (5, +Inf) -> বৈধ (5 < 6)
 *    - node=3 (6-এর বামে): রেঞ্জ (5, 6) -> 3 <= 5! রেঞ্জ ভেঙেছে -> return false!
 *
 * Time Complexity:  O(n) - প্রতিটি নোড সর্বোচ্চ একবার ভিজিট হয়।
 * Space Complexity: O(h) - রিকার্সন স্ট্যাকের উচ্চতা (balanced হলে O(log n), skewed হলে O(n))।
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

// --- পদ্ধতি ১: Brute Force (In-Order অ্যারে দিয়ে যাচাই) ---
function isValidBSTBruteForce(root: TreeNode | null): boolean {
  const values: number[] = [];

  // In-Order ট্রাভার্সালে সব ভ্যালু অ্যারেতে জমা করি
  function inorder(node: TreeNode | null): void {
    if (node === null) return;
    inorder(node.left);
    values.push(node.val);
    inorder(node.right);
  }

  inorder(root);

  // বৈধ BST হলে প্রতিটি পরের মান আগের মানের চেয়ে বড় (strictly greater) হতে হবে
  for (let i: number = 1; i < values.length; i++) {
    if (values[i] <= values[i - 1]) return false;
  }

  return true;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function isValidBST(root: TreeNode | null): boolean {
  // প্রতিটি নোডের মান strictly (minBound, maxBound) খোলা ব্যবধির ভেতরে আছে কি না যাচাই করার হেল্পার
  function validate(node: TreeNode | null, minBound: number, maxBound: number): boolean {
    // বেস কেস: ফাঁকা নোড সবসময়ই একটি বৈধ BST
    if (node === null) return true;

    // বর্তমান নোডের মান অবশ্যই minBound-এর চেয়ে বড় এবং maxBound-এর চেয়ে ছোট হতে হবে
    // `<=` বা `>=` হলেই অবৈধ (কারণ BST-তে ডুপ্লিকেট বা সীমা-লঙ্ঘন অনুমোদিত নয়)
    if (node.val <= minBound || node.val >= maxBound) {
      return false;
    }

    // বাম সাবট্রির সব নোড হতে হবে node.val-এর চেয়ে ছোট (তাই maxBound = node.val),
    // এবং ডান সাবট্রির সব নোড হতে হবে node.val-এর চেয়ে বড় (তাই minBound = node.val)
    return (
      validate(node.left, minBound, node.val) &&
      validate(node.right, node.val, maxBound)
    );
  }

  // রুটের জন্য কোনো সীমা নেই, তাই -Infinity থেকে +Infinity ব্যবহার করি
  // (এতে Node.val = -2^31 বা 2^31 - 1 হলেও ওভারফ্লো বা বাউন্ডারি বাগ হয় না)
  return validate(root, -Infinity, Infinity);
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
  console.log("--- LeetCode 98: Validate Binary Search Tree ---\n");

  // Test 1: [2, 1, 3] -> true
  const t1 = new TreeNode(2, new TreeNode(1), new TreeNode(3));
  assertEqual(isValidBST(t1), true, "Valid BST [2,1,3]");
  assertEqual(isValidBSTBruteForce(t1), true, "Brute force sanity");

  // Test 2: [5, 1, 4, null, null, 3, 6] -> false
  const t2 = new TreeNode(
    5,
    new TreeNode(1),
    new TreeNode(4, new TreeNode(3), new TreeNode(6))
  );
  assertEqual(isValidBST(t2), false, "Invalid BST [5,1,4,null,null,3,6]");

  // Test 3: Classic ancestor trap [5, 4, 6, null, null, 3, 7] -> false
  const t3 = new TreeNode(
    5,
    new TreeNode(4),
    new TreeNode(6, new TreeNode(3), new TreeNode(7))
  );
  assertEqual(isValidBST(t3), false, "Ancestor bound trap (3 in right subtree of 5)");

  // Test 4: Duplicate value [2, 2, 2] -> false
  const t4 = new TreeNode(2, new TreeNode(2), new TreeNode(2));
  assertEqual(isValidBST(t4), false, "Duplicate values [2,2,2]");

  // Test 5: 32-bit boundary [-2147483648, null, 2147483647] -> true
  const t5 = new TreeNode(-2147483648, null, new TreeNode(2147483647));
  assertEqual(isValidBST(t5), true, "32-bit integer boundaries");
}

runTests();

export {}; // ফাইলটিকে আলাদা TypeScript মডিউল হিসেবে রাখে, যাতে অন্য ফাইলের সাথে নাম কনফ্লিক্ট না হয়
