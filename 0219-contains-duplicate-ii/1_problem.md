# 219. Contains Duplicate II

- **Difficulty:** Easy
- **Category:** Array, Hash Table, Sliding Window
- **LeetCode Reference:** [LeetCode 219 - Contains Duplicate II](https://leetcode.com/problems/contains-duplicate-ii/)

---

### Problem Summary

Given an integer array `nums` and an integer `k`, return `true` if there are two **distinct indices** `i` and `j` in the array such that `nums[i] == nums[j]` and `abs(i - j) <= k`.

---

### Examples

#### Example 1:
- **Input:** `nums = [1, 2, 3, 1]`, `k = 3`
- **Output:** `true`
- **Explanation:** `nums[0] == nums[3] == 1` and $|0 - 3| = 3 \le 3$.

#### Example 2:
- **Input:** `nums = [1, 0, 1, 1]`, `k = 1`
- **Output:** `true`
- **Explanation:** `nums[2] == nums[3] == 1` and $|2 - 3| = 1 \le 1$.

#### Example 3:
- **Input:** `nums = [1, 2, 3, 1, 2, 3]`, `k = 2`
- **Output:** `false`

---

### Constraints:
- `1 <= nums.length <= 10^5`
- `-10^9 <= nums[i] <= 10^9`
- `0 <= k <= 10^5`
