# 289. Game of Life

- **Difficulty:** Medium
- **Category:** Array, Matrix, Simulation
- **LeetCode Reference:** [LeetCode 289 - Game of Life](https://leetcode.com/problems/game-of-life/)

---

### Problem Summary

According to Conway's Game of Life, the board is made up of an `m x n` grid of cells, where each cell has an initial state: **live** (represented by a `1`) or **dead** (represented by a `0`). Each cell interacts with its **eight neighbors** (horizontal, vertical, diagonal) using the following four rules:

1. Any live cell with **fewer than two** live neighbors dies as if caused by under-population.
2. Any live cell with **two or three** live neighbors lives on to the next generation.
3. Any live cell with **more than three** live neighbors dies, as if by over-population.
4. Any dead cell with **exactly three** live neighbors becomes a live cell, as if by reproduction.

The next state is created by applying the above rules **simultaneously** to every cell in the current state. Given the current state of the `m x n` grid `board`, return the next state (**modify `board` in-place**).

---

### Examples

#### Example 1:
- **Input:** `board = [[0, 1, 0], [0, 0, 1], [1, 1, 1], [0, 0, 0]]`
- **Output:** `[[0, 0, 0], [1, 0, 1], [0, 1, 1], [0, 1, 0]]`

#### Example 2:
- **Input:** `board = [[1, 1], [1, 0]]`
- **Output:** `[[1, 1], [1, 1]]`

---

### Constraints:
- `m == board.length`
- `n == board[i].length`
- `1 <= m, n <= 25`
- `board[i][j]` is `0` or `1`.

---

### Follow-up:
1. Could you solve it **in-place** ($O(1)$ space)? Remember that the board needs to be updated simultaneously.
2. In this question, we represent the board using a 2D array. In principle, the board is infinite. How would you address these problems if the board were infinite?
