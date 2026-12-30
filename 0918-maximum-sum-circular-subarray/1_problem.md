# 918. Maximum Sum Circular Subarray

**Difficulty:** Medium  
**Topics:** Array, Divide and Conquer, Dynamic Programming, Queue, Monotonic Queue  
**Pattern:** Kadane's Algorithm (Max & Min Dual Pass)  
**Link:** [https://leetcode.com/problems/maximum-sum-circular-subarray/](https://leetcode.com/problems/maximum-sum-circular-subarray/)

---

## Problem Description

Given a **circular integer array** `nums` of length `n`, return *the maximum possible sum of a non-empty **subarray** of `nums`*.

A **circular array** means the end of the array connects to the beginning of the array.

---

## Examples

### Example 1:
- **Input:** `nums = [1,-2,3,-2]`
- **Output:** `3`
- **Explanation:** Subarray `[3]` has maximum sum `3`.

### Example 2:
- **Input:** `nums = [5,-3,5]`
- **Output:** `10`
- **Explanation:** Subarray `[5,5]` (wrapping around) has maximum sum `5 + 5 = 10`.

### Example 3:
- **Input:** `nums = [-3,-2,-3]`
- **Output:** `-2`
- **Explanation:** Subarray `[-2]` has maximum sum `-2`.

---

## Constraints

- `n == nums.length`
- `1 <= n <= 3 * 10^4`
- `-3 * 10^4 <= nums[i] <= 3 * 10^4`
