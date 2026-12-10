/**
 * 71. Simplify Path
 * 
 * Algorithm: Stack (Split by '/' + Directory Navigation)
 * Time Complexity:  O(n) - Splitting and single pass over path segments.
 * Space Complexity: O(n) - Stores split parts and active directory stack.
 * 
 * @param path - Absolute Unix-style file path
 * @returns Simplified canonical path
 */
function simplifyPath(path: string): string {
  const stack: string[] = [];
  const parts: string[] = path.split("/");

  for (const part of parts) {
    // Ignore empty segments (from '//' or leading/trailing '/') and current directory '.'
    if (part === "" || part === ".") {
      continue;
    }

    if (part === "..") {
      // Go up one directory if not already at root
      if (stack.length > 0) {
        stack.pop();
      }
    } else {
      // Valid directory or file name (including '...' or '..hidden')
      stack.push(part);
    }
  }

  return "/" + stack.join("/");
}

// ----------------- Test Runner / Verification -----------------
function runTests(): void {
  console.log("--- Running Tests for LeetCode 71: Simplify Path ---\n");

  console.log('Test 1 ("/home/"):', JSON.stringify(simplifyPath("/home/")), '| Expected: "/home"');
  console.log('Test 2 ("/home//foo/"):', JSON.stringify(simplifyPath("/home//foo/")), '| Expected: "/home/foo"');
  console.log('Test 3 ("/home/user/Documents/../Pictures"):', JSON.stringify(simplifyPath("/home/user/Documents/../Pictures")), '| Expected: "/home/user/Pictures"');
  console.log('Test 4 ("/../"):', JSON.stringify(simplifyPath("/../")), '| Expected: "/"');
  console.log('Test 5 ("/.../a/../b/c/../d/./"):', JSON.stringify(simplifyPath("/.../a/../b/c/../d/./")), '| Expected: "/.../b/d"');
}

runTests();
