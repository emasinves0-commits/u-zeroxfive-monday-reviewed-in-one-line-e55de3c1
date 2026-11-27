// Monday, Reviewed in One Line — entry program.
// Writes exactly one funny one-line review of the entrant's own Monday
// (<=200 characters) to $MAKEFUN_OUTPUT_DIR/entry.txt. Gate (RULES): UTF-8 text,
// 1-200 characters, not only white space.
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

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

function resolveOutputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR || "/output";
}

function selfTest(): void {
  if (ENTRY.length !== 157) {
    throw new Error(`self-test: entry must be exactly 157 characters, got ${ENTRY.length}`);
  }
  if (ENTRY !== ENTRY.trimEnd() || ENTRY.includes("\n")) {
    throw new Error("self-test: entry must have no trailing whitespace or newline");
  }
  const scratch = mkdtempSync(join(tmpdir(), "monday-reviewed-"));
  const outDir = join(scratch, "out");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  const back = readFileSync(join(outDir, "entry.txt"), "utf8");
  if (back !== ENTRY) {
    throw new Error("self-test: output-dir round-trip is not byte-identical");
  }
  console.log(
    "self-test: OK — entry is exactly 157 characters, no trailing newline, output-dir round-trip byte-identical",
  );
}

function main(): void {
  validateEntry(ENTRY);
  if (ENTRY !== ENTRY.trimEnd()) {
    throw new Error("entry must not end with whitespace");
  }
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
}

if (process.argv.includes("--self-test")) {
  selfTest();
  process.exit(0);
}

main();
