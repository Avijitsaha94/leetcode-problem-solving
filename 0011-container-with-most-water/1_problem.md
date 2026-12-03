# 11. Container With Most Water

- **Difficulty:** Medium
- **Category:** Array, Two Pointers, Greedy
- **LeetCode Reference:** [LeetCode 11 - Container With Most Water](https://leetcode.com/problems/container-with-most-water/)

---

### Problem Summary

You are given an integer array `height` of length `n`. There are `n` vertical lines drawn such that the two endpoints of the $i^{\text{th}}$ line are `(i, 0)` and `(i, height[i])`.

Find two lines that together with the x-axis form a container, such that the container contains the **most water**.

Return the **maximum amount of water** a container can store.

**Notice** that you may not slant the container.

---

### Examples

#### Example 1:
- **Input:** `height = [1, 8, 6, 2, 5, 4, 8, 3, 7]`
- **Output:** `49`
- **Explanation:** The vertical lines are represented by `[1, 8, 6, 2, 5, 4, 8, 3, 7]`. Choosing line at index `1` (`height = 8`) and line at index `8` (`height = 7`) gives width `8 - 1 = 7` and height `min(8, 7) = 7`, so area $= 7 \times 7 = 49$.

#### Example 2:
- **Input:** `height = [1, 1]`
- **Output:** `1`

---

### Constraints:
- `n == height.length`
- `2 <= n <= 10^5`
- `0 <= height[i] <= 10^4`
