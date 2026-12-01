import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `Nutty Brown-Butter Miso Noodles — one pack, seriously upgraded.

Broth boost: 1 tsp white miso, 1 tsp chilli crisp, 1 tsp lime juice.
Protein: 60 g thin-sliced pork belly.
Vegetables: 30 g spinach, 1 spring onion, sliced.
Egg: 1 egg, 6½ minutes, halved.
Toppings: 1 tsp toasted sesame seeds, ½ tsp chilli crisp.

Cook: brown 1 tsp butter in a small pan on medium heat, 1 minute; set aside. Boil 350 ml water; simmer the pork 2 minutes. Add noodles; cook 2½ minutes, stirring. Off the heat, stir in the miso, brown butter, chilli crisp and lime. Boil the egg separately 6½ minutes; cool, halve. Tip into a bowl; lay spinach on top to wilt, add pork, egg, spring onion, sesame.

Variations: pork → 80 g mushrooms + 1 tsp soy sauce; miso → 1 tsp peanut butter, skip the lime.
Tips: never boil miso; stir it in off the heat or it turns dull. Eat within 5 minutes; the noodles drink the broth fast. Taste before salting; the sachet is already salty.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
// The entry is one self-contained recipe text, 944 characters, inside the
// 1 to 1000 character gate. Nothing else is written to the output dir.
