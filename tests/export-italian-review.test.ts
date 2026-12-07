// Italian export regression review: preset labels, chapter headings, number grouping,
// DOCX `w:lang`, EPUB `dc:language`/`xml:lang`, ebook labels and file names. Adds the
// Italian gaps the existing export tests leave open (chapter headings, end mark, XHTML
// language, byline, keep-both names, fountain/markdown names, title-page grouping).
import { describe, expect, it } from "vitest";
import { chapterHeadings, exportDocOf, titlePageOf, type ExportDoc } from "../src/core/export-pipeline";
import { ITALIAN, PTBR, SHUNN, presetById, presetForLanguage } from "../src/core/presets";
import type { PieceUnit } from "../src/core/measure";
import { docxWriter } from "../src/export/writers/docx";
import { epubIdentifier, epubLayout, epubWriter, type EpubBook } from "../src/export/writers/epub";
import { exportFileName, keepBothName, presetLabel } from "../src/export/logic";
import { bookSource } from "./support/export-fixture";
import { readZip } from "./support/zip-reader";

const O = { placeholderMarker: "XXX" };
const MODIFIED = "2026-10-06T14:32:00Z";

const docOf = (preset = ITALIAN): ExportDoc => exportDocOf(bookSource(preset), O);

function openDocx(doc: ExportDoc, preset = ITALIAN): Record<string, string> {
  const bytes = docxWriter.write(doc, preset) as Uint8Array;
  return Object.fromEntries(readZip(bytes).map((e) => [e.path, e.text()]));
}

function epubBook(preset = ITALIAN): EpubBook {
  return {
    doc: docOf(preset),
    identifier: epubIdentifier("book/A Casa.md", "A Casa"),
    modified: MODIFIED,
    cover: null,
  };
}

function openEpub(preset = ITALIAN): Record<string, string> {
  const bytes = epubWriter.write(epubBook(preset), epubLayout(preset, "* * *")) as Uint8Array;
  return Object.fromEntries(readZip(bytes).map((e) => [e.path, e.text()]));
}

const paras = (xml: string) => xml.match(/<w:p>.*?<\/w:p>/g) ?? [];
const textOf = (p: string | undefined) =>
  ((p ?? "").match(/<w:t[^>]*>([^<]*)<\/w:t>/g) ?? []).map((t) => t.replace(/<[^>]+>/g, "")).join("");

describe("Italian preset labels", () => {
  it("picks Italiano for every Italian locale and keeps the other presets", () => {
    for (const locale of ["it", "it-IT", "IT_it"]) expect(presetForLanguage(locale).id, locale).toBe("it");
    expect(presetForLanguage("pt-BR").id).toBe("ptbr");
    expect(presetForLanguage("fr").id).toBe("shunn");
    expect(presetById("it")).toBe(ITALIAN);
  });

  it("ships Italian headings, labels, byline, end mark and A4", () => {
    expect(ITALIAN).toMatchObject({
      id: "it",
      language: "it",
      chapterHeading: "Capitolo {n}: {title}",
      byline: "di {name}",
      endMark: "FINE",
      contentsLabel: "Indice",
      coverLabel: "Copertina",
      startLabel: "Inizio del contenuto",
      countLabel: {
        words: "circa {n} parole",
        characters: "circa {n} caratteri",
        "characters-no-spaces": "circa {n} caratteri, spazi esclusi",
      },
    });
    expect([ITALIAN.page.width, ITALIAN.page.height]).toEqual([595.3, 841.9]);
    // never a copy of the English or the Brazilian preset
    expect(ITALIAN.chapterHeading).not.toBe(SHUNN.chapterHeading);
    expect(ITALIAN.chapterHeading).not.toBe(PTBR.chapterHeading);
    expect(ITALIAN.countLabel.words).not.toBe(SHUNN.countLabel.words);
    expect(ITALIAN.countLabel.words).not.toBe(PTBR.countLabel.words);
  });

  it("formats Italian chapter headings and leaves numbered titles without a title clean", () => {
    expect(chapterHeadings(
      [{ number: null, title: "Prologo" }, { number: 1, title: "L'arrivo" }, { number: 2, title: "La casa" }],
      ITALIAN.chapterHeading,
    )).toEqual(["Prologo", "Capitolo 1: L'arrivo", "Capitolo 2: La casa"]);
    expect(chapterHeadings([{ number: 1, title: "" }], ITALIAN.chapterHeading)).toEqual(["Capitolo 1"]);
  });
});

describe("Italian title page and number grouping", () => {
  const title = (unit: PieceUnit, amount: number) => {
    const d = docOf();
    d.count = { amount, unit };
    return titlePageOf(d, ITALIAN);
  };

  it("groups thousands with the Italian separator and uses the Italian byline", () => {
    expect(title("words", 12480)).toMatchObject({ count: "circa 12.500 parole", byline: "di Ana Souza" });
    expect(title("characters", 9000).count).toBe("circa 9.000 caratteri");
    expect(title("characters-no-spaces", 12480).count).toBe("circa 12.500 caratteri, spazi esclusi");
  });

  it("leaves the count empty for an empty work", () => {
    expect(title("words", 0).count).toBe("");
  });
});

describe("Italian DOCX", () => {
  const d = docOf();
  d.count = { amount: 12480, unit: "words" };
  const parts = openDocx(d);
  const xml = parts["word/document.xml"];

  it("writes the Italian language, A4 page and Italian title page", () => {
    expect(parts["word/styles.xml"]).toContain('w:lang w:val="it" w:eastAsia="it" w:bidi="ar-SA"');
    expect(xml).toContain('<w:pgSz w:w="11906" w:h="16838"/>');
    const p = paras(xml);
    expect(textOf(p[0])).toContain("circa 12.500 parole");
    expect(p.map(textOf)).toContain("di Ana Souza");
  });

  it("writes Italian chapter headings and the Italian end mark", () => {
    const heads = paras(xml).filter((p) => p.includes('w:val="Heading1"'));
    expect(heads.map(textOf)).toEqual(["Prólogo", "Capitolo 1: A chegada", "Capitolo 2: A casa"]);
    const p = paras(xml);
    expect(textOf(p[p.length - 1])).toBe("FINE");
  });
});

describe("Italian EPUB", () => {
  const parts = openEpub();
  const opf = parts["OEBPS/content.opf"];
  const nav = parts["OEBPS/nav.xhtml"];

  it("writes dc:language and xml:lang on the package and every XHTML page", () => {
    expect(opf).toContain("<dc:language>it</dc:language>");
    expect(opf).toContain('xml:lang="it"');
    expect(parts["OEBPS/toc.ncx"]).toContain('xml:lang="it"');
    for (const path of ["OEBPS/title.xhtml", "OEBPS/nav.xhtml", "OEBPS/chapter-1.xhtml", "OEBPS/chapter-2.xhtml"]) {
      expect(parts[path], path).toContain('lang="it" xml:lang="it"');
    }
  });

  it("uses the Italian contents, start and byline labels", () => {
    expect(nav).toContain("<h1>Indice</h1>");
    expect(nav).toContain("Inizio del contenuto");
    expect(parts["OEBPS/title.xhtml"]).toContain('<p class="byline">di Ana Souza</p>');
  });

  it("uses the Italian chapter headings", () => {
    expect(parts["OEBPS/chapter-1.xhtml"]).toContain("<h1>Prólogo</h1>");
    expect(parts["OEBPS/chapter-2.xhtml"]).toContain("<h1>Capitolo 1: A chegada</h1>");
  });

  it("epubLayout reads the Italian labels and the chosen scene break", () => {
    expect(epubLayout(ITALIAN, "* * *")).toMatchObject({
      language: "it",
      byline: "di {name}",
      contentsLabel: "Indice",
      coverLabel: "Copertina",
      startLabel: "Inizio del contenuto",
      sceneBreak: "* * *",
    });
  });
});

describe("Italian export file names", () => {
  const at = new Date(2026, 9, 5, 14, 32);

  it("labels the preset IT and names binary exports with it", () => {
    expect(presetLabel("it")).toBe("IT");
    expect(exportFileName("Il faro", "docx", "it")).toBe("Il faro (IT).docx");
    expect(exportFileName("Il faro", "epub", "it")).toBe("Il faro (IT).epub");
    expect(exportFileName("Il faro", "md", "it")).toBe("Il faro.md");
    expect(exportFileName("Il faro", "fountain", "it")).toBe("Il faro.fountain");
  });

  it("keeps both with the Italian preset label and the timestamp", () => {
    expect(keepBothName("Il faro", "docx", "it", at)).toBe("Il faro (IT) 2026-10-05 14h32.docx");
    expect(keepBothName("Il faro", "md", "it", at)).toBe("Il faro 2026-10-05 14h32.md");
  });
});
