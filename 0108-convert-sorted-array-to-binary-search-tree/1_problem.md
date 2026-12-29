# 108. Convert Sorted Array to Binary Search Tree

**Difficulty:** Easy  
**Topics:** Array, Divide and Conquer, Tree, Binary Search Tree, Binary Tree  
**Pattern:** Divide & Conquer (BST Construction)  
**Link:** [https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/](https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/)

---

## Problem Description

Given an integer array `nums` where the elements are sorted in **ascending order**, convert *it to a **height-balanced** binary search tree*.

---

## Examples

### Example 1:
- **Input:** `nums = [-10,-3,0,5,9]`
- **Output:** `[0,-3,9,-10,null,5]` (or `[0,-10,5,null,-3,null,9]`)

### Example 2:
- **Input:** `nums = [1,3]`
- **Output:** `[3,1]` (or `[1,null,3]`)

---

## Constraints

- `1 <= nums.length <= 10^4`
- `-10^4 <= nums[i] <= 10^4`
- `nums` is sorted in a **strictly increasing** order.
