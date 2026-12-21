# 🧠 জুনিয়র ডেভেলপার গাইড: LeetCode 222 - Count Complete Tree Nodes

স্বাগতম! প্রথম দেখায় মনে হতে পারে এটি ১ লাইনের প্রশ্ন (`1 + left + right`)—কিন্তু প্রশ্নে স্পষ্ট শর্ত দেওয়া আছে: **টাইম কমপ্লেক্সিটি অবশ্যই $O(N)$-এর চেয়ে কম হতে হবে!** আজ আমরা শিখব কীভাবে **Complete Binary Tree**-এর জ্যামিতিক বৈশিষ্ট্য কাজে লাগিয়ে **$O(\log^2 N)$** সময়ে নোড গোনা যায়!

---

## ১. 🧐 সহজ বাংলায় প্রবলেমটি কী চাইছে?

আপনাকে একটি **Complete Binary Tree** দেওয়া হয়েছে।
* **Complete Binary Tree কী?** শেষ লেভেল বাদে ওপরের সব লেভেল সম্পূর্ণ ভরা থাকে, এবং শেষ লেভেলে নোডগুলো **বাম দিক থেকে** সাজানো থাকে।
* আপনাকে গাছের মোট নোড সংখ্যা বের করতে হবে **$O(N)$-এর চেয়ে কম সময়ে** (অর্থাৎ গাছের প্রতিটি নোড ভিজিট না করেই!)।

---

## ২. 💡 আসল ট্রিক (The "Aha!" Moment): Perfect Binary Tree হলেই $2^h - 1$!

যেকোনো Complete Binary Tree-এর একটি অসাধারণ বৈশিষ্ট্য আছে:
1. আপনি বাম প্রান্ত ধরে নিচে নামলে যে উচ্চতা পান (`leftHeight`) আর ডান প্রান্ত ধরে নিচে নামলে যে উচ্চতা পান (`rightHeight`), **যদি এই দুটো সমান হয় (`leftHeight === rightHeight`)**:
   * তার মানে এই সাব-ট্রিটি একটি **Perfect Binary Tree** (ভেতরের কোনো ঘর খালি নেই)!
   * আর উচ্চতা $h$-এর একটি Perfect Binary Tree-তে মোট নোড সংখ্যা সরাসরি ফর্মুলায় পাওয়া যায়:
     $$\text{Total Nodes} = 2^h - 1 \quad (\text{কোডে: } \texttt{(1 << leftHeight) - 1})$$
   * অর্থাৎ ভেতরের লক্ষ লক্ষ নোড আর গোনারই দরকার নেই! ১ লাইনেই উত্তর! 🎉
2. আর যদি `leftHeight !== rightHeight` হয়:
   * তবে সাধারণভাবে `1 + countNodes(root.left) + countNodes(root.right)` কল করি।
   * **কেন এটি $O(N)$ নয়?** কারণ একটি Complete Binary Tree-তে, **`root.left` অথবা `root.right` দুটোর মধ্যে অন্তত একটি নিশ্চিতভাবেই Perfect Binary Tree হবে!** তাই প্রতি লেভেলে এক পাশ ফর্মুলা দিয়ে সাথে সাথে থেমে যায়, শুধু অন্য পাশটি নিচে নামে!

---

## ৩. 🎬 ভিজ্যুয়াল ট্রেস (Visual Trace)

ইনপুট: `root = [1, 2, 3, 4, 5, 6]`

```text
          1          (leftHeight = 3, rightHeight = 2 -> সমান নয়!)
        /   \
       2     3       <- 2-এর সাব-ট্রি: leftHeight = 2, rightHeight = 2 (Perfect! 2^2 - 1 = 3)
      / \   /
     4   5 6         <- 3-এর সাব-ট্রি: leftHeight = 2, rightHeight = 1 -> 1 + 1 + 0 = 2
```

* `countNodes(2)` $\rightarrow$ `leftHeight === rightHeight === 2` $\rightarrow$ ভেতরে না ঢুকেই সরাসরি `2^2 - 1 = 3` রিটার্ন! ✅
* `countNodes(3)` $\rightarrow$ `1 + countNodes(6) + countNodes(null) = 1 + 1 + 0 = 2`।
* মোট নোড: `1 + 3 + 2 =` **`6`**! 🎉

---

## ৪. ⏱️ কমপ্লেক্সিটি অ্যানালাইসিস

* **Time Complexity: $O((\log N)^2)$**
  * প্রতি ধাপে `leftHeight` ও `rightHeight` মাপতে লাগে $O(\log N)$ সময়, এবং রিকার্শন গভীরতা সর্বোচ্চ $O(\log N)$ (কারণ প্রতি ধাপে কেবল একটি দিকেই গভীর রিকার্শন নামে)। তাই মোট সময় $O(\log N \times \log N) = O(\log^2 N)$—যা $O(N)$-এর চেয়ে বহুগুণ দ্রুত!
* **Space Complexity: $O(\log N)$**
  * Complete Binary Tree-এর উচ্চতা হলো $\log N$, তাই রিকার্শন কল-স্ট্যাকের জায়গা লাগে মাত্র $O(\log N)$।

---

## ৫. 🎯 প্যাটার্ন সামারি

* **প্যাটার্ন:** Sublinear Complete-Tree Counting (`leftHeight === rightHeight` $\implies 2^h - 1$)।
* **কখন মনে করবেন:** যখনই প্রশ্নে **"Complete Binary Tree"** লেখা দেখবেন এবং **$O(N)$-এর চেয়ে কম সময়ে** কিছু খুঁজতে বলবে!
