# Report di verifica

**Data:** 02/12/2026 · **Ambiente:** Windows 11, Node.js 24, Chromium headless (Playwright 1.65).

Il report elenca **solo le verifiche eseguite davvero**, con il loro esito. Quelle non eseguite sono nella sezione 5.

## 1. Riepilogo

| Verifica | Comando / metodo | Esito |
|---|---|---|
| Controllo dei tipi TypeScript (strict) | `npm run typecheck` | ✅ 0 errori |
| Test automatici | `npm test` (vitest) | ✅ **70/70 superati** in 4 file |
| Build di produzione + PWA | `npm run build` | ✅ completata; service worker generato (38 file in precache) |
| Smoke test nel browser | script Playwright sulla build (`vite preview`) | ✅ 21/21 pagine caricate, 16/16 flussi riusciti, **0 errori** in console o nella pagina |
| Integrità della cartella `Materiale` | confronto delle date di modifica | ✅ nessun file modificato |

## 2. Test automatici (70)

**`tests/engine.test.ts` (29) – logica**
- **Correzione delle risposte:**
  - normalizzazione di maiuscole, apostrofi tipografici, punteggiatura e contrazioni;
  - *'s* e *'d* ambigui;
  - refuso tollerato nelle frasi, ma considerato errore nei completamenti di una parola.
- **Ripetizione dilazionata:**
  - SM-2: intervalli, errore che azzera, intervallo massimo di 30 giorni, parole "difficili";
  - Leitner per argomenti ed errori.
- **Diagnostico:**
  - regola di arresto;
  - livello come più alto livello *consecutivo* superato;
  - **nessun B2 con la sola grammatica**: grammatica B2 con lettura/ascolto A1 dà un livello complessivo A1;
  - profilo principiante;
  - stime prudenti di scrittura e parlato;
  - consiglio sulla certificazione.
- **Esami:**
  - le KWT valgono 2 punti;
  - ortografia rigorosa;
  - punteggio per parte e per paper;
  - tempo proporzionale nelle simulazioni parziali.
- **Raccomandazioni e piano:**
  - ogni consiglio ha una motivazione;
  - gli argomenti sbagliati nel diagnostico salgono di priorità;
  - nelle 3 modalità, con 20, 45 e 120 minuti, il piano rispetta il tempo e l'ordine ripasso → … → lessico.
- **Parlato:** confronto tra testo atteso e trascrizione.

**`tests/store.test.ts` (7) – archivio dei progressi su IndexedDB (simulato con fake-indexeddb)**
- **Quaderno degli errori:**
  - un errore crea una voce, senza duplicati se ripetuto;
  - la voce si risolve dopo 3 recuperi corretti consecutivi, e un errore la riporta all'inizio.
- **Completamento di un argomento:** leggere la lezione non basta; serve la verifica finale ≥ 80%.
- **Flashcard e minuti di studio.**
- **Backup:** esportazione e importazione, con validazione del file.
- **Persistenza:** i dati vengono scritti in IndexedDB.

**`tests/writing.test.ts` (13) – correttore di scrittura**
- **Errori tipici degli italiani:**
  - *i have 21 years* → *I am 21 years old*;
  - *didn't went* → *didn't go*;
  - *since three years* → *for three years*;
  - *I am agree*;
  - 3ª persona, collocazioni, a/an.
- **Nessun falso positivo** su frasi corrette.
- **Ortografia** con dizionario Hunspell.
- **Registro, struttura, tempi verbali.**
- **Testi modello:** nessuno contiene errori rilevati dalle regole.

**`tests/content.test.ts` (21) – integrità dei contenuti**
- **930 esercizi** (lezioni, ascolti, letture, unità tecniche, diagnostico):
  - tutti ben formati;
  - la risposta dichiarata corretta è sempre accettata dal correttore;
  - id unici;
  - KWT di 2–5 parole che contengono la parola chiave;
  - la risposta corretta non si concentra in una posizione (nessuna oltre il 45%);
  - negli abbinamenti le risposte non seguono l'ordine delle opzioni.
- **45 lezioni:** tutte le 9 fasi presenti; prerequisiti validi; rimandi a file realmente presenti in `Materiale`.
- **Struttura delle simulazioni conforme al formato ufficiale:**
  - A2: 30 domande di Reading + 2 writing, Listening 25 in 5 parti;
  - B1: Reading 32 in 6 parti, Listening 25 in 4 parti;
  - B2: Reading & Use of English 52 in 7 parti in 75 minuti, Listening 30 in 4 parti;
  - numerazione continua, audio presente.
- **Test ufficiali B1:** 4 test con 32 + 25 chiavi ciascuno, risposte coerenti con le opzioni.
- **Testi modello di scrittura:** entro i limiti di parole del compito.

## 3. Smoke test nel browser

Eseguito sulla build di produzione, a 1366×860 px.

**Pagine.** Tutte le 21 pagine si sono caricate con il titolo corretto e senza errori:
- Dashboard, Piano, Profilo, Diagnostico, Percorso, Lezione;
- trainer di Grammatica, Vocabolario, Ascolto, Lettura, Scrittura e Parlato;
- Simulazioni (elenco e simulazione B1), Test ufficiali (elenco e Test 1);
- Quaderno degli errori, Inglese tecnico (elenco e unità PLC), Materiale e fonti, Impostazioni.

**Flussi.** Per ciascuno indico cosa è stato fatto davvero:
1. **Profilo:** inseriti nome e data d'esame, salvato. La dashboard mostra i giorni all'esame.
2. **Lezione:** aperta la scheda "Guidati" e data una risposta sbagliata a un esercizio. Viene mostrato il feedback.
3. **Diagnostico completo:** risposto "Non lo so" a tutto, saltati scrittura e parlato. Il test si ferma al blocco A1 (regola di arresto) e mostra Pre-A1, la spiegazione e il consiglio A2 Key.
4. **Grammatica, Vocabolario, Quaderno degli errori, Ascolto:** verificato **solo che le pagine si aprano** (per l'Ascolto anche il primo esercizio). Non sono state svolte sessioni complete.
5. **Simulazione B1, Reading Part 1:** avviata e consegnata **senza risposte**. La pagina dei risultati mostra 0/5 con le risposte corrette. La correttezza del punteggio con risposte date è verificata dai test automatici.
6. **Test ufficiale B1 Test 1:** selezionata una risposta e corretta la parte. Il risultato viene mostrato.
7. **Scrittura:** corretto un testo con errori tipici. Compaiono le correzioni *I am 21 years old* e *didn't go*.
8. **Tema scuro e mobile:** il tema scuro si applica. Il layout a 390×844 px mostra il menu a scomparsa.
9. **Backup:** il file JSON esportato è valido e contiene errori e attività registrati.
10. **Persistenza:** dopo il ricaricamento della pagina il profilo è ancora presente.
11. **PDF del Materiale:** il server locale lo serve (HTTP 200).

**Controlli visivi.** Ho esaminato gli screenshot di dashboard, lezione, correzione della scrittura, simulazione, risultati, mobile e tema scuro.

## 4. Problemi trovati durante la verifica e corretti

| Problema | Correzione |
|---|---|
| Build fallita: classe CSS `btn` non utilizzabile con `@apply` in Tailwind 4 | Regole dei pulsanti riscritte |
| Errore di tipo nel Writing Trainer | Corretto |
| **Risposte troppo prevedibili.** Nelle domande a 3 opzioni la risposta giusta era la seconda in circa il 65% dei casi. Nella simulazione B1, Reading Part 2, le risposte erano A-B-C-D-E in sequenza; in quella A2, Listening Part 5, in ordine crescente | Posizione della risposta bilanciata in modo deterministico; testi e opzioni dei due abbinamenti riordinati; aggiunto un test di regressione |
| KWT B2 n. 29 con risposta di 6 parole (le forme contratte contano 2 parole) | Domanda riscritta con risposta di 5 parole |
| Due KWT di lezione accettavano una forma che non usa la parola chiave invariata | Accettata solo la forma con la parola chiave |
| Lezione "Future avanzato" con verifica finale di soli 3 esercizi | Aggiunti 3 esercizi |
| Testo impreciso sulla privacy ("nessun dato inviato") | Precisato che il riconoscimento vocale di Chrome/Edge elabora l'audio online |

## 5. Verifiche NON eseguite (limiti)

- **Microfono, registrazione e riconoscimento vocale reali:** non verificabili in un browser automatico senza microfono. Il confronto tra testo atteso e trascrizione è verificato solo dai test automatici.
- **Qualità e disponibilità delle voci sintetiche:** dipendono dal sistema e dal browser; non sono state ascoltate.
- **Funzionamento offline della PWA e installazione come app:** il service worker viene generato ma non è stato provato offline.
- **Browser diversi da Chromium** (Firefox, Safari) e **dispositivi mobili reali:** non provati; il mobile è stato solo emulato con la dimensione della finestra.
- **Doppio clic su `Avvia English Boost.bat`:** non eseguito, per non aprire finestre sul computer. Sono stati verificati separatamente i comandi che contiene (`npm run build`, `vite preview`).
- **Sessioni di studio complete e lunghe:** non simulate (per esempio più giorni di SRS in tempo reale). La logica delle date è coperta dai test automatici.
- **Correttezza linguistica di tutti i contenuti originali:** i test controllano la coerenza tecnica (formati, chiavi, limiti di parole), non la qualità didattica di ogni frase. Ho riletto i contenuti durante la scrittura, ma una revisione dell'insegnante resta consigliata.
- **Accuratezza del correttore di scrittura su testi reali:** individua gli errori coperti dalle regole, non tutti. Per questo l'app non assegna punteggi.
