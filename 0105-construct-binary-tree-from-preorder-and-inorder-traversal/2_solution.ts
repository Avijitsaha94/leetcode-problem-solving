/**
 * 105. Construct Binary Tree from Preorder and Inorder Traversal
 * 
 * Algorithm: Divide & Conquer + Hash Map (O(1) Inorder Lookup) + Preorder Cursor
 * Time Complexity:  O(n) - Each node is created once with O(1) index lookup.
 * Space Complexity: O(n) - Stores inorder index map and recursion call stack.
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

function buildTree(preorder: number[], inorder: number[]): TreeNode | null {
  // Map each value to its index in inorder for O(1) splitting
  const inorderIndex = new Map<number, number>();
  for (let i: number = 0; i < inorder.length; i++) {
    inorderIndex.set(inorder[i], i);
  }

  let preorderIdx: number = 0;

  function build(inLeft: number, inRight: number): TreeNode | null {
    if (inLeft > inRight) return null;

    // Preorder visits Root -> Left -> Right, so next element is always the subtree root
    const rootVal: number = preorder[preorderIdx++];
    const root = new TreeNode(rootVal);

    // Split inorder range into left subtree [inLeft..mid-1] and right subtree [mid+1..inRight]
    const mid: number = inorderIndex.get(rootVal)!;

    // Must build left subtree before right subtree to match preorder sequence
    root.left = build(inLeft, mid - 1);
    root.right = build(mid + 1, inRight);

    return root;
  }

  return build(0, inorder.length - 1);
}

// ----------------- Test Runner / Verification -----------------
function toInorder(root: TreeNode | null, res: number[] = []): number[] {
  if (!root) return res;
  toInorder(root.left, res);
  res.push(root.val);
  toInorder(root.right, res);
  return res;
}

function toPreorder(root: TreeNode | null, res: number[] = []): number[] {
  if (!root) return res;
  res.push(root.val);
  toPreorder(root.left, res);
  toPreorder(root.right, res);
  return res;
}

function runTests(): void {
  console.log("--- Running Tests for LeetCode 105: Construct Binary Tree ---\n");

  const pre1 = [3, 9, 20, 15, 7];
  const in1 = [9, 3, 15, 20, 7];
  const tree1 = buildTree(pre1, in1);
  console.log("Test 1 Preorder:", JSON.stringify(toPreorder(tree1)), "| Expected:", JSON.stringify(pre1));
  console.log("Test 1 Inorder :", JSON.stringify(toInorder(tree1)), "| Expected:", JSON.stringify(in1));

  const pre2 = [-1];
  const in2 = [-1];
  const tree2 = buildTree(pre2, in2);
  console.log("Test 2 Preorder:", JSON.stringify(toPreorder(tree2)), "| Expected: [-1]");
}

runTests();
