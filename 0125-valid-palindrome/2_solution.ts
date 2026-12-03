/**
 * 125. Valid Palindrome
 * 
 * Algorithm: Opposite-End Two Pointers with ASCII Alphanumeric Filtering
 * Time Complexity:  O(n) - Single pass from both ends toward the middle.
 * Space Complexity: O(1) - Constant auxiliary space (no filtered string copy).
 * 
 * @param s - Input string containing printable ASCII characters
 * @returns true if alphanumeric characters form a palindrome, false otherwise
 */
function isPalindrome(s: string): boolean {
  function isAlphaNumeric(char: string): boolean {
    const code: number = char.charCodeAt(0);
    return (
      (code >= 48 && code <= 57) ||  // '0' - '9'
      (code >= 65 && code <= 90) ||  // 'A' - 'Z'
      (code >= 97 && code <= 122)    // 'a' - 'z'
    );
  }

  let left: number = 0;
  let right: number = s.length - 1;

  while (left < right) {
    // Skip non-alphanumeric characters from the left
    while (left < right && !isAlphaNumeric(s[left])) {
      left++;
    }

    // Skip non-alphanumeric characters from the right
    while (left < right && !isAlphaNumeric(s[right])) {
      right--;
    }

    // Compare characters case-insensitively
    if (s[left].toLowerCase() !== s[right].toLowerCase()) {
      return false;
    }

    left++;
    right--;
  }

  return true;
}

// ----------------- Test Runner / Verification -----------------
function runTests(): void {
  console.log("--- Running Tests for LeetCode 125: Valid Palindrome ---\n");

  // Test 1: Classic palindrome sentence
  console.log("Test 1:", isPalindrome("A man, a plan, a canal: Panama"), "| Expected: true");

  // Test 2: Not a palindrome
  console.log("Test 2:", isPalindrome("race a car"), "| Expected: false");

  // Test 3: Only spaces / punctuation
  console.log("Test 3:", isPalindrome(" "), "| Expected: true");

  // Test 4: Numbers and letters
  console.log("Test 4:", isPalindrome("0P"), "| Expected: false");

  // Test 5: Alphanumeric palindrome
  console.log("Test 5:", isPalindrome("1a2b2a1"), "| Expected: true");
}

runTests();
