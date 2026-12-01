/**
 * 12. Integer to Roman
 * 
 * Algorithm: Greedy Ordered Value-Symbol Table
 * Time Complexity:  O(1) - Bounded by fixed 13 entries and max num = 3999.
 * Space Complexity: O(1) - Fixed 13-pair lookup table.
 * 
 * @param num - Integer between 1 and 3999
 * @returns Roman numeral representation
 */
function intToRoman(num: number): string {
  // Ordered from largest to smallest, including the 6 subtractive forms
  const valueSymbols: [number, string][] = [
    [1000, "M"],
    [900, "CM"],
    [500, "D"],
    [400, "CD"],
    [100, "C"],
    [90, "XC"],
    [50, "L"],
    [40, "XL"],
    [10, "X"],
    [9, "IX"],
    [5, "V"],
    [4, "IV"],
    [1, "I"],
  ];

  let result: string = "";

  for (const [value, symbol] of valueSymbols) {
    if (num === 0) break;

    if (num >= value) {
      const count: number = Math.floor(num / value);
      result += symbol.repeat(count);
      num %= value;
    }
  }

  return result;
}

// ----------------- Test Runner / Verification -----------------
function runTests(): void {
  console.log("--- Running Tests for LeetCode 12: Integer to Roman ---\n");

  // Test 1: Standard large number with subtractive cases
  console.log("Test 1 (3749):", intToRoman(3749), '| Expected: "MMMDCCXLIX"');

  // Test 2: Simple additive number
  console.log("Test 2 (58):", intToRoman(58), '| Expected: "LVIII"');

  // Test 3: Multiple subtractive cases
  console.log("Test 3 (1994):", intToRoman(1994), '| Expected: "MCMXCIV"');

  // Test 4: Smallest value
  console.log("Test 4 (1):", intToRoman(1), '| Expected: "I"');

  // Test 5: Maximum valid value
  console.log("Test 5 (3999):", intToRoman(3999), '| Expected: "MMMCMXCIX"');
}

runTests();
