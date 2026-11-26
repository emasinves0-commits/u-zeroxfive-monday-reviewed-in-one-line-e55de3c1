// Monday, Reviewed in One Line — entry program.
// Writes exactly one funny one-line review of the entrant's own Monday
// (<=200 characters) to /output/entry.txt. Gate (RULES): UTF-8 text,
// 1-200 characters, not only white space.
import { mkdirSync, writeFileSync } from "node:fs";

const MAX_CHARS = 200;

const ENTRY =
  "Monday arrived broken: Friday's deploy is still rolling back, the log file lists me as the root cause, and support doesn't clock in until Tuesday. No refund.";

function validateEntry(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${text.length}`);
  }
  if (!/\S/.test(text)) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be exactly one line");
  }
}

function main(): void {
  validateEntry(ENTRY);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
}

main();
