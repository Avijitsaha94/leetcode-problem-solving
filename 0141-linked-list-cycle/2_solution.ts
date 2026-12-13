/**
 * 141. Linked List Cycle
 * 
 * Algorithm: Floyd's Cycle Detection (Slow & Fast Pointers / Tortoise & Hare)
 * Time Complexity:  O(n) - Fast pointer either hits null or catches slow pointer within one cycle.
 * Space Complexity: O(1) - Constant auxiliary space (no Set needed).
 */

class ListNode {
  val: number;
  next: ListNode | null;
  constructor(val?: number, next?: ListNode | null) {
    this.val = val === undefined ? 0 : val;
    this.next = next === undefined ? null : next;
  }
}

function hasCycle(head: ListNode | null): boolean {
  let slow: ListNode | null = head;
  let fast: ListNode | null = head;

  while (fast !== null && fast.next !== null) {
    slow = slow!.next;
    fast = fast.next.next;

    // If slow and fast meet, a cycle exists
    if (slow === fast) {
      return true;
    }
  }

  return false;
}

// ----------------- Test Runner / Verification -----------------
function buildList(values: number[], pos: number): ListNode | null {
  if (values.length === 0) return null;
  const nodes = values.map((v) => new ListNode(v));
  for (let i = 0; i < nodes.length - 1; i++) {
    nodes[i].next = nodes[i + 1];
  }
  if (pos >= 0 && pos < nodes.length) {
    nodes[nodes.length - 1].next = nodes[pos];
  }
  return nodes[0];
}

function runTests(): void {
  console.log("--- Running Tests for LeetCode 141: Linked List Cycle ---\n");

  console.log("Test 1 ([3,2,0,-4], pos=1):", hasCycle(buildList([3, 2, 0, -4], 1)), "| Expected: true");
  console.log("Test 2 ([1,2], pos=0):", hasCycle(buildList([1, 2], 0)), "| Expected: true");
  console.log("Test 3 ([1], pos=-1):", hasCycle(buildList([1], -1)), "| Expected: false");
  console.log("Test 4 ([], pos=-1):", hasCycle(buildList([], -1)), "| Expected: false");
}

runTests();
