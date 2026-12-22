import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, join } from "node:path";
import { fileURLToPath } from "node:url";

const botDir = dirname(fileURLToPath(import.meta.url));
const envOutputDir = process.env.MAKEFUN_OUTPUT_DIR;
const outputDir = envOutputDir
  ? isAbsolute(envOutputDir)
    ? envOutputDir
    : join(botDir, envOutputDir)
  : join(botDir, "output");

const recipe =
  "Golden Orchard Spray - an original DIY perfume inspired by J'adore's public notes, not a copy of its formula. For one 10 ml spray bottle, use 100 drops of fragrance oils in about 7 ml perfumer's alcohol. Base: musk 10, vanilla 6, cedar 5, blackberry 3. Heart: jasmine 9, lily-of-the-valley 7, tuberose 6, freesia 5, rose 5, plum 5, orchid 4, violet 3. Top: pear 8, peach 6, melon 5, magnolia 5, mandarin 4, bergamot 4. Add the base drops to the alcohol first and swirl, then stir in the heart, then the top last so the bright fruit stays fresh. Cap, shake gently, and macerate 14 days in a cool dark place, shaking once a day. Patch test one drop on your inner wrist and wait 24 hours before wearing; stop if it itches or reddens. A sunny pear-peach opening melts into a soft jasmine-rose heart and warm musky vanilla dry-down: balanced, wearable, beginner-friendly.";

const requiredNotes = [
  "pear",
  "melon",
  "magnolia",
  "peach",
  "mandarin",
  "bergamot",
  "jasmine",
  "lily-of-the-valley",
  "tuberose",
  "freesia",
  "rose",
  "orchid",
  "plum",
  "violet",
  "musk",
  "vanilla",
  "cedar",
  "blackberry",
];

const lowerRecipe = recipe.toLowerCase();
for (const note of requiredNotes) {
  if (!lowerRecipe.includes(note)) {
    throw new Error("Missing required note: " + note);
  }
}
if (recipe.length < 1 || recipe.length > 900) {
  throw new Error("Recipe length out of range: " + recipe.length);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), recipe + String.fromCharCode(10));
console.log("Wrote entry.txt (" + recipe.length + " chars) to " + outputDir);
