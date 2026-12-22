/**
 * 150. Evaluate Reverse Polish Notation
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force - O(n^2) time, O(n) space):
 *    টোকেন অ্যারের কপি নিয়ে বাম থেকে ডানে স্ক্যান করে প্রথম অপারেটরটি খুঁজি,
 *    তার আগের দুটো সংখ্যার ওপর অপারেশন চালিয়ে ওই ৩টি টোকেনকে `splice` করে
 *    একটি ফলাফলে বদলে দিই—এভাবে ১টি সংখ্যা বাকি থাকা পর্যন্ত পুনরাবৃত্তি করি।
 *    সমস্যা (Bottleneck): প্রতিবার `splice` করলে অ্যারের বাকি এলিমেন্ট শিফট
 *    করতে O(n) সময় লাগে, ফলে মোট সময় O(n^2)।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - O(n) time, O(n) space):
 *    Reverse Polish Notation (Postfix) এর জন্য Stack একদম আদর্শ!
 *    বাম থেকে ডানে যাওয়ার সময় সংখ্যা পেলে Stack-এ রাখব (push), আর অপারেটর
 *    পেলে Stack থেকে ওপরের দুটো সংখ্যা বের করে (pop) হিসাব করে ফলাফল আবার
 *    Stack-এ রাখব। শেষে Stack-এ ঠিক একটিই সংখ্যা থাকবে—সেটাই উত্তর।
 *    *সতর্কতা: বিয়োগ ও ভাগের সময় প্রথম pop করা সংখ্যাটি ডান দিকের (b),
 *     দ্বিতীয়টি বাম দিকের (a)। আর ভাগের ক্ষেত্রে শূন্যের দিকে truncate করতে
 *     `Math.trunc(a / b)` ব্যবহার করতে হবে (`Math.floor` নয়, কারণ -3/2 = -1)।*
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): tokens = ["2", "1", "+", "3", "*"]
 *    - "2" -> stack = [2]
 *    - "1" -> stack = [2, 1]
 *    - "+" -> pop b=1, a=2 -> 2+1=3 -> stack = [3]
 *    - "3" -> stack = [3, 3]
 *    - "*" -> pop b=3, a=3 -> 3*3=9 -> stack = [9]
 *    - Return 9
 * ============================================================================
 */

// --- পদ্ধতি ১: Brute Force (সহজ চিন্তা বোঝার জন্য) ---
function evalRPNBruteForce(tokens: string[]): number {
  const arr = [...tokens];
  const ops = new Set(["+", "-", "*", "/"]);

  while (arr.length > 1) {
    // প্রথম অপারেটরটি খুঁজে বের করি
    let idx = 0;
    while (!ops.has(arr[idx])) {
      idx++;
    }
    const a = Number(arr[idx - 2]);
    const b = Number(arr[idx - 1]);
    let res = 0;
    if (arr[idx] === "+") res = a + b;
    else if (arr[idx] === "-") res = a - b;
    else if (arr[idx] === "*") res = a * b;
    else res = Math.trunc(a / b);

    // [a, b, op] এই ৩টি টোকেনের জায়গায় ফলাফল বসিয়ে দিই
    arr.splice(idx - 2, 3, String(res));
  }

  return Number(arr[0]);
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function evalRPN(tokens: string[]): number {
  // চারটি অপারেটরের জন্য আলাদা if-else চেইন না লিখে ডিসপ্যাচ টেবিল রাখলাম (পরিষ্কার ও এক্সটেনসিবল)
  const operators: Record<string, (a: number, b: number) => number> = {
    "+": (a, b) => a + b,
    "-": (a, b) => a - b,
    "*": (a, b) => a * b,
    // প্রশ্নমতে ভাগফল শূন্যের দিকে পূর্ণসংখ্যা হবে (যেমন -1.5 -> -1); Math.floor করলে -2 হতো
    "/": (a, b) => Math.trunc(a / b),
  };

  // অপারেন্ডগুলো সাময়িকভাবে জমা রাখার জন্য LIFO Stack
  const stack: number[] = [];

  for (const token of tokens) {
    // যদি টোকেনটি একটি অপারেটর হয়
    if (token in operators) {
      // স্ট্যাকের সবার ওপরে ডান দিকের অপারেন্ড (b) থাকে, তাই আগে b এবং পরে a পপ করতে হবে
      const b: number = stack.pop()!;
      const a: number = stack.pop()!;
      // হিসাবের ফলাফল আবার স্ট্যাকে রাখি, যাতে পরের অপারেটর এটিকে ব্যবহার করতে পারে
      stack.push(operators[token](a, b));
    } else {
      // সংখ্যা হলে স্ট্রিং থেকে নাম্বারে কনভার্ট করে স্ট্যাকে পুশ করি
      stack.push(Number(token));
    }
  }

  // বৈধ RPN এক্সপ্রেশনে সব শেষে স্ট্যাকে ঠিক ১টি উত্তরই অবশিষ্ট থাকে
  return stack[0];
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
  console.log("--- LeetCode 150: Evaluate Reverse Polish Notation ---\n");

  assertEqual(evalRPN(["2", "1", "+", "3", "*"]), 9, "Test 1");
  assertEqual(evalRPN(["4", "13", "5", "/", "+"]), 6, "Test 2");
  assertEqual(
    evalRPN(["10", "6", "9", "3", "+", "-11", "*", "/", "*", "17", "+", "5", "+"]),
    22,
    "Test 3"
  );
  // Negative truncation toward zero test: -3 / 2 = -1.5 -> -1 (not -2)
  assertEqual(evalRPN(["-3", "2", "/"]), -1, "Test 4 (negative division)");
  assertEqual(evalRPNBruteForce(["2", "1", "+", "3", "*"]), 9, "Brute force sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
