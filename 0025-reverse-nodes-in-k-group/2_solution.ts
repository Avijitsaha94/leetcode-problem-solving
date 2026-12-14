/**
 * 25. Reverse Nodes in k-Group
 * 
 * Algorithm: Dummy Head + Iterative Group-by-Group In-Place Reversal
 * Time Complexity:  O(n) - Each node is visited at most twice (lookahead + reversal).
 * Space Complexity: O(1) - Strictly constant extra space (iterative, no recursion stack).
 */

class ListNode {
  val: number;
  next: ListNode | null;
  constructor(val?: number, next?: ListNode | null) {
    this.val = val === undefined ? 0 : val;
    this.next = next === undefined ? null : next;
  }
}

function reverseKGroup(head: ListNode | null, k: number): ListNode | null {
  if (head === null || k <= 1) return head;

  const dummy = new ListNode(0, head);
  let groupPrev: ListNode = dummy;

  while (true) {
    // Step 1: Check if there are at least k nodes remaining
    let kth: ListNode | null = groupPrev;
    for (let i: number = 0; i < k && kth !== null; i++) {
      kth = kth.next;
    }
    if (kth === null) break;

    const groupNext: ListNode | null = kth.next;

    // Step 2: Reverse the k nodes, connecting the new tail directly to `groupNext`
    let prev: ListNode | null = groupNext;
    let curr: ListNode | null = groupPrev.next;

    while (curr !== groupNext) {
      const nextTemp: ListNode | null = curr!.next;
      curr!.next = prev;
      prev = curr;
      curr = nextTemp;
    }

    // Step 3: Connect `groupPrev` to the new group head (`kth`) and advance `groupPrev`
    const newGroupTail: ListNode = groupPrev.next!;
    groupPrev.next = kth;
    groupPrev = newGroupTail;
  }

  return dummy.next;
}

// ----------------- Test Runner / Verification -----------------
function fromArray(arr: number[]): ListNode | null {
  const dummy = new ListNode(0);
  let curr = dummy;
  for (const num of arr) {
    curr.next = new ListNode(num);
    curr = curr.next;
  }
  return dummy.next;
}

function toArray(head: ListNode | null): number[] {
  const res: number[] = [];
  while (head) {
    res.push(head.val);
    head = head.next;
  }
  return res;
}

function runTests(): void {
  console.log("--- Running Tests for LeetCode 25: Reverse Nodes in k-Group ---\n");

  console.log("Test 1 (k = 2):", JSON.stringify(toArray(reverseKGroup(fromArray([1, 2, 3, 4, 5]), 2))), "| Expected: [2,1,4,3,5]");
  console.log("Test 2 (k = 3):", JSON.stringify(toArray(reverseKGroup(fromArray([1, 2, 3, 4, 5]), 3))), "| Expected: [3,2,1,4,5]");
  console.log("Test 3 (k = 1):", JSON.stringify(toArray(reverseKGroup(fromArray([1, 2, 3]), 1))), "| Expected: [1,2,3]");
  console.log("Test 4 (exact multiple k = 2):", JSON.stringify(toArray(reverseKGroup(fromArray([1, 2, 3, 4]), 2))), "| Expected: [2,1,4,3]");
}

runTests();
