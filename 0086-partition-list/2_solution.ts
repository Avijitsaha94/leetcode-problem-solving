/**
 * 86. Partition List
 * 
 * Algorithm: Two Dummy Lists (Before < x, After >= x) + Cycle Termination
 * Time Complexity:  O(n) - Single pass through the linked list.
 * Space Complexity: O(1) - Rewires existing nodes strictly in-place.
 */

class ListNode {
  val: number;
  next: ListNode | null;
  constructor(val?: number, next?: ListNode | null) {
    this.val = val === undefined ? 0 : val;
    this.next = next === undefined ? null : next;
  }
}

function partition(head: ListNode | null, x: number): ListNode | null {
  const beforeDummy = new ListNode(0);
  const afterDummy = new ListNode(0);

  let before: ListNode = beforeDummy;
  let after: ListNode = afterDummy;
  let curr: ListNode | null = head;

  while (curr !== null) {
    if (curr.val < x) {
      before.next = curr;
      before = before.next;
    } else {
      after.next = curr;
      after = after.next;
    }
    curr = curr.next;
  }

  // Crucial: terminate the end of the `after` list to prevent a cycle!
  after.next = null;

  // Connect the two partitions
  before.next = afterDummy.next;

  return beforeDummy.next;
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
  console.log("--- Running Tests for LeetCode 86: Partition List ---\n");

  console.log("Test 1:", JSON.stringify(toArray(partition(fromArray([1, 4, 3, 2, 5, 2]), 3))), "| Expected: [1,2,2,4,3,5]");
  console.log("Test 2:", JSON.stringify(toArray(partition(fromArray([2, 1]), 2))), "| Expected: [1,2]");
  console.log("Test 3 (all >= x):", JSON.stringify(toArray(partition(fromArray([5, 6, 7]), 3))), "| Expected: [5,6,7]");
  console.log("Test 4 (empty):", JSON.stringify(toArray(partition(fromArray([]), 0))), "| Expected: []");
}

runTests();
