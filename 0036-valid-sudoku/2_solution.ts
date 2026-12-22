/**
 * 36. Valid Sudoku
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force / 3-Pass - O(1) time [81*3], O(1) space):
 *    তিনটি আলাদা ধাপে পুরো ৯x৯ বোর্ড চেক করি:
 *    - প্রথম পাসে সবগুলো সারি (row) চেক করি ডুপ্লিকেট আছে কিনা।
 *    - দ্বিতীয় পাসে সবগুলো কলাম (column) চেক করি।
 *    - তৃতীয় পাসে প্রতিটি ৩x৩ বক্স আলাদাভাবে লুপ চালিয়ে চেক করি।
 *    সমস্যা (Bottleneck): একই বোর্ডের প্রতিটি ঘর ৩ বার করে ভিজিট করতে হচ্ছে
 *    এবং কোডও তিনগুণ বড় হয়।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - Single Pass - O(1) time [81 cells], O(1) space):
 *    বোর্ড একবারই স্ক্যান করব (মাত্র ৮১টি ঘর)। প্রতিটি ঘরের `(r, c)` অবস্থান থেকে
 *    তার ৩x৩ বক্স নম্বর সহজেই বের করা যায়:
 *    `boxIndex = Math.floor(r / 3) * 3 + Math.floor(c / 3)`
 *    আমরা ৯টি সারি, ৯টি কলাম এবং ৯টি বক্সের জন্য Hash Set রাখব। কোনো সংখ্যা
 *    আগে থেকেই সংশ্লিষ্ট row/col/box সেটে থাকলে সাথে সাথে `false` রিটার্ন করব!
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): (r=0, c=4, val='7') এবং পরে (r=2, c=4, val='7')
 *    - (0, 4): boxIndex = 0*3 + 1 = 1 -> rows[0], cols[4], boxes[1]-এ '7' যোগ হবে
 *    - (2, 4): boxIndex = 0*3 + 1 = 1 -> cols[4] ও boxes[1]-এ '7' আগে থেকেই আছে -> return false!
 * ============================================================================
 */

// --- পদ্ধতি ১: Brute Force (তিনটি আলাদা পাসে সারি, কলাম ও বক্স যাচাই) ---
function isValidSudokuBruteForce(board: string[][]): boolean {
  // ১. প্রতিটি সারি যাচাই
  for (let r: number = 0; r < 9; r++) {
    const seen = new Set<string>();
    for (let c: number = 0; c < 9; c++) {
      const val: string = board[r][c];
      if (val !== ".") {
        if (seen.has(val)) return false;
        seen.add(val);
      }
    }
  }

  // ২. প্রতিটি কলাম যাচাই
  for (let c: number = 0; c < 9; c++) {
    const seen = new Set<string>();
    for (let r: number = 0; r < 9; r++) {
      const val: string = board[r][c];
      if (val !== ".") {
        if (seen.has(val)) return false;
        seen.add(val);
      }
    }
  }

  // ৩. প্রতিটি ৩x৩ সাব-বক্স যাচাই
  for (let boxRow: number = 0; boxRow < 3; boxRow++) {
    for (let boxCol: number = 0; boxCol < 3; boxCol++) {
      const seen = new Set<string>();
      for (let r: number = boxRow * 3; r < boxRow * 3 + 3; r++) {
        for (let c: number = boxCol * 3; c < boxCol * 3 + 3; c++) {
          const val: string = board[r][c];
          if (val !== ".") {
            if (seen.has(val)) return false;
            seen.add(val);
          }
        }
      }
    }
  }

  return true;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function isValidSudoku(board: string[][]): boolean {
  // ৯টি সারি, ৯টি কলাম এবং ৯টি ৩x৩ বক্সের জন্য আলাদা Set তৈরি করি
  const rows: Set<string>[] = Array.from({ length: 9 }, () => new Set<string>());
  const cols: Set<string>[] = Array.from({ length: 9 }, () => new Set<string>());
  const boxes: Set<string>[] = Array.from({ length: 9 }, () => new Set<string>());

  // পুরো ৯x৯ বোর্ড একবারই স্ক্যান করব
  for (let r: number = 0; r < 9; r++) {
    for (let c: number = 0; c < 9; c++) {
      const val: string = board[r][c];
      // খালি ঘর ('.') সুডোকুর কোনো নিয়ম ভাঙে না, তাই এড়িয়ে যাই
      if (val === ".") continue;

      // (r, c) ঘরটি ০..৮ এর মধ্যে কোন ৩x৩ বক্সে পড়ে তা হিসাব করি
      // যেমন: r=4, c=7 হলে (1 * 3 + 2) = 5 নম্বর বক্স
      const boxIndex: number = Math.floor(r / 3) * 3 + Math.floor(c / 3);

      // একই অঙ্ক আগে থেকেই বর্তমান সারি, কলাম অথবা ৩x৩ বক্সে থাকলে বোর্ড অবৈধ
      if (rows[r].has(val) || cols[c].has(val) || boxes[boxIndex].has(val)) {
        return false;
      }

      // অঙ্কটি বৈধ, তাই ভবিষ্যতের চেকের জন্য সংশ্লিষ্ট তিনটি সেটেই সংরক্ষণ করি
      rows[r].add(val);
      cols[c].add(val);
      boxes[boxIndex].add(val);
    }
  }

  // কোনো ডুপ্লিকেট পাওয়া যায়নি, তাই বোর্ডটি বৈধ
  return true;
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
  console.log("--- LeetCode 36: Valid Sudoku ---\n");

  const validBoard: string[][] = [
    ["5", "3", ".", ".", "7", ".", ".", ".", "."],
    ["6", ".", ".", "1", "9", "5", ".", ".", "."],
    [".", "9", "8", ".", ".", ".", ".", "6", "."],
    ["8", ".", ".", ".", "6", ".", ".", ".", "3"],
    ["4", ".", ".", "8", ".", "3", ".", ".", "1"],
    ["7", ".", ".", ".", "2", ".", ".", ".", "6"],
    [".", "6", ".", ".", ".", ".", "2", "8", "."],
    [".", ".", ".", "4", "1", "9", ".", ".", "5"],
    [".", ".", ".", ".", "8", ".", ".", "7", "9"],
  ];

  assertEqual(isValidSudoku(validBoard), true, "Valid board");

  const invalidBoxBoard = validBoard.map((row) => [...row]);
  invalidBoxBoard[0][0] = "8";
  assertEqual(isValidSudoku(invalidBoxBoard), false, "Invalid 3x3 box and column");

  const invalidRowBoard = validBoard.map((row) => [...row]);
  invalidRowBoard[0][2] = "5";
  assertEqual(isValidSudoku(invalidRowBoard), false, "Invalid row");

  const emptyBoard: string[][] = Array.from({ length: 9 }, () => Array(9).fill("."));
  assertEqual(isValidSudoku(emptyBoard), true, "Completely empty board");

  assertEqual(isValidSudokuBruteForce(validBoard), true, "Brute force sanity");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
