/**
 * 909. Snakes and Ladders
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Shortest Path BFS + Boustrophedon Coordinate Mapping)
 * ============================================================================
 * ১. কেন DFS নয়, BFS?
 *    এখানে আমাদের "সবচেয়ে কম কয়বার ডাইস (dice) চালিয়ে শেষ ঘরে (`n^2`) পৌঁছানো যায়"
 *    তা বের করতে হবে। আনওয়েটেড গ্রাফে **Shortest Path** মানেই **BFS**!
 *    কারণ BFS লেভেল-বাই-লেভেল (`rolls = 0, 1, 2...`) চলে, তাই যেই মুহূর্তে
 *    `n^2` পাওয়া যাবে, সেটাই নিশ্চিতভাবে সর্বনিম্ন ডাইস রোল।
 *
 * ২. মূল চ্যালেঞ্জ (1D Square -> 2D [r, c] Boustrophedon Mapping):
 *    বোর্ডের ১ নম্বর ঘর নিচের বাম কোণায় (`board[n-1][0]`), তারপর জিগজ্যাগ করে
 *    ওপরে ওঠে! কোনো ঘর `square` (1..n^2) থেকে `(r, c)` বের করার ফর্মুলা:
 *    - `zeroBased = square - 1`
 *    - `rowFromBottom = Math.floor(zeroBased / n)`
 *    - `r = n - 1 - rowFromBottom`
 *    - `colOffset = zeroBased % n`
 *    - `rowFromBottom` জোড় হলে বাম থেকে ডান (`c = colOffset`),
 *      বিজোড় হলে ডান থেকে বাম (`c = n - 1 - colOffset`)!
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): board = [[-1, -1], [-1, 3]] (n = 2, target = 4)
 *    - শুরু: queue = [1], visited[1] = true, rolls = 0
 *    - rolls = 0: পপ 1 -> ডাইস +1 -> next=2 -> board[1][1] === 3 (মই!) -> dest=3
 *                 ডাইস +2 -> next=3 -> board[0][1] === -1 -> dest=3 (আগেই visited)
 *                 ডাইস +3 -> next=4 === target! -> return rolls + 1 = 1!
 *
 * Time Complexity:  O(n^2) - n^2টি ঘরের প্রতিটি সর্বোচ্চ একবার Queue-তে ঢোকে এবং ৬টি চাল চেক করে।
 * Space Complexity: O(n^2) - visited অ্যারে ও Queue।
 * ============================================================================
 */

// --- পদ্ধতি ১: 1D ফ্ল্যাট অ্যারে বানিয়ে নেভ BFS (বোর্ড আগে 1D-তে রূপান্তর করে) ---
function snakesAndLaddersPreFlatten(board: number[][]): number {
  const n: number = board.length;
  const target: number = n * n;
  const flat: number[] = new Array<number>(target + 1).fill(-1);

  let idx: number = 1;
  let leftToRight: boolean = true;
  for (let r: number = n - 1; r >= 0; r--) {
    if (leftToRight) {
      for (let c: number = 0; c < n; c++) flat[idx++] = board[r][c];
    } else {
      for (let c: number = n - 1; c >= 0; c--) flat[idx++] = board[r][c];
    }
    leftToRight = !leftToRight;
  }

  const visited = new Uint8Array(target + 1);
  const queue: number[] = [1];
  visited[1] = 1;
  let head: number = 0;
  let rolls: number = 0;

  while (head < queue.length) {
    const levelSize: number = queue.length - head;
    for (let i: number = 0; i < levelSize; i++) {
      const curr: number = queue[head++];
      if (curr === target) return rolls;

      for (let step: number = 1; step <= 6 && curr + step <= target; step++) {
        const next: number = curr + step;
        const dest: number = flat[next] !== -1 ? flat[next] : next;
        if (visited[dest] === 0) {
          visited[dest] = 1;
          queue.push(dest);
        }
      }
    }
    rolls++;
  }

  return -1;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function snakesAndLadders(board: number[][]): number {
  const n: number = board.length;
  // গন্তব্য হলো বোর্ডের শেষ ঘর n * n
  const target: number = n * n;

  // ১ থেকে n^2 নম্বর ঘরকে ম্যাট্রিক্সের [r, c] কোঅর্ডিনেটে রূপান্তর করার হেল্পার
  function getCoordinates(square: number): [number, number] {
    // ০-বেজড ইনডেক্সে নিলে ভাগ ও ভাগশেষ সহজ হয়
    const zeroBased: number = square - 1;
    // নিচের সারি (0) থেকে কয় ধাপ ওপরে আছি তা বের করি
    const rowFromBottom: number = Math.floor(zeroBased / n);
    // আসল ম্যাট্রিক্স ইনডেক্স ওপর থেকে গুনতে হয়, তাই (n - 1) থেকে বিয়োগ করি
    const r: number = n - 1 - rowFromBottom;

    // ওই সারির ভেতর বাম/ডান থেকে কততম ঘরে আছি
    const colOffset: number = zeroBased % n;
    // জোড় সারি বাম->ডান যায়, আর বিজোড় সারি (Zigzag) ডান->বাম যায়
    const c: number = rowFromBottom % 2 === 0 ? colOffset : n - 1 - colOffset;

    return [r, c];
  }

  // একই ঘরে বারবার ঘুরপাক (যেমন সাপ দিয়ে নিচে নামা) এড়াতে visited অ্যারে
  const visited = new Uint8Array(target + 1);
  // BFS Queue: ঘর ১ থেকে শুরু করি
  const queue: number[] = [1];
  visited[1] = 1;

  // shift()-এর O(n) ওভারহেড এড়াতে head ইনডেক্স পয়েন্টার
  let head: number = 0;
  // এখন পর্যন্ত কয়বার ডাইস চালানো হয়েছে (BFS লেভেল)
  let rolls: number = 0;

  while (head < queue.length) {
    // বর্তমান রোল-লেভেলে ঠিক কয়টি ঘর আছে তা ফিক্স করি
    const levelSize: number = queue.length - head;

    for (let i: number = 0; i < levelSize; i++) {
      const curr: number = queue[head++];

      // ডাইসে ১ থেকে ৬ পর্যন্ত যেকোনো সংখ্যা চালিয়ে পরের ঘরে যাওয়ার চেষ্টা করি
      for (let step: number = 1; step <= 6; step++) {
        const next: number = curr + step;
        // বোর্ডের শেষ ঘরের বাইরে যাওয়া যাবে না
        if (next > target) break;

        // next ঘরের ম্যাট্রিক্স অবস্থান বের করে দেখি সেখানে সাপ বা মই আছে কি না
        const [r, c] = getCoordinates(next);
        // -1 না হলে সাপ/মই ধরে সরাসরি গন্তব্যে যেতেই হবে (এক চালে একবারই)
        const destination: number = board[r][c] !== -1 ? board[r][c] : next;

        // গন্তব্যই যদি শেষ ঘর (n^2) হয়, তবে সাথে সাথে rolls + 1 রিটার্ন (Early Exit)
        if (destination === target) {
          return rolls + 1;
        }

        // আগে এই destination-এ না এসে থাকলে পরের লেভেলের জন্য Queue-তে দিই
        if (visited[destination] === 0) {
          visited[destination] = 1;
          queue.push(destination);
        }
      }
    }

    // এক রাউন্ডের সব সম্ভাব্য চাল দেখা শেষ, এবার ডাইস রোল সংখ্যা ১ বাড়াই
    rolls++;
  }

  // Queue খালি হয়ে গেলেও শেষ ঘরে পৌঁছানো না গেলে -1 রিটার্ন করি
  return -1;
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
  console.log("--- LeetCode 909: Snakes and Ladders ---\n");

  // Test 1: Classic 6x6 board -> 4
  const b1 = [
    [-1, -1, -1, -1, -1, -1],
    [-1, -1, -1, -1, -1, -1],
    [-1, -1, -1, -1, -1, -1],
    [-1, 35, -1, -1, 13, -1],
    [-1, -1, -1, -1, -1, -1],
    [-1, 15, -1, -1, -1, -1],
  ];
  assertEqual(snakesAndLadders(b1), 4, "Example 1 (6x6 board -> 4 rolls)");
  assertEqual(snakesAndLaddersPreFlatten(b1), 4, "Pre-flatten BFS sanity");

  // Test 2: 2x2 board -> 1
  const b2 = [
    [-1, -1],
    [-1, 3],
  ];
  assertEqual(snakesAndLadders(b2), 1, "Example 2 (2x2 board -> 1 roll)");

  // Test 3: Unreachable target (all squares 7..12 have snakes sending back to 1)
  const b3 = [
    [-1, 1, 1, 1],
    [1, 1, 1, 1],
    [-1, -1, -1, -1],
    [-1, -1, -1, -1],
  ];
  assertEqual(snakesAndLadders(b3), -1, "Impossible wall of snakes -> -1");
}

runTests();

export {}; // ফাইলটিকে আলাদা TypeScript মডিউল হিসেবে রাখে, যাতে অন্য ফাইলের সাথে নাম কনফ্লিক্ট না হয়
