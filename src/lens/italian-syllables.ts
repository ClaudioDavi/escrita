// Approximate Italian syllable nuclei. Orthographic stress is often unmarked.
const EXCEPTIONS: Readonly<Record<string, number>> = {
  io: 2, mio: 2, mia: 2, miei: 1, tuo: 2, tua: 2, suo: 2, sua: 2,
  via: 2, zio: 2, zia: 2, dio: 2, idea: 3, poesia: 4, poeta: 3,
  paura: 3, paese: 3, aereo: 4, aiuola: 3, buio: 2, viaggio: 2,
  scienza: 2, coscienza: 3, giardino: 3, cielo: 2, acqua: 2,
  quiete: 2, guerra: 2, guida: 2, lingua: 2, guaio: 2,
  // Unmarked stressed i before a final vowel splits the syllable: Ma-rì-a,
  // Lu-cì-a, bu-gì-a, far-ma-cì-a. A suffix rule would also break storia,
  // spiaggia and camicia, so this stays an exact, small set.
  maria: 3, marie: 3, lucia: 3, lucie: 3, bugia: 3, bugie: 3,
  magia: 3, magie: 3,
  farmacia: 4, farmacie: 4, energia: 4, energie: 4,
  allegria: 4, allegrie: 4, nostalgia: 4, nostalgie: 4,
  // Very common words with a tonic weak vowel before a final vowel: du-e, bu-e,
  // mi-e, zi-e, su-e, tu-e, ri-o, pi-o, po-e-si-e. The scan merges the glide.
  bue: 2, due: 2, mie: 2, zie: 2, sue: 2, tue: 2, rio: 2, pio: 2, poesie: 4,
  // One-syllable words whose final accented vowel must not add a syllable.
  più: 1, giù: 1,
  // The -ia class with a tonic i before the final a (com-pa-gni-a, cor-te-si-a,
  // ar-mo-ni-a, i-ro-ni-a, te-o-ri-a), including the -logia/-grafia/-crazia words
  // that are undercounted by one.
  compagnia: 4, compagnie: 4, cortesia: 4, cortesie: 4, fantasia: 4, fantasie: 4,
  polizia: 4, polizie: 4, armonia: 4, armonie: 4, ironia: 4, ironie: 4,
  teoria: 4, teorie: 4, batteria: 4, batterie: 4, gelosia: 4, gelosie: 4,
  follia: 3, follie: 3, pazzia: 3, pazzie: 3, malinconia: 5, malinconie: 5,
  biologia: 5, biologie: 5, filosofia: 5, filosofie: 5, economia: 5, economie: 5,
  democrazia: 5, democrazie: 5, psicologia: 5, psicologie: 5,
  geografia: 5, geografie: 5, diario: 3, diari: 3, cliente: 3, clienti: 3,
};
const VOWEL = /[aeiouàèéìòóù]/;
const WEAK = /[iu]/;

export function countItalianSyllables(raw: string): number {
  // The apostrophe does not add a syllable to a consonantal prefix.
  const parts = raw.split("'");
  let count = 0;
  for (const part of parts) {
    if (!VOWEL.test(part)) continue;
    const known = Object.prototype.hasOwnProperty.call(EXCEPTIONS, part) ? EXCEPTIONS[part] : undefined;
    if (known !== undefined) { count += known; continue; }
    const w = part.replace(/qu(?=[aeiouàèéìòóù])/g, "qw")
      .replace(/([cg])i(?=[aouàòù])/g, "$1j");
    const chars = [...w];
    let prev = "";
    for (let i = 0; i < chars.length; i++) {
      const c = chars[i];
      if (!VOWEL.test(c)) { prev = ""; continue; }
      const next = chars[i + 1];
      // A strong vowel + i/u + vowel is normally a syllable break before the
      // glide: pa-io, no-ia, o-pe-ra-io. Without this, triphthong-looking
      // sequences undercount. True triphthongs are rare and stay in EXCEPTIONS.
      if (prev && !WEAK.test(prev) && WEAK.test(c) && next !== undefined && VOWEL.test(next)) {
        count++;
        prev = c;
        continue;
      }
      if (!prev || prev === c || /[ìù]/.test(prev + c) || (!WEAK.test(prev) && !WEAK.test(c))) count++;
      prev = c;
    }
  }
  return Math.max(1, count);
}
