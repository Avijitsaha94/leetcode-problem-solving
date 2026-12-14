/**
 * 138. Copy List with Random Pointer
 * 
 * Algorithm: Two-Pass Hash Map (Original Node -> Cloned Node)
 * Time Complexity:  O(n) - Two linear passes over the linked list.
 * Space Complexity: O(n) - Map stores 1-to-1 mapping from original nodes to clones.
 */

class _Node {
  val: number;
  next: _Node | null;
  random: _Node | null;
  constructor(val?: number, next?: _Node | null, random?: _Node | null) {
    this.val = val === undefined ? 0 : val;
    this.next = next === undefined ? null : next;
    this.random = random === undefined ? null : random;
  }
}

function copyRandomList(head: _Node | null): _Node | null {
  if (head === null) return null;

  const cloneMap = new Map<_Node, _Node>();

  // Pass 1: Clone each node's value and map original -> clone
  let curr: _Node | null = head;
  while (curr !== null) {
    cloneMap.set(curr, new _Node(curr.val));
    curr = curr.next;
  }

  // Pass 2: Connect next and random pointers using the map
  curr = head;
  while (curr !== null) {
    const clone = cloneMap.get(curr)!;
    clone.next = curr.next ? cloneMap.get(curr.next)! : null;
    clone.random = curr.random ? cloneMap.get(curr.random)! : null;
    curr = curr.next;
  }

  return cloneMap.get(head)!;
}

// ----------------- Test Runner / Verification -----------------
function runTests(): void {
  console.log("--- Running Tests for LeetCode 138: Copy List with Random Pointer ---\n");

  // Build Test 1: [[7,null],[13,0],[11,4],[10,2],[1,0]]
  const n0 = new _Node(7);
  const n1 = new _Node(13);
  const n2 = new _Node(11);
  const n3 = new _Node(10);
  const n4 = new _Node(1);
  n0.next = n1; n1.next = n2; n2.next = n3; n3.next = n4;
  n1.random = n0; n2.random = n4; n3.random = n2; n4.random = n0;

  const cloned = copyRandomList(n0);
  console.log("Test 1 Head Val:", cloned?.val, "| Is Deep Copy (different ref):", cloned !== n0);
  console.log("Test 1 Node1 Random Val:", cloned?.next?.random?.val, "| Expected: 7 (and different ref:", cloned?.next?.random !== n0, ")");

  // Test 2: Empty list
  console.log("Test 2 (null):", copyRandomList(null), "| Expected: null");
}

runTests();
