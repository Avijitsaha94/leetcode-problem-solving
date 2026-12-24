/**
 * 210. Course Schedule II
 *
 * ============================================================================
 * চিন্তা করার ধাপ (3-Color Post-Order DFS vs Kahn's Topological Sort BFS)
 * ============================================================================
 * ১. মূল সংযোগ (LeetCode 207-এর সাথে সম্পর্ক):
 *    207. Course Schedule-এ আমরা শুধু `true/false` বলেছিলাম (সব কোর্স শেষ করা
 *    যাবে কি না)। এখানে আমাদের **কোর্স নেওয়ার সঠিক ক্রম (`order: number[]`)**
 *    রিটার্ন করতে হবে; আর সাইকেল থাকলে (অসম্ভব হলে) খালি অ্যারে `[]` রিটার্ন করব!
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - Kahn's Algorithm / BFS Topological Sort):
 *    - প্রতিটি `[course, prereq]` থেকে `prereq -> course` গ্রাফ ও `inDegree[course]` বানাই।
 *    - যাদের `inDegree === 0` (কোনো পূর্বশর্ত নেই), তাদের `queue`-তে দিই।
 *    - Queue থেকে একটি করে কোর্স বের করে সরাসরি `order.push(currCourse)` করি!
 *    - তারপর ওই কোর্সের পরের কোর্সগুলোর `inDegree` ১ কমাই; কারো `0` হলে Queue-তে দিই।
 *    - শেষে `order.length === numCourses` হলে `order` রিটার্ন, নাহলে `[]` (সাইকেল ছিল)!
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): numCourses = 4, prereq = [[1,0],[2,0],[3,1],[3,2]]
 *    - inDegree = [0, 1, 1, 2], queue = [0], order = []
 *    - পপ 0 -> order=[0] -> 1, 2-এর inDegree হয় 0 -> queue=[0, 1, 2]
 *    - পপ 1 -> order=[0,1] -> 3-এর inDegree হয় 1
 *    - পপ 2 -> order=[0,1,2] -> 3-এর inDegree হয় 0 -> queue=[..., 3]
 *    - পপ 3 -> order=[0,1,2,3] -> length === 4 -> return [0, 1, 2, 3]!
 *
 * Time Complexity:  O(V + E) - প্রতিটি কোর্স (V) ও প্রতিটি শর্ত (E) একবার প্রসেস হয়।
 * Space Complexity: O(V + E) - Adjacency List, inDegree অ্যারে ও Queue।
 * ============================================================================
 */

// --- পদ্ধতি ১: 3-Color Post-Order DFS (বিকল্প সমাধান) ---
function findOrderDFS(numCourses: number, prerequisites: number[][]): number[] {
  const adj: number[][] = Array.from({ length: numCourses }, () => []);
  for (const [course, prereq] of prerequisites) {
    adj[prereq].push(course);
  }

  const state = new Uint8Array(numCourses); // 0 = Unvisited, 1 = Visiting, 2 = Visited
  const reverseOrder: number[] = [];

  function hasCycle(node: number): boolean {
    if (state[node] === 1) return true;
    if (state[node] === 2) return false;

    state[node] = 1;
    for (const next of adj[node]) {
      if (hasCycle(next)) return true;
    }
    state[node] = 2;
    reverseOrder.push(node); // Post-order: সব পরের কোর্স শেষে নিজেকে রাখি
    return false;
  }

  for (let i: number = 0; i < numCourses; i++) {
    if (state[i] === 0 && hasCycle(i)) return [];
  }

  return reverseOrder.reverse();
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function findOrder(numCourses: number, prerequisites: number[][]): number[] {
  // adj[prereq] = prereq শেষ করলে কোন কোন কোর্স আনলক হবে তার তালিকা
  const adj: number[][] = Array.from({ length: numCourses }, () => []);
  // প্রতিটি কোর্সের এখনো কয়টি পূর্বশর্ত বাকি আছে তার কাউন্টার
  const inDegree: number[] = new Array<number>(numCourses).fill(0);

  // ধাপ ১: গ্রাফ ও inDegree তৈরি করি
  for (const [course, prereq] of prerequisites) {
    adj[prereq].push(course);
    // `course` নেওয়ার আগে `prereq` নিতে হবে, তাই course-এর পূর্বশর্ত ১ বাড়ল
    inDegree[course]++;
  }

  // ধাপ ২: যেসব কোর্সের কোনো পূর্বশর্ত নেই (inDegree === 0), তাদের দিয়ে শুরু করি
  const queue: number[] = [];
  for (let i: number = 0; i < numCourses; i++) {
    if (inDegree[i] === 0) {
      queue.push(i);
    }
  }

  // `shift()`-এর O(n) খরচ এড়াতে ইনডেক্স পয়েন্টার `head` ব্যবহার করি
  let head: number = 0;
  // কোর্স নেওয়ার চূড়ান্ত টপোলজিক্যাল ক্রম রাখার অ্যারে
  const order: number[] = [];

  // ধাপ ৩: Kahn's BFS লুপ
  while (head < queue.length) {
    const currCourse: number = queue[head++];
    // যেহেতু এর সব পূর্বশর্ত শেষ, তাই এটিকে চূড়ান্ত অর্ডারে যোগ করি
    order.push(currCourse);

    // এই কোর্সটি শেষ হওয়ায় এর ওপর নির্ভরশীল কোর্সগুলোর পূর্বশর্ত ১ করে কমাই
    for (const nextCourse of adj[currCourse]) {
      inDegree[nextCourse]--;

      // সব পূর্বশর্ত পূরণ হলে (inDegree === 0) এবার nextCourse নেওয়া যাবে!
      if (inDegree[nextCourse] === 0) {
        queue.push(nextCourse);
      }
    }
  }

  // সবগুলো কোর্স অর্ডারে ঢুকতে পারলে সেই ক্রম রিটার্ন করি; সাইকেল থাকলে [] রিটার্ন করি
  return order.length === numCourses ? order : [];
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

function isValidTopologicalOrder(
  numCourses: number,
  prerequisites: number[][],
  order: number[]
): boolean {
  if (order.length !== numCourses) return false;
  const pos = new Map<number, number>();
  order.forEach((c, idx) => pos.set(c, idx));
  if (pos.size !== numCourses) return false;
  for (const [course, prereq] of prerequisites) {
    if (pos.get(prereq)! >= pos.get(course)!) return false;
  }
  return true;
}

function runTests(): void {
  console.log("--- LeetCode 210: Course Schedule II ---\n");

  assertEqual(findOrder(2, [[1, 0]]), [0, 1], "Example 1 ([0,1])");

  const ex2 = findOrder(4, [[1, 0], [2, 0], [3, 1], [3, 2]]);
  assertEqual(
    isValidTopologicalOrder(4, [[1, 0], [2, 0], [3, 1], [3, 2]], ex2),
    true,
    "Example 2 (Valid Diamond Topological Order)"
  );

  const ex2Dfs = findOrderDFS(4, [[1, 0], [2, 0], [3, 1], [3, 2]]);
  assertEqual(
    isValidTopologicalOrder(4, [[1, 0], [2, 0], [3, 1], [3, 2]], ex2Dfs),
    true,
    "DFS sanity (Example 2)"
  );

  assertEqual(findOrder(1, []), [0], "Example 3 (Single course)");
  assertEqual(findOrder(2, [[1, 0], [0, 1]]), [], "Cycle returns empty array []");
}

runTests();

export {}; // ফাইলটিকে আলাদা TypeScript মডিউল হিসেবে রাখে, যাতে অন্য ফাইলের সাথে নাম কনফ্লিক্ট না হয়
