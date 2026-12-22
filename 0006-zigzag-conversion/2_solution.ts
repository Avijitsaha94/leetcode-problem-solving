/**
 * 6. Zigzag Conversion
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force - 2D Grid Matrix, O(numRows * n) space):
 *    একটি 2D ম্যাট্রিক্স (numRows x n) বানিয়ে সত্যি সত্যি নিচে ও কোণাকুণি উপরে অক্ষর
 *    বসানো, তারপর পুরো ম্যাট্রিক্স স্ক্যান করে ফাঁকা ঘর বাদ দিয়ে উত্তর জোড়া দেওয়া।
 *    সমস্যা (Bottleneck): Zigzag-এ মাঝের বেশিরভাগ ঘর ফাঁকা থাকে, তাই 2D ম্যাট্রিক্সে
 *    অযথা অনেক মেমরি নষ্ট হয় এবং ফাঁকা ঘর স্ক্যান করতে সময় বেশি লাগে।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - Row Buffers + Ping-Pong, O(n) time, O(n) space):
 *    প্রতিটি রো-এর জন্য শুধু একটি করে স্ট্রিং রাখলেই যথেষ্ট—ফাঁকা কলাম রাখার দরকার নেই!
 *    `currentRow` ০ থেকে `numRows - 1` পর্যন্ত যাবে, আর ওপর বা নিচের প্রান্তে পৌঁছালেই
 *    দিক (`goingDown`) উল্টে দেব। শেষে সব রো জোড়া লাগালেই উত্তর।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): s = "PAYPALISHIRING", numRows = 3
 *    - row 0: "PAHN"
 *    - row 1: "APLSIIG"
 *    - row 2: "YIR"
 *    - দিক পরিবর্তন হয় row === 0 এবং row === 2 এ।
 *    - জোড়া দিয়ে ফলাফল: "PAHNAPLSIIGYIR"
 *
 * Time Complexity:  O(n) - স্ট্রিং-এর প্রতিটি অক্ষর একবারই প্রসেস হয়।
 * Space Complexity: O(n) - সব অক্ষর `rows` বাফারে সংরক্ষণ করা হয়।
 * ============================================================================
 */

// --- Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function convert(s: string, numRows: number): string {
  // এজ কেস: রো মাত্র ১টি হলে বা রো সংখ্যা স্ট্রিং-এর চেয়ে বড়/সমান হলে কোনো জিগজ্যাগ হয় না
  // (এবং numRows === 1 হলে `numRows - 1 === 0` হওয়ায় দিক পরিবর্তন লজিক কাজ করবে না)
  if (numRows === 1 || numRows >= s.length) {
    return s;
  }

  // প্রতিটি রো-এর অক্ষর জমা রাখার জন্য numRows দৈর্ঘ্যের ফাঁকা স্ট্রিং অ্যারে
  const rows: string[] = new Array(numRows).fill("");
  // বর্তমানে কোন রো-তে অক্ষর বসাচ্ছি (শুরু হবে ০ নম্বর রো থেকে)
  let currentRow: number = 0;
  // নিচে নামছি নাকি উপরে উঠছি তা ট্র্যাক করি (প্রথম অক্ষর row 0-তে বসতেই flip হয়ে true হবে)
  let goingDown: boolean = false;

  // স্ট্রিং-এর প্রতিটি অক্ষর বাম থেকে ডানে একবার করে পড়ি
  for (const char of s) {
    // বর্তমান রো-এর শেষে অক্ষরটি যোগ করি
    rows[currentRow] += char;

    // একদম উপরের রো (0) অথবা একদম নিচের রো (numRows - 1)-এ পৌঁছালে দিক উল্টে দিই
    if (currentRow === 0 || currentRow === numRows - 1) {
      goingDown = !goingDown;
    }

    // দিক অনুযায়ী পরের অক্ষরের জন্য এক রো নিচে (+1) বা এক রো উপরে (-1) যাই
    currentRow += goingDown ? 1 : -1;
  }

  // সব রো উপর থেকে নিচে একসাথে জোড়া দিয়ে ফাইনাল স্ট্রিং রিটার্ন করি
  return rows.join("");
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
  console.log("--- LeetCode 6: Zigzag Conversion ---\n");

  assertEqual(convert("PAYPALISHIRING", 3), "PAHNAPLSIIGYIR", "3 rows");
  assertEqual(convert("PAYPALISHIRING", 4), "PINALSIGYAHRPI", "4 rows");
  assertEqual(convert("A", 1), "A", "Single character");
  assertEqual(convert("ABCD", 1), "ABCD", "numRows === 1 with longer string");
  assertEqual(convert("ABC", 5), "ABC", "numRows >= s.length");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
