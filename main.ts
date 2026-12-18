// Kitchen Perfumery: An Inspired-by Libre Recipe
// Tier-check v2: same proven formula, executable bottle size, timed checkpoints.
// 50g EdP at 20%, every amount a multiple of 0.5g, lavender bridge.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `Inspired-by Libre EdP, 75ml bottle, 50g at 20%: 10.0g oils rated for 20% leave-on use + 40.0g perfumer's alcohol (multiples of 0.5g).
TOP 3.0g: lavender 1.0g, mandarin 1.0g, blackcurrant 0.5g, petitgrain 0.5g.
HEART 3.5g: lavender 1.0g, orange blossom 1.5g, jasmine 1.0g.
BASE 3.5g: musk 1.5g, vanilla 1.0g, cedar 0.5g, ambergris 0.5g.
Lavender 1.0+1.0g bridges top/heart; 3.0+3.5+3.5=10.0g.
1. Tare bottle on kitchen scale. Add BASE, HEART, TOP, taring after each; check 10.0g.
2. Add alcohol to 50.0g. Cap, shake 30 seconds.
3. Dark cupboard 14 days, shake daily week 1. Paper test at 0/20min/2h: lavender-citrus, orange blossom-jasmine, vanilla-musk. Sharp? Wait 7 more days.
Wear 2 sprays, don't rub. Patch test: 1 drop on inner elbow, wait 24 hours; don't use if red or itchy.`;

const chars = [...ENTRY].length;
if (chars < 1 || chars > 800 || !ENTRY.trim()) {
  throw new Error(`entry is ${chars} chars, outside the 1-800 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
