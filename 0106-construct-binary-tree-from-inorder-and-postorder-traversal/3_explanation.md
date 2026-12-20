# 🧠 জুনিয়র ডেভেলপার গাইড: LeetCode 106 - Construct Binary Tree from Inorder and Postorder Traversal

স্বাগতম! আগের সমস্যা **LeetCode 105 (Preorder + Inorder)**-এর ঠিক যমজ প্রবলেম হলো এটি! আপনি যদি ১০৫ বুঝে থাকেন, তবে আজ শুধু **একটি দিক উল্টে দিয়েই** পুরো প্রবলেমটি সমাধান করে ফেলবেন!

---

## ১. 🧐 LeetCode 105 বনাম LeetCode 106: মূল পার্থক্য কোথায়?

* **Preorder (LeetCode 105):** `Root -> Left -> Right` (শুরুতে Root থাকে, তারপর Left, শেষে Right)
* **Postorder (LeetCode 106):** `Left -> Right -> Root` (একদম **শেষে** Root থাকে!)

### 💡 আসল ট্রিক (The "Aha!" Moment): Postorder পেছন থেকে পড়ুন!
Postorder অ্যারেটি (`Left -> Right -> Root`) যদি আমরা **পেছন থেকে সামনের দিকে (`postorderIdx--`)** পড়ি, তবে ক্রমটি দাঁড়ায়:
$$\text{Root} \rightarrow \text{Right} \rightarrow \text{Left}$$

এর মানে:
1. `postorder`-এর শেষ উপাদানটিই বর্তমান সাব-ট্রি-এর **Root**!
2. `inorderIndex` ম্যাপ দিয়ে $O(1)$-এ Root-এর অবস্থান `mid` বের করি।
3. ⚠️ **সবচেয়ে জরুরি নিয়ম:** যেহেতু পেছন থেকে পড়লে Root-এর ঠিক পরের উপাদানগুলো **ডান সাব-ট্রি (`Right`)**-এর অংশ, তাই এখানে অবশ্যই **`root.right` আগে** এবং **`root.left` পরে** বানাতে হবে!

---

## ২. 🎬 ভিজ্যুয়াল ট্রেস (Visual Trace)

ইনপুট: `inorder = [9, 3, 15, 20, 7]`, `postorder = [9, 15, 7, 20, 3]`
`postorderIdx` শুরু হবে শেষ ইনডেক্স `4` থেকে:

1. `postorder[4] = 3` হলো **Root**। `inorder`-এ `3` আছে ইনডেক্স `1`-এ:
   * বামে `[9]` (`0..0`), ডানে `[15, 20, 7]` (`2..4`)।
2. **প্রথমে ডান সাব-ট্রি (`2..4`):** `postorder[3] = 20` হলো ডানের Root! (`inorder`-এ `mid = 3`)
   * আবার ডানে `[7]` (`4..4`) $\rightarrow$ `postorder[2] = 7`!
   * তারপর বামে `[15]` (`2..2`) $\rightarrow$ `postorder[1] = 15`!
3. **শেষে বাম সাব-ট্রি (`0..0`):** `postorder[0] = 9` হলো বামের পাতা!
4. ফাইনাল ট্রি: **`[3, 9, 20, null, null, 15, 7]`** 🎉

---

## ৩. ⏱️ কমপ্লেক্সিটি অ্যানালাইসিস

* **Time Complexity: $O(N)$**
  * `inorderIndex` ম্যাপ তৈরি $O(N)$ ও প্রতিটি নোড $O(1)$ সময়ে নির্মিত হয়।
* **Space Complexity: $O(N)$**
  * `inorderIndex` ম্যাপ ও রিকার্শন কল-স্ট্যাকের জন্য।

---

## ৪. 🎯 প্যাটার্ন সামারি

* **প্যাটার্ন:** Divide & Conquer + Inorder Hash Map + Reverse Postorder Cursor (`build(right)` then `build(left)`)।
* **চিট-শিট:**
  * `Preorder + Inorder` $\rightarrow$ সামনে থেকে পড়ি (`preorderIdx++`), আগে `left`, পরে `right`।
  * `Postorder + Inorder` $\rightarrow$ পেছন থেকে পড়ি (`postorderIdx--`), আগে `right`, পরে `left`!
