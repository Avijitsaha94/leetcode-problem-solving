# 135. Candy

- **Difficulty:** Hard
- **Category:** Array, Greedy
- **LeetCode Reference:** [LeetCode 135 - Candy](https://leetcode.com/problems/candy/)

---

### Problem Summary

There are `n` children standing in a line. Each child is assigned a rating value given in the integer array `ratings`.

You are giving candies to these children subjected to the following requirements:
1. Each child must have **at least one** candy.
2. Children with a **higher rating** get **more candies** than their immediate neighbors (left and right).

Return the **minimum** number of candies you need to have to distribute the candies to the children.

---

### Examples

#### Example 1:
- **Input:** `ratings = [1, 0, 2]`
- **Output:** `5`
- **Explanation:** You can allocate to the first, second, and third child with `2`, `1`, `2` candies respectively ($2 + 1 + 2 = 5$).

#### Example 2:
- **Input:** `ratings = [1, 2, 2]`
- **Output:** `4`
- **Explanation:**
  - You can allocate to the first, second, and third child with `1`, `2`, `1` candies respectively.
  - The third child gets `1` candy because their rating is equal to the second child's rating (not strictly greater), so both rules are satisfied ($1 + 2 + 1 = 4$).

---

### Constraints:
- `n == ratings.length`
- `1 <= n <= 2 * 10^4`
- `0 <= ratings[i] <= 2 * 10^4`
