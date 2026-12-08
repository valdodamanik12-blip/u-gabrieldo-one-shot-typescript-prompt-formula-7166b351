// One-Shot TypeScript Prompt Formula — make.fun entry
// u-gabrieldo-one-shot-typescript-prompt-formula-7166b351
//
// Writes the reusable prompt formula a developer pastes to an AI coding
// agent to ship a clean, zero-bug TypeScript app in a single pass.
// Output: a single UTF-8 text, 1-1000 characters, at $MAKEFUN_OUTPUT_DIR/entry.txt
// (or /output/entry.txt when the variable is unset).
// Deterministic, no network, no input files, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA = `You are a senior TypeScript engineer. Build [APP] — [ONE-LINE GOAL] for [USERS] — in [STACK], in one pass.
Non-negotiable: strict mode; no \`any\`, \`as any\`, \`@ts-ignore\`, \`@ts-expect-error\`, or eslint-disable; every function and return typed; every error handled explicitly (typed errors, no silent catch, no TODOs, no stubs).
Deliver [FEATURES]: each with unit tests for every branch and edge case, plus one end-to-end happy-path check.
Scale it: [SMALL] one module + tests; [LARGE] one folder per feature, one test file per module, same gates.
Before calling it done, run \`npm run build\`, \`npm run lint\`, \`npm test\` — all must pass; fix, never waive. Then verify live: run the app, list every requirement as PASS/FAIL with the command that proves it, and paste the passing output of all three commands as proof.
Ship only when all gates pass, every requirement is PASS, and zero known bugs remain. If anything cannot be verified, say so — never claim done.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const text = FORMULA + "\n";
if (text.length < 1 || text.length > 1000) {
  throw new Error(`entry length ${text.length} is outside the 1-1000 character gate`);
}
if (!text.trim()) throw new Error("entry must not be only whitespace");
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote entry.txt (${text.length} chars) to ${outDir}`);
