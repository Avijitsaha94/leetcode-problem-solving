/**
 * 427. Construct Quad Tree
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Top-Down O(n^2 log n) -> Bottom-Up Merge O(n^2))
 * ============================================================================
 * ১. সাধারণ চিন্তা (Top-Down Scan - O(n^2 log n)):
 *    প্রতিটি সাব-গ্রিডে ঢুকে আগে পুরো `size x size` অংশ লুপ করে দেখি সব মান
 *    সমান কি না। না হলে ৪ ভাগে ভাগ করে আবার স্ক্যান করি।
 *    সমস্যা (Bottleneck): একই ঘরগুলো প্রতি লেভেলে বারবার স্ক্যান হয়!
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - Bottom-Up Divide & Conquer, O(n^2)):
 *    কোনো স্ক্যান করব না! সরাসরি `size === 1` পর্যন্ত ভেঙে ৪টি কোয়াড্র্যান্ট
 *    (`topLeft`, `topRight`, `bottomLeft`, `bottomRight`) তৈরি করে ফিরি।
 *    - যদি ৪টি চাইল্ডই **Leaf** হয় এবং সবার **`val` একই** হয় -> এদের মার্জ করে
 *      **১টি সিঙ্গেল Leaf নোড** বানিয়ে রিটার্ন করি!
 *    - নাহলে ৪টি চাইল্ডসহ একটি ইন্টারনাল নোড (`isLeaf = false`) রিটার্ন করি।
 *    এতে প্রতিটি ঘর জীবনে **ঠিক একবারই** পড়া হয় -> **O(n^2)**!
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): grid = [[1, 1], [1, 1]]
 *    - size=2: ৪টি চাইল্ডই size=1 -> সবাই Leaf(val=true)
 *    - সবাই Leaf এবং সবার val সমান (true)! -> মার্জ হয়ে ১টি Leaf(val=true, isLeaf=true)!
 *
 * Time Complexity:  O(n^2)   - প্রতিটি ঘর ঠিক একবারই ভিজিট হয়।
 * Space Complexity: O(log n) - রিকার্সন স্ট্যাকের গভীরতা (আউটপুট ট্রি বাদে)।
 * ============================================================================
 */

class _Node {
  val: boolean;
  isLeaf: boolean;
  topLeft: _Node | null;
  topRight: _Node | null;
  bottomLeft: _Node | null;
  bottomRight: _Node | null;

  constructor(
    val?: boolean,
    isLeaf?: boolean,
    topLeft?: _Node | null,
    topRight?: _Node | null,
    bottomLeft?: _Node | null,
    bottomRight?: _Node | null
  ) {
    this.val = val === undefined ? false : val;
    this.isLeaf = isLeaf === undefined ? false : isLeaf;
    this.topLeft = topLeft === undefined ? null : topLeft;
    this.topRight = topRight === undefined ? null : topRight;
    this.bottomLeft = bottomLeft === undefined ? null : bottomLeft;
    this.bottomRight = bottomRight === undefined ? null : bottomRight;
  }
}

// --- পদ্ধতি ১: Top-Down Scan Divide & Conquer (O(n^2 log n)) ---
function constructTopDown(grid: number[][]): _Node | null {
  function build(r: number, c: number, size: number): _Node {
    const first: number = grid[r][c];
    let allSame: boolean = true;

    for (let i: number = r; i < r + size && allSame; i++) {
      for (let j: number = c; j < c + size; j++) {
        if (grid[i][j] !== first) {
          allSame = false;
          break;
        }
      }
    }

    if (allSame) {
      return new _Node(first === 1, true);
    }

    const half: number = size >> 1;
    return new _Node(
      true,
      false,
      build(r, c, half),
      build(r, c + half, half),
      build(r + half, c, half),
      build(r + half, c + half, half)
    );
  }

  return build(0, 0, grid.length);
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function construct(grid: number[][]): _Node | null {
  // (r, c) থেকে শুরু করে size x size বর্গক্ষেত্রের জন্য Bottom-Up Quad-Tree বানাই
  function build(r: number, c: number, size: number): _Node {
    // বেস কেস: ১x১ একক ঘর সবসময়ই একটি Leaf নোড (1 -> true, 0 -> false)
    if (size === 1) {
      return new _Node(grid[r][c] === 1, true);
    }

    // বর্তমান বর্গক্ষেত্রকে সমান ৪ ভাগে ভাগ করার জন্য অর্ধেক সাইজ
    const half: number = size >> 1;

    // ৪টি কোয়াড্র্যান্টের Quad-Tree রিকার্সিভভাবে তৈরি করি
    const topLeft: _Node = build(r, c, half);
    const topRight: _Node = build(r, c + half, half);
    const bottomLeft: _Node = build(r + half, c, half);
    const bottomRight: _Node = build(r + half, c + half, half);

    // মার্জ শর্ত: ৪টি চাইল্ডই যদি Leaf হয় এবং সবার মান (val) হুবহু একই হয়,
    // তবে ৪টি আলাদা নোড না রেখে তাদের একত্র করে ১টি Leaf নোড রিটার্ন করি!
    if (
      topLeft.isLeaf &&
      topRight.isLeaf &&
      bottomLeft.isLeaf &&
      bottomRight.isLeaf &&
      topLeft.val === topRight.val &&
      topLeft.val === bottomLeft.val &&
      topLeft.val === bottomRight.val
    ) {
      return new _Node(topLeft.val, true);
    }

    // মান ভিন্ন হলে একটি ইন্টারনাল নোড (isLeaf = false) বানিয়ে ৪টি চাইল্ড জুড়ে দিই
    return new _Node(true, false, topLeft, topRight, bottomLeft, bottomRight);
  }

  return build(0, 0, grid.length);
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

function serializeTree(node: _Node | null): string {
  if (node === null) return "null";
  if (node.isLeaf) return `L(${node.val ? 1 : 0})`;
  return `N(${serializeTree(node.topLeft)},${serializeTree(node.topRight)},${serializeTree(node.bottomLeft)},${serializeTree(node.bottomRight)})`;
}

function runTests(): void {
  console.log("--- LeetCode 427: Construct Quad Tree ---\n");

  // Test 1: [[0,1],[1,0]] -> non-leaf with 4 leaves
  const g1 = [
    [0, 1],
    [1, 0],
  ];
  assertEqual(
    serializeTree(construct(g1)),
    "N(L(0),L(1),L(1),L(0))",
    "Example 1 ([[0,1],[1,0]])"
  );
  assertEqual(
    serializeTree(constructTopDown(g1)),
    "N(L(0),L(1),L(1),L(0))",
    "Top-down sanity (Example 1)"
  );

  // Test 2: All 1s merges into single leaf
  const g2 = [
    [1, 1],
    [1, 1],
  ];
  assertEqual(serializeTree(construct(g2)), "L(1)", "Uniform 2x2 merges to single leaf");

  // Test 3: Single cell [[0]]
  assertEqual(serializeTree(construct([[0]])), "L(0)", "1x1 grid [[0]]");
}

runTests();

export {}; // ফাইলটিকে আলাদা TypeScript মডিউল হিসেবে রাখে, যাতে অন্য ফাইলের সাথে নাম কনফ্লিক্ট না হয়
