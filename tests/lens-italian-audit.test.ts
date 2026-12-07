import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { segment } from "../src/core/markdown";
import { sentences } from "../src/core/sentences";
import { stem } from "../src/core/stem";
import { analyze, type AnalyzeOptions } from "../src/lens/analyze";
import { parseLists } from "../src/lens/lists";
import { RULES } from "../src/lens/types";

const options: AnalyzeOptions = {
  lang: "it", rules: new Set(RULES), echoWindow: 40, longSentence: 45,
  lists: parseLists("## Parole ricorrenti\na un tratto\n## Nomi\n\n## Ignora\n"),
  skipQuotes: true, quoteStyle: "curly", paragraphStyle: "blank",
};

const named = (names: readonly string[]): AnalyzeOptions => ({
  ...options,
  lists: parseLists(`## Nomi\n${names.join("\n")}`),
});

describe("Italian NLP audit: stemmer evidence", () => {
  // Hand-labelled families, not Snowball agreement: the words are morphologically
  // related in ordinary Italian and must share a key.
  const FAMILIES = [
    ["camminare", "camminava", "camminando", "camminato"],
    ["parlare", "parlavano", "parlato", "parlava"],
    ["ragazzo", "ragazzi", "ragazza", "ragazze"],
    ["cane", "cani"],
    ["fiore", "fiori"],
    ["libro", "libri"],
    ["l’amore", "amori"],
  ] as const;

  // Known Snowball limitations, measured rather than hidden. The committed pairs are
  // deliberately small; they are not a dictionary and must not drive overfitting.
  const UNDER = [["uomo", "uomini"], ["andare", "andando"], ["fare", "facendo"], ["dire", "dicendo"]] as const;
  const OVER = [
    ["porta", "porto"], ["collo", "colla"], ["pala", "palo"], ["botte", "botto"],
    ["amare", "amaro"], ["mente", "mentire"], ["sole", "solo"], ["sale", "salire"], ["fondo", "fondere"],
  ] as const;

  it("groups the hand-labelled families", () => {
    for (const family of FAMILIES) {
      expect(new Set(family.map((w) => stem(w, "it"))).size, family.join("/")).toBe(1);
    }
  });

  it("records four understemming and nine overstemming pairs in the official core", () => {
    const under = UNDER.filter(([a, b]) => stem(a, "it") !== stem(b, "it")).length;
    const over = OVER.filter(([a, b]) => stem(a, "it") === stem(b, "it")).length;
    expect({ under, over }).toEqual({ under: 4, over: 9 });
  });

  it("keeps the name profile from conflating Mario and Maria", () => {
    expect(stem("Mario", "it", "name")).not.toBe(stem("Maria", "it", "name"));
    expect(stem("casa", "it")).toBe(stem("case", "it"));
    expect(stem("cane", "it")).not.toBe(stem("casa", "it"));
  });
});

describe("Italian NLP audit: repetition precision and recall", () => {
  it("is exact on the curated narrative and suppresses c'era and elided names", () => {
    const text = [
      "Elena camminava lungo il sentiero.",
      "Poi, camminando, guardò il mare.",
      "La casa era vuota; le case vicine dormivano.",
      "L’amore finì, ma gli amori restano.",
      "C’era silenzio. C’era attesa.",
      "Andrea parlò. d’Andrea tacque.",
      "Mario rise. Maria pianse.",
    ].join(" ");
    const r = analyze(segment(text), named(["Elena", "Andrea", "Mario", "Maria"]));
    const actual = r.matches.filter((m) => m.rule === "echo").map((m) => m.text.toLowerCase()).sort();
    const expected = ["amori", "camminando", "case"];
    expect(actual).toEqual(expected);
    const tp = actual.filter((w) => expected.includes(w)).length;
    expect({ precision: tp / actual.length, recall: tp / expected.length }).toEqual({ precision: 1, recall: 1 });
  });

  it("documents the homograph false positive instead of hiding it", () => {
    expect(stem("porta", "it")).toBe(stem("porto", "it"));
    const r = analyze(segment("La porta si aprì. Il porto era lontano."), options);
    expect(r.matches.filter((m) => m.rule === "echo").map((m) => m.text)).toEqual(["porto"]);
  });

  it("documents ordinary-prose homographs the word profile cannot separate", () => {
    const pairs = [
      ["casa", "caso"], ["volto", "volta"], ["colpo", "colpa"], ["parte", "parto"],
      ["modo", "moda"], ["torto", "torta"], ["pianto", "pianta"], ["corso", "corsa"],
    ] as const;
    for (const [a, b] of pairs) expect(stem(a, "it"), `${a}/${b}`).toBe(stem(b, "it"));
    const r = analyze(segment("In quel caso tornò a casa. La prima volta che gli vide il volto."), options);
    expect(r.matches.filter((m) => m.rule === "echo").map((m) => m.text)).toEqual(["casa", "volto"]);
  });
});

describe("Italian NLP audit: challenge corpus", () => {
  // The same corpus scripts/evaluate-italian.mjs prints. Pinning it here keeps the
  // committed figures honest in CI, where the developer script does not run.
  const corpus = JSON.parse(
    readFileSync(new URL("./fixtures/lens/italian-pairs.json", import.meta.url), "utf8"),
  ) as { version: number; template: string; positives: [string, string][]; negatives: [string, string][] };

  const echoes = (a: string, b: string): boolean => {
    const text = corpus.template.replace("${a}", a).replace("${b}", b);
    return analyze(segment(text), options).matches.some((m) => m.rule === "echo");
  };

  it("holds 40 hand-labelled pairs on each side", () => {
    expect(corpus.version).toBe(1);
    expect(corpus.positives).toHaveLength(40);
    expect(corpus.negatives).toHaveLength(40);
  });

  it("pins the measured stem errors and echo confusion matrix", () => {
    const under = corpus.positives.filter(([a, b]) => stem(a, "it") !== stem(b, "it")).length;
    const over = corpus.negatives.filter(([a, b]) => stem(a, "it") === stem(b, "it")).length;
    const tp = corpus.positives.filter(([a, b]) => echoes(a, b)).length;
    const fp = corpus.negatives.filter(([a, b]) => echoes(a, b)).length;
    expect({ under, over, tp, fn: 40 - tp, fp, tn: 40 - fp })
      .toEqual({ under: 4, over: 9, tp: 36, fn: 4, fp: 8, tn: 32 });
  });
});

describe("Italian NLP audit: segmentation and dialogue", () => {
  it("keeps the dott. abbreviation inside the sentence and splits dialogue turns", () => {
    const text = "«Vieni», disse. Il dott. Rossi uscì. «Aspetta!»";
    expect(sentences(text, segment(text), "it")).toHaveLength(3);
  });
});
