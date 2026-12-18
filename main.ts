import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "Sorry boss, two hours late — woke 10:47, toothpaste on tie, one shoe missing. Sticky note says 'future you handles it.' He's panicking.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
