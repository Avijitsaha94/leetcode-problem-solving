/**
 * 82. Remove Duplicates from Sorted List II
 * 
 * Algorithm: Dummy Head + Predecessor Pointer Skipping All Duplicate Groups
 * Time Complexity:  O(n) - Single pass through the linked list.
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

function deleteDuplicates(head: ListNode | null): ListNode | null {
  const dummy = new ListNode(0, head);
  let prev: ListNode = dummy;
  let curr: ListNode | null = head;

  while (curr !== null) {
    // Detect start of a duplicate run
    if (curr.next !== null && curr.val === curr.next.val) {
      // Skip all nodes belonging to this duplicate value
      while (curr.next !== null && curr.val === curr.next.val) {
        curr = curr.next;
      }
      // Bypass the entire duplicate group; keep `prev` in place in case next group is also duplicate
      prev.next = curr.next;
    } else {
      // Current node is unique, so advance `prev`
      prev = prev.next!;
    }

    curr = curr.next;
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
  console.log("--- Running Tests for LeetCode 82: Remove Duplicates from Sorted List II ---\n");

  console.log("Test 1:", JSON.stringify(toArray(deleteDuplicates(fromArray([1, 2, 3, 3, 4, 4, 5])))), "| Expected: [1,2,5]");
  console.log("Test 2:", JSON.stringify(toArray(deleteDuplicates(fromArray([1, 1, 1, 2, 3])))), "| Expected: [2,3]");
  console.log("Test 3 (consecutive duplicate groups):", JSON.stringify(toArray(deleteDuplicates(fromArray([1, 1, 2, 2, 3])))), "| Expected: [3]");
  console.log("Test 4 (all duplicates):", JSON.stringify(toArray(deleteDuplicates(fromArray([1, 1, 2, 2])))), "| Expected: []");
  console.log("Test 5 (empty):", JSON.stringify(toArray(deleteDuplicates(fromArray([])))), "| Expected: []");
}

runTests();
