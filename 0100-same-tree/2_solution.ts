/**
 * 100. Same Tree
 * 
 * Algorithm: Simultaneous Recursive DFS (Structural + Value Comparison)
 * Time Complexity:  O(n) - Visits each pair of nodes at most once (stops early on mismatch).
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

function isSameTree(p: TreeNode | null, q: TreeNode | null): boolean {
  // Both subtrees are empty -> identical
  if (p === null && q === null) return true;

  // One is empty or values differ -> not identical
  if (p === null || q === null || p.val !== q.val) return false;

  // Both left subtrees AND both right subtrees must match
  return isSameTree(p.left, q.left) && isSameTree(p.right, q.right);
}

// ----------------- Test Runner / Verification -----------------
function runTests(): void {
  console.log("--- Running Tests for LeetCode 100: Same Tree ---\n");

  // Test 1: Identical trees [1, 2, 3]
  const p1 = new TreeNode(1, new TreeNode(2), new TreeNode(3));
  const q1 = new TreeNode(1, new TreeNode(2), new TreeNode(3));
  console.log("Test 1:", isSameTree(p1, q1), "| Expected: true");

  // Test 2: Structural mismatch [1, 2] vs [1, null, 2]
  const p2 = new TreeNode(1, new TreeNode(2), null);
  const q2 = new TreeNode(1, null, new TreeNode(2));
  console.log("Test 2:", isSameTree(p2, q2), "| Expected: false");

  // Test 3: Value mismatch [1, 2, 1] vs [1, 1, 2]
  const p3 = new TreeNode(1, new TreeNode(2), new TreeNode(1));
  const q3 = new TreeNode(1, new TreeNode(1), new TreeNode(2));
  console.log("Test 3:", isSameTree(p3, q3), "| Expected: false");

  // Test 4: Both empty
  console.log("Test 4 (null, null):", isSameTree(null, null), "| Expected: true");
}

runTests();
