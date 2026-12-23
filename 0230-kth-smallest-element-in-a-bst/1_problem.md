# 230. Kth Smallest Element in a BST

**Difficulty:** Medium  
**Topics:** Tree, Depth-First Search, Binary Search Tree, Binary Tree  
**Pattern:** BST In-Order Traversal (Iterative Early Exit)  
**Link:** [https://leetcode.com/problems/kth-smallest-element-in-a-bst/](https://leetcode.com/problems/kth-smallest-element-in-a-bst/)

---

## Problem Description

Given the `root` of a binary search tree, and an integer `k`, return *the `k`th smallest value (**1-indexed**) of all the values of the nodes in the tree*.

---

## Examples

### Example 1:
```text
    3
   / \
  1   4
   \
    2
```
- **Input:** `root = [3,1,4,null,2], k = 1`
- **Output:** `1`

### Example 2:
```text
        5
       / \
      3   6
     / \
    2   4
   /
  1
```
- **Input:** `root = [5,3,6,2,4,null,null,1], k = 3`
- **Output:** `3`

---

## Constraints

- The number of nodes in the tree is `n`.
- `1 <= k <= n <= 10^4`
- `0 <= Node.val <= 10^4`
