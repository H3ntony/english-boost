# English Boost – Preparazione Cambridge A2 Key · B1 Preliminary · B2 First

English Boost è una piattaforma web locale per studiare l'inglese partendo da un livello quasi principiante e prepararsi agli esami Cambridge A2 Key, B1 Preliminary e B2 First. L'interfaccia è in italiano e i contenuti didattici sono pensati per uno studente ITS di meccatronica.

Funziona nel browser, sul tuo computer. Non richiede account, servizi a pagamento o intelligenza artificiale esterna, e i progressi restano sul dispositivo.

> **Cosa non fa:** la piattaforma non rilascia punteggi Cambridge ufficiali e non garantisce il superamento dell'esame. Le percentuali di "prontezza" e le stime di livello servono solo a orientare lo studio.

---

## 1. Avvio

**Requisito:** [Node.js](https://nodejs.org) 20 o successivo, già installato su questo PC.

**Avvio rapido (Windows):** fai doppio clic su `Avvia English Boost.bat`. Lo script compila l'app e apre il browser su `http://localhost:4173`. Per fermare l'app chiudi la finestra nera.

**Avvio da terminale** (nella cartella `english-boost`):

```bash
npm install        # solo la prima volta
npm run dev        # sviluppo: http://localhost:5173
# oppure
npm run build && npm run preview   # versione ottimizzata: http://localhost:4173
```

**Browser consigliati: Chrome o Edge.** Servono per tre funzioni:
- **Sintesi vocale** (ascolti e pronuncia): disponibile in tutti i browser moderni. Le voci "Natural/Online" di Edge sono le più realistiche.
- **Riconoscimento vocale** (trascrizione dello speaking): solo Chrome/Edge, con connessione Internet. L'audio viene elaborato dal produttore del browser.
- **Registrazione dal microfono**: tutti i browser moderni. La registrazione resta sul tuo dispositivo.

**PDF della cartella `Materiale`:** si aprono dentro l'app solo con `npm run dev` o `npm run preview`. Il server li legge dalla cartella `../Materiale` in sola lettura e non li copia né li modifica. Se non sono raggiungibili, l'app ti permette di aprirli dal computer.

**Installazione come app (PWA):** con Chrome/Edge usa l'icona "Installa" nella barra degli indirizzi.

---

## 2. Da dove cominciare

1. **Profilo:** scegli l'esame obiettivo, la data, i minuti al giorno e la modalità (emergenza, intensiva, ripasso generale).
2. **Test diagnostico** (15–35 minuti):
   - è adattivo: parte da A1 e si ferma quando le domande diventano troppo difficili;
   - assegna un livello per ogni abilità e un livello complessivo prudente;
   - individua le lacune e consiglia la certificazione più realistica.
3. **Dashboard → "Continua a studiare":** apre la prossima attività del piano di oggi.

Ogni giorno il **Piano di studio** ti dice cosa fare, in che ordine e per quanto tempo. L'ordine è sempre: ripasso → grammatica → abilità → pratica d'esame → lessico.

---

## 3. Contenuti

| Area | Contenuto | Origine |
|---|---|---|
| Lezioni di grammatica | 45 lezioni in 4 moduli: M1 fondamenta 16, M2 A2 7, M3 B1 13, M4 B2 9. Ogni lezione segue 9 fasi: spiegazione in italiano, regola, esempi, analisi della frase, errori tipici degli italiani, esercizi guidati, esercizi autonomi, verifica finale, i tuoi errori | Originale, con rimandi alle pagine dei libri in `Materiale` |
| Esercizi di grammatica | 689 esercizi: 253 scelta multipla, 199 completamento, 97 correzione dell'errore, 76 traduzione IT→EN, 19 riordino, 30 key word transformation, 15 word formation | Originale |
| Vocabolario | 297 parole in 21 categorie, di cui 128 tecniche in 9 categorie. Per ogni parola: pronuncia IPA, esempio con traduzione, collocazioni | Originale |
| Ascolto | 15 audio, 60 domande, 7 tipi (dialoghi, telefonate, annunci, interviste, testi tecnici…). Testo e traduzione dopo la risposta, parole difficili evidenziate | Originale (voce sintetica del browser) |
| Lettura | 10 testi, 8 tipi (avvisi, messaggi, email, annunci, articoli, testi tecnici, informativi, professionali) | Originale |
| Scrittura | 13 compiti in 10 tipi (dalle frasi base a essay, review e report), con correzione automatica e testo modello | Originale, ispirato al materiale della docente |
| Parlato | 23 attività: ripetizione, lettura ad alta voce, domande, descrizione di immagini, role-play, parti d'esame | Originale, ispirato al materiale della docente |
| Inglese tecnico e business | 13 unità: PLC, sensori, robotica, elettronica, manutenzione, sicurezza, qualità, Industria 4.0; colloquio, riunioni, email, telefono, presentazioni. 62 esercizi | Originale |
| Simulazioni d'esame | **1 simulazione completa per esame**: A2 55 domande a correzione automatica, B1 57, B2 82; più writing e speaking con criteri di autovalutazione. Si possono fare complete, per paper o per singola parte | Originale, struttura conforme al formato ufficiale |
| Test ufficiali | 4 test **B1 Preliminary 2020** dalla cartella `Materiale`: foglio risposte interattivo sul PDF originale, correzione con l'Answer Key fornito | **Ufficiale Cambridge** (materiale fornito) |
| Test diagnostico | 55 domande di grammatica e lessico, 4 letture, 4 ascolti, una prova di scrittura e una di parlato | Originale |

Ogni contenuto mostra un'etichetta che ne indica l'origine: **Ufficiale Cambridge**, **Materiale docente/libri** oppure **Originale piattaforma**.

**Limiti dei contenuti:**
- c'è una sola simulazione originale per esame, non una banca di prove;
- la cartella `Materiale` non contiene test ufficiali A2 o B2, né l'audio dei test B1. Per il Listening ufficiale B1 sono disponibili solo alcune trascrizioni tratte dall'Answer Key, lette con voce sintetica;
- per altre prove ufficiali usa le risorse gratuite indicate nella pagina "Materiale e fonti" (sezione *preparation* del sito Cambridge English).

---

## 4. Come funziona (regole trasparenti)

| Componente | Regola |
|---|---|
| Correzione risposte | Ignora maiuscole, apostrofi tipografici e punteggiatura; accetta forme contratte ed estese. Nelle frasi lunghe un refuso è tollerato ma segnalato. Nei completamenti di una parola e all'esame l'ortografia conta (come all'esame reale) |
| Posizione delle risposte | Nella scelta multipla la risposta corretta viene distribuita in modo deterministico tra A/B/C(/D), così non si può "indovinare la posizione" |
| Padronanza di un argomento | Media mobile dei risultati recenti. Un argomento è **completato** solo con la verifica finale superata (≥ 80%) e padronanza ≥ 75%. Leggere la lezione non basta |
| Ripasso dilazionato | **Flashcard:** algoritmo SM-2 semplificato, intervallo massimo 30 giorni. **Argomenti ed errori:** scatole di Leitner con intervalli di 0, 1, 2, 4, 7 e 15 giorni |
| Quaderno degli errori | Ogni errore viene salvato e riproposto. È risolto dopo 3 recuperi corretti consecutivi; un nuovo errore lo riporta all'inizio |
| Diagnostico | Il livello di un'abilità è il più alto livello consecutivo superato con almeno il 60%. Il test si ferma quando grammatica e lessico di un blocco scendono sotto il 60%. Il livello complessivo è la mediana bassa di grammatica, lessico, lettura e ascolto, limitata a lettura/ascolto + 1, quindi **mai B2 con la sola grammatica**. Scrittura e parlato hanno stime indicative |
| Raccomandazioni | Priorità = rilevanza per l'esame × lacuna × livello × prerequisiti, più un bonus per errori nel diagnostico, errori aperti e ripassi in scadenza. Ogni consiglio mostra il "perché" |
| Prontezza | Media pesata di grammatica chiave, lessico, abilità e simulazioni. È una stima interna, non un punteggio Cambridge |
| Correzione della scrittura | Regole per gli errori tipici degli italiani (età con *have*, *since/for*, *didn't went*, *I am agree*, preposizioni, articoli…), dizionario ortografico Hunspell en_GB/en_US, registro, struttura, tempi verbali e connettivi. Mostra la frase originale e quella corretta, con la spiegazione in italiano e osservazioni per criterio Cambridge, **senza punteggio**. Non individua tutti gli errori |
| Parlato | Il riconoscimento vocale trascrive la risposta e la confronta con il testo atteso, con feedback su grammatica, lessico e pronuncia. La percentuale di parole riconosciute **non è una misura scientifica della pronuncia**: dipende anche da microfono, rumore e motore di riconoscimento |

---

## 5. Dati e backup

- **Progressi:** salvati in IndexedDB. **Preferenze** (tema, voce, velocità): salvate in localStorage.
- **Esportazione e importazione:** da *Impostazioni → Backup* puoi esportare i progressi in un file JSON e reimportarli, per esempio su un altro computer.
- **Cancellazione:** cancellare i dati del browser per questo sito cancella anche i progressi. Esporta un backup ogni tanto.

---

## 6. Struttura del progetto

```
english-boost/
├─ src/
│  ├─ content/          ← CONTENUTI (separati dal codice): lezioni, vocabolario, ascolti, letture,
│  │                      scrittura, parlato, inglese tecnico, diagnostico, simulazioni, test ufficiali, fonti
│  ├─ engine/           ← logica: correzione, SRS, diagnostico, raccomandazioni, piano, esami, scrittura, voce
│  ├─ store/            ← stato persistente (zustand + IndexedDB), export/import
│  ├─ ui/               ← componenti (esercizi, audio, registratore, PDF, feedback scrittura)
│  └─ pages/            ← pagine dell'app
├─ public/dict/         ← dizionari Hunspell (copiati da node_modules all'installazione)
├─ tests/               ← test automatici (vitest)
├─ REPORT_ANALISI_MATERIALE.md
└─ REPORT_VERIFICA.md
```

**Aggiungere contenuti:** modifica i file in `src/content/` (per esempio una nuova lezione in `src/content/lessons/module3b.ts`). Poi esegui `npm test`: i test di integrità controllano che gli esercizi siano ben formati e che le risposte dichiarate siano accettate dal correttore.

**Comandi utili:** `npm test` (test automatici), `npm run typecheck` (controllo dei tipi), `npm run build` (compilazione).

**Tecnologie:** React 19, TypeScript, Vite 8, Tailwind CSS 4, React Router (HashRouter), zustand + idb-keyval, vite-plugin-pwa, typo-js (Hunspell), vitest.
