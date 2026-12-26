/**
 * 127. Word Ladder
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Standard BFS -> Bidirectional BFS)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Standard 1-Way BFS):
 *    433. Minimum Genetic Mutation-এর মতোই `beginWord` থেকে প্রতি ধাপে ১টি অক্ষর
 *    (`'a'..'z'`) বদলে `endWord`-এ যাওয়ার Shortest Path খুঁজি।
 *    সমস্যা (Bottleneck): প্রতি ধাপে ২৬ * Lটি শাখা ছড়ায়, তাই ডিকশনারি বড় হলে
 *    একদিক থেকে সার্চ ট্রি অনেক বড় হয়ে যায় (`O(b^d)`)।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - Bidirectional BFS):
 *    শুধু `beginWord` থেকে না খুঁজে, **একই সাথে `beginWord` এবং `endWord` দুই দিক
 *    থেকেই BFS চালাই**! এবং প্রতি ধাপে দুটি সেটের মধ্যে **যেটি ছোট** শুধু সেটিকে
 *    এক্সপ্যান্ড করি। দুই দিকের সার্চ মাঝপথে দেখা করলেই (`otherSet.has(nextWord)`)
 *    সর্বনিম্ন দৈর্ঘ্য পাওয়া যায়! এতে সার্চ স্পেস `O(b^d)` থেকে `O(b^(d/2))`-এ নেমে আসে।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run):
 *    begin="hit", end="cog", wordList=["hot","dot","dog","lot","log","cog"]
 *    - beginSet={"hit"}, endSet={"cog"}, length=1
 *    - ধাপ ১ (size সমান): "hit" -> "hot" (wordSet-এ আছে!) -> beginSet={"hot"}, length=2
 *    - ধাপ ২ (size সমান): "hot" -> "dot", "lot" -> beginSet={"dot","lot"}, length=3
 *    - ধাপ ৩ (endSet ছোট! size 1 vs 2): "cog" -> "dog", "log" -> endSet={"dog","log"}, length=4
 *    - ধাপ ৪: "dot" -> "dog"! `endSet.has("dog")` সত্য! -> return length + 1 = 5!
 *
 * Time Complexity:  O(N * L^2 * 26) worst case (Bidirectional হওয়ায় বাস্তবে অনেক দ্রুত)।
 * Space Complexity: O(N * L)        - wordSet এবং দুই দিকের BFS Set।
 * ============================================================================
 */

// --- পদ্ধতি ১: Standard 1-Way BFS (সহজ ভার্সন বোঝার জন্য) ---
function ladderLengthStandardBFS(
  beginWord: string,
  endWord: string,
  wordList: string[]
): number {
  const wordSet = new Set<string>(wordList);
  if (!wordSet.has(endWord)) return 0;

  const queue: string[] = [beginWord];
  let head: number = 0;
  let length: number = 1; // beginWord নিজেই ১ নম্বর শব্দ

  while (head < queue.length) {
    const levelSize: number = queue.length - head;
    for (let i: number = 0; i < levelSize; i++) {
      const word: string = queue[head++];

      for (let pos: number = 0; pos < word.length; pos++) {
        for (let code: number = 97; code <= 122; code++) {
          const ch: string = String.fromCharCode(code);
          if (ch === word[pos]) continue;

          const nextWord: string = word.slice(0, pos) + ch + word.slice(pos + 1);
          if (nextWord === endWord) return length + 1;

          if (wordSet.has(nextWord)) {
            wordSet.delete(nextWord); // visited মার্ক করার সবচেয়ে সহজ উপায়
            queue.push(nextWord);
          }
        }
      }
    }
    length++;
  }

  return 0;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function ladderLength(
  beginWord: string,
  endWord: string,
  wordList: string[]
): number {
  // ডিকশনারির শব্দগুলো O(1) লুকআপের জন্য Set-এ রাখি
  const wordSet = new Set<string>(wordList);
  // লক্ষ্য শব্দটিই ডিকশনারিতে না থাকলে রূপান্তর অসম্ভব, তাই ০ রিটার্ন করি
  if (!wordSet.has(endWord)) return 0;

  // দুই দিক থেকে সার্চ করার জন্য দুটি ফ্রন্টিয়ার Set: শুরু ও শেষ
  let beginSet = new Set<string>([beginWord]);
  let endSet = new Set<string>([endWord]);

  // beginWord ও endWord দুটোকেই ডিকশনারি থেকে সরিয়ে দিই যেন ঘুরে আবার এখানে না আসে
  wordSet.delete(beginWord);
  wordSet.delete(endWord);

  // সিকোয়েন্সে শব্দের সংখ্যা (শুরুতে শুধু beginWord আছে, তাই ১)
  let length: number = 1;

  // দুই দিকের কোনো একটি ফ্রন্টিয়ার থাকা পর্যন্ত লুপ চলবে
  while (beginSet.size > 0 && endSet.size > 0) {
    // অপটিমাইজেশন: সবসময় ছোট Set-টিকে এক্সপ্যান্ড করি, যাতে ব্রাঞ্চিং ফ্যাক্টর কম থাকে
    if (beginSet.size > endSet.size) {
      [beginSet, endSet] = [endSet, beginSet];
    }

    // বর্তমান লেভেলের পরের ধাপের শব্দগুলো রাখার জন্য নতুন Set
    const nextSet = new Set<string>();

    for (const word of beginSet) {
      // শব্দের প্রতিটি পজিশনের অক্ষর 'a' (97) থেকে 'z' (122) পর্যন্ত বদলে দেখি
      for (let pos: number = 0; pos < word.length; pos++) {
        const prefix: string = word.slice(0, pos);
        const suffix: string = word.slice(pos + 1);

        for (let code: number = 97; code <= 122; code++) {
          const ch: string = String.fromCharCode(code);
          if (ch === word[pos]) continue;

          const nextWord: string = prefix + ch + suffix;

          // দুই দিকের ফ্রন্টিয়ার মিলে গেছে! অর্থাৎ সংক্ষিপ্ততম পথ পাওয়া গেছে
          if (endSet.has(nextWord)) {
            return length + 1;
          }

          // নতুন শব্দটি ডিকশনারিতে থাকলে nextSet-এ নিই এবং wordSet থেকে মুছে visited মার্ক করি
          if (wordSet.has(nextWord)) {
            nextSet.add(nextWord);
            wordSet.delete(nextWord);
          }
        }
      }
    }

    // পরের লেভেলে এগিয়ে যাই এবং শব্দের দৈর্ঘ্য ১ বাড়াই
    beginSet = nextSet;
    length++;
  }

  // কোনো সংযোগ পাওয়া না গেলে ০ রিটার্ন করি
  return 0;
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
  console.log("--- LeetCode 127: Word Ladder ---\n");

  assertEqual(
    ladderLength("hit", "cog", ["hot", "dot", "dog", "lot", "log", "cog"]),
    5,
    "Example 1 (Bidirectional BFS -> 5)"
  );
  assertEqual(
    ladderLengthStandardBFS("hit", "cog", ["hot", "dot", "dog", "lot", "log", "cog"]),
    5,
    "Example 1 (Standard BFS sanity)"
  );
  assertEqual(
    ladderLength("hit", "cog", ["hot", "dot", "dog", "lot", "log"]),
    0,
    "Example 2 (endWord missing -> 0)"
  );
  assertEqual(
    ladderLength("a", "c", ["a", "b", "c"]),
    2,
    "Single-letter direct jump (a -> c = 2)"
  );
}

runTests();

export {}; // ফাইলটিকে আলাদা TypeScript মডিউল হিসেবে রাখে, যাতে অন্য ফাইলের সাথে নাম কনফ্লিক্ট না হয়
