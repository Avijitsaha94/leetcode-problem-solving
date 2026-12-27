/**
 * 211. Design Add and Search Words Data Structure
 *
 * ============================================================================
 * চিন্তা করার ধাপ (List Scan Naive -> Trie + DFS Wildcard)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Array/Set Scan):
 *    সব শব্দ একটি অ্যারেতে রাখলে `addWord` O(1) হয়, কিন্তু `search` করতে গেলে
 *    প্রতিবার সব Nটি শব্দের সাথে অক্ষর-বাই-অক্ষর ('.' সহ) ম্যাচ করতে হয় -> O(N * L)!
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - Trie + DFS for '.'):
 *    208. Implement Trie-এর মতোই `addWord` করব।
 *    কিন্তু `search`-এ `'.'` (ডট) থাকলে যেকোনো অক্ষরের সাথে মিলতে পারে!
 *    তাই সাধারণ লুপের বদলে **রিকার্সিভ DFS (`dfs(index, node)`)** চালাব:
 *    - `word[index]` সাধারণ অক্ষর হলে শুধু সেই ১টি চাইল্ডে নামব।
 *    - `word[index] === '.'` হলে বর্তমান নোডের **সকল ২৬টি নন-নাল চাইল্ডেই** চেষ্টা করব;
 *      যেকোনো একটি পথ থেকে `true` পেলেই উত্তর `true`!
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run):
 *    যোগ করা হয়েছে: "bad", "dad", "mad"
 *    search(".ad"):
 *    - index=0 ('.'): root-এর 'b', 'd', 'm' চাইল্ড আছে -> প্রথমে 'b'-তে যায়
 *    - index=1 ('a'): 'b' -> 'a' আছে
 *    - index=2 ('d'): 'a' -> 'd' (isEndOfWord=true) -> index===3 -> return true!
 *
 * Time Complexity:
 *   - addWord: O(L)
 *   - search:  O(L) ডট ছাড়া; ডট থাকলে সর্বোচ্চ O(26^d * L) যেখানে কনস্ট্রেইন্ট অনুযায়ী d <= 2।
 * Space Complexity: O(N * L) - Trie-তে শব্দগুলোর অক্ষর + O(L) রিকার্সন স্ট্যাক।
 * ============================================================================
 */

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ TrieNode ও WordDictionary কপি-পেস্ট করবেন) ---
class TrieNode {
  // 'a'..'z' ২৬টি অক্ষরের জন্য চাইল্ড রেফারেন্স
  children: (TrieNode | null)[];
  // এই নোডে কোনো পূর্ণ শব্দ শেষ হয়েছে কি না
  isEndOfWord: boolean;

  constructor() {
    this.children = new Array<TrieNode | null>(26).fill(null);
    this.isEndOfWord = false;
  }
}

class WordDictionary {
  private root: TrieNode;

  constructor() {
    this.root = new TrieNode();
  }

  // Trie-তে নতুন শব্দ যোগ করে (হুবহু LeetCode 208-এর insert-এর মতো)
  addWord(word: string): void {
    let curr: TrieNode = this.root;

    for (let i: number = 0; i < word.length; i++) {
      const idx: number = word.charCodeAt(i) - 97;
      if (curr.children[idx] === null) {
        curr.children[idx] = new TrieNode();
      }
      curr = curr.children[idx]!;
    }

    curr.isEndOfWord = true;
  }

  // রিকার্সিভ DFS দিয়ে '.' ওয়াইল্ডকার্ডসহ শব্দ খোঁজে
  search(word: string): boolean {
    function dfs(index: number, node: TrieNode): boolean {
      // বেস কেস: শব্দের সব অক্ষর ম্যাচ হয়ে গেছে -> এখানে পূর্ণ শব্দ শেষ হলেই true
      if (index === word.length) {
        return node.isEndOfWord;
      }

      const ch: string = word[index];

      // যদি '.' হয়, তবে যেকোনো বিদ্যমান চাইল্ডের ভেতর দিয়ে এগোনো যাবে
      if (ch === ".") {
        for (let c: number = 0; c < 26; c++) {
          const child: TrieNode | null = node.children[c];
          // চাইল্ড থাকলে এবং বাকি অংশ ম্যাচ করলে সাথে সাথে true রিটার্ন
          if (child !== null && dfs(index + 1, child)) {
            return true;
          }
        }
        // কোনো চাইল্ড দিয়েই বাকি শব্দ ম্যাচ না হলে false
        return false;
      }

      // সাধারণ অক্ষর হলে নির্দিষ্ট চাইল্ড ইনডেক্সে যাই
      const idx: number = ch.charCodeAt(0) - 97;
      const nextNode: TrieNode | null = node.children[idx];
      // ওই অক্ষরের পথই না থাকলে এখানেই ব্যর্থ
      if (nextNode === null) {
        return false;
      }

      return dfs(index + 1, nextNode);
    }

    // ইনডেক্স ০ এবং রুট নোড থেকে সার্চ শুরু করি
    return dfs(0, this.root);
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
  console.log("--- LeetCode 211: Design Add and Search Words Data Structure ---\n");

  const dict = new WordDictionary();
  dict.addWord("bad");
  dict.addWord("dad");
  dict.addWord("mad");

  assertEqual(dict.search("pad"), false, 'search("pad") -> false');
  assertEqual(dict.search("bad"), true, 'search("bad") -> true');
  assertEqual(dict.search(".ad"), true, 'search(".ad") -> true');
  assertEqual(dict.search("b.."), true, 'search("b..") -> true');
  assertEqual(dict.search("b."), false, 'search("b.") length mismatch -> false');
  assertEqual(dict.search("..."), true, 'search("...") all wildcards -> true');
}

runTests();

export {}; // ফাইলটিকে আলাদা TypeScript মডিউল হিসেবে রাখে, যাতে অন্য ফাইলের সাথে নাম কনফ্লিক্ট না হয়
