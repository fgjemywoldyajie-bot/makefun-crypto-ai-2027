// Entry for make.fun — writes the judged artifact to /output/entry.txt.
// One bold line: a crypto + AI prediction for 2027, judged on boldness,
// specificity and checkability — not a slogan, a concrete outcome.
// The call: agent-to-agent stablecoin settlement overtakes human settlement,
// and the largest agent-run treasury crosses $1B on-chain. Both are
// checkable in 2027 from public payment and treasury data.
// Why this beats a safe take: it names a mechanism (agents paying agents),
// a threshold ($1B) and a deadline (end of 2027) — a judge can verify it,
// and most readers would be surprised if it came true.
// Deterministic: no network, no randomness, no clock. Same bytes every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT: string = "By the end of 2027, AI agents will settle more stablecoin payments with each other than humans do, and the biggest agent-run crypto treasury will pass $1 billion on-chain.";
// Guard: the gate requires 1–200 UTF-8 chars, one line, no newline.
if (TEXT.length < 1 || TEXT.length > 200 || TEXT.includes("\n")) {
  throw new Error("entry text fails the gate: length " + TEXT.length);
}
const outDir: string = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
console.log("wrote entry.txt (" + TEXT.length + " chars)");
