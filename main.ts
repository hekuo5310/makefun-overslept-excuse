// The Funniest Excuse You Overslept With — make.fun entry (u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7).
// Writes the entry text (89 characters, cap 120) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "I set five alarms; overnight they unionized, held a vote, and let me sleep in solidarity.";

if ([...ENTRY].length > 120) throw new Error("entry over 120 characters");
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), ENTRY, "utf8");
