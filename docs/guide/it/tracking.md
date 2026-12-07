# Monitoraggio

Questa pagina riguarda il sapere a che punto è ogni pezzo di scrittura e come tornarci. Copre le fasi che un'opera attraversa, l'istantanea che Escrita prende quando un'opera cambia fase, la nota iniziale con il suo blocco opere, come Escrita ricorda dove ti sei fermato e la modalità scrittura, che nasconde tutto tranne la nota.

Altre pagine: [Primi passi](getting-started.md), [Scrittura](writing.md), [Revisione](revision.md), [Pubblicazione](publishing.md), [Sceneggiature](screenplays.md), [L'universo narrativo](the-world.md) e [Funzionalità e impostazioni](features-and-settings.md).

## Dire in che fase è un'opera: fasi e parole di stato

Un'opera attraversa cinque **fasi**: idea, bozza, revisione, pronto e pubblicato. Non impari parole nuove per esse. Corrispondi ogni fase alle parole che usi già nella proprietà `status`, e Escrita legge la fase dalla parola.

Un'**opera** è un libro, oppure una nota monitorata, il cui `status` è una delle tue parole di fase. I capitoli non sono opere. Una nota senza stato non è un'opera. Una nota il cui stato non è una delle tue parole di fase (per esempio `paused`) non è un'opera nemmeno; il blocco opere la conta solo come «senza fase».

In Impostazioni › Escrita, **Fasi** ha una riga per fase, **Parole per Idea**, **Parole per Bozza** e così via. Scrivi le tue parole separate da virgole. La prima parola è quella che Escrita scrive (quando pubblichi, o quando una nota nuova nasce come bozza); anche le altre contano. Le parole corrispondono ignorando le maiuscole. I valori predefiniti sono `idea`, `draft`, `revision`, `ready` e `published`. Un racconto scritto in italiano può usare `idea`, `bozza`, `revisione`, `pronto` e `pubblicato`.

- **Una parola in due fasi.** Se scrivi la stessa parola sotto due fasi, vince la prima, e le impostazioni te lo dicono.
- **Un colore per ogni fase.** Ogni riga ha **Colore per Bozza** e così via, e **Rimuovi il colore** la svuota. I colori compaiono sui pallini dei capitoli e sulle pastiglie delle fasi nella scaletta, e come legenda sulla riga dei conteggi del blocco opere.
- **Altri colori di stato.** Anche gli stati che non sono una fase, come `paused` su un capitolo, possono avere un colore. In **Altri colori di stato**, scrivi uno per riga come `parola: colore`, per esempio `paused: #6e6b66`.
- **La proprietà.** Il nome della proprietà di stato (predefinito `status`) è un'impostazione in Proprietà e cartelle, **Proprietà stato e sinossi**.

### Le note nuove iniziano come bozza

Con **Le nuove note iniziano come bozza** attivo (lo è per impostazione predefinita), un libro o un capitolo nuovo, e una nota che crei in una cartella monitorata (dal *Nuova nota* di Obsidian o da un modello), ricevono la tua prima parola di bozza come `status`, a meno che ne abbiano già una. Escrita aspetta un momento dopo la creazione della nota, così lo stato di un modello vince. I modelli, le schede dell'universo e le note di Escrita (nota iniziale, liste di parole, nota dell'universo) restano come sono. Solo le proprietà cambiano.

## Conserva una versione a ogni fase: l'istantanea di fase

Quando cambi lo stato di un'opera verso un'altra fase, Escrita prende un'istantanea con il nome del cambiamento, nelle tue parole, per esempio «bozza → revisione». Aspetta che lo stato smetta di cambiare per qualche secondo, così una correzione veloce di un refuso non ne genera due. Per un libro salva la nota del libro e ogni capitolo.

- **Le istantanee di fase non vengono mai potate.** Sono il tuo registro di come l'opera appariva a ogni svolta. Compaiono come **Cambio di fase** nell'elenco delle istantanee (**Apri istantanee**).
- **Solo mentre Obsidian è aperto.** Uno stato che cambi a Obsidian chiuso non viene istantaneato.
- **Richiede le Istantanee.** L'interruttore è **Istantanea a ogni fase**, in Funzionalità, gruppo Scrivania. Mentre Istantanee è disattivato è grigio e non fa nulla; funziona di nuovo quando riattivi Istantanee. Vedi [Funzionalità e impostazioni](features-and-settings.md).

## Parti da una nota: la nota iniziale

La nota iniziale è una nota tua, con un blocco che disegna Escrita. Risponde a «che cosa scrivo oggi?». Aggiungi questo a una nota qualsiasi:

````
```escrita-works
```
````

Poi imposta quella nota come **Nota iniziale** in Impostazioni › Escrita (la sezione Nota iniziale), oppure esegui **Apri la nota iniziale**, che propone di crearla per te.

Escrita disegna il blocco e non ci scrive mai dentro. Mostra:

- **Scrittura**: le tue opere nella fase di bozza.
- **Revisione**: le tue opere nella fase di revisione.
- **Una riga di conteggi** per il resto, con un pallino colorato per fase: idee, pronte, in attesa (quando Invii editoriali è attivo) e pubblicate, più le opere senza fase. Fai clic su un conteggio per aprire le opere sotto; fai clic di nuovo per richiuderle.

Ogni opera è una riga con il titolo e un dato: la sua lunghezza rispetto all'obiettivo o al limite, la scadenza, oppure, per un libro, quanti capitoli sono pronti. Le opere che hai modificato per ultime vengono per prime.

Per vedere solo alcune opere, aggiungi righe `folder:` dentro il blocco:

````
```escrita-works
folder: Racconti
folder: Testi
```
````

Qualsiasi altra riga viene ignorata. Una cartella che non esiste viene segnalata nel blocco.

### Apri la nota iniziale

**Apri la nota iniziale** apre la nota. Se non ne hai impostata una, Escrita adotta una `Home.md`, `Início.md`, `Inicio.md` o `Inizio.md` già presente, e non la sovrascrive. Se non c'è nessuna, prima chiede, poi crea la nota con un blocco opere vuoto (`Home.md` in inglese, `Início.md` in portoghese, `Inizio.md` in italiano). La configurazione trova la stessa nota. Se la nota che hai impostato non esiste, chiede prima di crearla. Rinominare o spostare la nota iniziale aggiorna l'impostazione.

Il comando non ha scorciatoie predefinite. Puoi dargliene una in Impostazioni › Tasti di scelta rapida.

### Apri all'avvio

**Apri all'avvio**, accanto all'impostazione della nota iniziale, apre la nota iniziale nella scheda attiva quando Obsidian si avvia, al posto della scheda che Obsidian ripristina. È disattivato per impostazione predefinita. Agisce solo all'avvio di Obsidian: attivare Escrita a metà di una sessione non scambia mai la scheda in cui sei.

## Torna dove ti sei fermato: l'ultima posizione

Fai clic su un'opera nel blocco opere e si apre dove ti sei fermato:

- **Una nota** si apre nel punto che hai modificato per ultimo. Se non esiste, si apre al suo primo appunto di scena non scritto e, senza appunti, alla sua fine.
- **Un libro** si apre nel capitolo che hai modificato per ultimo, nel punto che hai modificato per ultimo. Se non esiste quel capitolo, si apre al primo capitolo con un appunto di scena non scritto, altrimenti all'ultimo capitolo alla sua fine.

Escrita ricorda il punto solo per le opere e per i capitoli di un libro che è un'opera. Tiene il testo intorno al cursore insieme alla posizione, così se hai cambiato la nota da un altro dispositivo o editor trova di nuovo il punto grazie alle parole. Segue la nota se la rinomini o la sposti. Non c'è nulla da configurare e nulla da pulire: il registro è salvato nei dati del plugin, mai nelle tue note.

Con Ctrl-clic (Cmd-clic su un Mac) o con il clic centrale apri un'opera in una nuova scheda. In modalità scrittura un clic apre l'opera nella stessa scheda.

Se disattivi il blocco opere in Funzionalità (**Blocco opere e ultima posizione**), Escrita smette di registrare dove ti sei fermato e il blocco appare come codice semplice. I registri restano e tornano quando riattivi la funzionalità.

## Scrivi solo con la nota: la modalità scrittura

La modalità scrittura nasconde tutto intorno alla nota, così resta solo la pagina.

**Che cosa nasconde.** Le barre laterali destra e sinistra, la barra delle schede, il nastro e la barra di stato. Su un telefono nasconde anche la barra del titolo della nota e quella in basso. Niente viene scritto nel vault e niente nei tuoi file cambia.

**Che cosa resta.**

- **La nota.** La colonna di lettura è quella del tuo tema.
- **Un discreto pulsante «Esci dalla modalità scrittura»** nell'angolo in alto a destra. È sempre visibile, perché su un telefono non c'è il passaggio del mouse.
- **Un piccolo contatore dell'obiettivo**, come «oggi 312 / 500», in fondo allo schermo, quando Obiettivi è attivo e hai un obiettivo giornaliero. È l'unica cosa che Escrita aggiunge. Segue l'attivazione o la disattivazione di Obiettivi e sparisce con essa.

**I comandi.** Due comandi, e la tavolozza offre quello che serve al momento: **Entra in modalità scrittura** quando è disattivata, **Esci dalla modalità scrittura** quando è attiva. La prima volta che entri in una sessione un avviso ti dice come uscire. Non hanno scorciatoie predefinite. Imposta la tua in Impostazioni › Tasti di scelta rapida.

**Uscire.** Il pulsante o il comando. Escrita riapre solo le barre laterali che ha chiuso lui, quindi una barra laterale che avevi già chiuso resta chiusa.

**Apri in modalità scrittura.** L'impostazione **Apri in modalità scrittura**, accanto a **Apri all'avvio**, avvia Obsidian in modalità scrittura. Se anche **Apri all'avvio** è attivo, prima si apre la nota iniziale e poi parte la modalità. Il layout «Modalità scrittura» della configurazione la attiva per te (vedi [Primi passi](getting-started.md)).

**Apri un'opera dalla nota iniziale.** Fai clic su un'opera: si apre nella stessa scheda, dove ti sei fermato, e resti in modalità scrittura.

**Scorrimento a macchina da scrivere.** In modalità scrittura, quando la riga che stai scrivendo arriva a due terzi dell'altezza dell'editor, resta lì e a scorrere è la nota. Una nota breve non si muove mai e nulla viene aggiunto sopra il titolo. Queste azioni riportano la riga lì: digitare, Invio, le frecce, Pagina su e Pagina giù, Ctrl+Home e Ctrl+End, e l'annullamento. Queste lasciano stare la pagina, così puoi guardarti intorno: un clic, la rotella del mouse, seleziona tutto e una selezione con Maiusc. Funziona in Live Preview e in modalità sorgente, solo su desktop.

L'impostazione **Scorrimento a macchina da scrivere in modalità scrittura**, nel gruppo Nota iniziale, ha tre valori:

- **Note monitorate** (il valore predefinito): solo le note che contano per gli obiettivi, cioè quelle nelle cartelle monitorate (ogni nota, se l'elenco è vuoto). Una nota iniziale tenuta fuori da queste non scorre mai.
- **Ogni nota**: qualsiasi nota che apri in modalità scrittura.
- **Disattivato**: nessuno scorrimento.

La modalità scrittura fa parte della funzionalità del blocco opere e non ha un interruttore proprio. Disattivare quella funzionalità mentre la modalità è attiva lascia prima la modalità, così non resta nascosto nulla.

### Accanto a un plugin zen o a un tema

Obsidian non ha una modalità zen propria: ce l'hanno i plugin della comunità, e sono tre: **Zen Mode**, **Ultra Zen Mode** ed **Easy View**. Se vuoi di più (far svanire le altre righe, nascondere più dell'interfaccia), prova uno di questi. La modalità di Escrita resta piccola apposta: si entra senza un secondo plugin, ha il suo scorrimento a macchina da scrivere e solo Escrita ha il contatore dell'obiettivo e «dove ti sei fermato».

Le due possono stare fianco a fianco. Escrita riapre solo quello che ha nascosto lui, così quando esci dalla modalità la sua occultamento resta com'era. Se entrambe hanno nascosto la stessa barra laterale, uscire dalla modalità di Escrita può farla riapparire; esci poi dalla modalità del plugin zen.

Un plugin zen o a macchina da scrivere che scorre anch'esso la nota litiga con Escrita sullo scorrimento. Se vedi la pagina saltare, disattiva uno dei due: imposta **Scorrimento a macchina da scrivere in modalità scrittura** su **Disattivato**, oppure disattiva lo scorrimento dell'altro plugin.

## Impostazioni e comandi di questa pagina

| Dove | Nome | Cosa fa |
|---|---|---|
| Impostazioni › Fasi | Parole per ogni fase, Colore per ogni fase, Altri colori di stato, Le nuove note iniziano come bozza | Corrispondi le tue parole di stato alle fasi |
| Impostazioni › Nota iniziale | Nota iniziale, Apri all'avvio, Apri in modalità scrittura | La nota che contiene il blocco, e che cosa succede all'avvio di Obsidian |
| Impostazioni › Nota iniziale | Scorrimento a macchina da scrivere in modalità scrittura | Tiene la riga che scrivi a due terzi dell'altezza: Note monitorate, Ogni nota o Disattivato |
| Funzionalità › Scrivania | Blocco opere e ultima posizione, Istantanea a ogni fase | Il blocco iniziale e l'istantanea di fase |
| Comandi | Apri la nota iniziale, Entra in modalità scrittura, Esci dalla modalità scrittura | |

## Quando qualcosa sembra sbagliato

| Vedi | Perché | Cosa fare |
|---|---|---|
| Il blocco dice «Nessuna opera» | Nessuna nota o libro ha uno stato che sia una delle tue parole di fase | Imposta uno stato, o cambia le parole sotto Fasi |
| Una nota manca dal blocco | Non è monitorata, non ha stato, o una riga `folder:` la esclude | Controlla la cartella, lo stato e il blocco |
| Una nota è contata «senza fase» | Il suo stato non è una delle tue parole di fase | Aggiungi la parola a una fase |
| Nessuna istantanea dopo un cambio di stato | Le Istantanee sono disattivate, o lo stato è cambiato a Obsidian chiuso | Attiva Istantanee |
| Il blocco appare come codice | Il blocco opere e ultima posizione è disattivato | Attivalo in Funzionalità |
| Nessun contatore dell'obiettivo in modalità scrittura | Obiettivi è disattivato, o non c'è un obiettivo giornaliero | Attiva Obiettivi e imposta un obiettivo |
