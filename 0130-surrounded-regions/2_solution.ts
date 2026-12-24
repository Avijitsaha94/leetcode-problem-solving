/**
 * 130. Surrounded Regions
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Region-Check Naive -> Border-First Reverse Thinking)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Naive Approach - O(m * n) time, O(m * n) extra visited/region space):
 *    গ্রিডের ভেতরের প্রতিটি 'O' থেকে DFS/BFS চালিয়ে পুরো রিজিওনের সব কোঅর্ডিনেট
 *    একটি অ্যারেতে জমা করি এবং চেক করি রিজিওনটি বর্ডার স্পর্শ করেছে কি না। বর্ডার না
 *    ছুঁলে ওই অ্যারের সব 'O'-কে 'X' বানাই।
 *    সমস্যা (Bottleneck): প্রতিটি রিজিওনের কোঅর্ডিনেট আলাদা অ্যারে ও visited-এ
 *    জমা রাখতে হয়, যা কোডকে বড় ও অতিরিক্ত মেমোরি-নির্ভর করে।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - Border-First DFS, O(m * n) time, O(m * n) stack):
 *    উল্টো দিক থেকে ভাবুন! "কোন 'O'-গুলো ঘেরাও হয়েছে?" তা না খুঁজে খুঁজুন
 *    "কোন 'O'-গুলো নিরাপদ (Safe)?"।
 *    যেসব 'O' বোর্ডের ৪টি বর্ডারে আছে বা বর্ডারের 'O'-এর সাথে যুক্ত, তারা কখনোই
 *    'X' দিয়ে ঘেরাও হতে পারবে না! বাকি সব 'O' অবশ্যই ঘেরাও হয়েছে।
 *    তাই ৩টি ধাপ:
 *      ১) ৪টি বর্ডার থেকে DFS চালিয়ে নিরাপদ 'O'-গুলোকে সাময়িকভাবে 'S' করে দিই।
 *      ২) পুরো বোর্ড স্ক্যান করে বাকি সব 'O'-কে 'X' বানাই (এরা ঘেরাও হয়েছে)।
 *      ৩) আর 'S'-গুলোকে আবার 'O' ফিরিয়ে দিই (এরা নিরাপদ ছিল)।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run):
 *    [["X","X","X","X"],
 *     ["X","O","O","X"],
 *     ["X","X","O","X"],
 *     ["X","O","X","X"]]
 *    - বর্ডার স্ক্যান: (3,1) হলো 'O' -> নিরাপদ! তাই (3,1) = 'S'।
 *    - মাঝের (1,1), (1,2), (2,2) বর্ডারে পৌঁছায়নি -> এরা 'O'-ই থাকল।
 *    - ফাইনাল পাস: সব 'O' -> 'X' (মাঝের ৩টি বদলে গেল), আর 'S' -> 'O' ((3,1) ফিরে পেল 'O')।
 *
 * Time Complexity:  O(m * n) - প্রতিটি সেল সর্বোচ্চ ধ্রুবক সংখ্যকবার ভিজিট হয়।
 * Space Complexity: O(m * n) - রিকার্সন স্ট্যাক (অতিরিক্ত বোর্ড বা visited ম্যাট্রিক্স লাগে না)।
 * ============================================================================
 */

// --- পদ্ধতি ১: Naive Region-Collection (আলাদা visited ও region লিস্ট দিয়ে) ---
function solveWithVisited(board: string[][]): void {
  const rows: number = board.length;
  const cols: number = board[0].length;
  const visited: boolean[][] = Array.from({ length: rows }, () =>
    new Array<boolean>(cols).fill(false)
  );

  for (let r: number = 0; r < rows; r++) {
    for (let c: number = 0; c < cols; c++) {
      if (board[r][c] === "O" && !visited[r][c]) {
        const region: [number, number][] = [];
        let touchesBorder: boolean = false;
        const queue: [number, number][] = [[r, c]];
        visited[r][c] = true;

        let head: number = 0;
        while (head < queue.length) {
          const [cr, cc] = queue[head++];
          region.push([cr, cc]);
          if (cr === 0 || cr === rows - 1 || cc === 0 || cc === cols - 1) {
            touchesBorder = true;
          }
          for (const [dr, dc] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
            const nr = cr + dr;
            const nc = cc + dc;
            if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && !visited[nr][nc] && board[nr][nc] === "O") {
              visited[nr][nc] = true;
              queue.push([nr, nc]);
            }
          }
        }

        if (!touchesBorder) {
          for (const [rr, rc] of region) {
            board[rr][rc] = "X";
          }
        }
      }
    }
  }
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function solve(board: string[][]): void {
  // বোর্ডের সারি (rows) ও কলাম (cols) সংখ্যা বের করি
  const rows: number = board.length;
  const cols: number = board[0].length;

  // বর্ডারের সাথে যুক্ত সব নিরাপদ 'O'-কে সাময়িক 'S' মার্কার দেওয়ার DFS হেল্পার
  function markSafe(r: number, c: number): void {
    // বোর্ডের বাইরে গেলে বা সেলটি 'O' না হলে ('X' বা আগে থেকেই 'S') থেমে যাই
    if (r < 0 || r >= rows || c < 0 || c >= cols || board[r][c] !== "O") {
      return;
    }

    // এই 'O'-টি বর্ডারের সাথে যুক্ত, তাই এটি ঘেরাও হবে না — 'S' দিয়ে চিহ্নিত করি
    board[r][c] = "S";

    // চারদিকে সংযুক্ত বাকি 'O'-গুলোকেও নিরাপদ হিসেবে চিহ্নিত করি
    markSafe(r - 1, c); // উপর
    markSafe(r + 1, c); // নিচ
    markSafe(r, c - 1); // বাম
    markSafe(r, c + 1); // ডান
  }

  // ধাপ ১ক: বাম (c = 0) ও ডান (c = cols - 1) বর্ডার থেকে নিরাপদ 'O' চিহ্নিত করি
  for (let r: number = 0; r < rows; r++) {
    if (board[r][0] === "O") markSafe(r, 0);
    if (board[r][cols - 1] === "O") markSafe(r, cols - 1);
  }

  // ধাপ ১খ: উপর (r = 0) ও নিচ (r = rows - 1) বর্ডার থেকে নিরাপদ 'O' চিহ্নিত করি
  for (let c: number = 0; c < cols; c++) {
    if (board[0][c] === "O") markSafe(0, c);
    if (board[rows - 1][c] === "O") markSafe(rows - 1, c);
  }

  // ধাপ ২ ও ৩: পুরো বোর্ড একবার স্ক্যান করে চূড়ান্ত রূপ দিই
  for (let r: number = 0; r < rows; r++) {
    for (let c: number = 0; c < cols; c++) {
      if (board[r][c] === "O") {
        // যে 'O'-গুলো 'S' হয়নি, তারা বর্ডারে পৌঁছাতে পারেনি -> পুরোপুরি ঘেরাও, তাই 'X' হবে
        board[r][c] = "X";
      } else if (board[r][c] === "S") {
        // নিরাপদ 'S'-গুলোকে তাদের আসল 'O' রূপে ফিরিয়ে আনি
        board[r][c] = "O";
      }
    }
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

function cloneBoard(board: string[][]): string[][] {
  return board.map((row) => [...row]);
}

function runTests(): void {
  console.log("--- LeetCode 130: Surrounded Regions ---\n");

  const b1 = [
    ["X", "X", "X", "X"],
    ["X", "O", "O", "X"],
    ["X", "X", "O", "X"],
    ["X", "O", "X", "X"],
  ];
  const expected1 = [
    ["X", "X", "X", "X"],
    ["X", "X", "X", "X"],
    ["X", "X", "X", "X"],
    ["X", "O", "X", "X"],
  ];
  const b1Naive = cloneBoard(b1);
  solveWithVisited(b1Naive);
  assertEqual(b1Naive, expected1, "Naive BFS sanity (Example 1)");

  const b1Opt = cloneBoard(b1);
  solve(b1Opt);
  assertEqual(b1Opt, expected1, "Example 1 (Border-First DFS)");

  const b2 = [["X"]];
  solve(b2);
  assertEqual(b2, [["X"]], "Example 2 (1x1 board)");

  const b3 = [
    ["X", "O", "X"],
    ["O", "O", "X"],
    ["X", "X", "X"],
  ];
  const expected3 = [
    ["X", "O", "X"],
    ["O", "O", "X"],
    ["X", "X", "X"],
  ];
  solve(b3);
  assertEqual(b3, expected3, "Center O connected to border O stays O");
}

runTests();

export {}; // ফাইলটিকে আলাদা TypeScript মডিউল হিসেবে রাখে, যাতে অন্য ফাইলের সাথে নাম কনফ্লিক্ট না হয়
