/**
 * 103. Binary Tree Zigzag Level Order Traversal
 *
 * Algorithm: Breadth-First Search (Level-Order Traversal with Pre-Allocated Zigzag Indexing)
 * Time Complexity:  O(n) - Every node is visited once and placed directly at its final index in O(1).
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

function zigzagLevelOrder(root: TreeNode | null): number[][] {
  if (root === null) return [];

  const result: number[][] = [];
  const queue: TreeNode[] = [root];
  let head: number = 0; // Index pointer avoids O(n) array shift() overhead
  let leftToRight: boolean = true;

  while (head < queue.length) {
    const levelSize: number = queue.length - head;
    const currentLevel: number[] = new Array<number>(levelSize);

    for (let i: number = 0; i < levelSize; i++) {
      const node: TreeNode = queue[head++];
      const insertIndex: number = leftToRight ? i : levelSize - 1 - i;
      currentLevel[insertIndex] = node.val;

      if (node.left !== null) queue.push(node.left);
      if (node.right !== null) queue.push(node.right);
    }

    result.push(currentLevel);
    leftToRight = !leftToRight;
  }

  return result;
}

// ----------------- Test Runner / Verification -----------------
function runTests(): void {
  console.log("--- Running Tests for LeetCode 103: Binary Tree Zigzag Level Order Traversal ---\n");

  // Test 1: [3, 9, 20, null, null, 15, 7]
  const t1 = new TreeNode(
    3,
    new TreeNode(9),
    new TreeNode(20, new TreeNode(15), new TreeNode(7))
  );
  console.log("Test 1:", JSON.stringify(zigzagLevelOrder(t1)), "| Expected: [[3],[20,9],[15,7]]");

  // Test 2: [1]
  const t2 = new TreeNode(1);
  console.log("Test 2:", JSON.stringify(zigzagLevelOrder(t2)), "| Expected: [[1]]");

  // Test 3: []
  console.log("Test 3:", JSON.stringify(zigzagLevelOrder(null)), "| Expected: []");

  // Test 4: [1, 2, 3, 4, null, null, 5] -> [[1],[3,2],[4,5]]
  const t4 = new TreeNode(
    1,
    new TreeNode(2, new TreeNode(4), null),
    new TreeNode(3, null, new TreeNode(5))
  );
  console.log("Test 4:", JSON.stringify(zigzagLevelOrder(t4)), "| Expected: [[1],[3,2],[4,5]]");
}

runTests();
