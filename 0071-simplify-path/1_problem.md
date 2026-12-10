# 71. Simplify Path

- **Difficulty:** Medium
- **Category:** String, Stack
- **LeetCode Reference:** [LeetCode 71 - Simplify Path](https://leetcode.com/problems/simplify-path/)

---

### Problem Summary

You are given an **absolute path** for a Unix-style file system, which always begins with a slash `'/'`. Your task is to transform this absolute path into its **simplified canonical path**.

Rules for Unix-style canonical paths:
- A single period `'.'` represents the current directory (ignore it).
- A double period `'..'` represents the previous/parent directory (go up one level).
- Multiple consecutive slashes `'//'` or `'///'` are treated as a single slash `'/'`.
- Any sequence of periods that does not match `'.'` or `'..'` (like `'...'` or `'..hidden'`) is treated as a valid directory/file name.
- The canonical path must start with `'/'`, separate directories with a single `'/'`, not end with `'/'` (unless it's the root `"/"`), and contain no `'.'` or `'..'`.

---

### Examples

#### Example 1:
- **Input:** `path = "/home/"`
- **Output:** `"/home"`

#### Example 2:
- **Input:** `path = "/home//foo/"`
- **Output:** `"/home/foo"`

#### Example 3:
- **Input:** `path = "/home/user/Documents/../Pictures"`
- **Output:** `"/home/user/Pictures"`

#### Example 4:
- **Input:** `path = "/../"`
- **Output:** `"/"`

#### Example 5:
- **Input:** `path = "/.../a/../b/c/../d/./"`
- **Output:** `"/.../b/d"`

---

### Constraints:
- `1 <= path.length <= 3000`
- `path` consists of English letters, digits, period `'.'`, slash `'/'` or `'_'`.
- `path` is a valid absolute Unix path.
