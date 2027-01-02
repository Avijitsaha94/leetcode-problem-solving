# 🚀 LeetCode Problem Solving & Pattern Mastery

[![Run All LeetCode Solutions](https://github.com/Avijitsaha94/leetcode-problem-solving/actions/workflows/test.yml/badge.svg)](https://github.com/Avijitsaha94/leetcode-problem-solving/actions/workflows/test.yml)

A systematic, junior-friendly approach to mastering Data Structures, Algorithms, and LeetCode problem patterns using **TypeScript** with **line-by-line বাংলা explanations**.

> 📖 **Quick Revision:** Check out the **[DSA Pattern Playbook (`PATTERNS.md`)](./PATTERNS.md)** to revise problems grouped by pattern!

---

## 🎯 Learning Philosophy

Instead of memorizing solutions, this repository focuses on **Pattern Recognition** and **First-Principles Problem Solving**:
1. **Identify the Pattern:** Learn the specific keywords, constraints, and clues that reveal the optimal algorithm.
2. **From Brute Force to Optimal:** Understand why brute force is inefficient and where the bottleneck lies.
3. **Step-by-Step Logic Breakdown:** Explain solutions in simple terms with real-world analogies.
4. **Visual Dry Run:** Trace variable states step-by-step through execution tables.
5. **Pattern Transfer:** Apply the same mental model to similar LeetCode problems.

---

## 📁 Problem Structure

Each problem is organized in its own directory:

```text
├── PATTERNS.md                # 12-Pattern Playbook for fast interview revision
├── templates/                 # Standard boilerplates for new problems
├── scripts/
│   └── test-all.ts            # Automated test runner across all solutions
├── 0001-two-sum/
│   ├── 1_problem.md           # LeetCode description, constraints & examples
│   ├── 2_solution.ts          # Brute Force + Optimal TS (line-by-line বাংলা comments) + assertions
│   └── 3_explanation.md       # Deep dive, pattern intuition & 30s interview pitch (বাংলা)
```

---

## 📊 Solved Problems Tracker

| # | Problem | Difficulty | Category / Pattern | Solution | Explanation |
|:---:|:---|:---:|:---|:---:|:---:|
| 88 | [Merge Sorted Array](https://leetcode.com/problems/merge-sorted-array/) | Easy | Two Pointers (Backward) | [TypeScript](./0088-merge-sorted-array/2_solution.ts) | [Explanation (বাংলা)](./0088-merge-sorted-array/3_explanation.md) |
| 27 | [Remove Element](https://leetcode.com/problems/remove-element/) | Easy | Two Pointers (Reader & Writer) | [TypeScript](./0027-remove-element/2_solution.ts) | [Explanation (বাংলা)](./0027-remove-element/3_explanation.md) |
| 26 | [Remove Duplicates from Sorted Array](https://leetcode.com/problems/remove-duplicates-from-sorted-array/) | Easy | Two Pointers (Reader & Writer) | [TypeScript](./0026-remove-duplicates-from-sorted-array/2_solution.ts) | [Explanation (বাংলা)](./0026-remove-duplicates-from-sorted-array/3_explanation.md) |
| 80 | [Remove Duplicates from Sorted Array II](https://leetcode.com/problems/remove-duplicates-from-sorted-array-ii/) | Medium | Two Pointers (Lookback-K) | [TypeScript](./0080-remove-duplicates-from-sorted-array-ii/2_solution.ts) | [Explanation (বাংলা)](./0080-remove-duplicates-from-sorted-array-ii/3_explanation.md) |
| 169 | [Majority Element](https://leetcode.com/problems/majority-element/) | Easy | Boyer-Moore Voting Algorithm | [TypeScript](./0169-majority-element/2_solution.ts) | [Explanation (বাংলা)](./0169-majority-element/3_explanation.md) |
| 189 | [Rotate Array](https://leetcode.com/problems/rotate-array/) | Medium | Array Reversal Technique | [TypeScript](./0189-rotate-array/2_solution.ts) | [Explanation (বাংলা)](./0189-rotate-array/3_explanation.md) |
| 121 | [Best Time to Buy and Sell Stock](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/) | Easy | Greedy / One Pass Tracking | [TypeScript](./0121-best-time-to-buy-and-sell-stock/2_solution.ts) | [Explanation (বাংলা)](./0121-best-time-to-buy-and-sell-stock/3_explanation.md) |
| 122 | [Best Time to Buy and Sell Stock II](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/) | Medium | Greedy / Cumulative Gains | [TypeScript](./0122-best-time-to-buy-and-sell-stock-ii/2_solution.ts) | [Explanation (বাংলা)](./0122-best-time-to-buy-and-sell-stock-ii/3_explanation.md) |
| 55 | [Jump Game](https://leetcode.com/problems/jump-game/) | Medium | Greedy / Max Reach | [TypeScript](./0055-jump-game/2_solution.ts) | [Explanation (বাংলা)](./0055-jump-game/3_explanation.md) |
| 45 | [Jump Game II](https://leetcode.com/problems/jump-game-ii/) | Medium | Greedy / BFS Window | [TypeScript](./0045-jump-game-ii/2_solution.ts) | [Explanation (বাংলা)](./0045-jump-game-ii/3_explanation.md) |
| 274 | [H-Index](https://leetcode.com/problems/h-index/) | Medium | Bucket / Counting Sort | [TypeScript](./0274-h-index/2_solution.ts) | [Explanation (বাংলা)](./0274-h-index/3_explanation.md) |
| 380 | [Insert Delete GetRandom O(1)](https://leetcode.com/problems/insert-delete-getrandom-o1/) | Medium | Array + Map Design | [TypeScript](./0380-insert-delete-getrandom-o1/2_solution.ts) | [Explanation (বাংলা)](./0380-insert-delete-getrandom-o1/3_explanation.md) |
| 238 | [Product of Array Except Self](https://leetcode.com/problems/product-of-array-except-self/) | Medium | Prefix & Suffix Products | [TypeScript](./0238-product-of-array-except-self/2_solution.ts) | [Explanation (বাংলা)](./0238-product-of-array-except-self/3_explanation.md) |
| 134 | [Gas Station](https://leetcode.com/problems/gas-station/) | Medium | Greedy / Failure Elimination | [TypeScript](./0134-gas-station/2_solution.ts) | [Explanation (বাংলা)](./0134-gas-station/3_explanation.md) |
| 135 | [Candy](https://leetcode.com/problems/candy/) | Hard | Two-Pass Greedy | [TypeScript](./0135-candy/2_solution.ts) | [Explanation (বাংলা)](./0135-candy/3_explanation.md) |
| 42 | [Trapping Rain Water](https://leetcode.com/problems/trapping-rain-water/) | Hard | Two Pointers (Boundary) | [TypeScript](./0042-trapping-rain-water/2_solution.ts) | [Explanation (বাংলা)](./0042-trapping-rain-water/3_explanation.md) |
| 13 | [Roman to Integer](https://leetcode.com/problems/roman-to-integer/) | Easy | Hash Map + Lookahead | [TypeScript](./0013-roman-to-integer/2_solution.ts) | [Explanation (বাংলা)](./0013-roman-to-integer/3_explanation.md) |
| 12 | [Integer to Roman](https://leetcode.com/problems/integer-to-roman/) | Medium | Greedy Lookup Table | [TypeScript](./0012-integer-to-roman/2_solution.ts) | [Explanation (বাংলা)](./0012-integer-to-roman/3_explanation.md) |
| 14 | [Longest Common Prefix](https://leetcode.com/problems/longest-common-prefix/) | Easy | Vertical Scanning | [TypeScript](./0014-longest-common-prefix/2_solution.ts) | [Explanation (বাংলা)](./0014-longest-common-prefix/3_explanation.md) |
| 58 | [Length of Last Word](https://leetcode.com/problems/length-of-last-word/) | Easy | Reverse Traversal | [TypeScript](./0058-length-of-last-word/2_solution.ts) | [Explanation (বাংলা)](./0058-length-of-last-word/3_explanation.md) |
| 151 | [Reverse Words in a String](https://leetcode.com/problems/reverse-words-in-a-string/) | Medium | Reverse Two-Pointers | [TypeScript](./0151-reverse-words-in-a-string/2_solution.ts) | [Explanation (বাংলা)](./0151-reverse-words-in-a-string/3_explanation.md) |
| 6 | [Zigzag Conversion](https://leetcode.com/problems/zigzag-conversion/) | Medium | Ping-Pong Simulation | [TypeScript](./0006-zigzag-conversion/2_solution.ts) | [Explanation (বাংলা)](./0006-zigzag-conversion/3_explanation.md) |
| 28 | [Find the Index of the First Occurrence in a String](https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/) | Easy | Sliding Window / String Matching | [TypeScript](./0028-find-the-index-of-the-first-occurrence-in-a-string/2_solution.ts) | [Explanation (বাংলা)](./0028-find-the-index-of-the-first-occurrence-in-a-string/3_explanation.md) |
| 68 | [Text Justification](https://leetcode.com/problems/text-justification/) | Hard | Greedy Packing / Simulation | [TypeScript](./0068-text-justification/2_solution.ts) | [Explanation (বাংলা)](./0068-text-justification/3_explanation.md) |
| 125 | [Valid Palindrome](https://leetcode.com/problems/valid-palindrome/) | Easy | Two Pointers (Opposite Ends) | [TypeScript](./0125-valid-palindrome/2_solution.ts) | [Explanation (বাংলা)](./0125-valid-palindrome/3_explanation.md) |
| 392 | [Is Subsequence](https://leetcode.com/problems/is-subsequence/) | Easy | Two Pointers (Parallel) | [TypeScript](./0392-is-subsequence/2_solution.ts) | [Explanation (বাংলা)](./0392-is-subsequence/3_explanation.md) |
| 167 | [Two Sum II - Input Array Is Sorted](https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/) | Medium | Two Pointers (Sorted Squeeze) | [TypeScript](./0167-two-sum-ii-input-array-is-sorted/2_solution.ts) | [Explanation (বাংলা)](./0167-two-sum-ii-input-array-is-sorted/3_explanation.md) |
| 11 | [Container With Most Water](https://leetcode.com/problems/container-with-most-water/) | Medium | Two Pointers (Greedy Area) | [TypeScript](./0011-container-with-most-water/2_solution.ts) | [Explanation (বাংলা)](./0011-container-with-most-water/3_explanation.md) |
| 15 | [3Sum](https://leetcode.com/problems/3sum/) | Medium | Sort + Two Pointers | [TypeScript](./0015-3sum/2_solution.ts) | [Explanation (বাংলা)](./0015-3sum/3_explanation.md) |
| 209 | [Minimum Size Subarray Sum](https://leetcode.com/problems/minimum-size-subarray-sum/) | Medium | Sliding Window (Variable) | [TypeScript](./0209-minimum-size-subarray-sum/2_solution.ts) | [Explanation (বাংলা)](./0209-minimum-size-subarray-sum/3_explanation.md) |
| 3 | [Longest Substring Without Repeating Characters](https://leetcode.com/problems/longest-substring-without-repeating-characters/) | Medium | Sliding Window + Map | [TypeScript](./0003-longest-substring-without-repeating-characters/2_solution.ts) | [Explanation (বাংলা)](./0003-longest-substring-without-repeating-characters/3_explanation.md) |
| 30 | [Substring with Concatenation of All Words](https://leetcode.com/problems/substring-with-concatenation-of-all-words/) | Hard | Chunk Sliding Window | [TypeScript](./0030-substring-with-concatenation-of-all-words/2_solution.ts) | [Explanation (বাংলা)](./0030-substring-with-concatenation-of-all-words/3_explanation.md) |
| 76 | [Minimum Window Substring](https://leetcode.com/problems/minimum-window-substring/) | Hard | Sliding Window + Counter | [TypeScript](./0076-minimum-window-substring/2_solution.ts) | [Explanation (বাংলা)](./0076-minimum-window-substring/3_explanation.md) |
| 36 | [Valid Sudoku](https://leetcode.com/problems/valid-sudoku/) | Medium | Matrix / Sub-Box Mapping | [TypeScript](./0036-valid-sudoku/2_solution.ts) | [Explanation (বাংলা)](./0036-valid-sudoku/3_explanation.md) |
| 54 | [Spiral Matrix](https://leetcode.com/problems/spiral-matrix/) | Medium | Four-Boundary Simulation | [TypeScript](./0054-spiral-matrix/2_solution.ts) | [Explanation (বাংলা)](./0054-spiral-matrix/3_explanation.md) |
| 48 | [Rotate Image](https://leetcode.com/problems/rotate-image/) | Medium | Matrix Transpose + Reverse | [TypeScript](./0048-rotate-image/2_solution.ts) | [Explanation (বাংলা)](./0048-rotate-image/3_explanation.md) |
| 73 | [Set Matrix Zeroes](https://leetcode.com/problems/set-matrix-zeroes/) | Medium | In-Place Matrix Markers | [TypeScript](./0073-set-matrix-zeroes/2_solution.ts) | [Explanation (বাংলা)](./0073-set-matrix-zeroes/3_explanation.md) |
| 289 | [Game of Life](https://leetcode.com/problems/game-of-life/) | Medium | In-Place State Encoding | [TypeScript](./0289-game-of-life/2_solution.ts) | [Explanation (বাংলা)](./0289-game-of-life/3_explanation.md) |
| 383 | [Ransom Note](https://leetcode.com/problems/ransom-note/) | Easy | Frequency Array Counting | [TypeScript](./0383-ransom-note/2_solution.ts) | [Explanation (বাংলা)](./0383-ransom-note/3_explanation.md) |
| 205 | [Isomorphic Strings](https://leetcode.com/problems/isomorphic-strings/) | Easy | Bidirectional Hash Map | [TypeScript](./0205-isomorphic-strings/2_solution.ts) | [Explanation (বাংলা)](./0205-isomorphic-strings/3_explanation.md) |
| 290 | [Word Pattern](https://leetcode.com/problems/word-pattern/) | Easy | Bidirectional Hash Map | [TypeScript](./0290-word-pattern/2_solution.ts) | [Explanation (বাংলা)](./0290-word-pattern/3_explanation.md) |
| 242 | [Valid Anagram](https://leetcode.com/problems/valid-anagram/) | Easy | Frequency Balance Array | [TypeScript](./0242-valid-anagram/2_solution.ts) | [Explanation (বাংলা)](./0242-valid-anagram/3_explanation.md) |
| 49 | [Group Anagrams](https://leetcode.com/problems/group-anagrams/) | Medium | Hash Map + Signature Key | [TypeScript](./0049-group-anagrams/2_solution.ts) | [Explanation (বাংলা)](./0049-group-anagrams/3_explanation.md) |
| 1 | [Two Sum](https://leetcode.com/problems/two-sum/) | Easy | Hash Map (Complement Lookup) | [TypeScript](./0001-two-sum/2_solution.ts) | [Explanation (বাংলা)](./0001-two-sum/3_explanation.md) |
| 202 | [Happy Number](https://leetcode.com/problems/happy-number/) | Easy | Floyd's Cycle Detection | [TypeScript](./0202-happy-number/2_solution.ts) | [Explanation (বাংলা)](./0202-happy-number/3_explanation.md) |
| 219 | [Contains Duplicate II](https://leetcode.com/problems/contains-duplicate-ii/) | Easy | Sliding Window + Hash Set | [TypeScript](./0219-contains-duplicate-ii/2_solution.ts) | [Explanation (বাংলা)](./0219-contains-duplicate-ii/3_explanation.md) |
| 128 | [Longest Consecutive Sequence](https://leetcode.com/problems/longest-consecutive-sequence/) | Medium | Hash Set (Sequence Start) | [TypeScript](./0128-longest-consecutive-sequence/2_solution.ts) | [Explanation (বাংলা)](./0128-longest-consecutive-sequence/3_explanation.md) |
| 228 | [Summary Ranges](https://leetcode.com/problems/summary-ranges/) | Easy | Intervals / Streak Grouping | [TypeScript](./0228-summary-ranges/2_solution.ts) | [Explanation (বাংলা)](./0228-summary-ranges/3_explanation.md) |
| 56 | [Merge Intervals](https://leetcode.com/problems/merge-intervals/) | Medium | Sort + Interval Merging | [TypeScript](./0056-merge-intervals/2_solution.ts) | [Explanation (বাংলা)](./0056-merge-intervals/3_explanation.md) |
| 57 | [Insert Interval](https://leetcode.com/problems/insert-interval/) | Medium | 3-Phase Interval Sweep | [TypeScript](./0057-insert-interval/2_solution.ts) | [Explanation (বাংলা)](./0057-insert-interval/3_explanation.md) |
| 452 | [Minimum Number of Arrows to Burst Balloons](https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/) | Medium | Greedy (Sort by End) | [TypeScript](./0452-minimum-number-of-arrows-to-burst-balloons/2_solution.ts) | [Explanation (বাংলা)](./0452-minimum-number-of-arrows-to-burst-balloons/3_explanation.md) |
| 20 | [Valid Parentheses](https://leetcode.com/problems/valid-parentheses/) | Easy | Stack (LIFO) | [TypeScript](./0020-valid-parentheses/2_solution.ts) | [Explanation (বাংলা)](./0020-valid-parentheses/3_explanation.md) |
| 71 | [Simplify Path](https://leetcode.com/problems/simplify-path/) | Medium | Stack (Path Navigation) | [TypeScript](./0071-simplify-path/2_solution.ts) | [Explanation (বাংলা)](./0071-simplify-path/3_explanation.md) |
| 155 | [Min Stack](https://leetcode.com/problems/min-stack/) | Medium | Stack (Paired Min State) | [TypeScript](./0155-min-stack/2_solution.ts) | [Explanation (বাংলা)](./0155-min-stack/3_explanation.md) |
| 150 | [Evaluate Reverse Polish Notation](https://leetcode.com/problems/evaluate-reverse-polish-notation/) | Medium | Stack (Expression Eval) | [TypeScript](./0150-evaluate-reverse-polish-notation/2_solution.ts) | [Explanation (বাংলা)](./0150-evaluate-reverse-polish-notation/3_explanation.md) |
| 224 | [Basic Calculator](https://leetcode.com/problems/basic-calculator/) | Hard | Stack (Context Saving) | [TypeScript](./0224-basic-calculator/2_solution.ts) | [Explanation (বাংলা)](./0224-basic-calculator/3_explanation.md) |
| 141 | [Linked List Cycle](https://leetcode.com/problems/linked-list-cycle/) | Easy | Floyd's Cycle Detection | [TypeScript](./0141-linked-list-cycle/2_solution.ts) | [Explanation (বাংলা)](./0141-linked-list-cycle/3_explanation.md) |
| 2 | [Add Two Numbers](https://leetcode.com/problems/add-two-numbers/) | Medium | Linked List + Dummy Head | [TypeScript](./0002-add-two-numbers/2_solution.ts) | [Explanation (বাংলা)](./0002-add-two-numbers/3_explanation.md) |
| 21 | [Merge Two Sorted Lists](https://leetcode.com/problems/merge-two-sorted-lists/) | Easy | Linked List + Dummy Head | [TypeScript](./0021-merge-two-sorted-lists/2_solution.ts) | [Explanation (বাংলা)](./0021-merge-two-sorted-lists/3_explanation.md) |
| 138 | [Copy List with Random Pointer](https://leetcode.com/problems/copy-list-with-random-pointer/) | Medium | Hash Map Deep Copy | [TypeScript](./0138-copy-list-with-random-pointer/2_solution.ts) | [Explanation (বাংলা)](./0138-copy-list-with-random-pointer/3_explanation.md) |
| 92 | [Reverse Linked List II](https://leetcode.com/problems/reverse-linked-list-ii/) | Medium | One-Pass Sublist Reversal | [TypeScript](./0092-reverse-linked-list-ii/2_solution.ts) | [Explanation (বাংলা)](./0092-reverse-linked-list-ii/3_explanation.md) |
| 25 | [Reverse Nodes in k-Group](https://leetcode.com/problems/reverse-nodes-in-k-group/) | Hard | Iterative k-Group Reversal | [TypeScript](./0025-reverse-nodes-in-k-group/2_solution.ts) | [Explanation (বাংলা)](./0025-reverse-nodes-in-k-group/3_explanation.md) |
| 19 | [Remove Nth Node From End of List](https://leetcode.com/problems/remove-nth-node-from-end-of-list/) | Medium | Fixed-Gap Two Pointers | [TypeScript](./0019-remove-nth-node-from-end-of-list/2_solution.ts) | [Explanation (বাংলা)](./0019-remove-nth-node-from-end-of-list/3_explanation.md) |
| 82 | [Remove Duplicates from Sorted List II](https://leetcode.com/problems/remove-duplicates-from-sorted-list-ii/) | Medium | Dummy Head + Group Bypass | [TypeScript](./0082-remove-duplicates-from-sorted-list-ii/2_solution.ts) | [Explanation (বাংলা)](./0082-remove-duplicates-from-sorted-list-ii/3_explanation.md) |
| 61 | [Rotate List](https://leetcode.com/problems/rotate-list/) | Medium | Circular Ring Cut | [TypeScript](./0061-rotate-list/2_solution.ts) | [Explanation (বাংলা)](./0061-rotate-list/3_explanation.md) |
| 86 | [Partition List](https://leetcode.com/problems/partition-list/) | Medium | Two-Dummy-List Partition | [TypeScript](./0086-partition-list/2_solution.ts) | [Explanation (বাংলা)](./0086-partition-list/3_explanation.md) |
| 146 | [LRU Cache](https://leetcode.com/problems/lru-cache/) | Medium | Hash Map + Doubly Linked List | [TypeScript](./0146-lru-cache/2_solution.ts) | [Explanation (বাংলা)](./0146-lru-cache/3_explanation.md) |
| 104 | [Maximum Depth of Binary Tree](https://leetcode.com/problems/maximum-depth-of-binary-tree/) | Easy | Binary Tree / Recursive DFS | [TypeScript](./0104-maximum-depth-of-binary-tree/2_solution.ts) | [Explanation (বাংলা)](./0104-maximum-depth-of-binary-tree/3_explanation.md) |
| 100 | [Same Tree](https://leetcode.com/problems/same-tree/) | Easy | Dual-Tree Recursive DFS | [TypeScript](./0100-same-tree/2_solution.ts) | [Explanation (বাংলা)](./0100-same-tree/3_explanation.md) |
| 226 | [Invert Binary Tree](https://leetcode.com/problems/invert-binary-tree/) | Easy | Recursive DFS (Mirror Swap) | [TypeScript](./0226-invert-binary-tree/2_solution.ts) | [Explanation (বাংলা)](./0226-invert-binary-tree/3_explanation.md) |
| 101 | [Symmetric Tree](https://leetcode.com/problems/symmetric-tree/) | Easy | Recursive Mirror-DFS | [TypeScript](./0101-symmetric-tree/2_solution.ts) | [Explanation (বাংলা)](./0101-symmetric-tree/3_explanation.md) |
| 105 | [Construct Binary Tree from Preorder and Inorder Traversal](https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/) | Medium | Divide & Conquer + Map | [TypeScript](./0105-construct-binary-tree-from-preorder-and-inorder-traversal/2_solution.ts) | [Explanation (বাংলা)](./0105-construct-binary-tree-from-preorder-and-inorder-traversal/3_explanation.md) |
| 106 | [Construct Binary Tree from Inorder and Postorder Traversal](https://leetcode.com/problems/construct-binary-tree-from-inorder-and-postorder-traversal/) | Medium | Divide & Conquer + Map | [TypeScript](./0106-construct-binary-tree-from-inorder-and-postorder-traversal/2_solution.ts) | [Explanation (বাংলা)](./0106-construct-binary-tree-from-inorder-and-postorder-traversal/3_explanation.md) |
| 117 | [Populating Next Right Pointers in Each Node II](https://leetcode.com/problems/populating-next-right-pointers-in-each-node-ii/) | Medium | O(1) BFS via Dummy Head | [TypeScript](./0117-populating-next-right-pointers-in-each-node-ii/2_solution.ts) | [Explanation (বাংলা)](./0117-populating-next-right-pointers-in-each-node-ii/3_explanation.md) |
| 114 | [Flatten Binary Tree to Linked List](https://leetcode.com/problems/flatten-binary-tree-to-linked-list/) | Medium | Morris-Style Rewiring | [TypeScript](./0114-flatten-binary-tree-to-linked-list/2_solution.ts) | [Explanation (বাংলা)](./0114-flatten-binary-tree-to-linked-list/3_explanation.md) |
| 112 | [Path Sum](https://leetcode.com/problems/path-sum/) | Easy | Top-Down Recursive DFS | [TypeScript](./0112-path-sum/2_solution.ts) | [Explanation (বাংলা)](./0112-path-sum/3_explanation.md) |
| 129 | [Sum Root to Leaf Numbers](https://leetcode.com/problems/sum-root-to-leaf-numbers/) | Medium | Top-Down Recursive DFS | [TypeScript](./0129-sum-root-to-leaf-numbers/2_solution.ts) | [Explanation (বাংলা)](./0129-sum-root-to-leaf-numbers/3_explanation.md) |
| 124 | [Binary Tree Maximum Path Sum](https://leetcode.com/problems/binary-tree-maximum-path-sum/) | Hard | Post-Order DFS (Arch + Gain) | [TypeScript](./0124-binary-tree-maximum-path-sum/2_solution.ts) | [Explanation (বাংলা)](./0124-binary-tree-maximum-path-sum/3_explanation.md) |
| 173 | [Binary Search Tree Iterator](https://leetcode.com/problems/binary-search-tree-iterator/) | Medium | Controlled In-Order Stack | [TypeScript](./0173-binary-search-tree-iterator/2_solution.ts) | [Explanation (বাংলা)](./0173-binary-search-tree-iterator/3_explanation.md) |
| 222 | [Count Complete Tree Nodes](https://leetcode.com/problems/count-complete-tree-nodes/) | Easy | Perfect-Subtree Shortcut | [TypeScript](./0222-count-complete-tree-nodes/2_solution.ts) | [Explanation (বাংলা)](./0222-count-complete-tree-nodes/3_explanation.md) |
| 236 | [Lowest Common Ancestor of a Binary Tree](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/) | Medium | Bottom-Up Post-Order DFS | [TypeScript](./0236-lowest-common-ancestor-of-a-binary-tree/2_solution.ts) | [Explanation (বাংলা)](./0236-lowest-common-ancestor-of-a-binary-tree/3_explanation.md) |
| 199 | [Binary Tree Right Side View](https://leetcode.com/problems/binary-tree-right-side-view/) | Medium | Level-Order BFS | [TypeScript](./0199-binary-tree-right-side-view/2_solution.ts) | [Explanation (বাংলা)](./0199-binary-tree-right-side-view/3_explanation.md) |
| 637 | [Average of Levels in Binary Tree](https://leetcode.com/problems/average-of-levels-in-binary-tree/) | Easy | Level-Order BFS | [TypeScript](./0637-average-of-levels-in-binary-tree/2_solution.ts) | [Explanation (বাংলা)](./0637-average-of-levels-in-binary-tree/3_explanation.md) |
| 102 | [Binary Tree Level Order Traversal](https://leetcode.com/problems/binary-tree-level-order-traversal/) | Medium | Level-Order BFS | [TypeScript](./0102-binary-tree-level-order-traversal/2_solution.ts) | [Explanation (বাংলা)](./0102-binary-tree-level-order-traversal/3_explanation.md) |
| 103 | [Binary Tree Zigzag Level Order Traversal](https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/) | Medium | Level-Order BFS (Zigzag) | [TypeScript](./0103-binary-tree-zigzag-level-order-traversal/2_solution.ts) | [Explanation (বাংলা)](./0103-binary-tree-zigzag-level-order-traversal/3_explanation.md) |
| 530 | [Minimum Absolute Difference in BST](https://leetcode.com/problems/minimum-absolute-difference-in-bst/) | Easy | BST In-Order Traversal | [TypeScript](./0530-minimum-absolute-difference-in-bst/2_solution.ts) | [Explanation (বাংলা)](./0530-minimum-absolute-difference-in-bst/3_explanation.md) |
| 230 | [Kth Smallest Element in a BST](https://leetcode.com/problems/kth-smallest-element-in-a-bst/) | Medium | BST In-Order (Iterative Stack) | [TypeScript](./0230-kth-smallest-element-in-a-bst/2_solution.ts) | [Explanation (বাংলা)](./0230-kth-smallest-element-in-a-bst/3_explanation.md) |
| 98 | [Validate Binary Search Tree](https://leetcode.com/problems/validate-binary-search-tree/) | Medium | BST Range Bounds (DFS) | [TypeScript](./0098-validate-binary-search-tree/2_solution.ts) | [Explanation (বাংলা)](./0098-validate-binary-search-tree/3_explanation.md) |
| 200 | [Number of Islands](https://leetcode.com/problems/number-of-islands/) | Medium | Grid DFS (Flood Fill) | [TypeScript](./0200-number-of-islands/2_solution.ts) | [Explanation (বাংলা)](./0200-number-of-islands/3_explanation.md) |
| 130 | [Surrounded Regions](https://leetcode.com/problems/surrounded-regions/) | Medium | Border-First Grid DFS | [TypeScript](./0130-surrounded-regions/2_solution.ts) | [Explanation (বাংলা)](./0130-surrounded-regions/3_explanation.md) |
| 133 | [Clone Graph](https://leetcode.com/problems/clone-graph/) | Medium | Graph DFS + Hash Map | [TypeScript](./0133-clone-graph/2_solution.ts) | [Explanation (বাংলা)](./0133-clone-graph/3_explanation.md) |
| 399 | [Evaluate Division](https://leetcode.com/problems/evaluate-division/) | Medium | Weighted Graph DFS | [TypeScript](./0399-evaluate-division/2_solution.ts) | [Explanation (বাংলা)](./0399-evaluate-division/3_explanation.md) |
| 207 | [Course Schedule](https://leetcode.com/problems/course-schedule/) | Medium | Topological Sort (Kahn's BFS) | [TypeScript](./0207-course-schedule/2_solution.ts) | [Explanation (বাংলা)](./0207-course-schedule/3_explanation.md) |
| 210 | [Course Schedule II](https://leetcode.com/problems/course-schedule-ii/) | Medium | Topological Sort (Kahn's BFS) | [TypeScript](./0210-course-schedule-ii/2_solution.ts) | [Explanation (বাংলা)](./0210-course-schedule-ii/3_explanation.md) |
| 909 | [Snakes and Ladders](https://leetcode.com/problems/snakes-and-ladders/) | Medium | Shortest Path BFS (Zigzag Grid) | [TypeScript](./0909-snakes-and-ladders/2_solution.ts) | [Explanation (বাংলা)](./0909-snakes-and-ladders/3_explanation.md) |
| 433 | [Minimum Genetic Mutation](https://leetcode.com/problems/minimum-genetic-mutation/) | Medium | Shortest Path BFS (String State) | [TypeScript](./0433-minimum-genetic-mutation/2_solution.ts) | [Explanation (বাংলা)](./0433-minimum-genetic-mutation/3_explanation.md) |
| 127 | [Word Ladder](https://leetcode.com/problems/word-ladder/) | Hard | Bidirectional BFS | [TypeScript](./0127-word-ladder/2_solution.ts) | [Explanation (বাংলা)](./0127-word-ladder/3_explanation.md) |
| 208 | [Implement Trie (Prefix Tree)](https://leetcode.com/problems/implement-trie-prefix-tree/) | Medium | Trie (Prefix Tree) | [TypeScript](./0208-implement-trie-prefix-tree/2_solution.ts) | [Explanation (বাংলা)](./0208-implement-trie-prefix-tree/3_explanation.md) |
| 211 | [Design Add and Search Words Data Structure](https://leetcode.com/problems/design-add-and-search-words-data-structure/) | Medium | Trie + DFS Wildcard | [TypeScript](./0211-design-add-and-search-words-data-structure/2_solution.ts) | [Explanation (বাংলা)](./0211-design-add-and-search-words-data-structure/3_explanation.md) |
| 212 | [Word Search II](https://leetcode.com/problems/word-search-ii/) | Hard | Trie + Grid Backtracking | [TypeScript](./0212-word-search-ii/2_solution.ts) | [Explanation (বাংলা)](./0212-word-search-ii/3_explanation.md) |
| 17 | [Letter Combinations of a Phone Number](https://leetcode.com/problems/letter-combinations-of-a-phone-number/) | Medium | Backtracking (Decision Tree) | [TypeScript](./0017-letter-combinations-of-a-phone-number/2_solution.ts) | [Explanation (বাংলা)](./0017-letter-combinations-of-a-phone-number/3_explanation.md) |
| 77 | [Combinations](https://leetcode.com/problems/combinations/) | Medium | Backtracking + Pruning | [TypeScript](./0077-combinations/2_solution.ts) | [Explanation (বাংলা)](./0077-combinations/3_explanation.md) |
| 46 | [Permutations](https://leetcode.com/problems/permutations/) | Medium | Backtracking (`used[]`) | [TypeScript](./0046-permutations/2_solution.ts) | [Explanation (বাংলা)](./0046-permutations/3_explanation.md) |
| 39 | [Combination Sum](https://leetcode.com/problems/combination-sum/) | Medium | Backtracking (Reuse + Sort) | [TypeScript](./0039-combination-sum/2_solution.ts) | [Explanation (বাংলা)](./0039-combination-sum/3_explanation.md) |
| 52 | [N-Queens II](https://leetcode.com/problems/n-queens-ii/) | Hard | Backtracking + O(1) Diagonal Sets | [TypeScript](./0052-n-queens-ii/2_solution.ts) | [Explanation (বাংলা)](./0052-n-queens-ii/3_explanation.md) |
| 22 | [Generate Parentheses](https://leetcode.com/problems/generate-parentheses/) | Medium | Backtracking (2-Rule Pruning) | [TypeScript](./0022-generate-parentheses/2_solution.ts) | [Explanation (বাংলা)](./0022-generate-parentheses/3_explanation.md) |
| 79 | [Word Search](https://leetcode.com/problems/word-search/) | Medium | Grid Backtracking (In-Place DFS) | [TypeScript](./0079-word-search/2_solution.ts) | [Explanation (বাংলা)](./0079-word-search/3_explanation.md) |
| 108 | [Convert Sorted Array to Binary Search Tree](https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/) | Easy | Divide & Conquer (BST) | [TypeScript](./0108-convert-sorted-array-to-binary-search-tree/2_solution.ts) | [Explanation (বাংলা)](./0108-convert-sorted-array-to-binary-search-tree/3_explanation.md) |
| 427 | [Construct Quad Tree](https://leetcode.com/problems/construct-quad-tree/) | Medium | Divide & Conquer (Bottom-Up Merge) | [TypeScript](./0427-construct-quad-tree/2_solution.ts) | [Explanation (বাংলা)](./0427-construct-quad-tree/3_explanation.md) |
| 148 | [Sort List](https://leetcode.com/problems/sort-list/) | Medium | Linked List Merge Sort | [TypeScript](./0148-sort-list/2_solution.ts) | [Explanation (বাংলা)](./0148-sort-list/3_explanation.md) |
| 23 | [Merge k Sorted Lists](https://leetcode.com/problems/merge-k-sorted-lists/) | Hard | Divide & Conquer Pairwise Merge | [TypeScript](./0023-merge-k-sorted-lists/2_solution.ts) | [Explanation (বাংলা)](./0023-merge-k-sorted-lists/3_explanation.md) |
| 53 | [Maximum Subarray](https://leetcode.com/problems/maximum-subarray/) | Medium | Kadane's Algorithm | [TypeScript](./0053-maximum-subarray/2_solution.ts) | [Explanation (বাংলা)](./0053-maximum-subarray/3_explanation.md) |
| 918 | [Maximum Sum Circular Subarray](https://leetcode.com/problems/maximum-sum-circular-subarray/) | Medium | Dual Kadane's (Max & Min) | [TypeScript](./0918-maximum-sum-circular-subarray/2_solution.ts) | [Explanation (বাংলা)](./0918-maximum-sum-circular-subarray/3_explanation.md) |
| 35 | [Search Insert Position](https://leetcode.com/problems/search-insert-position/) | Easy | Binary Search (Lower Bound) | [TypeScript](./0035-search-insert-position/2_solution.ts) | [Explanation (বাংলা)](./0035-search-insert-position/3_explanation.md) |
| 74 | [Search a 2D Matrix](https://leetcode.com/problems/search-a-2d-matrix/) | Medium | Binary Search (Virtual 1D) | [TypeScript](./0074-search-a-2d-matrix/2_solution.ts) | [Explanation (বাংলা)](./0074-search-a-2d-matrix/3_explanation.md) |
| 162 | [Find Peak Element](https://leetcode.com/problems/find-peak-element/) | Medium | Binary Search (Slope) | [TypeScript](./0162-find-peak-element/2_solution.ts) | [Explanation (বাংলা)](./0162-find-peak-element/3_explanation.md) |
| 33 | [Search in Rotated Sorted Array](https://leetcode.com/problems/search-in-rotated-sorted-array/) | Medium | Binary Search (Rotated Half) | [TypeScript](./0033-search-in-rotated-sorted-array/2_solution.ts) | [Explanation (বাংলা)](./0033-search-in-rotated-sorted-array/3_explanation.md) |
| 34 | [Find First and Last Position of Element in Sorted Array](https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/) | Medium | Binary Search (First & Last) | [TypeScript](./0034-find-first-and-last-position-of-element-in-sorted-array/2_solution.ts) | [Explanation (বাংলা)](./0034-find-first-and-last-position-of-element-in-sorted-array/3_explanation.md) |

---

## 🛠️ How to Run Locally

You can run any TypeScript solution directly using Node.js:

```bash
# Run a single TypeScript solution directly
node "0001-two-sum/2_solution.ts"

# Run all 85+ solutions at once
node "scripts/test-all.ts"
```
