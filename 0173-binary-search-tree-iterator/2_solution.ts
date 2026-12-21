/**
 * 173. Binary Search Tree Iterator
 * 
 * Algorithm: Controlled Iterative In-Order Traversal via Stack
 * Time Complexity:  Average O(1) for `next()`, O(1) for `hasNext()` (each node pushed/popped once).
 * Space Complexity: O(h) - Stack stores at most the height h of the tree at any time.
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

class BSTIterator {
  private stack: TreeNode[];

  constructor(root: TreeNode | null) {
    this.stack = [];
    this.pushLeftBranch(root);
  }

  private pushLeftBranch(node: TreeNode | null): void {
    while (node !== null) {
      this.stack.push(node);
      node = node.left;
    }
  }

  next(): number {
    const smallestNode: TreeNode = this.stack.pop()!;
    // After visiting a node, its right subtree's leftmost path becomes the next smallest
    if (smallestNode.right !== null) {
      this.pushLeftBranch(smallestNode.right);
    }
    return smallestNode.val;
  }

  hasNext(): boolean {
    return this.stack.length > 0;
  }
}

// ----------------- Test Runner / Verification -----------------
function runTests(): void {
  console.log("--- Running Tests for LeetCode 173: Binary Search Tree Iterator ---\n");

  // BST: [7, 3, 15, null, null, 9, 20]
  const root = new TreeNode(
    7,
    new TreeNode(3),
    new TreeNode(15, new TreeNode(9), new TreeNode(20))
  );

  const iterator = new BSTIterator(root);
  console.log("next():", iterator.next(), "| Expected: 3");
  console.log("next():", iterator.next(), "| Expected: 7");
  console.log("hasNext():", iterator.hasNext(), "| Expected: true");
  console.log("next():", iterator.next(), "| Expected: 9");
  console.log("hasNext():", iterator.hasNext(), "| Expected: true");
  console.log("next():", iterator.next(), "| Expected: 15");
  console.log("hasNext():", iterator.hasNext(), "| Expected: true");
  console.log("next():", iterator.next(), "| Expected: 20");
  console.log("hasNext():", iterator.hasNext(), "| Expected: false");
}

runTests();
