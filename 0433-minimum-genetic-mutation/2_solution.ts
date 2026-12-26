/**
 * 433. Minimum Genetic Mutation
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Bank Scan BFS vs 8x4 Character-Swap BFS)
 * ============================================================================
 * ১. মূল আইডিয়া (Unweighted Shortest Path = BFS):
 *    `startGene` থেকে প্রতিবার ঠিক ১টি অক্ষর ('A','C','G','T') বদলে `endGene`-এ
 *    পৌঁছাতে হবে, যেখানে প্রতিটি মধ্যবর্তী জিন অবশ্যই `bank`-এ থাকতে হবে।
 *    সর্বনিম্ন মিউটেশন চাওয়ায় আমরা লেভেল-বাই-লেভেল **BFS** চালাব।
 *
 * ২. অপটিমাইজেশন (Set Lookup + Fixed 24 Candidates):
 *    - `bank`-কে `Set`-এ নিলে বৈধ কি না তা O(1)-এ চেক করা যায়।
 *    - যেহেতু জিন স্ট্রিং সবসময় ৮ অক্ষরের, তাই প্রতিটি জিনের জন্য ৮টি পজিশনে
 *      বাকি ৩টি অক্ষর বসিয়ে সর্বোচ্চ ৮ * ৩ = ২৪টি ক্যান্ডিডেট পাওয়া যায়।
 *    - যদি `endGene` ব্যাংক-এ না থাকে (এবং startGene !== endGene), তবে শুরুতেই `-1`!
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run):
 *    start = "AACCGGTT", end = "AAACGGTA", bank = ["AACCGGTA","AACCGCTA","AAACGGTA"]
 *    - mutations = 0: queue = ["AACCGGTT"]
 *      - ৮ নম্বর পজিশনে 'T' -> 'A' করলে "AACCGGTA" (bank-এ আছে!) -> queue.push("AACCGGTA")
 *    - mutations = 1: পপ "AACCGGTA"
 *      - ৩ নম্বর পজিশনে 'C' -> 'A' করলে "AAACGGTA" === endGene! -> return 1 + 1 = 2!
 *
 * Time Complexity:  O(B * L^2) - যেখানে B = bank.length, L = 8 (বাস্তবে খুবই ছোট, ধ্রুবক)।
 * Space Complexity: O(B)       - bankSet, visited Set এবং Queue।
 * ============================================================================
 */

// --- পদ্ধতি ১: Bank-এর প্রতিটি স্ট্রিংয়ের সাথে ১-অক্ষর পার্থক্য চেক করে BFS ---
function minMutationCompareBank(
  startGene: string,
  endGene: string,
  bank: string[]
): number {
  if (startGene === endGene) return 0;

  function isOneCharDiff(a: string, b: string): boolean {
    let diff: number = 0;
    for (let i: number = 0; i < a.length; i++) {
      if (a[i] !== b[i]) {
        diff++;
        if (diff > 1) return false;
      }
    }
    return diff === 1;
  }

  const visited = new Set<string>([startGene]);
  const queue: string[] = [startGene];
  let head: number = 0;
  let mutations: number = 0;

  while (head < queue.length) {
    const levelSize: number = queue.length - head;
    for (let i: number = 0; i < levelSize; i++) {
      const curr: string = queue[head++];
      if (curr === endGene) return mutations;

      for (const candidate of bank) {
        if (!visited.has(candidate) && isOneCharDiff(curr, candidate)) {
          visited.add(candidate);
          queue.push(candidate);
        }
      }
    }
    mutations++;
  }

  return -1;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function minMutation(
  startGene: string,
  endGene: string,
  bank: string[]
): number {
  // শুরু আর শেষ জিন একই হলে কোনো মিউটেশনেরই দরকার নেই
  if (startGene === endGene) return 0;

  // প্রতিটি ক্যান্ডিডেট বৈধ কি না তা O(1)-এ চেক করার জন্য Set
  const bankSet = new Set<string>(bank);
  // লক্ষ্য জিনটাই যদি বৈধ ব্যাংক-এ না থাকে, তবে কখনোই সেখানে পৌঁছানো যাবে না
  if (!bankSet.has(endGene)) return -1;

  // জিনের সম্ভাব্য ৪টি অক্ষর
  const choices: string[] = ["A", "C", "G", "T"];
  // একই জিন স্ট্রিংয়ে বারবার ফিরে আসা (সাইকেল) আটকাতে visited Set
  const visited = new Set<string>([startGene]);
  const queue: string[] = [startGene];

  let head: number = 0;
  let mutations: number = 0;

  // লেভেল-বাই-লেভেল BFS: প্রতিটি লেভেল মানে ১টি অতিরিক্ত মিউটেশন
  while (head < queue.length) {
    const levelSize: number = queue.length - head;

    for (let i: number = 0; i < levelSize; i++) {
      const curr: string = queue[head++];

      // বর্তমান জিনের প্রতিটি পজিশন (0..7) একে একে বদলে দেখি
      for (let pos: number = 0; pos < curr.length; pos++) {
        for (const ch of choices) {
          // একই অক্ষর বসালে কোনো মিউটেশন হয় না, তাই স্কিপ করি
          if (curr[pos] === ch) continue;

          // pos ইনডেক্সের অক্ষর বদলে নতুন ক্যান্ডিডেট জিন তৈরি করি
          const nextGene: string =
            curr.slice(0, pos) + ch + curr.slice(pos + 1);

          // সরাসরি লক্ষ্য জিনে পৌঁছে গেলে সাথে সাথে mutations + 1 রিটার্ন (Early Exit)
          if (nextGene === endGene) {
            return mutations + 1;
          }

          // নতুন জিনটি বৈধ ব্যাংক-এ থাকলে এবং আগে দেখা না হয়ে থাকলে Queue-তে যোগ করি
          if (bankSet.has(nextGene) && !visited.has(nextGene)) {
            visited.add(nextGene);
            queue.push(nextGene);
          }
        }
      }
    }

    // এক লেভেলের সব ১-ধাপ মিউটেশন চেক শেষ, এবার মিউটেশন সংখ্যা ১ বাড়াই
    mutations++;
  }

  // Queue খালি হয়ে গেলেও endGene-এ পৌঁছানো না গেলে -1 রিটার্ন করি
  return -1;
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
  console.log("--- LeetCode 433: Minimum Genetic Mutation ---\n");

  assertEqual(
    minMutation("AACCGGTT", "AACCGGTA", ["AACCGGTA"]),
    1,
    "Example 1 (1 mutation)"
  );
  assertEqual(
    minMutationCompareBank("AACCGGTT", "AACCGGTA", ["AACCGGTA"]),
    1,
    "Bank-scan BFS sanity"
  );
  assertEqual(
    minMutation("AACCGGTT", "AAACGGTA", ["AACCGGTA", "AACCGCTA", "AAACGGTA"]),
    2,
    "Example 2 (2 mutations)"
  );
  assertEqual(
    minMutation("AAAAACCC", "AACCCCCC", ["AAAACCCC", "AAACCCCC", "AACCCCCC"]),
    3,
    "3-step chain"
  );
  assertEqual(
    minMutation("AACCGGTT", "AACCGGTA", []),
    -1,
    "Empty bank -> -1"
  );
}

runTests();

export {}; // ফাইলটিকে আলাদা TypeScript মডিউল হিসেবে রাখে, যাতে অন্য ফাইলের সাথে নাম কনফ্লিক্ট না হয়
