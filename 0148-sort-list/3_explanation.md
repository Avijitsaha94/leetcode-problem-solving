# 148. Sort List — জুনিয়র ডেভেলপার গাইড (বাংলা)

## ১. প্রবলেমটা আসলে কী চায়?
আমাদের একটি Singly Linked List-এর `head` দেওয়া হবে। লিস্টটিকে **ছোট থেকে বড় (Ascending Order)** সাজিয়ে নতুন `head` রিটার্ন করতে হবে।

---

## ২. মূল আইডিয়া (Linked List Merge Sort)
লিঙ্কড লিস্টে ইনডেক্স দিয়ে সরাসরি মাঝখানে যাওয়া যায় না, তাই অ্যারের মতো QuickSort-এর বদলে **Merge Sort** সবচেয়ে সেরা!
পুরো কাজটি মাত্র ৩ ধাপ:
1. **Split:** `slow/fast` পয়েন্টার দিয়ে মাঝখান খুঁজে `slow.next = null` করে দুই ভাগ করি।
2. **Sort:** বাম ও ডান অর্ধেককে রিকার্সিভভাবে সর্ট করি।
3. **Merge:** **21. Merge Two Sorted Lists**-এর মতো Dummy Head দিয়ে দুটি সাজানো লিস্ট জুড়ে দিই!

---

## ৩. জুনিয়রদের সবচেয়ে বড় ফাঁদ (`fast = head.next`!)
২-নোড লিস্ট `[2, 1]`-এ যদি `fast = head` দেন:
- লুপ ১ বার চলার পর `slow` দাঁড়াবে `1`-এ -> `slow.next` হবে `null` -> বাম ভাগটা তখনও `[2, 1]`! -> **Infinite Recursion!**
- **সমাধান:** শুরুতেই **`fast = head.next`** দিন! তাহলে `slow` সবসময় বাম ভাগের শেষ নোডে (`2`) থামে এবং `[2, 1]` সুন্দরভাবে `[2]` ও `[1]`-এ ভাগ হয়!

---

## ৪. ভিজ্যুয়াল ট্রেস (Dry Run)

`[4, 2, 1, 3]`
```text
          [4, 2, 1, 3]
           /        \
       [4, 2]      [1, 3]      <-- Split
       /    \      /    \
     [4]    [2]  [1]    [3]    <-- Base case
       \    /      \    /
       [2, 4]      [1, 3]      <-- Merge
           \        /
          [1, 2, 3, 4]         <-- Final Merge
```

---

## ৫. ইন্টারভিউতে কীভাবে বলবেন? (30-Second Pitch)
1. **Why Merge Sort:** "লিঙ্কড লিস্টে random access নেই, তাই Merge Sort সবচেয়ে কার্যকর ($O(n \log n)$ time)।"
2. **3 Steps:** "`slow=head, fast=head.next` দিয়ে মাঝখানে ভাগ করব (`slow.next = null`), রিকার্সিভভাবে সর্ট করব, তারপর Dummy Head দিয়ে দুটি লিস্ট মার্জ করব।"
3. **Complexity:** "Time $O(n \log n)$ এবং রিকার্সন স্ট্যাক Space $O(\log n)$ (follow-up চাইলে Bottom-Up Iterative Merge Sort দিয়ে $O(1)$ space সম্ভব)।"

---

## ৬. টাইম ও স্পেস কমপ্লেক্সিটি
- **Time Complexity:** $O(n \log n)$ — $\log n$ লেভেল, প্রতি লেভেলে $O(n)$ কাজ।
- **Space Complexity:** $O(\log n)$ — রিকার্সন কল স্ট্যাক।
