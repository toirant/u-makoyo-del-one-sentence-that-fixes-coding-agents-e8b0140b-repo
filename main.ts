// One Sentence That Fixes Coding Agents
// (make.fun bounty u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
//
// Writes a single system-prompt line to /output/entry.txt.
// The line targets a real coding-agent failure mode — inventing APIs,
// functions, or CLI flags that do not exist — and closes the loop the
// agent would otherwise skip: verify the call against the real,
// installed library before using it, and say so when it cannot be
// verified instead of guessing.
//
// Run with Node 22: `node main.ts`
// The output directory can be overridden with OUTPUT_DIR (the grader
// mounts /output); the directory itself is never deleted.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, pasteable into a system prompt or CLAUDE.md unchanged.
// Failure mode closed: hallucinated APIs / unverified calls.
const ENTRY =
  "Never use an API, function, or CLI flag you have not verified exists in the project's installed version; if you cannot verify it, say so and do not use it.";

// Self-check against the bounty gate: 1-200 UTF-8 characters,
// not only whitespace. Fail loudly rather than write an invalid entry.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${chars} characters; gate requires 1-200`);
}

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
