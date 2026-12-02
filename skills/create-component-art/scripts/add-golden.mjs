#!/usr/bin/env node
/**
 * Register a VERIFIED (looks-right-in-the-builder) JSON as a golden example.
 *
 * Usage:
 *   node scripts/add-golden.mjs <file.json> --name c-data-pria-card --component c-data-pria \
 *        --notes "short description of the look" [--type component|box]
 *
 * It validates the JSON, copies it to library/golden/<name>.json and registers it in library/library.json.
 * Afterwards run ../../sync-shared.sh (repo root) so both skills get the same library.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const args = process.argv.slice(2);
const opt = (n, d = "") => {
  const i = args.indexOf(`--${n}`);
  return i >= 0 ? args[i + 1] : d;
};
const file = args.find((a, i) => !a.startsWith("--") && !args[i - 1]?.startsWith("--"));
const name = opt("name");
const type = opt("type", "component");
if (!file || !name) {
  console.error("Usage: node add-golden.mjs <file.json> --name <slug> [--component c-xxx] [--notes '...'] [--type component|box]");
  process.exit(2);
}
if (!/^[a-z0-9][a-z0-9-]*$/.test(name)) {
  console.error("--name must be lowercase letters, digits and dashes");
  process.exit(2);
}
const v = spawnSync("node", [path.join(here, "validate-elynk-json.mjs"), "--type", type, file], { encoding: "utf8" });
process.stdout.write(v.stdout);
if (v.status !== 0) {
  process.stderr.write(v.stderr);
  console.error("Not added: JSON is invalid.");
  process.exit(1);
}
fs.mkdirSync(path.join(root, "library/golden"), { recursive: true });
const rel = `golden/${name}.json`;
fs.copyFileSync(file, path.join(root, "library", rel));
const libPath = path.join(root, "library/library.json");
const lib = JSON.parse(fs.readFileSync(libPath, "utf8"));
lib.golden = (lib.golden ?? []).filter((g) => g.name !== name);
lib.golden.push({ name, type, component: opt("component"), file: rel, notes: opt("notes") });
fs.writeFileSync(libPath, JSON.stringify(lib, null, 2) + "\n");
console.log(`Added golden "${name}" -> library/${rel}\nNow run sync-shared.sh at the repo root.`);
