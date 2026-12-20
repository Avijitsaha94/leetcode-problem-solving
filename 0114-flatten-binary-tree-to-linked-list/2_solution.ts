/**
 * 114. Flatten Binary Tree to Linked List
 * 
 * Algorithm: Morris-Style Iterative Rewiring
 * Time Complexity:  O(n) - Each node is visited at most twice.
 * Space Complexity: O(1) - Strictly in-place without recursion stack or auxiliary list.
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

function flatten(root: TreeNode | null): void {
  let curr: TreeNode | null = root;

  while (curr !== null) {
    if (curr.left !== null) {
      // Find the rightmost node in the left subtree (preorder predecessor of curr.right)
      let predecessor: TreeNode = curr.left;
      while (predecessor.right !== null) {
        predecessor = predecessor.right;
      }

      // Attach curr's right subtree to the end of the left subtree
      predecessor.right = curr.right;

      // Move left subtree to the right and clear left pointer
      curr.right = curr.left;
      curr.left = null;
    }

    // Advance down the flattened right chain
    curr = curr.right;
  }
}

// ----------------- Test Runner / Verification -----------------
function flattenedToArray(root: TreeNode | null): number[] {
  const res: number[] = [];
  let curr = root;
  while (curr !== null) {
    if (curr.left !== null) {
      throw new Error(`Left pointer at node ${curr.val} is not null!`);
    }
    res.push(curr.val);
    curr = curr.right;
  }
  return res;
}

function runTests(): void {
  console.log("--- Running Tests for LeetCode 114: Flatten Binary Tree to Linked List ---\n");

  // Test 1: [1, 2, 5, 3, 4, null, 6]
  const t1 = new TreeNode(
    1,
    new TreeNode(2, new TreeNode(3), new TreeNode(4)),
    new TreeNode(5, null, new TreeNode(6))
  );
  flatten(t1);
  console.log("Test 1:", JSON.stringify(flattenedToArray(t1)), "| Expected: [1,2,3,4,5,6]");

  // Test 2: Empty tree
  flatten(null);
  console.log("Test 2 (null):", flattenedToArray(null), "| Expected: []");

  // Test 3: Single node
  const t3 = new TreeNode(0);
  flatten(t3);
  console.log("Test 3 ([0]):", JSON.stringify(flattenedToArray(t3)), "| Expected: [0]");
}

runTests();
