# Funzionalità e impostazioni

Escrita ha molte funzionalità e la maggior parte degli scrittori ne usa poche. Dalla 0.7 puoi disattivare quelle che non ti servono. Una funzionalità disattivata non viene caricata: non aggiunge comandi, pannelli, voci di menu né attività in background. I tuoi dati restano e tornano quando la riattivi.

Altre pagine: [Primi passi](getting-started.md), [Scrittura](writing.md), [Pubblicazione](publishing.md), [Sceneggiature](screenplays.md) e [L'universo narrativo](the-world.md).

## Trovare un'impostazione

Le impostazioni di Escrita sono nella ricerca delle impostazioni di Obsidian (Obsidian 1.13 o successivo). Apri Impostazioni, scrivi nella casella di ricerca in alto e compare ogni riga di Escrita che corrisponde. Per esempio, scrivi "cartella dei capitoli" per trovare quella riga. Fai clic su un risultato e Obsidian ci porta. Le righe di una funzionalità disattivata non compaiono, perché la funzionalità non è caricata.

Ogni sezione della scheda di Escrita è una card sotto il proprio titolo: Funzionalità, Proprietà e cartelle, Libri, Forme, Nuove opere, Obiettivi, Pubblicazione · il controllo, Esportazione, Invii editoriali, Scaletta, Segnaposto, Brani tagliati, Editor, Editor di sceneggiature, Revisione · la lente, Fasi, Nota iniziale, Istantanee e Universo. La sezione di una funzionalità disattivata sparisce finché non riattivi la funzionalità.

## La pagina Funzionalità

Apri Impostazioni › Escrita. La sezione **Funzionalità** è in alto. Contiene:

- **Configurazione iniziale**: quattro pulsanti di predefinizione e un'etichetta. Vedi «Configurazioni iniziali» qui sotto.
- **Lingua di scrittura**. L'opzione **Automatica** segue la lingua di Obsidian: qualsiasi italiano dà Italiano, qualsiasi portoghese dà pt-BR e qualsiasi inglese dà English. Un'altra lingua non dà nulla. La lente di revisione e il riconoscimento dei nomi leggono questa lingua. (Prima era nella sezione Revisione.)
- **Venti interruttori in cinque gruppi**, ognuno con una riga che spiega cosa fa. Le fasi sono sempre attive, perché la scaletta, la scheda Opere e il controllo di pubblicazione le leggono.

| Gruppo | Interruttori |
|---|---|
| Scrittura | Obiettivi e sprint · Scaletta e appunti di scena fantasma · Segnaposto · Flusso di Invio e tipografia intelligente · Editor di sceneggiature · Focus sui dialoghi · Sposta un paragrafo o una scena · Inserisci da un modello · Controllo ortografico su richiesta · Conteggio parole nell'esplora file |
| Revisione | Lente di revisione · Istantanee · Brani tagliati |
| Scrivania | Istantanea a ogni fase · Blocco opere e ultima posizione |
| Pubblicazione | Controllo pubblicazione · Esporta · Invii editoriali |
| Mondo narrativo | Universo condiviso · Fili narrativi |

Tre interruttori erano impostazioni prima della 0.7 e ora stanno solo qui: **Conteggio parole nell'esplora file**, **Controllo ortografico su richiesta** e la modalità **Universo condiviso**. La riga dell'universo è un menu a tendina (Disattivato, Per libro, Universo) invece di un interruttore, perché è la modalità a fungere da interruttore.

Quando aggiorni da una versione precedente, tutte le funzionalità restano attive, quindi non scompare nulla finché non scegli tu. L'unica eccezione è l'**Editor di sceneggiature**, nuovo nella 1.2: si presenta **disattivato**, a meno che tutti gli altri interruttori siano attivi (come in **Tutto**), nel qual caso si presenta attivo, così l'insieme continua a valere come Tutto. Una nuova installazione parte dalla configurazione iniziale Scrittore (qui sotto).

## Configurazioni iniziali

Non devi impostare venti interruttori uno a uno. Sopra, **Configurazione iniziale** ha quattro pulsanti: **Essenziale**, **Scrittore**, **Sceneggiatore** e **Tutto**. Ognuno è un elenco di funzionalità. Una predefinizione è solo un punto di partenza, mai una modalità: Escrita non ricorda quale pulsante hai premuto e dopo puoi cambiare qualsiasi interruttore.

| Configurazione iniziale | Interruttori che attiva |
|---|---|
| Essenziale (9) | Obiettivi e sprint · Scaletta e appunti di scena fantasma · Segnaposto · Flusso di Invio e tipografia intelligente · Lente di revisione · Brani tagliati · Istantanee · Esporta · Blocco opere e ultima posizione |
| Scrittore (16) | Tutto di Essenziale, più Focus sui dialoghi · Sposta un paragrafo o una scena · Inserisci da un modello · Conteggio parole nell'esplora file · Istantanea a ogni fase · Controllo pubblicazione · Invii editoriali |
| Sceneggiatore (11) | Solo ciò che serve a una sceneggiatura: Obiettivi e sprint · Scaletta e appunti di scena fantasma · Segnaposto · Editor di sceneggiature · Lente di revisione · Istantanee · Brani tagliati · Istantanea a ogni fase · Blocco opere e ultima posizione · Esporta · Invii editoriali |
| Tutto (19) | Tutti gli interruttori tranne l'universo: aggiunge allo Scrittore il Controllo ortografico su richiesta, i Fili narrativi e l'Editor di sceneggiature |

Sceneggiatore non è Scrittore più qualcosa: esclude le funzionalità di prosa che in un copione danno fastidio. **Flusso di Invio e tipografia intelligente** è disattivato perché Invio ha un flusso tutto suo in una sceneggiatura e la tipografia intelligente trasformerebbe il `--` che i copioni mantengono in trattini lunghi. **Focus sui dialoghi**, **Sposta un paragrafo o una scena** e **Inserisci da un modello** sono per la prosa. **Conteggio parole nell'esplora file** conta le parole, mentre una sceneggiatura si conta in pagine. **Controllo ortografico su richiesta**, il **Controllo pubblicazione** e i **Fili narrativi** sono per la prosa e l'universo. L'universo non viene toccato, come in ogni predefinizione.

Una predefinizione disattiva ogni interruttore che non è nel suo elenco. Premerne uno non cambia ancora nulla. Apre un passo di conferma, **Applicare «Scrittore»?**, con due righe: **Disattiva** e **Attiva**, ognuna con gli interruttori che cambierebbero. Premi **Applica** per salvarli, oppure **Annulla** per lasciare tutto com'è. Se gli interruttori corrispondono già, la pagina dice: «Scrittore» è già attiva. Non cambia nulla. E non c'è nulla da confermare. La nota sotto gli elenchi ti ricorda che i dati di chi viene disattivato restano salvati (vedi «Quali dati restano» qui sotto).

**L'etichetta.** Accanto al titolo, un piccolo tag indica la configurazione iniziale a cui i tuoi interruttori corrispondono in questo momento: Essenziale, Scrittore, Sceneggiatore o Tutto. Se non corrispondono a nessuna, perché hai cambiato un interruttore o vieni da una versione precedente, il tag dice **Personalizzata**. Personalizzata non è un problema e non cambia nulla da sola. Dice solo che l'insieme è tuo. Il tag viene ricalcolato ogni volta che la pagina si disegna, a partire dagli interruttori.

**L'universo non viene mai cambiato da una predefinizione.** La riga dell'universo condiviso è una modalità (Disattivato, Per libro, Universo) e una modalità sposta cartelle, quindi è sempre una scelta tua, nella sezione Universo. Una predefinizione la lascia com'è, non la elenca mai nel passo di conferma e non la considera quando calcola l'etichetta. Ecco perché qui Tutto dice "19": l'universo è il ventesimo interruttore e la configurazione lo conta come "20 di 20" perché lo offre come scelta separata (**Mondo condiviso**). Scegliere Tutto aggiunge sotto gli elenchi un promemoria che la modalità dell'universo resta com'è.

**Una nuova installazione e un aggiornamento.** Una nuova installazione parte da Scrittore. Un'installazione che ha già delle impostazioni di Escrita mantiene ogni interruttore com'era: aggiornando non viene disattivato nulla. Un'installazione 0.9 con tutti gli interruttori attivi risulta **Tutto** e porta con sé l'Editor di sceneggiature attivo. Una che ha i suoi vecchi valori predefiniti risulta **Personalizzata**, perché il controllo ortografico su richiesta è disattivato per impostazione predefinita.

**Il collegamento alla configurazione.** Sotto i quattro pulsanti, un collegamento discreto, **Configura un vault di scrittura**, avvia la configurazione, che può anche scegliere una configurazione iniziale, creare cartelle e note di esempio e impostare il layout. Compare solo quando non hai ancora una nota iniziale. Una volta che ce l'hai, usa il comando con lo stesso nome. La configurazione è spiegata in [Primi passi](getting-started.md).

## La lingua dei valori predefiniti

Escrita scrive alcune parole nelle tue note e ne legge altre come nomi di cartelle e note: le parole delle fasi, la cartella dei capitoli, i titoli che non prendono numero di capitolo, gli esiti di un invio, le cartelle per esportazioni, invii e istantanee, la nota dell'universo e le parole dei suoi tipi, i valori delle forme e le parole dei fili. Sono tutte impostazioni e partono da un insieme di valori predefiniti in una lingua. **English**, **Português (Brasil)** e **Italiano** sono i tre insiemi disponibili. La configurazione mostra la scelta come **Lingua dei valori predefiniti**.

- **Una nuova installazione prende la lingua di Obsidian**, una volta sola: qualsiasi portoghese sceglie l'insieme brasiliano, qualsiasi italiano sceglie quello italiano e qualsiasi altra lingua sceglie l'inglese. La scelta viene poi salvata, quindi cambiare più tardi la lingua di Obsidian non sposta le tue parole.
- **Un'installazione che ha già delle impostazioni resta sul proprio insieme.** Aggiornando dalla 0.9 non cambia nessuna parola, perché il tuo vault fa già affidamento su quelle parole.
- **Solo la configurazione la cambia dopo**, e solo se la spunti.

Che cosa contengono gli insiemi:

| Impostazione | English | Português (Brasil) | Italiano |
|---|---|---|---|
| Parole delle fasi | idea, draft, revision, ready, published | ideia, rascunho, revisão, pronto, publicado | idea, bozza, revisione, pronto, pubblicato |
| Cartella dei capitoli | Chapters | Capítulos | Capitoli |
| Capitoli senza numero | Prologue, Preface, Foreword, Introduction, Interlude, Epilogue, Afterword | Prólogo, Prefácio, Apresentação, Introdução, Nota do autor, Interlúdio, Epílogo, Posfácio | Prologo, Prefazione, Presentazione, Introduzione, Nota dell'autore, Interludio, Epilogo, Postfazione |
| Esiti degli invii | pending, accepted, rejected, withdrawn | pendente, aceito, recusado, retirado | in attesa, accettato, rifiutato, ritirato |
| Cartella delle esportazioni | Escrita/Exports | Escrita/Exportações | Escrita/Esportazioni |
| Cartella degli invii | Escrita/Submissions | Escrita/Envios | Escrita/Invii |
| Cartella delle istantanee | Escrita/Snapshots | Escrita/Versões | Escrita/Istantanee |
| Cartelle da ignorare | Templates | Modelos | Modelli |
| Nota dell'universo | Universe.md | Universo.md | Universo.md |
| Tipi di scheda e loro cartelle | character (Characters), place (Places), object (Objects), group (Groups), event (Events) | personagem (Personagens), lugar (Lugares), objeto (Objetos), grupo (Grupos), evento (Eventos) | personaggio (Personaggi), luogo (Luoghi), oggetto (Oggetti), gruppo (Gruppi), evento (Eventi) |
| Valori delle forme | short story, essay, novella, novel, poem, fragment, screenplay | conto, ensaio, novela, romance, poema, fragmento, roteiro | racconto, saggio, romanzo breve, romanzo, poesia, frammento, sceneggiatura |
| Parole delle sceneggiature (Finali di transizione, Etichetta di prosecuzione, Etichetta di continuazione, Riga del credito) | TO:, (MORE), (CONT'D), Written by | TO:, PARA:, (MAIS), (CONT.), Roteiro de | TO:, A:, SU:, (SEGUE), (CONT.), Scritto da |
| Parole del filo narrativo | thread, closed | thread, fechada | filo, chiuso |

Le note dei brani tagliati mantengono il nome `Brani tagliati.md` in italiano e `Darlings.md` nelle altre lingue. I **nomi delle proprietà** (`status`, `target`, `type` e le altre) non stanno in nessun insieme: sono chiavi nelle tue note e restano in inglese. Ogni valore resta un'impostazione che puoi cambiare, e numeri e interruttori sono uguali in tutti gli insiemi. La cartella delle istantanee e la cartella ignorata sono impostate solo per una nuova installazione. La configurazione non le cambia mai, perché indicano posti che esistono già.

È un'impostazione diversa da **Lingua di scrittura**. La lingua di scrittura decide quali liste di parole leggono la lente di revisione e il riconoscimento dei nomi. La lingua dei valori predefiniti decide le parole che Escrita scrive nel tuo vault.

## Che cosa disattiva ogni interruttore

| Interruttore | Disattivato significa |
|---|---|
| Obiettivi e sprint | Nessun conteggio delle parole, nessun obiettivo giornaliero, nessuna finestra di avanzamento, nessuno sprint e nessuna barra di stato. Le sue impostazioni si nascondono. |
| Scaletta e appunti di scena fantasma | Nessun pannello della scaletta, nessun appunto di scena fantasma nell'editor, nessun comando di aggiunta, nessun **Leggi il libro** e nessun **Leggi questa nota**. Sparisce anche il comando **Nuovo libro**, la scelta Libro in **Nuova opera…**, il pulsante **+ Nuovo libro** nel blocco iniziale e le righe della cartella dei libri o del modello della nota del libro. |
| Segnaposto | Nessuna pastiglia di segnaposto, nessun pallino nell'esplora file, nessun pannello e nessun badge nella scaletta. (Il controllo di pubblicazione si ferma comunque su un segnaposto rimasto in una nota, mentre Pubblicazione è attiva.) |
| Flusso di Invio e tipografia intelligente | Invio non crea stacchi di scena né capitoli; nessun trattino o virgoletta automatici. |
| Editor di sceneggiature | Le note di sceneggiatura tornano a essere testo Fountain semplice: nessuna colonna, nessun passo con Tab e Invio, nessuna maiuscola mentre scrivi, nessun suggerimento, nessun marcatore forzato, e spariscono i due comandi sugli elementi. Esportare una sceneggiatura funziona comunque. |
| Focus sui dialoghi | Spariscono il comando e l'attenuazione. |
| Sposta un paragrafo o una scena | Spariscono i quattro comandi di spostamento. |
| Inserisci da un modello | Sparisce il comando. (L'universo usa comunque la cartella dei modelli.) |
| Controllo ortografico su richiesta | Sparisce il comando che lo attiva e disattiva. |
| Conteggio parole nell'esplora file | Nessun conteggio, nessun totale di cartella, nessun obiettivo accanto ai nomi. |
| Lente di revisione | Nessuna lente, pannello, comando di avanzamento o voce di menu. La regola dei nomi e «Non sono nomi» si nascondono anch'essi. |
| Istantanee | Nessun comando di istantanea, nessuna vista di confronto, nessuna istantanea automatica e nessuna «istantanea prima di pubblicare». |
| Brani tagliati | Nessuno «Sposta selezione nei brani tagliati», nessun pannello e nessun ripristino. |
| Istantanea a ogni fase | Un cambio di fase non crea alcuna istantanea. |
| Blocco opere e ultima posizione | Il blocco `escrita-works` appare come codice semplice; Escrita smette di registrare dove ti sei fermato; spariscono il comando della nota iniziale e l'apertura all'avvio. |
| Controllo pubblicazione | Nessun comando di pubblicazione, di annullamento pubblicazione o **Pubblica capitolo successivo**. |
| Esporta | Nessun comando **Esporta…** o **Esporta di nuovo**, nessuna voce nel menu dei file (e nessun **Crea una raccolta…**) e nessuna sezione Esportazione nelle impostazioni, gruppo Sceneggiature compreso. La riga della cartella delle esportazioni resta, e così anche le righe delle Forme. |
| Invii editoriali | Nessun comando **Registra un invio** né voce di menu, nessun conteggio degli invii in attesa nel blocco iniziale e nessuna sezione Invii nelle impostazioni. La riga della cartella degli invii resta. |
| Universo condiviso | Nessun pannello, nessun comando dell'universo, nessun «Compare in», nessun marcatore dei nomi e nessun nome nella lente. |
| Fili narrativi | Nessun comando dei fili, nessuna bandierina nel margine e nessuna scheda nel pannello. |

I racconti non si disattivano mai. **Nuova opera…**, **Nuovo racconto** e **Nuova sceneggiatura** sono comandi di base, come la configurazione, quindi restano anche con tutte le funzionalità disattivate.

Disattivare una funzionalità mostra un breve avviso che dice cosa resta e dove.

## Quali dati restano

Niente viene cancellato quando disattivi una funzionalità.

- **Istantanee**: i file restano nella cartella delle istantanee. L'avviso la nomina e dice quante sono.
- **Brani tagliati**: i brani tagliati restano nelle tue note. Riattiva la funzionalità per ripristinarli.
- **Obiettivi**: la cronologia della tua scrittura resta nei dati di Escrita (l'avviso dice quanti giorni).
- **Lente**: le tue liste di parole restano nella loro nota.
- **Scrivania**: il punto in cui ti sei fermato resta nei dati di Escrita.
- **Scaletta**: il punto in cui ti sei fermato in «Leggi il libro» resta nei dati di Escrita e segue le rinomine.
- **Lente di revisione**: l'elenco «Non sono nomi» resta nelle impostazioni.
- **Esportazione**: le note delle raccolte sono note ordinarie e restano. I file già scritti (anche EPUB) restano nella cartella delle esportazioni. Le tue scelte per ogni opera (formato, modello, capitoli) e la sua ultima esportazione restano nei dati di Escrita e seguono rinomine e spostamenti mentre la funzionalità è disattivata. Riattivala e «Esporta di nuovo» conosce ancora l'ultimo file.
- **Invii editoriali**: le note degli invii restano dove sono, nella cartella degli invii. L'avviso nomina la cartella e dice quante note ci sono. Sono note ordinarie: con la funzionalità disattivata non contano ancora verso gli obiettivi e non diventano opere. Cambia la cartella nelle impostazioni se usi già quel nome per altro.
- **Fili narrativi**: i marcatori restano nelle tue note; le date in cui sono comparsi per la prima volta restano nei dati.
- **Universo**: le schede sono note ordinarie, quindi non vengono mai toccate. I colori scelti per i punti di vista restano nei dati.

I dati legati a un percorso seguono le rinomine mentre la loro funzionalità è disattivata. Se rinomini una nota o una cartella con la scrivania disattivata, il record di «dove ti sei fermato» e le istantanee la seguono comunque, quindi riattivando la funzionalità le ritrovi. Per le istantanee questo comprende spostare i file su disco.

## Dipendenze

- **L'istantanea a ogni fase richiede le Istantanee.** Mentre Istantanee è disattivato, l'interruttore dell'istantanea di fase è grigio e non fa nulla; c'è un pulsante **Attiva Istantanee**. La tua scelta per lui viene conservata e torna quando riattivi Istantanee.
- **Il blocco iniziale mostra un conteggio degli invii in attesa solo mentre Invii editoriali è attivo.** È il numero di invii che aspettano ancora una risposta, accanto al conteggio dei pronti. Disattiva Invii editoriali e il conteggio sparisce.
- **L'esportazione funziona senza la pubblicazione e la pubblicazione senza l'esportazione.** L'esportazione segnala gli stessi problemi del controllo di pubblicazione (un segnaposto rimasto, un commento mai chiuso, appunti di scena non scritti, una nota vuota), per conto proprio.
- **La pubblicazione funziona senza le istantanee.** Semplicemente non prende un'istantanea prima di pubblicare.
- **La scaletta funziona senza i segnaposto.** Non mostra il conteggio dei segnaposto.
- **Le impostazioni seguono gli interruttori.** Un'impostazione si nasconde quando tutte le funzionalità che la leggono sono disattivate. Un'impostazione letta da un'altra funzionalità resta: il marcatore dei segnaposto resta mentre Pubblicazione è attiva, e la cartella dei modelli resta mentre Inserisci da un modello o l'universo sono attivi.
- **I nomi condivisi restano visibili.** I nomi delle proprietà (obiettivo, limite, unità, scadenza, obiettivo del libro, punto di vista, obiettivo del capitolo), le cartelle da monitorare e da ignorare e la cartella dei capitoli stanno in una sezione sempre visibile, **Proprietà e cartelle**, perché più funzionalità li leggono. Dalla 0.8 ci sono anche le righe **Cartella esportazioni** e **Cartella invii**, e restano visibili anche quando Esporta o Invii editoriali sono disattivati, perché le cartelle valgono comunque: le note dentro non vengono mai contate dagli obiettivi e non diventano opere. Una riga di cartella accetta solo una cartella sicura (vedi qui sotto).

- **I capitoli senza numero** (Impostazioni, Libri) sono letti dall'esportazione e dalla scaletta: un elenco di titoli (Prologo, Interludio, Epilogo…) che vengono esportati col solo titolo e non mostrano numero nella scaletta. Tutti gli altri sono numerati da 1.

## Impostazioni aggiunte nella 0.9

Queste impostazioni appartengono a una funzionalità. Si nascondono quando la funzionalità è disattivata.

| Impostazione | Funzionalità | Cosa fa |
|---|---|---|
| Nomi senza scheda (una regola, nella sezione Revisione · la lente) | Lente di revisione | Disattivata per impostazione predefinita. Segnala i nomi con maiuscola ricorrenti che non hanno una scheda. Richiede una modalità dell'universo. |
| Non sono nomi | Lente di revisione | Le parole che la regola dei nomi non segnala mai, una per riga. **Ignora** nel pannello della lente aggiunge una parola. |
| Proprietà copertina | Esportazione | La proprietà della nota del libro che collega la copertina EPUB (JPEG o PNG). `cover`. |
| Stacco di scena EPUB | Esportazione | La riga che un EPUB mostra fra le scene. `* * *`. |
| Proprietà raccolta | Esportazione | La proprietà di una nota che elenca i racconti in ordine di lettura. `contents`. |

Due comandi arrivano con la 0.9 e non hanno impostazioni. **Leggi il libro** appartiene a Scaletta e appunti di scena fantasma. **Pubblica capitolo successivo** appartiene al Controllo pubblicazione. Il pulsante **Pubblica successivo** nell'intestazione della scaletta compare solo quando entrambi sono attivi. Le menzioni senza collegamento non hanno un interruttore proprio: fanno parte dell'Universo condiviso, quindi spariscono quando l'universo è disattivato.

## Impostazioni aggiunte nella 1.0.4

La sezione **Nuove opere** viene dopo Libri. Indica dove **Nuova opera…**, **Nuovo racconto**, **Nuova sceneggiatura** e **Nuovo libro** creano le note e quale dei tuoi modelli usano. È sempre visibile, tranne le due righe dei libri, che si nascondono quando Scaletta e appunti di scena fantasma è disattivato. Niente di quanto segue viene mai sovrascritto: una nota che esiste già viene lasciata stare.

| Impostazione | Richiede | Cosa fa |
|---|---|---|
| Cartella racconti | | Dove **Nuovo racconto** crea la nota. Vuota per impostazione predefinita: la cartella accanto al libro aperto quando è aperto un capitolo o la nota del libro, altrimenti la cartella della nota aperta (la radice del vault se non è aperta nessuna nota). |
| Modello racconto | | Una nota tua da usare al posto del modello integrato. `{{title}}`, `{{date}}` e `{{time}}` vengono compilati, e quando non ha uno stato ne viene aggiunto uno di bozza. Vuota per impostazione predefinita (integrato). Una nota che non si trova ricade su quella integrata, con un avviso. |
| Cartella sceneggiature | | Dove **Nuova sceneggiatura** crea la nota. Vuota per impostazione predefinita, con lo stesso ripiego di sopra. |
| Modello sceneggiatura | | Una nota tua da usare al posto della nota di sceneggiatura integrata (stato bozza, la forma sceneggiatura, un appunto di scena). `{{title}}`, `{{date}}` e `{{time}}` vengono compilati, e quando non ha uno stato ne viene aggiunto uno di bozza. Vuota per impostazione predefinita (integrato). |
| Cartella libri | Scaletta | Dove **Nuovo libro** crea la cartella del libro. Vuota per impostazione predefinita, con lo stesso ripiego di sopra. |
| Modello nota del libro | Scaletta | Una nota tua da usare al posto della nota del libro integrata. Vuota per impostazione predefinita (integrato). Il primo capitolo segue il modello di capitolo. |

La configurazione riempie le due righe di cartella con le cartelle che crea, ma solo finché sono vuote. I comandi sono spiegati in [Scrittura](writing.md).

## Impostazioni aggiunte nella 1.1

**Forme** è un gruppo nuovo dopo Libri. Contiene **Proprietà della forma**, **Valori delle forme** e **Forma per cartella**, che stavano nella sezione Universo. È sempre visibile e le righe valgono anche con l'universo disattivato. Niente di quanto hai salvato cambia. Sceneggiatura è il settimo valore di forma (`screenplay`, o `sceneggiatura` in un'installazione italiana), e un elenco di sei parole salvato prima della 1.1 se lo aggiunge da solo.

**Sceneggiature** è un gruppo nuovo nella sezione Esportazione, visibile mentre Esporta è attivo. Ha nove righe: i prefissi delle intestazioni di scena, le terminazioni delle transizioni, le dimensioni della pagina, i numeri di scena, le due etichette di interruzione di pagina, la riga del credito e due proprietà della pagina del titolo. L'autore e il contatto della pagina del titolo sono le righe Esportazione che esistono già. Tutto è descritto in [Sceneggiature](screenplays.md#impostazioni).

## Impostazioni aggiunte nella 1.2

**Editor di sceneggiature** è un interruttore nuovo nel gruppo Scrittura e porta con sé una sezione nuova dopo Editor. Compare quando l'interruttore è attivo. L'interruttore è attivo solo in **Sceneggiatore** e **Tutto**.

| Impostazione | Funzionalità | Cosa fa |
|---|---|---|
| Carattere | Editor di sceneggiature | **Courier** (Courier Prime se è installato) o **Carattere del tema**. Courier. |
| Momenti della giornata | Editor di sceneggiature | Le parole proposte dopo ` - ` in un'intestazione di scena. `GIORNO, NOTTE, CONTINUO, PIÙ TARDI` (`DIA, NOITE, CONTÍNUO, MAIS TARDE` in un'installazione portoghese). |
| Mostra ritmo | Lente di revisione | Mostra la sezione Ritmo nel pannello della lente. Attivo. |

### Editor di sceneggiature

L'editor impagina una nota di sceneggiatura in Live Preview e dà a Tab e Invio il loro significato da sceneggiatura. Agisce solo in una nota la cui forma è `screenplay`. Scrivere con l'editor è spiegato in [Sceneggiature](screenplays.md#scrivi-con-leditor), e la sezione sul ritmo in [Revisione](revision.md#leggibilità).

Non ha bisogno di altri interruttori. Con l'universo attivo offre anche i nomi dell'universo per una indicazione di personaggio. Il **Flusso di Invio** e il **Focus sui dialoghi** della prosa non fanno nulla in una nota di sceneggiatura, che l'interruttore sia attivo o no.

**Leggi questa nota** è un secondo comando di lettura, accanto a **Leggi il libro**. Appartiene allo stesso interruttore, Scaletta e appunti di scena fantasma. Vedi [Scrittura](writing.md#leggi-questa-nota).

## Impostazioni aggiunte nella 1.3

| Impostazione | Funzionalità | Cosa fa |
|---|---|---|
| Scorrimento a macchina da scrivere in modalità scrittura | Blocco opere e ultima posizione | Nel gruppo Nota iniziale. Quando la riga che stai scrivendo arriva a due terzi dell'altezza, resta lì e la nota scorre. **Note monitorate**, **Ogni nota** o **Disattivato**. Note monitorate. Solo desktop. |

È spiegato in [Monitoraggio](tracking.md#scrivi-solo-con-la-nota-la-modalità-scrittura). La stessa versione corregge anche il pannello della scaletta che mostrava una nota vecchia quando la sua scheda laterale veniva aperta per la prima volta: ora segue la nota aperta.

## Le righe delle cartelle e come si salvano i campi

La cartella delle esportazioni (predefinita `Escrita/Esportazioni`), la cartella degli invii (predefinita `Escrita/Invii`) e la cartella delle istantanee sono posti di Escrita. Non possono stare dentro né contenersi a vicenda. Un campo di cartella viene evidenziato e sotto la descrizione dell'impostazione compare un avviso, e il valore salvato resta, quando quello nuovo è:

- non una cartella semplice dentro il vault (nessun `..` o `.` nel percorso);
- dentro la cartella delle impostazioni di Obsidian, dentro o attorno a una cartella monitorata, o dentro un libro;
- una cartella che contiene un libro;
- una delle altre cartelle di Escrita, o una che ne contiene una;
- una cartella che contiene già file tuoi (una cartella che Escrita usa già per questa impostazione va bene, perché contiene i suoi file).

Cambiare una cartella non sposta i file che ci sono già. Se rinomini la cartella in Obsidian, l'impostazione la segue.

I campi di testo nelle impostazioni si salvano quando lasci il campo (o premi Invio), non a ogni tasto. Un nome di proprietà o un campo di cartella lasciato vuoto torna al suo valore predefinito.

## La sezione Editor

Dalla 0.8 la sezione Editor elenca per prime le righe sulla digitazione (Flusso di Invio, tipografia intelligente, dove vale, trattino di dialogo) e poi **I paragrafi sono separati da** (stile del paragrafo) e **Virgolette** (stile delle virgolette). Queste due righe sono condivise con il focus sui dialoghi, lo spostamento dei blocchi e la lente di revisione, quindi sono visibili mentre una di queste è attiva.

## Attivare e disattivare una funzionalità mentre scrivi

Non devi riavviare Obsidian. Attivi una funzionalità e torna subito, con i suoi comandi, i suoi pannelli e le sue voci di menu, e la tua scheda non si sposta. Qualche resto dipende da Obsidian e sparisce al riavvio:

- **L'icona nella barra laterale resta.** Una funzionalità disattivata conserva la sua icona nella barra laterale sinistra fino al riavvio successivo. Facendo clic compare «Questa funzionalità è disattivata. Attivala nelle impostazioni di Escrita». Se Obsidian si avvia con la funzionalità già disattivata, l'icona non viene nemmeno aggiunta.
- **I pannelli si chiudono.** I pannelli della funzionalità si chiudono quando la disattivi. Se riavvii con una funzionalità disattivata e il suo pannello era aperto, il pannello si chiude all'avvio.
- **I comandi escono dalla tavolozza.** Escono anche dall'elenco delle scorciatoie. Le scorciatoie che imposti tu restano e funzionano di nuovo quando la funzionalità torna.
- **Sul telefono, la barra degli strumenti mobile conserva un pulsante morto.** Se hai fissato uno dei comandi della funzionalità sulla barra degli strumenti mobile, il pulsante resta e non fa nulla, finché non riavvii Obsidian. Se modifichi la barra degli strumenti mentre la funzionalità è disattivata, il fissaggio va perso per sempre, quindi fissalo di nuovo dopo aver riattivato la funzionalità.

## Versione minima di Obsidian

Escrita 1.0.3 e successivi richiedono **1.13** o successivo, per la ricerca delle impostazioni. Un Obsidian più vecchio mantiene l'ultima versione che poteva eseguire (1.0.2). Prima di allora, togliere i comandi a runtime richiedeva la 1.7.2, che Escrita 0.7 chiedeva.

## Quando qualcosa sembra sbagliato

| Vedi | Perché | Cosa fare |
|---|---|---|
| Manca un comando | La sua funzionalità è disattivata | Attivala nella sezione Funzionalità |
| Il blocco iniziale non mostra il conteggio degli invii in attesa | Invii editoriali è disattivato, o non c'è nulla in attesa | Attiva Invii editoriali |
| Manca un'impostazione | Tutte le funzionalità che la leggono sono disattivate | Attivane una; l'impostazione torna |
| Un'icona della barra laterale dice che la funzionalità è disattivata | L'hai disattivata in questa sessione | Attiva la funzionalità, o riavvia per togliere l'icona |
| L'interruttore dell'istantanea di fase è grigio | Le Istantanee sono disattivate | Fai clic su **Attiva Istantanee** |
| Il blocco iniziale appare come codice | La scrivania è disattivata | Attiva «Blocco opere e ultima posizione» |
