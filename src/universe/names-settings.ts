// Pure helpers for the "Names" rows of the universe settings (0.7; no Obsidian
// imports): which built-in titles to name in the extra titles description.

import { matchLang } from "../core/names";
import { NAME_TITLES } from "../core/name-titles";

const lower = (list: readonly string[]): string => list.map((x) => x.toLowerCase()).join(", ");

/**
 * The built-in titles for the writing language, as the description names them:
 * Portuguese gives its own table and then the English one in brackets; English gives
 * its own; Italian gives its own; an unknown language gives all three, Portuguese first.
 * `alsoEn` wraps the English list ("(and {list} in English)") and `alsoIt` the Italian one.
 */
export function builtinTitlesText(
  language: "auto" | "pt-BR" | "en" | "it",
  locale: string,
  alsoEn: (list: string) => string,
  alsoIt: (list: string) => string,
): string {
  const lang = matchLang(language, locale);
  if (lang === "en") return lower(NAME_TITLES.en);
  if (lang === "it") return lower(NAME_TITLES.it);
  const pt = `${lower(NAME_TITLES.pt)} ${alsoEn(lower(NAME_TITLES.en))}`;
  return lang === "pt" ? pt : `${pt} ${alsoIt(lower(NAME_TITLES.it))}`;
}
