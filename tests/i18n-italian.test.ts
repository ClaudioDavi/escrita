import { describe, expect, it, vi } from "vitest";

// Force Obsidian's interface language to Italian before src/i18n.ts is imported.
vi.mock("obsidian", () => ({
  getLanguage: () => "it",
  moment: { locale: () => "it" },
}));

import { fmt, lang, plural, registerStrings, unitAmount } from "../src/i18n";
import { coreStrings } from "../src/strings";

registerStrings(coreStrings);

describe("Italian number and plural formatting", () => {
  it("recognizes the Italian interface locale", () => {
    expect(lang()).toBe("it");
  });

  it("groups four-digit numbers as Italian prose does", () => {
    expect(fmt(9000)).toBe("9.000");
    expect(fmt(12480)).toBe("12.480");
    expect(fmt(0)).toBe("0");
    expect(fmt(999)).toBe("999");
  });

  it("uses one/other Italian unit strings", () => {
    expect(plural("common.unit.words", 1)).toBe("1 parola");
    expect(plural("common.unit.words", 2)).toBe("2 parole");
    expect(unitAmount("words", 9000)).toBe("9.000 parole");
    expect(unitAmount("characters", 1)).toBe("1 carattere");
  });
});
