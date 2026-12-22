/**
 * 12. Integer to Roman
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Naive Approach - Digit-by-Digit Hardcoded Mapping):
 *    সংখ্যাটিকে হাজার, শত, দশ ও এককের অঙ্কে ভেঙে প্রতিটি স্থানের জন্য ০-৯ পর্যন্ত
 *    আলাদা আলাদা লুকআপ অ্যারে (যেমন ["", "C", "CC", ..., "CM"]) বানিয়ে জোড়া দেওয়া।
 *    সমস্যা (Bottleneck): এটি O(1) হলেও অনেক লম্বা হার্ডকোডেড টেবিল লিখতে হয়
 *    এবং ভুল হওয়ার ঝুঁকি বেশি থাকে।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - Greedy Value-Symbol Table, O(1) time, O(1) space):
 *    রোমান সংখ্যায় মোট ১৩টি বিশেষ মান আছে (৭টি মূল চিহ্ন + ৬টি বিয়োগভিত্তিক যেমন
 *    900="CM", 400="CD", 90="XC", 40="XL", 9="IX", 4="IV")। এগুলোকে বড় থেকে
 *    ছোট ক্রমে সাজিয়ে গ্রিডিভাবে `num`-থেকে যতবার সম্ভব বড় মানটি বাদ দিলেই উত্তর মেলে!
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): num = 1994
 *    - 1000 ("M"): 1 বার -> "M", বাকি 994
 *    - 900 ("CM"): 1 বার -> "MCM", বাকি 94
 *    - 90 ("XC"): 1 বার -> "MCMXC", বাকি 4
 *    - 4 ("IV"): 1 বার -> "MCMXCIV", বাকি 0 -> break
 *
 * Time Complexity:  O(1) - সর্বোচ্চ সংখ্যা 3999 এবং টেবিলে মাত্র ১৩টি ফিক্সড এন্ট্রি।
 * Space Complexity: O(1) - ফিক্সড ১৩টি জোড়ার টেবিল।
 * ============================================================================
 */

// --- Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function intToRoman(num: number): string {
  // বড় থেকে ছোট ক্রমে ১৩টি রোমান মান ও প্রতীক (৬টি বিয়োগভিত্তিক রূপসহ)
  // বিয়োগভিত্তিক রূপগুলো (900, 400...) টেবিলে রাখায় আলাদা কোনো special-case if লাগে না
  const valueSymbols: [number, string][] = [
    [1000, "M"],
    [900, "CM"],
    [500, "D"],
    [400, "CD"],
    [100, "C"],
    [90, "XC"],
    [50, "L"],
    [40, "XL"],
    [10, "X"],
    [9, "IX"],
    [5, "V"],
    [4, "IV"],
    [1, "I"],
  ];

  let result: string = "";

  // সবচেয়ে বড় মান থেকে শুরু করে প্রতিটি মান যতবার সম্ভব ব্যবহার করি
  for (const [value, symbol] of valueSymbols) {
    // সংখ্যা ০ হয়ে গেলে বাকি ছোট মানগুলো আর চেক করার দরকার নেই
    if (num === 0) break;

    // বর্তমান মানটি num-এর চেয়ে ছোট বা সমান হলেই কেবল সেটি নেওয়া যাবে
    if (num >= value) {
      // এই প্রতীকটি ঠিক কতবার বসবে তা ভাগফল দিয়ে বের করি
      const count: number = Math.floor(num / value);
      // প্রতীকটি count বার ফলাফলে যোগ করি
      result += symbol.repeat(count);
      // ব্যবহৃত মান বাদ দিয়ে বাকি অংশ (ভাগশেষ) রেখে দিই
      num %= value;
    }
  }

  return result;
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
  console.log("--- LeetCode 12: Integer to Roman ---\n");

  assertEqual(intToRoman(3749), "MMMDCCXLIX", "Standard large number with subtractive cases");
  assertEqual(intToRoman(58), "LVIII", "Simple additive number");
  assertEqual(intToRoman(1994), "MCMXCIV", "Multiple subtractive cases");
  assertEqual(intToRoman(1), "I", "Smallest value");
  assertEqual(intToRoman(3999), "MMMCMXCIX", "Maximum valid value");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
