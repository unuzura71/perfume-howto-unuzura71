// How to Make Madam Moiselle Perfume — make.fun entry.
// Writes one short DIY recipe (<= 280 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt
// (or /output when the variable is unset). No network, no input files.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE =
  "Madam Moiselle: stir 20ml perfume alcohol with 2 drops each orange, " +
  "mandarin, bergamot, orange blossom; add 2 drops Turkish rose, 2 jasmine, " +
  "1 ylang ylang, 1 mimosa; then 1 drop each patchouli, vanilla, vetiver, " +
  "tonka, opoponax, plus white musk. Rest dark 4 weeks. Patch-test.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Gate guard: the sealed scorer only accepts 1–280 characters.
if ([...RECIPE].length > 280) {
  throw new Error(`recipe is ${[...RECIPE].length} chars, over the 280-char gate`);
}
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
