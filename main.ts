import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My assistant set a 7 a.m. alarm, a backup alarm, and a reminder to stop asking it to set alarms.";

function assertGate(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`gate: line must be 1-140 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("gate: line must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("gate: line must be a single line with no newline");
  }
  if (line.endsWith("\n")) {
    throw new Error("gate: line must not end with a trailing newline");
  }
  const beats = ["alarm", "backup alarm", "reminder to stop asking"];
  for (const beat of beats) {
    if (!line.includes(beat)) {
      throw new Error(`gate: missing alarm beat "${beat}"`);
    }
  }
}

assertGate(LINE);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
