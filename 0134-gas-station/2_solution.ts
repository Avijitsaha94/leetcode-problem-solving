/**
 * 134. Gas Station
 * 
 * Algorithm: Greedy Single-Pass with Tank Reset
 * Time Complexity:  O(n) - Single pass through the arrays.
 * Space Complexity: O(1) - Constant auxiliary space.
 * 
 * @param gas  - Gas available at each station
 * @param cost - Cost of gas to travel to the next station
 * @returns Starting station index, or -1 if impossible
 */
function canCompleteCircuit(gas: number[], cost: number[]): number {
  let totalTank: number = 0;
  let currentTank: number = 0;
  let startIndex: number = 0;

  for (let i: number = 0; i < gas.length; i++) {
    const netGain: number = gas[i] - cost[i];
    totalTank += netGain;
    currentTank += netGain;

    // If current tank falls below zero, we cannot reach the next station from current startIndex
    if (currentTank < 0) {
      // Pick the next station as the new candidate starting station
      startIndex = i + 1;
      // Reset current tank for the new journey
      currentTank = 0;
    }
  }

  // If total gas >= total cost, a solution is mathematically guaranteed to exist
  return totalTank >= 0 ? startIndex : -1;
}

// ----------------- Test Runner / Verification -----------------
function runTests(): void {
  console.log("--- Running Tests for LeetCode 134: Gas Station ---\n");

  // Test 1: Standard circular route
  const gas1 = [1, 2, 3, 4, 5];
  const cost1 = [3, 4, 5, 1, 2];
  console.log("Test 1 Result:", canCompleteCircuit(gas1, cost1), "| Expected: 3");

  // Test 2: Impossible route
  const gas2 = [2, 3, 4];
  const cost2 = [3, 4, 3];
  console.log("Test 2 Result:", canCompleteCircuit(gas2, cost2), "| Expected: -1");

  // Test 3: Single station with enough gas
  const gas3 = [5];
  const cost3 = [4];
  console.log("Test 3 Result:", canCompleteCircuit(gas3, cost3), "| Expected: 0");

  // Test 4: Single station with not enough gas
  const gas4 = [2];
  const cost4 = [3];
  console.log("Test 4 Result:", canCompleteCircuit(gas4, cost4), "| Expected: -1");

  // Test 5: Exact gas and cost
  const gas5 = [3, 1, 1];
  const cost5 = [1, 2, 2];
  console.log("Test 5 Result:", canCompleteCircuit(gas5, cost5), "| Expected: 0");
}

runTests();
