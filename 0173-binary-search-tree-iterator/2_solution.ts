/**
 * 173. Binary Search Tree Iterator
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force / Naive - O(n) constructor, O(n) space):
 *    কনস্ট্রাক্টরেই পুরো BST-এর ওপর একটি In-Order Traversal চালিয়ে সব মান
 *    একটি অ্যারেতে সেভ করে রাখি এবং একটি ইনডেক্স পয়েন্টার দিয়ে `next()` ও
 *    `hasNext()` চালাতে থাকি।
 *    সমস্যা (Bottleneck): এতে পুরো গাছের সব নোড অ্যারেতে রাখতে O(n) স্পেস
 *    লাগে। কিন্তু প্রশ্নমতে আমাদের মেমরি খরচ গাছের উচ্চতা O(h)-এর মধ্যে সীমাবদ্ধ
 *    রাখতে হবে!
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - O(1) avg time, O(h) space):
 *    Controlled Iterative In-Order Traversal (নিয়ন্ত্রিত স্ট্যাক ব্যবহার)!
 *    একবারে পুরো গাছ ভিজিট না করে, স্ট্যাকে শুধু বর্তমান বাম দিকের ডাল (left branch)
 *    জমা রাখি। ফলে স্ট্যাকের শীর্ষে সবসময় সবচেয়ে ছোট অদেখা নোডটি থাকবে!
 *    `next()` কল করলে স্ট্যাক থেকে ওই নোডটি পপ করি; আর তার যদি কোনো ডান সাবট্রি
 *    (`right`) থাকে, তবে সেই ডান সাবট্রির বাম ডালটি আবার স্ট্যাকে পুশ করে দিই।
 *    প্রতিটি নোড পুরো জীবনে একবারই পুশ ও একবারই পপ হয়, তাই গড় সময় O(1)!
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): BST = [7, 3, 15, null, null, 9, 20]
 *    - Init: pushLeftBranch(7) -> stack = [7, 3]
 *    - next(): pop 3 (right=null) -> return 3, stack = [7]
 *    - next(): pop 7 (right=15) -> pushLeftBranch(15) -> stack = [15, 9], return 7
 *    - next(): pop 9 -> return 9, stack = [15]
 *    - next(): pop 15 (right=20) -> pushLeftBranch(20) -> stack = [20], return 15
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

// --- Optimal Solution (LeetCode-এ BSTIterator ক্লাসটি কপি-পেস্ট করবেন) ---
class BSTIterator {
  // গাছের উচ্চতা O(h) পরিমাণ নোড ধরে রাখার জন্য স্ট্যাক
  private stack: TreeNode[];

  constructor(root: TreeNode | null) {
    this.stack = [];
    // শুরুতেই রুটের বাম দিকের পুরো ডাল স্ট্যাকে ভরে রাখি, যাতে সবচেয়ে ছোট মানটি সবার ওপরে থাকে
    this.pushLeftBranch(root);
  }

  // কোনো নোড থেকে শুরু করে একদম বাম প্রান্ত পর্যন্ত সব নোড স্ট্যাকে পুশ করার হেল্পার
  private pushLeftBranch(node: TreeNode | null): void {
    while (node !== null) {
      this.stack.push(node);
      // BST-তে বাম সন্তান সবসময় ছোট, তাই ক্রমবর্ধমান অর্ডার পেতে বামে নামতে থাকি
      node = node.left;
    }
  }

  next(): number {
    // স্ট্যাকের সবার ওপরের নোডটিই বর্তমানের সবচেয়ে ছোট অদেখা নোড
    const smallestNode: TreeNode = this.stack.pop()!;

    // বর্তমান নোড ভিজিট করার পর In-Order নিয়ম অনুযায়ী তার ডান সাবট্রিতে যেতে হয়;
    // তাই ডান সন্তান থাকলে তার বাম ডালটি স্ট্যাকে পুশ করি
    if (smallestNode.right !== null) {
      this.pushLeftBranch(smallestNode.right);
    }

    return smallestNode.val;
  }

  hasNext(): boolean {
    // স্ট্যাকে কোনো নোড বাকি থাকলেই বুঝতে হবে আরও ছোট মান দেখা বাকি আছে
    return this.stack.length > 0;
  }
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
  console.log("--- LeetCode 173: Binary Search Tree Iterator ---\n");

  // BST: [7, 3, 15, null, null, 9, 20]
  const root = new TreeNode(
    7,
    new TreeNode(3),
    new TreeNode(15, new TreeNode(9), new TreeNode(20))
  );

  const iterator = new BSTIterator(root);
  assertEqual(iterator.next(), 3, "next() -> 3");
  assertEqual(iterator.next(), 7, "next() -> 7");
  assertEqual(iterator.hasNext(), true, "hasNext() -> true (after 7)");
  assertEqual(iterator.next(), 9, "next() -> 9");
  assertEqual(iterator.hasNext(), true, "hasNext() -> true (after 9)");
  assertEqual(iterator.next(), 15, "next() -> 15");
  assertEqual(iterator.hasNext(), true, "hasNext() -> true (after 15)");
  assertEqual(iterator.next(), 20, "next() -> 20");
  assertEqual(iterator.hasNext(), false, "hasNext() -> false (end)");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
