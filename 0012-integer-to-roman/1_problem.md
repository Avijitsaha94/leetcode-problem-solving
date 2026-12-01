# 12. Integer to Roman

- **Difficulty:** Medium
- **Category:** Hash Table, Math, String, Greedy
- **LeetCode Reference:** [LeetCode 12 - Integer to Roman](https://leetcode.com/problems/integer-to-roman/)

---

### Problem Summary

Seven different symbols represent Roman numerals with the following values:

| Symbol | Value |
|:---:|:---:|
| `I` | 1 |
| `V` | 5 |
| `X` | 10 |
| `L` | 50 |
| `C` | 100 |
| `D` | 500 |
| `M` | 1000 |

Roman numerals are formed by appending the conversions of decimal place values from highest to lowest:
- If the value does not start with `4` or `9`, select the symbol of the maximal value that can be subtracted from the input, append that symbol to the result, subtract its value, and convert the remainder to a Roman numeral.
- If the value starts with `4` or `9`, use the **subtractive form** representing one symbol subtracted from the following symbol (`IV = 4`, `IX = 9`, `XL = 40`, `XC = 90`, `CD = 400`, `CM = 900`).
- Only powers of 10 (`I`, `X`, `C`, `M`) can be appended consecutively at most 3 times (`V`, `L`, `D` can never be repeated).

Given an integer `num`, convert it to a Roman numeral.

---

### Examples

#### Example 1:
- **Input:** `num = 3749`
- **Output:** `"MMMDCCXLIX"`
- **Explanation:**
  - `3000 = MMM` (`1000 + 1000 + 1000`)
  - `700 = DCC` (`500 + 100 + 100`)
  - `40 = XL` (`50 - 10`)
  - `9 = IX` (`10 - 1`)

#### Example 2:
- **Input:** `num = 58`
- **Output:** `"LVIII"`
- **Explanation:** `50 = L`, `8 = VIII`.

#### Example 3:
- **Input:** `num = 1994`
- **Output:** `"MCMXCIV"`
- **Explanation:** `1000 = M`, `900 = CM`, `90 = XC`, `4 = IV`.

---

### Constraints:
- `1 <= num <= 3999`
