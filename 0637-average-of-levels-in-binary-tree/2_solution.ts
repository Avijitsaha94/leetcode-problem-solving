/**
 * 637. Average of Levels in Binary Tree
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Naive - O(n^2) worst-case time):
 *    প্রথমে গাছের উচ্চতা (height `h`) বের করি। এরপর প্রতিটি লেভেল `0` থেকে
 *    `h - 1`-এর জন্য আলাদাভাবে পুরো গাছ ট্রাভার্স করে ওই গভীরতার নোডগুলো যোগ করি।
 *    সমস্যা (Bottleneck): প্রতি লেভেলের জন্য বারবার রুট থেকে ট্রাভার্স করতে হচ্ছে।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - BFS Level-Order, O(n) time, O(n) space):
 *    Queue দিয়ে Breadth-First Search (BFS) চালিয়ে এক পাসেই প্রতিটি লেভেল আলাদাভাবে
 *    প্রসেস করব! প্রতিটি লেভেল শুরুতে `levelSize = queue.length - head` নিয়ে ওই
 *    নির্দিষ্ট সংখ্যক নোডের যোগফল (`levelSum`) বের করে গড় হিসাব করব।
 *    এখানে `queue.shift()`-এর বদলে ইনডেক্স পয়েন্টার `head++` ব্যবহার করা হয়েছে,
 *    কারণ JS-এ `shift()`-এর সময় O(n) লাগে, কিন্তু `head++` মাত্র O(1)!
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): [3, 9, 20, null, null, 15, 7]
 *    - Level 0: queue=[3], size=1 -> sum=3, avg=3 -> push 9, 20
 *    - Level 1: size=2 -> pop 9, 20 -> sum=29, avg=14.5 -> push 15, 7
 *    - Level 2: size=2 -> pop 15, 7 -> sum=22, avg=11
 *    - ফলাফল: [3, 14.5, 11]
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

// --- Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function averageOfLevels(root: TreeNode | null): number[] {
  // গাছ খালি হলে কোনো লেভেল নেই
  if (root === null) return [];

  const averages: number[] = [];
  // BFS-এর জন্য Queue, শুরুতে রুট নোড রাখি
  const queue: TreeNode[] = [root];
  // array.shift() O(n) সময় নেয়, তাই O(1)-এ নোড বের করতে ইনডেক্স পয়েন্টার head ব্যবহার করি
  let head: number = 0;

  // যতক্ষণ queue-তে প্রসেস করার মতো নোড বাকি আছে
  while (head < queue.length) {
    // এই মুহূর্তে queue-তে বাকি থাকা সব নোডই বর্তমান লেভেলের অংশ (লুপে নতুন চাইল্ড যোগ হওয়ার আগে)
    const levelSize: number = queue.length - head;
    let levelSum: number = 0;

    // বর্তমান লেভেলের ঠিক levelSize সংখ্যক নোড প্রসেস করি
    for (let i: number = 0; i < levelSize; i++) {
      const node: TreeNode = queue[head++];
      levelSum += node.val;

      // পরের লেভেলের জন্য বাম ও ডান চাইল্ড থাকলে queue-তে যোগ করি
      if (node.left !== null) queue.push(node.left);
      if (node.right !== null) queue.push(node.right);
    }

    // এই লেভেলের গড় ফলাফলে যোগ করি
    averages.push(levelSum / levelSize);
  }

  return averages;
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
  console.log("--- Running Tests for LeetCode 637: Average of Levels in Binary Tree ---\n");

  const t1 = new TreeNode(
    3,
    new TreeNode(9),
    new TreeNode(20, new TreeNode(15), new TreeNode(7))
  );
  assertEqual(averageOfLevels(t1), [3, 14.5, 11], "Standard tree [3,9,20,null,null,15,7]");

  const t2 = new TreeNode(
    3,
    new TreeNode(9, new TreeNode(15), new TreeNode(7)),
    new TreeNode(20)
  );
  assertEqual(averageOfLevels(t2), [3, 14.5, 11], "Left-heavy tree [3,9,20,15,7]");

  const t3 = new TreeNode(2147483647, new TreeNode(2147483647), new TreeNode(2147483647));
  assertEqual(averageOfLevels(t3), [2147483647, 2147483647], "Large 32-bit values");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
