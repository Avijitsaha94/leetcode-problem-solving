/**
 * 226. Invert Binary Tree
 * 
 * Algorithm: Recursive DFS (Pre-Order Child Swapping)
 * Time Complexity:  O(n) - Visits and swaps children of every node once.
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

function invertTree(root: TreeNode | null): TreeNode | null {
  if (root === null) return null;

  // Swap left and right subtrees at the current node
  const temp: TreeNode | null = root.left;
  root.left = root.right;
  root.right = temp;

  // Recursively invert the left and right subtrees
  invertTree(root.left);
  invertTree(root.right);

  return root;
}

// ----------------- Test Runner / Verification -----------------
function levelOrder(root: TreeNode | null): (number | null)[] {
  if (!root) return [];
  const res: (number | null)[] = [];
  const queue: (TreeNode | null)[] = [root];
  while (queue.length > 0) {
    const node = queue.shift()!;
    if (node) {
      res.push(node.val);
      queue.push(node.left, node.right);
    }
  }
  return res;
}

function runTests(): void {
  console.log("--- Running Tests for LeetCode 226: Invert Binary Tree ---\n");

  // Test 1: [4, 2, 7, 1, 3, 6, 9]
  const t1 = new TreeNode(
    4,
    new TreeNode(2, new TreeNode(1), new TreeNode(3)),
    new TreeNode(7, new TreeNode(6), new TreeNode(9))
  );
  console.log("Test 1:", JSON.stringify(levelOrder(invertTree(t1))), "| Expected: [4,7,2,9,6,3,1]");

  // Test 2: [2, 1, 3]
  const t2 = new TreeNode(2, new TreeNode(1), new TreeNode(3));
  console.log("Test 2:", JSON.stringify(levelOrder(invertTree(t2))), "| Expected: [2,3,1]");

  // Test 3: Empty tree
  console.log("Test 3 (null):", invertTree(null), "| Expected: null");
}

runTests();
