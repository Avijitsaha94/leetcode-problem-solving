/**
 * 71. Simplify Path
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Naive / String Replacement - O(n^2) worst-case):
 *    স্ট্রিংয়ের ভেতরে বারবার `//` কে `/` দিয়ে, `/./` কে `/` দিয়ে, এবং `/dir/../`
 *    কে `/` দিয়ে রিপ্লেস করতে থাকা, যতক্ষণ না কোনো পরিবর্তন না হয়।
 *    সমস্যা (Bottleneck): স্ট্রিং বারবার কপি ও স্ক্যান করায় O(n^2) সময় লাগতে পারে
 *    এবং `...` বা `..hidden`-এর মতো বৈধ নামের সাথে এজ-কেস সামলানো কঠিন।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - Stack - O(n) time, O(n) space):
 *    `"/"` দিয়ে স্প্লিট করলে পাথের প্রতিটি অংশ (segment) আলাদা হয়ে যায়। এবার একটি
 *    Stack ব্যবহার করব:
 *    - `""` বা `"."` পেলে উপেক্ষা করব (একাধিক স্ল্যাশ বা বর্তমান ডিরেক্টরি)।
 *    - `".."` পেলে Stack থেকে শেষ ডিরেক্টরি পপ (`pop`) করব (এক ধাপ উপরে যাওয়া)।
 *    - অন্য যেকোনো বৈধ নাম (যেমন `"..."` বা `"foo"`) Stack-এ পুশ (`push`) করব।
 *    শেষে `"/" + stack.join("/")` রিটার্ন করলেই ক্যানোনিকাল পাথ তৈরি!
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): path = "/home/user/Documents/../Pictures"
 *    - parts = ["", "home", "user", "Documents", "..", "Pictures"]
 *    - "" -> skip | "home" -> ["home"] | "user" -> ["home", "user"]
 *    - "Documents" -> ["home", "user", "Documents"]
 *    - ".." -> pop! -> ["home", "user"] | "Pictures" -> ["home", "user", "Pictures"]
 *    - return "/home/user/Pictures"
 * ============================================================================
 */

// --- পদ্ধতি ১: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function simplifyPath(path: string): string {
  // সক্রিয় ডিরেক্টরি পাথগুলো ক্রমানুসারে রাখার জন্য Stack
  const stack: string[] = [];
  // স্ল্যাশ দিয়ে ভাগ করলে পরপর স্ল্যাশ (//) বা শুরুর/শেষের স্ল্যাশ থেকে ফাঁকা স্ট্রিং "" তৈরি হয়
  const parts: string[] = path.split("/");

  for (const part of parts) {
    // ফাঁকা অংশ (// থেকে আসা) এবং "." (বর্তমান ডিরেক্টরি) পাথে কোনো পরিবর্তন আনে না, তাই স্কিপ করি
    if (part === "" || part === ".") {
      continue;
    }

    if (part === "..") {
      // এক ধাপ উপরের ডিরেক্টরিতে যেতে Stack থেকে শেষ ডিরেক্টরি সরাই;
      // তবে Stack খালি হলে (অর্থাৎ রুট "/" এ থাকলে) আর উপরে যাওয়া যায় না
      if (stack.length > 0) {
        stack.pop();
      }
    } else {
      // "..." বা "..hidden"-এর মতো বাকি সব অংশই বৈধ ফাইল/ডিরেক্টরি নাম, তাই Stack-এ রাখি
      stack.push(part);
    }
  }

  // সব বৈধ ডিরেক্টরি "/" দিয়ে জুড়ে দিই; Stack খালি হলে শুধু "/" রিটার্ন হবে
  return "/" + stack.join("/");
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
  console.log("--- LeetCode 71: Simplify Path ---\n");

  assertEqual(simplifyPath("/home/"), "/home", 'Test 1 ("/home/")');
  assertEqual(simplifyPath("/home//foo/"), "/home/foo", 'Test 2 ("/home//foo/")');
  assertEqual(
    simplifyPath("/home/user/Documents/../Pictures"),
    "/home/user/Pictures",
    'Test 3 ("/home/user/Documents/../Pictures")'
  );
  assertEqual(simplifyPath("/../"), "/", 'Test 4 ("/../")');
  assertEqual(simplifyPath("/.../a/../b/c/../d/./"), "/.../b/d", 'Test 5 ("/.../a/../b/c/../d/./")');
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
