/**
 * 146. LRU Cache
 * 
 * Algorithm: Hash Map + Doubly Linked List with Head/Tail Sentinel Nodes
 * Time Complexity:  O(1) average for both `get` and `put`.
 * Space Complexity: O(capacity) - Stores at most `capacity` key-node pairs.
 */

class DLLNode {
  key: number;
  value: number;
  prev: DLLNode | null = null;
  next: DLLNode | null = null;

  constructor(key: number = 0, value: number = 0) {
    this.key = key;
    this.value = value;
  }
}

class LRUCache {
  private capacity: number;
  private cache: Map<number, DLLNode>;
  private head: DLLNode; // Dummy MRU boundary (head.next = Most Recently Used)
  private tail: DLLNode; // Dummy LRU boundary (tail.prev = Least Recently Used)

  constructor(capacity: number) {
    this.capacity = capacity;
    this.cache = new Map<number, DLLNode>();
    this.head = new DLLNode();
    this.tail = new DLLNode();
    this.head.next = this.tail;
    this.tail.prev = this.head;
  }

  private remove(node: DLLNode): void {
    const prevNode = node.prev!;
    const nextNode = node.next!;
    prevNode.next = nextNode;
    nextNode.prev = prevNode;
  }

  private addToFront(node: DLLNode): void {
    node.prev = this.head;
    node.next = this.head.next;
    this.head.next!.prev = node;
    this.head.next = node;
  }

  get(key: number): number {
    if (!this.cache.has(key)) {
      return -1;
    }

    const node = this.cache.get(key)!;
    // Mark as most recently used by moving to front
    this.remove(node);
    this.addToFront(node);

    return node.value;
  }

  put(key: number, value: number): void {
    if (this.cache.has(key)) {
      const node = this.cache.get(key)!;
      node.value = value;
      this.remove(node);
      this.addToFront(node);
      return;
    }

    const newNode = new DLLNode(key, value);
    this.cache.set(key, newNode);
    this.addToFront(newNode);

    // Evict the least recently used node if capacity is exceeded
    if (this.cache.size > this.capacity) {
      const lruNode = this.tail.prev!;
      this.remove(lruNode);
      this.cache.delete(lruNode.key);
    }
  }
}

// ----------------- Test Runner / Verification -----------------
function runTests(): void {
  console.log("--- Running Tests for LeetCode 146: LRU Cache ---\n");

  const lru = new LRUCache(2);
  lru.put(1, 1);
  lru.put(2, 2);
  console.log("get(1):", lru.get(1), "| Expected: 1");
  lru.put(3, 3); // Evicts key 2
  console.log("get(2) after evict:", lru.get(2), "| Expected: -1");
  lru.put(4, 4); // Evicts key 1
  console.log("get(1) after evict:", lru.get(1), "| Expected: -1");
  console.log("get(3):", lru.get(3), "| Expected: 3");
  console.log("get(4):", lru.get(4), "| Expected: 4");
}

runTests();
