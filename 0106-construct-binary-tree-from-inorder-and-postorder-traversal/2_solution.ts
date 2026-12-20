/**
 * 106. Construct Binary Tree from Inorder and Postorder Traversal
 * 
 * Algorithm: Divide & Conquer + Hash Map (O(1) Inorder Lookup) + Reverse Postorder Cursor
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

function buildTree(inorder: number[], postorder: number[]): TreeNode | null {
  const inorderIndex = new Map<number, number>();
  for (let i: number = 0; i < inorder.length; i++) {
    inorderIndex.set(inorder[i], i);
  }

  // Postorder is Left -> Right -> Root; reading backwards gives Root -> Right -> Left
  let postorderIdx: number = postorder.length - 1;

  function build(inLeft: number, inRight: number): TreeNode | null {
    if (inLeft > inRight) return null;

    const rootVal: number = postorder[postorderIdx--];
    const root = new TreeNode(rootVal);

    const mid: number = inorderIndex.get(rootVal)!;

    // Must build RIGHT subtree BEFORE left subtree when traversing postorder backwards
    root.right = build(mid + 1, inRight);
    root.left = build(inLeft, mid - 1);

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

function toPostorder(root: TreeNode | null, res: number[] = []): number[] {
  if (!root) return res;
  toPostorder(root.left, res);
  toPostorder(root.right, res);
  res.push(root.val);
  return res;
}

function runTests(): void {
  console.log("--- Running Tests for LeetCode 106: Construct Binary Tree (Inorder + Postorder) ---\n");

  const in1 = [9, 3, 15, 20, 7];
  const post1 = [9, 15, 7, 20, 3];
  const tree1 = buildTree(in1, post1);
  console.log("Test 1 Inorder  :", JSON.stringify(toInorder(tree1)), "| Expected:", JSON.stringify(in1));
  console.log("Test 1 Postorder:", JSON.stringify(toPostorder(tree1)), "| Expected:", JSON.stringify(post1));

  const in2 = [-1];
  const post2 = [-1];
  const tree2 = buildTree(in2, post2);
  console.log("Test 2 Postorder:", JSON.stringify(toPostorder(tree2)), "| Expected: [-1]");
}

runTests();
