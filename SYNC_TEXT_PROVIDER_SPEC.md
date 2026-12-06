# Pou’em Studio — Specifica tecnica «Sincronizza testo»

## Obiettivo

La pagina separata `/sync-text.html` deve ricevere una canzone e il testo esatto, ottenere timestamp automatici a livello di parola e riga, mostrare un’anteprima karaoke e trasferire il risultato all’editor video senza aggiungere pannelli alla dashboard principale.

## Provider target della prima integrazione

**LyricTimestamps / endpoint di lyric alignment**.

Il provider riceve audio più testo già noto e restituisce, per ogni parola:

```json
{
  "word": "pockets",
  "start": 2.31,
  "end": 2.68,
  "confidence": 0.94,
  "line": 1
}
```

Il risultato deve poter essere esportato in JSON per Pou’em e, come formati accessori, in SRT, VTT e LRC.

## Architettura obbligatoria

La chiave del provider **non deve mai essere inserita nel JavaScript pubblico** e non deve essere inviata dal browser direttamente al provider.

Flusso previsto:

```text
Browser
  ↓ POST /api/sync-text/align
Backend Pou’em
  ├─ autentica l’utente
  ├─ valida audio, testo, lingua e durata
  ├─ verifica saldo crediti
  ├─ riserva i crediti
  ├─ invia il job al provider
  ├─ attende o interroga lo stato
  ├─ salva il risultato normalizzato
  └─ restituisce JSON al browser
```

Su errore definitivo i crediti riservati devono essere restituiti. Il risultato deve essere memorizzato con una chiave derivata da hash dell’audio, testo e lingua, così una ripetizione identica non crea un nuovo costo.

## Contratto interno dell’endpoint

### `POST /api/sync-text/align`

Richiesta `multipart/form-data`:

- `audio`: file audio;
- `lyrics`: testo UTF-8;
- `language`: codice ISO, per esempio `en` o `it`;
- `lineMode`: `preserve` per mantenere gli a-capo dell’utente;
- `clientRequestId`: identificatore idempotente.

Risposta completata:

```json
{
  "jobId": "stx_123",
  "status": "completed",
  "duration": 174.2,
  "language": "en",
  "creditsUsed": 3,
  "lines": [
    {
      "index": 0,
      "text": "I have magic pockets, my son,",
      "start": 8.42,
      "end": 12.11,
      "confidence": 0.93,
      "words": [
        {"text":"I","start":8.42,"end":8.55,"confidence":0.99},
        {"text":"have","start":8.56,"end":8.91,"confidence":0.96}
      ]
    }
  ]
}
```

Per i file lunghi il backend restituisce `202` con `jobId`; il browser interroga `GET /api/sync-text/jobs/:jobId` fino a `completed`, `failed` o `cancelled`.

## Crediti iniziali di test

Per il prototipo:

- 1 credito per ogni minuto audio arrotondato per eccesso;
- minimo 1 credito;
- massimo 10 minuti per job;
- nessun consumo per anteprima, cambio font, colore, layout o correzione manuale;
- cache obbligatoria per audio + testo + lingua invariati;
- il pulsante deve mostrare il costo prima dell’invio.

Il prezzo commerciale definitivo si decide solo dopo il confronto su almeno tre brani. La pagina attuale usa una modalità sicura: mostra la stima ma non invia file e non consuma crediti.

## Criteri di accettazione

La funzione non sarà presentata come premium finché non raggiunge, sui brani di prova:

- almeno 90% delle parole entro una tolleranza di circa 250 ms;
- almeno 95% delle righe con inizio e fine utilizzabili;
- nessuna perdita del testo originale;
- correzione manuale rapida dei residui;
- anteprima sincronizzata prima dell’esportazione;
- esportazione JSON e trasferimento nell’editor senza ricostruire le schermate.

Le canzoni con cori, riverbero forte o voce poco distinguibile possono produrre un avviso di bassa confidenza. In quel caso il sistema deve chiedere una verifica, non fingere precisione.

## Stato attuale

- Pagina separata: `/sync-text.html`.
- Interfaccia mobile e desktop pronta.
- Upload locale e lettura durata funzionanti.
- Stima crediti funzionante.
- Nessuna chiave API nel client.
- Provider non ancora collegato.
- Nessuna richiesta a pagamento eseguita.
