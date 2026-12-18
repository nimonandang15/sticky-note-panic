import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "Sorry boss, two hours late — woke 10:47, one shoe missing, toothpaste on tie. Sticky note swore 'future you has this.' He does not.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
