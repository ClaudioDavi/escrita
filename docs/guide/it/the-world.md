# L'universo narrativo: l'universo condiviso, «Compare in», i fili narrativi e i modelli

Come usare l'universo (0.6) e che cosa aggiunge la 0.7, e come configurarlo. Il README elenca ogni funzionalità e impostazione; questa guida le attraversa nell'ordine in cui uno scrittore le incontra. Altre pagine: [Funzionalità e impostazioni](features-and-settings.md), [Scrittura](writing.md) e [Sceneggiature](screenplays.md). I nomi sono dati in italiano, con le etichette inglesi tra parentesi dove aiutano.

Tutto ciò che segue è facoltativo. L'universo è disattivato per impostazione predefinita, i fili narrativi e i modelli non fanno niente finché non li usi, e nessuna funzionalità scrive in una nota senza un clic.

## 1. Scegli una modalità

Impostazioni › Escrita › Funzionalità › **Universo condiviso** (Shared universe). Dalla 0.7 la modalità è l'interruttore dell'universo nella pagina Funzionalità, quindi non c'è un'impostazione di modalità separata nella sezione Universo:

| Modalità | Sceglila quando | Dove stanno le schede |
|---|---|---|
| **Disattivato** (predefinito) | Non vuoi tenere traccia di personaggi e luoghi | Da nessuna parte. L'universo non viene caricato: niente pannello, niente comandi dell'universo, niente «Compare in». I fili narrativi funzionano comunque. |
| **Per libro** | Ogni romanzo ha il suo cast | Dentro ogni libro: `<Libro>/Personaggi/`, `<Libro>/Luoghi/`… |
| **Universo** | Le storie condividono personaggi e luoghi | In una cartella condivisa, accanto alla nota dell'universo |

Cambiare modalità non sposta né modifica note. Tornare a Disattivato scarica soltanto la funzionalità e nasconde cose; le tue schede restano nel vault.

## 2. Imposta un universo (modalità universo)

1. **Nota dell'universo** (Universe note): una nota che dà il nome all'universo, per esempio `Universo.md`. La cartella accanto con lo stesso nome (`Universo/`) contiene le schede. Non c'è un'impostazione di cartella separata. Fai clic su **Crea** se la nota non esiste ancora; il pannello dell'universo offre lo stesso pulsante.
2. **Cartelle nell'universo** (Folders in the universe): cartelle le cui opere entrano nell'universo senza bisogno di alcuna proprietà. Una per riga.
3. **Tipi di scheda** (Entry types): cinque tipi fissi (personaggio, luogo, oggetto, gruppo, evento). Per ognuno imposti la parola che scrivi nella proprietà del tipo, la cartella in cui nascono le schede nuove, un modello di nota facoltativo e il nome mostrato nei menu. Puoi rinominare i tipi, ma non aggiungerne o toglierne.
4. **Proprietà della forma** e **Forma per cartella** (Form property, Form by folder): che tipo di opera è una nota (racconto, saggio, romanzo breve, romanzo, poesia, frammento, sceneggiatura), serve a raggruppare la scheda Opere. Dalla 1.1 non stanno nella sezione Universo: hanno un gruppo **Forme** tutto loro, dopo Libri, e funzionano con l'universo disattivato. Vedi la sezione 6.
5. **Parola del filo** e **Parola di chiusura** (Thread word, Closed word): le parole nei marcatori dei fili. Vedi la sezione 7.

### Scegliere le cartelle nell'universo: solo la finzione ambientata nel tuo mondo

Una cartella di questo elenco richiama **ogni opera dentro** nell'universo: qualsiasi nota con uno `status` (una fase nota) conta come opera lì. Metti solo le cartelle in cui le tue storie accadono. Saggi, cronache e diari di solito non ci vanno.

Esempio: con `Racconti`, `Testi` e `Romanzi` elencati, un saggio in `Testi/Notte.md` con `status: bozza` compare nella scheda Opere, anche se non ha proprietà `universe` né di tipo. Il rimedio è elencare solo le cartelle di finzione:

```
Racconti
Romanzi
```

«Forma per cartella» è un'impostazione separata: `Testi: saggio` lì etichetta i saggi come saggi. Non richiama mai una cartella nell'universo.

### Che cosa appartiene a un universo

Una nota appartiene a un universo quando si applica la prima di queste:

0. Ha `universe: false`. Resta fuori, qualunque cosa valga il resto (vedi qui sotto).
1. Ha la sua proprietà `universe` che collega alla nota dell'universo (`universe: "[[Universo]]"`).
2. È un capitolo, o un altro file di un libro, e la nota di quel libro ha la proprietà.
3. È dentro la cartella dell'universo (`Universo/`), o è la nota dell'universo.
4. È dentro una delle cartelle nell'universo.

La proprietà del file vale più di quella del suo libro. Una nota che non corrisponde a nessuna di queste è isolata: non appartiene a nessun universo.

### Tenere fuori una nota: `universe: false`

Supponi che un saggio sia in `Racconti/`, una cartella che hai elencato in «Cartelle nell'universo», ma che non sia ambientato nel tuo mondo. Aggiungi questo alle sue proprietà:

```
universe: false
```

La nota è ora isolata. I suoi nomi non contano come menzioni, il suo testo non alimenta la lente con nomi, e il pulsante **Aggiungi a…** del pannello non compare per lei, perché hai scelto di tenerla fuori. Togli la proprietà e tutto torna, senza riavviare.

- **Ha la precedenza su tutto.** Vince sulla cartella dell'universo, sulla nota dell'universo e sulle cartelle nell'universo.
- **Sulla nota di un libro, copre tutto il libro**: ogni capitolo e ogni altro file di quel libro resta fuori. Un capitolo che imposta il proprio collegamento `universe` resta dentro, perché il collegamento di un file vale più del `false` del suo libro. Un capitolo con il proprio `false` resta fuori anche quando il libro ha un collegamento.
- **È un semplice vero/falso.** L'editor delle proprietà può salvarlo come il testo `"false"`; funziona lo stesso (spazi e maiuscole non contano). Non c'è una parola da tradurre né un'impostazione per questo.
- **Le schede.** Una nota che è una scheda e ha `universe: false` non è una scheda di quell'universo.

### Aggiungere una nota a mano

Apri una nota che è fuori da ogni universo. Il pannello dell'universo mostra **Aggiungi a…**, che imposta la proprietà `universe` su quella nota. Scrive solo quando fai clic.

## 3. Schede: personaggi, luoghi, oggetti, gruppi, eventi

Una **scheda** è una nota che ha la proprietà del tipo (`type`, o il nome che hai scelto, per esempio `tipo`) con uno dei cinque valori, e appartiene a un universo (o, in modalità per libro, a un libro). La cartella è solo dove nascono le schede nuove; le schede possono spostarsi liberamente.

### Crea una scheda dal tuo testo

1. Seleziona un nome nel tuo testo (una riga, fino a 60 caratteri).
2. Fai clic destro e scegli **Crea scheda universo**, oppure usa il comando.
3. Scegli il tipo e, se vuoi, aggiungi un altro alias. Lascia spuntata **Trasforma questa occorrenza in un collegamento** per trasformare il testo selezionato in un collegamento (un annullamento lo toglie).
4. **Crea** crea la nota nella cartella del tipo a partire dal suo modello, con le proprietà del tipo e `universe` impostate (in modalità per libro, senza `universe`). Si apre in una nuova scheda e il tuo cursore resta nel testo.

Se esiste già una scheda con quel nome o quell'alias, la finestra offre **Apri** o **Collega soltanto qui**. Escrita non sovrascrive mai una nota.

Puoi anche creare schede dal pannello: il **+** accanto a ogni tipo, oppure **Nuova scheda** in un universo vuoto.

### Trova e usa le schede

La scheda **Schede** del pannello (Entries) raggruppa le schede per tipo. La ricerca confronta nomi e `aliases`, ignorando accenti e maiuscole. Ogni scheda ha un menu con **Apri**, **Apri a lato**, **Inserisci collegamento nella nota** (al cursore, nell'ultima nota che hai modificato) e **Mostra nell'esplora file**. Aprila con un clic destro, oppure con il pulsante **⋯** (Altre azioni) in fondo alla riga. Il pulsante compare quando il puntatore è sulla riga o quando la riga ha il fuoco dalla tastiera, ed è sempre visibile su un telefono o un tablet, dove non c'è il clic destro.

### Rimuovi una scheda

Non c'è un pulsante di rimozione: cancellare e rinominare restano a Obsidian, così il pannello non cancella mai niente. Una nota smette di essere una scheda quando scompare una delle due condizioni:

- **Togli la sua proprietà del tipo.** La nota resta dove è e lascia il pannello. È il modo più pulito.
- **Elimina la nota.** Usa **Mostra nell'esplora file**, poi eliminala in Obsidian (va nel cestino).
- **Spostala fuori dall'universo.** Spostala fuori dalla cartella dell'universo e dalle cartelle nell'universo, e togli la sua proprietà `universe`. Togliersi la proprietà da sola non basta mentre la nota è ancora dentro `Universo/`.

Una nota con una proprietà del tipo dentro una delle cartelle nell'universo (per esempio `Racconti/`) conta comunque come scheda, quindi tieni le schede nella cartella dell'universo.

## 4. Sposta le schede di un libro nell'universo

Se un libro ha le sue cartelle `Personaggi/` e `Luoghi/` (dalla modalità per libro, o da prima della 0.6), passa alla modalità universo, apri la nota del libro o un capitolo ed esegui **Sposta le schede di questo libro nell'universo**. È anche nel menu di clic destro della cartella del libro.

L'anteprima elenca ogni nota che verrà spostata e ogni nome che esiste già nell'universo (quelli restano dove sono; niente viene sovrascritto). Due caselle aggiungono la proprietà del tipo dove manca e la proprietà `universe` alla nota del libro. Le note si spostano una alla volta con il rinomina di Obsidian, così i collegamenti si aggiornano ovunque. I capitoli non vengono mai spostati.

## 5. Il pannello dell'universo

Aprilo con **Apri pannello universo**. Segue l'universo della nota in cui sei; senza note aperte, tiene l'ultimo. Con più di un universo, un selettore compare nel suo titolo.

- **Schede**: sezione 3. Ogni scheda con menzioni mostra «N opere» accanto; la sezione 9 spiega il conteggio e l'elenco sotto.
- **Fili narrativi**: sezione 7.
- **Opere**: sezione 6.

## 6. Opere e forma

La scheda **Opere** (Works) elenca le opere dell'universo: i libri e le note con una fase nota nel loro `status`. Sono raggruppate per forma, ordinate per fase (prima quelle pubblicate) e per nome, con un pallino nel colore della fase e il conteggio delle parole. Fai clic su una per aprirla dove ti sei fermato.

La forma di un'opera viene da:

1. la sua proprietà della forma (`form: romanzo breve`), se ce l'ha; altrimenti
2. **Forma per cartella**: righe come `Racconti: racconto`, una per cartella. Vince la cartella più profonda che corrisponde.

Le opere senza nessuna delle due vanno sotto **Nessuna forma**. Niente viene scritto nelle tue note.

Le parole delle forme sono un unico campo separato da virgole, in quest'ordine: racconto, saggio, romanzo breve, romanzo, poesia, frammento, sceneggiatura. Esempio in italiano: `racconto, saggio, romanzo breve, romanzo, poesia, frammento, sceneggiatura`. La sceneggiatura è la settima forma, e un elenco salvato prima della 1.1, con sei parole, se lo aggiunge da solo.

**Dove stanno le impostazioni.** Le tre righe (**Proprietà della forma**, **Valori delle forme** e **Forma per cartella**) stavano nella sezione Universo. Dalla 1.1 sono passate a un gruppo **Forme** subito dopo Libri. Il gruppo è sempre visibile, perché una forma conta anche con l'universo disattivato: decide, per esempio, che una nota è una sceneggiatura e si esporta come PDF (vedi [Sceneggiature](screenplays.md)). Niente di quanto hai salvato cambia. La scheda Opere mostra le sceneggiature in un gruppo tutto loro, **Sceneggiature**.

## 7. Fili narrativi aperti

Un **filo narrativo** è una questione lasciata in sospeso in una storia e destinata a un'altra. È un commento, quindi non compare mai nella vista di lettura né in un'esportazione:

```
%% filo: chi ha scritto le lettere? %%
```

- **Apri un filo narrativo** (Plant a thread): comando o menu dell'editor. Inserisce il marcatore al cursore; il testo selezionato viene copiato dentro e resta nella tua prosa.
- **Dove vederli**: la scheda **Fili narrativi** del pannello, raggruppati per opera, con la data in cui ogni filo è comparso per la prima volta (tenuta nei dati del plugin, mai nella nota). Con l'universo disattivato, usa **Mostra fili narrativi aperti**, che elenca i fili nelle tue opere monitorate. In modalità per libro il pannello mostra i fili del libro.
- **Chiudere un filo**: il cerchio nel pannello, oppure fai clic destro sul marcatore nell'editor e scegli **Chiudi filo narrativo…**. Facoltativamente nomina l'opera che lo risolve. Il marcatore diventa `%% filo chiuso: … → [[La Casa]] %%`. **Riapri filo narrativo** annulla. Scrivere a mano la forma chiusa funziona anch'esso.

Chiudere scrive solo se il marcatore è ancora esattamente quello che il pannello aveva letto. Se nel frattempo l'hai modificato, non cambia niente e l'elenco si aggiorna.

**Le parole sono impostazioni.** La parola del filo (predefinita `filo`) e la parola di chiusura (predefinita `chiuso`) possono essere qualunque cosa, per esempio `filo` e `chiuso`, dando `%% filo: … %%` e `%% filo chiuso: … %%`.

## 8. Inserisci da un modello

Imposta **Cartella dei modelli** sotto le impostazioni dei capitoli. Poi **Inserisci da un modello** elenca le note di quella cartella. Il corpo del modello scelto viene inserito al cursore, con `{{title}}` (il nome di questa nota), `{{date}}` e `{{time}}` compilati. Le sue proprietà vengono aggiunte solo dove la tua nota non le ha; niente viene sovrascritto. Un annullamento toglie tutto l'inserimento.

I modelli delle schede (sezione 2) usano la stessa compilazione.

## 9. Compare in: dove viene citato un personaggio o un luogo

Per ogni scheda, Escrita mostra quali opere la citano, quante volte e dove. Trova da solo le menzioni nel tuo testo. Non contrassegni niente e non scrive niente nelle tue note.

### Dove lo vedi

- **Nel pannello.** Nella scheda Schede, una scheda con menzioni mostra «N opere» accanto al nome. Fai clic su «N opere» per aprire l'elenco (facendo clic sulla riga si apre la nota della scheda): ogni opera con il suo conteggio di menzioni e la sua forma, e per un libro il primo e l'ultimo capitolo in cui compare («prima nel cap. 2, ultima nel cap. 9»). Un gruppo chiamato **Altre note** segue le opere: le altre schede, la nota dell'universo e le note sciolte che sono nell'universo. Comincia chiuso.
- **Nella nota della scheda.** Apri la scheda (per esempio `Universo/Personaggi/Maria.md`) e in fondo compare una sezione **Compare in**, in Live Preview e in modalità sorgente. È disegnata da Escrita sopra la nota. Non fa parte del file: non puoi selezionarla, non viene esportata, non viene contata e il testo e la data di modifica del file non cambiano. Per ora resta vuota nella vista di lettura; usa il pannello.
- **Fai clic su un'opera.** La nota si apre con la prima menzione selezionata. Se hai modificato la nota e la menzione si è spostata, Escrita ritrova il posto giusto. Se la menzione è sparita, la nota si apre in cima.

Mentre Escrita costruisce il primo conteggio dopo l'avvio di Obsidian, il pannello dice «conteggio…». Il lavoro avviene in background a piccoli passi, così digitare resta scorrevole. Dopo, i conteggi seguono le tue modifiche e si stabilizzano circa un secondo dopo che smetti di digitare. Se aggiungi un alias a una scheda, i conteggi si aggiornano entro pochi secondi.

### Che cosa conta come menzione

- Escrita legge quello che vede un lettore: il testo delle tue note, intestazioni comprese. Salta le proprietà, i commenti `%%`, il codice, gli indirizzi dei collegamenti e gli elementi incorporati.
- Un collegamento conta. `[[Maria]]` è una menzione. `[[Maria|lei]]` conta una volta sola, non due.
- In una sceneggiatura (una nota la cui forma è sceneggiatura), conta anche un'indicazione di personaggio. `MARIA` o `MARIA (V.O.)` sopra una battuta è una menzione della scheda Maria, con l'estensione esclusa. Un'indicazione che il testo conta già, o che un collegamento copre, non viene contata due volte.
- Una menzione conta per una scheda solo nelle note che stanno nell'ambito di quella scheda: le opere dell'universo in modalità universo, i capitoli del libro in modalità per libro. Una nota con `universe: false` è fuori.

### Come vengono riconosciuti i nomi

Una scheda corrisponde per il nome della sua nota e per i suoi `aliases`. Queste regole decidono il resto.

1. **I nomi con maiuscola richiedono la maiuscola.** Una scheda chiamata *Rosa* conta *Rosa* e *ROSA* ma non *rosa* in «una blusa rosa». Per un nome di più parole, ogni parola con maiuscola del nome richiede la sua: *Rosa dei venti* richiede la maiuscola su *Rosa*, non su *dei*. Un'intestazione in maiuscolo (`## PORTO`) conta comunque. Una parola comune a inizio di frase corrisponde lo stesso, così una frase che comincia con *rosa* (il colore) conta per la scheda chiamata *Rosa*. Se questo è un problema, usa l'elenco di esclusioni della scheda.
2. **Gli alias in minuscolo corrispondono in ogni maiuscolo.** Un alias come *il ragazzo* corrisponde a *il ragazzo* e a *Il ragazzo*.
3. **Gli articoli devono corrispondere come sono scritti.** *il ragazzo* non corrisponde mai a *i ragazzi*, e *la casa* non corrisponde mai a *le case*. Se vuoi entrambi, dai entrambi come alias.
4. **Plurali e diminutivi seguono la lingua.** In italiano il nome viene confrontato come è scritto: *Maria* non corrisponde a *Marias*, e per un diminutivo serve un alias. In inglese il profilo tratta plurali e possessivi (*Teo's*). La lingua è **Lingua di scrittura** in cima alla pagina Funzionalità. Senza lingua (una lingua di Obsidian che Escrita non conosce), i nomi corrispondono solo come sono scritti.
5. **Gli accenti non contano.** *Inès* e *Ines*, *Tomás* e *Tomas*, *Mário* e *Mario* sono lo stesso nome, perché chi scrive non è sempre coerente con gli accenti.
6. **Il trattino divide le parole.** *Maria-José* corrisponde alla scheda *Maria José*, e la scheda *Santa-Rita* corrisponde a *Santa Rita*.
7. **I nomi di più parole** corrispondono attraverso spazi, interruzioni di riga e segni di *enfasi* (`*mio*`). Altra punteggiatura li interrompe.
8. **Il nome come alias.** Per un personaggio con un nome completo, anche il nome vale: *Dona Benta Encerrabodes* viene trovata anche come *Benta*. Vedi «Titoli» qui sotto.
9. **Un pareggio non conta per nessuno.** Se due schede potrebbero possedere una parola (*Marcos* e *Marco*), vince il nome esatto o un alias esplicito rispetto a un nome proprio derivato. Se resta ambiguo, la parola non conta per nessuno.
10. **I nomi troppo corti non corrispondono.** Un nome di una lettera, o un nome che è una parola piccola comune (come *a* o *di*), non corrisponde mai.

### Titoli

Per un personaggio la cui nota comincia con un titolo, Escrita salta il titolo e usa la parola seguente come nome proprio: *Dona Benta Encerrabodes* dà l'alias *Benta*. Il nome senza i suoi titoli è un alias a sua volta, anche quando resta una sola parola: *Mr Brown* dà *Brown*. Un cognome da solo non diventa mai un alias quando non c'è un titolo: *Maria Souza* dà *Maria*, non *Souza*.

Escrita conosce i titoli italiani più comuni (*signor, signora, dottor, dottora, professore, professoressa, avvocato, don, fra, padre, suora, capitano, generale, zio, zia, nonno, nonna*) e quelli inglesi (*mr, mrs, ms, miss, dr, sir, lady, lord, aunt, uncle*). I titoli mantengono gli accenti, quindi *Irma*, un nome di battesimo, non è il titolo *Irmà*. Per aggiungere i tuoi, usa **Titoli aggiuntivi** nelle impostazioni dell'Universo, uno per riga.

### Proprietà delle schede

Quattro proprietà nella nota di una scheda ne regolano il riconoscimento. Sono tutte facoltative, e i nomi sono impostazioni (Universo › Proprietà delle schede).

| Proprietà | Valori | Cosa fa |
|---|---|---|
| `aliases` | un elenco | Altri nomi che contano, come `Mari`. È la proprietà di Obsidian. |
| `caseSensitive` | `true` | Corrisponde solo con le maiuscole esatte (gli accenti sono comunque ignorati). Per un nome che è anche una parola comune. |
| `ignore` | un elenco di frasi | Frasi in cui il nome non deve contare. `Rosa` con `ignore: ["rosa dei venti"]` conta comunque altrove. |
| `firstName` | `false` | Non fare del nome proprio un alias per questo personaggio. |

Esempio, un personaggio chiamato *Rosa* in un mondo che ha anche una *rosa dei venti*:

```
---
tipo: personaggio
aliases: [Rosina]
ignore: ["rosa dei venti"]
---
```

### Che cosa non fa mai

- Non scrive mai nelle tue note, nemmeno nella nota della scheda.
- Non contatta mai un server. Tutto gira sul tuo dispositivo.
- Non decide mai al posto tuo. Una corrispondenza sbagliata non cambia nessuna nota: aggiungi una frase da ignorare o un alias, e i conteggi seguono.

## 10. I nomi nell'editor e nella lente di revisione

Quando una scheda esiste, i suoi nomi non vengono più trattati come refusi.

- **Controllo ortografico.** I nomi e gli alias nelle note del loro universo non vengono segnalati come sbagliati in Live Preview. La stessa parola in una nota fuori dall'universo continua a esserlo. Solo i nomi che cominciano con una maiuscola vengono segnalati così. Funziona segnando la parola come «da non correggere», così il tuo dizionario non viene mai modificato. Su un telefono, il fatto che la sottolineatura sparisca dipende dalla tastiera del telefono; l'autocorrezione non è interessata.
- **Sottolineatura.** Attiva **Sottolinea i nomi nell'editor** nelle impostazioni dell'Universo per vedere una linea sottile sotto ogni nome riconosciuto. È disattivata per impostazione predefinita. I nomi non vengono comunque segnalati. Con **Ctrl-clic** (**Cmd-clic** su un Mac) su un nome sottolineato si apre la sua scheda.
- **Nomi senza scheda.** Una regola della lente attivabile che trova i nomi ricorrenti senza scheda. Vedi la sezione 11.
- **Lente di revisione.** Con la lente attiva, una variante ortografica del nome di una scheda (*Marianna* quando la scheda è *Mariana*) viene segnalata come variante del nome, e ripetere un nome non viene contato come eco. La tua nota delle liste di parole aggiunge comunque ai nomi.

I marcatori sono disegnati solo sopra il tuo testo. Non lo cambiano mai.

## 11. Menzioni senza collegamento

Una menzione senza collegamento è un punto in cui una nota dice il nome di una scheda senza collegarlo. Escrita le elenca per la nota che hai aperto e ne trasforma una in collegamento quando premi un pulsante.

Apri il pannello dell'universo. Nella scheda **Opere**, sotto l'opera, la sezione **Menzioni senza collegamento** mostra il nome della nota aperta e una riga per ogni menzione. In modalità per libro la sezione è in fondo alla scheda **Schede**. Una riga mostra:

- il nome della scheda e il numero di riga («riga 12»);
- la frase intorno alla menzione, con il nome segnalato;
- un pulsante **Crea collegamento**.

Fai clic sulla frase per andare a quella riga della nota (niente viene selezionato). Premi **Crea collegamento** e solo quella menzione diventa un collegamento: `[[Maria|Mari]]`, oppure `[[Maria]]` quando il testo è uguale al collegamento. Se il tuo vault usa i collegamenti Markdown (Impostazioni › File e collegamenti, «Usa i collegamenti wiki» disattivato), il collegamento viene scritto così: `[Mari](Maria.md)`. Prima Escrita controlla che la riga sia ancora la stessa. Se l'hai modificata dopo che l'elenco è stato creato, non viene scritto niente, un avviso dice «La riga è cambiata da quando è stata creata la lista. Nulla è stato scritto; la lista è aggiornata.» e l'elenco si aggiorna. Non c'è un «collega tutto»: ogni collegamento è un clic tuo.

Un testo che non può stare dentro un collegamento (parentesi quadre, o una barra in un collegamento wiki) riceve un avviso suo, «Questo testo non può essere collegato qui. Nulla è stato scritto.»

Che cosa viene elencato:

- Le stesse menzioni di «Compare in» (sezione 9), quindi valgono le stesse regole per nomi, alias e ambito.
- **Un collegamento basta.** Se la nota collega già una scheda da qualche parte, le altre menzioni non sono elencate. Colleghi la prima e le altre possono restare testo semplice.
- Il testo dentro un collegamento, un elemento incorporato o un collegamento Markdown a un indirizzo web non viene mai elencato.
- L'elenco riguarda solo la nota aperta, e dice «Nessuna menzione senza collegamento in questa nota.» quando non c'è nulla.

Mentre il primo conteggio dopo l'avvio di Obsidian è in corso, la sezione dice «conteggio…».

### Nomi senza scheda

La lente di revisione può anche segnalare i nomi per cui non hai ancora creato una scheda. Questa regola è **disattivata finché non la attivi**: Impostazioni › Escrita › Revisione, nelle regole, **Nomi senza scheda**. Richiede l'universo attivo (una modalità diversa da Disattivato) e la lente attiva nella nota. Con l'universo disattivato, il pannello della lente dice «Richiede l'universo attivo.» e ha un pulsante **Apri Funzionalità**.

La regola segnala un nome con maiuscola, o una sequenza di parole con maiuscola («Capitano Ramos»), quando:

- non è già un nome: non è il nome né un alias di una scheda, non è nella tua lista di nomi della lente e non è in **Non sono nomi** (qui sotto);
- non è a inizio di frase;
- ritorna: almeno 5 volte nella nota, oppure in almeno 2 delle tue opere.

Nel pannello della lente, la regola mostra un elenco con una riga per ogni nome: quante volte è nella nota, in quante opere («3 nella nota · 2 opere») e due azioni.

- **Crea scheda** apre la finestra della nuova scheda con il nome già compilato. La nota che stai scrivendo non viene toccata. Quando la scheda esiste, il segnale sparisce.
- **Ignora** dice «non è un nome» e aggiunge la parola a **Non sono nomi**, per tutte le note. Un avviso dice "«Parola» ora è in Non sono nomi e non verrà più segnalato."

Fai clic su un nome dell'elenco per andare al posto successivo. I pulsanti di avanzamento della lente (**Nome senza scheda precedente**, **Nome senza scheda successivo**) ci passano uno dopo l'altro.

**Non sono nomi** è un'impostazione nella stessa sezione: una parola o una sequenza per riga, confrontate ignorando maiuscole e accenti. Aggiungi parole a mano, o togli una riga per far segnalare di nuovo la parola.

## Esempio: una scrittrice di racconti in italiano

```
Modalità universo:          Universo
Nota dell'universo:          Universo.md           (schede in Universo/)
Cartelle nell'universo:    Racconti
                             Romanzi
Proprietà del tipo:         tipo                  (personaggio, luogo, oggetto, gruppo, evento)
Modelli per tipo:           Modelli/Personaggio.md, Modelli/Luogo.md
Proprietà della forma:      forma                 (racconto, saggio, romanzo breve, romanzo, poesia, frammento, sceneggiatura)
Forma per cartella:         Racconti: racconto
                             Testi: saggio
                             Romanzi: romanzo
Parola del filo:            filo
Parola di chiusura:         chiuso
Cartella dei modelli:       Modelli
Titoli aggiuntivi:          (nessuno: i titoli italiani sono già inclusi)
Sottolinea i nomi:          attivo
```

I saggi in `Testi/` restano fuori dall'universo, ma ricevono comunque la loro forma, e i loro fili narrativi compaiono lo stesso in **Mostra fili narrativi aperti**. Un saggio in `Racconti/` che non è ambientato nel tuo mondo riceve `universe: false`.

## Quando qualcosa sembra sbagliato

| Vedi | Perché | Cosa fare |
|---|---|---|
| Una nota che non è finzione nella scheda Opere | La sua cartella è in «Cartelle nell'universo» | Togli la cartella da quell'elenco |
| Nelle Schede c'è una nota che non intendevi come scheda | Ha la proprietà del tipo e appartiene all'universo | Togli la proprietà (sezione 3) |
| Il pannello dice che la nota dell'universo non esiste | La nota nelle impostazioni manca | Fai clic su **Crea**, o correggi il percorso |
| «Crea scheda universo» dice che la nota non è in un universo | La nota non corrisponde a nessuna delle regole della sezione 2 | Usa **Aggiungi a…** nel pannello, o aggiungi la sua cartella |
| Una nota che ti aspettavi manca da «Compare in», dalla scheda Opere o dai nomi | Ha `universe: false`, o è fuori dall'universo della scheda | Togli `universe: false`, o controlla le regole della sezione 2 |
| Un nome non viene contato | È in minuscolo nel testo, la scheda distingue le maiuscole, o la parola è nell'elenco di esclusioni della scheda | Vedi la sezione 9 |
| I conteggi dicono «conteggio…» | Il primo conteggio dopo l'avvio di Obsidian è ancora in corso | Aspetta qualche secondo; gira in background |
| I comandi dell'universo mancano | La modalità è Disattivato (la funzionalità non viene caricata) | Scegli Per libro o Universo nella pagina Funzionalità |
| Un'opera è sotto «Nessuna forma» | Non ha la proprietà della forma e nessuna riga di «Forma per cartella» corrisponde | Aggiungi la riga di cartella, o la proprietà |
| Chiudere un filo narrativo dice che è cambiato | Il marcatore è stato modificato dopo che l'elenco è stato letto | Non è stato modificato nulla; riprova dall'elenco aggiornato |
