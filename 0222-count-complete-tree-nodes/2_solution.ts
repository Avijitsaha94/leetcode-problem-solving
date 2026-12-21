/**
 * 222. Count Complete Tree Nodes
 * 
 * Algorithm: Perfect-Subtree Shortcut (O(log^2 n) Sublinear Time)
 * Time Complexity:  O((log n)^2) - At each of O(log n) recursion levels, at least one subtree is perfect.
 * Space Complexity: O(log n)     - Recursion call stack depth equals tree height.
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

function countNodes(root: TreeNode | null): number {
  if (root === null) return 0;

  let leftHeight: number = 0;
  let leftPtr: TreeNode | null = root;
  while (leftPtr !== null) {
    leftHeight++;
    leftPtr = leftPtr.left;
  }

  let rightHeight: number = 0;
  let rightPtr: TreeNode | null = root;
  while (rightPtr !== null) {
    rightHeight++;
    rightPtr = rightPtr.right;
  }

  // If left-most and right-most depths are equal, this subtree is a Perfect Binary Tree (2^h - 1 nodes)
  if (leftHeight === rightHeight) {
    return (1 << leftHeight) - 1;
  }

  // Otherwise, recurse (one of the two subtrees is guaranteed to be perfect)
  return 1 + countNodes(root.left) + countNodes(root.right);
}

// ----------------- Test Runner / Verification -----------------
function runTests(): void {
  console.log("--- Running Tests for LeetCode 222: Count Complete Tree Nodes ---\n");

  // Test 1: [1, 2, 3, 4, 5, 6]
  const t1 = new TreeNode(
    1,
    new TreeNode(2, new TreeNode(4), new TreeNode(5)),
    new TreeNode(3, new TreeNode(6), null)
  );
  console.log("Test 1:", countNodes(t1), "| Expected: 6");

  // Test 2: Empty tree
  console.log("Test 2 (null):", countNodes(null), "| Expected: 0");

  // Test 3: Single node
  console.log("Test 3 ([1]):", countNodes(new TreeNode(1)), "| Expected: 1");

  // Test 4: Perfect binary tree [1, 2, 3, 4, 5, 6, 7]
  const t4 = new TreeNode(
    1,
    new TreeNode(2, new TreeNode(4), new TreeNode(5)),
    new TreeNode(3, new TreeNode(6), new TreeNode(7))
  );
  console.log("Test 4 (Perfect 7 nodes):", countNodes(t4), "| Expected: 7");
}

runTests();
