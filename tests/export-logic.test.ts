import { describe, expect, it } from "vitest";
import type { ChapterRef } from "../src/core/book-source";
import { joinPath } from "../src/core/paths";
import { cleanExportChoices, type ExportChoice } from "../src/data";
import {
  authorOf, choiceOfLast, coverLink, coverMediaType, dropChoices, exportFileName, fileTitle, keepBothName, linkTarget, planChapters,
  presetLabel, renameChoices, stamp, whenText, dayMonthText,
} from "../src/export/logic";

const ch = (path: string, title: string, number: number | null, include = true): ChapterRef => ({ path, title, number, include });
const BOOK = [
  ch("A/Chapters/Prólogo.md", "Prólogo", null),
  ch("A/Chapters/01 A chegada.md", "A chegada", 1),
  ch("A/Chapters/02 Rascunho.md", "Rascunho", 2, false),
  ch("A/Chapters/03 A casa.md", "A casa", 3),
  ch("A/Chapters/04 O porão.md", "O porão", 4),
  ch("A/Chapters/Epílogo.md", "Epílogo", null),
];
const FORMAT = "Capítulo {n} — {title}";

describe("planChapters (Q4, Q5)", () => {
  it("takes every included chapter, numbering by ordinal and leaving compile: false out", () => {
    const p = planChapters(BOOK, { mode: "all" }, FORMAT);
    expect(p.chosen.map((c) => c.heading)).toEqual(["Prólogo", "Capítulo 1 — A chegada", "Capítulo 2 — A casa", "Capítulo 3 — O porão", "Epílogo"]);
    expect(p.left.map((c) => c.title)).toEqual(["Rascunho"]);
    expect(p.included).toHaveLength(5);
  });
  it("keeps the numbers when a range or a pick narrows the list", () => {
    const range = planChapters(BOOK, { mode: "range", from: 4, to: 4 }, FORMAT);
    expect(range.chosen.map((c) => c.heading)).toEqual(["Capítulo 3 — O porão"]);
    const pick = planChapters(BOOK, { mode: "pick", paths: ["A/Chapters/04 O porão.md", "A/Chapters/Prólogo.md", "gone.md"] }, FORMAT);
    expect(pick.chosen.map((c) => c.heading)).toEqual(["Prólogo", "Capítulo 3 — O porão"]);
  });
  it("clamps and swaps a range, and never picks a left-out chapter", () => {
    expect(planChapters(BOOK, { mode: "range", from: 0, to: 2 }, FORMAT).chosen).toHaveLength(2);
    expect(planChapters(BOOK, { mode: "range", from: 4, to: 2 }, FORMAT).chosen.map((c) => c.ref.title)).toEqual(["A chegada", "A casa", "O porão"]);
    expect(planChapters(BOOK, { mode: "range", from: 4, to: 99 }, FORMAT).chosen.map((c) => c.ref.title)).toEqual(["O porão", "Epílogo"]);
    expect(planChapters(BOOK, { mode: "range", from: 9, to: 12 }, FORMAT).chosen).toEqual([]);
    expect(planChapters(BOOK, { mode: "pick", paths: ["A/Chapters/02 Rascunho.md"] }, FORMAT).chosen).toEqual([]);
  });
});

describe("planChapters with nothing to take", () => {
  const ALL_OUT = [ch("A/Chapters/01 Um.md", "Um", 1, false), ch("A/Chapters/Dois.md", "Dois", null, false)];
  const noNumbers = [ch("A/Chapters/Prólogo.md", "Prólogo", null), ch("A/Chapters/Epílogo.md", "Epílogo", null)];
  const selections = [
    { mode: "all" as const },
    { mode: "range" as const, from: 1, to: 1 },
    { mode: "pick" as const, paths: ["A/Chapters/01 Um.md"] },
  ];
  it("gives an empty plan for an empty book in every mode", () => {
    for (const sel of selections) {
      const p = planChapters([], sel, FORMAT);
      expect(p.chosen).toEqual([]);
      expect(p.included).toEqual([]);
      expect(p.left).toEqual([]);
    }
  });
  it("gives an empty plan when every chapter is compile: false, and leaves them all out", () => {
    for (const sel of selections) {
      const p = planChapters(ALL_OUT, sel, FORMAT);
      expect(p.chosen).toEqual([]);
      expect(p.included).toEqual([]);
      expect(p.left).toEqual(ALL_OUT);
    }
  });
  it("headings are the titles when no chapter has a number", () => {
    const p = planChapters(noNumbers, { mode: "all" }, FORMAT);
    expect(p.chosen.map((c) => c.heading)).toEqual(["Prólogo", "Epílogo"]);
    expect(planChapters(noNumbers, { mode: "range", from: 1, to: 1 }, FORMAT).chosen.map((c) => c.heading)).toEqual(["Prólogo"]);
  });
});

describe("file names (Q3, G1)", () => {
  it("names a Markdown export <title>.md and a DOCX <title> (<preset>).docx", () => {
    expect(exportFileName("O porão", "md", "shunn")).toBe("O porão.md");
    expect(exportFileName("O porão", "docx", "shunn")).toBe("O porão (Shunn).docx");
    expect(exportFileName("A Casa", "docx", "ptbr")).toBe("A Casa (pt-BR).docx");
    // D2: an EPUB names its preset too, so two presets don't overwrite each other
    expect(exportFileName("A Casa", "epub", "ptbr")).toBe("A Casa (pt-BR).epub");
    expect(exportFileName("A Casa", "epub", "shunn")).toBe("A Casa (Shunn).epub");
    expect(exportFileName("Il faro", "docx", "it")).toBe("Il faro (IT).docx");
    expect(exportFileName("Il faro", "epub", "it")).toBe("Il faro (IT).epub");
    expect(presetLabel("custom")).toBe("custom");
  });
  it("keeps both with the export's date and time", () => {
    const at = new Date(2026, 9, 5, 14, 32);
    expect(stamp(at)).toBe("2026-10-05 14h32");
    expect(keepBothName("O porão", "docx", "shunn", at)).toBe("O porão (Shunn) 2026-10-05 14h32.docx");
    expect(keepBothName("O porão", "md", "shunn", at)).toBe("O porão 2026-10-05 14h32.md");
    expect(keepBothName("O porão", "epub", "ptbr", at)).toBe("O porão (pt-BR) 2026-10-05 14h32.epub");
    expect(stamp(new Date(2026, 0, 3, 4, 5))).toBe("2026-01-03 04h05");
  });
  it("makes a safe title, never empty", () => {
    expect(fileTitle('A: "casa"? #1 [x]')).toBe("A casa 1 x");
    expect(fileTitle("Fim...")).toBe("Fim");
    expect(fileTitle("///")).toBe("Export");
  });
  it("joins the folder without doubled slashes", () => {
    expect(joinPath("Escrita/Exports", "a.md")).toBe("Escrita/Exports/a.md");
    expect(joinPath("/Escrita//Exports/", "a.md")).toBe("Escrita/Exports/a.md");
    expect(joinPath("", "a.md")).toBe("a.md");
  });
});

describe("author and links (Q2, Q7)", () => {
  const s = { authorProperty: "author", authorName: "Ana Souza", authorSurname: "", contactLines: "Rua A\n\n  ana@x.com \r\n" };
  it("reads the settings, with the last word as surname", () => {
    expect(authorOf(s, {})).toEqual({ name: "Ana Souza", surname: "Souza", contact: ["Rua A", "ana@x.com"] });
    expect(authorOf({ ...s, authorSurname: "de Souza" }, null).surname).toBe("de Souza");
  });
  it("lets an author property override the name, and its own last word the surname", () => {
    expect(authorOf({ ...s, authorSurname: "de Souza" }, { author: "Beto Lima" })).toMatchObject({ name: "Beto Lima", surname: "Lima" });
    expect(authorOf({ ...s, authorName: "Claudio", authorSurname: "Davi" }, {})).toMatchObject({ name: "Claudio Davi", surname: "Davi" });
    expect(authorOf({ ...s, authorName: "Ana", authorSurname: "" }, {}).name).toBe("Ana");
    expect(authorOf({ ...s, authorSurname: "de Souza" }, {}).name).toBe("Ana Souza");
    expect(authorOf(s, { author: 3 }).name).toBe("Ana Souza");
  });
  it("reads the author from the property the setting names, and ignores `author` then", () => {
    expect(authorOf({ ...s, authorProperty: "autor" }, { autor: "Beto Lima", author: "Zed" }).name).toBe("Beto Lima");
    expect(authorOf({ ...s, authorProperty: "autor" }, { author: "Zed" }).name).toBe("Ana Souza");
    expect(authorOf({ ...s, authorProperty: " " }, { author: "Zed" }).name).toBe("Ana Souza");
  });
  it("has no name, no surname", () => {
    expect(authorOf({ authorProperty: "author", authorName: "", authorSurname: "", contactLines: "" }, {})).toEqual({ name: "", surname: "", contact: [] });
  });
  it("takes the target of a wikilink property", () => {
    expect(linkTarget("[[Dedicatória]]")).toBe("Dedicatória");
    expect(linkTarget(" [[Notas/Dedicatória#x|aliás]] ")).toBe("Notas/Dedicatória");
    expect(linkTarget("Dedicatória")).toBe("Dedicatória");
    expect(linkTarget("[[]]")).toBeNull();
    expect(linkTarget(["a"])).toBeNull();
    expect(linkTarget(undefined)).toBeNull();
  });
});

describe("last export (Q17)", () => {
  it("formats a time in a locale and survives a bad one", () => {
    expect(whenText("2026-10-03T14:32:00", "pt-BR")).toBe("3 out, 14:32");
    expect(whenText("2026-10-03T14:32:00", "en")).toBe("3 Oct, 14:32");
    expect(whenText("2026-10-03T09:05:00", "en")).toBe("3 Oct, 09:05");
    expect(dayMonthText(new Date(2026, 8, 28), "pt-BR")).toBe("28 set");
    expect(whenText("2026-10-03T14:32:00", "xx-invalid-tag-!!")).toBe("2026-10-03T14:32:00");
    expect(whenText("nonsense", "en")).toBe("nonsense");
  });
  const last = {
    format: "docx" as const, preset: "ptbr", whole: true, chapters: { mode: "pick" as const, paths: ["Books/A/Chapters/x.md"] },
    chapterCount: 14, at: "2026-10-03T14:32:00.000Z", path: "Escrita/Exports/A (pt-BR).docx",
  };
  it("is the choice to repeat", () => {
    expect(choiceOfLast(last)).toMatchObject({ format: "docx", preset: "ptbr", whole: true, chapters: last.chapters });
  });

  const make = (): Record<string, ExportChoice> => ({
    "Books/A.md": { format: "docx", preset: "ptbr", whole: true, chapters: { mode: "pick", paths: ["Books/A/Chapters/x.md", "Books/A/Chapters/y.md"] }, last: structuredClone(last) },
    "Notes/conto.md": { format: "md", preset: "shunn", whole: false },
  });
  it("follows a renamed note, its chapters and its last file", () => {
    const c = make();
    expect(renameChoices(c, "Books/A.md", "Books/B.md")).toBe(true);
    expect(Object.keys(c).sort()).toEqual(["Books/B.md", "Notes/conto.md"]);
    expect(renameChoices(c, "Books/A", "Books/B")).toBe(true);
    expect(c["Books/B.md"].chapters).toEqual({ mode: "pick", paths: ["Books/B/Chapters/x.md", "Books/B/Chapters/y.md"] });
    expect(renameChoices(c, "Escrita/Exports/A (pt-BR).docx", "Escrita/Exports/B (pt-BR).docx")).toBe(true);
    expect(c["Books/B.md"].last!.path).toBe("Escrita/Exports/B (pt-BR).docx");
    expect(renameChoices(c, "nothing", "else")).toBe(false);
  });
  it("a renamed export folder is not a move: folder and path follow together", () => {
    const c = make();
    const l = c["Books/A.md"].last!;
    l.path = "Escrita/Exports/A (pt-BR).docx";
    l.folder = "Escrita/Exports";
    l.name = "A (pt-BR).docx";
    expect(renameChoices(c, "Escrita/Exports", "Escrita/Out")).toBe(true);
    expect(l.path).toBe("Escrita/Out/A (pt-BR).docx");
    expect(l.folder).toBe("Escrita/Out");
    expect(lastInPlace(l)).toBe(true);
  });
  it("drops a deleted work's choices and ticked chapters, and keeps a last file's record", () => {
    const c = make();
    expect(dropChoices(c, "Books/A/Chapters/x.md")).toBe(true);
    expect(c["Books/A.md"].chapters).toEqual({ mode: "pick", paths: ["Books/A/Chapters/y.md"] });
    expect(c["Books/A.md"].last!.chapters).toEqual({ mode: "pick", paths: [] });
    expect(dropChoices(c, "Escrita/Exports/A (pt-BR).docx")).toBe(false);
    expect(c["Books/A.md"].last).toBeDefined();
    expect(dropChoices(c, "Notes/conto.md")).toBe(true);
    expect(Object.keys(c)).toEqual(["Books/A.md"]);
    expect(dropChoices(c, "Books/A.md")).toBe(true);
    expect(c).toEqual({});
  });
});

describe("cleanExportChoices", () => {
  it("keeps old entries and drops what is not a choice", () => {
    const out = cleanExportChoices({
      "a.md": { format: "md", preset: "shunn", whole: false },
      "b.md": { format: "rtf", preset: "shunn", whole: false },
      "c.md": { format: "docx", preset: "ptbr", whole: true, chapters: { mode: "range", from: 2.7, to: 5 },
        last: { format: "docx", preset: "ptbr", whole: true, chapters: { mode: "bogus" }, at: "2026-10-05T10:00:00Z", path: "x.docx", chapterCount: 3 } },
      "d.md": { format: "docx", preset: "ptbr", whole: true, chapters: { mode: "pick", paths: ["x", 3] }, last: { format: "docx", preset: "ptbr", whole: true, at: "t", path: "" } },
    });
    expect(Object.keys(out)).toEqual(["a.md", "c.md", "d.md"]);
    expect(out["a.md"]).toEqual({ format: "md", preset: "shunn", whole: false });
    expect(out["c.md"].chapters).toEqual({ mode: "range", from: 2, to: 5 });
    expect(out["c.md"].last).toMatchObject({ chapters: { mode: "all" }, chapterCount: 3, path: "x.docx" });
    expect(out["d.md"].chapters).toEqual({ mode: "pick", paths: ["x"] });
    expect(out["d.md"].last).toBeUndefined();
    expect(cleanExportChoices(null)).toEqual({});
    expect(cleanExportChoices([1])).toEqual({});
  });
});

import { canRepeat, lastInPlace, placeOf, renameChoices as renameChoicesAgain } from "../src/export/logic";

describe("repeating an export (Q17)", () => {
  const last = { format: "docx" as const, preset: "shunn", whole: false, chapters: { mode: "all" as const }, at: "t", path: "E/a.docx", folder: "E", name: "a.docx", source: "B/C.md" };
  it("knows a file that moved or was renamed, and takes old data as in place", () => {
    expect(lastInPlace(last)).toBe(true);
    expect(lastInPlace({ ...last, path: "E/b.docx" })).toBe(false);
    expect(lastInPlace({ ...last, path: "F/a.docx" })).toBe(false);
    expect(lastInPlace({ ...last, folder: undefined, name: undefined, path: "Z/q.docx" })).toBe(true);
    expect(placeOf("E/F/a.docx")).toEqual({ folder: "E/F", name: "a.docx" });
    expect(placeOf("a.docx")).toEqual({ folder: "", name: "a.docx" });
  });
  it("repeats a chapter only from that chapter, a whole book from anywhere", () => {
    expect(canRepeat(last, { whole: false, inBook: true, path: "B/C.md" })).toBe(true);
    expect(canRepeat(last, { whole: false, inBook: true, path: "B/D.md" })).toBe(false);
    expect(canRepeat(last, { whole: true, inBook: true, path: "B.md" })).toBe(false);
    expect(canRepeat({ ...last, whole: true }, { whole: true, inBook: true, path: "B/D.md" })).toBe(true);
    expect(canRepeat({ ...last, source: undefined }, { whole: false, inBook: false, path: "x.md" })).toBe(true);
  });
  it("the source follows a rename", () => {
    const choices = { "B.md": { format: "docx" as const, preset: "shunn", whole: false, last: { ...last } } };
    expect(renameChoicesAgain(choices, "B/C.md", "B/Z.md")).toBe(true);
    expect(choices["B.md"].last.source).toBe("B/Z.md");
  });
});

describe("the cover property (Q8, D3)", () => {
  it("reads the link of a wikilink, an embed, a nested list or plain text", () => {
    expect(coverLink("[[capa.png]]")).toBe("capa.png");
    expect(coverLink("![[img/capa.jpg|x]]")).toBe("img/capa.jpg");
    expect(coverLink([["capa.png"]])).toBe("capa.png");
    expect(coverLink("capa.png")).toBe("capa.png");
    expect(coverLink("")).toBeNull();
    expect(coverLink(undefined)).toBeNull();
    expect(coverLink(3)).toBeNull();
  });

  it("tells JPEG and PNG by their first bytes, nothing else", () => {
    expect(coverMediaType(Uint8Array.from([0xff, 0xd8, 0xff, 0xdb]))).toBe("image/jpeg");
    expect(coverMediaType(Uint8Array.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))).toBe("image/png");
    expect(coverMediaType(Uint8Array.from([0x47, 0x49, 0x46, 0x38]))).toBeNull();
    expect(coverMediaType(new Uint8Array(0))).toBeNull();
  });
});
