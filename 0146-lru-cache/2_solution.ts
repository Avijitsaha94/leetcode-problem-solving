/**
 * 146. LRU Cache
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Brute Force - O(n) time per get/put, O(capacity) space):
 *    একটি সাধারণ অ্যারেতে `[key, value]` পেয়ার রাখি। প্রতিবার `get` বা `put`
 *    করলে অ্যারে স্ক্যান করে key খুঁজতে হবে এবং পাওয়া গেলে সেটিকে সরিয়ে অ্যারের
 *    সামনে বা শেষে আনতে হবে (O(n) শিফটিং খরচ)।
 *    সমস্যা (Bottleneck): ক্যাপাসিটি বড় হলে প্রতিটি অপারেশন O(n) সময় নেবে,
 *    অথচ আমাদের O(1) সময়ে `get` ও `put` করতে হবে।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - O(1) time for get & put, O(capacity) space):
 *    দুটো ডেটা স্ট্রাকচার একসাথে ব্যবহার করি:
 *    - Hash Map (`key -> DLLNode`): যেকোনো key-এর নোড সরাসরি O(1) সময়ে খুঁজে পেতে।
 *    - Doubly Linked List (`head <-> ... <-> tail`): কোনটি সবচেয়ে সম্প্রতি ব্যবহৃত
 *      (MRU = `head.next`) আর কোনটি সবচেয়ে পুরনো (LRU = `tail.prev`) তা ট্র্যাক করতে
 *      এবং যেকোনো নোডকে O(1) সময়ে মাঝখান থেকে খুলে সামনে বসাতে।
 *    *ডামি head ও tail নোড ব্যবহার করলে লিস্ট খালি থাকা বা ১টি নোড থাকার
 *     এজ-কেস আলাদাভাবে হ্যান্ডেল করতে হয় না!*
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run): capacity = 2
 *    - put(1, 1): List = [1]
 *    - put(2, 2): List = [2, 1] (2 সামনে কারণ নতুন)
 *    - get(1) -> 1: 1-কে সামনে আনি -> List = [1, 2]
 *    - put(3, 3): ক্যাপাসিটি পূর্ণ! tail.prev (2) বাদ দিই -> List = [3, 1]
 *    - get(2) -> -1 (কারণ 2 ইভিক্ট হয়ে গেছে)
 * ============================================================================
 */

// --- Optimal Solution (LeetCode-এ DLLNode এবং LRUCache ক্লাস দুটোই কপি-পেস্ট করবেন) ---
class DLLNode {
  key: number;
  value: number;
  prev: DLLNode | null = null;
  next: DLLNode | null = null;

  constructor(key: number = 0, value: number = 0) {
    // নোড ডিলিট করার সময় ম্যাপ থেকেও key মুছতে হয়, তাই নোডের ভেতর key রাখা জরুরি
    this.key = key;
    this.value = value;
  }
}

class LRUCache {
  private capacity: number;
  // key দিলে O(1) সময়ে সরাসরি লিস্টের নোডটি পাওয়ার জন্য Map
  private cache: Map<number, DLLNode>;
  // ডামি head ও tail: head.next হলো Most Recently Used, আর tail.prev হলো Least Recently Used
  private head: DLLNode;
  private tail: DLLNode;

  constructor(capacity: number) {
    this.capacity = capacity;
    this.cache = new Map<number, DLLNode>();
    this.head = new DLLNode();
    this.tail = new DLLNode();
    // শুরুতে head আর tail পরস্পরের সাথে যুক্ত থাকে, যাতে কখনো null চেক করতে না হয়
    this.head.next = this.tail;
    this.tail.prev = this.head;
  }

  // লিস্টের যেকোনো জায়গা থেকে একটি নোডকে O(1) সময়ে খুলে নেওয়ার হেল্পার
  private remove(node: DLLNode): void {
    const prevNode = node.prev!;
    const nextNode = node.next!;
    // আগের নোড আর পরের নোডকে সরাসরি জুড়ে দিলেই মাঝের node বাদ পড়ে যায়
    prevNode.next = nextNode;
    nextNode.prev = prevNode;
  }

  // একটি নোডকে সবচেয়ে নতুন (head-এর ঠিক পরে) হিসেবে O(1) সময়ে বসানোর হেল্পার
  private addToFront(node: DLLNode): void {
    // নতুন নোডের দুই পাশের লিংক আগে সেট করি, তারপর head ও আগের প্রথম নোডের লিংক বদলাই
    node.prev = this.head;
    node.next = this.head.next;
    this.head.next!.prev = node;
    this.head.next = node;
  }

  get(key: number): number {
    // ক্যাশে key না থাকলে -1 রিটার্ন করি
    if (!this.cache.has(key)) {
      return -1;
    }

    const node = this.cache.get(key)!;
    // যেহেতু এটি এখন ব্যবহার করা হলো, তাই একে পুরনো জায়গা থেকে তুলে সবার সামনে (MRU) আনি
    this.remove(node);
    this.addToFront(node);

    return node.value;
  }

  put(key: number, value: number): void {
    // যদি key আগে থেকেই থাকে, তবে নতুন নোড না বানিয়ে শুধু মান আপডেট করে সামনে নিয়ে আসি
    if (this.cache.has(key)) {
      const node = this.cache.get(key)!;
      node.value = value;
      this.remove(node);
      this.addToFront(node);
      return;
    }

    // নতুন key হলে নতুন নোড বানিয়ে ম্যাপে ও লিস্টের সামনে যোগ করি
    const newNode = new DLLNode(key, value);
    this.cache.set(key, newNode);
    this.addToFront(newNode);

    // ক্যাপাসিটি ছাড়িয়ে গেলে সবচেয়ে কম ব্যবহৃত নোডটি (tail.prev) লিস্ট ও ম্যাপ থেকে মুছে দিই
    if (this.cache.size > this.capacity) {
      const lruNode = this.tail.prev!;
      this.remove(lruNode);
      this.cache.delete(lruNode.key);
    }
  }
}

// ----------------- Zero-Import Test Runner -----------------
function assertEqual<T>(actual: T, expected: T, label: string): void {
  const a = JSON.stringify(actual);
  const e = JSON.stringify(expected);
  if (a !== e) {
    throw new Error(`FAIL [${label}]: got ${a}, expected ${e}`);
  }
  console.log(`PASS [${label}]: ${a}`);
}

function runTests(): void {
  console.log("--- LeetCode 146: LRU Cache ---\n");

  const lru = new LRUCache(2);
  lru.put(1, 1);
  lru.put(2, 2);
  assertEqual(lru.get(1), 1, "get(1) before eviction");
  lru.put(3, 3); // Evicts key 2
  assertEqual(lru.get(2), -1, "get(2) after evict");
  lru.put(4, 4); // Evicts key 1
  assertEqual(lru.get(1), -1, "get(1) after evict");
  assertEqual(lru.get(3), 3, "get(3)");
  assertEqual(lru.get(4), 4, "get(4)");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
