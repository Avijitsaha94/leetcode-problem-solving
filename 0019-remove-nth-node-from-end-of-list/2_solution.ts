/**
 * 19. Remove Nth Node From End of List
 * 
 * Algorithm: Dummy Head + Fixed-Gap Two Pointers (One-Pass)
 * Time Complexity:  O(L) - Single pass through the linked list of length L.
 * Space Complexity: O(1) - Constant auxiliary space.
 */

class ListNode {
  val: number;
  next: ListNode | null;
  constructor(val?: number, next?: ListNode | null) {
    this.val = val === undefined ? 0 : val;
    this.next = next === undefined ? null : next;
  }
}

function removeNthFromEnd(head: ListNode | null, n: number): ListNode | null {
  const dummy = new ListNode(0, head);
  let slow: ListNode = dummy;
  let fast: ListNode = dummy;

  // Advance `fast` by n steps so the gap between `slow` and `fast` is exactly n
  for (let i: number = 0; i < n; i++) {
    fast = fast.next!;
  }

  // Move both pointers together until `fast` reaches the very last node
  while (fast.next !== null) {
    slow = slow.next!;
    fast = fast.next;
  }

  // `slow` is now right before the target node; skip over it
  slow.next = slow.next!.next;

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
  console.log("--- Running Tests for LeetCode 19: Remove Nth Node From End of List ---\n");

  console.log("Test 1:", JSON.stringify(toArray(removeNthFromEnd(fromArray([1, 2, 3, 4, 5]), 2))), "| Expected: [1,2,3,5]");
  console.log("Test 2:", JSON.stringify(toArray(removeNthFromEnd(fromArray([1]), 1))), "| Expected: []");
  console.log("Test 3:", JSON.stringify(toArray(removeNthFromEnd(fromArray([1, 2]), 1))), "| Expected: [1]");
  console.log("Test 4 (remove head):", JSON.stringify(toArray(removeNthFromEnd(fromArray([1, 2]), 2))), "| Expected: [2]");
}

runTests();
