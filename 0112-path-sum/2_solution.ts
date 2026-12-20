/**
 * 112. Path Sum
 * 
 * Algorithm: Top-Down Recursive DFS (Subtracting Node Value Until Leaf)
 * Time Complexity:  O(n) - Visits each node at most once (stops early when a valid path is found).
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

function hasPathSum(root: TreeNode | null, targetSum: number): boolean {
  if (root === null) return false;

  // Check sum ONLY when reaching a true leaf node
  if (root.left === null && root.right === null) {
    return root.val === targetSum;
  }

  const remaining: number = targetSum - root.val;
  return hasPathSum(root.left, remaining) || hasPathSum(root.right, remaining);
}

// ----------------- Test Runner / Verification -----------------
function runTests(): void {
  console.log("--- Running Tests for LeetCode 112: Path Sum ---\n");

  // Test 1: [5,4,8,11,null,13,4,7,2,null,null,null,1], target = 22
  const t1 = new TreeNode(
    5,
    new TreeNode(4, new TreeNode(11, new TreeNode(7), new TreeNode(2))),
    new TreeNode(8, new TreeNode(13), new TreeNode(4, null, new TreeNode(1)))
  );
  console.log("Test 1 (target = 22):", hasPathSum(t1, 22), "| Expected: true");

  // Test 2: [1, 2, 3], target = 5
  const t2 = new TreeNode(1, new TreeNode(2), new TreeNode(3));
  console.log("Test 2 (target = 5):", hasPathSum(t2, 5), "| Expected: false");

  // Test 3: Empty tree, target = 0
  console.log("Test 3 (empty, target = 0):", hasPathSum(null, 0), "| Expected: false");

  // Test 4: Trap — partial path [1, 2], target = 1 (1 is NOT a leaf!)
  const t4 = new TreeNode(1, new TreeNode(2), null);
  console.log("Test 4 ([1, 2], target = 1):", hasPathSum(t4, 1), "| Expected: false");
}

runTests();
