/**
 * 399. Evaluate Division
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Weighted Graph Modelling -> DFS / BFS Path Multiplication)
 * ============================================================================
 * ১. মূল আইডিয়া (Graph Modelling):
 *    `a / b = 2.0` মানে হলো:
 *      - `a` থেকে `b`-তে যাওয়ার খরচ (ওজন) = `2.0`
 *      - `b` থেকে `a`-তে ফেরার খরচ (ওজন) = `1 / 2.0 = 0.5`
 *    তাহলে `a / c` বের করা মানে হলো গ্রাফে `a` থেকে `c`-তে যাওয়ার একটি পথ খুঁজে
 *    পথের সবগুলো ওজন **গুণ** করা: `(a / b) * (b / c) = 2.0 * 3.0 = 6.0`!
 *
 * ২. সতর্কতা ও Edge Cases:
 *    - যদি `start` বা `end` ভেরিয়েবল গ্রাফে না-ই থাকে (যেমন `"x" / "x"`), উত্তর `-1.0`!
 *    - ভেরিয়েবলটি গ্রাফে থাকলে এবং `start === end` হলে উত্তর `1.0`।
 *    - গ্রাফে `a <-> b` সাইকেল থাকায় প্রতিটি কুয়েরিতে `visited` Set রাখতে হবে।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run):
 *    equations = [["a","b"],["b","c"]], values = [2.0, 3.0]
 *    গ্রাফ: a -> (b, 2), b -> (a, 0.5), (c, 3), c -> (b, 1/3)
 *    Query ["a", "c"]:
 *      - dfs("a", "c", product=1): visited={"a"} -> neighbor "b" (2.0)
 *      - dfs("b", "c", product=2): visited={"a","b"} -> neighbor "c" (3.0)
 *      - dfs("c", "c", product=6): curr === target -> return 6.0!
 *
 * Time Complexity:  O(Q * (V + E)) - প্রতিটি কুয়েরির জন্য গ্রাফে সর্বোচ্চ একবার DFS/BFS চলে।
 * Space Complexity: O(V + E)       - Adjacency List ও visited/recursion স্ট্যাক।
 * ============================================================================
 */

// --- পদ্ধতি ১: Iterative BFS (বিকল্প সমাধান) ---
function calcEquationBFS(
  equations: string[][],
  values: number[],
  queries: string[][]
): number[] {
  const graph = new Map<string, [string, number][]>();

  for (let i: number = 0; i < equations.length; i++) {
    const [a, b] = equations[i];
    const val: number = values[i];
    if (!graph.has(a)) graph.set(a, []);
    if (!graph.has(b)) graph.set(b, []);
    graph.get(a)!.push([b, val]);
    graph.get(b)!.push([a, 1 / val]);
  }

  return queries.map(([src, dst]) => {
    if (!graph.has(src) || !graph.has(dst)) return -1.0;
    if (src === dst) return 1.0;

    const visited = new Set<string>([src]);
    const queue: [string, number][] = [[src, 1.0]];
    let head: number = 0;

    while (head < queue.length) {
      const [curr, prod] = queue[head++];
      if (curr === dst) return prod;

      for (const [next, weight] of graph.get(curr)!) {
        if (!visited.has(next)) {
          visited.add(next);
          queue.push([next, prod * weight]);
        }
      }
    }

    return -1.0;
  });
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function calcEquation(
  equations: string[][],
  values: number[],
  queries: string[][]
): number[] {
  // ওয়েটেড ডিরেক্টেড গ্রাফ (Adjacency List): node -> [neighbor, weight][]
  const graph = new Map<string, [string, number][]>();

  // ধাপ ১: প্রতিটি সমীকরণ `a / b = val` থেকে দুই দিকের এজ তৈরি করি
  for (let i: number = 0; i < equations.length; i++) {
    const [a, b] = equations[i];
    const val: number = values[i];

    // গ্রাফে আগে না থাকলে নতুন লিস্ট তৈরি করে নিই
    if (!graph.has(a)) graph.set(a, []);
    if (!graph.has(b)) graph.set(b, []);

    // সামনের এজ: a / b = val
    graph.get(a)!.push([b, val]);
    // উল্টো এজ: b / a = 1 / val
    graph.get(b)!.push([a, 1 / val]);
  }

  // ধাপ ২: src থেকে target-এ যাওয়ার পথ খুঁজে ওজনগুলোর গুণফল বের করার DFS হেল্পার
  function dfs(
    curr: string,
    target: string,
    visited: Set<string>,
    product: number
  ): number {
    // গন্তব্যে পৌঁছে গেলে এখন পর্যন্ত গুণ করা ফলাফল রিটার্ন করি
    if (curr === target) return product;

    // সাইকেল এড়াতে বর্তমান ভেরিয়েবলকে visited হিসেবে চিহ্নিত করি
    visited.add(curr);

    // বর্তমান নোডের প্রতিটি প্রতিবেশীর দিকে পথ খুঁজে দেখি
    for (const [next, weight] of graph.get(curr)!) {
      if (!visited.has(next)) {
        const res: number = dfs(next, target, visited, product * weight);
        // কোনো পথ দিয়ে বৈধ উত্তর (!== -1.0) পেলেই সাথে সাথে তা রিটার্ন করে দিই
        if (res !== -1.0) return res;
      }
    }

    // কোনো প্রতিবেশী থেকেই target-এ পৌঁছানো না গেলে -1.0 রিটার্ন করি
    return -1.0;
  }

  // ধাপ ৩: প্রতিটি কুয়েরি আলাদাভাবে সমাধান করে ফলাফল অ্যারেতে রাখি
  const results: number[] = [];
  for (const [src, dst] of queries) {
    // একটি ভেরিয়েবলও গ্রাফে না থাকলে মান নির্ণয় সম্ভব নয় (যেমন "x"/"x" -> -1.0)
    if (!graph.has(src) || !graph.has(dst)) {
      results.push(-1.0);
    } else if (src === dst) {
      // গ্রাফে থাকা একই ভেরিয়েবল দিয়ে ভাগ করলে সবসময় 1.0 হয়
      results.push(1.0);
    } else {
      // নতুন visited Set নিয়ে DFS শুরু করি (শুরুর গুণফল 1.0)
      results.push(dfs(src, dst, new Set<string>(), 1.0));
    }
  }

  return results;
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
  console.log("--- LeetCode 399: Evaluate Division ---\n");

  // Test 1
  const res1 = calcEquation(
    [["a", "b"], ["b", "c"]],
    [2.0, 3.0],
    [["a", "c"], ["b", "a"], ["a", "e"], ["a", "a"], ["x", "x"]]
  );
  assertEqual(res1, [6, 0.5, -1, 1, -1], "Example 1 (DFS)");

  const res1Bfs = calcEquationBFS(
    [["a", "b"], ["b", "c"]],
    [2.0, 3.0],
    [["a", "c"], ["b", "a"], ["a", "e"], ["a", "a"], ["x", "x"]]
  );
  assertEqual(res1Bfs, [6, 0.5, -1, 1, -1], "Example 1 (BFS sanity)");

  // Test 2
  const res2 = calcEquation(
    [["a", "b"], ["b", "c"], ["bc", "cd"]],
    [1.5, 2.5, 5.0],
    [["a", "c"], ["c", "b"], ["bc", "cd"], ["cd", "bc"]]
  );
  assertEqual(res2, [3.75, 0.4, 5, 0.2], "Example 2 (Disconnected components)");

  // Test 3
  const res3 = calcEquation(
    [["a", "b"]],
    [0.5],
    [["a", "b"], ["b", "a"], ["a", "c"], ["x", "x"]]
  );
  assertEqual(res3, [0.5, 2, -1, -1], "Example 3 (Single equation)");
}

runTests();

export {}; // ফাইলটিকে আলাদা TypeScript মডিউল হিসেবে রাখে, যাতে অন্য ফাইলের সাথে নাম কনফ্লিক্ট না হয়
