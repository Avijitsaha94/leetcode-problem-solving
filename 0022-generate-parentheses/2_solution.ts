/**
 * 22. Generate Parentheses
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force 2^(2n) -> 2-Rule Backtracking)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force - O(2^(2n) * n)):
 *    `2n` দৈর্ঘ্যের সব সম্ভাব্য `'('` ও `')'` স্ট্রিং তৈরি করে শেষে চেক করা কোনটি
 *    বৈধ (valid)। এতে `"))(("`-এর মতো হাজারো অবৈধ স্ট্রিং অযথা বানিয়ে ফেলতে হয়!
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - Constrained Backtracking):
 *    অবৈধ স্ট্রিং বানাবই না! দুটি সহজ নিয়ম মেনে শুধু বৈধ পথেই এগোব:
 *      ১) `openCount < n` হলে তবেই `'('` যোগ করা যাবে।
 *      ২) `closeCount < openCount` হলে তবেই `')'` যোগ করা যাবে (খোলা বন্ধনী ছাড়া বন্ধ করা যাবে না!)।
 *    এই ২টি নিয়ম মানলে `path.length === 2 * n` হওয়া মাত্রই স্ট্রিংটি ১০০% বৈধ!
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): n = 2
 *    - (0,0) "" -> '(' -> (1,0) "("
 *      - '(' -> (2,0) "((" -> ')' -> (2,1) "(()" -> ')' -> (2,2) "(())" [SAVE]
 *      - ')' -> (1,1) "()" -> '(' -> (2,1) "()(" -> ')' -> (2,2) "()()" [SAVE]
 *
 * Time Complexity:  O(4^n / sqrt(n)) - n-তম Catalan number সংখ্যক বৈধ স্ট্রিং তৈরি হয়।
 * Space Complexity: O(n)             - রিকার্সন স্ট্যাক ও `path` অ্যারে (আউটপুট বাদে)।
 * ============================================================================
 */

// --- পদ্ধতি ১: Brute Force (সব স্ট্রিং বানিয়ে শেষে যাচাই) ---
function generateParenthesisBruteForce(n: number): string[] {
  const result: string[] = [];

  function isValid(str: string): boolean {
    let balance: number = 0;
    for (const ch of str) {
      balance += ch === "(" ? 1 : -1;
      if (balance < 0) return false;
    }
    return balance === 0;
  }

  function build(current: string): void {
    if (current.length === 2 * n) {
      if (isValid(current)) result.push(current);
      return;
    }
    build(current + "(");
    build(current + ")");
  }

  build("");
  return result;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function generateParenthesis(n: number): string[] {
  const result: string[] = [];
  // বারবার নতুন স্ট্রিং কনক্যাট না করে একটি মিউটেবল বাফার ব্যবহার করি
  const path: string[] = [];

  // openCount = কয়টি '(' বসেছে; closeCount = কয়টি ')' বসেছে
  function backtrack(openCount: number, closeCount: number): void {
    // বেস কেস: 2n দৈর্ঘ্যের পূর্ণ স্ট্রিং তৈরি -> এটি অবশ্যই বৈধ, তাই join করে সেভ করি
    if (path.length === 2 * n) {
      result.push(path.join(""));
      return;
    }

    // নিয়ম ১: এখনো n-এর কম '(' বসে থাকলে আরেকটি '(' যোগ করতে পারি
    if (openCount < n) {
      path.push("(");
      backtrack(openCount + 1, closeCount);
      path.pop(); // Backtrack
    }

    // নিয়ম ২: খোলা '(' যদি বন্ধ ')'-এর চেয়ে বেশি থাকে, তবেই ')' বসিয়ে জোড়া মেলাতে পারি
    if (closeCount < openCount) {
      path.push(")");
      backtrack(openCount, closeCount + 1);
      path.pop(); // Backtrack
    }
  }

  // ০টি '(' ও ০টি ')' নিয়ে শুরু করি
  backtrack(0, 0);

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
  console.log("--- LeetCode 22: Generate Parentheses ---\n");

  assertEqual(generateParenthesis(1), ["()"], "Example 2 (n=1)");
  assertEqual(generateParenthesis(2), ["(())", "()()"], "n=2");
  assertEqual(
    generateParenthesis(3),
    ["((()))", "(()())", "(())()", "()(())", "()()()"],
    "Example 1 (n=3)"
  );
  assertEqual(
    generateParenthesisBruteForce(3),
    ["((()))", "(()())", "(())()", "()(())", "()()()"],
    "Brute force sanity (n=3)"
  );
}

runTests();

export {}; // ফাইলটিকে আলাদা TypeScript মডিউল হিসেবে রাখে, যাতে অন্য ফাইলের সাথে নাম কনফ্লিক্ট না হয়
