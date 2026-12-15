/**
 * 61. Rotate List
 * 
 * Algorithm: Circular Ring Connection & Break at (length - k)
 * Time Complexity:  O(n) - Two short passes (find length/tail, then find new tail).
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

function rotateRight(head: ListNode | null, k: number): ListNode | null {
  if (head === null || head.next === null || k === 0) return head;

  // Step 1: Compute list length and locate the current tail
  let length: number = 1;
  let tail: ListNode = head;
  while (tail.next !== null) {
    tail = tail.next;
    length++;
  }

  // Step 2: Normalize k (k can be up to 2 * 10^9)
  k = k % length;
  if (k === 0) return head;

  // Step 3: Temporarily form a circular ring
  tail.next = head;

  // Step 4: Move to the new tail at index (length - k - 1) and break the ring
  let newTail: ListNode = head;
  for (let i: number = 0; i < length - k - 1; i++) {
    newTail = newTail.next!;
  }

  const newHead: ListNode | null = newTail.next;
  newTail.next = null;

  return newHead;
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
  console.log("--- Running Tests for LeetCode 61: Rotate List ---\n");

  console.log("Test 1 (k = 2):", JSON.stringify(toArray(rotateRight(fromArray([1, 2, 3, 4, 5]), 2))), "| Expected: [4,5,1,2,3]");
  console.log("Test 2 (k = 4 > len):", JSON.stringify(toArray(rotateRight(fromArray([0, 1, 2]), 4))), "| Expected: [2,0,1]");
  console.log("Test 3 (k = 0):", JSON.stringify(toArray(rotateRight(fromArray([1, 2]), 0))), "| Expected: [1,2]");
  console.log("Test 4 (empty):", JSON.stringify(toArray(rotateRight(fromArray([]), 5))), "| Expected: []");
  console.log("Test 5 (k = exact multiple):", JSON.stringify(toArray(rotateRight(fromArray([1, 2, 3]), 6))), "| Expected: [1,2,3]");
}

runTests();
