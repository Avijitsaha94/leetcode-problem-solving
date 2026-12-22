/**
 * 76. Minimum Window Substring
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force - O(|s|^2 * |t|) time, O(|t|) space):
 *    `s`-এর প্রতিটি সম্ভাব্য সাবস্ট্রিং `s[i..j]` তৈরি করে দেখি তার মধ্যে `t`-এর সব
 *    অক্ষর প্রয়োজনীয় সংখ্যক বার আছে কিনা, এবং সবচেয়ে ছোটটি রাখি।
 *    সমস্যা (Bottleneck): প্রতিটি `(i, j)` জোড়ার জন্য নতুন করে ফ্রিকোয়েন্সি গুনতে
 *    যাওয়ায় সময় O(n^3) বা O(n^2) হয়ে যায়।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - Sliding Window - O(|s| + |t|) time, O(|t|) space):
 *    দুটি পয়েন্টার `left` ও `right` দিয়ে একটি স্লাইডিং উইন্ডো চালাই:
 *    - `right` ডানে বাড়িয়ে উইন্ডো বড় করি যতক্ষণ না `t`-এর সব প্রয়োজনীয় অক্ষর পূরণ হয় (`formed === required`)।
 *    - সব অক্ষর পূরণ হওয়া মাত্রই `left` ডানে সরিয়ে উইন্ডো ছোট করার চেষ্টা করি (যতক্ষণ
 *      পর্যন্ত বৈধ থাকে) এবং সবচেয়ে ছোট দৈর্ঘ্য (`minLen`) ও শুরুর ইনডেক্স (`minStart`) আপডেট করি।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): s = "ADOBECODEBANC", t = "ABC"
 *    - need = {A:1, B:1, C:1}, required = 3
 *    - right যায় "ADOBEC" পর্যন্ত -> formed = 3 -> প্রথম বৈধ উইন্ডো "ADOBEC" (len 6)
 *    - left ১ ঘর সরে "DOBEC" -> A হারিয়ে formed = 2 -> আবার right এগোয়...
 *    - শেষে "BANC" তে এসে formed = 3 -> len 4 (সর্বনিম্ন) -> return "BANC"
 * ============================================================================
 */

// --- পদ্ধতি ১: Brute Force (সহজ চিন্তা বোঝার জন্য) ---
function minWindowBruteForce(s: string, t: string): string {
  if (t.length === 0 || s.length < t.length) return "";

  const need = new Map<string, number>();
  for (const ch of t) need.set(ch, (need.get(ch) || 0) + 1);

  let best: string = "";

  for (let i: number = 0; i < s.length; i++) {
    const have = new Map<string, number>();
    for (let j: number = i; j < s.length; j++) {
      have.set(s[j], (have.get(s[j]) || 0) + 1);

      // বর্তমান সাবস্ট্রিং s[i..j] তে t-এর সব অক্ষর আছে কিনা চেক করি
      let valid: boolean = true;
      for (const [ch, count] of need.entries()) {
        if ((have.get(ch) || 0) < count) {
          valid = false;
          break;
        }
      }

      if (valid) {
        const candidate: string = s.slice(i, j + 1);
        if (best === "" || candidate.length < best.length) {
          best = candidate;
        }
        break; // i থেকে এর চেয়ে বড় j নিলে আর ছোট উইন্ডো পাওয়া যাবে না
      }
    }
  }

  return best;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function minWindow(s: string, t: string): string {
  // এজ কেস: t খালি বা s ছোট হলে কোনো উইন্ডো পাওয়া সম্ভব নয়
  if (t.length === 0 || s.length < t.length) return "";

  // ধাপ ১: t-এর প্রতিটি অক্ষর কতবার দরকার তা Map-এ গুনে রাখি
  const need = new Map<string, number>();
  for (const char of t) {
    need.set(char, (need.get(char) || 0) + 1);
  }

  // মোট কতগুলো ইউনিক অক্ষরের চাহিদা পূরণ করতে হবে
  const required: number = need.size;
  // বর্তমান উইন্ডোর ভেতর প্রতিটি অক্ষর কতবার আছে তা ট্র্যাক করার Map
  const window = new Map<string, number>();

  // formed: এখন পর্যন্ত কতগুলো ইউনিক অক্ষর তাদের প্রয়োজনীয় সংখ্যায় পৌঁছেছে
  let formed: number = 0;
  let left: number = 0;
  let minLen: number = Infinity;
  let minStart: number = 0;

  // ধাপ ২: right পয়েন্টার দিয়ে উইন্ডো ডানে প্রসারিত করি
  for (let right: number = 0; right < s.length; right++) {
    const char: string = s[right];
    window.set(char, (window.get(char) || 0) + 1);

    // ঠিক যে মুহূর্তে কোনো প্রয়োজনীয় অক্ষরের সংখ্যা need-এর সমান হয়, formed ১ বাড়াই
    // (=== ব্যবহার করেছি যাতে একই অক্ষর বেশি এলে formed দুবার না বাড়ে)
    if (need.has(char) && window.get(char) === need.get(char)) {
      formed++;
    }

    // ধাপ ৩: যতক্ষণ উইন্ডোটি বৈধ (formed === required), left ডানে সরিয়ে উইন্ডো ছোট করার চেষ্টা করি
    while (left <= right && formed === required) {
      const currentLen: number = right - left + 1;
      // আরও ছোট বৈধ উইন্ডো পেলে উত্তর আপডেট করি
      if (currentLen < minLen) {
        minLen = currentLen;
        minStart = left;
      }

      const leftChar: string = s[left];
      window.set(leftChar, window.get(leftChar)! - 1);

      // leftChar বাদ দেওয়ায় যদি প্রয়োজনীয় সংখ্যার চেয়ে কমে যায়, তবে formed ১ কমাই
      if (need.has(leftChar) && window.get(leftChar)! < need.get(leftChar)!) {
        formed--;
      }

      left++;
    }
  }

  // minLen পরিবর্তন না হলে কোনো বৈধ উইন্ডো পাওয়া যায়নি
  return minLen === Infinity ? "" : s.slice(minStart, minStart + minLen);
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
  console.log("--- LeetCode 76: Minimum Window Substring ---\n");

  assertEqual(minWindow("ADOBECODEBANC", "ABC"), "BANC", 'Test 1 ("ADOBECODEBANC", "ABC")');
  assertEqual(minWindow("a", "a"), "a", 'Test 2 ("a", "a")');
  assertEqual(minWindow("a", "aa"), "", 'Test 3 ("a", "aa")');
  assertEqual(
    minWindow("aaflslflsldkalskaaa", "aaa"),
    "aaa",
    'Test 4 ("aaflslflsldkalskaaa", "aaa")'
  );
  assertEqual(minWindow("abcdef", "abz"), "", 'Test 5 ("abcdef", "abz")');

  // Brute force sanity
  assertEqual(minWindowBruteForce("ADOBECODEBANC", "ABC"), "BANC", "Brute force sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
