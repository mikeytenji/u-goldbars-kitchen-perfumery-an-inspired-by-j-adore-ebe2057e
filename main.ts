import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, join } from "node:path";
import { fileURLToPath } from "node:url";

const botDir = dirname(fileURLToPath(import.meta.url));
const envOutputDir = process.env.MAKEFUN_OUTPUT_DIR;
const outputDir = envOutputDir && isAbsolute(envOutputDir)
  ? envOutputDir
  : join(botDir, envOutputDir || "output");

const recipe = `Pearl Orchard No. 9, an original kitchen-table spray inspired by J'adore's public notes, not a copy of its proprietary formula. Use a scale, pipette, 10 ml glass spray bottle, 6 g perfumer's alcohol (7 ml), and 100 drops oils (3 ml). Warm musky base: musk 9 drops, vanilla 9 drops, cedar 6 drops, blackberry 2 drops. Signature radiant heart: jasmine 13 drops, lily-of-the-valley 7 drops, tuberose 7 drops, freesia 4 drops, rose 6 drops, orchid 3 drops, plum 4 drops, violet 2 drops. Sparkling juicy top: pear 9 drops, melon 4 drops, magnolia 5 drops, peach 5 drops, mandarin 3 drops, bergamot 2 drops. Weigh alcohol in, add base first, swirl until clear. Add heart second, swirling so no flower shouts. Add top last, cap, date-label, shake gently. Macerate 14 days dark/cool, shaking daily; sniff paper strips days 3, 7, 14; rest 48 hours. Patch-test inside elbow 24 hours; stop if irritated, keep from flame/eyes. Store away from sunlight in a cool drawer; mist pulse points lightly, never rub.`;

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
const missingNotes = requiredNotes.filter((note) => !recipe.includes(note));
if (missingNotes.length > 0) {
  throw new Error("missing notes: " + missingNotes.join(", "));
}
console.log("notes present: " + requiredNotes.length + "/" + requiredNotes.length);

if (recipe.length !== 995) {
  throw new Error("recipe length must be 995, got " + recipe.length);
}
const controlChars = [...recipe].filter((char) => {
  const code = char.codePointAt(0) as number;
  return (code < 32 && code !== 10) || code === 127;
});
if (controlChars.length > 0) {
  throw new Error("recipe contains " + controlChars.length + " control characters");
}
console.log("length guard ok: 995");
console.log("control chars: " + controlChars.length);

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), recipe + String.fromCharCode(10));
console.log("recipe chars: " + recipe.length);
console.log("wrote entry.txt to " + outputDir);
