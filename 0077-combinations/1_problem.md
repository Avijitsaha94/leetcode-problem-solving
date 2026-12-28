# 77. Combinations

**Difficulty:** Medium  
**Topics:** Backtracking  
**Pattern:** Backtracking + Upper-Bound Pruning  
**Link:** [https://leetcode.com/problems/combinations/](https://leetcode.com/problems/combinations/)

---

## Problem Description

Given two integers `n` and `k`, return *all possible combinations of `k` numbers chosen from the range `[1, n]`*.

You may return the answer in **any order**.

---

## Examples

### Example 1:
- **Input:** `n = 4, k = 2`
- **Output:** `[[1,2],[1,3],[1,4],[2,3],[2,4],[3,4]]`
- **Explanation:** There are `4 choose 2 = 6` total combinations. Note that `[1,2]` and `[2,1]` are considered the same combination.

### Example 2:
- **Input:** `n = 1, k = 1`
- **Output:** `[[1]]`

---

## Constraints

- `1 <= n <= 20`
- `1 <= k <= n`
