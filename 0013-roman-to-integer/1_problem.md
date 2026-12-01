# 13. Roman to Integer

- **Difficulty:** Easy
- **Category:** Hash Table, Math, String
- **LeetCode Reference:** [LeetCode 13 - Roman to Integer](https://leetcode.com/problems/roman-to-integer/)

---

### Problem Summary

Roman numerals are represented by seven different symbols: `I`, `V`, `X`, `L`, `C`, `D` and `M`.

| Symbol | Value |
|:---:|:---:|
| `I` | 1 |
| `V` | 5 |
| `X` | 10 |
| `L` | 50 |
| `C` | 100 |
| `D` | 500 |
| `M` | 1000 |

Roman numerals are usually written largest to smallest from left to right. However, in six special subtraction cases, a smaller numeral appears before a larger one:
- `I` before `V` (5) and `X` (10) makes `4` and `9`.
- `X` before `L` (50) and `C` (100) makes `40` and `90`.
- `C` before `D` (500) and `M` (1000) makes `400` and `900`.

Given a roman numeral `s`, convert it to an integer.

---

### Examples

#### Example 1:
- **Input:** `s = "III"`
- **Output:** `3`
- **Explanation:** `III = 1 + 1 + 1 = 3`.

#### Example 2:
- **Input:** `s = "LVIII"`
- **Output:** `58`
- **Explanation:** `L = 50`, `V = 5`, `III = 3`.

#### Example 3:
- **Input:** `s = "MCMXCIV"`
- **Output:** `1994`
- **Explanation:** `M = 1000`, `CM = 900`, `XC = 90` and `IV = 4`.

---

### Constraints:
- `1 <= s.length <= 15`
- `s` contains only the characters `('I', 'V', 'X', 'L', 'C', 'D', 'M')`.
- It is guaranteed that `s` is a valid roman numeral in the range `[1, 3999]`.
