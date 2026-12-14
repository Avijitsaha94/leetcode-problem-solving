/**
 * 21. Merge Two Sorted Lists
 * 
 * Algorithm: Dummy Head + Iterative Pointer Splicing
 * Time Complexity:  O(m + n) - Traverses each node at most once.
 * Space Complexity: O(1)     - Splices existing nodes in-place without allocating new nodes.
 */

class ListNode {
  val: number;
  next: ListNode | null;
  constructor(val?: number, next?: ListNode | null) {
    this.val = val === undefined ? 0 : val;
    this.next = next === undefined ? null : next;
  }
}

function mergeTwoLists(list1: ListNode | null, list2: ListNode | null): ListNode | null {
  const dummy = new ListNode(0);
  let current: ListNode = dummy;

  // Compare heads of both lists and attach the smaller node
  while (list1 !== null && list2 !== null) {
    if (list1.val <= list2.val) {
      current.next = list1;
      list1 = list1.next;
    } else {
      current.next = list2;
      list2 = list2.next;
    }
    current = current.next;
  }

  // Attach any remaining tail from whichever list is not yet exhausted
  current.next = list1 !== null ? list1 : list2;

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
  console.log("--- Running Tests for LeetCode 21: Merge Two Sorted Lists ---\n");

  console.log("Test 1:", JSON.stringify(toArray(mergeTwoLists(fromArray([1, 2, 4]), fromArray([1, 3, 4])))), "| Expected: [1,1,2,3,4,4]");
  console.log("Test 2:", JSON.stringify(toArray(mergeTwoLists(fromArray([]), fromArray([])))), "| Expected: []");
  console.log("Test 3:", JSON.stringify(toArray(mergeTwoLists(fromArray([]), fromArray([0])))), "| Expected: [0]");
  console.log("Test 4:", JSON.stringify(toArray(mergeTwoLists(fromArray([1, 2, 3]), fromArray([4, 5])))), "| Expected: [1,2,3,4,5]");
}

runTests();
