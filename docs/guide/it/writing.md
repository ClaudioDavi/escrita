# Scrittura

Questa pagina riguarda la scrittura stessa: iniziare un'opera, pianificare un libro nella scaletta, fissare obiettivi, lasciare appunti per dopo, scrivere senza inciampare, spostare il testo e vedere i tuoi conteggi. Ogni parte comincia dall'operazione e poi indica i comandi e le impostazioni che usa.

Altre pagine: [Primi passi](getting-started.md), [Revisione](revision.md), [Monitoraggio](tracking.md), [Pubblicazione](publishing.md), [Sceneggiature](screenplays.md), [L'universo narrativo](the-world.md) e [Funzionalità e impostazioni](features-and-settings.md). Ogni parte qui sotto ha un interruttore nella pagina Funzionalità, così puoi disattivare ciò che non usi.

## Iniziare un'opera

Quattro comandi avviano un'opera. Nessuno ha una scorciatoia predefinita; assegna quelli che vuoi nelle impostazioni di Obsidian.

- **Nuova opera…** apre un breve elenco: **Racconto**, **Sceneggiatura** e **Libro**. Sotto ogni nome c'è una riga grigia che dice dove finirà. Scegline uno.
- **Nuovo racconto** salta l'elenco.
- **Nuova sceneggiatura** salta l'elenco anch'essa. È sempre disponibile. Vedi [Sceneggiature](screenplays.md#iniziare-una-sceneggiatura).
- **Nuovo libro** salta l'elenco anch'esso. È il vecchio **Crea un libro**, con lo stesso id del comando, quindi una scorciatoia che hai impostato continua a funzionare. È disponibile solo mentre la scaletta è attiva.

Il blocco opere offre gli stessi due comandi come pulsanti sotto l'elenco delle opere (**+ Nuovo racconto** e **+ Nuovo libro**; quello del libro è nascosto mentre la scaletta è disattivata), e una scaletta vuota ha un pulsante **Crea un libro**.

Si apre una piccola finestra:

- **Titolo.** Premi Invio qui per creare.
- **Cartella.** Suggerisce le tue cartelle mentre scrivi. Parte dalla cartella dei **Racconti** o dei **Libri**. Se è vuota, parte dalla cartella accanto al libro aperto quando è aperto un capitolo o la nota del libro, altrimenti dalla cartella della nota aperta. Con nessuna nota aperta, è la radice del vault.
- **Modello.** Mostra **Integrato**, o il percorso di una nota tua. Lo cambi nelle impostazioni.
- **Crea.**

Niente viene mai sovrascritto. Se la nota esiste già, Escrita lo dice e non tocca niente.

### Con che cosa inizia un racconto

Una nota. Il suo stato è la tua parola di bozza, la proprietà della forma è la tua parola per racconto, e obiettivo e scadenza sono vuoti. Ha un appunto di scena, «Che cosa accade all'inizio», e il cursore è sulla riga sotto, pronto per la digitazione. Compila `target` quando sai quale lunghezza vuoi raggiungere.

### Con che cosa inizia un libro

- La **nota del libro**, con uno stato di bozza, un obiettivo vuoto e una scadenza vuota, e due intestazioni, **Premessa** e **Personaggi**, con un suggerimento sotto ciascuna. L'obiettivo parte vuoto, non da 80.000: impostalo quando lo sai.
- La cartella del libro e la sua cartella dei capitoli.
- Il **primo capitolo**. Contiene lo stesso appunto di scena, «Che cosa accade all'inizio», a meno che tu non abbia un modello di capitolo. In quel caso decide il modello.
- La **scaletta**, aperta accanto.

### Usa il tuo modello

Nel gruppo **Nuove opere** di Impostazioni › Escrita (vedi [Funzionalità e impostazioni](features-and-settings.md)), imposta:

- **Modello racconto.** Una nota tua da usare al posto di quella integrata.
- **Modello nota del libro.** Lo stesso per la nota del libro. Il primo capitolo segue comunque il modello di capitolo.

`{{title}}`, `{{date}}` (YYYY-MM-DD) e `{{time}}` (HH:mm) vengono compilati. Se il tuo modello non ha uno stato, ne viene aggiunto uno di bozza. Se ne ha uno, resta come l'hai scritto. Se la nota indicata nell'impostazione non esiste, Escrita usa quella integrata e lo dice.

Questo non è **Inserisci da un modello**, più sotto. Quello inserisce un modello in una nota che esiste già, alla posizione del cursore. Questi creano una nota nuova.

### Avvisi

- **«… esiste già. Non è stato modificato nulla.»** Il titolo è già preso.
- **«Assegna un titolo all'opera.»** Il titolo è vuoto.
- **«Modello non trovato: … È stato usato quello integrato.»** Controlla il percorso nell'impostazione.
- **«… è fuori dalle cartelle monitorate, quindi non conta per gli obiettivi.»** L'opera viene creata comunque. L'avviso ha **Apri impostazioni**, per aggiungere la cartella alle **Cartelle da monitorare**.

### Impostazioni per le nuove opere

Nel gruppo **Nuove opere**:

- **Cartella racconti.** Dove Nuovo racconto crea la nota.
- **Modello racconto.**
- **Cartella sceneggiature.** Dove Nuova sceneggiatura crea la nota.
- **Modello sceneggiatura.**
- **Cartella libri.** Dove Nuovo libro crea la cartella del libro. Visibile mentre la scaletta è attiva.
- **Modello nota del libro.** Visibile mentre la scaletta è attiva.

Una cartella vuota significa la cartella accanto al libro aperto o la nota aperta, come sopra. La configurazione riempie le due cartelle che crea, ma solo quando queste impostazioni sono vuote.

## Pianifica un libro nella scaletta

*Funzionalità › Scaletta e appunti di scena fantasma.*

Un **libro** è una nota con accanto una cartella omonima e, dentro quella cartella, una cartella dei capitoli:

```
Novels/My Book.md
Novels/My Book/Chapters/01 Arrival.md
Novels/My Book/Chapters/02 The locked door.md
```

Esegui **Nuovo libro** (vedi [Iniziare un'opera](#iniziare-unopera); c'è anche un pulsante in una scaletta vuota) per crearne uno. Crea la nota del libro, le sue cartelle e, se la cartella dei capitoli è ancora vuota, un primo capitolo. Esegui **Apri scaletta** per aprire il pannello **Scaletta** nella barra laterale destra. Elenca i capitoli del libro corrente, ognuno con numero, titolo, stato, sinossi e lunghezza, e il totale del libro rispetto al suo obiettivo. Se hai più libri, il menu a tendina **Libro** in alto ne sceglie uno.

### Modifica da tastiera

Titoli e sinossi si modificano sul posto. Un file di capitolo si rinomina con il rinomina di Obsidian, così i collegamenti continuano a funzionare.

- **Invio** aggiunge un capitolo, o un appunto di scena quando sei dentro un appunto di scena.
- **Tab** trasforma un capitolo vuoto in un appunto di scena del capitolo precedente. Un capitolo con testo o appunti di scena non viene mai trasformato in appunto.
- **Tab** in un appunto di scena apre la nota nel suo editor con il cursore sotto quell'appunto: sulla prima riga di prosa oppure, se l'appunto non ha ancora prosa, sulla riga vuota subito dopo (aggiunta solo se non ce n'è già). Nient'altro cambia.
- **Maiusc+Tab** trasforma un appunto di scena non scritto in un nuovo capitolo. Un appunto di scena che ha già prosa resta.
- **Backspace** su una riga vuota la rimuove. Un capitolo con testo o appunti di scena si elimina solo dal suo menu, dopo una domanda, e va nel cestino.
- **Trascina** i numeri per riordinare i capitoli. I file vengono rinumerati per te. **Renumera i capitoli di questo libro** fa la stessa rinumerazione senza trascinare.

Su un telefono, il pulsante **⋯** di ogni riga contiene le stesse azioni: apri, sposta in alto e in basso, aggiungi un appunto di scena, trasformalo in appunto di scena o in capitolo, elimina.

### Appunti di scena

Un appunto di scena è una nota su una riga su una scena. Nel capitolo è un commento su una riga sua:

```
%% beat: The letters in the tin box %%
```

Un appunto di scena conta come **scritto** quando dopo di lui c'è prosa prima dell'appunto successivo, di uno stacco di scena o della fine del file. Fino ad allora resta attenuato nella scaletta. Poi riceve un segno di spunta. L'appunto di scena resta nel file: funziona come un'intestazione di scena invisibile.

Esegui **Aggiungi un appunto di scena a questo capitolo** (nell'editor di un capitolo) per aggiungerne uno. Nella scaletta, fai clic sulla lettera di un appunto di scena per andarci. Il menu di un appunto di scena ha **Rimuovi appunto di scena (conserva la prosa)**.

Fuori da un libro, il pannello mostra gli appunti di scena della nota in cui sei (un racconto, un saggio), con la sua lunghezza rispetto all'obiettivo o al limite. Una nota senza appunti di scena offre **Aggiungi il primo appunto**.

### Appunti di scena fantasma

In Live Preview ogni appunto di scena compare dentro il capitolo come un'etichetta sbiadita («Appunto di scena b · dalla scaletta») sopra il punto in cui va la scena. Metti il cursore sulla riga per vedere il testo grezzo. Li disattivi con **Appunti di scena fantasma** nella sezione Scaletta delle impostazioni.

### Vedi il libro come una lavagna

**Apri scaletta come lavagna** (un comando e un pulsante nella scaletta) scrive un file Canvas con una card per capitolo, colorata per stato. Se esiste già un file con quel nome e non l'ha creato Escrita, prima di sostituirlo chiede conferma.

### Impostazioni per i capitoli

In Impostazioni › Escrita › Libri:

- **Nome cartella capitoli.** Una nota è un libro quando accanto ha una cartella omonima che contiene questa sottocartella.
- **Modello capitolo.** Una nota usata come testo iniziale dei capitoli nuovi. `{{title}}`, `{{date}}` (YYYY-MM-DD) e `{{time}}` (HH:mm) vengono compilati. Vuoto significa un capitolo vuoto.
- **Cifre del numero di capitolo.** Il numero minimo di cifre nei nomi dei file di capitolo (`01 Arrival.md`).
- **Capitoli senza numero.** Titoli che non ricevono mai un numero nella scaletta e nell'esportazione, come Prologo, Interludio, Epilogo. Numera ogni file come di consueto; un capitolo il cui titolo è nell'elenco non viene contato.
- **Proprietà stato e sinossi.** Le proprietà lette da ogni capitolo: lo stato dice in che fase è un'opera (le fasi sono in [Monitoraggio](tracking.md)) e la sinossi compare nella scaletta.

## Di chi è la storia di un capitolo: il punto di vista

Aggiungi a un capitolo una proprietà `pov`. Può essere un collegamento a un personaggio o testo semplice:

```
pov: "[[Maria]]"
```

oppure

```
pov: João
```

Il nome della proprietà è un'impostazione (**Proprietà del punto di vista**, in Proprietà e cartelle). Usa il nome che preferisci, per esempio `narratore`; `pov` è il predefinito.

Nella scaletta ogni riga di capitolo ha una **striscia di colore** sul bordo. Due capitoli con lo stesso punto di vista hanno lo stesso colore. Escrita sceglie il colore per te fra otto (rosso, arancione, giallo, verde, ciano, blu, viola, rosa) e lo ricorda, così resta lo stesso dopo un riavvio.

- **Il collegamento e il testo sono lo stesso personaggio.** Un collegamento `[[Maria]]` e un collegamento alla stessa nota con un altro nome sono un punto di vista. Il testo semplice corrisponde ignorando maiuscole e accenti: *João* e *joao* sono la stessa persona. Se il testo è il nome o un alias di una scheda del tuo universo, Escrita lo tratta come quella scheda.
- **Cambia colore.** Fai clic sulla pastiglia del punto di vista nell'intestazione e scegli **Cor di Maria**, poi prendine uno. Resta.
- **Apri la scheda.** Lo stesso menu ha **Apri la scheda**, quando il punto di vista è una nota.
- **Rinomina il personaggio.** Se rinomini la nota di Maria, il colore la segue.

## Colore per stato o per punto di vista

In cima alla scaletta, **Colora per** alterna fra **Stato** e **Punto di vista**. In modalità Stato le strisce seguono i colori delle tue fasi (bozza, revisione e così via, dalle impostazioni). In modalità Punto di vista seguono i punti di vista.

La **sinossi** accanto conta i capitoli per fase, usando le tue parole per le fasi: «1 bozza · 2 revisione». Un capitolo con uno stato che non è una fase conta sotto quella parola. Un capitolo senza stato mostra «senza stato».

## Filtra la scaletta

Sotto l'alternanza ci sono le pastiglie per ogni fase e ogni punto di vista. Fai clic su una per vedere solo quei capitoli. Fai clic su più pastiglie in fila per allargare il filtro: vedi i capitoli che corrispondono a qualcuna di esse. Le pastiglie di fase e quelle di punto di vista si restringono a vicenda: vedi i capitoli che corrispondono a entrambe.

Quando un filtro è attivo, l'intestazione dice **Visualizzati 2 di 5 · trascinamento e rinumerazione sospesi**. Fai clic su **Rimuovi** per vedere di nuovo tutti i capitoli.

Mentre un filtro è attivo, **il trascinamento e «Renumera i capitoli» sono sospesi**. Riordinare un elenco parziale potrebbe rinumerare il libro in modo sbagliato, ed Escrita non rischia mai i tuoi capitoli. Togli il filtro per riordinare. Se le pastiglie sono molte, la riga ne mostra poche e un pulsante **+3**; **meno** le richiude.

## Un obiettivo per ogni capitolo

Un capitolo può avere il suo `target`, `limit`, `unit` e `deadline`, come un racconto. Quando un capitolo ha un obiettivo, una sottile **barra** sotto il suo titolo mostra quanto è andato avanti, nell'unità del capitolo stesso. La barra usa gli stessi colori delle barre nella scheda di avanzamento.

Puoi anche fissare un **valore predefinito** per tutto il libro. Aggiungi `chapterTarget` alla nota del libro:

```
chapterTarget: 3000
```

Ora ogni capitolo senza un obiettivo proprio ha una barra rispetto a 3.000. Il nome della proprietà è un'impostazione (**Proprietà obiettivo del capitolo**, in Proprietà e cartelle). Se svuoti quell'impostazione, il libro non ha un valore predefinito.

### La regola: una risposta ovunque

Escrita calcola una volta sola l'obiettivo di ogni capitolo, e la scaletta, l'esplora file e gli obiettivi (la barra di stato e i conteggi che disegna) usano tutti quella risposta. Così un capitolo non mostra mai 3.000 in un punto e niente in un altro. La regola, campo per campo:

- **Il capitolo vince.** Un capitolo con `target: 1500` viene misurato rispetto a 1.500. Un capitolo senza un obiettivo proprio prende il `chapterTarget` del suo libro. L'etichetta della barra dice «obiettivo del capitolo» quando l'obiettivo proprio del capitolo vince sul valore predefinito del libro.
- **Si eredita solo l'obiettivo.** `limit` e `deadline` di un capitolo restano suoi. Il valore predefinito di un libro non dà mai a un capitolo un limite o una scadenza.
- **L'unità.** L'`unit` proprio di un capitolo vince. Senza (un `unit` vuoto conta come nessuno), si usa l'`unit` della nota del libro e, senza quello, le parole. Quindi `unit: characters` sulla nota del libro conta tutti i suoi capitoli in caratteri, e un capitolo può comunque scegliere la sua.
- **Ereditano solo i capitoli.** Un racconto o un saggio fuori da un libro non ha un libro sopra, quindi non prende niente. La nota del libro usa il suo `goal` (in Obiettivi, qui sotto), non `chapterTarget`.
- **Nessun obiettivo, nessuna barra.** Un libro senza `chapterTarget` e con capitoli senza obiettivo non mostra barre né obiettivo nell'esplora file o nella barra di stato.
- **L'esplora file e la barra di stato.** Con **Mostra l'obiettivo accanto al conteggio**, un capitolo che prende il valore predefinito del suo libro mostra `2.100 / 3.000` nell'esplora file, e la barra di stato mostra lo stesso mentre ci scrivi.

## Leggi il libro

Per leggere un libro come farà un lettore, apri un capitolo qualsiasi o la nota del libro ed esegui **Leggi il libro**. Puoi anche premere **Leggi il libro** nell'intestazione della scaletta. Si apre una scheda con tutti i capitoli in ordine, uno dopo l'altro.

- **Sembra l'esportazione.** Commenti, appunti di scena e segnaposto sono nascosti, come in un manoscritto. Un capitolo escluso con `compile: false` non viene mostrato. Le intestazioni dei capitoli sono quelle che l'esportazione stamperebbe.
- **È in sola lettura.** Non puoi cambiare niente in questa scheda. Fai clic su un paragrafo e il capitolo si apre in una nuova scheda a quella riga, pronto da modificare.
- **È veloce su un libro lungo.** I capitoli vengono disegnati mentre li scorri.
- **Ricorda dove ti sei fermato.** Chiudi la scheda e la riapri: sei allo stesso punto. Segue il capitolo se lo rinomini o lo sposti. Se il capitolo viene eliminato, riparti dall'inizio.
- **Un libro senza capitoli** dice «Questo libro non contiene ancora capitoli da leggere», con un pulsante **Crea il primo capitolo**. Nella scheda di lettura, **Apri la scaletta** torna alla scaletta.

Lo attivi e lo disattivi con la scaletta (Funzionalità › Scaletta e appunti di scena fantasma).

## Leggi questa nota

Un racconto o un saggio si legge allo stesso modo. Apri la nota ed esegui **Leggi questa nota**. Si apre una scheda con la nota come la vedrà un lettore, senza l'editor.

- **Dove il comando è disponibile.** Su una nota Markdown che non è in un libro, e che non è una sceneggiatura, un'istantanea, un'esportazione o un invio. Un capitolo o una nota di libro ha invece **Leggi il libro**. Se il comando manca, la nota è una di queste, oppure Scaletta e appunti di scena fantasma è disattivata.
- **Il pulsante nella scaletta.** La scaletta di una nota singola ha una piccola icona di libro, **Leggi questa nota**, accanto al suo titolo. Non compare per una sceneggiatura.
- **Una raccolta.** Su una nota di raccolta (quella con l'elenco `contents`) lo stesso comando legge i suoi racconti in ordine, ognuno sotto il suo titolo come li stampa l'esportazione della raccolta. La barra in alto dice quanti racconti sono.
- **Sembra l'esportazione ed è in sola lettura.** Commenti, appunti di scena e segnaposto sono nascosti. Fai clic su un paragrafo e la nota si apre in una nuova scheda a quella riga.
- **Ricorda dove ti sei fermato**, come il lettore del libro, e segue un rinomina o uno spostamento.
- **Si aggiorna mentre editi.** Se i metadati non sono pronti quando la scheda si apre, o se rinomini un racconto in una raccolta, la scheda si ridisegna da sola e resta al tuo posto.
- **Le note vuote** dicono «Questa nota non contiene ancora testo da leggere.» Una raccolta vuota dice «Questa raccolta non contiene ancora note da leggere.»

Appartiene allo stesso interruttore di **Leggi il libro** (Funzionalità › Scaletta e appunti di scena fantasma).

## Imposta un obiettivo e guarda i progressi

*Funzionalità › Obiettivi e sprint.*

Escrita conta le parole che scrivi nella nota attiva, dentro le cartelle che monitora. Non conta ciò che incolli, importi o sincronizzi: una singola variazione che aggiunge o toglie più parole di una soglia che scegli viene ignorata. Mentre un commento `%%` è aperto (hai scritto `%%` e non ancora il `%%` che lo chiude), le parole sotto non contano come cancellate e poi aggiunte: quello che scrivi sopra conta man mano, quello che finisce dopo il `%%` di chiusura conta quando lo scrivi, e il testo dentro il commento non conta mai. Le note tenute sotto un `%%` che non chiude mai, alla fine di una nota, non fermano il conteggio nemmeno. Le parole scritte sotto un commento aperto compaiono tutte insieme quando lo chiudi, quindi se sono più della soglia che hai scelto anche quella variazione viene ignorata. Nemmeno le parole che cancelli revisionando sono perdute: la finestra di avanzamento mostra «parole tagliate in revisione» accanto a quello che hai aggiunto.

- **Un obiettivo giornaliero** per tutta la tua scrittura: **Obiettivo giornaliero di parole**.
- **Un obiettivo e una scadenza per ogni libro.** Mettili nelle proprietà della nota del libro, come `goal` e `deadline`. Puoi impostarli anche nella finestra di avanzamento.
- **Una giornata che finisce tardi.** Le parole scritte dopo la mezzanotte possono contare verso il giorno prima, fino a un'ora che scegli: **La giornata di scrittura termina alle**.

```
goal: 80000
deadline: 2027-03-01
```

Scrivi gli importi come `80000`, oppure tra apici se hanno separatori (`"80.000"`). Senza apici, `80.000` è il numero decimale 80.

### La finestra di avanzamento

Esegui **Apri avanzamento**, o fai clic sul contatore nella barra di stato. La finestra mostra:

- **Oggi**: le tue parole rispetto all'obiettivo giornaliero e quante ne hai tagliate revisionando.
- **Libro**: il totale del libro rispetto al suo obiettivo, con i capitoli contati.
- **Serie**: i giorni di fila in cui hai scritto (i giorni di riposo non la interrompono). Conta sempre tutta la tua scrittura, anche quando la finestra è aperta su un libro o un testo.
- **Questa settimana**: la tua media giornaliera.
- **Quest'opera**: per un racconto o un saggio, la sua lunghezza rispetto all'obiettivo o al limite.

Sotto le schede c'è un grafico di 30 giorni con le parole al giorno e il totale progressivo del libro. Aperto su un libro o un testo, le barre sono le parole di quel libro o testo e non sono colorate per l'obiettivo giornaliero. Sotto c'è il **ritmo**: le parole al giorno che ti servono per rispettare la scadenza e la data in cui finisci al tuo ritmo settimanale. Il ritmo conta solo i giorni in cui scrivi. Se la scadenza è passata, o se non hai aggiunto niente per una settimana, lo dice invece di indovinare.

Aperta da un capitolo o da una nota di libro, la finestra mostra il libro. Aperta da un racconto o da un saggio con un obiettivo, un limite o una scadenza, mostra quel testo.

### La barra di stato

La barra di stato mostra le parole del capitolo corrente e del libro, quelle di oggi rispetto al tuo obiettivo e la tua serie. Con del testo selezionato mostra il conteggio della selezione. Fai clic per aprire la finestra di avanzamento. La disattivi con **Mostra avanzamento nella barra di stato**.

### Sprint

Uno sprint è una raffica a tempo con un obiettivo di parole. Esegui **Avvia uno sprint** per avviarne uno con la durata e l'obiettito predefiniti. La barra di stato mostra il tempo rimasto e le parole finora, con un pulsante **interrompi**. **Interrompi lo sprint** lo termina prima. Quando raggiungi l'obiettivo ricevi un avviso, e quando il tempo finisce vedi le parole, i minuti e il ritmo orario. Uno sprint non viene salvato se chiudi Obsidian. Puoi avviarne uno anche dalla finestra di avanzamento, con la sua durata e il suo obiettivo.

### Scrivere su più dispositivi

Non c'è nulla da configurare. Se scrivi su un computer e su un telefono, la serie, le parole di oggi e i grafici sommano le parole di ogni dispositivo. Ogni dispositivo tiene il proprio registro nel `data.json` del plugin e Escrita li somma. Il file viene riletto quando cambia, quando torni alla finestra e ogni minuto.

La sincronizzazione deve portare `.obsidian/plugins/escrita/data.json`:

- **Obsidian Sync**: attiva **Installed community plugins** in Impostazioni › Sync.
- **Git**: committa `data.json` e tienilo fuori da `.gitignore`.
- **Syncthing, Dropbox, OneDrive o iCloud**: includi la cartella `.obsidian`.
- **Remotely Save o Self-hosted LiveSync**: attiva la loro opzione per la cartella di configurazione o per i file nascosti.

Uno strumento che salta `.obsidian` tiene una serie separata per ogni dispositivo.

### Giorni di riposo

Scegli i giorni della settimana di riposo e le date specifiche di riposo. Un giorno di riposo non interrompe mai la serie, e il ritmo conta solo i giorni in cui scrivi. Scrivere in un giorno di riposo conta comunque.

### Impostazioni per gli obiettivi

In Impostazioni › Escrita › Obiettivi: **Obiettivo giornaliero di parole**, **La giornata di scrittura termina alle**, **Cartelle da monitorare** (una per riga; vuota monitora tutto il vault), **Cartelle da ignorare**, **Ignora variazioni superiori a**, **Sprint predefinito** (minuti, poi parole obiettivo), **Mostra avanzamento nella barra di stato**, **Giorni settimanali di riposo** e **Date di riposo** (una per riga, come YYYY-MM-DD). **Proprietà obiettivo libro** e le quattro proprietà dei testi qui sotto stanno in Proprietà e cartelle.

## Dai un obiettivo a un testo: racconto o saggio

Qualsiasi nota può avere il suo obiettivo di lunghezza, non solo i libri. Nelle sue proprietà imposta:

```
target: 5000
limit: 6000
unit: words
deadline: 2026-12-01
```

- `target` è la lunghezza che vuoi raggiungere. `limit` è un massimo rigido, come quello di un concorso.
- `unit` è `words`, `characters` (con gli spazi) o `characters-no-spaces`. Una nota con solo `unit: characters` viene comunque contata in caratteri.
- `deadline` è una data, YYYY-MM-DD, oppure un mese, MM/YYYY o YYYY-MM, che vuol dire l'ultimo giorno di quel mese (`12/2026` è il 31 dicembre 2026). Una data con il giorno prima, come `05/12/2026`, non viene letta: significa giorni diversi in paesi diversi. Il `deadline` di un libro funziona allo stesso modo.

I caratteri sono contati sul testo che vede un lettore: niente proprietà, commenti, codice o segni di formattazione, e una serie di spazi conta come uno. Una lettera con accento o un trattino lungo è un carattere. La lunghezza della nota compare nella barra di stato e nella finestra di avanzamento, e accanto al suo nome nell'esplora file. Una nota vicina o oltre il suo limite viene segnata.

I nomi delle proprietà sono impostazioni in Proprietà e cartelle: **Proprietà obiettivo**, **Proprietà limite**, **Proprietà unità**, **Proprietà scadenza** e **Proprietà obiettivo libro**. Scrivi gli importi come `15000`, oppure tra apici se hanno separatori (`"15.000"`).

## Lascia un appunto per dopo: i segnaposto

*Funzionalità › Segnaposto.*

Quando non sai un dettaglio, non fermarti. Segna il punto e continua a scrivere:

```
%% XXX: check if the cellar has a window %%
```

Esegui **Inserisci segnaposto** per aggiungere il marcatore dove sei. Puoi assegnargli una scorciatoia nelle impostazioni di Obsidian (Escrita non ne definisce nessuna), o aggiungerlo alla barra degli strumenti mobile.

- **Nell'editor** un segnaposto compare come una piccola pastiglia rossa. In Live Preview, con il cursore altrove, il `%% XXX:` e il `%%` sono nascosti e il marcatore compare come etichetta. Metti il cursore su di esso per vedere il testo grezzo.
- **Nell'esplora file** una nota con segnaposto riceve un pallino, e nella scaletta un capitolo riceve un badge con il conteggio.
- **Segnaposto successivo in questa nota** e **Segnaposto precedente in questa nota** ci passano uno dopo l'altro.
- **Apri il pannello dei segnaposto** apre il pannello **Segnaposto**. Li elenca per **Questo libro** o **Tutte le note**. Fai clic su uno per andarci. Il pulsante che lo risolve toglie il marcatore dalla nota, dopo che hai compilato la risposta.
- **Fermano la pubblicazione.** Il controllo di pubblicazione si ferma su un segnaposto rimasto in una nota (vedi [Pubblicazione](publishing.md)).

Impostazioni, nella sezione Segnaposto: **Marcatore segnaposto** (la parola, `XXX` per impostazione predefinita) e **Contrassegna i file con segnaposto nell'esplora file**.

## Scrivi senza fermarti: flusso di Invio e tipografia

*Funzionalità › Flusso di Invio e tipografia intelligente.*

### Invio, Invio, Invio

È disattivato per impostazione predefinita. Attiva **Invio, Invio, Invio** nella sezione Editor. Poi, in un capitolo o in un'altra nota monitorata, premere Invio su una riga vuota oltre il distacco normale fra paragrafi crea uno **stacco di scena**:

```
the last line of the scene

---

the first line of the next
```

Che cosa significa «distacco normale» è l'impostazione **I paragrafi sono separati da**: **Una riga vuota (Markdown standard)** (quindi premi Invio tre volte dopo l'ultima riga) oppure **Un singolo ritorno a capo** (due volte). In un capitolo, un altro Invio dopo uno stacco di scena alla fine della nota crea il **capitolo successivo**: Escrita lo crea dopo quello corrente, intitolato «Senza titolo», e lo apre al posto di questa scheda. Un racconto riceve solo stacchi di scena. Nelle proprietà, nel codice o nei commenti non succede niente.

**Inserisci stacco di scena** mette uno stacco al cursore con le righe vuote intorno già al posto giusto. Si rifiuta di metterne uno nelle proprietà.

### Tipografia intelligente

È attiva per impostazione predefinita (**Tipografia intelligente**). Mentre scrivi:

- `--` dopo una parola diventa —.
- `--` a inizio riga diventa — per i dialoghi (**Trattino di dialogo**).
- `...` diventa …
- Le virgolette dritte diventano tipografiche secondo il tuo stile (**Virgolette**): “…” ‘…’, «…» ‹…›, „…“ ‚…‘, oppure **Lascia le virgolette inalterate**. L'apostrofo diventa ’.

Premi Backspace subito dopo una sostituzione per tornare a quello che avevi scritto. Una barra rovesciata lascia com'è il carattere successivo. Nelle proprietà, nel codice e nella matematica non cambia niente. **Dove applicare la tipografia intelligente** è **In ogni nota** (il valore predefinito) oppure **Solo nei capitoli dei libri**. Un'installazione precedente alla 1.2.1 mantiene la scelta che aveva.

Le impostazioni sono nella sezione Editor: **Invio, Invio, Invio**, **I paragrafi sono separati da**, **Tipografia intelligente**, **Dove applicare la tipografia intelligente**, **Virgolette** e **Trattino di dialogo**. Le virgolette e lo stile del paragrafo sono condivisi con il focus sui dialoghi e con la lente di revisione, quindi sono visibili mentre una di queste è attiva.

## Leggi solo i dialoghi: il focus sui dialoghi

*Funzionalità › Focus sui dialoghi.*

**Attiva/disattiva focus sui dialoghi** attenua tutto nella nota tranne i dialoghi, così leggi le battute di una scena da sole. Sono dialoghi:

- una riga che comincia con un trattino (—, – o ―). I trattini spaziati dentro il paragrafo passano alla narrazione e tornano: `— Vem cá — disse ela. — Agora.`
- tutto ciò che è fra virgolette doppie del tuo stile di virgolette, e le virgolette dritte `"`.

Una riga spezzata a capo dentro un paragrafo resta dialogo. Il codice, le proprietà e i commenti non sono mai dialoghi. Funziona in Live Preview e in modalità Sorgente, non nella vista di lettura, e resta attivo per quella nota finché non lo disattivi o riavvii Obsidian. La sua unica impostazione è **Virgolette**, condivisa con la tipografia intelligente. La lente di revisione mostra la quota di dialogo dello stesso testo (vedi [Revisione](revision.md)).

## Sposta un paragrafo o una scena

*Funzionalità › Sposta un paragrafo o una scena.*

Quattro comandi scambiano il paragrafo, o la scena fra stacchi `---`, sotto il tuo cursore con il vicino: **Sposta paragrafo in alto**, **Sposta paragrafo in basso**, **Sposta scena in alto** e **Sposta scena in basso**. Non hanno scorciatoie predefinite; assegna quelli che vuoi nelle impostazioni di Obsidian.

- **Un annullamento.** Lo spostamento completo è una variazione sola.
- **Alcune cose restano al loro posto.** Appunti di scena, commenti, blocchi di codice e di matematica, e le proprietà non si spostano. Un paragrafo ne scavalca uno come se fosse un vicino.
- **Niente si rompe.** Uno spostamento che cambierebbe il modo in cui si legge la nota viene rifiutato, e un avviso lo dice. Un paragrafo al bordo della nota non si sposta.

Funzionano nell'editor, in Live Preview o in modalità Sorgente.

## Inserisci da un modello

*Funzionalità › Inserisci da un modello.*

Imposta **Cartella dei modelli** (in Libri), poi esegui **Inserisci da un modello**. Elenca le note di quella cartella, con il percorso sotto il nome. Il modello che scegli viene inserito al cursore, o alla fine della selezione.

- `{{title}}`, `{{date}}` (YYYY-MM-DD) e `{{time}}` (HH:mm) vengono compilati.
- Le proprietà del modello vengono aggiunte alla tua nota solo dove non le ha già. Niente viene sovrascritto.
- Va tutto dentro come una variazione sola, così un annullamento lo toglie.
- Gli appunti di scena e i segnaposto di un modello funzionano come di solito una volta inseriti.

Per iniziare invece una nota nuova da un modello, vedi [Iniziare un'opera](#iniziare-unopera).

Senza una cartella dei modelli impostata, il comando lo dice e propone di aprire le impostazioni. Se la nota cambia mentre il modello si carica, non viene inserito niente. La stessa cartella contiene i modelli che usa l'universo (vedi [L'universo narrativo](the-world.md)).

## Controllo ortografico su richiesta

*Funzionalità › Controllo ortografico su richiesta.*

**Attiva/disattiva controllo ortografico** accende e spegne le sottolineature di Obsidian. Nascondile mentre scrivi e accendile quando revisioni.

## Vedi i conteggi nell'esplora file

*Funzionalità › Conteggio parole nell'esplora file.*

Le note monitorate e i capitoli mostrano la loro lunghezza accanto al nome, nell'unità della nota stessa (parole, o caratteri per una nota con `unit: characters`). La nota di un libro, la sua cartella e la cartella dei capitoli mostrano il totale del libro. Oltre 10.000 il numero viene abbreviato (`12,3k`, o `12,3 mil` in portoghese), e il conteggio completo è nella descrizione.

- **Un obiettivo accanto al conteggio.** Con **Mostra l'obiettivo accanto al conteggio**, una nota con un obiettivo o un limite mostra `4.210 / 5.000`. Un capitolo mostra l'obiettivo effettivo, così anche un capitolo che prende il valore predefinito del suo libro lo mostra.
- **Totali delle cartelle.** Con **Mostra totali delle cartelle**, le tue altre cartelle mostrano le parole delle note monitorate dentro di esse. I libri mostrano sempre il loro totale.
- **Un limite.** Una nota vicina o oltre il suo limite viene segnata.
- **Il pallino del segnaposto** sta accanto al nome.

Le impostazioni sono nella sezione Obiettivi. Le note monitorate dipendono da **Cartelle da monitorare** e **Cartelle da ignorare**.

## Quando qualcosa sembra sbagliato

| Vedi | Perché | Cosa fare |
|---|---|---|
| Nessuna striscia su un capitolo | Non ha la proprietà `pov`, o il nome nell'impostazione è diverso | Aggiungi `pov`, o cambia l'impostazione |
| Due strisce di colori diversi per un personaggio | Il testo e il collegamento lo scrivono in modo diverso | Usa un solo collegamento, o dai alla scheda un alias che corrisponda al testo |
| Trascinare non funziona | C'è un filtro attivo | Fai clic su **Rimuovi** |
| Un capitolo non ha barra | Non ha un obiettivo proprio e il libro non ha `chapterTarget` | Aggiungi l'uno o l'altro |
| La barra usa l'unità sbagliata | L'`unit` del capitolo o del libro lo dice | Cambia o togli la proprietà |
| Un capitolo non mostra l'obiettivo nell'esplora file | Il libro non ha `chapterTarget`, o l'impostazione è vuota | Aggiungi `chapterTarget` alla nota del libro |
| Invio non crea uno stacco di scena | **Invio, Invio, Invio** è disattivato, la nota non è monitorata, o sei nelle proprietà, nel codice o in un commento | Attivalo, o controlla dove ti trovi |
| Le virgolette non diventano tipografiche | **Virgolette** è su «Lascia le virgolette inalterate», o la nota non è un capitolo | Cambia l'impostazione, o usa **In ogni nota** |
| Le mie parole non sono state contate | La nota è fuori dalle **Cartelle da monitorare**, o la variazione era più grande di **Ignora variazioni superiori a** | Controlla le cartelle e la soglia |
| Uno spostamento non ha fatto niente | Il cursore è in un appunto di scena, un commento, il codice o la matematica, oppure la nota è al suo bordo | Metti il cursore in un paragrafo |
