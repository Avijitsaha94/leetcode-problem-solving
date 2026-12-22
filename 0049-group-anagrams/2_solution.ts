/**
 * 49. Group Anagrams
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Sorting Key - O(n * k log k) time, O(n * k) space):
 *    দুটি শব্দ অ্যানাগ্রাম হলে তাদের অক্ষরগুলো সর্ট করলে হুবহু একই স্ট্রিং পাওয়া যায়
 *    (যেমন "eat" ও "tea" দুটোই সর্ট করলে "aet")। তাই প্রতিটি শব্দকে সর্ট করে
 *    সেটিকে Hash Map-এর `key` হিসেবে ব্যবহার করে দলবদ্ধ করি।
 *    সমস্যা (Bottleneck): প্রতিটি k দৈর্ঘ্যের শব্দ সর্ট করতে O(k log k) সময় লাগে।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - Frequency Signature - O(n * k) time, O(n * k) space):
 *    সর্ট না করেই মাত্র ২৬টি ছোট হাতের ইংরেজি অক্ষরের জন্য একটি ২৬-সাইজের
 *    ফ্রিকোয়েন্সি অ্যারে (`counts`) বানাব! এরপর `#` দিয়ে জোড়া লাগিয়ে ইউনিক
 *    সিগনেচার স্ট্রিং তৈরি করব (যেমন `"1#0#0#...#1#..."`) এবং সেটিকে Map-এর key
 *    বানাব। এতে সর্টিং ছাড়াই O(k) সময়ে প্রতিটি শব্দের সিগনেচার তৈরি হয়!
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): strs = ["eat", "tea", "tan"]
 *    - "eat": a:1, e:1, t:1 -> key = "1#0#0#0#1#...#1#..." -> groups[key] = ["eat"]
 *    - "tea": a:1, e:1, t:1 -> একই key -> groups[key] = ["eat", "tea"]
 *    - "tan": a:1, n:1, t:1 -> ভিন্ন key -> groups[key2] = ["tan"]
 * ============================================================================
 */

// --- পদ্ধতি ১: Brute Force / Sorting Key (সর্ট করে গ্রুপ করা - O(n * k log k)) ---
function groupAnagramsSorting(strs: string[]): string[][] {
  const groups = new Map<string, string[]>();

  for (const word of strs) {
    // প্রতিটি শব্দের অক্ষর সর্ট করে ক্যানোনিকাল key তৈরি করি
    const key: string = word.split("").sort().join("");
    if (!groups.has(key)) {
      groups.set(key, []);
    }
    groups.get(key)!.push(word);
  }

  return Array.from(groups.values());
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function groupAnagrams(strs: string[]): string[][] {
  // key = ২৬ অক্ষরের ফ্রিকোয়েন্সি সিগনেচার, value = একই অ্যানাগ্রামের শব্দগুলোর তালিকা
  const groups = new Map<string, string[]>();
  // অক্ষরের ASCII থেকে ০..২৫ ইনডেক্স বের করার জন্য 'a'-এর কোড (97) আগে থেকে রেখে দিই
  const aCode: number = "a".charCodeAt(0);

  for (const word of strs) {
    // 'a' থেকে 'z' পর্যন্ত প্রতিটি অক্ষর কতবার আছে তা গুনতে ২৬ সাইজের অ্যারে
    const counts: number[] = new Array(26).fill(0);

    for (let i: number = 0; i < word.length; i++) {
      counts[word.charCodeAt(i) - aCode]++;
    }

    // প্রতিটি সংখ্যার মাঝে '#' বিভাজক রাখি, যাতে [1, 10] আর [11, 0] মিলে
    // একই স্ট্রিং "110" হয়ে কলিশন তৈরি না করে
    const signature: string = counts.join("#");

    // এই সিগনেচার আগে না থাকলে একটি নতুন খালি গ্রুপ তৈরি করি
    if (!groups.has(signature)) {
      groups.set(signature, []);
    }
    // বর্তমান শব্দটিকে তার অ্যানাগ্রাম গ্রুপে যোগ করি
    groups.get(signature)!.push(word);
  }

  // সবগুলো গ্রুপ একটি ২ডি অ্যারে হিসেবে রিটার্ন করি
  return Array.from(groups.values());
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
  console.log("--- LeetCode 49: Group Anagrams ---\n");

  assertEqual(
    groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]),
    [["eat", "tea", "ate"], ["tan", "nat"], ["bat"]],
    "Multiple anagram groups"
  );
  assertEqual(groupAnagrams([""]), [[""]], "Empty string");
  assertEqual(groupAnagrams(["a"]), [["a"]], "Single character");
  assertEqual(groupAnagrams(["", ""]), [["", ""]], "Multiple empty strings");
  assertEqual(
    groupAnagramsSorting(["eat", "tea", "tan", "ate", "nat", "bat"]),
    [["eat", "tea", "ate"], ["tan", "nat"], ["bat"]],
    "Sorting approach sanity"
  );
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
