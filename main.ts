import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised pitch: sharper hook, a concrete luxury detail (tiny umbrella),
// and a payoff that flatters the penguin's home. Original, one line,
// 1-199 characters per the gate.
const LINE =
  "Penguin, you've spent your life eating free snow — but this ice is hand-chipped, small-batch, and comes with a tiny umbrella, so your igloo finally has a signature drink.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
