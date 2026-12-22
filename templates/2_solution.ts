/**
 * [Number]. [Problem Title]
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force):
 *    - কীভাবে সহজভাবে সমাধান করা যায় এবং কোথায় সময় বেশি লাগে (Bottleneck)?
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight):
 *    - কোন ডাটা স্ট্রাকচার বা প্যাটার্ন ব্যবহার করলে সময়/মেমোরি বাঁচবে?
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run):
 *    - ইনপুট: ...
 *    - ধাপ ১: ...
 *    - ধাপ ২: ...
 *
 * Time Complexity:  O(...) - কেন এই টাইম লাগে
 * Space Complexity: O(...) - কেন এই স্পেস লাগে
 * ============================================================================
 */

// --- পদ্ধতি ১: Brute Force (সহজ চিন্তা বোঝার জন্য) ---
function solveBruteForce(/* params */): void {
  // লাইন-বাই-লাইন বাংলা কমেন্ট...
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function solve(/* params */): void {
  // প্রতিটি গুরুত্বপূর্ণ লাইনে কেন এটি লেখা হলো তার বাংলা ব্যাখ্যা...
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
  console.log("--- LeetCode [Number]: [Problem Title] ---\n");
  // assertEqual(solve(...), expected, "Test 1");
}

runTests();

export {}; // ফাইলটিকে আলাদা TypeScript মডিউল হিসেবে রাখে, যাতে অন্য ফাইলের সাথে নাম কনফ্লিক্ট না হয়
