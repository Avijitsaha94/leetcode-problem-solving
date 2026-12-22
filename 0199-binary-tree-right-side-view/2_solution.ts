/**
 * 199. Binary Tree Right Side View
 * 
 * Algorithm: Breadth-First Search (Level-Order Traversal — Rightmost Node per Level)
 * Time Complexity:  O(n) - Every node is enqueued and dequeued once.
 * Space Complexity: O(w) - Queue holds at most the maximum width w of the tree (<= n/2).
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

function rightSideView(root: TreeNode | null): number[] {
  if (root === null) return [];

  const result: number[] = [];
  const queue: TreeNode[] = [root];

  while (queue.length > 0) {
    const levelSize: number = queue.length;

    for (let i: number = 0; i < levelSize; i++) {
      const node: TreeNode = queue.shift()!;

      // The last node processed in each level is the rightmost visible node
      if (i === levelSize - 1) {
        result.push(node.val);
      }

      if (node.left !== null) queue.push(node.left);
      if (node.right !== null) queue.push(node.right);
    }
  }

  return result;
}

// ----------------- Test Runner / Verification -----------------
function runTests(): void {
  console.log("--- Running Tests for LeetCode 199: Binary Tree Right Side View ---\n");

  // Test 1: [1, 2, 3, null, 5, null, 4]
  const t1 = new TreeNode(
    1,
    new TreeNode(2, null, new TreeNode(5)),
    new TreeNode(3, null, new TreeNode(4))
  );
  console.log("Test 1:", JSON.stringify(rightSideView(t1)), "| Expected: [1,3,4]");

  // Test 2: Left branch deeper than right branch [1, 2, 3, 4, null, null, null, 5]
  const t2 = new TreeNode(
    1,
    new TreeNode(2, new TreeNode(4, new TreeNode(5), null), null),
    new TreeNode(3)
  );
  console.log("Test 2:", JSON.stringify(rightSideView(t2)), "| Expected: [1,3,4,5]");

  // Test 3: Empty tree
  console.log("Test 3 (null):", JSON.stringify(rightSideView(null)), "| Expected: []");
}

runTests();
