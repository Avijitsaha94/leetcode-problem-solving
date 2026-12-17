/**
 * 104. Maximum Depth of Binary Tree
 * 
 * Algorithm: Recursive Depth-First Search (DFS)
 * Time Complexity:  O(n) - Visits every node in the binary tree once.
 * Space Complexity: O(h) - Recursion call stack proportional to tree height h (O(log n) balanced, O(n) skewed).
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

function maxDepth(root: TreeNode | null): number {
  // Base case: an empty subtree has depth 0
  if (root === null) return 0;

  // Depth of current node = 1 + deeper of its left and right subtrees
  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}

// ----------------- Test Runner / Verification -----------------
function runTests(): void {
  console.log("--- Running Tests for LeetCode 104: Maximum Depth of Binary Tree ---\n");

  // Test 1: [3, 9, 20, null, null, 15, 7]
  const t1 = new TreeNode(
    3,
    new TreeNode(9),
    new TreeNode(20, new TreeNode(15), new TreeNode(7))
  );
  console.log("Test 1:", maxDepth(t1), "| Expected: 3");

  // Test 2: [1, null, 2]
  const t2 = new TreeNode(1, null, new TreeNode(2));
  console.log("Test 2:", maxDepth(t2), "| Expected: 2");

  // Test 3: Empty tree
  console.log("Test 3 (null):", maxDepth(null), "| Expected: 0");

  // Test 4: Single node
  console.log("Test 4 (single node):", maxDepth(new TreeNode(42)), "| Expected: 1");
}

runTests();
