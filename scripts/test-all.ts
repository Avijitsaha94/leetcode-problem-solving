/**
 * Automated Test Runner for All LeetCode Solutions
 *
 * Discovers every NNNN-* problem directory, runs its 2_solution.ts using Node.js,
 * and exits with non-zero code if any solution fails.
 */
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const rootDir: string = process.cwd();

const problemDirs: string[] = fs
  .readdirSync(rootDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && /^\d{4}-/.test(entry.name))
  .map((entry) => entry.name)
  .sort();

let passed: number = 0;
let failed: number = 0;
const failures: { dir: string; output: string }[] = [];

console.log(`Running tests for ${problemDirs.length} LeetCode solutions...\n`);

for (const dir of problemDirs) {
  const solutionPath: string = path.join(rootDir, dir, "2_solution.ts");
  if (!fs.existsSync(solutionPath)) {
    continue;
  }

  const result = spawnSync(process.execPath, [solutionPath], {
    encoding: "utf-8",
    stdio: "pipe",
  });

  if (result.status === 0) {
    passed++;
    console.log(`PASS  ${dir}`);
  } else {
    failed++;
    const combinedOutput: string = `${result.stdout ?? ""}\n${result.stderr ?? ""}`.trim();
    failures.push({ dir, output: combinedOutput });
    console.log(`FAIL  ${dir}`);
  }
}

console.log(`\n========================================`);
console.log(`Summary: ${passed} passed, ${failed} failed (Total: ${passed + failed})`);
console.log(`========================================`);

if (failures.length > 0) {
  console.log("\nFailure Details:");
  for (const item of failures) {
    console.log(`\n--- ${item.dir} ---`);
    console.log(item.output);
  }
  process.exit(1);
}
