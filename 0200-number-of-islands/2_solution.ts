/**
 * 200. Number of Islands
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Visited Matrix -> In-Place Flood Fill)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Visited Matrix সহ - O(m * n) time, O(m * n) extra visited space):
 *    ইনপুট গ্রিডকে অক্ষত রেখে আলাদা একটি `visited: boolean[][]` ম্যাট্রিক্স তৈরি
 *    করে BFS/DFS চালানো।
 *    সমস্যা (Bottleneck): গ্রিডটি নিজেই '1' ও '0' দিয়ে তৈরি, তাই আলাদা `visited`
 *    ম্যাট্রিক্স না বানিয়েই আমরা পরিদর্শন করা '1'-কে '0' বানিয়ে মেমোরি বাঁচাতে পারি!
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - In-Place DFS Flood Fill, O(m * n) time, O(m * n) call stack):
 *    পুরো গ্রিড রো-বাই-রো স্ক্যান করব। যখনই কোনো `'1'` (মাটি) পাব:
 *    - দ্বীপের সংখ্যা `islandCount` ১ বাড়াব।
 *    - সাথে সাথে ওই `'1'` থেকে চারদিকে (উপর, নিচ, বাম, ডান) DFS চালিয়ে সংযুক্ত
 *      সব `'1'`-কে `'0'` (পানি) করে ডুবিয়ে দেব ("Sink the Island")!
 *    ফলে একই দ্বীপের বাকি ঘরগুলোতে লুপ পৌঁছালে সেগুলোকে আর নতুন দ্বীপ হিসেবে গুনবে না।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run):
 *    grid = [["1","1","0"], ["0","1","0"], ["0","0","1"]]
 *    - (0,0) === "1" -> islandCount = 1 -> DFS ডুবিয়ে দেয় (0,0), (0,1), (1,1) -> সব "0"
 *    - (0,1)..(2,1) সব "0" -> skip
 *    - (2,2) === "1" -> islandCount = 2 -> DFS ডুবিয়ে দেয় (2,2) -> "0"
 *    - ফাইনাল উত্তর: 2
 *
 * Time Complexity:  O(m * n) - প্রতিটি ঘর লুপ ও DFS মিলে ধ্রুবক সংখ্যকবার ভিজিট হয়।
 * Space Complexity: O(m * n) - সবচেয়ে খারাপ ক্ষেত্রে (পুরো গ্রিড '1' হলে) রিকার্সন স্ট্যাক।
 * ============================================================================
 */

// --- পদ্ধতি ১: আলাদা Visited ম্যাট্রিক্স দিয়ে (ইনপুট মিউটেট না করতে চাইলে) ---
function numIslandsWithVisited(grid: string[][]): number {
  const rows: number = grid.length;
  const cols: number = grid[0].length;
  const visited: boolean[][] = Array.from({ length: rows }, () =>
    new Array<boolean>(cols).fill(false)
  );
  let count: number = 0;

  function dfs(r: number, c: number): void {
    if (r < 0 || r >= rows || c < 0 || c >= cols) return;
    if (visited[r][c] || grid[r][c] === "0") return;

    visited[r][c] = true;
    dfs(r - 1, c);
    dfs(r + 1, c);
    dfs(r, c - 1);
    dfs(r, c + 1);
  }

  for (let r: number = 0; r < rows; r++) {
    for (let c: number = 0; c < cols; c++) {
      if (grid[r][c] === "1" && !visited[r][c]) {
        count++;
        dfs(r, c);
      }
    }
  }

  return count;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function numIslands(grid: string[][]): number {
  // গ্রিডের সারি (rows) ও কলাম (cols) সংখ্যা বের করি
  const rows: number = grid.length;
  const cols: number = grid[0].length;
  // মোট দ্বীপের সংখ্যা রাখার কাউন্টার
  let islandCount: number = 0;

  // একটি দ্বীপের সংযুক্ত সব '1'-কে '0' বানিয়ে ডুবিয়ে দেওয়ার DFS হেল্পার
  function sinkIsland(r: number, c: number): void {
    // বেস কেস ১: গ্রিডের সীমানার বাইরে চলে গেলে থেমে যাই
    if (r < 0 || r >= rows || c < 0 || c >= cols) return;
    // বেস কেস ২: ঘরটি আগে থেকেই পানি ('0') বা ডোবানো হয়ে থাকলে থেমে যাই
    if (grid[r][c] === "0") return;

    // বর্তমান মাটি ('1')-কে পানি ('0') বানিয়ে দিই, যাতে পরে আর এটি গোনা না হয় (In-place visited)
    grid[r][c] = "0";

    // চারদিকে (উপর, নিচ, বাম, ডান) একই দ্বীপের বাকি অংশ খুঁজতে DFS চালাই
    sinkIsland(r - 1, c); // উপর
    sinkIsland(r + 1, c); // নিচ
    sinkIsland(r, c - 1); // বাম
    sinkIsland(r, c + 1); // ডান
  }

  // গ্রিডের প্রতিটি ঘর ঘুরে দেখি
  for (let r: number = 0; r < rows; r++) {
    for (let c: number = 0; c < cols; c++) {
      // নতুন কোনো '1' পেলেই বুঝব এটি একটি নতুন, অদেখা দ্বীপের শুরু
      if (grid[r][c] === "1") {
        // দ্বীপের কাউন্টার ১ বাড়াই
        islandCount++;
        // এই দ্বীপের সাথে যুক্ত সব '1'-কে ডুবিয়ে '0' করে দিই
        sinkIsland(r, c);
      }
    }
  }

  return islandCount;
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

function cloneGrid(grid: string[][]): string[][] {
  return grid.map((row) => [...row]);
}

function runTests(): void {
  console.log("--- LeetCode 200: Number of Islands ---\n");

  const g1 = [
    ["1", "1", "1", "1", "0"],
    ["1", "1", "0", "1", "0"],
    ["1", "1", "0", "0", "0"],
    ["0", "0", "0", "0", "0"],
  ];
  assertEqual(numIslandsWithVisited(cloneGrid(g1)), 1, "Visited matrix sanity (Example 1)");
  assertEqual(numIslands(cloneGrid(g1)), 1, "Example 1 (Single large island)");

  const g2 = [
    ["1", "1", "0", "0", "0"],
    ["1", "1", "0", "0", "0"],
    ["0", "0", "1", "0", "0"],
    ["0", "0", "0", "1", "1"],
  ];
  assertEqual(numIslands(cloneGrid(g2)), 3, "Example 2 (Three islands)");

  const g3 = [
    ["0", "0", "0"],
    ["0", "0", "0"],
  ];
  assertEqual(numIslands(cloneGrid(g3)), 0, "All water (0 islands)");

  const g4 = [
    ["1", "0", "1"],
    ["0", "1", "0"],
    ["1", "0", "1"],
  ];
  assertEqual(numIslands(cloneGrid(g4)), 5, "Diagonal lands do NOT connect (5 islands)");
}

runTests();

export {}; // ফাইলটিকে আলাদা TypeScript মডিউল হিসেবে রাখে, যাতে অন্য ফাইলের সাথে নাম কনফ্লিক্ট না হয়
