/**
 * 108. Convert Sorted Array to Binary Search Tree
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Skewed BST ভুল -> Divide & Conquer Middle Root)
 * ============================================================================
 * ১. সাধারণ ভুল চিন্তা (বাম দিক থেকে এক এক করে ইনসার্ট করা):
 *    `nums` সাজানো থাকায় শুরু থেকে (`-10 -> -3 -> 0 -> 5 -> 9`) BST-তে ইনসার্ট
 *    করলে সেটি একটি লম্বা শিকলের মতো (Linked List / Skewed Tree) হয়ে যাবে!
 *    যা **height-balanced** নয়!
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - Divide & Conquer):
 *    সবসময় বর্তমান অংশের **`[left, right]` মাঝখানের এলিমেন্ট (`mid`)**-কে রুট বানাই!
 *    - বামপাশের সব সংখ্যা `[left, mid - 1]` ছোট -> হবে **বাম সাবট্রি**!
 *    - ডানপাশের সব সংখ্যা `[mid + 1, right]` বড় -> হবে **ডান সাবট্রি**!
 *    প্রতিবার সমান দুই ভাগে ভাগ হওয়ায় ট্রি-টি সবসময়ই **height-balanced** হয়!
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): nums = [-10, -3, 0, 5, 9]
 *    - build(0, 4): mid=2 -> root = 0
 *      - left = build(0, 1): mid=0 -> node = -10, right child = build(1, 1) = -3
 *      - right = build(3, 4): mid=3 -> node = 5, right child = build(4, 4) = 9
 *
 * Time Complexity:  O(n)     - প্রতিটি এলিমেন্ট ঠিক একবার TreeNode হিসেবে তৈরি হয়।
 * Space Complexity: O(log n) - ব্যালেন্সড ট্রির রিকার্সন স্ট্যাকের উচ্চতা (আউটপুট বাদে)।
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

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function sortedArrayToBST(nums: number[]): TreeNode | null {
  // nums[left..right] অংশটুকু দিয়ে একটি height-balanced BST তৈরি করার হেল্পার
  function build(left: number, right: number): TreeNode | null {
    // বেস কেস: রেঞ্জ খালি হয়ে গেলে এখানে কোনো নোড নেই, তাই null রিটার্ন
    if (left > right) return null;

    // ওভারফ্লো-নিরাপদ উপায়ে মাঝের ইনডেক্স বের করি
    const mid: number = left + Math.floor((right - left) / 2);

    // মাঝের সংখ্যাটিকে বর্তমান সাবট্রির রুট বানাই
    const node = new TreeNode(nums[mid]);

    // বাম অংশ [left, mid - 1] দিয়ে বাম সাবট্রি তৈরি করি (সবাই node.val-এর চেয়ে ছোট)
    node.left = build(left, mid - 1);
    // ডান অংশ [mid + 1, right] দিয়ে ডান সাবট্রি তৈরি করি (সবাই node.val-এর চেয়ে বড়)
    node.right = build(mid + 1, right);

    return node;
  }

  // পুরো অ্যারে [0, nums.length - 1] নিয়ে নির্মাণ শুরু করি
  return build(0, nums.length - 1);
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

function getInorder(node: TreeNode | null, out: number[] = []): number[] {
  if (node === null) return out;
  getInorder(node.left, out);
  out.push(node.val);
  getInorder(node.right, out);
  return out;
}

function isBalanced(node: TreeNode | null): boolean {
  function height(n: TreeNode | null): number {
    if (n === null) return 0;
    const l = height(n.left);
    const r = height(n.right);
    if (l === -1 || r === -1 || Math.abs(l - r) > 1) return -1;
    return 1 + Math.max(l, r);
  }
  return height(node) !== -1;
}

function runTests(): void {
  console.log("--- LeetCode 108: Convert Sorted Array to Binary Search Tree ---\n");

  const nums1 = [-10, -3, 0, 5, 9];
  const tree1 = sortedArrayToBST(nums1);
  assertEqual(getInorder(tree1), nums1, "Example 1 In-Order matches sorted input");
  assertEqual(isBalanced(tree1), true, "Example 1 is height-balanced");

  const nums2 = [1, 3];
  const tree2 = sortedArrayToBST(nums2);
  assertEqual(getInorder(tree2), nums2, "Example 2 In-Order matches sorted input");
  assertEqual(isBalanced(tree2), true, "Example 2 is height-balanced");

  const nums3 = [42];
  const tree3 = sortedArrayToBST(nums3);
  assertEqual(getInorder(tree3), nums3, "Single element BST");
  assertEqual(isBalanced(tree3), true, "Single element is balanced");
}

runTests();

export {}; // ফাইলটিকে আলাদা TypeScript মডিউল হিসেবে রাখে, যাতে অন্য ফাইলের সাথে নাম কনফ্লিক্ট না হয়
