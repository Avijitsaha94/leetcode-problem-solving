# 427. Construct Quad Tree

**Difficulty:** Medium  
**Topics:** Array, Divide and Conquer, Tree, Matrix  
**Pattern:** Divide & Conquer (Bottom-Up Quad Split)  
**Link:** [https://leetcode.com/problems/construct-quad-tree/](https://leetcode.com/problems/construct-quad-tree/)

---

## Problem Description

Given a `n * n` matrix `grid` of `0's` and `1's` only. We want to represent `grid` with a **Quad-Tree**.

Return *the root of the Quad-Tree representing `grid`*.

A Quad-Tree is a tree data structure in which each internal node has exactly four children (`topLeft`, `topRight`, `bottomLeft`, `bottomRight`). Each node has two attributes:
- `val`: `true` if the node represents a grid of `1`'s or `false` if the node represents a grid of `0`'s. (If `isLeaf` is `false`, `val` can be either `true` or `false`.)
- `isLeaf`: `true` if the node is a leaf node on the tree, or `false` if the node has four children.

---

## Examples

### Example 1:
- **Input:** `grid = [[0,1],[1,0]]`
- **Output:** `[[0,1],[1,0],[1,1],[1,1],[1,0]]`

### Example 2:
- **Input:**
```text
grid = [
  [1,1,1,1,0,0,0,0],
  [1,1,1,1,0,0,0,0],
  [1,1,1,1,1,1,1,1],
  [1,1,1,1,1,1,1,1],
  [1,1,1,1,0,0,0,0],
  [1,1,1,1,0,0,0,0],
  [1,1,1,1,0,0,0,0],
  [1,1,1,1,0,0,0,0]
]
```
- **Output:** `[[0,1],[1,1],[0,1],[1,1],[1,0],null,null,null,null,[1,0],[1,0],[1,1],[1,1]]`

---

## Constraints

- `n == grid.length == grid[i].length`
- `n == 2^x` where `0 <= x <= 6`
