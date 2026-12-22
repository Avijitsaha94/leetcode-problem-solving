/**
 * 637. Average of Levels in Binary Tree
 * 
 * Algorithm: Breadth-First Search (Level-Order Traversal with Index-Pointer Queue)
 * Time Complexity:  O(n) - Every node is enqueued and visited once in O(1).
 * Space Complexity: O(n) - Queue holds nodes level by level.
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

function averageOfLevels(root: TreeNode | null): number[] {
  if (root === null) return [];

  const averages: number[] = [];
  const queue: TreeNode[] = [root];
  let head: number = 0; // Index pointer avoids O(n) array shift() overhead

  while (head < queue.length) {
    const levelSize: number = queue.length - head;
    let levelSum: number = 0;

    for (let i: number = 0; i < levelSize; i++) {
      const node: TreeNode = queue[head++];
      levelSum += node.val;

      if (node.left !== null) queue.push(node.left);
      if (node.right !== null) queue.push(node.right);
    }

    averages.push(levelSum / levelSize);
  }

  return averages;
}

// ----------------- Test Runner / Verification -----------------
function runTests(): void {
  console.log("--- Running Tests for LeetCode 637: Average of Levels in Binary Tree ---\n");

  // Test 1: [3, 9, 20, null, null, 15, 7]
  const t1 = new TreeNode(
    3,
    new TreeNode(9),
    new TreeNode(20, new TreeNode(15), new TreeNode(7))
  );
  console.log("Test 1:", JSON.stringify(averageOfLevels(t1)), "| Expected: [3,14.5,11]");

  // Test 2: [3, 9, 20, 15, 7]
  const t2 = new TreeNode(
    3,
    new TreeNode(9, new TreeNode(15), new TreeNode(7)),
    new TreeNode(20)
  );
  console.log("Test 2:", JSON.stringify(averageOfLevels(t2)), "| Expected: [3,14.5,11]");

  // Test 3: Large 32-bit values
  const t3 = new TreeNode(2147483647, new TreeNode(2147483647), new TreeNode(2147483647));
  console.log("Test 3 (large ints):", JSON.stringify(averageOfLevels(t3)), "| Expected: [2147483647,2147483647]");
}

runTests();
