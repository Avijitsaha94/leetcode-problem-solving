# 56. Merge Intervals

- **Difficulty:** Medium
- **Category:** Array, Sorting, Intervals
- **LeetCode Reference:** [LeetCode 56 - Merge Intervals](https://leetcode.com/problems/merge-intervals/)

---

### Problem Summary

Given an array of `intervals` where `intervals[i] = [start_i, end_i]`, merge all **overlapping intervals**, and return an array of the **non-overlapping intervals** that cover all the intervals in the input.

---

### Examples

#### Example 1:
- **Input:** `intervals = [[1, 3], [2, 6], [8, 10], [15, 18]]`
- **Output:** `[[1, 6], [8, 10], [15, 18]]`
- **Explanation:** Since intervals `[1, 3]` and `[2, 6]` overlap, merge them into `[1, 6]`.

#### Example 2:
- **Input:** `intervals = [[1, 4], [4, 5]]`
- **Output:** `[[1, 5]]`
- **Explanation:** Intervals `[1, 4]` and `[4, 5]` are considered overlapping (touching endpoints count as overlap).

#### Example 3:
- **Input:** `intervals = [[4, 7], [1, 4]]`
- **Output:** `[[1, 7]]`
- **Explanation:** Unsorted input intervals `[4, 7]` and `[1, 4]` overlap at `4`, so they merge into `[1, 7]`.

---

### Constraints:
- `1 <= intervals.length <= 10^4`
- `intervals[i].length == 2`
- `0 <= start_i <= end_i <= 10^4`
