/**
 * 3. Longest Substring Without Repeating Characters
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force - O(n^2) time, O(min(n, m)) space):
 *    প্রতিটি শুরুর ইনডেক্স `i` থেকে ডানদিকে `j` বাড়িয়ে সব সাবস্ট্রিং বানাই এবং
 *    একটি Set-এ অক্ষরগুলো রাখি। ডুপ্লিকেট পেলেই ভেতরের লুপ থামিয়ে দিই।
 *    সমস্যা (Bottleneck): ডুপ্লিকেট পাওয়ার পর আমরা `i`-কে মাত্র ১ ঘর এগিয়ে আবার
 *    শুরু থেকে পুরো অংশ স্ক্যান করছি, যা অপ্রয়োজনীয়।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - Sliding Window, O(n) time, O(min(n, m)) space):
 *    একটি Sliding Window `[left..right]` রাখব এবং Map-এ প্রতিটি অক্ষর সর্বশেষ কোন
 *    ইনডেক্সে দেখা গেছে (`char -> index`) তা সেভ রাখব। ডুপ্লিকেট অক্ষর বর্তমান
 *    উইন্ডোর ভেতরে (`lastSeen >= left`) থাকলে `left`-কে সরাসরি `lastSeen + 1`-এ
 *    জাম্প করাব—এক ঘর করে সরানোর দরকার নেই!
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): s = "abba"
 *    - right=0 ('a'): left=0, seen={'a':0}, max=1
 *    - right=1 ('b'): left=0, seen={'a':0,'b':1}, max=2
 *    - right=2 ('b'): 'b' আছে ইনডেক্স 1 >= left(0) -> left=2, seen={'a':0,'b':2}, max=2
 *    - right=3 ('a'): 'a' আছে ইনডেক্স 0 < left(2) -> left পেছাবে না! seen={'a':3,'b':2}, max=2
 *
 * Time Complexity:  O(n)         - পুরো স্ট্রিং একবারই স্ক্যান হয়।
 * Space Complexity: O(min(n, m)) - Map-এ সর্বোচ্চ mটি ইউনিক অক্ষর থাকে।
 * ============================================================================
 */

// --- পদ্ধতি ১: Brute Force (সহজ চিন্তা বোঝার জন্য) ---
function lengthOfLongestSubstringBruteForce(s: string): number {
  let maxLength: number = 0;

  // প্রতিটি সম্ভাব্য শুরুর অবস্থান i ধরি
  for (let i: number = 0; i < s.length; i++) {
    const seen = new Set<string>();
    // i থেকে ডানদিকে যতদূর ইউনিক অক্ষর পাওয়া যায় এগোতে থাকি
    for (let j: number = i; j < s.length; j++) {
      if (seen.has(s[j])) break;
      seen.add(s[j]);
      maxLength = Math.max(maxLength, j - i + 1);
    }
  }

  return maxLength;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function lengthOfLongestSubstring(s: string): number {
  // প্রতিটি অক্ষর সর্বশেষ কোন ইনডেক্সে ছিল তা মনে রাখার জন্য Map
  const lastSeen = new Map<string, number>();
  // বর্তমান ইউনিক উইন্ডোর বাম প্রান্ত
  let left: number = 0;
  // এখন পর্যন্ত পাওয়া সবচেয়ে বড় ইউনিক সাবস্ট্রিং-এর দৈর্ঘ্য
  let maxLength: number = 0;

  // right পয়েন্টার দিয়ে উইন্ডোটিকে এক ঘর করে ডানে বাড়াই
  for (let right: number = 0; right < s.length; right++) {
    // বর্তমান অক্ষরটি নিয়ে নিই
    const char: string = s[right];

    // অক্ষরটি আগে দেখা হয়ে থাকলে এবং সেই অবস্থান বর্তমান উইন্ডোর ভেতরে (>= left) হলে
    // বাম প্রান্তকে পুরনো অবস্থানের ঠিক পরের ঘরে জাম্প করাই।
    // `>= left` চেক কেন জরুরি? নাহলে "abba"-এর মতো কেসে left আবার পেছনে চলে যেত!
    if (lastSeen.has(char) && lastSeen.get(char)! >= left) {
      left = lastSeen.get(char)! + 1;
    }

    // বর্তমান অক্ষরের সর্বশেষ ইনডেক্স আপডেট করে দিই
    lastSeen.set(char, right);

    // বর্তমান উইন্ডোর দৈর্ঘ্য (right - left + 1) দিয়ে সর্বোচ্চ দৈর্ঘ্য আপডেট করি
    maxLength = Math.max(maxLength, right - left + 1);
  }

  return maxLength;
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
  console.log("--- LeetCode 3: Longest Substring Without Repeating Characters ---\n");

  assertEqual(lengthOfLongestSubstring("abcabcbb"), 3, "Standard repeating pattern");
  assertEqual(lengthOfLongestSubstring("bbbbb"), 1, "All identical characters");
  assertEqual(lengthOfLongestSubstring("pwwkew"), 3, "Substring vs subsequence trap");
  assertEqual(lengthOfLongestSubstring(""), 0, "Empty string");
  assertEqual(lengthOfLongestSubstring("abba"), 2, 'Classic "abba" backward-jump trap');
  assertEqual(lengthOfLongestSubstringBruteForce("abcabcbb"), 3, "Brute force sanity");
}

runTests();

export {}; // ফাইলটিকে আলাদা TypeScript মডিউল হিসেবে রাখে, যাতে অন্য ফাইলের সাথে নাম কনফ্লিক্ট না হয়

