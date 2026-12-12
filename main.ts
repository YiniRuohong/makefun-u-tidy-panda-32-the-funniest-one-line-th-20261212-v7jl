import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const LINE = "I see the light. False alarm, it's my charger.";

const outputPath = resolve(process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt");

if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`Entry must be 1-199 characters, got ${LINE.length}`);
}

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, `${LINE}\n`, "utf8");
console.log(LINE.length);