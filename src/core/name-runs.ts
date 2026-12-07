// Candidate names: the capitalized words and runs a text uses mid-sentence (0.9, U 2.5;
// PLAN-0.9 Q2, Q3). Pure: no Obsidian imports. Shared by the lens's names rule
// (lens/rules-names.ts, over the lens's own mask) and the universe's on-demand
// `universe-names` index (universe/names-index.ts, over `namesMask`), so the in-note
// count and the cross-work count always find the same runs. Neither module imports the
// other; both import this.
//
// A run (the rules):
// - Words by the shared word rule (core/tokens.ts) that start with an uppercase letter,
//   one after the other, separated only by spaces or tabs in the mask (never a line
//   break, never punctuation: "Sr. Almeida" is two runs, "Sr" and "Almeida").
// - A joiner (NAME_JOINERS, lowercase as written) between two capitalized words joins
//   them: "Maria das Dores", "João da Silva". A run never starts or ends with a joiner.
// - Sentence starts (core/sentences.ts; the first word at or after a sentence's `from`,
//   so after a dialogue travessão too) are not names. A run whose first word starts a
//   sentence: when that word is a stop word of `lang` (core/stem isStopWord: "A Joana",
//   "Em Lisboa"), it is dropped and the rest of the run is the candidate; otherwise the
//   whole run is skipped ("Depois Teodoro", "Rio Pequeno corria"). The rule errs toward
//   silence.
// - English "I" and its contractions never start a run, and a contraction never joins one
//   ("I'm Maria" gives "Maria"): they are capitalized mid-sentence and would recur.
// - Name titles stay in the run ("Padre Antônio"); a run that is only a title is the
//   caller's to drop (NamesPort.isKnownName answers true for it).
// `lang` null (the language off): no stop words and no joiners, so a run at a sentence
// start is always skipped.

import type { Markdown } from "./markdown";
import { foldName } from "./names";
import type { Sentence } from "./sentences";
import { normalizeWord, type StemLang } from "./stem";
import { italianNameElisionTail } from "./stem/it";
import { isStopWord } from "./stem/stopwords";
import type { Token } from "./tokens";
import { readMask } from "./wordcount";

/** One candidate name, as written, with its document offsets. */
export interface NameRun {
  from: number;
  to: number;
  /** the run as written in the mask, words joined by one space: "Rio Pequeno" */
  text: string;
  /** the document slice from the first written token to the last: "L'Aquila" while text is "Aquila" */
  written: string;
  /** foldName(text): what counts, "Not names" and the known-name test compare */
  key: string;
}

/** Lowercase words that join two capitalized words into one name, by language. */
export const NAME_JOINERS: Record<StemLang, readonly string[]> = {
  pt: ["de", "da", "do", "das", "dos"],
  it: ["di", "de", "del", "dello", "della", "dei", "degli", "delle", "da"],
  en: [],
};

const GAP = /^[ \t]+$/;
/** English "I" and its contractions ("I'm", "I'll"): capitalized everywhere, never a name's first word. */
const PRONOUN_I = /^I(?:['’]\p{Ll}+)?$/u;
/** A contraction of "I" never joins a run either ("Maria I'm"); a bare "I" may end one ("Pedro I"). */
const PRONOUN_I_CONTRACTED = /^I['’]\p{Ll}+$/u;

function capitalized(w: string): boolean {
  const c = w[0];
  return c !== c.toLowerCase() && c === c.toUpperCase();
}

/**
 * The candidate names of a mask, in document order. `toks` are tokens(mask) and `sents`
 * sentences(mask, md, lang), so the offsets match the document.
 */
export function nameRuns(
  toks: readonly Token[],
  sents: readonly Sentence[],
  mask: string,
  lang: StemLang | null,
): NameRun[] {
  const joiners = lang ? NAME_JOINERS[lang] : [];
  // token indexes that start a sentence: the first token at or after each sentence's from
  const starts = new Set<number>();
  let t = 0;
  for (const s of sents) {
    while (t < toks.length && toks[t].from < s.from) t++;
    if (t < toks.length && toks[t].from < s.to) starts.add(t);
  }
  // Italian elided names: `d'Andrea` and `L'Andrea` start with an article/preposition.
  // Keep the written token so a run like `Gabriele d'Annunzio` is not split at the
  // apostrophe; use the tail only when the elided token itself starts the run.
  // Uppercase bare D stays whole (D'Angelo/D'Andrea are surnames).
  const units = toks.map((tk) => {
    if (lang === "it") {
      const tail = italianNameElisionTail(tk.text);
      if (tail && capitalized(tail)) {
        return { from: tk.from, to: tk.to, text: tk.text, elided: true, tail, tailFrom: tk.to - tail.length };
      }
    }
    return { from: tk.from, to: tk.to, text: tk.text, elided: false, tail: "", tailFrom: tk.from };
  });
  const leadText = (u: typeof units[number]): string => (u.elided ? u.tail : u.text);
  const leadFrom = (u: typeof units[number]): number => (u.elided ? u.tailFrom : u.from);
  const out: NameRun[] = [];
  let i = 0;
  while (i < units.length) {
    if (!capitalized(leadText(units[i])) || PRONOUN_I.test(leadText(units[i]))) { i++; continue; }
    // extend the run: first..last are token indexes of capitalized words (joiners between)
    let last = i;
    for (;;) {
      const a = units[last];
      const b = units[last + 1];
      if (!b || !GAP.test(mask.slice(a.to, b.from))) break;
      if ((capitalized(b.text) || b.elided) && !PRONOUN_I_CONTRACTED.test(b.text)) { last += 1; continue; }
      const c = units[last + 2];
      if (c && joiners.includes(b.text) && (capitalized(c.text) || c.elided) && GAP.test(mask.slice(b.to, c.from))) { last += 2; continue; }
      break;
    }
    let first = i;
    i = last + 1;
    if (starts.has(first) && !units[first].elided) {
      // a name that starts a sentence loses a leading stop word; otherwise the run is skipped.
      // An elided article/preposition already was the leading stop word.
      if (!lang || !isStopWord(normalizeWord(units[first].text), lang)) continue;
      first += 1;
      if (first > last) continue;
      if (!capitalized(units[first].text) && !units[first].elided) first += 1;   // a joiner can't lead
      if (first > last) continue;
    }
    if (first === last && leadText(units[first]).length < 2) continue;
    const words: string[] = [];
    for (let k = first; k <= last; k++) words.push(k === first ? leadText(units[k]) : units[k].text);
    const text = words.join(" ");
    out.push({ from: leadFrom(units[first]), to: units[last].to, text, written: mask.slice(units[first].from, units[last].to), key: foldName(text) });
  }
  return out;
}

/** The mask the `universe-names` index reads: core/wordcount readMask with "Skip quotations" off, the same text the lens reads then. */
export function namesMask(md: Markdown): string {
  return readMask(md, { skipQuotes: false });
}
