/**
 * 124. Binary Tree Maximum Path Sum
 * 
 * Algorithm: Bottom-Up Post-Order DFS (Split Locally, Return Single-Branch Gain)
 * Time Complexity:  O(n) - Visits every node once.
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

function maxPathSum(root: TreeNode | null): number {
  let maxSum: number = -Infinity;

  function maxGain(node: TreeNode | null): number {
    if (node === null) return 0;

    // Ignore negative contributions from left or right subtrees
    const leftGain: number = Math.max(0, maxGain(node.left));
    const rightGain: number = Math.max(0, maxGain(node.right));

    // Option 1: Path arches through `node` (cannot extend further upward)
    const archSum: number = node.val + leftGain + rightGain;
    if (archSum > maxSum) {
      maxSum = archSum;
    }

    // Option 2: Return the best single-branch sum upward to the parent
    return node.val + Math.max(leftGain, rightGain);
  }

  maxGain(root);
  return maxSum;
}

// ----------------- Test Runner / Verification -----------------
function runTests(): void {
  console.log("--- Running Tests for LeetCode 124: Binary Tree Maximum Path Sum ---\n");

  // Test 1: [1, 2, 3] -> 2 + 1 + 3 = 6
  const t1 = new TreeNode(1, new TreeNode(2), new TreeNode(3));
  console.log("Test 1:", maxPathSum(t1), "| Expected: 6");

  // Test 2: [-10, 9, 20, null, null, 15, 7] -> 15 + 20 + 7 = 42
  const t2 = new TreeNode(
    -10,
    new TreeNode(9),
    new TreeNode(20, new TreeNode(15), new TreeNode(7))
  );
  console.log("Test 2:", maxPathSum(t2), "| Expected: 42");

  // Test 3: Single negative node [-3]
  console.log("Test 3 ([-3]):", maxPathSum(new TreeNode(-3)), "| Expected: -3");

  // Test 4: All negative nodes [-2, -1]
  const t4 = new TreeNode(-2, new TreeNode(-1), null);
  console.log("Test 4 ([-2, -1]):", maxPathSum(t4), "| Expected: -1");
}

runTests();
