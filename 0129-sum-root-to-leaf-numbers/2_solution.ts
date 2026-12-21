/**
 * 129. Sum Root to Leaf Numbers
 * 
 * Algorithm: Top-Down Recursive DFS (Building Number via currentNum * 10 + val)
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

function sumNumbers(root: TreeNode | null): number {
  function dfs(node: TreeNode | null, currentNum: number): number {
    if (node === null) return 0;

    // Shift previous digits left by 1 decimal place and append current digit
    const nextNum: number = currentNum * 10 + node.val;

    // Only leaf nodes contribute a complete root-to-leaf number
    if (node.left === null && node.right === null) {
      return nextNum;
    }

    return dfs(node.left, nextNum) + dfs(node.right, nextNum);
  }

  return dfs(root, 0);
}

// ----------------- Test Runner / Verification -----------------
function runTests(): void {
  console.log("--- Running Tests for LeetCode 129: Sum Root to Leaf Numbers ---\n");

  // Test 1: [1, 2, 3] -> 12 + 13 = 25
  const t1 = new TreeNode(1, new TreeNode(2), new TreeNode(3));
  console.log("Test 1:", sumNumbers(t1), "| Expected: 25");

  // Test 2: [4, 9, 0, 5, 1] -> 495 + 491 + 40 = 1026
  const t2 = new TreeNode(
    4,
    new TreeNode(9, new TreeNode(5), new TreeNode(1)),
    new TreeNode(0)
  );
  console.log("Test 2:", sumNumbers(t2), "| Expected: 1026");

  // Test 3: Single node [7]
  console.log("Test 3 ([7]):", sumNumbers(new TreeNode(7)), "| Expected: 7");

  // Test 4: Leading zero [0, 1]
  const t4 = new TreeNode(0, new TreeNode(1), null);
  console.log("Test 4 ([0, 1]):", sumNumbers(t4), "| Expected: 1");
}

runTests();
