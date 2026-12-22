/**
 * 102. Binary Tree Level Order Traversal
 *
 * Algorithm: Breadth-First Search (Level-Order Traversal with Index-Pointer Queue)
 * Time Complexity:  O(n) - Every node is enqueued and visited once in O(1).
 * Space Complexity: O(n) - Queue holds at most one level of nodes; output stores all n values.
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

function levelOrder(root: TreeNode | null): number[][] {
  if (root === null) return [];

  const result: number[][] = [];
  const queue: TreeNode[] = [root];
  let head: number = 0; // Index pointer avoids O(n) array shift() overhead

  while (head < queue.length) {
    const levelSize: number = queue.length - head;
    const currentLevel: number[] = [];

    for (let i: number = 0; i < levelSize; i++) {
      const node: TreeNode = queue[head++];
      currentLevel.push(node.val);

      if (node.left !== null) queue.push(node.left);
      if (node.right !== null) queue.push(node.right);
    }

    result.push(currentLevel);
  }

  return result;
}

// ----------------- Test Runner / Verification -----------------
function runTests(): void {
  console.log("--- Running Tests for LeetCode 102: Binary Tree Level Order Traversal ---\n");

  // Test 1: [3, 9, 20, null, null, 15, 7]
  const t1 = new TreeNode(
    3,
    new TreeNode(9),
    new TreeNode(20, new TreeNode(15), new TreeNode(7))
  );
  console.log("Test 1:", JSON.stringify(levelOrder(t1)), "| Expected: [[3],[9,20],[15,7]]");

  // Test 2: [1]
  const t2 = new TreeNode(1);
  console.log("Test 2:", JSON.stringify(levelOrder(t2)), "| Expected: [[1]]");

  // Test 3: []
  console.log("Test 3:", JSON.stringify(levelOrder(null)), "| Expected: []");
}

runTests();
