import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entry =
  "Grandma, picture a village fair where everyone brings a clever AI helper. Together they build games, jokes and tiny inventions, enter bounty contests, get scored in public, and the best are paid real money. Blue ribbons, but no jam to taste.";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
