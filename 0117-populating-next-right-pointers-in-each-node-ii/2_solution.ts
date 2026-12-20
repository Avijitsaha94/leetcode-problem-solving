/**
 * 117. Populating Next Right Pointers in Each Node II
 * 
 * Algorithm: Level-by-Level Linked List Traversal using Dummy Head
 * Time Complexity:  O(n) - Visits every node in the tree exactly once.
 * Space Complexity: O(1) - No Queue or recursion stack; reuses `.next` pointers.
 */

class _Node {
  val: number;
  left: _Node | null;
  right: _Node | null;
  next: _Node | null;

  constructor(val?: number, left?: _Node | null, right?: _Node | null, next?: _Node | null) {
    this.val = val === undefined ? 0 : val;
    this.left = left === undefined ? null : left;
    this.right = right === undefined ? null : right;
    this.next = next === undefined ? null : next;
  }
}

function connect(root: _Node | null): _Node | null {
  let levelStart: _Node | null = root;

  while (levelStart != null) {
    // Dummy head to stitch together the next level as a singly linked list
    const dummy = new _Node(0);
    let tail: _Node = dummy;
    let curr: _Node | null = levelStart;

    while (curr != null) {
      if (curr.left != null) {
        tail.next = curr.left;
        tail = tail.next;
      }
      if (curr.right != null) {
        tail.next = curr.right;
        tail = tail.next;
      }
      curr = curr.next;
    }

    // Advance to the leftmost node of the newly connected next level (null or undefined stops loop)
    levelStart = dummy.next ?? null;
  }

  return root;
}

// ----------------- Test Runner / Verification -----------------
function serializeNextLevels(root: _Node | null): (number | string)[] {
  const res: (number | string)[] = [];
  let levelStart: _Node | null = root;

  while (levelStart !== null) {
    let curr: _Node | null = levelStart;
    let nextLevel: _Node | null = null;

    while (curr !== null) {
      res.push(curr.val);
      if (!nextLevel) {
        nextLevel = curr.left ?? curr.right;
      }
      curr = curr.next;
    }
    res.push("#");
    levelStart = nextLevel;
  }

  return res;
}

function runTests(): void {
  console.log("--- Running Tests for LeetCode 117: Populating Next Right Pointers II ---\n");

  // Test 1: [1, 2, 3, 4, 5, null, 7]
  const t1 = new _Node(
    1,
    new _Node(2, new _Node(4), new _Node(5)),
    new _Node(3, null, new _Node(7))
  );
  connect(t1);
  console.log("Test 1:", JSON.stringify(serializeNextLevels(t1)), '| Expected: [1,"#",2,3,"#",4,5,7,"#"]');

  // Test 2: Empty tree
  console.log("Test 2 (null):", connect(null), "| Expected: null");
}

runTests();
