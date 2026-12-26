# 909. Snakes and Ladders

**Difficulty:** Medium  
**Topics:** Array, Breadth-First Search, Matrix  
**Pattern:** Shortest Path BFS (1D-to-2D Boustrophedon Mapping)  
**Link:** [https://leetcode.com/problems/snakes-and-ladders/](https://leetcode.com/problems/snakes-and-ladders/)

---

## Problem Description

You are given an `n x n` integer matrix `board` where the cells are labeled from `1` to `n^2` in a **Boustrophedon style** starting from the bottom left of the board (i.e. `board[n - 1][0]`) and alternating direction each row.

You start on square `1` of the board. In each move, starting from square `curr`, do the following:
- Choose a destination square `next` with a label in the range `[curr + 1, min(curr + 6, n^2)]`.
- If `next` has a snake or ladder, you **must** move to the destination of that snake or ladder. Otherwise, you move to `next`.
- The game ends when you reach the square `n^2`.

Note that you only take a snake or ladder at most once per dice roll.

Return *the least number of dice rolls required to reach the square `n^2`, or `-1` if it is not possible*.

---

## Examples

### Example 1:
- **Input:**
```text
board = [
  [-1,-1,-1,-1,-1,-1],
  [-1,-1,-1,-1,-1,-1],
  [-1,-1,-1,-1,-1,-1],
  [-1,35,-1,-1,13,-1],
  [-1,-1,-1,-1,-1,-1],
  [-1,15,-1,-1,-1,-1]
]
```
- **Output:** `4`

### Example 2:
- **Input:** `board = [[-1,-1],[-1,3]]`
- **Output:** `1`

---

## Constraints

- `n == board.length == board[i].length`
- `2 <= n <= 20`
- `board[i][j]` is either `-1` or in the range `[1, n^2]`.
- The squares labeled `1` and `n^2` are not the starting points of any snake or ladder.
