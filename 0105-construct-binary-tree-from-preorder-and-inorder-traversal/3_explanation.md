# 🧠 জুনিয়র ডেভেলপার গাইড: LeetCode 105 - Construct Binary Tree from Preorder and Inorder Traversal

স্বাগতম! এটি একটি অত্যন্ত জনপ্রিয় **Divide and Conquer + Binary Tree** ইন্টারভিউ প্রশ্ন। আজ আমরা শিখব কীভাবে **Preorder** ও **Inorder**-এর দুটি সহজ বৈশিষ্ট্য ব্যবহার করে এবং `Map` দিয়ে অপটিমাইজ করে মাত্র **$O(N)$ সময়ে** একটি পূর্ণাঙ্গ বাইনারি ট্রি তৈরি করা যায়!

---

## ১. 🧐 সহজ বাংলায় প্রবলেমটি কী চাইছে?

আপনাকে একটি বাইনারি ট্রি-এর দুটো ট্রাভার্সাল অ্যারে দেওয়া হয়েছে:
1. **`preorder`** (ক্রম: `Root -> Left -> Right`)
2. **`inorder`** (ক্রম: `Left -> Root -> Right`)

এই দুটো তালিকা থেকে **আসল বাইনারি ট্রি-টি পুনর্গঠন (Construct)** করে `root` রিটার্ন করতে হবে।

---

## ২. 💡 আসল ট্রিক (The "Aha!" Moment): Preorder দেয় Root, আর Inorder দেয় বাম-ডান ভাগ!

* **`preorder`-এর জাদু:** যেহেতু Preorder শুরু হয় **Root** দিয়ে, তাই `preorder`-এর পরের সংখ্যাটিই সবসময় বর্তমান সাব-ট্রি-এর **Root**!
* **`inorder`-এর জাদু:** Inorder-এ Root বসে ঠিক মাঝখানে! তার মানে `inorder`-এর ভেতর Root-কে খুঁজে পেলে:
  * Root-এর **বাম পাশের সবগুলো সংখ্যা = বাম সাব-ট্রি (`inLeft .. mid - 1`)**
  * Root-এর **ডান পাশের সবগুলো সংখ্যা = ডান সাব-ট্রি (`mid + 1 .. inRight`)**!

### 🚀 $O(N^2)$ থেকে $O(N)$ অপটিমাইজেশন:
* অনেকেই প্রতিটি ধাপে `inorder.indexOf(rootVal)` এবং `.slice()` ব্যবহার করে—যাতে টাইম হয়ে যায় $O(N^2)$ এবং প্রচুর মেমোরি নষ্ট হয়!
* এর বদলে আমরা শুরুতেই একটি **`Map<number, number>` (`inorderIndex`)** বানিয়ে প্রতিটি সংখ্যার ইনডেক্স সেভ করে রাখব (খোঁজা হবে **$O(1)$** সময়ে!), আর `.slice()` না করে শুধু দুটো ইনডেক্স বাউন্ডারি **`inLeft` ও `inRight`** পাস করব!

### ⚠️ জরুরি সতর্কতা: কেন অবশ্যই `root.left` আগে ও `root.right` পরে বানাতে হবে?
* কারণ `preorder` চলে **`Root -> Left -> Right`** ক্রমে! তাই `preorderIdx++` দিয়ে আমরা বাম সাব-ট্রি-এর সব রুট আগে পাব, তারপর ডান সাব-ট্রি-এর!

---

## ৩. 🎬 ভিজ্যুয়াল ট্রেস (Visual Trace)

ইনপুট: `preorder = [3, 9, 20, 15, 7]`, `inorder = [9, 3, 15, 20, 7]`

1. `preorder[0] = 3` হলো **Root**। `inorder`-এ `3` আছে ইনডেক্স `1`-এ:
   * বাম সাব-ট্রি: `[9]` (`0..0`), ডান সাব-ট্রি: `[15, 20, 7]` (`2..4`)।
2. আগে বাম সাব-ট্রি: `preorder[1] = 9` হলো বামের পাতা (`[0..0]`)।
3. এবার ডান সাব-ট্রি: `preorder[2] = 20` হলো ডানের Root! `inorder`-এ `20` আছে ইনডেক্স `3`-এ:
   * `20`-এর বামে `[15]` (`preorder[3]`), আর ডানে `[7]` (`preorder[4]`)!
4. চূড়ান্ত ট্রি: **`[3, 9, 20, null, null, 15, 7]`** 🎉

---

## ৪. ⏱️ কমপ্লেক্সিটি অ্যানালাইসিস

* **Time Complexity: $O(N)$**
  * `inorderIndex` ম্যাপ বানাতে $O(N)$ এবং প্রতিটি নোড তৈরি করতে $O(1)$ করে মোট $O(N)$ সময় লাগে।
* **Space Complexity: $O(N)$**
  * `inorderIndex` ম্যাপ এবং রিকার্শন কল-স্ট্যাকের জন্য।

---

## ৫. 🎯 প্যাটার্ন সামারি

* **প্যাটার্ন:** Divide & Conquer on Tree + Inorder Hash Map Lookup (`inLeft..mid-1` & `mid+1..inRight`)।
* **পরবর্তী প্র্যাকটিস:** **[LeetCode 106: Construct Binary Tree from Inorder and Postorder Traversal](https://leetcode.com/problems/construct-binary-tree-from-inorder-and-postorder-traversal/)** (যেখানে Postorder পেছন থেকে পড়লে Root পাওয়া যায় এবং ডান সাব-ট্রি আগে বানাতে হয়)!
