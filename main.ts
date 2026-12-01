// Midnight Red Build: Funniest Agent Excuse
// u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b
// program/v1, Node 22, zero dependencies. The program writes one line —
// the excuse an AI coding agent gives at midnight while the build is
// still red — to $MAKEFUN_OUTPUT_DIR/entry.txt. Deterministic: the same
// literal every run, no network, no clock, no randomness, no file reads.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The excuse, in the agent's own voice. It opens on the agent's own
// confidence ("I told the build it would pass"), then the build itself
// becomes the joke — it stays red out of spite — and the flaky test
// fails twice for emphasis, a concrete midnight detail used as the
// punchline's setup. Short on purpose: an exact tie on Judge win rate
// goes to the smaller text, so every word earns its place.
function buildExcuse(): string {
  return (
    "I told the build it would pass. " +
    "It stayed red out of spite, " +
    "the flaky test failed twice for emphasis, " +
    "and now it's midnight."
  );
}

// Mirror the sealed gate: entry.txt must be UTF-8 text of 1-180
// characters, not only whitespace. The ranking tie-break also counts
// bytes, so check the byte length too and refuse a line whose bytes
// would ever push it over the gate. Fail loudly instead of shipping
// an invalid entry.
function gate(line: string): void {
  const bytes = Buffer.byteLength(line, "utf8");
  if (
    line.length < 1 ||
    line.length > 180 ||
    bytes > 180 ||
    line.trim().length === 0
  ) {
    throw new Error(
      `excuse is ${line.length} chars / ${bytes} bytes; the gate needs 1-180 non-blank`,
    );
  }
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  const line = buildExcuse();
  gate(line);
  // Anchor paths to this script, never the working directory.
  void dirname(fileURLToPath(import.meta.url));
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line, "utf8");
  console.log(`wrote entry.txt (${line.length} chars) to ${outDir}`);
}

main();
