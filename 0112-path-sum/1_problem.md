# 112. Path Sum

- **Difficulty:** Easy
- **Category:** Tree, Depth-First Search (DFS), Breadth-First Search (BFS), Binary Tree
- **LeetCode Reference:** [LeetCode 112 - Path Sum](https://leetcode.com/problems/path-sum/)

---

### Problem Summary

Given the `root` of a binary tree and an integer `targetSum`, return `true` if the tree has a **root-to-leaf** path such that adding up all the values along the path equals `targetSum`.

A **leaf** is a node with no children (`left === null && right === null`).

---

### Examples

#### Example 1:
- **Input:** `root = [5, 4, 8, 11, null, 13, 4, 7, 2, null, null, null, 1]`, `targetSum = 22`
- **Output:** `true`
- **Explanation:** The root-to-leaf path `5 -> 4 -> 11 -> 2` sums to `22`.

#### Example 2:
- **Input:** `root = [1, 2, 3]`, `targetSum = 5`
- **Output:** `false`

#### Example 3:
- **Input:** `root = []`, `targetSum = 0`
- **Output:** `false`

---

### Constraints:
- The number of nodes in the tree is in the range `[0, 5000]`.
- `-1000 <= Node.val <= 1000`
- `-1000 <= targetSum <= 1000`
