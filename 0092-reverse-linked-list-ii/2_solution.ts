/**
 * 92. Reverse Linked List II
 * 
 * Algorithm: Dummy Head + Single-Pass Head-Insertion Reversal
 * Time Complexity:  O(n) - Single pass up to position `right`.
 * Space Complexity: O(1) - Rewires pointers strictly in-place.
 */

class ListNode {
  val: number;
  next: ListNode | null;
  constructor(val?: number, next?: ListNode | null) {
    this.val = val === undefined ? 0 : val;
    this.next = next === undefined ? null : next;
  }
}

function reverseBetween(head: ListNode | null, left: number, right: number): ListNode | null {
  if (head === null || left === right) return head;

  const dummy = new ListNode(0, head);
  let prev: ListNode = dummy;

  // Step 1: Move `prev` to the node immediately before position `left`
  for (let i: number = 0; i < left - 1; i++) {
    prev = prev.next!;
  }

  // `curr` points to the node at position `left` (which becomes the tail of the reversed sublist)
  const curr: ListNode = prev.next!;

  // Step 2: Reverse (right - left) links by repeatedly moving `curr.next` right after `prev`
  for (let i: number = 0; i < right - left; i++) {
    const nextNode: ListNode = curr.next!;
    curr.next = nextNode.next;
    nextNode.next = prev.next;
    prev.next = nextNode;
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
  console.log("--- Running Tests for LeetCode 92: Reverse Linked List II ---\n");

  console.log("Test 1:", JSON.stringify(toArray(reverseBetween(fromArray([1, 2, 3, 4, 5]), 2, 4))), "| Expected: [1,4,3,2,5]");
  console.log("Test 2:", JSON.stringify(toArray(reverseBetween(fromArray([5]), 1, 1))), "| Expected: [5]");
  console.log("Test 3 (reverse from head):", JSON.stringify(toArray(reverseBetween(fromArray([1, 2, 3]), 1, 3))), "| Expected: [3,2,1]");
  console.log("Test 4 (reverse entire 2-node list):", JSON.stringify(toArray(reverseBetween(fromArray([3, 5]), 1, 2))), "| Expected: [5,3]");
}

runTests();
