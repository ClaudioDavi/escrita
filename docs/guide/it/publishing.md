# Pubblicazione

Questa pagina riguarda che cosa succede quando un'opera lascia la tua scrivania: controllare una nota prima di pubblicarla, esportare un racconto, un libro o una raccolta come manoscritto o EPUB, pubblicare un libro capitolo per capitolo e tenere traccia di dove l'hai inviata. Escrita non invia niente da nessuna parte. Controlla, scrive un file e registra quello che le dici.

Altre pagine: [Funzionalità e impostazioni](features-and-settings.md), [Scrittura](writing.md), [Sceneggiature](screenplays.md) e [L'universo narrativo](the-world.md). Ogni parte ha il suo interruttore in Funzionalità › Pubblicazione: **Controllo pubblicazione**, **Esporta** e **Invii editoriali**.

- [Controlla una nota e segnala la pubblicazione](#controlla-una-nota-e-segnala-la-pubblicazione)
- [Invia un racconto a una rivista](#invia-un-racconto-a-una-rivista)
- [Esporta una nota o un libro](#esporta-una-nota-o-un-libro)
- [Esporta un EPUB](#esporta-un-epub)
- [Esporta una sceneggiatura](#esporta-una-sceneggiatura)
- [Esporta una raccolta di racconti](#esporta-una-raccolta-di-racconti)
- [Pubblica un libro capitolo per capitolo](#pubblica-un-libro-capitolo-per-capitolo)
- [Registra un invio](#registra-un-invio)
- [Impostazioni](#impostazioni)
- [Comandi](#comandi)

## Controlla una nota e segnala la pubblicazione

Apri la nota ed esegui **Pubblica questa nota** (oppure scegli **Pubblica…** nel menu del file). Si apre una finestra con quello che Escrita ha trovato. Legge il testo che vedi nell'editor, salvato o no.

Gli **impedimenti** sono cose che un lettore noterebbe:

- Un commento `%%` che non chiude mai, così tutto ciò che segue è nascosto. Anche un numero dispari di `%%` dentro un commento `<!-- -->` chiuso conta. Un `%%` dentro un blocco matematico `$$` fa parte della matematica, non è un commento.
- Un commento `<!--` che non chiude mai, all'inizio di una riga (nuovo dalla 0.8). Un `<!--` in mezzo a una riga è testo semplice. La vista di lettura nasconde il resto della nota, mentre le parole contano comunque.
- Un segnaposto rimasto nel testo (la parola marcatore è un'impostazione, `XXX` per impostazione predefinita).
- Una nota senza testo.

Gli **avvisi** non ti fermano:

- Un appunto di scena senza prosa dopo.
- Una proprietà consigliata vuota (l'elenco è un'impostazione).
- Un testo oltre il suo `limit`.

Ogni riga dice che cosa non va e una riga con una posizione nella nota ha un collegamento **Vai alla riga**. Senza impedimenti basta premere **Pubblica**. Con gli impedimenti, spunta **Pubblica comunque**: Escrita non può conoscere ogni caso, quindi la scelta è tua. Gli avvisi non richiedono mai quella spunta.

La pubblicazione imposta la proprietà di stato sulla tua parola per la fase pubblicato e la proprietà della data su oggi. Puoi scegliere un altro giorno, anche uno futuro. Se la nota ha già una data, Escrita la mantiene, a meno che tu non ne scelga una qui. Se le Istantanee sono attive, prima prende un'istantanea (**Prima della pubblicazione**). Serve che la proprietà di stato sia impostata nelle impostazioni.

**Annulla pubblicazione di questa nota** viene proposto per una nota pubblicata. Rimette lo stato precedente, o la tua parola per la fase pronto se Escrita non conosce quello precedente.

## Invia un racconto a una rivista

Il percorso consueto, con le tre parti insieme:

1. Finisci il racconto e libera quello che lo blocca. **Pubblica questa nota** è facoltativo, e «pubblicato» potrebbe non essere la parola giusta prima che la rivista risponda; puoi saltarlo.
2. Apri il racconto ed esegui **Esporta…**. Scegli **DOCX** e il modello della rivista: **Shunn** per un mercato inglese, **Italiano** per un mercato italiano, **pt-BR** per un mercato brasiliano. Premi **Anteprima** per dargli un'occhiata, poi **Esporta**.
3. Manda il file dalla cartella delle esportazioni.
4. Esegui **Registra un invio**. Scrivi dove l'hai inviato. Escrita crea una nota per l'invio, con l'esito ancora in attesa.
5. Quando arriva la risposta, cambia il `result` in quella nota in `accepted`, `rejected` o un altro dei tuoi valori, e compila `responded`.

## Esporta una nota o un libro

Apri una nota (o un capitolo, o la nota di un libro) ed esegui **Esporta…**, oppure scegli **Esporta…** nel menu del file. Puoi esportare qualsiasi nota Markdown, tranne un'istantanea, una nota di invio o un file già nella cartella delle esportazioni.

La finestra si intitola **Esporta «Titolo»**. Che cosa esporta dipende da dove l'hai aperta:

- Da una nota fuori da un libro (un racconto, un saggio): quella nota.
- Dalla nota di un libro: tutto il libro.
- Da un capitolo: una riga **Contenuto** offre **Questo capitolo** o **L'intero libro**. La prima volta è su **L'intero libro**.

**Capitoli** (per un libro):
- **Tutti (n)**: ogni capitolo.
- **Da … a …**: un intervallo, per posizione. Da 1 a 3 vuol dire i primi tre capitoli.
- **Scegli…**: un elenco con una spunta per ogni capitolo e i pulsanti **Tutti** e **Nessuno**. La riga sotto dice, per esempio, «3 di 12 scelti». Non scegli nessuno ed Escrita dice «Nessun capitolo selezionato», e **Esporta** resta in attesa.

Un capitolo la cui proprietà è `false` viene sempre escluso. La proprietà è un'impostazione (**Proprietà di esclusione**, `compile` per impostazione predefinita), quindi `compile: false` nelle proprietà di un capitolo lo esclude. La finestra dice quanti sono esclusi e quali.

**Intestazioni dei capitoli.** Un capitolo con un numero riceve l'intestazione del modello: «Capitolo 1: L'arrivo» (Italiano) o «Chapter 1: The arrival» (Shunn). Numera ogni file come di consueto (01 Prefazione, 02 Prologo, 03 L'arrivo, 04 Interludio, 05 La cantina, 06 Epilogo). Un capitolo il cui titolo è in **Capitoli senza numero** (Impostazioni, Libri) riceve il solo titolo e non viene contato, così il libro si esporta come Prefazione, Prologo, «Capitolo 1: L'arrivo», Interludio, «Capitolo 2: La cantina», Epilogo. L'elenco è separato da virgole e ignora maiuscole e accenti; un titolo corrisponde anche se comincia con una parola dell'elenco seguita da uno spazio o da un segno di punteggiatura («Interludio: la lettera»). L'elenco predefinito è in inglese (Prologue, Preface, Foreword, Introduction, Interlude, Epilogue, Afterword); in un vault italiano aggiungi le tue parole, per esempio «Prologo, Prefazione, Interludio, Epilogo, Postfazione». I modi più vecchi funzionano ancora: un prefisso 00 («00 Prologo») viene per primo e riceve il solo titolo, e un file senza numero nel nome va per ultimo e riceve anch'esso il solo titolo. I numeri contano solo i capitoli rimasti, quindi nessuno di questi casi li sposta e un capitolo escluso non lascia un buco. I numeri sono contati prima che l'intervallo o le spunte restringano l'elenco: esportare i capitoli dal 5 al 7 mantiene «Capitolo 5», «6» e «7». Se un capitolo non ha un titolo oltre al numero, l'intestazione è soltanto «Capitolo 1». Un'intestazione in cima al capitolo che ripete l'intestazione o il titolo del capitolo stesso viene omessa, così non compare due volte (per una nota singola, un'intestazione che ripete il titolo della nota). Puoi cambiare il formato in **Intestazione capitolo** (vedi Impostazioni).

**Dedica ed epigrafe.** Sulla nota del libro aggiungi una proprietà che collega a una nota:

```
dedication: "[[Dedica]]"
epigraph: "[[Epigrafe]]"
```

Il testo di ciascuna nota collegata diventa una pagina a sé, senza intestazione, prima del primo capitolo. La finestra le mostra nella riga «Frontespizio con…». Solo un libro le ha. Una nota singola ha soltanto la sua pagina del titolo. I nomi delle proprietà sono impostazioni.

**Formato.** **DOCX** (il valore predefinito) o **Markdown**. (Una nota la cui forma è sceneggiatura offre invece **PDF** e **Fountain**. Vedi [Sceneggiature](screenplays.md).)

**Modello.** **Shunn** (Letter, inglese), **pt-BR** (A4, trattino di dialogo) o **Italiano** (A4, italiano). Quello che corrisponde alla lingua di Obsidian è elencato per primo ed è scelto la prima volta. Tutti impostano lo stesso impaginato:

- Times New Roman, 12 pt, interlinea doppia, margini di un pollice, rientro di prima riga di mezzo pollice.
- Una pagina del titolo, poi il testo. Una nota singola comincia sotto il suo titolo nella prima pagina.
- Un'intestazione corrente dalla pagina 2: Cognome / Titolo / numero di pagina.
- `#` per lo stacco di scena e un segno di fine dopo l'ultima riga.
- Corsivi e grassetto conservati, e trattini di dialogo conservati come li hai scritti.

Differiscono in queste:

| | Shunn | pt-BR | Italiano |
|---|---|---|---|
| Pagina | US Letter | A4 | A4 |
| Intestazione del capitolo | Chapter 1: Title | Capítulo 1 — Título | Capitolo 1: Titolo |
| Firma | by Name | por Nome | di Nome |
| Conteggio sulla pagina del titolo | about 4,200 words | circa 4.200 palavras | circa 4.200 parole |
| Segno di fine | END | FIM | FINE |

Il modello è indipendente dalla lingua di Obsidian, così chi scrive in italiano può mandare un manoscritto a una rivista inglese con il modello Shunn.

Markdown usa solo la firma, lo stacco di scena e le intestazioni dei capitoli del modello. L'impaginato, l'intestazione, il conteggio e il segno di fine sono per il DOCX.

**La pagina del titolo.** Nel DOCX, in alto a sinistra ci sono il tuo nome e le righe dei contatti, e il **conteggio arrotondato** sta al margine destro sulla prima riga. Titolo e firma vengono sotto. Per un libro questa è una pagina a sé. Il conteggio è la dimensione misurata dell'opera, arrotondata come fanno i manoscritti: al centinaio più vicino sotto 10.000 e al cinquecento più vicino da 10.000 in su (mai sotto 100). È in parole, o in caratteri per un testo che si conta in caratteri.

**Che cosa il manoscritto lascia fuori.** Commenti, appunti di scena e segnaposto non vanno nel file, e i collegamenti diventano il loro testo. Gli elementi incorporati (`![[…]]`) sono esclusi. Le note a piè di pagina restano testo.

### Gli avvisi e «Esporta comunque»

In cima alla finestra, un riquadro **Prima dell'invio** elenca quello che Escrita ha trovato nel testo che esporta: segnaposto rimasti, un commento che non chiude mai (`%%` o `<!--`: il resto della nota scompare), appunti di scena senza prosa dopo e una nota vuota. Controlla ogni capitolo che hai scelto, e ogni voce ha un collegamento **Vai alla riga** che apre la nota lì. Un capitolo vuoto in un libro non è un problema. Una nota singola vuota sì.

Se c'è qualcosa in quell'elenco, il pulsante principale dice **Esporta comunque** invece di **Esporta**. Anche gli elementi incorporati sono elencati, solo per dirti che sono esclusi; non cambiano il pulsante.

### L'anteprima

**Anteprima** mostra il documento come sarà il file. Fai clic su un paragrafo per aprire la nota a quella riga (il suggerimento dice «Apri Titolo, riga 12»). **Indietro** torna alle opzioni. La dedica, l'epigrafe e il testo sono messi in evidenza. L'anteprima è solo una vista: non viene scritto niente finché non premi **Esporta**.

### Dove va il file

Nella **Cartella esportazioni** (`Escrita/Esportazioni` per impostazione predefinita). Una nota si chiama `Titolo.md` o `Titolo (Shunn).docx` (`Titolo (pt-BR).docx`, `Titolo (IT).docx` per il modello italiano). Escrita scrive il file e dice «Esportato: nome», con un collegamento, **Mostra nell'esplora file**.

Se esiste già un file con quel nome, Escrita chiede. **Il file esiste già** offre:

- **Annulla**: non viene scritto niente.
- **Conserva entrambi**: il file nuovo riceve data e ora nel nome, per esempio `Titolo (Shunn) 2026-10-05 14h32.docx`.
- **Sostituisci**: proposto solo quando il vecchio file è nella cartella delle esportazioni ed è uno delle esportazioni di Escrita. Se Escrita lo ha registrato come ultima esportazione di un'opera, viene sovrascritto. Se no, il vecchio file va prima nel cestino, così un file fatto da te non viene mai perso.

Escrita non sovrascrive mai una nota tua, e i file nella cartella delle esportazioni non contano mai verso i tuoi obiettivi e non diventano opere.

### Esporta di nuovo

La finestra ricorda, per ogni opera, il formato, il modello e i capitoli, e mostra «Ultima esportazione: DOCX · Shunn · 12 capitoli · 3 ott, 14:32» con il nome del file (un collegamento per aprirlo; «(file spostato o sparito)» quando non c'è più). Ha un pulsante **Esporta di nuovo**, e c'è un comando **Esporta di nuovo**.

**Esporta di nuovo** ripete l'ultima esportazione con le stesse scelte. Scrive subito, senza finestra, quando non c'è nulla da confermare ed è lo stesso tipo di esportazione: tutto il libro, o lo stesso capitolo. Un capitolo che hai esportato da solo viene riesportato da quel capitolo. Altrimenti apre la finestra con quelle scelte, e il pulsante dice **Esporta comunque** quando ci sono avvisi.

sovrascrive l'ultimo file solo se quel file è ancora dove Escrita l'ha scritto, con lo stesso nome. Se l'hai spostato o rinominato, o non c'è più, Escrita chiede **Destinazione**: «L'ultima esportazione non è più nella posizione originale. Scrivere …?», con **Scrivi** e **Annulla**. Se un altro file ha già il nome consueto, ottieni **Il file esiste già**. La memoria segue se rinomini o sposti l'opera o un capitolo. Rinominare la cartella delle esportazioni in Obsidian non conta come spostare il file: l'impostazione e la memoria seguono la cartella, ed Esporta di nuovo sovrascrive il file senza chiedere.

### Nome, cognome e contatti dell'autore

In Impostazioni › Escrita › Esportazione:

- **Nome dell'autore** va sulla pagina del titolo e nella firma.
- **Cognome per l'intestazione** è il «Cognome» dell'intestazione. Viene aggiunto dopo il nome nella firma, nel blocco dei contatti e nell'autore del file, a meno che il nome lo contenga già. Quindi «Ana» e «Souza» danno «di Ana Souza». Vuoto usa l'ultima parola del nome.
- **Righe dei contatti**: indirizzo, email, telefono, una per riga, in cima alla pagina del titolo.
- **Proprietà autore** (`author` per impostazione predefinita): una proprietà su una nota o sulla nota di un libro che indica l'autore di quell'opera. Ha la precedenza sul nome qui sopra. Per quell'opera il cognome è l'ultima parola di quel nome.

## Esporta un EPUB

Un EPUB è un libro per un lettore di ebook. Apri la nota o il libro ed esegui **Esporta…**. Nella riga del formato scegli **EPUB**. Il resto della finestra funziona come prima: i capitoli, gli avvisi, l'anteprima e **Esporta di nuovo**.

Un EPUB non è un manoscritto, quindi si vede diverso dal DOCX:

- Ha una pagina del titolo, le pagine di dedica ed epigrafe se le hai, un indice e una pagina per capitolo. Un libro fatto di una nota sola ha le stesse cose, con un capitolo.
- Le intestazioni dei capitoli seguono il modello che hai scelto, come nel DOCX.
- Non ha intestazione corrente, conteggio delle parole né segno di fine. Una riga che serve solo al manoscritto viene omessa.
- Lo stacco di scena è una riga a scelta tua (vedi qui sotto), mai all'inizio o alla fine di un capitolo.
- L'indice dice **Indice** (**Sumário** con il modello pt-BR).

**Aggiungi una copertina.** Metti un collegamento a un'immagine nella proprietà `cover` della nota del libro, o della nota stessa quando esporti una nota da sola:

```
cover: "[[copertina.jpg]]"
```

L'immagine deve essere un JPEG o un PNG nel tuo vault. L'EPUB comincia allora dalla copertina. Senza la proprietà `cover` non c'è copertina e nessun avviso. Se la proprietà c'è ma l'immagine manca, non si legge o non è un JPEG o un PNG, il riquadro **Prima dell'invio** dice «Copertina non trovata o illeggibile», e l'EPUB esce senza copertina. Il pulsante dice allora **Esporta comunque**.

**Il nome del file.** `Titolo (Shunn).epub` o `Titolo (pt-BR).epub` (`Titolo (IT).epub` per il modello italiano), nella cartella delle esportazioni, come il DOCX. Se il file esiste, Escrita fa le stesse domande di ogni esportazione. Esportare di nuovo lo stesso libro ne conserva l'identità per il lettore, finché non rinomini il libro.

**Lo stacco di scena.** Le tue righe `---` diventano la riga dell'impostazione **Stacco di scena EPUB** (`* * *` per impostazione predefinita). Non è il `#` del modello del manoscritto. Vuoto torna al valore predefinito.

Non devi controllare il file di persona. Aprilo nel tuo lettore di ebook per leggerlo.

L'anteprima di un EPUB mostra la copertina e l'indice nei loro posti.

## Esporta una sceneggiatura

Una nota la cui forma è sceneggiatura si esporta come **PDF** (US Letter o A4) o come file **Fountain**, e in nessun altro modo. La finestra, gli avvisi, l'anteprima, **Esporta di nuovo** e i nomi dei file funzionano come sopra. Un libro o una raccolta con dentro note di sceneggiatura si esporta comunque come prosa. La storia intera, dalla forma alla pagina del titolo e ai salti di pagina, è in [Sceneggiature](screenplays.md).

## Esporta una raccolta di racconti

Una raccolta è una nota che elenca racconti in ordine di lettura. Si esporta come un libro: un file, una pagina del titolo, ogni racconto in una pagina nuova sotto il solo suo titolo.

**Creane una dall'esplora file.**

1. Seleziona due o più note nell'esplora file (Ctrl-clic, o Cmd-clic su un Mac).
2. Fai clic destro e scegli **Crea una raccolta…**.
3. Scrivi il titolo e premi **Crea**.

Escrita crea una nota con quel titolo accanto al primo racconto e la apre. I racconti sono nell'ordine in cui l'esplora file li mostra, non nell'ordine in cui li hai selezionati. La finestra dice quanti racconti finiscono nella proprietà, per esempio "3 racconti, in quest'ordine, verranno inseriti nella proprietà «contents»".

La nota contiene solo un elenco di collegamenti:

```
---
contents:
  - "[[La cantina]]"
  - "[[La strada lunga per casa]]"
---
```

Puoi anche scriverlo a mano, o riordinare e togliere righe. La proprietà è un'impostazione (**Proprietà raccolta**, `contents` per impostazione predefinita). Gli elementi di quella proprietà sono sempre collegamenti wiki `[[Nome]]`, qualunque sia l'impostazione dei collegamenti del tuo vault, perché Obsidian segue le rinomine nelle proprietà solo tramite i collegamenti wiki.

**Esportala.** Apri la nota della raccolta ed esegui **Esporta…**. La finestra dice «Raccolta: 3 racconti», e la riga **Racconti** ti lascia scegliere quali finiscono nel file, come i capitoli in un libro. Le proprietà di dedica ed epigrafe sulla nota della raccolta funzionano come su una nota di libro, e in un EPUB funziona anche la copertina. Un collegamento a un racconto che non porta da nessuna parte viene escluso, e l'avviso lo nomina («Racconto non trovato: …»).

Una cartella che contiene un libro è ancora un libro, anche se la sua nota ha un elenco `contents`. Una raccolta non è mai un libro. Diventa un'opera solo se le dai uno stato, e allora attraversa le fasi come una nota qualsiasi. **Crea una raccolta…** non aggiunge uno stato, e «Le nuove note iniziano come bozza» la salta. Il suo testo è un elenco di collegamenti, quindi aggiunge quasi niente ai tuoi obiettivi.

## Pubblica un libro capitolo per capitolo

Se pubblichi un libro come serie, Escrita tiene traccia di che cosa viene dopo. Usa lo stato dei tuoi capitoli: un capitolo il cui stato è la tua parola per la fase pubblicato è pubblicato. Non ti chiede nient'altro.

**La riga nella scaletta.** Dopo che un capitolo è stato pubblicato, l'intestazione della scaletta mostra una riga:

> Capitolo mancante: 04 · Successivo: 04 Le scale · ultimo pubblicato 30 set

- **Successivo** è il primo capitolo non pubblicato, nell'ordine del libro.
- **ultimo pubblicato** è la data dell'ultimo capitolo pubblicato, come è scritta nella sua proprietà della data (anche una data futura). Se non ha una data, la riga mostra il nome del capitolo.
- **Capitolo mancante** compare solo quando un capitolo prima dell'ultimo pubblicato non è pubblicato. Elenca i numeri. È un avviso, mai un blocco.
- Quando tutti i capitoli sono pubblicati, la riga dice «Tutti i capitoli sono pubblicati».

Un capitolo escluso con `compile: false`, e un capitolo senza numero (un prologo, un interludio, qualsiasi cosa in **Capitoli senza numero**), non fanno parte della sequenza.

**Pubblica successivo.** Premi **Pubblica successivo** nell'intestazione della scaletta, oppure esegui **Pubblica capitolo successivo** con un capitolo o la nota del libro aperto. Se nel vault hai un solo libro, il comando funziona da qualsiasi nota. Escrita apre il primo capitolo non pubblicato e mostra la finestra di pubblicazione consueta, con i suoi controlli. Non viene pubblicato niente finché non premi **Pubblica**. Se tutti i capitoli sono pubblicati, un avviso lo dice.

**L'avviso sui capitoli mancanti.** Nella finestra di pubblicazione di qualsiasi capitolo, una riga dice «Tutti i capitoli precedenti sono pubblicati», oppure avvisa «Capitolo precedente non pubblicato: 04. Il lettore salterebbe un capitolo.» Nomina ogni capitolo precedente non pubblicato. È un avviso: puoi comunque pubblicare.

**Date future.** Nella finestra di pubblicazione puoi scegliere un giorno futuro, per programmare un capitolo. Escrita scrive solo la data. Non pubblica niente da solo, e la riga della scaletta mostra la data futura come è scritta.

## Registra un invio

Esegui **Registra un invio** (oppure **Registra un invio…** nel menu del file) da un'opera. Chiede:

- **Opera**: mostrata per te (la sua fase e la sua dimensione). Non la scegli tu.
- **Destinazione**: una rivista, un concorso, un editore. Le tre destinazioni più recenti sono elencate sotto **Destinazioni recenti**: fai clic su una per riempirla.
- **Inviato il**: oggi, in `YYYY-MM-DD`. Cambialo se l'hai inviato prima.

Una riga dice che cosa creerà: «Crea … con …, …». **Registra** richiede una destinazione e una data reale.

**Quale opera sceglie.** Da un capitolo o da una nota di libro, l'opera è il libro. Da una nota fuori da un libro, è quella nota, quando è monitorata e ha una fase (un racconto con `bozza`, per dire). Una nota senza fase dice «… non è un'opera: assegnale una fase per registrare un invio.» Una nota di invio, un'esportazione, un'istantanea o una nota che non è Markdown dice «Apri un racconto o un libro per registrare un invio.»

**La nota che crea.** Una nota nuova nella **Cartella invii** (`Escrita/Invii` per impostazione predefinita), intitolata come `2026-10-05 Lettere da Lisbona – Rivista Pessoa.md`. Se quel nome è già preso, si aggiunge un numero. Ha solo proprietà e un corpo vuoto per te:

```
---
work: "[[Lettere da Lisbona]]"
market: "Rivista Pessoa"
sent: 2026-10-05
result: pending
responded:
---
```

I cinque nomi delle proprietà sono impostazioni. Il `result` parte dal primo dei tuoi **Valori degli esiti**: `pending, accepted, rejected, withdrawn` per impostazione predefinita, separati da virgole. Cambia l'esito nella nota in uno degli altri quando hai la risposta e compila la data in `responded`. Gli esiti sono confrontati ignorando le maiuscole.

Se rinomini l'opera, Obsidian aggiorna il collegamento `work` e l'invio punta ancora a lei. Se rinomini la cartella degli invii in Obsidian, l'impostazione la segue.

**Il conteggio degli invii in attesa.** Con Invii editoriali attivo, il blocco opere mostra, accanto al conteggio dei pronti, quanti invii hanno ancora il primo valore degli esiti: «2 in attesa». Fai clic per elencarli, dal più recente, ognuno con la sua destinazione e la sua data, e fai clic su uno per aprirne la nota. Se il blocco opere mostra solo alcune cartelle, conta solo gli invii delle opere in quelle cartelle. Disattiva Invii editoriali e il conteggio sparisce.

**Le tabelle.** Escrita non ha una tabella degli invii. Sono note ordinarie con proprietà, quindi Bases, Dataview o qualsiasi plugin che legga le proprietà può elencarle, per opera, per destinazione o per esito.

Le note nella cartella degli invii e i file nella cartella delle esportazioni non contano mai verso i tuoi obiettivi e non diventano mai opere. Se usi già una cartella con uno di questi nomi per altro, cambia la cartella nelle impostazioni. Una cartella che contiene già file tuoi viene rifiutata.

## Impostazioni

**Pubblicazione · il controllo** (Impostazioni › Escrita):

| Impostazione | Cosa fa |
|---|---|
| Proprietà data | La proprietà che riceve la data di pubblicazione. `date` per impostazione predefinita. |
| Proprietà consigliate | Una per riga. Il controllo avvisa quando una è vuota. `description` per impostazione predefinita. Vuota salta il controllo. |

Le parole di stato stanno sotto Fasi, e la proprietà di stato sotto Libri.

**Esportazione:**

| Impostazione | Cosa fa |
|---|---|
| Cartella esportazioni | Dove vengono scritti i manoscritti. `Escrita/Esportazioni`. Sta in Proprietà e cartelle ed è visibile anche quando Esporta è disattivato. |
| Proprietà di esclusione | Un capitolo la cui proprietà è `false` resta fuori. `compile` per impostazione predefinita. |
| Proprietà dedica | Sulla nota del libro: un collegamento alla nota il cui testo diventa la pagina di dedica. `dedication`. |
| Proprietà epigrafe | La stessa cosa, per la pagina di epigrafe. `epigraph`. |
| Proprietà autore | Una proprietà dell'opera che indica il suo autore. `author`. |
| Nome dell'autore | Sulla pagina del titolo. |
| Cognome per l'intestazione | Il «Cognome» dell'intestazione. Vuoto usa l'ultima parola del nome. |
| Righe dei contatti | Indirizzo, email, telefono, una per riga, in cima alla pagina del titolo. |
| Intestazione capitolo | Usa {n} per il numero e {title} per il titolo. Vuota usa quella del modello. |
| Proprietà copertina | Sulla nota del libro, o su una nota esportata da sola: un collegamento a un'immagine JPEG o PNG nel vault, usata come copertina dell'EPUB. `cover`. |
| Stacco di scena EPUB | La riga che un EPUB mostra fra le scene. `* * *`. |
| Proprietà raccolta | Una nota con questa proprietà, un elenco di collegamenti ai racconti in ordine di lettura, si esporta come un libro. `contents`. |

La sezione Esportazione ha anche un gruppo **Sceneggiature**, con le dimensioni della pagina, i numeri di scena, le etichette e le proprietà della pagina del titolo. Vedi [Sceneggiature](screenplays.md#impostazioni).

**Invii editoriali:**

| Impostazione | Cosa fa |
|---|---|
| Cartella invii | Una nota per invio. `Escrita/Invii`. Cambiarla non sposta le note esistenti. Sta in Proprietà e cartelle ed è visibile anche quando Invii editoriali è disattivato. |
| Valori degli esiti | Separati da virgole. Il primo è «in attesa». |
| Proprietà opera | La proprietà in una nota di invio che collega all'opera. `work`. |
| Proprietà destinazione | Dove è stata inviata. `market`. |
| Proprietà data di invio | Il giorno in cui è stata inviata. `sent`. |
| Proprietà esito | L'esito. `result`. |
| Proprietà data di risposta | Il giorno in cui è arrivata la risposta. `responded`. Vuota in una nota nuova. |

I cinque nomi delle proprietà degli invii devono essere diversi l'uno dall'altro. Se ne scrivi uno che un altro sta già usando, il campo torna al suo valore precedente.

Una riga di cartella rifiuta una cartella non sicura (vedi [Funzionalità e impostazioni](features-and-settings.md#le-righe-delle-cartelle-e-come-si-salvano-i-campi)). I campi di testo si salvano quando li lasci.

## Comandi

| Comando | Cosa fa |
|---|---|
| Pubblica questa nota | Controlla la nota, poi imposta stato e data. |
| Annulla pubblicazione di questa nota | Rimette lo stato precedente. Proposto per una nota pubblicata. |
| Esporta… | Apre la finestra di esportazione per la nota attiva, il suo libro o la sua raccolta. Scegli DOCX, Markdown o EPUB. Per una sceneggiatura, PDF o Fountain. |
| Esporta di nuovo | Ripete l'ultima esportazione dell'opera. Proposto quando l'opera ne ha una. |
| Pubblica capitolo successivo | Apre il controllo di pubblicazione del primo capitolo non pubblicato del libro. Proposto con un capitolo o la nota del libro aperti. |
| Registra un invio | Crea una nota di invio per l'opera attiva. |

Le stesse azioni sono nel menu del file: **Pubblica…**, **Annulla pubblicazione**, **Esporta…** e **Registra un invio…**. Con due o più note selezionate nell'esplora file, il menu ha anche **Crea una raccolta…**. Escrita non definisce scorciatoie; assegna quelle che usi in Impostazioni › Tasti di scelta rapida.
