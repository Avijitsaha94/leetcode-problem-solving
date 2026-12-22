/**
 * 129. Sum Root to Leaf Numbers
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force - O(n * h) time, O(n * h) space):
 *    রুট থেকে প্রতিটি পাতা (leaf) পর্যন্ত যাওয়ার সময় ডিজিটগুলোকে স্ট্রিং হিসেবে
 *    জুড়ে একটি অ্যারেতে সব পাথের স্ট্রিং জমা করি। শেষে প্রতিটি স্ট্রিংকে সংখ্যায়
 *    রূপান্তর (`Number(...)`) করে যোগ করি।
 *    সমস্যা (Bottleneck): স্ট্রিং তৈরি ও অ্যারেতে সব পাথ জমা রাখতে অতিরিক্ত মেমোরি লাগে।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - Top-Down DFS, O(n) time, O(h) space):
 *    স্ট্রিং না বানিয়ে নিচে নামার সময়ই সংখ্যাটি তৈরি করে ফেলা যায়!
 *    নতুন ডিজিট পেলে আগের সংখ্যাকে ১০ দিয়ে গুণ করে নতুন ডিজিট যোগ করি:
 *    `nextNum = currentNum * 10 + node.val`। আর যখন পাতা (leaf) নোডে পৌঁছাব,
 *    তখন `nextNum` রিটার্ন করে বাম ও ডান সাব-ট্রির যোগফল একসাথে যোগ করে দিই।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): [4, 9, 0, 5, 1]
 *    - root (4): nextNum = 0*10 + 4 = 4
 *    - left (9): nextNum = 4*10 + 9 = 49
 *      - left (5, leaf): return 495; right (1, leaf): return 491 -> sum = 986
 *    - right (0, leaf): nextNum = 4*10 + 0 = 40 -> return 40
 *    - মোট যোগফল = 986 + 40 = 1026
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

// --- পদ্ধতি ১: Brute Force (সহজ চিন্তা বোঝার জন্য - String Paths) ---
function sumNumbersBruteForce(root: TreeNode | null): number {
  const paths: string[] = [];

  function collect(node: TreeNode | null, path: string): void {
    if (node === null) return;
    const nextPath = path + node.val.toString();
    if (node.left === null && node.right === null) {
      paths.push(nextPath);
      return;
    }
    collect(node.left, nextPath);
    collect(node.right, nextPath);
  }

  collect(root, "");
  let total: number = 0;
  for (const p of paths) {
    total += Number(p);
  }
  return total;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function sumNumbers(root: TreeNode | null): number {
  // currentNum হলো রুট থেকে বর্তমান নোডের প্যারেন্ট পর্যন্ত তৈরি হওয়া সংখ্যা
  function dfs(node: TreeNode | null, currentNum: number): number {
    // কোনো নোডের একপাশ খালি থাকলে (যেমন শুধু left আছে, right নেই) সেই খালি দিক থেকে ০ আসবে
    if (node === null) return 0;

    // আগের সংখ্যাকে এক ঘর বামে সরিয়ে (১০ দিয়ে গুণ করে) বর্তমান নোডের ডিজিট বসাই
    const nextNum: number = currentNum * 10 + node.val;

    // কেবল পাতা (leaf) নোডেই একটি পূর্ণ রুট-টু-লিফ সংখ্যা শেষ হয়, তাই সেটির মান রিটার্ন করি
    if (node.left === null && node.right === null) {
      return nextNum;
    }

    // পাতা না হলে বাম ও ডান সাব-ট্রির সব পাতা থেকে আসা সংখ্যাগুলোর যোগফল ফেরত পাঠাই
    return dfs(node.left, nextNum) + dfs(node.right, nextNum);
  }

  // রুট থেকে শুরু করার সময় আগে কোনো ডিজিট ছিল না, তাই initial currentNum = 0
  return dfs(root, 0);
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
  console.log("--- LeetCode 129: Sum Root to Leaf Numbers ---\n");

  // Test 1: [1, 2, 3] -> 12 + 13 = 25
  const t1 = new TreeNode(1, new TreeNode(2), new TreeNode(3));
  assertEqual(sumNumbers(t1), 25, "Simple tree [1,2,3]");

  // Test 2: [4, 9, 0, 5, 1] -> 495 + 491 + 40 = 1026
  const t2 = new TreeNode(
    4,
    new TreeNode(9, new TreeNode(5), new TreeNode(1)),
    new TreeNode(0)
  );
  assertEqual(sumNumbers(t2), 1026, "Multi-level tree [4,9,0,5,1]");

  // Test 3: Single node [7]
  assertEqual(sumNumbers(new TreeNode(7)), 7, "Single node [7]");

  // Test 4: Leading zero [0, 1]
  const t4 = new TreeNode(0, new TreeNode(1), null);
  assertEqual(sumNumbers(t4), 1, "Leading zero [0,1]");

  // Brute force sanity check
  assertEqual(sumNumbersBruteForce(t2), 1026, "Brute force sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
