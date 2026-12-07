// Italian word profile: implementation of the published Snowball Italian algorithm.
// https://snowballstem.org/algorithms/italian/stemmer.html
// The name profile deliberately skips morphology, as in the other language adapters.
import type { StemProfile } from "./index";

// Snowball 3.1's elision set, in the published order. Kept apart from the lens's
// broader lexical view below so `stemIt` stays byte-for-byte comparable with the
// official algorithm (the extra `coll'` is a lens-only convenience).
const STEM_ELISION = /^(?:d|l|m|s|t|v|all|dall|dell|gl|nell|quell|quest|sull|tutt|un)'(?=.)/;
// The lens reads elided articles/prepositions as their lexical word: l'amore and
// coll'acqua must reach the echo/name rules as amore/acqua. `coll'` is not in the
// official stemmer set; it is included here only for lexical comparison.
const LENS_ELISION = /^(?:d|l|m|s|t|v|all|dall|dell|gl|nell|quell|quest|sull|tutt|un|coll)'(?=.)/;

/** The word after an Italian elision, for lexical (not stem) comparisons. */
export function italianLexicalWord(w: string): string {
  return w.replace(/’/g, "'").replace(LENS_ELISION, "");
}

/** The tail of an elided name (`d'Andrea` → `Andrea`), or null when the token is not one. */
export function italianNameElisionTail(w: string): string | null {
  const s = w.replace(/’/g, "'");
  const m = /^(\p{L}+)'/u.exec(s);
  if (!m || m[0].length >= s.length) return null;
  const prefix = m[1];
  const lower = prefix.toLowerCase();
  const lowerOnly = ["d", "m", "s", "t", "v"];
  const articles = ["l", "all", "dall", "dell", "gl", "nell", "quell", "quest", "sull", "tutt", "un"];
  if (!lowerOnly.includes(lower) && !articles.includes(lower)) return null;
  // Lowercase d'/dell'/dall' is an article or preposition; a capital bare D or a
  // capital Dell/Dall is a surname particle (D'Angelo, Dell'Olio, Dall'Acqua).
  if (prefix !== lower && (lowerOnly.includes(lower) || lower === "dell" || lower === "dall")) return null;
  return s.slice(m[0].length);
}

/** Official Snowball elision step, before the prelude. */
function italianStemWord(w: string): string {
  return w.replace(/’/g, "'").replace(STEM_ELISION, "");
}

export function italianGerundBase(w: string): string {
  return italianLexicalWord(w).replace(/(ando|endo)(?:(?:me|te|se|ce|ve|glie)(?:lo|la|li|le|ne)|mi|ti|si|ci|vi|lo|la|li|le|ne|gli)$/, "$1");
}

const VOWEL = /[aeiouàèìòù]/;
const PRONOUN = /(?:gliela|gliele|glieli|glielo|gliene|sene|mela|mele|meli|melo|mene|tela|tele|teli|telo|tene|cela|cele|celi|celo|cene|vela|vele|veli|velo|vene|ci|gli|la|le|li|lo|mi|ne|si|ti|vi)$/;
const STANDARD = /(?:anza|anze|ico|ici|ica|ice|iche|ichi|ismo|ismi|abile|abili|ibile|ibili|ista|iste|isti|istà|istè|istì|oso|osi|osa|ose|mente|atrice|atrici|ante|anti|azione|azioni|atore|atori|logia|logie|uzione|uzioni|usione|usioni|enza|enze|amento|amenti|imento|imenti|amente|ità|ivo|ivi|iva|ive)$/;
const VERB = /(?:ammo|ando|ano|are|arono|asse|assero|assi|assimo|ata|ate|ati|ato|ava|avamo|avano|avate|avi|avo|emmo|enda|ende|endi|endo|erà|erai|eranno|ere|erebbe|erebbero|erei|eremmo|eremo|ereste|eresti|erete|erò|erono|essero|ete|eva|evamo|evano|evate|evi|evo|iamo|immo|irà|irai|iranno|ire|irebbe|irebbero|irei|iremmo|iremo|ireste|iresti|irete|irò|irono|isca|iscano|isce|isci|isco|iscono|issero|ita|ite|iti|ito|iva|ivamo|ivano|ivate|ivi|ivo|ono|uta|ute|uti|uto|ar|ir)$/;

/** Region following the first vowel-consonant pair at or after `from`. */
function region(w: string, from: number): number {
  for (let i = from + 1; i < w.length; i++) {
    if (VOWEL.test(w[i - 1]) && !VOWEL.test(w[i])) return i + 1;
  }
  return w.length;
}

function verbRegion(w: string): number {
  if (w.startsWith("divan")) return 5;
  if (w.length < 3) return w.length;
  if (VOWEL.test(w[0]) && VOWEL.test(w[1])) {
    for (let i = 2; i < w.length; i++) if (!VOWEL.test(w[i])) return i + 1;
  } else if (!VOWEL.test(w[1])) {
    for (let i = 2; i < w.length; i++) if (VOWEL.test(w[i])) return i + 1;
  } else return 3;
  return w.length;
}

function prelude(w: string): string {
  const grave: Record<string, string> = { á: "à", é: "è", í: "ì", ó: "ò", ú: "ù" };
  const chars = [...w.replace(/[áéíóú]/g, c => grave[c]).replace(/qu/g, "qU")];
  for (let i = 1; i + 1 < chars.length; i++) {
    if (/[iu]/.test(chars[i]) && VOWEL.test(chars[i - 1]) && VOWEL.test(chars[i + 1])) chars[i] = chars[i].toUpperCase();
  }
  return chars.join("");
}

function removeIn(w: string, suffix: RegExp, start: number): string {
  const m = suffix.exec(w);
  return m && m.index >= start ? w.slice(0, m.index) : w;
}

function standardSuffix(w: string, rv: number, r1: number, r2: number): string {
  const m = STANDARD.exec(w);
  if (!m) return w;
  const suffix = m[0];
  const start = suffix === "amente" ? r1 : /^(?:am|im)ent[oi]$/.test(suffix) ? rv : r2;
  if (m.index < start) return w;
  let base = w.slice(0, m.index);
  if (/^(?:azione|azioni|atore|atori)$/.test(suffix)) return removeIn(base, /ic$/, r2);
  if (/^logi[ae]$/.test(suffix)) return base + "log";
  if (/^u[sz]ion[ei]$/.test(suffix)) return base + "u";
  if (/^enz[ae]$/.test(suffix)) return base + "ente";
  if (suffix === "amente") {
    const trimmed = removeIn(base, /(?:iv|os|ic|abil)$/, r2);
    if (trimmed !== base && base.endsWith("iv")) return removeIn(trimmed, /at$/, r2);
    return trimmed;
  }
  if (suffix === "ità") return removeIn(base, /(?:abil|ic|iv)$/, r2);
  if (/^iv[oaie]$/.test(suffix)) {
    const trimmed = removeIn(base, /at$/, r2);
    if (trimmed !== base) base = removeIn(trimmed, /ic$/, r2);
  }
  return base;
}

export function stemIt(w: string, profile: StemProfile): string {
  if (profile === "name") return w;
  let s = prelude(italianStemWord(w));
  const rv = verbRegion(s);
  const r1 = region(s, 0);
  const r2 = region(s, r1);
  const pronoun = PRONOUN.exec(s);
  if (pronoun) {
    const base = s.slice(0, pronoun.index);
    const ending = /(?:ando|endo|ar|er|ir)$/.exec(base);
    if (ending && ending.index >= rv) s = /[aei]r$/.test(base) ? base + "e" : base;
  }
  const reduced = standardSuffix(s, rv, r1, r2);
  // Snowball searches verb endings inside RV: a longer ending outside RV must not
  // hide a shorter one inside it (amavano → amav, not amavan).
  s = reduced === s ? s.slice(0, rv) + s.slice(rv).replace(VERB, "") : reduced;
  const vowel = /[aeioàèìò]$/.exec(s);
  if (vowel && vowel.index >= rv) {
    s = s.slice(0, -1);
    s = removeIn(s, /i$/, rv);
  }
  if (/[cg]h$/.test(s) && s.length - 2 >= rv) s = s.slice(0, -1);
  return s.replace(/[IU]/g, c => c.toLowerCase());
}
