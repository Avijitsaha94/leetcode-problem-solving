# 🧠 DSA Pattern Playbook (দ্রুত রিভিশন গাইড)

প্রবলেম মুখস্থ না করে **ক্লু (Trigger Clues)** দেখে সঠিক প্যাটার্ন চেনার জন্য এই গাইড।

---

## ১. Two Pointers (দুই পয়েন্টার)
- **কখন ব্যবহার করবেন (Clues):** Sorted array, pair/triplet খোঁজা (`target sum`), palindrome চেক, বা $O(1)$ space-এ in-place মডিফাই করা।
- **কোড স্কেলেটন:**
```typescript
let left = 0, right = nums.length - 1;
while (left < right) {
  // শর্ত অনুযায়ী left++ অথবা right--
}
```
- **প্রবলেম লিস্ট:**
  - Easy: [88. Merge Sorted Array](./0088-merge-sorted-array/), [27. Remove Element](./0027-remove-element/), [26. Remove Duplicates](./0026-remove-duplicates-from-sorted-array/), [125. Valid Palindrome](./0125-valid-palindrome/), [392. Is Subsequence](./0392-is-subsequence/)
  - Medium: [80. Remove Duplicates II](./0080-remove-duplicates-from-sorted-array-ii/), [167. Two Sum II](./0167-two-sum-ii-input-array-is-sorted/), [11. Container With Most Water](./0011-container-with-most-water/), [15. 3Sum](./0015-3sum/), [151. Reverse Words](./0151-reverse-words-in-a-string/)
  - Hard: [42. Trapping Rain Water](./0042-trapping-rain-water/)

---

## ২. Sliding Window (স্লাইডিং উইন্ডো)
- **কখন ব্যবহার করবেন (Clues):** Contiguous subarray বা substring, "longest/shortest/minimum window", বা fixed-size window।
- **কোড স্কেলেটন:**
```typescript
let left = 0;
for (let right = 0; right < nums.length; right++) {
  // right যোগ করে window বড় করুন
  while (/* window শর্ত ভেঙেছে বা টার্গেট পূরণ হয়েছে */) {
    // left++ করে window ছোট করুন
  }
}
```
- **প্রবলেম লিস্ট:**
  - Easy: [219. Contains Duplicate II](./0219-contains-duplicate-ii/), [28. First Occurrence in String](./0028-find-the-index-of-the-first-occurrence-in-a-string/)
  - Medium: [209. Minimum Size Subarray Sum](./0209-minimum-size-subarray-sum/), [3. Longest Substring Without Repeating](./0003-longest-substring-without-repeating-characters/)
  - Hard: [30. Substring with Concatenation](./0030-substring-with-concatenation-of-all-words/), [76. Minimum Window Substring](./0076-minimum-window-substring/)

---

## ৩. Hash Map & Hash Set (O(1) Lookup)
- **কখন ব্যবহার করবেন (Clues):** Pair complement খোঁজা, frequency count, duplicate/anagram/isomorphic চেক, বা $O(n)$ সময়ে sequence খোঁজা।
- **প্রবলেম লিস্ট:**
  - Easy: [1. Two Sum](./0001-two-sum/), [383. Ransom Note](./0383-ransom-note/), [205. Isomorphic Strings](./0205-isomorphic-strings/), [290. Word Pattern](./0290-word-pattern/), [242. Valid Anagram](./0242-valid-anagram/)
  - Medium: [49. Group Anagrams](./0049-group-anagrams/), [128. Longest Consecutive Sequence](./0128-longest-consecutive-sequence/), [380. Insert Delete GetRandom O(1)](./0380-insert-delete-getrandom-o1/)

---

## ৪. Greedy (লোভী বা লোকাল বেস্ট সিদ্ধান্ত)
- **কখন ব্যবহার করবেন (Clues):** Max/Min jumps, profit, arrows, বা এমন প্রবলেম যেখানে লোকাল সেরা সিদ্ধান্ত গ্লোবাল সেরা উত্তর দেয়।
- **প্রবলেম লিস্ট:**
  - Easy: [121. Best Time to Buy and Sell Stock](./0121-best-time-to-buy-and-sell-stock/), [169. Majority Element](./0169-majority-element/)
  - Medium: [122. Stock II](./0122-best-time-to-buy-and-sell-stock-ii/), [55. Jump Game](./0055-jump-game/), [45. Jump Game II](./0045-jump-game-ii/), [134. Gas Station](./0134-gas-station/), [452. Min Arrows](./0452-minimum-number-of-arrows-to-burst-balloons/)
  - Hard: [135. Candy](./0135-candy/), [68. Text Justification](./0068-text-justification/)

---

## ৫. Intervals (ইন্টারভ্যাল মার্জ ও সর্টিং)
- **কখন ব্যবহার করবেন (Clues):** `[start, end]` রেঞ্জ দেওয়া আছে, overlapping merge বা insert করতে হবে।
- **প্রবলেম লিস্ট:**
  - Easy: [228. Summary Ranges](./0228-summary-ranges/)
  - Medium: [56. Merge Intervals](./0056-merge-intervals/), [57. Insert Interval](./0057-insert-interval/)

---

## ৬. Stack (LIFO — শেষেরটা আগে)
- **কখন ব্যবহার করবেন (Clues):** Brackets matching, directory path, nested expressions, Reverse Polish Notation, বা `O(1)` min tracking।
- **প্রবলেম লিস্ট:**
  - Easy: [20. Valid Parentheses](./0020-valid-parentheses/)
  - Medium: [71. Simplify Path](./0071-simplify-path/), [155. Min Stack](./0155-min-stack/), [150. Evaluate RPN](./0150-evaluate-reverse-polish-notation/)
  - Hard: [224. Basic Calculator](./0224-basic-calculator/)

---

## ৭. Linked List & Floyd's Cycle
- **কখন ব্যবহার করবেন (Clues):** Pointer rewiring, dummy head, cycle detection (fast/slow pointers), বা LRU Cache।
- **প্রবলেম লিস্ট:**
  - Easy: [141. Linked List Cycle](./0141-linked-list-cycle/), [21. Merge Two Sorted Lists](./0021-merge-two-sorted-lists/), [202. Happy Number](./0202-happy-number/)
  - Medium: [2. Add Two Numbers](./0002-add-two-numbers/), [138. Copy List with Random Pointer](./0138-copy-list-with-random-pointer/), [92. Reverse Linked List II](./0092-reverse-linked-list-ii/), [19. Remove Nth From End](./0019-remove-nth-node-from-end-of-list/), [82. Remove Duplicates II](./0082-remove-duplicates-from-sorted-list-ii/), [61. Rotate List](./0061-rotate-list/), [86. Partition List](./0086-partition-list/), [146. LRU Cache](./0146-lru-cache/), [148. Sort List](./0148-sort-list/)
  - Hard: [25. Reverse Nodes in k-Group](./0025-reverse-nodes-in-k-group/), [23. Merge k Sorted Lists](./0023-merge-k-sorted-lists/)

---

## ৮. Binary Tree — DFS (রিকার্সন)
- **কখন ব্যবহার করবেন (Clues):** Tree depth, symmetry, root-to-leaf path, LCA, tree construction, বা subtree তথ্য উপরে পাঠানো।
- **প্রবলেম লিস্ট:**
  - Easy: [104. Max Depth](./0104-maximum-depth-of-binary-tree/), [100. Same Tree](./0100-same-tree/), [226. Invert Tree](./0226-invert-binary-tree/), [101. Symmetric Tree](./0101-symmetric-tree/), [112. Path Sum](./0112-path-sum/), [222. Count Complete Tree Nodes](./0222-count-complete-tree-nodes/), [530. Minimum Absolute Difference in BST](./0530-minimum-absolute-difference-in-bst/), [108. Sorted Array to BST](./0108-convert-sorted-array-to-binary-search-tree/)
  - Medium: [105. Construct Pre+Inorder](./0105-construct-binary-tree-from-preorder-and-inorder-traversal/), [106. Construct In+Postorder](./0106-construct-binary-tree-from-inorder-and-postorder-traversal/), [114. Flatten Binary Tree](./0114-flatten-binary-tree-to-linked-list/), [129. Sum Root to Leaf](./0129-sum-root-to-leaf-numbers/), [173. BST Iterator](./0173-binary-search-tree-iterator/), [236. Lowest Common Ancestor](./0236-lowest-common-ancestor-of-a-binary-tree/), [230. Kth Smallest in BST](./0230-kth-smallest-element-in-a-bst/), [98. Validate BST](./0098-validate-binary-search-tree/), [427. Construct Quad Tree](./0427-construct-quad-tree/)
  - Hard: [124. Binary Tree Max Path Sum](./0124-binary-tree-maximum-path-sum/)

---

## ৯. Binary Tree — Level-Order BFS (Queue)
- **কখন ব্যবহার করবেন (Clues):** "Level by level", "Right side view", "Average of levels", "Zigzag order"।
- **কোড স্কেলেটন:**
```typescript
const queue: TreeNode[] = [root];
let head = 0;
while (head < queue.length) {
  const levelSize = queue.length - head;
  for (let i = 0; i < levelSize; i++) {
    const node = queue[head++];
    if (node.left) queue.push(node.left);
    if (node.right) queue.push(node.right);
  }
}
```
- **প্রবলেম লিস্ট:**
  - Easy: [637. Average of Levels](./0637-average-of-levels-in-binary-tree/)
  - Medium: [117. Populating Next Right Pointers II](./0117-populating-next-right-pointers-in-each-node-ii/), [199. Right Side View](./0199-binary-tree-right-side-view/), [102. Level Order Traversal](./0102-binary-tree-level-order-traversal/), [103. Zigzag Level Order](./0103-binary-tree-zigzag-level-order-traversal/)

---

## ১০. Matrix & Simulation
- **কখন ব্যবহার করবেন (Clues):** 2D grid traversal, spiral boundaries, in-place rotation/state encoding।
- **প্রবলেম লিস্ট:**
  - Medium: [36. Valid Sudoku](./0036-valid-sudoku/), [54. Spiral Matrix](./0054-spiral-matrix/), [48. Rotate Image](./0048-rotate-image/), [73. Set Matrix Zeroes](./0073-set-matrix-zeroes/), [289. Game of Life](./0289-game-of-life/)

---

## ১১. Array Tricks & String Parsing
- **প্রবলেম লিস্ট:**
  - Easy: [13. Roman to Integer](./0013-roman-to-integer/), [14. Longest Common Prefix](./0014-longest-common-prefix/), [58. Length of Last Word](./0058-length-of-last-word/)
  - Medium: [189. Rotate Array](./0189-rotate-array/), [274. H-Index](./0274-h-index/), [238. Product Except Self](./0238-product-of-array-except-self/), [12. Integer to Roman](./0012-integer-to-roman/), [6. Zigzag Conversion](./0006-zigzag-conversion/)

---

## ১২. Graph / Grid DFS & BFS (Flood Fill)
- **কখন ব্যবহার করবেন (Clues):** 2D গ্রিডে connected components (দ্বীপ, অঞ্চল), shortest path, বা ৪-দিক/৮-দিক ট্রাভার্সাল।
- **প্রবলেম লিস্ট:**
  - Medium: [200. Number of Islands](./0200-number-of-islands/), [130. Surrounded Regions](./0130-surrounded-regions/), [133. Clone Graph](./0133-clone-graph/), [399. Evaluate Division](./0399-evaluate-division/), [207. Course Schedule](./0207-course-schedule/), [210. Course Schedule II](./0210-course-schedule-ii/), [909. Snakes and Ladders](./0909-snakes-and-ladders/), [433. Minimum Genetic Mutation](./0433-minimum-genetic-mutation/)
  - Hard: [127. Word Ladder](./0127-word-ladder/)

---

## ১৩. Trie (Prefix Tree)
- **কখন ব্যবহার করবেন (Clues):** Autocomplete, prefix matching (`startsWith`), বা ডিকশনারিতে দ্রুত ওয়ার্ড সার্চ।
- **প্রবলেম লিস্ট:**
  - Medium: [208. Implement Trie (Prefix Tree)](./0208-implement-trie-prefix-tree/), [211. Design Add and Search Words](./0211-design-add-and-search-words-data-structure/)
  - Hard: [212. Word Search II](./0212-word-search-ii/)

---

## ১৪. Backtracking (Choose -> Explore -> Un-choose)
- **কখন ব্যবহার করবেন (Clues):** "All combinations", "All permutations", "All subsets", N-Queens, বা ডিসিশন ট্রি এক্সপ্লোরেশন।
- **প্রবলেম লিস্ট:**
  - Medium: [17. Letter Combinations of a Phone Number](./0017-letter-combinations-of-a-phone-number/), [77. Combinations](./0077-combinations/), [46. Permutations](./0046-permutations/), [39. Combination Sum](./0039-combination-sum/), [22. Generate Parentheses](./0022-generate-parentheses/), [79. Word Search](./0079-word-search/)
  - Hard: [52. N-Queens II](./0052-n-queens-ii/)

---

## ১৫. Kadane's Algorithm (Dynamic Programming)
- **কখন ব্যবহার করবেন (Clues):** Contiguous subarray-এর maximum/minimum sum (বিশেষ করে ঋণাত্মক সংখ্যা থাকলে)।
- **প্রবলেম লিস্ট:**
  - Medium: [53. Maximum Subarray](./0053-maximum-subarray/), [918. Maximum Sum Circular Subarray](./0918-maximum-sum-circular-subarray/)

---

## ১৬. Binary Search (O(log n))
- **কখন ব্যবহার করবেন (Clues):** Sorted array/matrix, "O(log n) runtime", rotated sorted array, বা search space halving।
- **প্রবলেম লিস্ট:**
  - Easy: [35. Search Insert Position](./0035-search-insert-position/)
  - Medium: [74. Search a 2D Matrix](./0074-search-a-2d-matrix/), [162. Find Peak Element](./0162-find-peak-element/), [33. Search in Rotated Sorted Array](./0033-search-in-rotated-sorted-array/), [34. First & Last Position](./0034-find-first-and-last-position-of-element-in-sorted-array/)
