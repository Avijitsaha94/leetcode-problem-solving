/**
 * 530. Minimum Absolute Difference in BST
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force - O(n^2) time, O(n) space):
 *    ট্রি-র সব নোডের ভ্যালু একটি অ্যারেতে জমা করি, তারপর nested loop দিয়ে
 *    প্রতিটি জোড়া (i, j)-এর পার্থক্য |vals[i] - vals[j]| বের করে সবচেয়ে ছোটটি নিই।
 *    সমস্যা (Bottleneck): এটি Binary Search Tree (BST)-এর "ছোট থেকে বড় সাজানো"
 *    বৈশিষ্ট্যকে একদমই কাজে লাগায় না এবং অযথা O(n) অ্যারে ও O(n^2) সময় নেয়।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - BST In-Order Traversal, O(n) time, O(h) space):
 *    BST-তে In-Order Traversal (Left -> Root -> Right) চালালে নোডগুলো অটোমেটিক
 *    ছোট থেকে বড় সাজানো (Sorted) অবস্থায় আসে!
 *    আর সাজানো সংখ্যাগুলোর মধ্যে সবচেয়ে ছোট পার্থক্য সবসময় পাশাপাশি দুটি সংখ্যার
 *    মধ্যেই থাকে। তাই পুরো অ্যারে না বানিয়ে শুধু আগের ভিজিট করা নোড (`prevVal`)
 *    মনে রাখলেই O(1) অতিরিক্ত ভেরিয়েবলে উত্তর বের হয়ে যায়!
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): root = [4, 2, 6, 1, 3]
 *    In-Order অর্ডার: 1 -> 2 -> 3 -> 4 -> 6
 *    - node=1: prevVal=null -> prevVal=1, minDiff=Infinity
 *    - node=2: 2 - 1 = 1 -> minDiff=1, prevVal=2
 *    - node=3: 3 - 2 = 1 -> minDiff=1, prevVal=3
 *    - node=4: 4 - 3 = 1 -> minDiff=1, prevVal=4
 *    - node=6: 6 - 4 = 2 -> minDiff=1, prevVal=6 -> উত্তর: 1
 *
 * Time Complexity:  O(n) - প্রতিটি নোড ঠিক একবার ভিজিট হয়।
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

// --- পদ্ধতি ১: Brute Force (সহজ চিন্তা বোঝার জন্য) ---
function getMinimumDifferenceBruteForce(root: TreeNode | null): number {
  const values: number[] = [];

  // সব নোডের ভ্যালু অ্যারেতে সংগ্রহ করি
  function collect(node: TreeNode | null): void {
    if (node === null) return;
    values.push(node.val);
    collect(node.left);
    collect(node.right);
  }
  collect(root);

  let minDiff: number = Infinity;
  // প্রতিটি জোড়া (i, j) তুলনা করে সর্বনিম্ন পার্থক্য খুঁজি
  for (let i: number = 0; i < values.length; i++) {
    for (let j: number = i + 1; j < values.length; j++) {
      minDiff = Math.min(minDiff, Math.abs(values[i] - values[j]));
    }
  }

  return minDiff;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function getMinimumDifference(root: TreeNode | null): number {
  // এখন পর্যন্ত পাওয়া সবচেয়ে ছোট পার্থক্য; শুরুতে Infinity যাতে প্রথম বৈধ পার্থক্য সহজেই ছোট হয়
  let minDiff: number = Infinity;
  // In-Order অর্ডারে ঠিক আগের ভিজিট করা নোডের মান (শুরুতে কেউ নেই তাই null)
  let prevVal: number | null = null;

  // BST-কে ছোট থেকে বড় অর্ডারে ভিজিট করার জন্য In-Order DFS হেল্পার
  function inorder(node: TreeNode | null): void {
    // বেস কেস: ফাঁকা নোডে পৌঁছালে এখান থেকে ফিরে যাই
    if (node === null) return;

    // ১. প্রথমে বাম সাবট্রি ভিজিট করি (এখানে বর্তমান নোডের চেয়ে ছোট সব মান আছে)
    inorder(node.left);

    // ২. বর্তমান নোড প্রসেস করি: আগে কোনো নোড দেখে থাকলে তার সাথে পার্থক্য মাপি
    // যেহেতু BST-তে মান সবসময় বাড়ছে, তাই node.val >= prevVal নিশ্চিত (Math.abs লাগে না)
    if (prevVal !== null) {
      minDiff = Math.min(minDiff, node.val - prevVal);
    }
    // পরের নোডের জন্য বর্তমান মানটিকে আগের মান হিসেবে সেভ করে রাখি
    prevVal = node.val;

    // ৩. শেষে ডান সাবট্রি ভিজিট করি (এখানে বর্তমান নোডের চেয়ে বড় সব মান আছে)
    inorder(node.right);
  }

  // রুট থেকে In-Order ট্রাভার্সাল শুরু করি
  inorder(root);

  return minDiff;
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
  console.log("--- LeetCode 530: Minimum Absolute Difference in BST ---\n");

  // Test 1: [4, 2, 6, 1, 3] -> 1
  const t1 = new TreeNode(
    4,
    new TreeNode(2, new TreeNode(1), new TreeNode(3)),
    new TreeNode(6)
  );
  assertEqual(getMinimumDifference(t1), 1, "Standard BST [4,2,6,1,3]");
  assertEqual(getMinimumDifferenceBruteForce(t1), 1, "Brute force sanity");

  // Test 2: [1, 0, 48, null, null, 12, 49] -> 1
  const t2 = new TreeNode(
    1,
    new TreeNode(0),
    new TreeNode(48, new TreeNode(12), new TreeNode(49))
  );
  assertEqual(getMinimumDifference(t2), 1, "Right-heavy BST [1,0,48,null,null,12,49]");

  // Test 3: Non-adjacent tree nodes that are adjacent in sorted order: [236, 104, 701, null, 227, null, 911] -> 9 (236 - 227)
  const t3 = new TreeNode(
    236,
    new TreeNode(104, null, new TreeNode(227)),
    new TreeNode(701, null, new TreeNode(911))
  );
  assertEqual(getMinimumDifference(t3), 9, "Root vs rightmost-of-left-subtree (236-227=9)");
}

runTests();

export {}; // ফাইলটিকে আলাদা TypeScript মডিউল হিসেবে রাখে, যাতে অন্য ফাইলের সাথে নাম কনফ্লিক্ট না হয়
