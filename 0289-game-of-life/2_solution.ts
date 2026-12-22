/**
 * 289. Game of Life
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force - O(m * n) time, O(m * n) space):
 *    পুরো বোর্ডের একটি হুবহু কপি (`copy`) তৈরি করি। এরপর `copy` দেখে প্রতিটি সেলের
 *    ৮টি প্রতিবেশী গুনে আসল `board`-এ নতুন মান (0 বা 1) বসাই, যাতে একটি সেলের
 *    পরিবর্তন অন্য সেলের প্রতিবেশী গণনায় প্রভাব না ফেলে।
 *    সমস্যা (Bottleneck): বোর্ডের সমান অতিরিক্ত O(m * n) মেমোরি খরচ হচ্ছে।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - O(m * n) time, O(1) space):
 *    ইন-প্লেস স্টেট এনকোডিং! পরিবর্তন হওয়া সেলগুলোকে সরাসরি 0 বা 1 না করে
 *    সাময়িক কোড দেব যাতে পুরনো ও নতুন দুই অবস্থাই বোঝা যায়:
 *    - `1` -> আগে জীবিত ছিল, এখনো জীবিত থাকবে (1)
 *    - `-1` -> আগে জীবিত (1) ছিল, কিন্তু এখন মারা যাবে (0)
 *    - `0` -> আগে মৃত ছিল, এখনো মৃত থাকবে (0)
 *    - `2` -> আগে মৃত (0) ছিল, কিন্তু এখন জীবিত হবে (1)
 *    তাহলে প্রতিবেশী গোনার সময় `Math.abs(cell) === 1` চেক করলেই সেলের "আগের" অবস্থা
 *    জীবিত ছিল কিনা তা নির্ভুলভাবে জানা যাবে! শেষে ২য় পাসে `-1` -> `0` এবং `2` -> `1` করব।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): board = [[1, 1], [1, 0]]
 *    - (0,0)=1: liveNeighbors=2 -> থাকে 1
 *    - (0,1)=1: liveNeighbors=2 -> থাকে 1
 *    - (1,0)=1: liveNeighbors=2 -> থাকে 1
 *    - (1,1)=0: liveNeighbors=3 -> হয় 2 (আগে মৃত, এখন জীবিত)
 *    - Pass 2 (> 0 ? 1 : 0): [[1, 1], [1, 1]]
 * ============================================================================
 */

// --- পদ্ধতি ১: Brute Force (অতিরিক্ত বোর্ড কপি করে সহজ সমাধান) ---
function gameOfLifeBruteForce(board: number[][]): void {
  const rows: number = board.length;
  const cols: number = board[0].length;
  // আসল অবস্থা সংরক্ষণের জন্য পুরো বোর্ডের একটি কপি তৈরি করি
  const copy: number[][] = board.map((row) => [...row]);

  const directions: [number, number][] = [
    [-1, -1], [-1, 0], [-1, 1],
    [0, -1],           [0, 1],
    [1, -1],  [1, 0],  [1, 1],
  ];

  for (let r: number = 0; r < rows; r++) {
    for (let c: number = 0; c < cols; c++) {
      let liveNeighbors: number = 0;
      for (const [dr, dc] of directions) {
        const nr = r + dr;
        const nc = c + dc;
        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && copy[nr][nc] === 1) {
          liveNeighbors++;
        }
      }

      if (copy[r][c] === 1 && (liveNeighbors < 2 || liveNeighbors > 3)) {
        board[r][c] = 0;
      } else if (copy[r][c] === 0 && liveNeighbors === 3) {
        board[r][c] = 1;
      }
    }
  }
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function gameOfLife(board: number[][]): void {
  const rows: number = board.length;
  const cols: number = board[0].length;

  // একটি সেলের চারপাশের ৮টি প্রতিবেশী (আড়াআড়ি, লম্বালম্বি ও কোণাকুণি) দিকের অফসেট
  const directions: [number, number][] = [
    [-1, -1], [-1, 0], [-1, 1],
    [0, -1],           [0, 1],
    [1, -1],  [1, 0],  [1, 1],
  ];

  // পাস ১: প্রতিবেশী গুনে সাময়িক কোড বসাই (-1: জীবিত->মৃত, 2: মৃত->জীবিত)
  for (let r: number = 0; r < rows; r++) {
    for (let c: number = 0; c < cols; c++) {
      let liveNeighbors: number = 0;

      // ৮টি দিকেই গিয়ে বোর্ডের সীমানার ভেতরে থাকা জীবিত প্রতিবেশী গুনি
      for (const [dr, dc] of directions) {
        const nr: number = r + dr;
        const nc: number = c + dc;

        // Math.abs(...) === 1 মানে সেলটি শুরুতে জীবিত (1) ছিল (এখন 1 বা -1 যাই হোক)
        if (
          nr >= 0 &&
          nr < rows &&
          nc >= 0 &&
          nc < cols &&
          Math.abs(board[nr][nc]) === 1
        ) {
          liveNeighbors++;
        }
      }

      // নিয়ম ১ ও ৩: জীবিত সেলের প্রতিবেশী ২-এর কম বা ৩-এর বেশি হলে মারা যাবে (-1)
      if (board[r][c] === 1 && (liveNeighbors < 2 || liveNeighbors > 3)) {
        board[r][c] = -1;
      }

      // নিয়ম ৪: মৃত সেলের ঠিক ৩টি জীবিত প্রতিবেশী থাকলে জীবিত হবে (2)
      if (board[r][c] === 0 && liveNeighbors === 3) {
        board[r][c] = 2;
      }
    }
  }

  // পাস ২: সাময়িক কোডগুলোকে চূড়ান্ত 0 এবং 1-এ রূপান্তর করি
  for (let r: number = 0; r < rows; r++) {
    for (let c: number = 0; c < cols; c++) {
      // 1 এবং 2 দুটোই ০-এর বড় (অর্থাৎ নতুন অবস্থায় জীবিত), আর 0 ও -1 মানে মৃত
      board[r][c] = board[r][c] > 0 ? 1 : 0;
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

function runTests(): void {
  console.log("--- Running Tests for LeetCode 289: Game of Life ---\n");

  const b1 = [
    [0, 1, 0],
    [0, 0, 1],
    [1, 1, 1],
    [0, 0, 0],
  ];
  const b1Copy = b1.map((row) => [...row]);
  gameOfLife(b1);
  assertEqual(b1, [[0, 0, 0], [1, 0, 1], [0, 1, 1], [0, 1, 0]], "Standard 4x3 board");

  const b2 = [
    [1, 1],
    [1, 0],
  ];
  gameOfLife(b2);
  assertEqual(b2, [[1, 1], [1, 1]], "2x2 block");

  const b3 = [[1]];
  gameOfLife(b3);
  assertEqual(b3, [[0]], "Single live cell (under-population)");

  gameOfLifeBruteForce(b1Copy);
  assertEqual(b1Copy, [[0, 0, 0], [1, 0, 1], [0, 1, 1], [0, 1, 0]], "Brute force sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
