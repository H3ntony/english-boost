# Report – Analisi del materiale fornito

**Cartella analizzata:** `Certificazione Cambridge/Materiale` (14 file).

I file originali **non sono stati modificati, spostati né copiati** nella piattaforma.
- Le date di ultima modifica sono tutte del 02/12/2026 entro le 11:36, tranne `Inglese.pdf` (29/03/2026), quindi precedenti alla creazione del progetto. Le ho ricontrollate a fine lavoro.
- L'app legge i PDF in sola lettura, tramite un piccolo server locale attivo solo con `npm run dev` / `npm run preview`.
- Le estrazioni di testo e l'OCR sono stati fatti in una cartella temporanea esterna al progetto.

## 1. Elenco dei file e leggibilità

| File | Tipo | Pagine | Leggibilità | Come è stato letto |
|---|---|---|---|---|
| ANSWER KEY.PDF | PDF scansionato | 10 | Solo immagini | OCR locale + controllo visivo delle pagine (l'OCR aveva lacune nelle tabelle delle chiavi) |
| B1 PRELIMINARY 2020 - TEST 1…4.PDF | PDF scansionati | 18 ciascuno | Solo immagini | OCR locale, solo per ricavare la struttura e i numeri di pagina |
| Compact Preliminary for Schools – Student's book without answers.pdf | PDF scansionato | 161 | Solo immagini | OCR locale (indice, Grammar reference, Writing/Speaking bank) |
| B2 First compact 3rd Edition Student's Book without Answers.pdf | PDF scansionato | 75 | Solo immagini | OCR locale. Il file contiene **solo una parte** del libro: mappa delle unità, alcune unità, wordlist, Exam information |
| B2 First compact 3rd Edition Teacher Book.pdf | PDF con testo | 98 | Testo selezionabile | Estrazione testo diretta |
| Cambridge compact B1 student's book II ed. Page 98.pdf | PDF scansionato | 1 | Solo immagine | OCR locale |
| HTEC 8 LEX1 14. 10 26.pdf | PDF con testo | 4 | Leggibile | Estrazione testo diretta |
| HTEC 8 LEX1 14. 10 26.docx | Word | – | Leggibile | Lettura del documento: stesso contenuto del PDF |
| HTEC8 BASIC COMPARATIVE GRAMMAR SCHEME example verb EAT.docx | Word | – | Leggibile | Lettura del documento |
| BASIC PICTURE DESCRIPTION for B1.docx | Word | – | Leggibile | Lettura del documento |
| Inglese.pdf | PDF con testo | 7 | Leggibile | Estrazione testo diretta |

**Pagine senza testo selezionabile:** 319. Sono state lette con un OCR locale e gratuito (RapidOCR + PyMuPDF), senza servizi esterni.

**File illeggibili:** nessuno. Limiti dell'OCR:
- la qualità è buona sul testo corrente, ma imperfetta su tabelle, colonne affiancate e caratteri piccoli;
- per questo **le chiavi dell'Answer Key sono state verificate guardando le immagini delle pagine**, non solo il testo OCR;
- le pagine con illustrazioni (per esempio le figure del Listening Part 1) non sono "leggibili" come testo: restano consultabili nel PDF originale dentro l'app.

## 2. Contenuto di ogni file e uso nella piattaforma

### Materiale ufficiale Cambridge

**B1 Preliminary 2020 – Test 1–4**
- **Contenuto:** quattro test completi (Reading 6 parti, Writing 2 parti, Listening 4 parti). Pagine: Reading 1–10, Writing 11–12, Listening 13–18.
- **Uso:** sezione **Test ufficiali B1**. Il PDF originale si apre alla pagina giusta di ogni parte, accanto a un **foglio risposte interattivo** con correzione automatica. Gli errori vanno nel Quaderno degli errori.
- **Testo non copiato:** il testo dei test non è riprodotto nell'app.
- **Audio assente:** la cartella non contiene l'audio del Listening, quindi le domande di ascolto si possono svolgere solo con l'audio del libro o dell'insegnante.

**ANSWER KEY**
- **Contenuto:** chiavi di Reading e Listening dei 4 test, trascrizioni parziali, risposte modello del Writing commentate (solo per i test 2 e 3).
- **Uso:**
  - tutte le chiavi sono state codificate per la correzione automatica (32 risposte di Reading e 25 di Listening per test), dopo verifica visiva;
  - per il Listening Part 1 alcune trascrizioni tratte dalla chiave sono ascoltabili con la voce sintetica, con l'avviso che **non è l'audio ufficiale** (test 1: domande 1–2; test 2: domande 1–3; test 3: domande 1–2; test 4: domande 1–2);
  - la pagina dell'Answer Key si apre dopo la correzione.

### Libri di corso

**Compact Preliminary for Schools – Student's Book**
- **Uso:** dall'indice (OCR) ho collegato le lezioni B1 alle pagine di Grammar reference, Writing bank e Speaking bank. I rimandi compaiono nelle lezioni come "Approfondisci sul libro" e aprono il PDF alla pagina indicata.
- **Testo non copiato:** il testo del libro non è riprodotto.

**B2 First Compact – Student's Book (parziale)**
- **Uso:** rimandi alle unità e alle sezioni presenti nel file, per le lezioni B2 e il Writing B2.

**B2 First Compact – Teacher's Book**
- **Contenuto:** chiavi e note didattiche del libro dello studente.
- **Uso:** è indicato come risorsa di autocorrezione per chi svolge gli esercizi del libro. Il suo testo non è riprodotto.

**Compact B1 Student's Book – pagina 98**
- **Contenuto:** Writing Part 2, un articolo modello con connettivi.
- **Uso:** è collegato alle lezioni sui connettivi e al Writing Trainer.

### Materiale della docente

**HTEC 8 LEX1 (PDF + DOCX)**
- **Contenuto:**
  - tempi verbali: present simple e continuous, present perfect simple e continuous, past simple e present perfect;
  - *for/since*;
  - lessico sul lavoro (*line of work*, *any experience is good experience*);
  - email formali e informali, *remember/remind*, *borrow/lend*.
- **Uso:** gli stessi argomenti sono trattati nelle lezioni dei moduli 1–3, con i tipici errori degli italiani (es. *since three years*). Il correttore di scrittura riconosce le relative regole.

**HTEC8 Basic Comparative Grammar Scheme (verbo EAT)**
- **Contenuto:** schema forma affermativa, negativa e interrogativa per present simple, past simple, present perfect e present continuous, con parole chiave (*always, usually…*).
- **Uso:** stessa impostazione comparativa nelle tabelle "Regola" delle lezioni sui tempi verbali.

**BASIC PICTURE DESCRIPTION for B1**
- **Contenuto:** schema per descrivere una foto in un minuto (*I can see…, In the background…, They might be…*).
- **Uso:** base delle attività di descrizione di immagini nello Speaking Trainer e del Speaking Part 2 della simulazione B1.

**Inglese.pdf**
- **Contenuto:** modelli di email (richiesta di informazioni, prenotazione, ringraziamento…) con traduzione, e frasi per presentarsi e parlare di competenze ed esperienze.
- **Uso:** compiti di scrittura sulle email formali e informali, frasi utili, attività di speaking per presentarsi e unità business (email, colloquio).

## 3. Ricerca sulle fonti ufficiali Cambridge

La struttura degli esami (parti, numero di domande, durate, pesi), la Cambridge English Scale e i criteri di valutazione di Writing e Speaking sono stati presi **solo dalle pagine ufficiali** di cambridgeenglish.org. Le principali:

- Formato degli esami:
  - https://www.cambridgeenglish.org/exams-and-tests/qualifications/key/format/
  - https://www.cambridgeenglish.org/exams-and-tests/qualifications/preliminary/format/
  - https://www.cambridgeenglish.org/exams-and-tests/qualifications/first/format/
- Information for candidates, Handbook for teachers, teacher guides per Writing e Speaking (A2 Key, B1 Preliminary, B2 First): PDF su cambridgeenglish.org/Images/…, elencati nella pagina **Materiale e fonti** dell'app
- Cambridge English Scale: https://www.cambridgeenglish.org/exams-and-tests/cambridge-english-scale/
- Risultati: https://www.cambridgeenglish.org/exams-and-tests/qualifications/results/

Dove una pagina consultata **non riportava un dato**, l'app lo dice esplicitamente invece di inventarlo. Per esempio, per B2 First il peso percentuale di Listening e Speaking compare come "non indicato nella pagina consultata".

## 4. Cosa manca nel materiale (e come è stato gestito)

| Mancanza | Gestione |
|---|---|
| Audio dei test ufficiali B1 | Trascrizioni parziali con voce sintetica (dichiarato); per il resto serve l'audio del libro o dell'insegnante |
| Test ufficiali A2 Key e B2 First | Una simulazione **originale** per esame, conforme al formato ufficiale; rimando alle prove gratuite sul sito Cambridge |
| Risposte modello del Writing per i test 1 e 4 | L'app lo segnala; il testo dello studente riceve comunque la correzione automatica |
| Materiale di inglese tecnico (meccatronica) | 13 unità e 128 parole tecniche **originali** |

## 5. Distinzione tra contenuti ufficiali e originali

Nell'app ogni contenuto ha un'etichetta:
- **Ufficiale Cambridge:** i 4 test B1 e l'Answer Key forniti.
- **Materiale docente/libri:** i rimandi ai libri e agli appunti della docente.
- **Originale piattaforma:** tutto il resto (lezioni, esercizi, testi di ascolto e lettura, simulazioni, diagnostico, unità tecniche), scritto per la piattaforma e ispirato alla struttura ufficiale degli esami, senza copiare materiale protetto.
