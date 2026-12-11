import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// It Works on My Machine: One Line Excuse.
// Bounty brief: one line, at most 199 characters — the excuse a developer
// gives when the code runs fine locally and nowhere else.
//
// This program emits exactly that single line (plus a trailing newline) to
// entry.txt inside the output directory.

// The entry text: not an excuse, an indictment of the other machine.
const ENTRY =
  "It runs on my machine because my machine has standards; yours is a haunted toaster running legacy sins.";

// Write the entry to <entryDir>/entry.txt, creating the directory if needed.
const entryDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(entryDir, { recursive: true });
writeFileSync(join(entryDir, "entry.txt"), ENTRY + "\n", "utf8");
