/**
 * 236. Lowest Common Ancestor of a Binary Tree
 * 
 * Algorithm: Bottom-Up Post-Order DFS
 * Time Complexity:  O(n) - Visits each node at most once.
 * Space Complexity: O(h) - Recursion call stack proportional to tree height h.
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

function lowestCommonAncestor(
  root: TreeNode | null,
  p: TreeNode | null,
  q: TreeNode | null
): TreeNode | null {
  // Base case: null reached, OR current node is either p or q
  if (root === null || root === p || root === q) {
    return root;
  }

  const left: TreeNode | null = lowestCommonAncestor(root.left, p, q);
  const right: TreeNode | null = lowestCommonAncestor(root.right, p, q);

  // If p and q are found in opposite subtrees, current node is their LCA
  if (left !== null && right !== null) {
    return root;
  }

  // Otherwise propagate whichever side found p or q (or null if neither)
  return left !== null ? left : right;
}

// ----------------- Test Runner / Verification -----------------
function runTests(): void {
  console.log("--- Running Tests for LeetCode 236: Lowest Common Ancestor ---\n");

  const n7 = new TreeNode(7);
  const n4 = new TreeNode(4);
  const n6 = new TreeNode(6);
  const n2 = new TreeNode(2, n7, n4);
  const n5 = new TreeNode(5, n6, n2);
  const n0 = new TreeNode(0);
  const n8 = new TreeNode(8);
  const n1 = new TreeNode(1, n0, n8);
  const root = new TreeNode(3, n5, n1);

  // Test 1: p = 5, q = 1 -> 3
  console.log("Test 1 (5, 1):", lowestCommonAncestor(root, n5, n1)?.val, "| Expected: 3");

  // Test 2: p = 5, q = 4 (p is ancestor of q) -> 5
  console.log("Test 2 (5, 4):", lowestCommonAncestor(root, n5, n4)?.val, "| Expected: 5");

  // Test 3: p = 6, q = 4 -> 5
  console.log("Test 3 (6, 4):", lowestCommonAncestor(root, n6, n4)?.val, "| Expected: 5");
}

runTests();
