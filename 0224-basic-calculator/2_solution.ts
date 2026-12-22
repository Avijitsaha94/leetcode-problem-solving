/**
 * 224. Basic Calculator
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Naive Approach - O(n^2) time or Two-Pass O(n) space):
 *    আমরা প্রতিটি `(` দেখলে তার জোড়া `)` খুঁজে বের করে ভেতরের সাব-স্ট্রিংটি
 *    রিকার্সিভলি হিসাব করতে পারি (যাতে নেস্টেড ব্র্যাকেটে O(n^2) সময় লাগতে পারে),
 *    অথবা আগে পুরো এক্সপ্রেশনকে Postfix (RPN)-এ রূপান্তর করে দ্বিতীয় পাসে
 *    হিসাব করতে পারি।
 *    সমস্যা (Bottleneck): শুধু `+`, `-` আর `( )` থাকায় এত জটিল রূপান্তর বা
 *    বারবার স্ট্রিং স্ক্যান করার কোনো প্রয়োজন নেই।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - O(n) time, O(n) space):
 *    একটিমাত্র স্ট্যাক ও চলমান `result`, `currentNumber`, এবং `sign` (+1 বা -1)
 *    দিয়ে এক পাসে হিসাব করব!
 *    - `(` দেখলে: ব্র্যাকেটের আগের `result` ও `sign` স্ট্যাকে সেভ রেখে নতুন
 *      লেভেল (`result = 0, sign = 1`) শুরু করব।
 *    - `)` দেখলে: ভেতরের হিসাব শেষ করে স্ট্যাক থেকে আগের `sign` ও `result`
 *      তুলে এনে জোড়া লাগিয়ে দেব (`prevResult + prevSign * result`)।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): s = "-(2 + 3)"
 *    - '-': result=0, sign=-1
 *    - '(': stack=[0, -1], result=0, sign=1
 *    - '2': currentNumber=2
 *    - '+': result=2, currentNumber=0, sign=1
 *    - '3': currentNumber=3
 *    - ')': result=2+3=5 -> pop sign=-1, prevResult=0 -> result = 0 + (-1)*5 = -5!
 *
 * Time Complexity:  O(n) - স্ট্রিংয়ের প্রতিটি অক্ষর ঠিক একবারই পড়া হয়।
 * Space Complexity: O(n) - নেস্টেড ব্র্যাকেটের গভীরতা অনুযায়ী স্ট্যাকে মান জমা থাকে।
 * ============================================================================
 */

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function calculate(s: string): number {
  // ব্র্যাকেটের বাইরের প্রসঙ্গ (আগের result এবং sign) সাময়িকভাবে জমা রাখার স্ট্যাক
  const stack: number[] = [];
  let result: number = 0;
  let currentNumber: number = 0;
  // প্রতিটি সংখ্যার আগে থাকা চিহ্ন: '+' এর জন্য 1, '-' এর জন্য -1
  let sign: number = 1;

  for (let i: number = 0; i < s.length; i++) {
    const char: string = s[i];

    if (char >= "0" && char <= "9") {
      // একাধিক অঙ্কের সংখ্যা তৈরি করি (যেমন "123" -> 1 -> 12 -> 123)
      currentNumber = currentNumber * 10 + (char.charCodeAt(0) - 48);
    } else if (char === "+") {
      // আগের সংখ্যাটি তার চিহ্নসহ ফলাফলে যোগ করে নতুন '+' চিহ্নের জন্য প্রস্তুত হই
      result += sign * currentNumber;
      currentNumber = 0;
      sign = 1;
    } else if (char === "-") {
      // আগের সংখ্যাটি ফলাফলে যোগ করে পরের সংখ্যার জন্য চিহ্ন -1 সেট করি
      result += sign * currentNumber;
      currentNumber = 0;
      sign = -1;
    } else if (char === "(") {
      // ব্র্যাকেটের ভেতরে ঢোকার আগে বাইরের হিসাব (result ও sign) স্ট্যাকে নিরাপদে তুলে রাখি,
      // তারপর ব্র্যাকেটের ভেতরের অংশ নতুন করে 0 ও +1 দিয়ে শুরু করি
      stack.push(result);
      stack.push(sign);
      result = 0;
      sign = 1;
    } else if (char === ")") {
      // প্রথমে ব্র্যাকেটের ভেতরের একদম শেষ সংখ্যাটি ফলাফলে যোগ করি
      result += sign * currentNumber;
      currentNumber = 0;

      // এবার স্ট্যাক থেকে বাইরের চিহ্ন ও আগের ফলাফল বের করে (যে অর্ডারে পুশ করেছিলাম তার উল্টো)
      // ব্র্যাকেটের ভেতরের পুরো ফলাফলের সাথে যুক্ত করি
      const prevSign: number = stack.pop()!;
      const prevResult: number = stack.pop()!;
      result = prevResult + prevSign * result;
    }
  }

  // স্ট্রিংয়ের শেষে কোনো অপারেটর না থাকলে শেষের সংখ্যাটি বাকি থেকে যায়, সেটি যোগ করে রিটার্ন করি
  return result + sign * currentNumber;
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
  console.log("--- LeetCode 224: Basic Calculator ---\n");

  assertEqual(calculate("1 + 1"), 2, 'Simple addition ("1 + 1")');
  assertEqual(calculate(" 2-1 + 2 "), 3, 'Spaces and subtraction (" 2-1 + 2 ")');
  assertEqual(calculate("(1+(4+5+2)-3)+(6+8)"), 23, 'Nested parentheses ("(1+(4+5+2)-3)+(6+8)")');
  assertEqual(calculate("-(2 + 3)"), -5, 'Unary minus before parentheses ("-(2 + 3)")');
  assertEqual(calculate("2147483647"), 2147483647, 'Large single number ("2147483647")');
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
