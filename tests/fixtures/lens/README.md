# Lens fixtures

Original texts written for the repo's tests. They are not the author's drafts.
Task 3.1 pins what the lens finds in them, so a change in any rule shows in review.

- `conto.pt.md`: a pt-BR short story (about 1,500 words of prose). Dash dialogue with
  tags, two scenes split by `---`, an epigraph in `>`, a heading before and one inside
  the second scene, a beat, a placeholder, a wikilink with an alias and a code span.
  Meant to exercise every pt-BR rule at least twice and avoid each at least once:
  - echoes inside the window (*olhou/olhar*, *janela*), beyond it (*barco*) and across
    the scene break (*lanterna*);
  - `-mente` adverbs (*lentamente, rapidamente, finalmente, cuidadosamente*) and the
    exceptions (*clemente, veemente, dormente, comente, aumente*), with *mente* kept out
    by the 3-letter rule;
  - gerunds (*esperando, olhando*), one with an enclitic (*dizendo-lhe*), two gerundismos (*vou estar enviando*), a sentence that
    must not match (*deve estar chegando*, *pode estar dormindo*) and two chains;
  - crutch phrases from the starter list (*de repente, começou a, meio que, viu, ouviu,
    sentiu, percebeu*), with *começaram a* and *ouvido* absent on purpose;
  - names *Teo* and *Mariana*, one typo (*Marianna*), and an inflection that must not
    flag (*Teozinho*), plus *Fernando*, which must not count as a gerund;
  - sentences over 45 words (48 and 75), and shorter long ones that must not match.
- `essay.en.md`: an English essay (about 900 words), covering the English rules the
  same way: echoes (*window*), `-ly` adverbs and the exceptions (*only, family, early,
  lovely, reply, July*), "started to" and "began to", crutch phrases (*all of a sudden,
  started to, sort of, felt, noticed, saw*), names *James* and *Anna* with the typos
  *Jaems* and *Anne*, the inflections *Anna's* and *Annas*, and two long sentences.
- `racconto.it.md`: an Italian short story, with guillemets dialogue, a Markdown comment, an
  abbreviation, curly apostrophes, enclitics and the Italian gerund/adverb exceptions.
  `lens-italian.test.ts` pins its counts, exact offsets and forbidden findings.
- `italian-pairs.json`: the hand-labelled Italian stem/repetition challenge corpus read
  by `scripts/evaluate-italian.mjs`. It is evaluation data, not a lens fixture, and it
  says in its metadata why its figures are type-unweighted and adversarial.

Word lists note to use with these fixtures (headings are fixed aliases):

```
## Vícios
de repente
começou a
meio que
viu
ouviu
sentiu
percebeu

## Nomes
Teo
Mariana

## Ignorar
```

For the English essay, use the English starter list and the names `James` and `Anna`.
