/**
 * 208. Implement Trie (Prefix Tree)
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Set Scan Naive -> Prefix Tree / Trie)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Set ব্যবহার করে - startsWith স্লো!):
 *    সব শব্দ একটি `Set<string>`-এ রাখলে `insert` ও `search` O(L)-এ করা যায়।
 *    সমস্যা (Bottleneck): `startsWith("app")` চেক করতে গেলে Set-এর সব Nটি শব্দ
 *    লুপ করে `.startsWith()` চালাতে হয় -> O(N * L), যা ৩*১০^৪ কলে TLE দেবে!
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - Trie / Prefix Tree, O(L) per operation):
 *    একটি অক্ষর-ভিত্তিক ট্রি বানাই যেখানে প্রতিটি নোডে ২৬টি অক্ষরের ('a'..'z')
 *    জন্য ২৬টি চাইল্ড স্লট এবং একটি `isEndOfWord` ফ্ল্যাগ থাকবে।
 *    - কমন প্রিফিক্সগুলো (যেমন "app" ও "apple"-এর "a->p->p") একই পথ শেয়ার করে!
 *    - `search(word)` ও `startsWith(prefix)` দুটোই একই `traverse()` হেল্পার
 *      দিয়ে মাত্র O(L) সময়ে শেষ হয়!
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run):
 *    - insert("apple"): root -> 'a' -> 'p' -> 'p' -> 'l' -> 'e' (isEndOfWord = true)
 *    - search("app"): 'a'->'p'->'p' পাওয়া যায়, কিন্তু 'p'-তে isEndOfWord = false -> false!
 *    - startsWith("app"): 'a'->'p'->'p' পর্যন্ত পথ আছে -> true!
 *    - insert("app"): আগের 'a'->'p'->'p' নোডেই শুধু isEndOfWord = true করে দেয়!
 *
 * Time Complexity:  O(L) - insert, search, startsWith প্রতিটিই শব্দের দৈর্ঘ্য L-এর সমানুপাতিক।
 * Space Complexity: O(N * L) - সবগুলো শব্দের অক্ষরের মোট সংখ্যা (শেয়ার্ড প্রিফিক্স বাদে)।
 * ============================================================================
 */

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ TrieNode ও Trie ক্লাস কপি-পেস্ট করবেন) ---
class TrieNode {
  // ২৬টি ছোট হাতের ইংরেজি অক্ষরের ('a'..'z') জন্য ফিক্সড সাইজ চাইল্ড অ্যারে
  children: (TrieNode | null)[];
  // এই নোডে এসে কোনো সম্পূর্ণ শব্দ শেষ হয়েছে কি না তার মার্কার
  isEndOfWord: boolean;

  constructor() {
    this.children = new Array<TrieNode | null>(26).fill(null);
    this.isEndOfWord = false;
  }
}

class Trie {
  // রুট নোডটি কোনো অক্ষর ধারণ করে না; এটি সব শব্দের শুরুর পয়েন্ট
  private root: TrieNode;

  constructor() {
    this.root = new TrieNode();
  }

  // একটি শব্দকে অক্ষর-বাই-অক্ষর Trie-তে যোগ করে
  insert(word: string): void {
    let curr: TrieNode = this.root;

    for (let i: number = 0; i < word.length; i++) {
      // 'a'-এর ASCII 97, তাই charCodeAt - 97 দিলে 0..25 ইনডেক্স পাওয়া যায়
      const idx: number = word.charCodeAt(i) - 97;

      // এই অক্ষরের জন্য পথ তৈরি না থাকলে নতুন TrieNode বানাই
      if (curr.children[idx] === null) {
        curr.children[idx] = new TrieNode();
      }

      // পরের অক্ষরের নোডে এগিয়ে যাই
      curr = curr.children[idx]!;
    }

    // শব্দটির শেষ অক্ষরে পৌঁছে গেছি, তাই এখানে একটি শব্দ শেষ হয়েছে বলে মার্ক করি
    curr.isEndOfWord = true;
  }

  // হেল্পার: স্ট্রিংটির পথ ধরে হাঁটে; মাঝপথে পথ না থাকলে null, থাকলে শেষ নোড রিটার্ন করে
  private traverse(str: string): TrieNode | null {
    let curr: TrieNode = this.root;

    for (let i: number = 0; i < str.length; i++) {
      const idx: number = str.charCodeAt(i) - 97;
      if (curr.children[idx] === null) {
        return null;
      }
      curr = curr.children[idx]!;
    }

    return curr;
  }

  // সম্পূর্ণ শব্দটি আগে insert করা হয়েছিল কি না তা যাচাই করে
  search(word: string): boolean {
    const node: TrieNode | null = this.traverse(word);
    // পথ থাকতে হবে এবং শেষ নোডে অবশ্যই isEndOfWord === true হতে হবে
    return node !== null && node.isEndOfWord;
  }

  // এই প্রিফিক্স দিয়ে শুরু হওয়া কোনো শব্দ Trie-তে আছে কি না তা যাচাই করে
  startsWith(prefix: string): boolean {
    // শুধু পথ থাকলেই চলবে; শেষ নোডে isEndOfWord true হওয়ার দরকার নেই
    return this.traverse(prefix) !== null;
  }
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
  console.log("--- LeetCode 208: Implement Trie (Prefix Tree) ---\n");

  const trie = new Trie();
  trie.insert("apple");
  assertEqual(trie.search("apple"), true, 'search("apple") after insert("apple")');
  assertEqual(trie.search("app"), false, 'search("app") before insert("app")');
  assertEqual(trie.startsWith("app"), true, 'startsWith("app")');
  trie.insert("app");
  assertEqual(trie.search("app"), true, 'search("app") after insert("app")');
  assertEqual(trie.startsWith("ban"), false, 'startsWith("ban") non-existent');
}

runTests();

export {}; // ফাইলটিকে আলাদা TypeScript মডিউল হিসেবে রাখে, যাতে অন্য ফাইলের সাথে নাম কনফ্লিক্ট না হয়
