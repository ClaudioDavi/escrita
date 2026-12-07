import { describe, it, expect } from "vitest";
import { builtinTitlesText } from "../src/universe/names-settings";
import { NAME_TITLES } from "../src/core/name-titles";

const alsoEn = (l: string) => `(+en ${l})`;
const alsoIt = (l: string) => `(+it ${l})`;

describe("builtinTitlesText", () => {
  it("names the Portuguese table, then the English one, for pt-BR", () => {
    const s = builtinTitlesText("pt-BR", "en", alsoEn, alsoIt);
    expect(s.startsWith("dona, dom, seu")).toBe(true);
    expect(s).toContain("(+en mr, mrs, ms");
  });
  it("names only the English table for en", () => {
    const s = builtinTitlesText("en", "pt-BR", alsoEn, alsoIt);
    expect(s).toBe(NAME_TITLES.en.map((x) => x.toLowerCase()).join(", "));
  });
  it("names only the Italian table for it", () => {
    const s = builtinTitlesText("it", "en", alsoEn, alsoIt);
    expect(s).toBe(NAME_TITLES.it.map((x) => x.toLowerCase()).join(", "));
  });
  it("follows the Obsidian locale on auto, and names all three when it is neither", () => {
    expect(builtinTitlesText("auto", "en-GB", alsoEn, alsoIt)).not.toContain("dona");
    expect(builtinTitlesText("auto", "pt_BR", alsoEn, alsoIt)).toContain("dona");
    const none = builtinTitlesText("auto", "fr", alsoEn, alsoIt);
    expect(none).toContain("dona");
    expect(none).toContain("(+en ");
    expect(none).toContain("(+it signor, signore");
  });
});
