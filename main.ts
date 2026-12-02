// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";

// One Pack, One Seriously Upgraded Bowl: one complete recipe text
// (1-1000 characters) written to /output/entry.txt for the sealed
// gate scorer. Stdout alone is not scored, so the file write below
// is the actual entry.
const MAX_CHARS = 1000;
const MIN_CHARS = 1;

const lines = [
  "Brown-Butter Miso Noodles, Jammy Egg (1 pack)",
  "NEED: 1 pack instant noodles (85g)+seasoning; boost: 400ml water, 18g miso, 1 tsp soy sauce, 1/2 tsp sugar, 15ml lime juice; protein: 1 egg, 60g chicken (80g tofu); veg: 80g bok choy, 1 spring onion; toppings: 15g butter, 2 garlic sliced, 1 tsp chilli crisp, 1 tsp sesame.",
  "COOK: 1) Boil egg 6m30s; cool 2 min, peel. 2) Medium heat: butter 90s to amber; garlic 45s to gold, lift out. 3) High heat: boil 400ml water; noodles+bok choy stems 2 min, leaves 30s; drain, keep 120ml. 4) Low heat: whisk kept water+miso+half seasoning+soy+sugar+lime; toss noodles+chicken 30s, glossy. 5) Bowl: halved egg on top, garlic, chilli crisp, sesame, onion.",
  "VARIATIONS: A Peanut: miso out, 1 tbsp peanut butter+1 tsp vinegar in. B Tomato-chilli: fry 80g cherry tomatoes 2 min in butter, more chilli crisp.",
  "TIPS: 1) Undercook noodles 30s; they finish in sauce, not soggy. 2) Lime last, acid bright vs butter. 3) Half seasoning only; miso+soy = depth, no salt pile-up.",
];

const text = lines.join("\n");

// Count code points so the check matches how the gate counts characters.
const charCount = [...text].length;

function fail(reason: string): never {
  console.error(`FAIL: ${reason}`);
  process.exit(1);
}

if (charCount < MIN_CHARS) fail("text is empty");
if (charCount > MAX_CHARS) {
  fail(`text is ${charCount} characters, over the ${MAX_CHARS} limit`);
}
if (text.trim().length === 0) fail("text is only whitespace");

const required = [
  "1 pack instant noodles",
  "boost:",
  "protein:",
  "veg:",
  "toppings:",
  "COOK:",
  "1)",
  "2)",
  "3)",
  "4)",
  "5)",
  "Medium heat",
  "High heat",
  "Low heat",
  "VARIATIONS:",
  "A Peanut",
  "B Tomato-chilli",
  "TIPS:",
];
for (const needle of required) {
  if (!text.includes(needle)) fail(`missing required part: ${needle}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");

console.log(text);
console.log(`OK: ${charCount}/${MAX_CHARS} characters, written to /output/entry.txt`);
