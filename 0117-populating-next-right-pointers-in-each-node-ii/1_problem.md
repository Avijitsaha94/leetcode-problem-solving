# 117. Populating Next Right Pointers in Each Node II

- **Difficulty:** Medium
- **Category:** Linked List, Tree, Depth-First Search, Breadth-First Search, Binary Tree
- **LeetCode Reference:** [LeetCode 117 - Populating Next Right Pointers in Each Node II](https://leetcode.com/problems/populating-next-right-pointers-in-each-node-ii/)

---

### Problem Summary

Given a binary tree:
```ts
class _Node {
  val: number
  left: _Node | null
  right: _Node | null
  next: _Node | null
}
```
Populate each `next` pointer to point to its **next right node**. If there is no next right node, the `next` pointer should be set to `null`.

Initially, all `next` pointers are set to `null`.

---

### Examples

#### Example 1:
- **Input:** `root = [1, 2, 3, 4, 5, null, 7]`
- **Output:** `[1, #, 2, 3, #, 4, 5, 7, #]`
- **Explanation:** Level 0: `1 -> null`; Level 1: `2 -> 3 -> null`; Level 2: `4 -> 5 -> 7 -> null`.

#### Example 2:
- **Input:** `root = []`
- **Output:** `[]`

---

### Constraints:
- The number of nodes in the tree is in the range `[0, 6000]`.
- `-100 <= Node.val <= 100`

---

### Follow-up:
- You may only use **constant extra space ($O(1)$)**.
- The recursive approach is fine. You may assume implicit stack space does not count as extra space for this problem.
