/**
 * 207. Course Schedule
 *
 * ============================================================================
 * চিন্তা করার ধাপ (3-Color DFS Cycle Check vs Kahn's Topological Sort BFS)
 * ============================================================================
 * ১. মূল প্রশ্ন (Cycle Detection):
 *    `[course, prereq]` মানে হলো `prereq -> course` একটি ডিরেক্টেড এজ।
 *    সব কোর্স শেষ করা তখনই সম্ভব যখন গ্রাফে **কোনো সাইকেল (Cycle) নেই**!
 *    কারণ `0 -> 1 -> 0` হলে দুটোর কোনোটিই আগে নেওয়া যাবে না।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - Kahn's Algorithm / BFS Topological Sort):
 *    বাস্তব জীবনের মতো ভাবুন:
 *    - প্রতিটি কোর্সের আগে কয়টি পূর্বশর্ত (prerequisite) বাকি আছে তা `inDegree[course]`-এ গুনি।
 *    - যাদের `inDegree === 0` (কোনো পূর্বশর্ত বাকি নেই), তাদের Queue-তে নিয়ে কোর্স শেষ করি!
 *    - একটি কোর্স শেষ হলে তার পরের কোর্সগুলোর `inDegree` ১ করে কমে যায়।
 *    - যখনই কারো `inDegree === 0` হয়, তাকে Queue-তে দিই।
 *    - শেষে যদি `completedCount === numCourses` হয় -> কোনো সাইকেল ছিল না (`true`), নাহলে `false`!
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): numCourses = 2, prerequisites = [[1, 0]]
 *    - prereq 0 -> course 1 | inDegree = [0, 1]
 *    - queue = [0] (কারণ inDegree[0] === 0)
 *    - পপ 0 -> completed=1 -> course 1-এর inDegree কমে 0 হয় -> queue.push(1)
 *    - পপ 1 -> completed=2 -> completed === 2 -> return true!
 *
 * Time Complexity:  O(V + E) - প্রতিটি কোর্স (V) ও প্রতিটি শর্ত (E) একবার প্রসেস হয়।
 * Space Complexity: O(V + E) - Adjacency List, inDegree অ্যারে ও Queue।
 * ============================================================================
 */

// --- পদ্ধতি ১: 3-Color DFS Cycle Detection (বিকল্প সমাধান) ---
function canFinishDFS(numCourses: number, prerequisites: number[][]): boolean {
  const adj: number[][] = Array.from({ length: numCourses }, () => []);
  for (const [course, prereq] of prerequisites) {
    adj[prereq].push(course);
  }

  // 0 = Unvisited, 1 = Visiting (বর্তমান পাথে আছে), 2 = Visited (নিরাপদ)
  const state = new Uint8Array(numCourses);

  function hasCycle(node: number): boolean {
    if (state[node] === 1) return true; // বর্তমান পাথেই আবার এলাম -> সাইকেল!
    if (state[node] === 2) return false; // আগে থেকেই নিরাপদ প্রমাণিত

    state[node] = 1;
    for (const next of adj[node]) {
      if (hasCycle(next)) return true;
    }
    state[node] = 2;
    return false;
  }

  for (let i: number = 0; i < numCourses; i++) {
    if (state[i] === 0 && hasCycle(i)) return false;
  }
  return true;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function canFinish(numCourses: number, prerequisites: number[][]): boolean {
  // adj[prereq] = prereq শেষ করলে কোন কোন কোর্স আনলক হবে তার তালিকা
  const adj: number[][] = Array.from({ length: numCourses }, () => []);
  // প্রতিটি কোর্সের এখনো কয়টি পূর্বশর্ত বাকি আছে তার কাউন্টার
  const inDegree: number[] = new Array<number>(numCourses).fill(0);

  // ধাপ ১: গ্রাফ ও inDegree তৈরি করি
  for (const [course, prereq] of prerequisites) {
    adj[prereq].push(course);
    // `course` নেওয়ার আগে `prereq` নিতে হবে, তাই course-এর বাধা ১ বাড়ল
    inDegree[course]++;
  }

  // ধাপ ২: যেসব কোর্সের কোনো পূর্বশর্ত নেই (inDegree === 0), তাদের দিয়ে শুরু করি
  const queue: number[] = [];
  for (let i: number = 0; i < numCourses; i++) {
    if (inDegree[i] === 0) {
      queue.push(i);
    }
  }

  // `shift()`-এর O(n) খরচ বাঁচাতে ইনডেক্স পয়েন্টার `head` ব্যবহার করি
  let head: number = 0;
  // এখন পর্যন্ত কয়টি কোর্স সফলভাবে শেষ হলো তার হিসাব
  let completedCount: number = 0;

  // ধাপ ৩: Kahn's BFS লুপ
  while (head < queue.length) {
    const currCourse: number = queue[head++];
    // একটি কোর্স সম্পন্ন হলো
    completedCount++;

    // এই কোর্সটি শেষ হওয়ায় এর সাথে যুক্ত পরের কোর্সগুলোর পূর্বশর্ত ১ করে কমবে
    for (const nextCourse of adj[currCourse]) {
      inDegree[nextCourse]--;

      // সব পূর্বশর্ত পূরণ হলে (inDegree === 0) এবার nextCourse নেওয়া যাবে!
      if (inDegree[nextCourse] === 0) {
        queue.push(nextCourse);
      }
    }
  }

  // সব কোর্স শেষ করতে পারলে true; কোনো সাইকেল থাকলে কিছু কোর্সের inDegree কখনোই 0 হবে না (false)
  return completedCount === numCourses;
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
  console.log("--- LeetCode 207: Course Schedule ---\n");

  assertEqual(canFinish(2, [[1, 0]]), true, "Example 1 (Simple chain 0 -> 1)");
  assertEqual(canFinishDFS(2, [[1, 0]]), true, "DFS sanity (Example 1)");
  assertEqual(canFinish(2, [[1, 0], [0, 1]]), false, "Example 2 (Direct cycle 0 <-> 1)");
  assertEqual(canFinish(4, [[1, 0], [2, 0], [3, 1], [3, 2]]), true, "Diamond DAG");
  assertEqual(canFinish(3, [[0, 1], [1, 2], [2, 0]]), false, "3-node cycle");
  assertEqual(canFinish(3, []), true, "No prerequisites");
}

runTests();

export {}; // ফাইলটিকে আলাদা TypeScript মডিউল হিসেবে রাখে, যাতে অন্য ফাইলের সাথে নাম কনফ্লিক্ট না হয়
