/**
 * 79. Word Search
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Visited Matrix -> In-Place Backtracking + Frequency Pruning)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Visited Matrix সহ DFS):
 *    প্রতিটি ঘর `(r, c)` থেকে DFS চালিয়ে `word` মেলানোর চেষ্টা করি, আর একই
 *    ঘর দুবার না নিতে আলাদা `visited: boolean[][]` ম্যাট্রিক্স রাখি।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - In-Place Marking + Pre-Pruning):
 *    - আলাদা `visited` ম্যাট্রিক্স না বানিয়ে বর্তমান ঘরটিকে সাময়িকভাবে `'#'`
 *      করে দিই, এবং রিকার্সন শেষে আবার আসল অক্ষরটি ফিরিয়ে দিই (**Backtrack**)!
 *    - **ফাস্ট প্রুনিং:** শুরুতেই দেখে নিই বোর্ডে `word`-এর প্রয়োজনীয় সব অক্ষর
 *      পর্যাপ্ত সংখ্যায় আছে কি না। না থাকলে DFS না চালিয়েই `false`!
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): word = "SEE"
 *    - (1,3)='S' -> '#' -> নিচে (2,3)='E' -> '#' -> বামে (2,2)='E' -> index===3 -> true!
 *    - যদি কোনো পথ ব্যর্থ হতো, ফিরে আসার সময় `'#'` আবার আসল অক্ষরে বদলে যেত।
 *
 * Time Complexity:  O(m * n * 3^L) - L = word.length (প্রথম ধাপের পর সর্বোচ্চ ৩ দিক বাকি থাকে)।
 * Space Complexity: O(L)           - রিকার্সন স্ট্যাক (in-place হওয়ায় আলাদা visited লাগে না)।
 * ============================================================================
 */

// --- পদ্ধতি ১: আলাদা `visited` ম্যাট্রিক্স দিয়ে (ইনপুট মিউটেট না করতে চাইলে) ---
function existWithVisited(board: string[][], word: string): boolean {
  const rows: number = board.length;
  const cols: number = board[0].length;
  const visited: boolean[][] = Array.from({ length: rows }, () =>
    new Array<boolean>(cols).fill(false)
  );

  function dfs(r: number, c: number, idx: number): boolean {
    if (idx === word.length) return true;
    if (r < 0 || r >= rows || c < 0 || c >= cols) return false;
    if (visited[r][c] || board[r][c] !== word[idx]) return false;

    visited[r][c] = true;
    const found: boolean =
      dfs(r - 1, c, idx + 1) ||
      dfs(r + 1, c, idx + 1) ||
      dfs(r, c - 1, idx + 1) ||
      dfs(r, c + 1, idx + 1);
    visited[r][c] = false;
    return found;
  }

  for (let r: number = 0; r < rows; r++) {
    for (let c: number = 0; c < cols; c++) {
      if (dfs(r, c, 0)) return true;
    }
  }
  return false;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function exist(board: string[][], word: string): boolean {
  const rows: number = board.length;
  const cols: number = board[0].length;

  // প্রুনিং ১: শব্দের দৈর্ঘ্য বোর্ডের মোট ঘরের চেয়ে বেশি হলে কখনোই মেলানো সম্ভব নয়
  if (word.length > rows * cols) return false;

  // প্রুনিং ২: বোর্ডের অক্ষরের সংখ্যা গুনে নিই; কোনো অক্ষর কম পড়লেই সাথে সাথে false!
  const boardCount = new Map<string, number>();
  for (let r: number = 0; r < rows; r++) {
    for (let c: number = 0; c < cols; c++) {
      const ch: string = board[r][c];
      boardCount.set(ch, (boardCount.get(ch) ?? 0) + 1);
    }
  }
  for (const ch of word) {
    const remaining: number = (boardCount.get(ch) ?? 0) - 1;
    if (remaining < 0) return false;
    boardCount.set(ch, remaining);
  }

  // (r, c) ঘর থেকে word[idx..] অংশটি খুঁজে পাওয়া যায় কি না তা যাচাই করার DFS হেল্পার
  function dfs(r: number, c: number, idx: number): boolean {
    // বেস কেস: শব্দের সব অক্ষর সফলভাবে মিলে গেছে!
    if (idx === word.length) return true;

    // সীমানার বাইরে গেলে বা বর্তমান ঘরের অক্ষর না মিললে (অথবা আগে ব্যবহৃত '#' হলে) ব্যর্থ
    if (r < 0 || r >= rows || c < 0 || c >= cols || board[r][c] !== word[idx]) {
      return false;
    }

    // ১. Choose: বর্তমান অক্ষরটি রেখে সেলটি সাময়িকভাবে '#' দিয়ে লক করে দিই
    const saved: string = board[r][c];
    board[r][c] = "#";

    // ২. Explore: ৪ দিকে (উপর, নিচ, বাম, ডান) পরের অক্ষর word[idx + 1] খুঁজি
    const found: boolean =
      dfs(r - 1, c, idx + 1) ||
      dfs(r + 1, c, idx + 1) ||
      dfs(r, c - 1, idx + 1) ||
      dfs(r, c + 1, idx + 1);

    // ৩. Un-choose (Backtrack): অন্য পথের জন্য সেলটির আসল অক্ষর ফিরিয়ে দিই
    board[r][c] = saved;

    return found;
  }

  // বোর্ডের প্রতিটি ঘর থেকে শব্দের প্রথম অক্ষর (idx = 0) মেলানোর চেষ্টা করি
  for (let r: number = 0; r < rows; r++) {
    for (let c: number = 0; c < cols; c++) {
      if (board[r][c] === word[0] && dfs(r, c, 0)) {
        return true;
      }
    }
  }

  return false;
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
  console.log("--- LeetCode 79: Word Search ---\n");

  const board = [
    ["A", "B", "C", "E"],
    ["S", "F", "C", "S"],
    ["A", "D", "E", "E"],
  ];

  assertEqual(exist(board, "ABCCED"), true, 'Example 1 ("ABCCED")');
  assertEqual(existWithVisited(board, "ABCCED"), true, "Visited matrix sanity");
  assertEqual(exist(board, "SEE"), true, 'Example 2 ("SEE")');
  assertEqual(exist(board, "ABCB"), false, 'Example 3 ("ABCB" - cannot reuse cell)');
  assertEqual(exist(board, "ZZZZZ"), false, "Frequency pruning (missing letter)");
}

runTests();

export {}; // ফাইলটিকে আলাদা TypeScript মডিউল হিসেবে রাখে, যাতে অন্য ফাইলের সাথে নাম কনফ্লিক্ট না হয়
