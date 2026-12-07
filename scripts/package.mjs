#!/usr/bin/env node
// Reproducible manual-install package: exactly main.js, manifest.json and styles.css.
//
// Usage:
//   npm run package            -> dist/escrita-<version>.zip
//   npm run package -- italian -> dist/escrita-<version>-italian.zip
//
// The archive is deterministic: fixed entry order, a fixed 1980-01-01 timestamp and
// the existing pure STORE writer (src/core/zip.ts), so the same build gives the same
// bytes and the same SHA-256. No network, no git, no Obsidian and no new dependency:
// the TypeScript writer is bundled in memory with the existing esbuild dev dependency,
// as scripts/evaluate-italian.mjs does.
//
// It fails closed when the three inputs are missing, when manifest.json, package.json
// and versions.json disagree, or when main.js is older than the sources it should
// contain (run `npm run build` first).

import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import esbuild from "esbuild";

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const FILES = ["main.js", "manifest.json", "styles.css"];
const BUILD_INPUTS = ["build-css.mjs", "esbuild.config.mjs"];

function fail(message) {
  console.error(`error: ${message}`);
  process.exit(1);
}

function json(path) {
  try {
    return JSON.parse(readFileSync(join(ROOT, path), "utf8"));
  } catch (error) {
    fail(`cannot read ${path}: ${error.message}`);
  }
}

function newestMtime(path) {
  const stat = statSync(path);
  if (!stat.isDirectory()) return stat.mtimeMs;
  let newest = 0;
  for (const entry of readdirSync(path, { withFileTypes: true })) {
    newest = Math.max(newest, newestMtime(join(path, entry.name)));
  }
  return newest;
}

const manifest = json("manifest.json");
const pkg = json("package.json");
const versions = json("versions.json");

if (typeof manifest.version !== "string" || manifest.version === "") fail("manifest.json has no version");
if (manifest.version !== pkg.version) fail(`manifest.json version ${manifest.version} != package.json version ${pkg.version}`);
if (versions[manifest.version] !== manifest.minAppVersion) {
  fail(`versions.json["${manifest.version}"] must equal manifest.minAppVersion ${manifest.minAppVersion}`);
}

for (const file of FILES) {
  try {
    statSync(join(ROOT, file));
  } catch {
    fail(`${file} is missing; run "npm run build" first`);
  }
}

const newestSource = Math.max(newestMtime(join(ROOT, "src")), ...BUILD_INPUTS.map((f) => statSync(join(ROOT, f)).mtimeMs));
if (statSync(join(ROOT, "main.js")).mtimeMs < newestSource) {
  fail("main.js is older than the sources; run \"npm run build\" first");
}

const label = (process.argv[2] ?? "").trim().replace(/[^a-z0-9-]/gi, "");
const outName = `escrita-${manifest.version}${label ? `-${label}` : ""}.zip`;
const outPath = join(ROOT, "dist", outName);

const built = await esbuild.build({
  stdin: {
    contents: `export { zipStore } from ${JSON.stringify(join(ROOT, "src", "core", "zip.ts"))};`,
    resolveDir: ROOT,
    sourcefile: "package-entry.ts",
    loader: "ts",
  },
  bundle: true,
  write: false,
  format: "esm",
  platform: "node",
  target: "node20",
  logLevel: "silent",
});

const { zipStore } = await import(`data:text/javascript;base64,${Buffer.from(built.outputFiles[0].text, "utf8").toString("base64")}`);
const entries = FILES.map((path) => ({ path, data: new Uint8Array(readFileSync(join(ROOT, path))) }));
const bytes = zipStore(entries, { modified: new Date(1980, 0, 1) });

mkdirSync(join(ROOT, "dist"), { recursive: true });
writeFileSync(outPath, bytes);

const digest = createHash("sha256").update(bytes).digest("hex");
console.log(`sha256 ${digest}  ${relative(ROOT, outPath)}`);
console.log(`entries ${FILES.join(", ")}`);
