/**
 * 155. Min Stack
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force - O(n) time for getMin, O(n) space):
 *    একটি সাধারণ স্ট্যাক ব্যবহার করে `push`, `pop`, `top` করি। আর `getMin()`
 *    কল করলে স্ট্যাকের সব এলিমেন্ট লুপ চালিয়ে সবচেয়ে ছোট মানটি খুঁজে আনি।
 *    সমস্যা (Bottleneck): `getMin()` প্রতিবার O(n) সময় নেয়, অথচ প্রশ্নমতে
 *    সব অপারেশনই O(1) সময়ে হতে হবে। (আবার শুধু ১টি `minVal` ভেরিয়েবল রাখলে
 *    `pop()` করার পর নতুন সর্বনিম্ন কত হবে তা জানা যাবে না!)
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - O(1) time for all ops, O(n) space):
 *    স্ট্যাকের প্রতিটি লেভেলে শুধু মান (`val`) না রেখে `[val, minSoFar]` পেয়ার
 *    হিসেবে রাখব! অর্থাৎ প্রতিটি এলিমেন্টের সাথে ওই এলিমেন্টসহ তার নিচের সব
 *    এলিমেন্টের মধ্যে সর্বনিম্ন মান কত ছিল তা সেভ থাকবে। ফলে `pop()` করলেও
 *    নতুন `top`-এর কাছে তার নিজের লেভেল পর্যন্ত `minSoFar` অক্ষত থাকবে!
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): push(-2), push(0), push(-3), pop()
 *    - push(-2): stack = [[-2, -2]]       -> getMin = -2
 *    - push(0):  stack = [[-2, -2], [0, -2]] -> getMin = -2
 *    - push(-3): stack = [[-2, -2], [0, -2], [-3, -3]] -> getMin = -3
 *    - pop():    [-3, -3] বাদ -> top-এ [0, -2] -> getMin = -2 (O(1)!)
 * ============================================================================
 */

// --- Optimal Solution (LeetCode-এ MinStack ক্লাসটি কপি-পেস্ট করবেন) ---
class MinStack {
  // প্রতিটি এন্ট্রিতে [মূল মান, এই লেভেল বা তার নিচে থাকা সর্বনিম্ন মান] জোড়া হিসেবে থাকে
  private stack: [number, number][];

  constructor() {
    this.stack = [];
  }

  push(val: number): void {
    // স্ট্যাক খালি হলে নতুন মানই সর্বনিম্ন; নাহলে আগের টপের minSoFar আর val-এর ছোটটি নিই
    const currentMin: number =
      this.stack.length === 0
        ? val
        : Math.min(val, this.stack[this.stack.length - 1][1]);

    // মান ও ওই লেভেলের সর্বনিম্ন মান একসাথে পুশ করি
    this.stack.push([val, currentMin]);
  }

  pop(): void {
    // ওপরের পেয়ারটি তুলে ফেলি; নিচের পেয়ারের কাছে নিজের minSoFar আগেই সেভ করা আছে
    this.stack.pop();
  }

  top(): number {
    // পেয়ারের প্রথম উপাদান [0] হলো আসল ভ্যালু
    return this.stack[this.stack.length - 1][0];
  }

  getMin(): number {
    // পেয়ারের দ্বিতীয় উপাদান [1] হলো এই মুহূর্তের সর্বনিম্ন ভ্যালু (O(1) সময়ে পাওয়া যায়)
    return this.stack[this.stack.length - 1][1];
  }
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
  console.log("--- LeetCode 155: Min Stack ---\n");

  const minStack = new MinStack();
  minStack.push(-2);
  minStack.push(0);
  minStack.push(-3);

  assertEqual(minStack.getMin(), -3, "getMin() after [-2, 0, -3]");
  minStack.pop();
  assertEqual(minStack.top(), 0, "top() after pop");
  assertEqual(minStack.getMin(), -2, "getMin() after pop");

  // Duplicate minimum edge case
  minStack.push(-2);
  assertEqual(minStack.getMin(), -2, "getMin() after pushing duplicate -2");
  minStack.pop();
  assertEqual(minStack.getMin(), -2, "getMin() after popping duplicate -2");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
