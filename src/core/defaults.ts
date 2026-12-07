// The default sets in the writer's language (1.0, SF 10; PLAN-1.0 Q1, Q2). Pure data and
// functions, no Obsidian imports: settings.ts builds `defaultsFor` on top of this file, and
// the setup reads `SETUP_NAMES`. Since 1.1.1 the sets are read off the settings table
// (core/settings-schema.ts): a key is in the sets when its row has a `lang`, and the pt-BR and
// Italian words are written there, beside the English defaults.
//
// What a set holds: the word-bearing settings only, the words Escrita writes into notes or
// reads as folder and note names (stage words, folders, unnumbered titles, submission
// results, the universe's words). Everything else, numbers and switches included, is the
// same in every language and comes from DEFAULT_SETTINGS.
//
// What a set never holds: property NAMES (`status`, `target`, `type`…). They are keys in
// the writer's notes and stay English in every set; a pt-BR vault with `status: rascunho`
// is the author's own. Rule 6 holds: every value here is still a setting the writer can
// change, and the author's values live in their data.json.
//
// Which set an install uses is the setting `defaultsLanguage` (PLAN-1.0, "Q1 as built"):
// a saved settings object without the key is "en" (a 0.9 install keeps every English
// default it relies on, and nothing has to be written for it); a fresh install takes
// `languageOf(locale())` once and saves it, so the set never moves when Obsidian's
// language changes later. Loading is `mergeDefaults(defaultsFor(lang), saved)`
// and `normalizeSettings` restores a blank field from the same set.

import type { EscritaSettings } from "../settings";
import { SETTINGS_SCHEMA, cloneValue, type KeysWith } from "./settings-schema";
import { DEFAULTS_LANGUAGES, isDefaultsLanguage, languageOf, type DefaultsLanguage } from "./language";

export { DEFAULTS_LANGUAGES, isDefaultsLanguage, languageOf, type DefaultsLanguage };

/**
 * The word-bearing settings, the keys every set lists (tests/defaults.test.ts checks that
 * both sets list exactly these, and that the "en" set equals DEFAULT_SETTINGS on each).
 *
 * Beyond the list in PLAN-1.0 (0.1), three more keys are word-bearing and in the sets:
 * `threadKeyword` (it pairs with `threadClosedWord`: `%% thread fechada: … %%` in Portuguese,
 * never `%% thread closed` there), the entry type `value`s and `formValues` (values written into
 * notes, like the stage words; the author's vault uses `personagem` and `conto`).
 * Left out on purpose: `placeholderMarker` (`XXX` is no word), `epubSceneBreak`, and every
 * property name. `snapshotsFolder` and `excludeFolders` are in the sets but not here: they
 * are `INSTALL_KEYS` (below).
 * `darlingsNote` and `globalDarlingsNote` are listed with the same value in both sets:
 * the pt-BR interface calls them "darlings" too.
 */
export const WORD_KEYS = [
  "stages", "chaptersFolder", "unnumberedTitles", "submissionResults", "exportFolder", "submissionsFolder",
  "darlingsNote", "globalDarlingsNote", "universeNote", "entryTypes", "formValues", "threadKeyword", "threadClosedWord",
  "screenplayTransitions", "screenplayMore", "screenplayContinued", "screenplayCredit", "screenplayTimes",
] as const;
export type WordKey = typeof WORD_KEYS[number];

/**
 * Keys a set holds that only an install takes, never the setup (PLAN-1.0, Wave 2 seams,
 * 2026-10-07): a fresh install gets them from its set (and a blank snapshots folder comes
 * back from it, through classify's `pluginRoot`), but the setup never lists or changes them, because they name where
 * things already are. `snapshotsFolder` is Escrita's own store (moving the setting would
 * orphan every snapshot) and `excludeFolders` is a list the writer curates. pt-BR uses
 * "Escrita/Versões" and "Modelos"; English is unchanged, and a 0.9 install (set "en") keeps
 * "Escrita/Snapshots" and "Templates".
 */
export const INSTALL_KEYS = ["snapshotsFolder", "excludeFolders"] as const;
export type InstallKey = typeof INSTALL_KEYS[number];

// WORD_KEYS stays an explicit tuple (its order is the setup's, pinned by the fixtures in
// tests/fixtures/setup); the table says which keys are word-bearing, and these two lines fail the
// build when the tuples and the table disagree, in either direction.
type Same<A, B> = [A] extends [B] ? ([B] extends [A] ? true : false) : false;
export type TupleMatchesTable = [Assert<Same<WordKey, KeysWith<"word">>>, Assert<Same<InstallKey, KeysWith<"install">>>];
type Assert<T extends true> = T;

/** Every key a set holds: the word-bearing keys and the install-only ones. */
export const SET_KEYS: readonly (WordKey | InstallKey)[] = [...WORD_KEYS, ...INSTALL_KEYS];

/** One language's set: every word-bearing and install-only key, complete (nested records too). */
export type LanguageDefaults = Pick<EscritaSettings, WordKey | InstallKey>;

function deepFreeze<T>(v: T): T {
  if (v && typeof v === "object" && !Object.isFrozen(v)) {
    for (const x of Object.values(v as Record<string, unknown>)) deepFreeze(x);
    Object.freeze(v);
  }
  return v;
}

/** One language's set, read off the settings table (core/settings-schema.ts): the English default or the pt-BR value of each key. */
function setOf(lang: DefaultsLanguage): LanguageDefaults {
  const out: Record<string, unknown> = {};
  for (const k of SET_KEYS) {
    const row = SETTINGS_SCHEMA[k] as { default: unknown; ptBR: unknown; it: unknown };
    out[k] = cloneValue(lang === "en" ? row.default : lang === "it" ? row.it : row.ptBR);
  }
  return out as unknown as LanguageDefaults;
}

/** The sets, frozen: read them, never hand them to live settings (use `overlayDefaults`). */
export const LANGUAGE_DEFAULTS: Readonly<Record<DefaultsLanguage, Readonly<LanguageDefaults>>> = deepFreeze({ en: setOf("en"), "pt-BR": setOf("pt-BR"), it: setOf("it") });

/**
 * `base` with one language's set laid over it: a complete, fresh settings object that
 * shares no object or array with `base` or the frozen sets, so live settings can be
 * mutated freely. `base` is DEFAULT_SETTINGS in practice (`defaultsFor` in settings.ts);
 * it is a parameter so this file needs no value import from settings.ts (settings.ts
 * imports this file: the other direction would be a cycle, and would pull Obsidian into
 * every test that reads the sets).
 */
export function overlayDefaults(base: EscritaSettings, lang: DefaultsLanguage): EscritaSettings {
  const set = LANGUAGE_DEFAULTS[isDefaultsLanguage(lang) ? lang : "en"];
  const out = { ...base } as Record<string, unknown>;
  // copy every nested value of the base first (stages may be the frozen DEFAULT_STAGES)
  for (const [k, v] of Object.entries(out)) {
    if (Array.isArray(v)) out[k] = [...(v as unknown[])];
    else if (v && typeof v === "object") out[k] = cloneRecord(v as Record<string, unknown>);
  }
  for (const k of SET_KEYS) {
    const v = set[k] as unknown;
    out[k] = v && typeof v === "object" ? cloneRecord(v as Record<string, unknown>) : v;
  }
  return out as unknown as EscritaSettings;
}

/** Two levels deep, enough for stages, entryTypes, formValues and features. */
function cloneRecord(r: Record<string, unknown>): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(r)) {
    out[k] = Array.isArray(v) ? [...(v as unknown[])] : v && typeof v === "object" ? { ...(v as Record<string, unknown>) } : v;
  }
  return out;
}

/**
 * The names the setup gives what it creates (boards 35-37), per language. Not settings:
 * the setup writes `homeNote` and the track folders from these, and the writer may rename
 * everything after. `homeNote` is not in the sets above because its default stays ""
 * (no home note) until the setup or the writer sets one.
 */
export interface SetupNames {
  /** vault path of the home note the setup creates */
  homeNote: string;
  /** the folder for contos and essays ("What do you write?": short fiction or both) */
  storiesFolder: string;
  /** the folder for books, one per subfolder (a novel or both) */
  booksFolder: string;
  /** every example's name starts with this; examples also carry `example: true` */
  examplePrefix: string;
  /** the example conto's basename (no `.md`), in `storiesFolder` */
  exampleStory: string;
  /** the example book's folder and book note basename, in `booksFolder` */
  exampleBook: string;
}

export const SETUP_NAMES: Readonly<Record<DefaultsLanguage, Readonly<SetupNames>>> = deepFreeze({
  en: {
    homeNote: "Home.md",
    storiesFolder: "Stories",
    booksFolder: "Books",
    examplePrefix: "Example · ",
    exampleStory: "Example · The crossing",
    exampleBook: "Example · The lighthouse",
  },
  it: {
    homeNote: "Inizio.md",
    storiesFolder: "Racconti",
    booksFolder: "Libri",
    examplePrefix: "Esempio · ",
    exampleStory: "Esempio · La traversata",
    exampleBook: "Esempio · Il faro",
  },
  "pt-BR": {
    homeNote: "Início.md",
    storiesFolder: "Contos",
    booksFolder: "Livros",
    examplePrefix: "Exemplo · ",
    exampleStory: "Exemplo · A travessia",
    exampleBook: "Exemplo · O farol",
  },
});

