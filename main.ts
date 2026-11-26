// Texts From Your Future Self.
// One funny text message your future self sends back to you.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a text from your future self about the time machine.
const ENTRY =
  "It's you from 2050. The time machine works, but it only sends texts, and it only ever says one thing: floss. That's it. That's the whole message. Floss.";

// The gate: 1 to 200 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails the gate: ${ENTRY.length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the file holds exactly the entry text.
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
