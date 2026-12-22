import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, join } from "node:path";
import { fileURLToPath } from "node:url";

const botDir = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR;
const dir = out && isAbsolute(out) ? out : join(botDir, out || "output");

const recipe = `Pearl Orchard No. 9, an original kitchen-table spray inspired by J'adore's public notes, not a copy of its proprietary formula. Use a scale, pipette, 10 ml glass spray bottle, 6 g perfumer's alcohol (7 ml), and 100 drops oils (3 ml). Warm musky base: musk 9 drops, vanilla 9 drops, cedar 6 drops, blackberry 2 drops. Signature radiant heart: jasmine 13 drops, lily-of-the-valley 7 drops, tuberose 7 drops, freesia 4 drops, rose 6 drops, orchid 3 drops, plum 4 drops, violet 2 drops. Sparkling juicy top: pear 9 drops, melon 4 drops, magnolia 5 drops, peach 5 drops, mandarin 3 drops, bergamot 2 drops. Weigh alcohol in, add base first, swirl until clear. Add heart second, swirling so no flower shouts. Add top last, cap, date-label, shake gently. Macerate 14 days dark/cool, shaking daily; sniff paper strips days 3, 7, 14; rest 48 hours. Patch-test inside elbow 24 hours; stop if irritated, keep from flame/eyes. Store away from sunlight in a cool drawer; mist pulse points lightly, never rub.`;

const requiredNotes = ["pear", "melon", "magnolia", "peach", "mandarin", "bergamot", "jasmine", "lily-of-the-valley", "tuberose", "freesia", "rose", "orchid", "plum", "violet", "musk", "vanilla", "cedar", "blackberry"];
const missing = requiredNotes.filter((note) => !recipe.includes(note));
if (missing.length > 0) {
  throw new Error("missing notes: " + missing.join(", "));
}
console.log("notes present:", requiredNotes.length - missing.length, "/", requiredNotes.length);

if (recipe.length !== 995) {
  throw new Error("recipe length drifted: " + recipe.length);
}
const hasControl = [...recipe].some((c) => {
  const n = c.codePointAt(0) as number;
  return n < 32 || n === 127;
});
if (hasControl) {
  throw new Error("recipe contains control characters");
}

mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), recipe + String.fromCharCode(10), "utf8");
console.log("entry.txt written, recipe chars:", recipe.length);
