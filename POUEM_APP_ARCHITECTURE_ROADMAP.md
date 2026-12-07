# Pou’em Studio — Architettura futura dell’app

## Decisione progettuale

L’editor principale deve rimanere semplice e leggibile. Nella schermata iniziale devono restare soltanto le funzioni usate più spesso:

- video o immagine di base;
- testo e schermate;
- firma;
- anteprima;
- esportazione.

I pannelli meno utilizzati non devono più occupare spazio nella dashboard principale.

## Menu hamburger

Il menu hamburger sarà il punto di accesso alle aree secondarie dell’app. Ogni voce aprirà una pagina o uno spazio dedicato, invece di aggiungere riquadri all’editor principale.

Struttura prevista:

```text
Pou’em Studio
├── Crea video                  editor essenziale
├── Audio e atmosfere           musica, suoni, importazione, mix
├── Voce e lettura              text-to-speech e voice-over
├── Sincronizza testo           karaoke automatico e timestamp lyrics
├── Libreria                    video, immagini, musiche e progetti salvati
├── Preset e stile              preset professionali e impostazioni avanzate
└── Guida                       istruzioni brevi e licenze
```

## Stato iniziale dell’editor

La prima schermata dovrebbe mostrare subito:

1. area per caricare video o foto;
2. anteprima;
3. testo;
4. cambio schermata;
5. durata e posizione del testo;
6. firma;
7. esportazione.

Audio, voce, atmosfera avanzata, karaoke e libreria dovrebbero essere richiamabili dal menu, non caricati tutti contemporaneamente.

## Regole di usabilità

- Il menu deve essere accessibile sia su smartphone sia su desktop.
- Su smartphone deve aprirsi come pannello laterale o schermata sovrapposta.
- Ogni pagina secondaria deve avere un pulsante evidente “Torna all’editor”.
- Le impostazioni devono rimanere memorizzate nel progetto.
- L’utente non deve perdere testo, audio o impostazioni passando da una sezione all’altra.
- Le funzioni non ancora configurate devono essere indicate come “In preparazione” o “Modalità test”, mai simulate come operative.
- Nessun effetto glitter: gli stili devono restare sobri e adatti ai video poetici.

## Sezione Audio e atmosfere

Pagina separata per:

- importare musica locale;
- rimuovere o sostituire l’audio;
- aggiungere suoni ambientali;
- regolare volume, dissolvenza e mix;
- accedere a Pixabay e Pexels per contenuti compatibili;
- visualizzare brevi note sulle licenze.

## Sezione Voce e lettura

Pagina separata per:

- preparare un testo per la lettura;
- importare un voice-over già generato;
- indicare lingua e pronuncia;
- mantenere la voce separata dalla musica;
- mostrare una guida sui diritti d’uso.

## Sezione Sincronizza testo / Karaoke

La pagina già predisposta resta separata dall’editor. In futuro potrà:

- ricevere audio e testo esatto;
- chiamare un backend sicuro;
- usare il provider di allineamento lyrics;
- restituire timestamp parola per parola;
- esportare JSON, SRT, VTT e LRC;
- trasferire il risultato nell’editor senza ricalcolare quando si cambia lo stile.

Il progetto viene rimandato finché l’editor principale non sarà stabile e completo.

## Ordine di sviluppo futuro

1. semplificare e stabilizzare l’editor principale;
2. introdurre il menu hamburger;
3. spostare audio e voce in pagine separate;
4. creare una libreria di progetti e asset;
5. collegare la sincronizzazione karaoke;
6. aggiungere crediti e ricariche solo prima della vendita;
7. verificare qualità, privacy, costi e condizioni dei provider.

## Stato

Questa è una decisione architetturale salvata per il progetto Pou’em Studio. Non modifica la build pubblica corrente e non attiva servizi a pagamento.
