/**
 * 6. Zigzag Conversion
 * 
 * Algorithm: Row-by-Row Simulation with Direction Flip (Ping-Pong Pattern)
 * Time Complexity:  O(n) - Single pass over all characters in s.
 * Space Complexity: O(n) - Stores characters across numRows row buffers.
 * 
 * @param s       - Input string
 * @param numRows - Number of zigzag rows
 * @returns Converted string read row by row
 */
function convert(s: string, numRows: number): string {
  // Edge case: If only 1 row or string fits in a single vertical column, no zigzag occurs
  if (numRows === 1 || numRows >= s.length) {
    return s;
  }

  const rows: string[] = new Array(numRows).fill("");
  let currentRow: number = 0;
  let goingDown: boolean = false;

  for (const char of s) {
    rows[currentRow] += char;

    // Flip direction when reaching the top row or bottom row
    if (currentRow === 0 || currentRow === numRows - 1) {
      goingDown = !goingDown;
    }

    currentRow += goingDown ? 1 : -1;
  }

  return rows.join("");
}

// ----------------- Test Runner / Verification -----------------
function runTests(): void {
  console.log("--- Running Tests for LeetCode 6: Zigzag Conversion ---\n");

  // Test 1: 3 rows
  console.log('Test 1 ("PAYPALISHIRING", 3):', JSON.stringify(convert("PAYPALISHIRING", 3)), '| Expected: "PAHNAPLSIIGYIR"');

  // Test 2: 4 rows
  console.log('Test 2 ("PAYPALISHIRING", 4):', JSON.stringify(convert("PAYPALISHIRING", 4)), '| Expected: "PINALSIGYAHRPI"');

  // Test 3: Single character
  console.log('Test 3 ("A", 1):', JSON.stringify(convert("A", 1)), '| Expected: "A"');

  // Test 4: numRows === 1 with longer string
  console.log('Test 4 ("ABCD", 1):', JSON.stringify(convert("ABCD", 1)), '| Expected: "ABCD"');

  // Test 5: numRows >= s.length
  console.log('Test 5 ("ABC", 5):', JSON.stringify(convert("ABC", 5)), '| Expected: "ABC"');
}

runTests();
