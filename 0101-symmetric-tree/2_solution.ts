/**
 * 101. Symmetric Tree
 * 
 * Algorithm: Recursive Mirror-DFS (Outer Pair + Inner Pair Comparison)
 * Time Complexity:  O(n) - Visits each symmetric pair of nodes at most once.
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

function isSymmetric(root: TreeNode | null): boolean {
  if (root === null) return true;

  function isMirror(left: TreeNode | null, right: TreeNode | null): boolean {
    if (left === null && right === null) return true;
    if (left === null || right === null || left.val !== right.val) return false;

    // Mirror condition: outer children match AND inner children match
    return isMirror(left.left, right.right) && isMirror(left.right, right.left);
  }

  return isMirror(root.left, root.right);
}

// ----------------- Test Runner / Verification -----------------
function runTests(): void {
  console.log("--- Running Tests for LeetCode 101: Symmetric Tree ---\n");

  // Test 1: Symmetric tree [1, 2, 2, 3, 4, 4, 3]
  const t1 = new TreeNode(
    1,
    new TreeNode(2, new TreeNode(3), new TreeNode(4)),
    new TreeNode(2, new TreeNode(4), new TreeNode(3))
  );
  console.log("Test 1:", isSymmetric(t1), "| Expected: true");

  // Test 2: Asymmetric tree [1, 2, 2, null, 3, null, 3]
  const t2 = new TreeNode(
    1,
    new TreeNode(2, null, new TreeNode(3)),
    new TreeNode(2, null, new TreeNode(3))
  );
  console.log("Test 2:", isSymmetric(t2), "| Expected: false");

  // Test 3: Single node
  console.log("Test 3 (single node):", isSymmetric(new TreeNode(1)), "| Expected: true");
}

runTests();
