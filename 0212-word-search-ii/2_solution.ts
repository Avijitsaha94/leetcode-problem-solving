/**
 * 212. Word Search II
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Word-by-Word Search Naive -> Trie + Backtracking + Pruning)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Naive - প্রতিটি শব্দের জন্য আলাদা DFS):
 *    `words`-এ ৩০,০০০ পর্যন্ত শব্দ থাকতে পারে! প্রতিটি শব্দের জন্য আলাদাভাবে
 *    পুরো বোর্ডে DFS চালালে একই প্রিফিক্স (যেমন "oa...", "oath") হাজারবার
 *    নতুন করে খুঁজতে হয় -> নিশ্চিত TLE (Time Limit Exceeded)!
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - Trie + Backtracking + Leaf Pruning):
 *    সব শব্দকে একটি **Trie**-তে ভরে তারপর বোর্ডের প্রতিটি ঘর থেকে **একসাথে** সব
 *    শব্দ খুঁজব!
 *    - ৩টি প্রো-অপটিমাইজেশন যা TLE আটকায়:
 *      ১) নোডে `word: string | null` সেভ রাখা -> পথ ধরে স্ট্রিং যোগ করতে হয় না!
 *      ২) শব্দ পেলে `node.word = null` করে দেওয়া -> ডুপ্লিকেট রেজাল্ট আটকায়!
 *      ৩) **Leaf Pruning:** যে নোডের নিচে আর কোনো শব্দ বাকি নেই (`childCount === 0`),
 *         সেই চাইল্ড পয়েন্টারকে `null` করে কেটে ফেলা -> খুঁজে পাওয়া শব্দের পথে আর কখনো ঢুকবে না!
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run):
 *    board = [["o","a"],["e","t"]], words = ["oat", "eat"]
 *    - Trie: root -> 'o'->'a'->'t'("oat"), 'e'->'a'->'t'("eat")
 *    - (0,0)='o' -> (0,1)='a' -> (1,1)='t' -> পাওয়া গেল "oat"! node.word=null, prune!
 *    - (1,0)='e' -> (0,1)='a' -> (1,1)='t' -> পাওয়া গেল "eat"! node.word=null, prune!
 *    - উত্তর: ["oat", "eat"]
 *
 * Time Complexity:  O(m * n * 4 * 3^(L-1) + sum(|w|)) যেখানে L <= 10 (প্রুনিংয়ের ফলে অনেক দ্রুত)।
 * Space Complexity: O(sum(|w|)) - Trie-তে সব শব্দের অক্ষর + O(L) রিকার্সন স্ট্যাক।
 * ============================================================================
 */

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ TrieNode ও findWords কপি-পেস্ট করবেন) ---
class TrieNode {
  // 'a'..'z' ২৬টি অক্ষরের জন্য চাইল্ড স্লট
  children: (TrieNode | null)[];
  // এই নোডে কোনো শব্দ শেষ হলে সরাসরি পুরো শব্দটিই সেভ রাখি (স্ট্রিং বিল্ডিং খরচ বাঁচায়)
  word: string | null;
  // প্রুনিংয়ের জন্য ট্র্যাক করি এই নোডের নিচে কয়টি সক্রিয় চাইল্ড আছে
  childCount: number;

  constructor() {
    this.children = new Array<TrieNode | null>(26).fill(null);
    this.word = null;
    this.childCount = 0;
  }
}

function findWords(board: string[][], words: string[]): string[] {
  // ধাপ ১: সব শব্দ দিয়ে একটি Trie তৈরি করি
  const root = new TrieNode();
  for (const w of words) {
    let curr: TrieNode = root;
    for (let i: number = 0; i < w.length; i++) {
      const idx: number = w.charCodeAt(i) - 97;
      if (curr.children[idx] === null) {
        curr.children[idx] = new TrieNode();
        curr.childCount++;
      }
      curr = curr.children[idx]!;
    }
    curr.word = w;
  }

  const rows: number = board.length;
  const cols: number = board[0].length;
  const found: string[] = [];

  // ধাপ ২: বোর্ডের প্রতিটি সেল থেকে Trie ধরে Backtracking DFS চালানোর হেল্পার
  function dfs(r: number, c: number, parent: TrieNode): void {
    const ch: string = board[r][c];
    // '#' মানে বর্তমান পাথে এই সেলটি আগেই নেওয়া হয়েছে
    if (ch === "#") return;

    const idx: number = ch.charCodeAt(0) - 97;
    const node: TrieNode | null = parent.children[idx];
    // Trie-তে এই অক্ষরের কোনো শাখা না থাকলে এখানেই সার্চ বন্ধ (Pruning)
    if (node === null) return;

    // একটি বৈধ শব্দ পাওয়া গেছে!
    if (node.word !== null) {
      found.push(node.word);
      // একই শব্দ যেন অন্য পাথ দিয়ে দ্বিতীয়বার যোগ না হয়, তাই null করে দিই
      node.word = null;
    }

    // বর্তমান সেলটি সাময়িকভাবে '#' দিয়ে চিহ্নিত করি যেন একই শব্দে দুবার ব্যবহৃত না হয়
    board[r][c] = "#";

    // ৪টি সম্ভাব্য প্রতিবেশী সেলে (উপর, নিচ, বাম, ডান) এগিয়ে যাই (যদি নিচে আরও শব্দ থাকে)
    if (node.childCount > 0) {
      if (r > 0) dfs(r - 1, c, node);
      if (r + 1 < rows) dfs(r + 1, c, node);
      if (c > 0) dfs(r, c - 1, node);
      if (c + 1 < cols) dfs(r, c + 1, node);
    }

    // Backtrack: অন্য শব্দের পাথের জন্য সেলটির আসল অক্ষর ফিরিয়ে দিই
    board[r][c] = ch;

    // অপটিমাইজেশন (Leaf Pruning): এই নোড ও এর নিচে আর কোনো শব্দ বাকি না থাকলে
    // প্যারেন্ট থেকে এই ব্রাঞ্চটি কেটে ফেলি যেন ভবিষ্যতে আর চেক করতে না হয়!
    if (node.word === null && node.childCount === 0) {
      parent.children[idx] = null;
      parent.childCount--;
    }
  }

  // ধাপ ৩: বোর্ডের প্রতিটি সেল থেকে সার্চ শুরু করি
  for (let r: number = 0; r < rows; r++) {
    for (let c: number = 0; c < cols; c++) {
      // রুটে আর কোনো শব্দ বাকি না থাকলে পুরো বোর্ড স্ক্যান থামিয়ে দিই
      if (root.childCount === 0) return found;
      dfs(r, c, root);
    }
  }

  return found;
}

// ----------------- Zero-Import Test Runner -----------------
function assertEqual<T>(actual: T, expected: T, label: string): void {
  const a = JSON.stringify(actual);
  const e = JSON.stringify(expected);
  if (a !== e) {
    throw new Error(`FAIL [${label}]: got ${a}, expected ${e}`);
  }
  console.log(`PASS [${label}]: ${a}`);
}

function runTests(): void {
  console.log("--- LeetCode 212: Word Search II ---\n");

  const b1 = [
    ["o", "a", "a", "n"],
    ["e", "t", "a", "e"],
    ["i", "h", "k", "r"],
    ["i", "f", "l", "v"],
  ];
  const res1 = findWords(b1, ["oath", "pea", "eat", "rain"]).sort();
  assertEqual(res1, ["eat", "oath"], "Example 1 (eat, oath)");

  const b2 = [
    ["a", "b"],
    ["c", "d"],
  ];
  assertEqual(findWords(b2, ["abcb"]), [], "Example 2 (cannot reuse cell -> [])");

  const b3 = [["a", "a"]];
  assertEqual(findWords(b3, ["a", "aa"]), ["a", "aa"], "Prefix + full word sharing path");
}

runTests();

export {}; // ফাইলটিকে আলাদা TypeScript মডিউল হিসেবে রাখে, যাতে অন্য ফাইলের সাথে নাম কনফ্লিক্ট না হয়
