#!/usr/bin/env node
/**
 * Fails production builds if comparison content still contains TODO_VERIFY.
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const target = join(root, "src/content/best-commercial-cleaning-software.ts");
const text = readFileSync(target, "utf8");

// Match data values only (quoted), not explanatory comments.
if (/"TODO_VERIFY"/.test(text) || /'TODO_VERIFY'/.test(text) || /`TODO_VERIFY`/.test(text)) {
  console.error(
    `[check-no-todo-verify] Found TODO_VERIFY data value in ${target}. Replace unknowns with verified facts before shipping.`
  );
  process.exit(1);
}

console.log("[check-no-todo-verify] OK — no TODO_VERIFY markers.");
