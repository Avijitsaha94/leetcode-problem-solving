# 207. Course Schedule

**Difficulty:** Medium  
**Topics:** Depth-First Search, Breadth-First Search, Graph, Topological Sort  
**Pattern:** Topological Sort (Kahn's Algorithm / Cycle Detection)  
**Link:** [https://leetcode.com/problems/course-schedule/](https://leetcode.com/problems/course-schedule/)

---

## Problem Description

There are a total of `numCourses` courses you have to take, labeled from `0` to `numCourses - 1`. You are given an array `prerequisites` where `prerequisites[i] = [ai, bi]` indicates that you **must** take course `bi` first if you want to take course `ai`.

- For example, the pair `[0, 1]`, indicates that to take course `0` you have to first take course `1`.

Return `true` if you can finish all courses. Otherwise, return `false`.

---

## Examples

### Example 1:
- **Input:** `numCourses = 2, prerequisites = [[1,0]]`
- **Output:** `true`
- **Explanation:** Take course `0`, then course `1`.

### Example 2:
- **Input:** `numCourses = 2, prerequisites = [[1,0],[0,1]]`
- **Output:** `false`
- **Explanation:** Impossible due to a cycle (`0 -> 1 -> 0`).

---

## Constraints

- `1 <= numCourses <= 2000`
- `0 <= prerequisites.length <= 5000`
- `prerequisites[i].length == 2`
- `0 <= ai, bi < numCourses`
- All the pairs `prerequisites[i]` are **unique**.
