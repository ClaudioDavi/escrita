// Italian regression review: locale choice, persisted defaults, dictionary parity,
// tokenization/elisions/enclitics, the lens rules on original Italian prose (with the
// known false positives and false negatives), name runs/matching, sentence segmentation,
// Gulpease and Markdown masks with exact offsets. Independent of lens-italian*.test.ts:
// this file adds the gaps those leave open (typographic apostrophes, CRLF, settings
// persistence, dictionary exact values, Gulpease boundaries, name matching details).
import { describe, expect, it } from "vitest";
import type { Strings } from "../src/i18n";
import { segment } from "../src/core/markdown";
import { sentences } from "../src/core/sentences";
import { tokens } from "../src/core/tokens";
import { normalizeWord, stem } from "../src/core/stem";
import { italianGerundBase, italianLexicalWord, italianNameElisionTail } from "../src/core/stem/it";
import { compileTerms, findNames, foldName, type NameSource } from "../src/core/names";
import { nameRuns } from "../src/core/name-runs";
import { languageOf, LANGUAGE_DEFAULTS, SETUP_NAMES, DEFAULTS_LANGUAGES, isDefaultsLanguage } from "../src/core/defaults";
import { mergeDefaults } from "../src/core/merge";
import { defaultsFor, loadSettings, normalizeSettings } from "../src/settings";
import { analyze, measuresFor, type AnalyzeOptions } from "../src/lens/analyze";
import { bandOf, readability } from "../src/lens/readability";
import { lensLang, stemLang } from "../src/lens/lang";
import { parseLists, starterNote } from "../src/lens/lists";
import { syllables } from "../src/lens/syllables";
import { RULES } from "../src/lens/types";
import { coreStrings } from "../src/strings";
import { goalsStrings } from "../src/goals/strings";
import { outlineStrings } from "../src/outline/strings";
import { placeholdersStrings } from "../src/placeholders/strings";
import { darlingsStrings } from "../src/darlings/strings";
import { editorStrings } from "../src/editor/strings";
import { publishStrings } from "../src/publish/strings";
import { exportStrings } from "../src/export/strings";
import { submissionsStrings } from "../src/submissions/strings";
import { explorerStrings } from "../src/explorer/strings";
import { snapshotsStrings } from "../src/snapshots/strings";
import { deskStrings } from "../src/desk/strings";
import { lensStrings } from "../src/lens/strings";
import { universeStrings } from "../src/universe/strings";
import { universeViewStrings } from "../src/universe/view-strings";
import { universeCreateStrings } from "../src/universe/create-strings";
import { universeMigrateStrings } from "../src/universe/migrate-strings";
import { appearsStrings } from "../src/universe/strings-appears";
import { setupStrings } from "../src/setup/strings";
import { setupLayoutStrings } from "../src/setup/layout-strings";
import { newWorkStrings } from "../src/new-work/strings";
import { screenplayStrings } from "../src/screenplay/strings";

const options: AnalyzeOptions = {
  lang: "it", rules: new Set(RULES), echoWindow: 40, longSentence: 45,
  lists: parseLists(""), skipQuotes: true, quoteStyle: "guillemets", paragraphStyle: "blank",
};
const run = (text: string) => analyze(segment(text), options);

// ------------------------------------------------------------------ locale and settings

describe("Italian locale and settings persistence", () => {
  it("detects it, it-IT and IT_it, and nothing else", () => {
    for (const locale of ["it", "it-IT", "IT_it", "IT", " it "]) expect(languageOf(locale), locale).toBe("it");
    for (const locale of ["itx", "de", "es", ""]) expect(languageOf(locale), locale).toBe("en");
    expect(languageOf("pt-BR")).toBe("pt-BR");
    expect(isDefaultsLanguage("it")).toBe(true);
    expect(DEFAULTS_LANGUAGES).toContain("it");
  });

  it("lets an explicit lens language win over the locale", () => {
    expect(lensLang("auto", "it-IT")).toBe("it");
    expect(lensLang("auto", "IT_it")).toBe("it");
    expect(lensLang("auto", "fr")).toBeNull();
    for (const setting of ["it", "pt-BR", "en"] as const) {
      expect(lensLang(setting, "fr")).toBe(setting);
    }
    expect(stemLang("it")).toBe("it");
    expect(stemLang("pt-BR")).toBe("pt");
    expect(stemLang("en")).toBe("en");
  });

  it("a fresh Italian install takes the Italian set once", () => {
    const { settings, fresh } = loadSettings(undefined, "IT_it");
    expect(fresh).toBe(true);
    expect(settings.defaultsLanguage).toBe("it");
    expect(settings.chaptersFolder).toBe("Capitoli");
    expect(settings.snapshotsFolder).toBe("Escrita/Istantanee");
    expect(settings.excludeFolders).toBe("Modelli");
  });

  it("keeps a saved Italian set when Obsidian later speaks another language", () => {
    const { settings, fresh } = loadSettings({ defaultsLanguage: "it" }, "en");
    expect(fresh).toBe(false);
    expect(settings.defaultsLanguage).toBe("it");
    expect(settings.chaptersFolder).toBe("Capitoli");
    expect(settings.exportFolder).toBe("Escrita/Esportazioni");
    expect(settings.stages.revision.words).toBe("revisione");
  });

  it("loads a 0.9 settings object (no defaultsLanguage) as English without losing Italian words", () => {
    const { settings, fresh } = loadSettings({ chaptersFolder: "Capitoli" }, "it");
    expect(fresh).toBe(false);
    expect(settings.defaultsLanguage).toBe("en");
    expect(settings.chaptersFolder).toBe("Capitoli");
  });

  it("restores a blank Italian field from the Italian set", () => {
    const s = normalizeSettings(mergeDefaults(defaultsFor("it"), { defaultsLanguage: "it", chaptersFolder: "   " }));
    expect(s.chaptersFolder).toBe("Capitoli");
  });

  it("has Italian words, stages, forms and setup names", () => {
    const it = defaultsFor("it");
    expect(it.chaptersFolder).toBe("Capitoli");
    expect(it.exportFolder).toBe("Escrita/Esportazioni");
    expect(it.submissionsFolder).toBe("Escrita/Invii");
    expect(it.universeNote).toBe("Universo.md");
    expect(it.threadKeyword).toBe("filo");
    expect(it.threadClosedWord).toBe("chiuso");
    expect(it.stages).toMatchObject({
      idea: { words: "idea" }, draft: { words: "bozza" }, revision: { words: "revisione" },
      ready: { words: "pronto" }, published: { words: "pubblicato" },
    });
    expect(it.formValues.shortStory).toBe("racconto");
    expect(it.entryTypes.character).toEqual({ value: "personaggio", folder: "Personaggi", template: "", label: "Personaggio" });
    expect(LANGUAGE_DEFAULTS.it.snapshotsFolder).toBe("Escrita/Istantanee");
    expect(SETUP_NAMES.it).toMatchObject({
      homeNote: "Inizio.md", storiesFolder: "Racconti", booksFolder: "Libri",
      examplePrefix: "Esempio · ", exampleStory: "Esempio · La traversata", exampleBook: "Esempio · Il faro",
    });
  });
});

// ------------------------------------------------------------------ dictionaries

const DICTS: Record<string, Strings> = {
  core: coreStrings,
  goals: goalsStrings,
  outline: outlineStrings,
  placeholders: placeholdersStrings,
  darlings: darlingsStrings,
  editor: editorStrings,
  publish: publishStrings,
  export: exportStrings,
  submissions: submissionsStrings,
  explorer: explorerStrings,
  snapshots: snapshotsStrings,
  desk: deskStrings,
  lens: lensStrings,
  universe: universeStrings,
  universeView: universeViewStrings,
  universeCreate: universeCreateStrings,
  universeMigrate: universeMigrateStrings,
  universeAppears: appearsStrings,
  setup: setupStrings,
  setupLayout: setupLayoutStrings,
  newWork: newWorkStrings,
  screenplay: screenplayStrings,
};

const vars = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();

// One representative key per module, with the Italian value as shipped. If a translator
// ever pastes English or Portuguese into the `it` block, the exact match fails here.
const EXACT_IT: readonly [string, string, string][] = [
  ["core", "settings.chaptersFolder", "Nome cartella capitoli"],
  ["core", "stage.draft", "Bozza"],
  ["core", "common.unit.words.other", "{n} parole"],
  ["goals", "goals.progress.title", "Avanzamento"],
  ["goals", "goals.tile.today", "Oggi"],
  ["outline", "outline.viewTitle", "Scaletta"],
  ["outline", "outline.newChapter", "Nuovo capitolo…"],
  ["placeholders", "placeholders.view.title", "Segnaposto"],
  ["placeholders", "placeholders.line", "Riga {n}"],
  ["darlings", "darlings.view.title", "Brani tagliati"],
  ["darlings", "darlings.restore", "Ripristina"],
  ["editor", "editor.cmd.insertSceneBreak", "Inserisci stacco di scena"],
  ["publish", "publish.command", "Pubblica questa nota"],
  ["publish", "publish.level.blocker", "Impedimento"],
  ["export", "export.command", "Esporta…"],
  ["export", "export.what.book", "L'intero libro"],
  ["export", "export.chapters.all", "Tutti ({n})"],
  ["submissions", "submissions.title", "Registra un invio"],
  ["submissions", "submissions.market", "Destinazione"],
  ["explorer", "explorer.tip.book", "{amount} in questo libro"],
  ["snapshots", "snapshots.view.title", "Istantanee"],
  ["snapshots", "snapshots.kind.manual", "Istantanea"],
  ["desk", "desk.heading.writing", "Scrittura"],
  ["desk", "desk.count.idea.other", "{n} idee"],
  ["lens", "lens.view.title", "Lente di revisione"],
  ["lens", "lens.rule.echo", "Ripetizioni"],
  ["lens", "lens.measure.gulpease", "Indice Gulpease"],
  ["universe", "universe.kind.character", "Personaggio"],
  ["universe", "universe.settings.threadWord", "Parola per il filo narrativo"],
  ["universeView", "universe.view.title", "Universo"],
  ["universeView", "universe.view.tab.entries", "Schede"],
  ["universeCreate", "universe.create.title", "Nuova scheda"],
  ["universeMigrate", "universe.migrate.progressTitle", "Spostamento delle schede di {book}"],
  ["universeAppears", "universe.appears.more", "+{n}"],
  ["setup", "setup.title", "Configura un vault di scrittura"],
  ["setup", "setup.setting.stages", "Stati"],
  ["setupLayout", "setup.layout.panelsFailed", "Non è stato possibile aprire alcuni pannelli. Puoi aprirli dalla tavolozza dei comandi."],
  ["newWork", "new-work.command.newStory", "Nuovo racconto"],
  ["newWork", "new-work.kind.book", "Libro"],
  ["screenplay", "screenplay.mode.action", "Azione"],
  ["screenplay", "screenplay.mode.character", "Personaggio"],
];

// Keys whose Italian must differ from both the English and the Portuguese: they would be
// identical to one of them only if a value had been copied by accident.
const DIFFERS_FROM_EN_AND_PT: readonly [string, string][] = [
  ["core", "settings.features.submissions"],
  ["core", "stage.draft"],
  ["export", "export.what.book"],
  ["export", "export.preset.ptbr.hint"],
  ["export", "export.where.front.dedication"],
];

describe("the 22 Italian dictionaries", () => {
  it("ship an it block with exactly the English keys and the same {variables}", () => {
    for (const [name, s] of Object.entries(DICTS)) {
      expect(s.it, name).toBeDefined();
      const en = Object.keys(s.en).sort();
      expect(Object.keys(s.it).sort(), name).toEqual(en);
      for (const k of en) {
        expect(vars(s.it[k]), `${name}.${k}`).toEqual(vars(s.en[k]));
        // English is the source of truth for emptiness too: `settings.lens.rule.long.desc`
        // is deliberately "" in every locale (the long-sentence rule needs no description),
        // so only demand a non-empty Italian value where the English value is non-empty.
        if (s.en[k] !== "") expect(typeof s.it[k] === "string" && s.it[k].length > 0, `${name}.${k}`).toBe(true);
      }
    }
  });

  it("has Italian values, not an English or Portuguese copy, in every module", () => {
    const covered = new Set<string>();
    for (const [module, key, value] of EXACT_IT) {
      covered.add(module);
      expect(DICTS[module].it[key], `${module}.${key}`).toBe(value);
    }
    expect(covered.size).toBe(22);
    for (const [name, s] of Object.entries(DICTS)) {
      expect(s.it, name).not.toEqual(s.en);
      expect(s.it, name).not.toEqual(s["pt-BR"]);
    }
  });

  it("never leaves a high-risk value identical to both other languages", () => {
    for (const [module, key] of DIFFERS_FROM_EN_AND_PT) {
      const s = DICTS[module];
      expect(s.it[key], `${module}.${key} vs en`).not.toBe(s.en[key]);
      expect(s.it[key], `${module}.${key} vs pt-BR`).not.toBe(s["pt-BR"][key]);
    }
  });
});

// ------------------------------------------------------------------ tokenization

describe("Italian tokenization, apostrophes and accents", () => {
  it("keeps typographic and straight apostrophes inside words, with exact offsets", () => {
    const text = "l’amore, all'acqua, d’Andrea, un’Elena";
    const toks = tokens(text);
    expect(toks.map((t) => t.text)).toEqual(["l’amore", "all'acqua", "d’Andrea", "un’Elena"]);
    for (const t of toks) expect(text.slice(t.from, t.to)).toBe(t.text);
  });

  it("reads elisions and strips enclitics from gerunds", () => {
    expect(italianLexicalWord("l’amore")).toBe("amore");
    expect(italianLexicalWord("all'acqua")).toBe("acqua");
    expect(italianLexicalWord("coll'acqua")).toBe("acqua");
    expect(italianLexicalWord("casa")).toBe("casa");
    expect(italianGerundBase("chiedendosi")).toBe("chiedendo");
    expect(italianGerundBase("facendolo")).toBe("facendo");
    expect(italianGerundBase("parlandogli")).toBe("parlando");
    expect(italianGerundBase("dandogliela")).toBe("dando");
    expect(italianGerundBase("camminando")).toBe("camminando");
  });

  it("reads name elision tails but keeps a capital bare D whole", () => {
    expect(italianNameElisionTail("d'Andrea")).toBe("Andrea");
    expect(italianNameElisionTail("d’Andrea")).toBe("Andrea");
    expect(italianNameElisionTail("L'Andrea")).toBe("Andrea");
    expect(italianNameElisionTail("un'Elena")).toBe("Elena");
    expect(italianNameElisionTail("all'Andrea")).toBe("Andrea");
    expect(italianNameElisionTail("D'Angelo")).toBeNull();
    expect(italianNameElisionTail("D'Andrea")).toBeNull();
  });

  it("folds accents in word and name keys", () => {
    expect(stem("perché", "it")).toBe(stem("perche", "it"));
    expect(stem("città", "it")).toBe(stem("citta", "it"));
    expect(stem("caffè", "it")).toBe(stem("caffe", "it"));
    expect(normalizeWord("CITTÀ")).toBe("città");
    expect(foldName("Niccolò")).toBe("niccolo");
    expect(foldName("Niccolò")).toBe(foldName("Niccolo"));
  });
});

// ------------------------------------------------------------------ lens rules on prose

const NARRATIVE = [
  "Camminava piano lungo il molo, camminando sotto la pioggia.",
  "Vendo la barca, prendo il treno e scendo alla stazione.",
  "Il cielo era blando; il crescendo musicale e un glissando.",
  "Quando comando, secondo me, il finale è stupendo e l'uomo è clemente.",
  "Parlò silenziosamente con Elena.",
  "Un educando, un laureando e un dottorando ascoltavano.",
  "Leggendo il giornale, chiedendosi perché, facendolo ancora.",
].join(" ");

describe("the Italian lens on original prose", () => {
  const r = analyze(segment(NARRATIVE), options);

  it("marks the real echo, gerunds and adverb with exact offsets", () => {
    const echoes = r.matches.filter((m) => m.rule === "echo");
    expect(echoes.map((m) => m.text)).toEqual(["camminando"]);
    expect(NARRATIVE.slice(echoes[0].related!.from, echoes[0].related!.to)).toBe("Camminava");

    expect(r.matches.filter((m) => m.rule === "gerund" && m.kind === "base").map((m) => m.text))
      .toEqual(["camminando", "Leggendo", "chiedendosi", "facendolo"]);
    expect(r.matches.some((m) => m.rule === "gerund" && m.kind === "chain")).toBe(true);
    expect(r.matches.filter((m) => m.rule === "adverb").map((m) => m.text)).toEqual(["silenziosamente"]);

    for (const m of r.matches.filter((m) => m.kind === "base" && m.rule !== "long" && m.rule !== "crutch")) {
      expect(NARRATIVE.slice(m.from, m.to), m.text).toBe(m.text);
    }
  });

  it("keeps every known false positive out of the gerund rule", () => {
    const flagged = new Set(r.matches.filter((m) => m.rule === "gerund").map((m) => m.text.toLowerCase()));
    for (const word of [
      "vendo", "prendo", "scendo", "blando", "crescendo", "glissando", "quando",
      "comando", "secondo", "stupendo", "educando", "laureando", "dottorando", "clemente",
    ]) {
      expect(flagged.has(word), word).toBe(false);
    }
  });

  it("still finds real morphological echoes and keeps different names apart", () => {
    const home = run("La casa era vuota; le case vicine dormivano.");
    expect(home.matches.filter((m) => m.rule === "echo").map((m) => m.text)).toEqual(["case"]);

    const named = analyze(segment("Mario rise. Maria pianse."), { ...options, lists: parseLists("## Nomi\nMario\nLuca") });
    expect(named.matches.filter((m) => m.rule === "echo")).toEqual([]);
    expect(named.matches.filter((m) => m.rule === "name")).toEqual([]);
  });

  it("flags a near miss of a listed name but not a different final vowel", () => {
    const misspelled = analyze(segment("Maira rise. Maria pianse."), { ...options, lists: parseLists("## Nomi\nMaria") });
    expect(misspelled.matches.filter((m) => m.rule === "name").map((m) => m.text)).toEqual(["Maira"]);
  });
});

// ------------------------------------------------------------------ syllables

describe("Italian syllables on narrative words", () => {
  it("counts the shipped exception words and ordinary inflections", () => {
    const words = {
      camminava: 4, camminando: 4, ascoltava: 4,
      scienza: 2, coscienza: 3, guerra: 2, guida: 2, lingua: 2,
      viaggio: 2, buio: 2, aereo: 4, poeta: 3, paura: 3, zio: 2, idea: 3,
    };
    for (const [word, count] of Object.entries(words)) expect(syllables(word, "it"), word).toBe(count);
  });
});

// ------------------------------------------------------------------ Gulpease

describe("Gulpease boundaries", () => {
  it("requires 100 words, 3 sentences and a letter count", () => {
    expect(readability(99, 3, 200, "it", 0)).toBeNull();
    expect(readability(100, 2, 200, "it", 0)).toBeNull();
    expect(readability(100, 3, 200, "it")).toBeNull();
    expect(readability(100, 3, 200, "it", 0)).toMatchObject({ raw: 98, score: 98, band: "veryEasy" });
  });

  it("keeps raw and clamps the shown score", () => {
    expect(readability(100, 3, 200, "it", 1000)).toMatchObject({ raw: -2, score: 0, band: "veryHard" });
    expect(readability(100, 100, 0, "it", 0)).toMatchObject({ raw: 389, score: 100, band: "veryEasy" });
  });

  it("computes asl/asw and bands by the rounded score", () => {
    const rd = readability(100, 4, 200, "it", 0)!;
    expect(rd.asl).toBe(25);
    expect(rd.asw).toBe(2);
    expect(bandOf(79.5, "it")).toBe("veryEasy");
    expect(bandOf(79.4, "it")).toBe("easy");
    expect(bandOf(59.5, "it")).toBe("easy");
    expect(bandOf(39.5, "it")).toBe("hard");
    expect(bandOf(39.4, "it")).toBe("veryHard");
    expect(bandOf(100, "it")).toBe("veryEasy");
    expect(bandOf(-5, "it")).toBe("veryHard");
  });

  it("reads a whole-note selection exactly as the whole note", () => {
    const sentence = "Casa casa casa casa casa casa casa casa casa casa.";
    const text = Array(10).fill(sentence).join(" ");
    const md = segment(text);
    const r = analyze(md, options);
    const selected = measuresFor(r.pass, md, options, { from: 0, to: text.length });
    expect(selected.words).toBe(r.measures.words);
    expect(selected.sentences).toBe(r.measures.sentences);
    expect(selected.syllables).toBe(r.measures.syllables);
    expect(selected.readability?.raw).toBe(r.measures.readability?.raw);
  });
});

// ------------------------------------------------------------------ masks and offsets

const MASK_DOC = "---\ntitle: Prova\n---\n\n# Il faro\n\nElena camminava. %% camminando camminando %% Camminando sotto la pioggia.";

describe("Italian Markdown masks keep exact offsets", () => {
  for (const [label, text] of [["LF", MASK_DOC], ["CRLF", MASK_DOC.replace(/\n/g, "\r\n")]] as const) {
    it(`ignores frontmatter, heading and comments with ${label}`, () => {
      const open = text.indexOf("%%");
      const close = text.indexOf("%%", open + 2);
      const r = run(text);
      // Elena camminava. Camminando sotto la pioggia. = 6 words; frontmatter and heading are not read.
      expect(r.words).toBe(6);
      expect(r.measures.words).toBe(6);
      const echoes = r.matches.filter((m) => m.rule === "echo");
      expect(echoes.map((m) => m.text)).toEqual(["Camminando"]);
      const at = text.indexOf("Camminando");
      expect(echoes[0].from).toBe(at);
      expect(echoes[0].to).toBe(at + "Camminando".length);
      expect(text.slice(echoes[0].from, echoes[0].to)).toBe("Camminando");
      expect(text.slice(echoes[0].related!.from, echoes[0].related!.to)).toBe("camminava");
      for (const m of r.matches) {
        expect(text.slice(m.from, m.to), m.text).toBe(m.text);
        expect(m.from >= close || m.to <= open, m.text).toBe(true);
      }
      expect(r.matches.some((m) => m.text === "faro")).toBe(false);
    });
  }
});

// ------------------------------------------------------------------ name runs

describe("Italian name runs", () => {
  const runsOf = (text: string) => {
    const md = segment(text);
    return nameRuns(tokens(text), sentences(text, md, "it"), text, "it");
  };

  it("reads d’Andrea and L’Andrea as the tail with its own offsets", () => {
    const text = "Poi d’Andrea arrivò. L’Andrea sorrise.";
    const runs = runsOf(text);
    expect(runs.map((r) => r.text)).toEqual(["Andrea", "Andrea"]);
    expect(runs[0].from).toBe(text.indexOf("Andrea"));
    expect(runs[1].from).toBe(text.indexOf("Andrea", runs[0].to));
  });

  it("keeps D’Angelo literal and a multiword run together across d’Annunzio", () => {
    const text = "Poi D’Angelo tacque e Gabriele d’Annunzio parlò.";
    const runs = runsOf(text);
    expect(runs.map((r) => r.text)).toEqual(["D’Angelo", "Gabriele d’Annunzio"]);
    expect(runs[0].from).toBe(text.indexOf("D’Angelo"));
    expect(runs[1].from).toBe(text.indexOf("Gabriele"));
    expect(runs[1].to).toBe(text.indexOf("d’Annunzio") + "d’Annunzio".length);
  });

  it("reads un’Elena and all’Andrea with the tail offsets", () => {
    const text = "Poi un’Elena e all’Andrea parlarono.";
    const runs = runsOf(text);
    expect(runs.map((r) => r.text)).toEqual(["Elena", "Andrea"]);
    expect(runs[0].from).toBe(text.indexOf("Elena"));
    expect(runs[1].from).toBe(text.indexOf("Andrea"));
  });

  it("keeps Mario and Maria as two runs", () => {
    const runs = runsOf("Poi Mario e Maria partirono.");
    expect(runs.map((r) => r.text)).toEqual(["Mario", "Maria"]);
  });
});

// ------------------------------------------------------------------ name matching

const term = (name: string, person = false, firstName = false): NameSource => ({
  id: name, name, aliases: [], person, firstName, caseSensitive: false, ignore: [],
});
const tableOf = (...names: NameSource[]) => compileTerms(names, { lang: "it", extraTitles: [] });

describe("Italian name matching", () => {
  it("matches d’Elena through the elision but keeps D’Angelo literal", () => {
    const t = tableOf(term("Elena", true, true), term("Angelo", true, true));
    const text = "Poi d’Elena e D’Angelo.";
    const occ = findNames(text, t);
    expect(occ.map((o) => o.text)).toEqual(["d’Elena"]);
    expect(occ[0].from).toBe(text.indexOf("d’Elena"));
    expect(occ[0].candidates.some((c) => c.exact)).toBe(false);
  });

  it("finds exact registered names written with a straight apostrophe", () => {
    for (const name of ["L'Aquila", "Dell'Olio", "Gabriele d'Annunzio"]) {
      const t = tableOf(term(name));
      const text = `Visitò ${name}.`;
      const occ = findNames(text, t);
      expect(occ.map((o) => o.text), name).toEqual([name]);
      expect(occ[0].from, name).toBe(text.indexOf(name));
      expect(occ[0].candidates.some((c) => c.exact), name).toBe(true);
    }
  });

  it("folds accents when matching a registered name", () => {
    const t = tableOf(term("Niccolò", true, true));
    const text = "Poi Niccolo parlò.";
    const occ = findNames(text, t);
    expect(occ.map((o) => o.text)).toEqual(["Niccolo"]);
    expect(occ[0].candidates.some((c) => c.exact)).toBe(true);
  });
});

// ------------------------------------------------------------------ sentences

describe("Italian sentence segmentation", () => {
  it("keeps titles, article, section and month abbreviations inside a sentence", () => {
    for (const text of [
      "Il prof. Bianchi e la dott.ssa Rossi partirono. Poi tornarono.",
      "Il 3 mar. 2026 arrivò. Poi partì.",
      "Vedi l'art. 5 e la sez. 2. Poi chiudi.",
    ]) {
      expect(sentences(text, segment(text), "it"), text).toHaveLength(2);
    }
    const parenthetical = "Come dice (cfr. cap. 2), uscì.";
    expect(sentences(parenthetical, segment(parenthetical), "it")).toHaveLength(1);
  });

  it("splits guillemets and em-dash dialogue turns", () => {
    const guillemets = "«Vieni», disse. «Aspetta!»";
    expect(sentences(guillemets, segment(guillemets), "it")).toHaveLength(2);
    const emDash = "— Vieni, — disse. — Aspetto.";
    expect(sentences(emDash, segment(emDash), "it")).toHaveLength(2);
  });

  it("lets ecc. end a sentence only before a capital", () => {
    const same = "Molti libri, ecc. e altro ancora.";
    expect(sentences(same, segment(same), "it")).toHaveLength(1);
    const ended = "Molti libri, ecc. Poi fine.";
    expect(sentences(ended, segment(ended), "it")).toHaveLength(2);
  });
});

// ------------------------------------------------------------------ word lists

describe("Italian word-list note", () => {
  it("uses Italian headings and starter crutches", () => {
    const note = starterNote("it");
    expect(note).toContain("## Parole ricorrenti");
    expect(note).toContain("## Nomi");
    expect(note).toContain("## Ignora");
    const lists = parseLists(note);
    expect(lists.crutch).toContain("all'improvviso");
    expect(lists.crutch).toContain("a un tratto");
    expect(lists.names).toEqual([]);
  });
});
