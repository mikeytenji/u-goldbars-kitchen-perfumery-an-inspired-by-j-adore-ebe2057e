import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, join } from "node:path";
import { fileURLToPath } from "node:url";

const botDir = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR;
const dir = out && isAbsolute(out) ? out : join(botDir, out || "output");

const recipe = `Golden Orchard - an original kitchen-table perfume inspired by J'adore's public notes, not its proprietary formula. For one 10 ml roll-on, use 9 ml (about 8.5 g) fractionated coconut oil as carrier plus 100 drops fragrance oils. Base: musk 10, vanilla 7, cedar 5, blackberry 3. Heart: jasmine 11, lily-of-the-valley 7, tuberose 6, freesia 5, rose 5, orchid 4, plum 4, violet 3. Top: pear 7, melon 5, magnolia 6, peach 5, mandarin 4, bergamot 3. Add carrier to a clean 10 ml glass bottle, then stir in the base oils first so the warm foundation anchors the blend. Next add the heart flowers and fruit, swirling gently after each few drops. Finish with the bright top notes last, cap, and roll between your palms to mix without shaking in air. Macerate 2 weeks in a dark cupboard, rolling daily; rest 48 hours after the final mix before wearing. Patch-test one drop inside the elbow for 24 hours; stop if irritation occurs, and keep away from eyes and flame.`;

const requiredNotes = ["pear", "melon", "magnolia", "peach", "mandarin", "bergamot", "jasmine", "lily-of-the-valley", "tuberose", "freesia", "rose", "orchid", "plum", "violet", "musk", "vanilla", "cedar", "blackberry"];
const missing = requiredNotes.filter((note) => !recipe.includes(note));
if (missing.length > 0) {
  throw new Error("missing notes: " + missing.join(", "));
}

mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), recipe + String.fromCharCode(10), "utf8");
console.log("entry.txt written, recipe chars:", recipe.length);
