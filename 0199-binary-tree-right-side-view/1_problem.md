# 199. Binary Tree Right Side View

- **Difficulty:** Medium
- **Category:** Tree, Depth-First Search (DFS), Breadth-First Search (BFS), Binary Tree
- **LeetCode Reference:** [LeetCode 199 - Binary Tree Right Side View](https://leetcode.com/problems/binary-tree-right-side-view/)

---

### Problem Summary

Given the `root` of a binary tree, imagine yourself standing on the **right side** of it, return *the values of the nodes you can see ordered from top to bottom*.

---

### Examples

#### Example 1:
- **Input:** `root = [1, 2, 3, null, 5, null, 4]`
- **Output:** `[1, 3, 4]`

#### Example 2:
- **Input:** `root = [1, 2, 3, 4, null, null, null, 5]`
- **Output:** `[1, 3, 4, 5]`
- **Explanation:** Even though `4` and `5` are on the left side of the tree, they are the rightmost nodes at their respective depths!

#### Example 3:
- **Input:** `root = [1, null, 3]`
- **Output:** `[1, 3]`

#### Example 4:
- **Input:** `root = []`
- **Output:** `[]`

---

### Constraints:
- The number of nodes in the tree is in the range `[0, 100]`.
- `-100 <= Node.val <= 100`
