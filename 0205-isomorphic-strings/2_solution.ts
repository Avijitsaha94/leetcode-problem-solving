/**
 * 205. Isomorphic Strings
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force - O(n^2) time, O(1) space):
 *    প্রতিটি পজিশন `i`-এর জন্য আগের সব পজিশন `j < i` চেক করে দেখি:
 *    যদি `s[i] === s[j]` হয় তবে অবশ্যই `t[i] === t[j]` হতে হবে, আর যদি
 *    `s[i] !== s[j]` হয় তবে `t[i] !== t[j]` হতে হবে।
 *    সমস্যা (Bottleneck): প্রতিটি অক্ষরের জন্য পেছনের সব অক্ষর বারবার স্ক্যান
 *    করতে গিয়ে সময় O(n^2) হয়ে যায়।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - O(n) time, O(1) space):
 *    দুটো Hash Map (`mapST` ও `mapTS`) ব্যবহার করে ১-টু-১ ম্যাপিং মনে রাখব।
 *    শুধু `s -> t` চেক করলেই হবে না (যেমন "ab" আর "aa"-তে `a->a`, `b->a`
 *    সমস্যা করবে), তাই `t -> s` দিকেও একই অক্ষরে দুটো আলাদা অক্ষর ম্যাপ হচ্ছে
 *    কিনা তা O(1) সময়ে চেক করতে হবে।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): s = "badc", t = "baba"
 *    - i=0: 'b'->'b', 'b'->'b' (সেভ হলো)
 *    - i=1: 'a'->'a', 'a'->'a' (সেভ হলো)
 *    - i=2: 'd'->'b' -> mapTS-এ 'b' আগে থেকেই 'a'/'b' তে ম্যাপড ('b' !== 'd') -> false!
 *
 * Time Complexity:  O(n) - স্ট্রিং দুটির ওপর দিয়ে মাত্র একবার লুপ চলে।
 * Space Complexity: O(1) - নির্দিষ্ট ASCII অক্ষরের সংখ্যা সীমিত (সর্বোচ্চ ১২৮/২৫৬টি)।
 * ============================================================================
 */

// --- পদ্ধতি ১: Brute Force (সহজ চিন্তা বোঝার জন্য) ---
function isIsomorphicBruteForce(s: string, t: string): boolean {
  if (s.length !== t.length) return false;

  for (let i: number = 0; i < s.length; i++) {
    for (let j: number = 0; j < i; j++) {
      // s-এ দুটো পজিশনের অক্ষর সমান হওয়া আর t-এ সমান হওয়া সবসময় মিলতে হবে
      if ((s[i] === s[j]) !== (t[i] === t[j])) {
        return false;
      }
    }
  }
  return true;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function isIsomorphic(s: string, t: string): boolean {
  // দৈর্ঘ্য আলাদা হলে কোনোভাবেই ১-টু-১ ম্যাপিং সম্ভব নয়
  if (s.length !== t.length) return false;

  // উভয় দিকের ম্যাপিং (bijection) মনে রাখার জন্য দুটি Map
  const mapST = new Map<string, string>();
  const mapTS = new Map<string, string>();

  // পুরো স্ট্রিং জুড়ে একসাথে বাম থেকে ডানে স্ক্যান করি
  for (let i: number = 0; i < s.length; i++) {
    const c1: string = s[i];
    const c2: string = t[i];

    // গুরুত্বপূর্ণ: উভয় দিকেই ১-টু-১ সম্পর্ক যাচাই করতে হবে!
    // ১) c1 আগে অন্য কোনো অক্ষরে ম্যাপ হয়ে থাকলে এখন c2-এ ম্যাপ হতে পারবে না
    // ২) c2 আগে অন্য কোনো অক্ষর থেকে ম্যাপ হয়ে থাকলে এখন c1 থেকে ম্যাপ হতে পারবে না
    if (
      (mapST.has(c1) && mapST.get(c1) !== c2) ||
      (mapTS.has(c2) && mapTS.get(c2) !== c1)
    ) {
      return false;
    }

    // কোনো সংঘাত নেই, তাই উভয় দিকেই ম্যাপিং সেভ করে রাখি
    mapST.set(c1, c2);
    mapTS.set(c2, c1);
  }

  return true;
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
  console.log("--- LeetCode 205: Isomorphic Strings ---\n");

  assertEqual(isIsomorphic("egg", "add"), true, 'Basic isomorphic ("egg", "add")');
  assertEqual(isIsomorphic("foo", "bar"), false, 'Non-isomorphic ("foo", "bar")');
  assertEqual(isIsomorphic("paper", "title"), true, 'Longer isomorphic ("paper", "title")');
  assertEqual(isIsomorphic("badc", "baba"), false, 'Reverse collision ("badc", "baba")');
  assertEqual(isIsomorphic("13", "42"), true, 'Numeric chars ("13", "42")');
  assertEqual(isIsomorphicBruteForce("badc", "baba"), false, "Brute force sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
