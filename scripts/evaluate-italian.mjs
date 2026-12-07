#!/usr/bin/env node
// Offline developer evaluation for the Italian stemmer and echo rule.
//
// Usage:
//   node scripts/evaluate-italian.mjs [oracle-directory]
//
// The script is developer-only: no package.json entry, no network, no git
// subprocesses, and no production code imports it. It bundles the pure
// TypeScript sources with the existing esbuild dev dependency, imports the
// bundle from a data URL, and reads the committed 40 + 40 challenge corpus at
// tests/fixtures/lens/italian-pairs.json.
//
// Corpus schema (version 1):
//   {
//     "version": 1,
//     "metadata": {
//       "positives": "labels related lexical families",
//       "negatives": "negative noun senses, intentionally disambiguated",
//       "context": "adversarial",
//       "weighting": "type-unweighted",
//       "prevalence": "not representative of running prose"
//     },
//     "template": "Osservava ${a} accanto a ${b}.",
//     "positives": [["camminare", "camminava"], ...],  // 40 pairs
//     "negatives": [["porta", "porto"], ...]           // 40 pairs
//   }
//
// An optional directory holding the official Snowball Italian `voc.txt` and
// `output.txt` checks the pinned SHA-256 hashes and exact stem agreement.

import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import esbuild from "esbuild";

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const FIXTURE = join(ROOT, "tests", "fixtures", "lens", "italian-pairs.json");

const ORACLE = {
  commit: "3f678e800345cc419d26faeff94eb7e7bab668f2",
  words: 37426,
  vocSha256: "8081c7fd8cc1bb0608b504c3a9fb2e7697c4e00457be2db693bd5ca3fad641da",
  outputSha256: "88ed5959a10f38231f5872d0a9712283f3dbf6ca123282976dacdaf6ed8426b6",
};

const EXPECTED = {
  stemUnder: 4,
  stemOver: 9,
  tp: 36,
  fn: 4,
  fp: 8,
  tn: 32,
  precision: 81.8,
  recall: 90.0,
  f1: 85.7,
};

const TEMPLATE = "Osservava ${a} accanto a ${b}.";

/** Bundle the pure lens sources in memory and import them from a data URL. */
async function loadLens() {
  const imports = [
    `export { stem } from ${JSON.stringify(join(ROOT, "src", "core", "stem", "index.ts"))};`,
    `export { analyze } from ${JSON.stringify(join(ROOT, "src", "lens", "analyze.ts"))};`,
    `export { segment } from ${JSON.stringify(join(ROOT, "src", "core", "markdown.ts"))};`,
  ].join("\n");

  const built = await esbuild.build({
    stdin: { contents: imports, resolveDir: ROOT, sourcefile: "evaluate-italian-entry.ts", loader: "ts" },
    bundle: true,
    write: false,
    format: "esm",
    platform: "node",
    target: "node20",
    logLevel: "silent",
  });
  const code = built.outputFiles[0].text;
  const url = `data:text/javascript;base64,${Buffer.from(code, "utf8").toString("base64")}`;
  return import(url);
}

function fail(message) {
  console.error(`error: ${message}`);
  process.exit(1);
}

function sha256(buffer) {
  return createHash("sha256").update(buffer).digest("hex");
}

function readPairs(corpus, key, length) {
  const pairs = corpus[key];
  if (!Array.isArray(pairs) || pairs.length !== length) {
    fail(`${FIXTURE}: "${key}" must be an array of ${length} pairs`);
  }
  return pairs.map((pair, i) => {
    if (!Array.isArray(pair) || pair.length !== 2 || !pair.every((w) => typeof w === "string" && w.length > 0)) {
      fail(`${FIXTURE}: "${key}[${i}]" must be a pair of non-empty strings`);
    }
    return pair;
  });
}

async function loadCorpus() {
  let raw;
  try {
    raw = await readFile(FIXTURE, "utf8");
  } catch (error) {
    fail(`cannot read ${FIXTURE}: ${error.message}`);
  }
  let corpus;
  try {
    corpus = JSON.parse(raw);
  } catch (error) {
    fail(`${FIXTURE}: invalid JSON: ${error.message}`);
  }
  if (corpus.version !== 1) fail(`${FIXTURE}: expected "version": 1`);
  if (corpus.template !== TEMPLATE) fail(`${FIXTURE}: "template" must be ${JSON.stringify(TEMPLATE)}`);
  const positives = readPairs(corpus, "positives", 40);
  const negatives = readPairs(corpus, "negatives", 40);
  return { raw, corpus, positives, negatives };
}

function percent(part, whole) {
  return whole === 0 ? "0.0%" : `${((part / whole) * 100).toFixed(1)}%`;
}

function ratio(part, whole) {
  return `${part}/${whole} (${percent(part, whole)})`;
}

function pairLabel([a, b]) {
  return `${a}/${b}`;
}

function evaluate(positives, negatives, lens) {
  const options = {
    lang: "it",
    rules: new Set(["echo"]),
    echoWindow: 40,
    longSentence: 45,
    lists: { crutch: [], names: [], ignore: [] },
    skipQuotes: true,
    quoteStyle: "curly",
    paragraphStyle: "blank",
  };
  const echoes = (a, b) => {
    const text = TEMPLATE.replace("${a}", a).replace("${b}", b);
    return lens.analyze(lens.segment(text), options).matches.some((m) => m.rule === "echo");
  };

  const under = positives.filter(([a, b]) => lens.stem(a, "it") !== lens.stem(b, "it"));
  const over = negatives.filter(([a, b]) => lens.stem(a, "it") === lens.stem(b, "it"));

  // Echo classification is independent of the stem equality above: the rule uses
  // the Italian lexical view and the stop-word list, so the two can disagree.
  const tpPairs = positives.filter(([a, b]) => echoes(a, b));
  const fnPairs = positives.filter(([a, b]) => !echoes(a, b));
  const fpPairs = negatives.filter(([a, b]) => echoes(a, b));
  const tnPairs = negatives.filter(([a, b]) => !echoes(a, b));

  const tp = tpPairs.length;
  const fn = fnPairs.length;
  const fp = fpPairs.length;
  const tn = tnPairs.length;
  const precision = tp + fp === 0 ? 0 : (tp / (tp + fp)) * 100;
  const recall = tp + fn === 0 ? 0 : (tp / (tp + fn)) * 100;
  const f1 = precision + recall === 0 ? 0 : (2 * precision * recall) / (precision + recall);

  return {
    under, over, tp, fn, fp, tn, precision, recall, f1,
    fpPairs, fnPairs,
  };
}

function printEvaluation(loaded, metrics) {
  const { corpus, positives, negatives, raw } = loaded;
  const n = positives.length;
  console.log("Italian NLP offline evaluation");
  console.log("");
  console.log(`Corpus: ${FIXTURE}`);
  console.log(`SHA-256: ${sha256(Buffer.from(raw, "utf8"))}`);
  console.log(`Metadata: ${JSON.stringify(corpus.metadata)}`);
  console.log(`Pairs: ${positives.length} positive, ${negatives.length} negative (type-unweighted)`);
  console.log(`Template: ${JSON.stringify(corpus.template)}`);
  console.log("");

  console.log("Stem quality");
  console.log(`  positive families kept: ${ratio(n - metrics.under.length, n)}`);
  console.log(`  understemming (missed family): ${ratio(metrics.under.length, n)}`);
  console.log(`  negative senses kept apart: ${ratio(n - metrics.over.length, n)}`);
  console.log(`  overstemming (conflated senses): ${ratio(metrics.over.length, n)}`);
  console.log(`  under pairs: ${metrics.under.map(pairLabel).join(", ") || "none"}`);
  console.log(`  over pairs: ${metrics.over.map(pairLabel).join(", ") || "none"}`);
  console.log("");

  console.log("Repetition (echo rule)");
  console.log(`  TP ${metrics.tp}  FN ${metrics.fn}`);
  console.log(`  FP ${metrics.fp}  TN ${metrics.tn}`);
  console.log(`  precision ${metrics.precision.toFixed(1)}%  recall ${metrics.recall.toFixed(1)}%  F1 ${metrics.f1.toFixed(1)}%`);
  console.log(`  false positives (negative pairs flagged): ${metrics.fpPairs.map(pairLabel).join(", ") || "none"}`);
  console.log(`  false negatives (positive pairs missed): ${metrics.fnPairs.map(pairLabel).join(", ") || "none"}`);
  console.log("");

  const checks = [
    ["stem under", metrics.under.length, EXPECTED.stemUnder],
    ["stem over", metrics.over.length, EXPECTED.stemOver],
    ["echo TP", metrics.tp, EXPECTED.tp],
    ["echo FN", metrics.fn, EXPECTED.fn],
    ["echo FP", metrics.fp, EXPECTED.fp],
    ["echo TN", metrics.tn, EXPECTED.tn],
    ["precision", Number(metrics.precision.toFixed(1)), EXPECTED.precision],
    ["recall", Number(metrics.recall.toFixed(1)), EXPECTED.recall],
    ["F1", Number(metrics.f1.toFixed(1)), EXPECTED.f1],
  ];
  console.log("Pinned expectations");
  for (const [name, actual, expected] of checks) {
    console.log(`  ${name}: ${actual} (expected ${expected}) ${actual === expected ? "ok" : "MISMATCH"}`);
  }
  return checks.every(([, actual, expected]) => actual === expected);
}

function lines(buffer) {
  return buffer.toString("utf8").replace(/\r\n/g, "\n").replace(/\n$/, "").split("\n");
}

async function checkOracle(directory, lens) {
  console.log("Official Snowball Italian oracle");
  console.log(`  directory: ${directory}`);
  const vocPath = join(directory, "voc.txt");
  const outputPath = join(directory, "output.txt");
  const [voc, output] = await Promise.all([
    readFile(vocPath).catch((error) => fail(`cannot read ${vocPath}: ${error.message}`)),
    readFile(outputPath).catch((error) => fail(`cannot read ${outputPath}: ${error.message}`)),
  ]);
  const vocHash = sha256(voc);
  const outputHash = sha256(output);
  console.log(`  provenance: snowball-data ${ORACLE.commit}`);
  console.log(`  voc.txt SHA-256: ${vocHash}`);
  console.log(`  output.txt SHA-256: ${outputHash}`);
  if (vocHash !== ORACLE.vocSha256) fail(`voc.txt hash mismatch: expected ${ORACLE.vocSha256}`);
  if (outputHash !== ORACLE.outputSha256) fail(`output.txt hash mismatch: expected ${ORACLE.outputSha256}`);

  const words = lines(voc);
  const expected = lines(output);
  if (words.length !== ORACLE.words || expected.length !== ORACLE.words) {
    fail(`expected ${ORACLE.words} lines in each file, got voc ${words.length} and output ${expected.length}`);
  }
  const mismatches = [];
  for (let i = 0; i < words.length; i++) {
    if (lens.stem(words[i], "it") !== expected[i]) mismatches.push({ line: i + 1, word: words[i], expected: expected[i], actual: lens.stem(words[i], "it") });
  }
  const exact = words.length - mismatches.length;
  console.log(`  words: ${words.length}`);
  console.log(`  exact agreement: ${exact}/${words.length} (${percent(exact, words.length)})`);
  if (mismatches.length > 0) {
    console.log(`  first mismatches: ${JSON.stringify(mismatches.slice(0, 10))}`);
    fail(`${mismatches.length} stem mismatches against the official corpus`);
  }
  console.log("");
}

async function main() {
  const oracleDirectory = process.argv[2];
  const lens = await loadLens();
  if (oracleDirectory !== undefined) await checkOracle(oracleDirectory, lens);

  const loaded = await loadCorpus();
  const metrics = evaluate(loaded.positives, loaded.negatives, lens);
  const matched = printEvaluation(loaded, metrics);
  if (!matched) process.exit(1);
}

main().catch((error) => fail(error?.stack ?? String(error)));
