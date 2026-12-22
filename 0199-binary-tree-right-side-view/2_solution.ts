/**
 * 199. Binary Tree Right Side View
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Naive Level Storage - O(n) time, O(n) space):
 *    আমরা পুরো ট্রি-টিকে লেভেল-অর্ডার (BFS) করে প্রতিটি লেভেলের সব নোডের মান একটি
 *    ২ডি অ্যারেতে (`levels[][]`) জমা করতে পারি। এরপর প্রতিটি লেভেলের শেষ উপাদানটি
 *    নিয়ে উত্তর বানাব।
 *    সমস্যা (Bottleneck): শুধু ডান পাশের একটি করে নোড দেখার জন্য পুরো ট্রি-র সব
 *    নোডের মান আলাদা ২ডি অ্যারেতে জমিয়ে বাড়তি O(n) মেমোরি নষ্ট করার দরকার নেই।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - O(n) time, O(w) space):
 *    BFS করার সময় প্রতিটি লেভেল শুরুর আগেই আমরা `queue.length` দেখে জেনে নিই
 *    এই লেভেলে ঠিক কতগুলো নোড আছে (`levelSize`)। লুপ চালিয়ে বাম থেকে ডানে
 *    যাওয়ার সময় যখনই `i === levelSize - 1` হবে, বুঝব এটাই এই লেভেলের সবচেয়ে
 *    ডানের নোড—সরাসরি সেটির মান `result`-এ রেখে দেব!
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): root = [1, 2, 3, null, 5, null, 4]
 *    - Level 0: queue = [1], levelSize = 1 -> শেষ নোড (i=0) হলো 1 -> result = [1]
 *    - Level 1: queue = [2, 3], levelSize = 2 -> i=0 (2), i=1 (3) -> result = [1, 3]
 *    - Level 2: queue = [5, 4], levelSize = 2 -> i=0 (5), i=1 (4) -> result = [1, 3, 4]
 *
 * Time Complexity:  O(n) - প্রতিটি নোড কিউতে একবার ঢোকে এবং একবার বের হয়।
 * Space Complexity: O(w) - কিউতে সর্বোচ্চ একটি লেভেলের প্রস্থ `w` (সর্বোচ্চ n/2) পরিমাণ নোড থাকে।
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

// --- পদ্ধতি ১: Naive Approach (সব লেভেলের সব নোড ২ডি অ্যারেতে জমিয়ে রাখা) ---
function rightSideViewNaive(root: TreeNode | null): number[] {
  if (root === null) return [];

  const levels: number[][] = [];
  const queue: TreeNode[] = [root];

  while (queue.length > 0) {
    const levelSize: number = queue.length;
    const currentLevel: number[] = [];

    for (let i: number = 0; i < levelSize; i++) {
      const node: TreeNode = queue.shift()!;
      currentLevel.push(node.val);
      if (node.left !== null) queue.push(node.left);
      if (node.right !== null) queue.push(node.right);
    }
    levels.push(currentLevel);
  }

  // প্রতিটি লেভেলের শুধু শেষ মানটি তুলে আনি
  return levels.map((lvl) => lvl[lvl.length - 1]);
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function rightSideView(root: TreeNode | null): number[] {
  // গার্ড ক্লজ: ট্রি খালি হলে ডান পাশ থেকে কিছুই দেখা যাবে না, তাই খালি অ্যারে রিটার্ন করি
  if (root === null) return [];

  // প্রতিটি লেভেলের ডানদিকের দৃশ্যমান নোডের মান জমা রাখার জন্য
  const result: number[] = [];

  // লেভেল-বাই-লেভেল ভিজিট (BFS) করার জন্য রুট দিয়ে কিউ শুরু করি
  const queue: TreeNode[] = [root];

  // যতক্ষণ কিউতে কোনো লেভেলের নোড বাকি আছে, ততক্ষণ চলবে
  while (queue.length > 0) {
    // এই মুহূর্তে কিউতে যতগুলো নোড আছে, তারা সবাই বর্তমান লেভেলের অংশ।
    // লুপের ভেতরে চাইল্ড পুশ হবে, তাই শুরুতেই সাইজ ফিক্স করে নেওয়া জরুরি!
    const levelSize: number = queue.length;

    // বর্তমান লেভেলের প্রতিটি নোড বাম থেকে ডানে প্রসেস করি
    for (let i: number = 0; i < levelSize; i++) {
      // কিউয়ের সামনের নোডটি বের করে আনি
      const node: TreeNode = queue.shift()!;

      // যেহেতু বাম থেকে ডানে যাচ্ছি, তাই এই লেভেলের একদম শেষ নোডটিই (i === levelSize - 1)
      // ডান দিক থেকে সবার আগে চোখে পড়বে (বাকি বাম পাশের নোডগুলো এর আড়ালে ঢাকা পড়বে)
      if (i === levelSize - 1) {
        result.push(node.val);
      }

      // পরের লেভেলের জন্য বাম ও ডান চাইল্ড থাকলে কিউতে যোগ করি (অবশ্যই বাম আগে, ডান পরে)
      if (node.left !== null) queue.push(node.left);
      if (node.right !== null) queue.push(node.right);
    }
  }

  return result;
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
  console.log("--- LeetCode 199: Binary Tree Right Side View ---\n");

  // Test 1: [1, 2, 3, null, 5, null, 4]
  const t1 = new TreeNode(
    1,
    new TreeNode(2, null, new TreeNode(5)),
    new TreeNode(3, null, new TreeNode(4))
  );
  assertEqual(rightSideView(t1), [1, 3, 4], "Standard tree [1,2,3,null,5,null,4]");

  // Test 2: Left branch deeper than right branch [1, 2, 3, 4, null, null, null, 5]
  const t2 = new TreeNode(
    1,
    new TreeNode(2, new TreeNode(4, new TreeNode(5), null), null),
    new TreeNode(3)
  );
  assertEqual(rightSideView(t2), [1, 3, 4, 5], "Left branch deeper than right");

  // Test 3: Empty tree
  assertEqual(rightSideView(null), [], "Empty tree (null)");

  // Naive sanity check
  assertEqual(rightSideViewNaive(t1), [1, 3, 4], "Naive approach sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
