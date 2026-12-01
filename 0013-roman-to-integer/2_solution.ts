/**
 * 13. Roman to Integer
 * 
 * Algorithm: Hash Map Lookup + Lookahead Comparison
 * Time Complexity:  O(n) - Single pass through the string (n <= 15).
 * Space Complexity: O(1) - Fixed 7-entry lookup map.
 * 
 * @param s - Valid Roman numeral string
 * @returns Integer value of the Roman numeral
 */
function romanToInt(s: string): number {
  const romanMap: Record<string, number> = {
    I: 1,
    V: 5,
    X: 10,
    L: 50,
    C: 100,
    D: 500,
    M: 1000,
  };

  let total: number = 0;

  for (let i: number = 0; i < s.length; i++) {
    const current: number = romanMap[s[i]];
    const next: number = i + 1 < s.length ? romanMap[s[i + 1]] : 0;

    // If a smaller value precedes a larger value, subtract it; otherwise add it
    if (current < next) {
      total -= current;
    } else {
      total += current;
    }
  }

  return total;
}

// ----------------- Test Runner / Verification -----------------
function runTests(): void {
  console.log("--- Running Tests for LeetCode 13: Roman to Integer ---\n");

  // Test 1: Simple addition
  console.log('Test 1 ("III"):', romanToInt("III"), "| Expected: 3");

  // Test 2: Standard descending order
  console.log('Test 2 ("LVIII"):', romanToInt("LVIII"), "| Expected: 58");

  // Test 3: Multiple subtractive pairs
  console.log('Test 3 ("MCMXCIV"):', romanToInt("MCMXCIV"), "| Expected: 1994");

  // Test 4: Single subtractive pair
  console.log('Test 4 ("IX"):', romanToInt("IX"), "| Expected: 9");

  // Test 5: Maximum standard value
  console.log('Test 5 ("MMMCMXCIX"):', romanToInt("MMMCMXCIX"), "| Expected: 3999");
}

runTests();
