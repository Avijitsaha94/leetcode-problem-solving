/**
 * 124. Binary Tree Maximum Path Sum
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force - O(n^2) time, O(h) space):
 *    ট্রি-র প্রতিটি নোড থেকে অন্য প্রতিটি নোড পর্যন্ত সম্ভাব্য সব পাথ খুঁজে
 *    তাদের যোগফল বের করা, অথবা প্রতিটি নোডের জন্য আলাদাভাবে বাম ও ডানের
 *    সর্বোচ্চ শাখা (branch) আবার শুরু থেকে হিসাব করা।
 *    সমস্যা (Bottleneck): একই সাব-ট্রির যোগফল বারবার নতুন করে হিসাব করতে হচ্ছে।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - Bottom-Up Post-Order DFS, O(n) time, O(h) space):
 *    নিচ থেকে উপরে (Post-Order) আসার সময় প্রতিটি নোডের দুটো আলাদা কাজ আছে:
 *    (ক) স্থানীয়ভাবে বাঁকানো (Arch): `node` নিজে বাঁক হয়ে বাম + নিজের মান + ডান
 *        নিয়ে একটি পূর্ণ পাথ বানাতে পারে -> এটি দিয়ে গ্লোবাল `maxSum` আপডেট করব।
 *    (খ) প্যারেন্টকে পাঠানো (Single Branch): প্যারেন্টের সাথে যুক্ত হতে হলে সে
 *        কেবল বাম অথবা ডান—যেকোনো একটি সেরা শাখাই উপরে পাঠাতে পারবে!
 *        আর কোনো শাখার যোগফল ঋণাত্মক হলে তা নেওয়ার চেয়ে ০ নেওয়া (বাদ দেওয়া) ভালো।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): [-10, 9, 20, null, null, 15, 7]
 *    - node 9: left=0, right=0 -> arch=9 (maxSum=9), return 9
 *    - node 15: arch=15, return 15; node 7: arch=7, return 7
 *    - node 20: left=15, right=7 -> arch=20+15+7=42 (maxSum=42), return 20+15=35
 *    - node -10: left=9, right=35 -> arch=-10+9+35=34 (<42) -> return maxSum = 42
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

// --- পদ্ধতি: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
// (নোট: ব্রুট-ফোর্সে প্রতিটি নোড থেকে আলাদাভাবে সব পাথ বের করতে O(n^2) সময় লাগে এবং
//  প্যারেন্ট পয়েন্টার ছাড়া কোডটি অপ্রয়োজনীয়ভাবে জটিল হয়, তাই নিচে সরাসরি Optimal DFS দেওয়া হলো)
function maxPathSum(root: TreeNode | null): number {
  // সব নোড ঋণাত্মক হতে পারে, তাই নিরাপদ তুলনার জন্য শুরুতে -Infinity নিই
  let maxSum: number = -Infinity;

  // এই হেল্পার ফাংশনটি node থেকে নিচের দিকে যাওয়া সেরা একটি একক শাখার যোগফল রিটার্ন করে
  function maxGain(node: TreeNode | null): number {
    // বেস কেস: খালি নোড থেকে কোনো যোগফল আসে না
    if (node === null) return 0;

    // বাম ও ডান সাব-ট্রি থেকে পাওয়া সেরা গেইন নিই;
    // কোনো দিকের গেইন ঋণাত্মক হলে সেটিকে ০ ধরে বাদ দিই, কারণ তা যোগ করলে মান কমবে
    const leftGain: number = Math.max(0, maxGain(node.left));
    const rightGain: number = Math.max(0, maxGain(node.right));

    // অপশন ১: পাথটি node-এর ভেতর দিয়ে বাম থেকে ডানে বেঁকে যায় (এটি আর উপরে বাড়তে পারবে না)
    const archSum: number = node.val + leftGain + rightGain;
    if (archSum > maxSum) {
      maxSum = archSum;
    }

    // অপশন ২: প্যারেন্টের সাথে পাথ চালু রাখতে কেবল বাম বা ডানের যেকোনো একটি সেরা শাখাই উপরে পাঠানো যায়
    return node.val + Math.max(leftGain, rightGain);
  }

  // রুট থেকে DFS শুরু করি (রিটার্ন ভ্যালু দরকার নেই, কারণ আসল উত্তর maxSum-এ জমা হয়েছে)
  maxGain(root);
  return maxSum;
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
  console.log("--- LeetCode 124: Binary Tree Maximum Path Sum ---\n");

  // Test 1: [1, 2, 3] -> 2 + 1 + 3 = 6
  const t1 = new TreeNode(1, new TreeNode(2), new TreeNode(3));
  assertEqual(maxPathSum(t1), 6, "Simple tree [1,2,3]");

  // Test 2: [-10, 9, 20, null, null, 15, 7] -> 15 + 20 + 7 = 42
  const t2 = new TreeNode(
    -10,
    new TreeNode(9),
    new TreeNode(20, new TreeNode(15), new TreeNode(7))
  );
  assertEqual(maxPathSum(t2), 42, "Mixed positive and negative");

  // Test 3: Single negative node [-3]
  assertEqual(maxPathSum(new TreeNode(-3)), -3, "Single negative node [-3]");

  // Test 4: All negative nodes [-2, -1]
  const t4 = new TreeNode(-2, new TreeNode(-1), null);
  assertEqual(maxPathSum(t4), -1, "All negative nodes [-2,-1]");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
