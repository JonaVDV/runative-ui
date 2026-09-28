#!/usr/bin/env node
import { cp, mkdir, readdir } from "node:fs/promises";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const SOURCE = join(dirname(fileURLToPath(import.meta.url)), "..", "dist", "styles", "variants");

const [command, ...args] = process.argv.slice(2);

if (command !== "eject") {
  console.error("usage: npx @runative/ui eject [component...] [--out <dir>]");
  process.exit(1);
}

const outFlag = args.indexOf("--out");
const out = outFlag === -1 ? "src/styles/runative" : args[outFlag + 1];
const wanted = (outFlag === -1 ? args : args.slice(0, outFlag)).map((n) =>
  n.endsWith(".css") ? n : `${n}.css`,
);

const available = await readdir(SOURCE);
const missing = wanted.filter((n) => !available.includes(n));
if (missing.length) {
  console.error(`unknown: ${missing.join(", ")}`);
  console.error(`available: ${available.map((n) => n.replace(".css", "")).join(", ")}`);
  process.exit(1);
}

const files = wanted.length ? wanted : available;
await mkdir(out, { recursive: true });
for (const file of files) await cp(join(SOURCE, file), join(out, file));

console.log(`Copied ${files.length} variant file(s) to ${out}/`);
console.log("\nImport them after the library styles — same layer, later wins:");
console.log('  @import url("@runative/ui/styles/main.css");');
for (const file of files) console.log(`  @import url("${out}/${file}");`);
console.log("\nTo drop a stock variant entirely rather than restyle it, compose your own");
console.log("entry instead of main.css: https://github.com/jonavdv/runative-ui#theming");
