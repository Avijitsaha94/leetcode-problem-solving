/**
 * 133. Clone Graph
 *
 * ============================================================================
 * চিন্তা করার ধাপ (BFS Queue vs Recursive DFS + Hash Map)
 * ============================================================================
 * ১. সাধারণ চিন্তা ও মূল চ্যালেঞ্জ:
 *    গ্রাফে **সাইকেল (Cycle)** থাকে (যেমন: 1 -> 2 -> 3 -> 4 -> 1)।
 *    কোনো `visited` বা `cloned` ম্যাপ ছাড়া শুধু `new _Node(...)` বানাতে গেলে
 *    অসীম লুপে (Infinite Loop / Stack Overflow) আটকে যাবে!
 *    তাছাড়া শুধু আসল নোড রেফারেন্স কপি করলে সেটা Shallow Copy হবে, Deep Copy নয়।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - Hash Map + DFS, O(V + E) time, O(V) space):
 *    একটি Hash Map রাখব: `cloned: Map<_Node, _Node>` (আসল নোড -> নতুন কপি নোড)।
 *    - কোনো নোডে এলে আগে দেখব ম্যাপে তার কপি আগে থেকেই আছে কি না; থাকলে সেটাই রিটার্ন!
 *    - না থাকলে নতুন `copy = new _Node(current.val)` বানাব এবং **neighbor-এ যাওয়ার আগেই**
 *      `cloned.set(current, copy)` করে রাখব!
 *    - এরপর প্রতিটি neighbor-এর জন্য রিকার্সিভভাবে `dfs(neighbor)` কল করে `copy.neighbors`-এ পুশ করব।
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): 1 <-> 2
 *    - dfs(1): copy1 বানাই, cloned={1: copy1} -> neighbor 2-তে যাই
 *    - dfs(2): copy2 বানাই, cloned={1: copy1, 2: copy2} -> neighbor 1-এ যাই
 *    - dfs(1): ম্যাপে 1 আগে থেকেই আছে! সরাসরি copy1 রিটার্ন -> copy2.neighbors = [copy1]
 *    - ফিরে এসে copy1.neighbors = [copy2] -> গভীর কপি সম্পন্ন!
 *
 * Time Complexity:  O(V + E) - প্রতিটি নোড (V) ও প্রতিটি এজ (E) ঠিক একবার প্রসেস হয়।
 * Space Complexity: O(V)     - Map-এ V-টি নোড এবং রিকার্সন স্ট্যাকে সর্বোচ্চ O(V) ফ্রেম থাকে।
 * ============================================================================
 */

class _Node {
  val: number;
  neighbors: _Node[];
  constructor(val?: number, neighbors?: _Node[]) {
    this.val = val === undefined ? 0 : val;
    this.neighbors = neighbors === undefined ? [] : neighbors;
  }
}

// --- পদ্ধতি ১: Iterative BFS + Hash Map (বিকল্প সমাধান) ---
function cloneGraphBFS(node: _Node | null): _Node | null {
  if (node === null) return null;

  const cloned = new Map<_Node, _Node>();
  cloned.set(node, new _Node(node.val));

  const queue: _Node[] = [node];
  let head: number = 0;

  while (head < queue.length) {
    const curr: _Node = queue[head++];
    const currClone: _Node = cloned.get(curr)!;

    for (const neighbor of curr.neighbors) {
      if (!cloned.has(neighbor)) {
        cloned.set(neighbor, new _Node(neighbor.val));
        queue.push(neighbor);
      }
      currClone.neighbors.push(cloned.get(neighbor)!);
    }
  }

  return cloned.get(node)!;
}

// --- পদ্ধতি ২: Optimal Solution (LeetCode-এ এই ফাংশনটি কপি-পেস্ট করবেন) ---
function cloneGraph(node: _Node | null): _Node | null {
  // বেস কেস: গ্রাফ খালি হলে (null) সরাসরি null রিটার্ন করি
  if (node === null) return null;

  // আসল নোড -> ক্লোন করা নতুন নোড ম্যাপ করার জন্য Hash Map (সাইকেল ও ডুপ্লিকেট কপি আটকায়)
  const cloned = new Map<_Node, _Node>();

  // গ্রাফ ঘুরে প্রতিটি নোডের ডিপ-কপি তৈরি করার DFS হেল্পার
  function dfs(current: _Node): _Node {
    // যদি এই নোডটি আগে থেকেই ক্লোন করা হয়ে থাকে, তবে নতুন না বানিয়ে সেটাই রিটার্ন করি
    // (এটিই গ্রাফের সাইকেলে অসীম লুপ হওয়া আটকায়)
    if (cloned.has(current)) {
      return cloned.get(current)!;
    }

    // বর্তমান নোডের জন্য একটি নতুন (ফাঁকা neighbors সহ) ক্লোন তৈরি করি
    const copy = new _Node(current.val);

    // গুরুত্বপূর্ণ: neighbors-এ রিকার্সন চালানোর আগেই ম্যাপে সেভ করতে হবে!
    // কারণ কোনো neighbor ঘুরে আবার current-এ ফিরে এলে যেন এই copy-টি খুঁজে পায়
    cloned.set(current, copy);

    // আসল নোডের প্রতিটি প্রতিবেশীর (neighbor) ক্লোন নিয়ে নতুন নোডের neighbors-এ যোগ করি
    for (const neighbor of current.neighbors) {
      copy.neighbors.push(dfs(neighbor));
    }

    return copy;
  }

  // শুরুর নোড থেকে ক্লোনিং শুরু করে তার নতুন ক্লোন রেফারেন্স রিটার্ন করি
  return dfs(node);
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

function buildGraph(adjList: number[][]): _Node | null {
  if (adjList.length === 0) return null;
  const nodes: _Node[] = adjList.map((_, idx) => new _Node(idx + 1));
  for (let i = 0; i < adjList.length; i++) {
    for (const neighborVal of adjList[i]) {
      nodes[i].neighbors.push(nodes[neighborVal - 1]);
    }
  }
  return nodes[0];
}

function serializeGraph(node: _Node | null): number[][] {
  if (node === null) return [];
  const map = new Map<number, number[]>();
  const visited = new Set<_Node>();
  const queue: _Node[] = [node];
  visited.add(node);

  while (queue.length > 0) {
    const curr = queue.shift()!;
    map.set(curr.val, curr.neighbors.map((n) => n.val));
    for (const n of curr.neighbors) {
      if (!visited.has(n)) {
        visited.add(n);
        queue.push(n);
      }
    }
  }

  const res: number[][] = [];
  for (let v = 1; v <= map.size; v++) {
    res.push(map.get(v)!);
  }
  return res;
}

function runTests(): void {
  console.log("--- LeetCode 133: Clone Graph ---\n");

  // Test 1: 4-node cycle [[2,4],[1,3],[2,4],[1,3]]
  const g1 = buildGraph([[2, 4], [1, 3], [2, 4], [1, 3]]);
  const c1 = cloneGraph(g1);
  assertEqual(serializeGraph(c1), [[2, 4], [1, 3], [2, 4], [1, 3]], "4-node cycle clone structure");
  assertEqual(c1 !== g1 && c1!.neighbors[0] !== g1!.neighbors[0], true, "Deep copy check (new object references)");

  const c1Bfs = cloneGraphBFS(g1);
  assertEqual(serializeGraph(c1Bfs), [[2, 4], [1, 3], [2, 4], [1, 3]], "BFS clone sanity");

  // Test 2: Single isolated node [[]]
  const g2 = buildGraph([[]]);
  const c2 = cloneGraph(g2);
  assertEqual(serializeGraph(c2), [[]], "Single node with no neighbors");
  assertEqual(c2 !== g2, true, "Single node is a new reference");

  // Test 3: Empty graph []
  assertEqual(cloneGraph(null), null, "Empty graph (null)");
}

runTests();

export {}; // ফাইলটিকে আলাদা TypeScript মডিউল হিসেবে রাখে, যাতে অন্য ফাইলের সাথে নাম কনফ্লিক্ট না হয়
