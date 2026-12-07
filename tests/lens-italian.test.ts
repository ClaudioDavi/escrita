import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { segment } from "../src/core/markdown";
import { stem } from "../src/core/stem";
import { nameRuns } from "../src/core/name-runs";
import { compileTerms, findNames, titleSet } from "../src/core/names";
import { sentences } from "../src/core/sentences";
import { tokens } from "../src/core/tokens";
import { lensLang } from "../src/lens/lang";
import { analyze, measuresFor, type AnalyzeOptions } from "../src/lens/analyze";
import { parseLists, starterNote } from "../src/lens/lists";
import { readability, bandOf } from "../src/lens/readability";
import { syllables } from "../src/lens/syllables";
import { RULES } from "../src/lens/types";
import { presetForLanguage } from "../src/core/presets";
import { defaultsFor } from "../src/settings";

const options: AnalyzeOptions = {
  lang: "it", rules: new Set(RULES), echoWindow: 40, longSentence: 45,
  lists: parseLists("## Parole ricorrenti\na un tratto\n## Nomi\nElena\n## Ignora\nserenamente"),
  skipQuotes: true, quoteStyle: "guillemets", paragraphStyle: "blank",
};
const run = (text: string) => analyze(segment(text), options);

describe("Italian revision lens", () => {
  it("chooses Italian from locale or explicit setting", () => {
    for (const locale of ["it", "it-IT", "IT_it"]) expect(lensLang("auto", locale)).toBe("it");
    expect(lensLang("it", "en")).toBe("it");
    expect(lensLang("en", "it")).toBe("en");
    expect(lensLang("auto", "fr")).toBeNull();
  });
  it("recognizes inflection and elision without conflating proper names", () => {
    for (const family of [["camminare", "camminava", "camminando"], ["parlare", "parlavano", "parlato"], ["ragazzo", "ragazzi", "ragazza"], ["l’amore", "amori"]]) {
      expect(new Set(family.map(w => stem(w, "it"))).size).toBe(1);
    }
    expect(stem("Mario", "it", "name")).not.toBe(stem("Maria", "it", "name"));
    expect(stem("cane", "it")).not.toBe(stem("casa", "it"));
  });
  it("marks echoes, adverbs, gerunds and their enclitics, but not exceptions", () => {
    const text = "Camminava lentamente, camminando, leggendo e facendolo con cura. Quando il comando fu stupendo, Elena parlò serenamente con un uomo clemente.";
    const r = run(text);
    expect(r.matches.filter(m => m.rule === "echo").map(m => m.text)).toContain("camminando");
    expect(r.matches.filter(m => m.rule === "adverb").map(m => m.text)).toEqual(["lentamente"]);
    expect(r.matches.filter(m => m.rule === "gerund" && m.kind === "base").map(m => m.text)).toEqual(["camminando", "leggendo", "facendolo"]);
    expect(r.matches.some(m => m.rule === "gerund" && m.kind === "chain")).toBe(true);
    for (const m of r.matches.filter(m => m.kind === "base" && m.rule !== "long" && m.rule !== "crutch")) {
      expect(text.slice(m.from, m.to)).toBe(m.text);
    }
  });
  it("accepts Italian word lists and preserves existing headings", () => {
    expect(parseLists(starterNote("it")).crutch).toContain("a un tratto");
    expect(parseLists("## Names\nAnna\n## Ignora\nsempre\n## Vícios\nallora")).toEqual({ names: ["Anna"], ignore: ["sempre"], crutch: ["allora"] });
    expect(run("A un tratto Elena arrivò.").matches.filter(m => m.rule === "crutch")).toHaveLength(1);
  });
  it("counts representative Italian syllables", () => {
    for (const [word, count] of Object.entries({ casa: 2, lentamente: 4, acqua: 2, poesia: 4, paese: 3, aiuola: 3, "l’acqua": 2, città: 2, perché: 2 })) {
      expect(syllables(word, "it"), word).toBe(count);
    }
  });
  it("computes Gulpease using letters rather than syllables", () => {
    expect(readability(100, 5, 200, "it", 500)?.raw).toBe(54);
    expect(readability(100, 5, 400, "it", 500)?.raw).toBe(54);
    expect(readability(99, 5, 200, "it", 500)).toBeNull();
    expect(readability(100, 2, 200, "it", 500)).toBeNull();
    expect(readability(100, 100, 0, "it", 0)).toMatchObject({ raw: 389, score: 100, band: "veryEasy" });
    expect(readability(100, 3, 0, "it", 5000)).toMatchObject({ raw: -402, score: 0, band: "veryHard" });
    expect(bandOf(79.6, "it")).toBe("veryEasy");
    expect(bandOf(79.4, "it")).toBe("easy");
    expect(bandOf(80, "it")).toBe("veryEasy");
    expect(bandOf(60, "it")).toBe("easy");
    expect(bandOf(40, "it")).toBe("hard");
    expect(bandOf(39, "it")).toBe("veryHard");
  });
  it("uses only prose letters and words in whole notes and selections", () => {
    const sentence = "Casa casa casa casa casa casa casa casa casa casa.";
    const prose = Array(10).fill(sentence).join(" ");
    const text = "# Titolo\n\n" + prose + "\n\n%% commento nascosto %%\n\n" + prose;
    const md = segment(text);
    const r = analyze(md, options);
    expect(r.measures.words).toBe(200);
    expect(r.measures.readability?.raw).toBe(79);
    const from = text.indexOf(prose);
    const selected = measuresFor(r.pass, md, options, { from, to: from + prose.length });
    expect(selected.words).toBe(100);
    expect(selected.readability?.raw).toBe(79);
  });
  it("keeps Italian defaults and export independent of other locales", () => {
    expect(defaultsFor("it").chaptersFolder).toBe("Capitoli");
    expect(defaultsFor("en").chaptersFolder).toBe("Chapters");
    expect(presetForLanguage("it-IT").id).toBe("it");
    expect(presetForLanguage("it").contentsLabel).toBe("Indice");
    expect(presetForLanguage("pt-PT").id).toBe("ptbr");
    expect(presetForLanguage("en").id).toBe("shunn");
    // With no language, the title table is the union of the three built-in sets.
    expect(titleSet(null, []).has("dott")).toBe(true);
    expect(titleSet(null, []).has("mrs")).toBe(true);
    expect(titleSet(null, []).has("dona")).toBe(true);
  });
});

describe("Italian audit regressions", () => {
  it("does not echo elided c'era, or known and inferred elided names", () => {
    expect(run("C'era una casa. C'era un giardino.").matches.filter((m) => m.rule === "echo")).toEqual([]);
    const named = { ...options, lists: parseLists("## Nomi\nAndrea\nElena") };
    expect(analyze(segment("Andrea parlò. d'Andrea tacque."), named).matches.filter((m) => m.rule === "echo")).toEqual([]);
    expect(analyze(segment("Poi Andrea parlò. d'Andrea tacque."), named).matches.filter((m) => m.rule === "echo")).toEqual([]);
    // Inference alone must protect a repeated elided name, with no list at all.
    const empty = { ...options, lists: parseLists("") };
    expect(analyze(segment("Poi d'Andrea parlò. d'Andrea tacque."), empty).matches.filter((m) => m.rule === "echo")).toEqual([]);
  });

  it("keeps Italian final-vowel name pairs apart and protects L'Andrea", () => {
    const named = { ...options, lists: parseLists("## Nomi\nMario\nAndrea") };
    const r = analyze(segment("Mario rise. Maria pianse. L'Andrea arrivò."), named);
    expect(r.matches.filter((m) => m.rule === "name")).toEqual([]);
    // No list and no mid-sentence capital: Mario/Maria are still not an echo.
    const empty = { ...options, lists: parseLists("") };
    expect(analyze(segment("Mario rise. Maria pianse."), empty).matches.filter((m) => m.rule === "echo")).toEqual([]);
    // A capital D' surname and the corresponding first name are not an echo either.
    expect(analyze(segment("D'Andrea si voltò. Andrea tacque."), empty).matches.filter((m) => m.rule === "echo")).toEqual([]);
    expect(analyze(segment("D'Angelo entrò. Angelo uscì."), empty).matches.filter((m) => m.rule === "echo")).toEqual([]);
  });

  it("reads d'Andrea and L'Andrea as name runs but keeps D'Angelo literal", () => {
    const text = "Poi d'Andrea arrivò. L'Andrea sorrise. La voce di D'Angelo tacque.";
    const md = segment(text);
    const runs = nameRuns(tokens(text), sentences(text, md, "it"), text, "it");
    expect(runs.map((r) => r.text)).toEqual(["Andrea", "Andrea", "D'Angelo"]);
    expect(runs[0].from).toBe(text.indexOf("Andrea"));
    expect(runs[1].from).toBe(text.indexOf("Andrea", runs[0].to));
    expect(runs[2].from).toBe(text.indexOf("D'Angelo"));
  });

  it("keeps Dell'Olio and Dall'Acqua literal", () => {
    const text = "Poi Dell'Olio e Dall'Acqua uscirono.";
    const md = segment(text);
    const runs = nameRuns(tokens(text), sentences(text, md, "it"), text, "it");
    expect(runs.map((r) => r.text)).toEqual(["Dell'Olio", "Dall'Acqua"]);
    expect(runs[0].from).toBe(text.indexOf("Dell'Olio"));
    expect(runs[1].from).toBe(text.indexOf("Dall'Acqua"));
    const place = "Poi Palazzo dello Sport aprì.";
    const placeRuns = nameRuns(tokens(place), sentences(place, segment(place), "it"), place, "it");
    expect(placeRuns.map((r) => r.text)).toEqual(["Palazzo dello Sport"]);
  });

  it("keeps a multiword run together across d'Annunzio", () => {
    const text = "Poi Gabriele d'Annunzio parlò.";
    const md = segment(text);
    const runs = nameRuns(tokens(text), sentences(text, md, "it"), text, "it");
    expect(runs.map((r) => r.text)).toEqual(["Gabriele d'Annunzio"]);
    expect(runs[0].from).toBe(text.indexOf("Gabriele"));
    expect(runs[0].to).toBe(text.indexOf("d'Annunzio") + "d'Annunzio".length);
  });

  it("matches Elena in d'Elena and keeps D'Angelo literal", () => {
    const table = compileTerms([
      { id: "elena", name: "Elena", aliases: [], person: true, firstName: true, caseSensitive: false, ignore: [] },
      { id: "angelo", name: "D'Angelo", aliases: [], person: false, firstName: false, caseSensitive: false, ignore: [] },
    ], { lang: "it", extraTitles: [] });
    const text = "Poi d'Elena e D'Angelo.";
    const occ = findNames(text, table);
    expect(occ.map((o) => o.text)).toEqual(["d'Elena", "D'Angelo"]);
    expect(occ[0].from).toBe(text.indexOf("d'Elena"));
    expect(occ[1].from).toBe(text.indexOf("D'Angelo"));
  });

  it("does not match a surname tail as a registered common name", () => {
    const table = compileTerms([
      { id: "olio", name: "Olio", aliases: [], person: false, firstName: false, caseSensitive: false, ignore: [] },
      { id: "acqua", name: "Acqua", aliases: [], person: false, firstName: false, caseSensitive: false, ignore: [] },
    ], { lang: "it", extraTitles: [] });
    expect(findNames("Poi Dell'Olio e Dall'Acqua.", table)).toEqual([]);
  });

  it("keeps exact registered L'Aquila, Dell'Olio and Gabriele d'Annunzio", () => {
    for (const name of ["L’Aquila", "Dell’Olio", "Gabriele d’Annunzio"]) {
      const table = compileTerms([
        { id: name, name, aliases: [], person: false, firstName: false, caseSensitive: false, ignore: [] },
      ], { lang: "it", extraTitles: [] });
      const text = `Visitò ${name}.`;
      const occ = findNames(text, table);
      expect(occ.map((o) => o.text), name).toEqual([name]);
      expect(occ[0].from, name).toBe(text.indexOf(name));
      expect(occ[0].candidates.some((c) => c.exact), name).toBe(true);
    }
  });

  it("prefers an exact registered name over the elided alternate", () => {
    const table = compileTerms([
      { id: "full", name: "Gabriele d’Annunzio", aliases: [], person: false, firstName: false, caseSensitive: false, ignore: [] },
      { id: "tail", name: "Annunzio", aliases: [], person: false, firstName: false, caseSensitive: false, ignore: [] },
    ], { lang: "it", extraTitles: [] });
    const text = "Visitò Gabriele d’Annunzio.";
    const occ = findNames(text, table);
    expect(occ).toHaveLength(1);
    expect(occ[0].text).toBe("Gabriele d’Annunzio");
    expect(occ[0].candidates.some((c) => c.exact && c.id === "full")).toBe(true);
  });

  it("keeps reverendo, dividendo and rimando out of gerunds", () => {
    const r = run("Il reverendo lesse il dividendo e tornò al rimando, leggendo piano.");
    expect(r.matches.filter((m) => m.rule === "gerund").map((m) => m.text)).toEqual(["leggendo"]);
  });

  it("does not read ordinary present-tense verbs, nouns and adjectives as gerunds", () => {
    const text = "Vendo la casa al mare. Prendo il treno e scendo alla stazione. "
      + "Il cielo era blando; il crescendo musicale e un glissando. "
      + "Un educando, un laureando, un dottorando e un referendo. "
      + "Rendo grazie, attendo il treno, difendo la scelta.";
    expect(run(text).matches.filter((m) => m.rule === "gerund" && m.kind === "base")).toEqual([]);
  });

  it("still marks real Italian gerunds, including enclitics and chains", () => {
    const r = run("Leggendo il giornale, andando al lavoro e finendo tardi, chiedendosi perché, facendolo ancora.");
    expect(r.matches.filter((m) => m.rule === "gerund" && m.kind === "base").map((m) => m.text))
      .toEqual(["Leggendo", "andando", "finendo", "chiedendosi", "facendolo"]);
    expect(r.matches.some((m) => m.rule === "gerund" && m.kind === "chain")).toBe(true);
  });

  it("keeps -mente words that are not adverbs out of the adverb rule", () => {
    const r = run("La mente era lucida, l'uomo clemente e il ricordo demente; parlò silenziosamente.");
    expect(r.matches.filter((m) => m.rule === "adverb").map((m) => m.text)).toEqual(["silenziosamente"]);
  });

  it("never reads quando, secondo, comando, stupendo or clemente as gerunds or adverbs", () => {
    const r = run("Quando comando, secondo me, il finale è stupendo e l'uomo è clemente.");
    expect(r.matches.filter((m) => m.rule === "gerund" || m.rule === "adverb")).toEqual([]);
  });

  it("does not echo common Italian function words", () => {
    const r = run("Secondo me è giusto. Secondo lui no. Perciò tornò. Perciò restò. Tuttavia sorrise. Tuttavia tacque.");
    expect(r.matches.filter((m) => m.rule === "echo")).toEqual([]);
    for (const s of [
      "Dove andiamo? Dove corri?",
      "Tanto tempo fa. Poi tanto silenzio.",
      "Quanto costa? Quanto dura?",
      "Alla fine restò fino a tardi.",
      "Restarono soli sotto il sole.",
      "La propria casa e la propria vita.",
      "Nessuna casa. Nessuna strada.",
      "Ciascuna donna seguiva ciascuna strada.",
      "Dare tutto. Dare nulla.",
      "Stessi gesti, stesse parole.",
      "S'era alzato. S'era seduto.",
      "M'era sembrato strano. T'era piaciuto. V'era un errore.",
      "Adesso basta. Adesso andiamo.",
      "Nemmeno lui. Nemmeno lei.",
    ]) {
      expect(run(s).matches.filter((m) => m.rule === "echo"), s).toEqual([]);
    }
  });

  it("does not read an elided surname as a first-name variant", () => {
    const named = { ...options, lists: parseLists("## Nomi\nAndrea\nAngelo\nDelia") };
    const r = analyze(segment("Poi D'Andrea, D'Angelo e D'Elia uscirono."), named);
    expect(r.matches.filter((m) => m.rule === "name")).toEqual([]);
  });

  it("still flags a real near miss of a listed name", () => {
    const named = { ...options, lists: parseLists("## Nomi\nMaria") };
    const r = analyze(segment("Maira rise. Maria pianse."), named);
    expect(r.matches.filter((m) => m.rule === "name").map((m) => m.text)).toEqual(["Maira"]);
  });

  it("counts strong-vowel + glide + vowel words", () => {
    for (const [word, count] of Object.entries({ paio: 2, noia: 2, operaio: 4, maiale: 3, aiuto: 3 })) {
      expect(syllables(word, "it"), word).toBe(count);
    }
  });

  it("counts unmarked stressed i before a final vowel, without breaking storia/spiaggia or regia", () => {
    const words = {
      Maria: 3, Marie: 3, Lucia: 3, Lucie: 3, bugia: 3, bugie: 3,
      magia: 3, magie: 3, regia: 2, regie: 2, farmacia: 4, farmacie: 4,
      energia: 4, energie: 4, allegria: 4, allegrie: 4, nostalgia: 4, nostalgie: 4,
      storia: 2, varia: 2, spiaggia: 2, camicia: 3,
      due: 2, bue: 2, mie: 2, zie: 2, sue: 2, tue: 2, rio: 2, pio: 2, poesie: 4, più: 1, giù: 1,
      compagnia: 4, cortesia: 4, fantasia: 4, polizia: 4, armonia: 4, ironia: 4,
      teoria: 4, batteria: 4, gelosia: 4, follia: 3, pazzia: 3, malinconia: 5,
      biologia: 5, filosofia: 5, economia: 5, democrazia: 5, psicologia: 5,
      geografia: 5, diario: 3, cliente: 3,
    };
    for (const [word, count] of Object.entries(words)) expect(syllables(word, "it"), word).toBe(count);
  });

  it("reads the Italian narrative fixture with exact offsets and no forbidden findings", () => {
    const fixture = readFileSync(new URL("./fixtures/lens/racconto.it.md", import.meta.url), "utf8");
    const r = analyze(segment(fixture), options);
    const echo = r.matches.filter((m) => m.rule === "echo" && m.text === "Camminando");
    expect(echo).toHaveLength(1);
    expect(echo[0].from).toBe(fixture.indexOf("Camminando"));
    expect(fixture.slice(echo[0].from, echo[0].to)).toBe("Camminando");
    expect(fixture.slice(echo[0].related!.from, echo[0].related!.to)).toBe("camminava");

    for (const w of ["lentamente", "silenziosamente", "leggendo", "chiedendosi", "fissando", "ascoltando", "stringendo", "case"]) {
      const m = r.matches.find((x) => x.text === w);
      expect(m, w).toBeDefined();
      expect(fixture.slice(m!.from, m!.to)).toBe(w);
      expect(m!.from).toBe(fixture.indexOf(w));
    }

    const open = fixture.indexOf("%%");
    const close = fixture.indexOf("%%", open + 2);
    for (const m of r.matches) expect(m.from >= close || m.to <= open, m.text).toBe(true);
    for (const bad of ["quando", "comando", "stupendo"]) expect(r.matches.some((m) => m.text === bad)).toBe(false);

    const crutches = r.matches.filter((m) => m.rule === "crutch");
    expect(crutches.map((m) => m.text)).toEqual(["A un tratto", "A un tratto"]);
    expect(crutches[0].from).toBe(fixture.indexOf("A un tratto"));
    expect(crutches[1].from).toBe(fixture.indexOf("A un tratto", crutches[0].to));
    expect(r.measures.readability?.band).toBe("easy");
    expect(r.words).toBe(149);
    expect(r.measures.sentences).toBe(15);
    expect(r.measures.syllables).toBe(315);
    expect(r.measures.readability?.raw).toBeCloseTo(70.74496644295303, 10);
    // The fixture uses Italian guillemets: with the guillemets quote style the
    // dialogue share counts the quoted turns, not zero.
    expect(r.measures.speech).toBe(8);
  });

  it("reads un'Elena and all'Andrea as runs with the tail's offsets", () => {
    const text = "Poi un'Elena sorrise e all'Andrea parlò.";
    const md = segment(text);
    const runs = nameRuns(tokens(text), sentences(text, md, "it"), text, "it");
    expect(runs.map((r) => r.text)).toEqual(["Elena", "Andrea"]);
    expect(runs[0].from).toBe(text.indexOf("Elena"));
    expect(runs[1].from).toBe(text.indexOf("Andrea"));
    const e = "È Maria a parlare.";
    expect(nameRuns(tokens(e), sentences(e, segment(e), "it"), e, "it").map((r) => r.text)).toEqual(["Maria"]);
  });

  it("keeps Italian abbreviations and month names inside a sentence", () => {
    const text = "Il dott. Rossi arrivò il 12 gen. 2026 con la sig.ra Bianchi. Poi partirono.";
    expect(sentences(text, segment(text), "it")).toHaveLength(2);
    expect(sentences("Vedi la pag. 12 e la fig. 3. Poi chiudi.", segment("Vedi la pag. 12 e la fig. 3. Poi chiudi."), "it")).toHaveLength(2);
  });
});
