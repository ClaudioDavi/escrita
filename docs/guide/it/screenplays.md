# Sceneggiature

Questa pagina riguarda come scrivere una sceneggiatura in una nota e mandarla fuori: come una nota diventa una sceneggiatura, come scrivere il copione in Fountain semplice, come esportarlo come PDF o file Fountain, la pagina del titolo, i salti di pagina e le impostazioni. Le sceneggiature sono nuove dalla 1.1.0, e l'editor che impagina il copione mentre scrivi è nuovo dalla 1.2.0.

Scrivi il Fountain come testo semplice, in una nota come qualunque altra. In Live Preview l'editor di sceneggiature lo mostra impaginato come sulla pagina, con Tab e Invio come in un programma di sceneggiatura. Il PDF nasce quando esporti. Pianificare e revisionare funzionano come per un racconto.

![Esportare una sceneggiatura: il copione è Fountain puro in una nota, la finestra di esportazione offre PDF o Fountain su US Letter o A4, l'anteprima mostra il frontespizio e una battuta che si spezza fra pagine con (SEGUE) e (CONT.), e il PDF si apre in Obsidian.](../../images/screenplay-export.gif)

Come video: [screenplay-export.mp4](../../images/screenplay-export.mp4).

Altre pagine: [Pubblicazione](publishing.md), [Scrittura](writing.md), [Funzionalità e impostazioni](features-and-settings.md) e [L'universo narrativo](the-world.md). Esporta ha il suo interruttore in Funzionalità › Pubblicazione, e le parti di esportazione di questa pagina lo richiedono attivo. Anche l'editor ha il suo interruttore, in Funzionalità › Scrittura.

- [Iniziare una sceneggiatura](#iniziare-una-sceneggiatura)
- [Come una nota diventa sceneggiatura](#come-una-nota-diventa-sceneggiatura)
- [Scrivi il copione](#scrivi-il-copione)
- [Scrivi con l'editor](#scrivi-con-leditor)
- [Esporta una sceneggiatura](#esporta-una-sceneggiatura)
- [La pagina del titolo](#la-pagina-del-titolo)
- [Come vanno in stampa le pagine](#come-vanno-in-stampa-le-pagine)
- [Impostazioni](#impostazioni)
- [Quando qualcosa sembra sbagliato](#quando-qualcosa-sembra-sbagliato)

## Iniziare una sceneggiatura

Esegui **Nuova sceneggiatura** dalla tavolozza dei comandi, oppure scegli **Sceneggiatura** nell'elenco di **Nuova opera…**. Non ha scorciatoie e funziona con ogni interruttore disattivato: l'interruttore dell'editor aggiunge solo l'aiuto di Tab e Invio. Si apre una piccola finestra che chiede un titolo e una cartella. La cartella parte dalla **Cartella sceneggiature** (Impostazioni › Escrita, **Nuove opere**), altrimenti dalla cartella della nota aperta.

La nota che crea contiene lo stato di bozza, la forma sceneggiatura (così Escrita la riconosce subito come sceneggiatura, senza bisogno di una regola di cartella) e un appunto di scena, `%% appunto: … %%`. Si apre con il cursore sulla riga vuota sotto l'appunto, così con l'editor di sceneggiature attivo premi Tab e parti. Non ha obiettivo né scadenza: un copione non si conta in parole.

Per usare invece una nota tua, imposta **Modello sceneggiatura** nello stesso gruppo. `{{title}}`, `{{date}}` e `{{time}}` vengono compilati, e quando il modello non ha uno stato ne viene aggiunto uno di bozza; aggiungi tu la forma in quel modello.

## Come una nota diventa sceneggiatura

Una sceneggiatura è una nota sola. Che cosa la rende tale è la sua **forma**, la stessa proprietà che distingue un racconto da un romanzo. Due modi per impostarla:

- **Una proprietà sulla nota.** La proprietà della forma è `form` per impostazione predefinita, e la parola per sceneggiatura è `screenplay` (`sceneggiatura` in un'installazione italiana):

  ```
  ---
  form: screenplay
  status: draft
  ---
  ```

- **Una cartella.** In Impostazioni › Escrita › Forme, aggiungi una riga a **Forma per cartella**, per esempio `Sceneggiature: screenplay`. Ogni nota di quella cartella prende la forma, a meno che non abbia la sua.

Escrita non scrive mai la forma nelle tue note. Le parole delle forme sono **Valori delle forme**, in quest'ordine: racconto, saggio, romanzo breve, romanzo, poesia, frammento, sceneggiatura. Se hai salvato un elenco di sei parole prima della 1.1, si aggiunge da solo quello della sceneggiatura.

Le righe delle forme funzionano con o senza l'universo. Dalla 1.1 non stanno nella sezione Universo: hanno un gruppo **Forme** tutto loro, dopo Libri, e funzionano con l'universo disattivato. Vedi [Funzionalità e impostazioni](features-and-settings.md).

Con l'universo attivo, il nome di un personaggio in un'indicazione conta come una comparsa in **Compare in**. Vedi [L'universo narrativo](the-world.md#che-cosa-conta-come-menzione).

Solo una nota singola è una sceneggiatura. Un libro o una raccolta che contiene note di sceneggiatura si esporta comunque come prosa (DOCX, Markdown o EPUB).

## Scrivi il copione

Scrivi in Fountain puro. Le regole sono quelle degli altri programmi di sceneggiatura, così un copione che incolli da uno di loro si legge allo stesso modo. Una riga vuota separa gli elementi. Ecco una scena breve:

```
EXT. FARO - NOTTE

Il vento spinge la porta. GIOVANNI (60), con un impermeabile, sale le scale di ferro con una lampada.

GIOVANNI
(senza fiato)
Trent'anni a salire queste scale. Trent'anni e la luce non è mai fallita.

TAGLIO A:

INT. CASA DI CONCEIÇÃO - NOTTE
```

Come appare ogni elemento:

| Elemento | Come si scrive |
|---|---|
| Intestazione di scena | Una riga dopo una riga vuota che comincia con uno dei **Prefissi delle intestazioni di scena** (`INT`, `EXT`, `EST`, `INT./EXT`, `INT/EXT`, `I/E`) seguito da un punto o uno spazio. Per forzarne una, comincia la riga con un punto: `.LA SOFFITTA`. Un numero fra cancelletti in fondo, `INT. CUCINA - GIORNO #12#`, è il numero di scena. |
| Azione | Qualsiasi altro paragrafo. Una riga d'azione che comincia con un tab o quattro spazi mantiene il rientro. Per forzare un'azione, comincia la riga con `!`. |
| Indicazione di personaggio | Una riga di maiuscole dopo una riga vuota, con una riga subito sotto. Gli accenti vanno bene (`GIOVANNI`). Un'indicazione fra parentesi: `GIOVANNI (V.O.)`. Per un nome che non è in maiuscolo, comincia con `@`. Un `^` in fondo rende la battuta doppia, affiancata a quella precedente. |
| Indicazione parentetica | Una riga fra parentesi dentro una battuta. |
| Dialogo | Le righe sotto l'indicazione. Una battuta arriva fino alla riga vuota successiva. |
| Testo cantato | Una riga che comincia con `~`. |
| Transizione | Una riga di maiuscole che finisce con una delle **Terminazioni delle transizioni** (`TO:, A:, SU:` in un'installazione italiana, e `TO:, PARA:` in una portoghese), con righe vuote intorno. Per forzarne una, comincia la riga con `>`: `> FADE OUT.` |
| Testo centrato | `> FINE <` |
| Salto di pagina | Una riga di tre o più `=`. |
| Sezione e sinossi | `# Atto primo` e `= Giovanni trova la lampada spenta`. Sono per te: non vengono mai stampati. |

L'enfasi funziona dentro qualsiasi elemento: `*corsivo*`, `**grassetto**`, `***grassetto corsivo***` e `_sottolineato_`. Una barra rovesciata prima di un segno lo rende testo semplice.

Dove Fountain e Markdown non concordano, **la sceneggiatura vince** dentro una nota di sceneggiatura. `#` è una sezione, non un'intestazione. `>` comincia una transizione o un testo centrato, non una citazione. Una riga rientrata non è mai codice. Una riga `---` è un'azione, non uno stacco di scena. Non si perde nulla: ogni riga viene letta come qualcosa, e una riga sconosciuta è un'azione.

Puoi scrivere altre tre cose:

- **Ceneri.** Il testo fra `/*` e `*/` è escluso dal copione. Un `/*` senza `*/` finale è testo semplice.
- **Collegamenti.** `[[Nota]]` resta un collegamento di Obsidian e viene stampato come il suo testo. `[[Nota|testo]]` stampa `testo`.
- **Un blocco del titolo.** Le righe `Title:`, `Credit:`, `Author:`, `Source:`, `Draft date:` e `Contact:` di Fountain in cima alla nota riempiono la pagina del titolo. Vedi [La pagina del titolo](#la-pagina-del-titolo).

### Appunti di scena, segnaposto e fili narrativi

Continuano a funzionare, perché sono commenti `%% … %%`:

```
%% appunto: Giovanni scopre che qualcuno ha toccato il faro %%
%% XXX: il nome dell'isola %%
%% filo: chi ha spostato la lampada? %%
```

La scaletta mostra l'appunto, un segnaposto resta un segnaposto (e l'esportazione avvisa come per un racconto) e il filo compare nel pannello dei fili. **Nessuno di questi viene mai stampato**, né nel PDF né nel file Fountain. Gli altri tuoi commenti `%% … %%` sono esclusi dal PDF. Nel file Fountain sono esclusi anche loro, a meno che tu spunti **Conserva le note %% … %% come note Fountain**.

## Scrivi con l'editor

![Una scena digitata nell'editor di sceneggiature: Tab e Invio passano da un'intestazione di scena all'azione, a un'indicazione di personaggio e alla sua battuta, un nome di personaggio viene scelto fra i suggerimenti, e il copione appare in colonne come sulla pagina.](../../images/screenplay-editor.gif)

Come video: [screenplay-editor.mp4](../../images/screenplay-editor.mp4).

L'editor di sceneggiature funziona in una nota la cui forma è `screenplay`, e solo lì. In qualsiasi altra nota non cambia niente. Ha il suo interruttore, **Editor di sceneggiature**, in Funzionalità › Scrittura. L'interruttore è attivo nelle configurazioni iniziali **Sceneggiatore** e **Tutto** e disattivato nelle altre; **Sceneggiatore** attiva ciò che serve a una sceneggiatura, editor compreso. Su un'altra configurazione, attivalo a mano. Vedi [Funzionalità e impostazioni](features-and-settings.md#editor-di-sceneggiature).

### L'impaginazione

In **Live Preview** il copione è impaginato in colonne, come sulla pagina, in Courier:

- l'intestazione di scena è in grassetto, a sinistra;
- l'azione percorre tutta la larghezza;
- l'indicazione di personaggio sta al centro, l'indicazione parentetica un po' più a sinistra e il dialogo in una colonna più stretta sotto;
- una transizione va a destra;
- il testo centrato è centrato.

Il testo resta esattamente come l'hai scritto. `#` è ancora `#` e `---` è ancora `---`, solo disegnati come li disegna un copione. Un sottolineato scritto come `_testo_` è disegnato sottolineato. Anche la **modalità sorgente** resta piatta: nessuna impaginazione. La vista di lettura non cambia e l'anteprima dell'esportazione mostra le pagine.

### Tab e Invio

Entrambe le chiavi seguono Final Draft, Fade In e Highland. Ogni passo è una variazione, quindi un **annullamento** lo riporta indietro. Dove questa tabella non ha risposta, la chiave fa quello che fa sempre in Obsidian.

| Tasto | Dove | Cosa fa |
|---|---|---|
| Invio | In fondo a un'indicazione di personaggio o a un'indicazione parentetica | Va alla riga successiva, pronto per il dialogo. |
| Invio | In fondo a un dialogo | Lascia una riga vuota e comincia la successiva indicazione di personaggio. |
| Invio | In fondo a un'intestazione di scena o a un'azione | Lascia una riga vuota e resta in azione. |
| Invio | In fondo a una transizione | Lascia una riga vuota e comincia un'intestazione di scena. |
| Invio | Su una riga vuota aperta come indicazione di personaggio, intestazione di scena o transizione | Torna all'azione. |
| Tab | Su una riga vuota | Cambia elemento in ciclo: azione, personaggio, transizione, intestazione di scena, e di nuovo. |
| Tab | In fondo a un'indicazione di personaggio | Apre un'indicazione parentetica, `()`, con il cursore fra parentesi. |
| Maiusc+Tab | Su una riga vuota | Cambia elemento nel senso opposto. |

Invio, Tab e Maiusc+Tab agiscono solo in fondo a una riga (o su una riga vuota). A metà riga fanno quello che fa Obsidian.

Quando premi Tab su una riga vuota, il nome dell'elemento compare lì, in modo sbiadito: **Personaggio**, **Transizione**, **Intestazione di scena** o **Azione**. Non è testo. Sparisce quando scrivi.

**Il flusso di Invio e il focus sui dialoghi sono disattivati in una sceneggiatura.** Il flusso di Invio della prosa (stacchi di scena, capitoli) romperebbe le regole delle righe vuote di Fountain, quindi non fa niente in una nota di sceneggiatura, che l'editor di sceneggiature sia attivo o no. Il focus sui dialoghi attenua le righe sbagliate in un copione, quindi anche lì resta disattivato.

### Maiuscole e marcatori forzati

Un'indicazione di personaggio, un'intestazione di scena e una transizione si scrivono in maiuscolo. Mentre la riga è una di queste, le lettere che **digiti** escono in maiuscolo, così non devi premere Bloc Maiusc. Il testo che c'è già non viene mai cambiato. Un'indicazione parentetica resta come la digiti.

A volte Fountain non leggerebbe la tua riga come l'elemento che hai scelto. Un'indicazione con una lettera minuscola, un'intestazione di scena con un prefisso che non è nel tuo elenco, o una transizione che non finisce con nessuna delle tue terminazioni. Quando **lasci** la riga, Escrita aggiunge davanti il marcatore forzato di Fountain: `@` per un'indicazione, un punto per un'intestazione di scena, `>` per una transizione. Non lo aggiunge mai mentre digiti, e mai quando la riga è già giusta. È l'unica variazione che l'editor fa senza una pressione di tasto tua, ed è quella che avresti scritto tu.

### Suggerimenti

Mentre scrivi, un elenco offre quello che il copione conosce già. Premi Invio o fai clic per sceglierne uno.

- **Su un'indicazione di personaggio**: le indicazioni già presenti nel copione, le più parlate per prime, con quante battute ha ciascuna. Con l'universo attivo, seguono i nomi dei suoi personaggi, contrassegnati «universo». Vengono proposti solo personaggi, mai luoghi o oggetti.
- **Dopo un prefisso di scena** come `INT. `: i luoghi già usati nelle intestazioni di scena del copione, i più usati per primi.
- **Dopo ` - ` in un'intestazione di scena**: i momenti della giornata, dall'impostazione **Momenti della giornata** (`GIORNO, NOTTE, CONTINUO, PIÙ TARDI`, e `DIA, NOITE, CONTÍNUO, MAIS TARDE` in un'installazione portoghese).

I suggerimenti corrispondono dall'inizio di quello che hai digitato, ignorando maiuscole e accenti.

### Sul telefono

Un telefono non ha il tasto Tab, quindi ci sono due comandi per la barra degli strumenti mobile: **Elemento successivo della sceneggiatura** (Tab) e **Elemento precedente della sceneggiatura** (Maiusc+Tab). Sono proposti solo in una nota di sceneggiatura e non hanno scorciatoie predefinite. Invio funziona come sopra.

### Le impostazioni

In Impostazioni › Escrita, la sezione **Editor di sceneggiature** (compare mentre l'interruttore è attivo):

| Impostazione | Cosa fa | Predefinito |
|---|---|---|
| Carattere | **Courier** (Courier Prime se l'hai installato) oppure **Carattere del tema**, quello dell'editor. | Courier |
| Momenti della giornata | Le parole proposte dopo ` - ` in un'intestazione di scena. Separale con virgole o a capo. | `GIORNO, NOTTE, CONTINUO, PIÙ TARDI` (`DIA, NOITE, CONTÍNUO, MAIS TARDE` in portoghese) |

Anche i prefissi delle intestazioni di scena e le terminazioni delle transizioni nella sezione Esportazione guidano l'editor: decidono che cosa l'impaginazione e i tasti chiamano intestazione e transizione.

## Esporta una sceneggiatura

Apri la sceneggiatura ed esegui **Esporta…**, oppure scegli **Esporta…** nel menu del file. Quando la forma della nota è sceneggiatura, la riga **Formato** offre due scelte, e solo queste:

- **PDF**, nell'impaginato che si aspetta un concorso o un produttore.
- **Fountain**, testo semplice che puoi aprire in un altro programma di sceneggiatura.

Una sceneggiatura non si esporta come DOCX, Markdown o EPUB. Gli avvisi, l'anteprima, **Esporta di nuovo** e **Il file esiste già** funzionano come in [Pubblicazione](publishing.md#esporta-una-nota-o-un-libro).

### PDF

Per un PDF la finestra ha una riga **Pagina** e una casella di spunta:

- **Pagina**: **US Letter** (il suggerimento dice «USA») o **A4** (il suggerimento dice «Brasile, Europa»). La prima volta parte dall'impostazione **Dimensioni pagina**. Dopo, la finestra ricorda la scelta per ogni sceneggiatura.
- **Numeri di scena nei margini**: numeri in entrambi i margini di ogni intestazione di scena, come in un copione di ripresa. Parte dall'impostazione **Numeri di scena**, disattivata per impostazione predefinita, che è ciò che un concorso vuole. Un'intestazione con un numero proprio (`#12#`) stampa quel numero. Le altre sono numerate 1, 2, 3 in ordine.

Sotto le opzioni una riga dice dove va il file e quanto è lungo, per esempio "Courier 12, circa 14 pagine. Frontespizio con titolo, «Scritto da», autore e contatti dalle impostazioni." Il PDF è in Courier 12. Escrita non incorpora un carattere: ogni lettore di PDF ha Courier. Il numero di pagina è in alto a destra dalla pagina 2. La pagina del titolo non ne ha.

### Fountain

Per un file Fountain non c'è la riga **Pagina** né l'anteprima, perché Fountain non ha pagine. La riga sotto le opzioni dice «Scrive …, testo semplice per Highland, Fade In, WriterDuet o Final Draft. Il frontespizio diventa il blocco Title:».

**Conserva le note %% … %% come note Fountain**, disattivata per impostazione predefinita e disattivata di nuovo ogni volta che apri la finestra: i tuoi commenti `%% … %%` finiscono nel file come note Fountain, `[[come questo]]`. Appunti di scena, segnaposto e fili narrativi non ci vanno mai. Una nota in mezzo a una riga si sposta in un paragrafo tutto suo, appena prima del blocco in cui era. Escrita non importa il Fountain, quindi quelle note non tornano come commenti se rileggi il file.

### L'anteprima

**Anteprima** mostra le pagine come saranno nel PDF, con gli stessi salti: un **Frontespizio**, poi **Pagina 2**, **Pagina 3** e così via. Le sezioni e le sinossi non compaiono. **Indietro** torna alle opzioni. Non viene scritto niente finché non premi **Esporta**.

### L'avviso sui caratteri che Courier non può stampare

Un PDF può stampare solo i caratteri che ha Courier. Le lettere italiane, i trattini, le virgolette curve e i puntini di sospensione vanno bene. Una stella, una `ő` o una lettera di un altro alfabeto no. Escrita stampa un punto interrogativo al loro posto e lo dice prima. Il riquadro **Prima dell'invio** elenca i caratteri ("2 caratteri non stampabili in Courier vengono resi come «?»: ★, ő"), con un collegamento **Vai alla riga** per ciascuna riga della nota che ne ha. Un carattere sulla pagina del titolo viene solo nominato, senza collegamento. Il pulsante dice allora **Esporta comunque**. Solo il PDF ha questo avviso: un file Fountain conserva ogni carattere.

### Dove va il file

Nella **Cartella esportazioni**, come per ogni esportazione. I nomi sono:

- `Titolo (Letter).pdf` o `Titolo (A4).pdf`
- `Titolo.fountain`

Se il file esiste, ottieni le stesse tre scelte di un manoscritto (**Annulla**, **Conserva entrambi** e **Sostituisci**). Escrita dice «Esportato: Titolo (A4).pdf, 14 pagine.»

### Esporta di nuovo

La finestra ricorda, per ogni sceneggiatura, il formato e la pagina, e mostra «Ultima esportazione: PDF · A4 · 14 pagine · 15 ott, 21:04» con il nome del file. **Esporta di nuovo** ripete l'ultima esportazione. Un PDF numerato viene riesportato con i suoi numeri. **Conserva le note** non viene ricordato: riparte disattivato.

## La pagina del titolo

Il PDF comincia con una pagina del titolo, e il file Fountain con un blocco `Title:`. Entrambe si costruiscono allo stesso modo, da queste:

| Riga | Da dove viene |
|---|---|
| Titolo | Il titolo della nota. |
| Credito | L'impostazione **Riga del credito** («Scritto da»). Compare solo se c'è un autore. |
| Autore | La proprietà autore della nota, oppure **Nome dell'autore**, in Impostazioni › Esportazione. È la stessa regola della firma di un racconto. |
| Fonte | La proprietà indicata in **Proprietà fonte** (`source`). La riga viene omessa quando il copione non ne ha. |
| Data della bozza | La proprietà indicata in **Proprietà data bozza** (`draftDate`). |
| Contatti | **Righe dei contatti**, in Impostazioni › Esportazione. |

Quindi l'autore e i contatti sono quelli che hai già impostato per i manoscritti. Non ce ne sono di separati per le sceneggiature.

Una proprietà può essere testo o un numero. Un elenco è unito da virgole, e un collegamento come `[[L'isola]]` diventa il suo nome.

Un blocco `Title:` di Fountain in cima alla nota riempie **solo ciò che è ancora vuoto**. Un copione incollato da un'altra applicazione, con le sue righe `Author:` e `Contact:`, riceve una pagina del titolo, e le tue impostazioni e proprietà vincono ovunque abbiano un valore. Il blocco stesso non viene mai stampato come parte del copione.

## Come vanno in stampa le pagine

Escrita segue l'impaginato consueto del settore: Courier 12, dieci caratteri per pollice e sei righe per pollice, un margine sinistro di 1,5 pollici e uno destro di 1 pollice. Una pagina contiene 55 righe su Letter e 57 su A4.

- Un'**intestazione di scena** non finisce mai una pagina. Le righe che la seguono vengono con lei.
- Un'**indicazione di personaggio** o un'**indicazione parentetica** non finisce mai una pagina.
- Una **transizione** non comincia mai una pagina. La riga prima viene con lei.
- L'**azione** può spezzarsi fra righe, con almeno due righe per parte.
- Una **battuta** si spezza fra pagine solo alla fine di una frase. La prima pagina finisce con l'etichetta di prosecuzione sotto la battuta (`(SEGUE)`, o `(MORE)` in inglese), e la pagina successiva comincia con il nome del personaggio e l'etichetta di continuazione (`GIOVANNI (CONT.)`, o `JOHN (CONT'D)`). Se la battuta non ha una frase in cui potersi spezzare, va intera alla pagina successiva.
- Il **dialogo doppio** sta affiancato e non si spezza mai.
- Una riga `===` comincia una pagina nuova.
- Le sezioni e le sinossi non vengono stampate.

Due cose che Escrita non fa. Non aggiunge un `(CONT'D)` quando lo stesso personaggio parla di nuovo dopo una riga di azione. Non stampa marcature `CONTINUED:` in fondo e in cima alle pagine. Se vuoi un `(CONT'D)` dopo un'indicazione, scrivilo come un'estensione.

I rientri seguono la specifica Fountain: tab e spazi iniziali sono ignorati su ogni riga tranne l'azione. Un `TAGLIO A:` rientrato è una transizione, un nome rientrato sopra una riga è un'indicazione di personaggio, e così via. Solo una riga che è azione dopo tutte le regole mantiene il rientro. Per tenere una riga rientrata come azione anche quando sembra un altro elemento, scrivi `!` prima del rientro: `!    TAGLIO A:`.

## Impostazioni

Sono tutte in Impostazioni › Escrita › Esportazione, in un gruppo chiamato **Sceneggiature**. Il gruppo compare mentre Esporta è attivo. Appaiono tutte nella ricerca delle impostazioni di Obsidian.

| Impostazione | Cosa fa | English | Italiano |
|---|---|---|---|
| Prefissi delle intestazioni di scena | Una riga che comincia con uno di questi, seguito da un punto o uno spazio, è un'intestazione di scena. Separali con virgole. | `INT, EXT, EST, INT./EXT, INT/EXT, I/E` | gli stessi |
| Terminazioni delle transizioni | Una riga in maiuscolo che finisce con una di queste è una transizione, come TAGLIO A:. Separale con virgole. | `TO:` | `TO:, A:, SU:` |
| Dimensioni pagina | La pagina del PDF: **US Letter** o **A4**. | US Letter | US Letter |
| Numeri di scena | Numeri in entrambi i margini di ogni intestazione di scena nel PDF. Lascia disattivato per una sceneggiatura spec. | disattivati | disattivati |
| Etichetta di prosecuzione | Stampata sotto una battuta che continua nella pagina successiva. | `(MORE)` | `(SEGUE)` |
| Etichetta di continuazione | Stampata dopo il nome del personaggio in cima alla pagina successiva, dove la battuta continua. | `(CONT'D)` | `(CONT.)` |
| Riga del credito | Sulla pagina del titolo, fra il titolo e l'autore. | `Written by` | `Scritto da` |
| Proprietà fonte | Una proprietà del copione che indica da cosa è tratto, come per un racconto. La sua riga viene omessa quando il copione non ne ha. | `source` | `source` |
| Proprietà data bozza | Una proprietà del copione che contiene la data della bozza per la pagina del titolo. | `draftDate` | `draftDate` |

L'autore e i contatti della pagina del titolo non stanno qui. Sono le righe **Proprietà autore**, **Nome dell'autore** e **Righe dei contatti** sopra, nella stessa sezione.

Ognuna di queste è un'impostazione, quindi nulla delle tue sceneggiature è fissato nel codice. Un'installazione italiana prende le parole italiane dalla preparazione, in **Lingua dei valori predefiniti**. Vedi [Funzionalità e impostazioni](features-and-settings.md#la-lingua-dei-valori-predefiniti).

Le righe delle forme stanno in un gruppo tutto loro, **Forme**, subito dopo Libri:

| Impostazione | Cosa fa |
|---|---|
| Proprietà della forma | La proprietà che distingue un racconto da un romanzo o da una sceneggiatura. `form`. |
| Valori delle forme | Le parole per ogni forma, separate da virgole, in quest'ordine: racconto, saggio, romanzo breve, romanzo, poesia, frammento, sceneggiatura. |
| Forma per cartella | Le opere in queste cartelle prendono questa forma quando non hanno la proprietà della forma. Una per riga, come Cartella: forma. |

## Quando qualcosa sembra sbagliato

| Vedi | Perché | Cosa fare |
|---|---|---|
| **Esporta…** offre DOCX e non PDF | La forma della nota non è sceneggiatura | Imposta la proprietà della forma, o aggiungi la cartella a **Forma per cartella** |
| Un libro con dentro sceneggiature si esporta come prosa | Solo una nota singola è una sceneggiatura | Esporta ogni sceneggiatura dalla sua nota |
| Una riga d'azione rientrata viene letta come indicazione, intestazione o transizione | I rientri sono ignorati fuori dall'azione, come nella specifica Fountain | Scrivi `!` prima del rientro |
| Un'indicazione viene letta come azione | Ha lettere minuscole, o non ha una riga subito sotto | Scrivi il nome in maiuscolo, o comincia la riga con `@` |
| Un'intestazione viene letta come azione | Il suo prefisso non è in **Prefissi delle intestazioni di scena**, o non ha una riga vuota sopra | Aggiungi il prefisso, o comincia la riga con un punto |
| Una transizione viene letta come azione | La sua terminazione non è in **Terminazioni delle transizioni**, o non ha righe vuote intorno | Aggiungi la terminazione, o comincia la riga con `>` |
| Il PDF ha un «?» | Courier non può stampare quel carattere | Cambialo, o manda un file Fountain |
| La pagina del titolo non ha credito | La nota non ha un autore | Imposta la proprietà autore o **Nome dell'autore** |
| Una battuta è andata tutta alla pagina successiva | Non ha una frase in cui potersi spezzare | Spezzala tu con una nuova indicazione, o chiudi prima una frase |
| Il gruppo **Sceneggiature** manca | Esporta è disattivato | Attiva Esporta in Funzionalità |
| Il copione è testo semplice, senza colonne | L'editor di sceneggiature è disattivato, la nota non è una sceneggiatura, o sei in modalità sorgente | Attiva **Editor di sceneggiature** in Funzionalità, controlla la forma e usa Live Preview |
| Tab non fa niente | La nota non è una sceneggiatura, il cursore è a metà riga, o l'interruttore è disattivato | Vai in fondo alla riga, o esegui **Elemento successivo della sceneggiatura** |
| È comparso una `@`, un punto o un `>` a inizio riga | Fountain avrebbe letto la riga come un altro elemento, quindi Escrita ha aggiunto il marcatore forzato quando l'hai lasciata | Lascialo, o annulla e cambia la riga |
| I suggerimenti non compaiono | L'interruttore è disattivato, o la riga non è un'indicazione, un'intestazione con prefisso, o non segue ` - ` | Scrivi l'indicazione in maiuscolo, o dopo il prefisso |
