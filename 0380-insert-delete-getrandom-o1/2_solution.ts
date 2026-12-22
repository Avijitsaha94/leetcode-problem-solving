/**
 * 380. Insert Delete GetRandom O(1)
 *
 * ============================================================================
 * চিন্তা করার ধাপ (Brute Force -> Optimal)
 * ============================================================================
 * ১. সাধারণ চিন্তা (Naive Alternatives):
 *    - শুধু Array ব্যবহার করলে: `getRandom()` O(1), কিন্তু `insert`/`remove`-এ মান
 *      খুঁজতে ও মাঝখান থেকে সরাতে O(n) সময় লাগে।
 *    - শুধু Hash Set ব্যবহার করলে: `insert`/`remove` O(1), কিন্তু সমান সম্ভাবনায়
 *      `getRandom()` করতে গেলে সেট থেকে অ্যারে বানাতে O(n) সময় লাগে।
 *    সমস্যা (Bottleneck): এক ডেটা স্ট্রাকচারে ৩টি কাজই O(1)-এ পাওয়া যায় না।
 *
 * ২. স্মার্ট আইডিয়া (Optimal Insight - Average O(1) for all ops, O(n) space):
 *    Array (`list`) এবং Hash Map (`map`: `val -> index`) একসাথে ব্যবহার করি!
 *    - `insert`: অ্যারের শেষে বসাই (O(1)) এবং ম্যাপে ইনডেক্স রাখি।
 *    - `getRandom`: র‍্যান্ডম ইনডেক্স তুলে `list[rand]` দিই (O(1))।
 *    - `remove`: মাঝখান থেকে মুছলে বাকি উপাদান সরাতে O(n) লাগত! তাই মুছে ফেলার
 *      উপাদানের জায়গায় অ্যারের **শেষ উপাদানটি** এনে বসাই (Swap with Last), ম্যাপে
 *      তার ইনডেক্স আপডেট করি, আর `pop()` করে দিই (O(1))!
 *
 * ৩. ইনলাইন ড্রাই-রান (Inline Dry Run):
 *    - insert(10): list=[10], map={10:0}
 *    - insert(20): list=[10, 20], map={10:0, 20:1}
 *    - remove(10): indexToRemove=0, last=20 -> list[0]=20, map.set(20, 0)
 *                  -> pop() -> list=[20], map.delete(10) -> map={20:0}
 * ============================================================================
 */

// --- Optimal Solution (LeetCode-এ এই ক্লাসটি কপি-পেস্ট করবেন) ---
class RandomizedSet {
  // ইনডেক্স দিয়ে O(1) সময়ে র‍্যান্ডম উপাদান তোলার জন্য ডায়নামিক অ্যারে
  private list: number[];
  // কোন মান অ্যারের কোন ইনডেক্সে আছে তা O(1)-এ জানার জন্য ম্যাপ (val -> index)
  private map: Map<number, number>;

  constructor() {
    this.list = [];
    this.map = new Map<number, number>();
  }

  insert(val: number): boolean {
    // আগে থেকেই থাকলে ডুপ্লিকেট যোগ করা যাবে না
    if (this.map.has(val)) {
      return false;
    }

    // নতুন উপাদান অ্যারের একদম শেষে বসবে, তাই বর্তমান দৈর্ঘ্যই হবে তার ইনডেক্স
    this.map.set(val, this.list.length);
    this.list.push(val);
    return true;
  }

  remove(val: number): boolean {
    // মানটি সেটে না থাকলে মোছার কিছু নেই
    if (!this.map.has(val)) {
      return false;
    }

    // যে ইনডেক্সের মানটি মুছব তা ম্যাপ থেকে বের করি, এবং অ্যারের শেষ মানটি নিই
    const indexToRemove: number = this.map.get(val)!;
    const lastElement: number = this.list[this.list.length - 1];

    // O(1) Deletion-এর মূল কৌশল: মাঝখানে ফাঁকা না রেখে শেষ মানটিকে ওই জায়গায় বসাই।
    // নোট: val নিজেই শেষ মান হলেও এই দুটি লাইন নিরাপদ, কারণ এরপরই map.delete(val) চলছে।
    this.list[indexToRemove] = lastElement;
    this.map.set(lastElement, indexToRemove);

    // শেষ ঘরটি পপ করি এবং ম্যাপ থেকে পুরনো মানটি মুছে দিই
    this.list.pop();
    this.map.delete(val);

    return true;
  }

  getRandom(): number {
    // 0 থেকে list.length - 1 পর্যন্ত সমান সম্ভাবনার একটি র‍্যান্ডম ইনডেক্স নিই
    const randomIndex: number = Math.floor(Math.random() * this.list.length);
    return this.list[randomIndex];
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
  console.log("--- Running Tests for LeetCode 380: Insert Delete GetRandom O(1) ---\n");

  const set = new RandomizedSet();
  assertEqual(set.insert(1), true, "Insert 1");
  assertEqual(set.remove(2), false, "Remove non-existent 2");
  assertEqual(set.insert(2), true, "Insert 2");

  const rand1 = set.getRandom();
  assertEqual(rand1 === 1 || rand1 === 2, true, "GetRandom returns 1 or 2");

  assertEqual(set.remove(1), true, "Remove 1");
  assertEqual(set.insert(2), false, "Insert duplicate 2");
  assertEqual(set.getRandom(), 2, "GetRandom must be 2");
}

runTests();

export {}; // ???????? ????? TypeScript ????? ?????? ????, ???? ???? ?????? ???? ??? ????????? ?? ??
