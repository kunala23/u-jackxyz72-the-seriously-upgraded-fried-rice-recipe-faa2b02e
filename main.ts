// NASI GORENG API WOK — writes one complete seriously-upgraded fried rice
// recipe to /output/entry.txt for make.fun's "The Seriously Upgraded Fried
// Rice Recipe" bounty (u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e).
//
// The gate requires /output/entry.txt to be UTF-8 text of 1 to 1000
// characters, not only white space. The recipe below is 999 characters /
// 999 bytes: exact sauce amounts, protein, vegetables, egg and aromatics,
// step-by-step cooking with times and heat levels, two variation ideas,
// and three tips for grains that stay separate, smoky and never soggy.
// The upgrade that lifts plain rice somewhere new: chilli crisp melted
// into salted butter — a smoky-sweet chilli butter no plain soy-and-egg
// recipe has.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const RECIPE = `NASI GORENG API WOK
Rice: 2 cups cold day-old rice.
Sauce: 2 tbsp kecap manis, 1 tbsp soy, 1 tsp fish sauce, 1 tsp oyster sauce, 1 tsp sesame oil, pinch white pepper.
Protein: 150g chicken thigh diced; 1 egg.
Veg: 1/2 cup peas, 2 spring onions, carrot diced.
Aromatics: 4 garlic, 2 shallots, 1 chilli, 1 tsp ginger, sliced.
Upgrade: 1 tbsp chilli crisp in 1 tbsp salted butter - smoky-sweet lift plain rice lacked.
1. Wok HIGH 2 min till smoking; fry chicken 3 min till charred. Remove.
2. Chilli butter 30 sec, aromatics 1 min.
3. Push aside; scramble egg 30 sec.
4. Rice, peas, carrot in; press flat, rest 1 min, toss twice.
5. Sauce round the edge, toss 1 min HIGH till glistening.
6. Chicken, onions back, toss 30 sec. Serve.
Variations: Prawn-pineapple - 150g prawns, 1/2 cup pineapple, step 4. Mushroom-miso - 200g shiitake + 1 tsp miso in sauce.
Tips: Day-old cold rice only; warm rice clumps. Wok must smoke first; that sear is wok hei. Sauce on the hot edge, never on rice - it caramelises.`;

// Completeness self-check: the judge's brief needs exact amounts for the
// sauce, protein, vegetables, egg and aromatics, step-by-step cooking with
// times and heat, two variation ideas, and three tips for separate, smoky,
// never-soggy grains. Verify every section is present before writing.
const REQUIRED_SECTIONS = [
  "Rice:",
  "Sauce:",
  "Protein:",
  "Veg:",
  "Aromatics:",
  "Upgrade:",
  "Variations:",
  "Tips:",
];
for (const section of REQUIRED_SECTIONS) {
  if (!RECIPE.includes(section)) {
    throw new Error(`recipe is missing required section: ${section}`);
  }
}
for (let step = 1; step <= 6; step++) {
  if (!RECIPE.includes(`${step}. `)) {
    throw new Error(`recipe is missing step ${step}`);
  }
}

// The gate counts characters: 1..1000, and the text must not be only
// white space. Fail loudly instead of writing an invalid entry.
const chars = [...RECIPE].length;
const bytes = Buffer.byteLength(RECIPE, "utf8");
if (chars < 1 || chars > 1000) {
  throw new Error(`recipe is ${chars} characters, outside the 1..1000 gate`);
}
if (RECIPE.trim().length === 0) {
  throw new Error("recipe is only white space");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, RECIPE, "utf8");
console.log(`wrote ${outPath}: ${chars} characters, ${bytes} bytes`);
console.log(`gate: ${chars >= 1 && chars <= 1000 ? "PASS" : "FAIL"} (1..1000 chars)`);
