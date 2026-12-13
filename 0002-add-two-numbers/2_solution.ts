/**
 * 2. Add Two Numbers
 * 
 * Algorithm: Dummy Head + Elementary Digit-by-Digit Addition with Carry
 * Time Complexity:  O(max(m, n)) - Single pass through both linked lists.
 * Space Complexity: O(max(m, n)) - Output linked list length is at most max(m, n) + 1.
 */

class ListNode {
  val: number;
  next: ListNode | null;
  constructor(val?: number, next?: ListNode | null) {
    this.val = val === undefined ? 0 : val;
    this.next = next === undefined ? null : next;
  }
}

function addTwoNumbers(l1: ListNode | null, l2: ListNode | null): ListNode | null {
  const dummy = new ListNode(0);
  let current: ListNode = dummy;
  let carry: number = 0;

  // Continue while either list has nodes OR a final carry remains
  while (l1 !== null || l2 !== null || carry > 0) {
    const val1: number = l1 ? l1.val : 0;
    const val2: number = l2 ? l2.val : 0;
    const sum: number = val1 + val2 + carry;

    carry = Math.floor(sum / 10);
    current.next = new ListNode(sum % 10);
    current = current.next;

    if (l1) l1 = l1.next;
    if (l2) l2 = l2.next;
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
  console.log("--- Running Tests for LeetCode 2: Add Two Numbers ---\n");

  console.log("Test 1:", JSON.stringify(toArray(addTwoNumbers(fromArray([2, 4, 3]), fromArray([5, 6, 4])))), "| Expected: [7,0,8]");
  console.log("Test 2:", JSON.stringify(toArray(addTwoNumbers(fromArray([0]), fromArray([0])))), "| Expected: [0]");
  console.log(
    "Test 3:",
    JSON.stringify(toArray(addTwoNumbers(fromArray([9, 9, 9, 9, 9, 9, 9]), fromArray([9, 9, 9, 9])))),
    "| Expected: [8,9,9,9,0,0,0,1]"
  );
  console.log("Test 4 (final carry):", JSON.stringify(toArray(addTwoNumbers(fromArray([9, 9]), fromArray([1])))), "| Expected: [0,0,1]");
}

runTests();
