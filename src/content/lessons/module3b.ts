import type { Lesson } from '../../types/content'
import { fix, gap, mcq, order, tr } from '../helpers'

/** MODULO 3 — Grammatica B1 (parte B: lessico grammaticale e connettivi) */
export const module3b: Lesson[] = [
  {
    id: 'm3-verb-patterns', module: 3, level: 'B1', minutes: 20, prereq: ['m2-verb-patterns'],
    title: 'Remember, forget, stop, try + -ing or to', titleIt: 'Verbi che cambiano significato con -ing o to',
    weight: { A2: 1, B1: 3, B2: 3 },
    explain: [
      'Alcuni verbi possono essere seguiti sia da -ING sia da TO, ma il SIGNIFICATO CAMBIA. La tua docente lo ha segnalato come "extra reminder" per B1/B2.',
      'REMEMBER DOING = ricordare qualcosa che hai fatto (passato): "I remember meeting him" (mi ricordo di averlo incontrato). REMEMBER TO DO = ricordarsi di fare qualcosa (futuro, non dimenticare): "Remember to lock the door!"',
      'FORGET DOING / FORGET TO DO: stesso schema. STOP DOING = smettere di fare (I stopped smoking). STOP TO DO = fermarsi per fare (I stopped to buy a coffee). TRY DOING = provare (come esperimento). TRY TO DO = cercare di (sforzo).',
    ],
    rules: [
      { head: ['Verbo', '+ -ing', '+ to + base'], rows: [
        ['remember', 'ricordare qualcosa di passato', 'ricordarsi di fare (dovere futuro)'], ['forget', 'dimenticare qualcosa di passato', 'dimenticarsi di fare'],
        ['stop', 'smettere di', 'fermarsi per'], ['try', 'provare a (esperimento)', 'cercare di (sforzo)'], ['regret', 'pentirsi di', 'dispiacersi di (annunci formali)'],
      ] },
    ],
    examples: [
      { en: 'I remember visiting London when I was ten.', it: 'Ricordo di aver visitato Londra a dieci anni.' },
      { en: 'Remember to save the file before closing!', it: 'Ricordati di salvare il file prima di chiudere!' },
      { en: 'He stopped working at 6.', it: 'Ha smesso di lavorare alle 6.' },
      { en: 'He stopped to answer the phone.', it: 'Si è fermato per rispondere al telefono.' },
      { en: 'Try restarting the computer.', it: 'Prova a riavviare il computer.' },
    ],
    breakdown: [
      { sentence: 'Don\'t forget to switch off the machine.', parts: [{ t: 'Don\'t forget', role: 'imperativo negativo' }, { t: 'to switch off', role: 'to + base = azione futura da fare' }, { t: 'the machine', role: 'oggetto' }], it: 'Non dimenticarti di spegnere la macchina.' },
    ],
    errors: [
      { wrong: 'Remember closing the door! (= non dimenticare)', right: 'Remember to close the door!', why: 'Azione futura da fare → to.' },
      { wrong: 'I stopped to smoke last year (= ho smesso).', right: 'I stopped smoking last year.', why: 'Smettere = stop + -ing.' },
    ],
    guided: [
      mcq('Please remember ___ the lights when you leave.', ['turning off', 'to turn off'], 1, 'Dovere futuro → to.'),
      mcq('I remember ___ him at a party years ago.', ['meeting', 'to meet'], 0, 'Ricordo passato → -ing.'),
      mcq('My dad stopped ___ ten years ago. Now he\'s healthy.', ['smoking', 'to smoke'], 0, 'Smettere → -ing.'),
    ],
    practice: [
      mcq('We stopped ___ some petrol on the way.', ['buying', 'to buy'], 1, 'Fermarsi per → to.'),
      mcq('I\'ll never forget ___ my first salary.', ['receiving', 'to receive'], 0, 'Ricordo passato.'),
      gap('Don\'t forget ___ (send) me the file!', 'to send', 'Azione da fare → to.'),
      fix('Remember bringing your ID card tomorrow.', 'Remember to bring your ID card tomorrow.', 'Futuro → to.'),
      tr('Ricordati di chiamarmi!', ['Remember to call me!', "Don't forget to call me!"], 'Remember to + base.'),
    ],
    test: [
      mcq('I tried ___ the box but it was too heavy.', ['lifting', 'to lift'], 1, 'Sforzo → try to.'),
      mcq('He forgot ___ the door and the thief got in.', ['locking', 'to lock'], 1, 'Si è dimenticato di farlo → to.'),
      gap('She stopped ___ (talk) when the teacher came in.', 'talking', 'Smettere.'),
      mcq('Do you remember ___ this place when you were a child?', ['visiting', 'to visit'], 0, 'Ricordo passato.'),
      tr('Ho smesso di fumare.', ['I stopped smoking.', "I've stopped smoking.", 'I have stopped smoking.', 'I quit smoking.', "I've given up smoking."], 'Stop + -ing.'),
    ],
    sources: ['Materiale docente: HTEC 8 LEX1 – "Confusing synonyms: REMEMBER (DOING) / REMEMBER (TO DO)"'],
  },

  {
    id: 'm3-confusing-words', module: 3, level: 'B1', minutes: 25,
    title: 'Confusing words: borrow/lend, remember/remind, say/tell, make/do...', titleIt: 'Parole che si confondono',
    weight: { A2: 2, B1: 3, B2: 3 },
    explain: [
      'Queste coppie sono testate continuamente nel multiple-choice cloze (B1 Reading Part 5, B2 Part 1). La tua docente ne ha elencate alcune: impara la STRUTTURA che segue ogni verbo.',
      'BORROW something FROM someone = prendere in prestito DA qualcuno. LEND something TO someone = prestare A qualcuno. "Can I borrow your pen?" = "Can you lend me your pen?"',
      'REMEMBER = ricordare (io ricordo). REMIND someone TO do something / OF something = far ricordare a qualcuno. "Remind me to call Anna." "You remind me of my brother" (mi ricordi mio fratello).',
      'AVAILABLE = disponibile. SUITABLE = adatto. SAY something (to someone) / TELL someone something. MAKE = fabbricare, creare (make a mistake, make a decision, make money). DO = attività, lavoro (do homework, do a job, do exercise, do your best).',
    ],
    rules: [
      { head: ['Parola', 'Significato', 'Struttura / esempio'], rows: [
        ['borrow', 'prendere in prestito', 'borrow sth FROM sb'], ['lend', 'prestare', 'lend sth TO sb / lend sb sth'], ['remember', 'ricordare', 'remember sth / to do'], ['remind', 'far ricordare', 'remind sb TO do / OF sth'],
        ['available', 'disponibile', 'The room is available.'], ['suitable', 'adatto', 'suitable FOR beginners'], ['say', 'dire (parole)', 'say sth (to sb)'], ['tell', 'dire/raccontare a qualcuno', 'tell sb sth, tell the truth, tell a story'],
        ['make', 'fare (creare)', 'a mistake, a decision, a phone call, money, progress'], ['do', 'fare (attività)', 'homework, a course, the shopping, business, your best'],
        ['rob', 'derubare (persona/luogo)', 'rob a bank'], ['steal', 'rubare (oggetto)', 'steal money'], ['actually', 'in realtà (non "attualmente")', 'currently = attualmente'], ['sensible', 'sensato/assennato', 'sensitive = sensibile'],
      ] },
    ],
    examples: [
      { en: 'Could you lend me 10 euros?', it: 'Mi presteresti 10 euro?' },
      { en: 'I borrowed a book from the library.', it: 'Ho preso in prestito un libro dalla biblioteca.' },
      { en: 'Please remind me to send the invoice.', it: 'Ricordami di mandare la fattura, per favore.' },
      { en: 'Is the manager available on Monday?', it: 'Il responsabile è disponibile lunedì?' },
      { en: 'This course is suitable for beginners.', it: 'Questo corso è adatto ai principianti.' },
      { en: 'He told me that he made a mistake.', it: 'Mi ha detto che aveva fatto un errore.' },
    ],
    breakdown: [
      { sentence: 'Can you remind me to call the supplier?', parts: [{ t: 'Can you', role: 'richiesta' }, { t: 'remind me', role: 'remind + persona' }, { t: 'to call the supplier', role: 'to + base' }], it: 'Puoi ricordarmi di chiamare il fornitore?' },
    ],
    errors: [
      { wrong: 'Can you borrow me your pen?', right: 'Can you lend me your pen?', why: 'Dare in prestito = lend.' },
      { wrong: 'Remember me to call him.', right: 'Remind me to call him.', why: 'Far ricordare a qualcuno = remind.' },
      { wrong: 'He said me that...', right: 'He told me that... / He said that...', why: 'Tell + persona; say senza persona (o say to sb).' },
      { wrong: 'make my homework / do a mistake', right: 'do my homework / make a mistake', why: 'Collocazioni fisse.' },
      { wrong: 'Actually I work in Bari (= attualmente).', right: 'Currently / At the moment I work in Bari.', why: 'Actually = in realtà.' },
    ],
    guided: [
      mcq('Can I ___ your charger?', ['lend', 'borrow'], 1, 'Io prendo in prestito → borrow.'),
      mcq('Could you ___ me your car?', ['lend', 'borrow'], 0, 'Tu dai in prestito → lend.'),
      mcq('___ me to buy milk.', ['Remember', 'Remind'], 1, 'Far ricordare a qualcuno → remind.'),
      mcq('I need to ___ a decision.', ['do', 'make'], 1, 'Make a decision.'),
    ],
    practice: [
      mcq('He ___ me a funny story.', ['said', 'told'], 1, 'Tell + persona + cosa.'),
      mcq('Is this film ___ for children?', ['suitable', 'available'], 0, 'Adatto → suitable.'),
      mcq('Sorry, the manager isn\'t ___ right now.', ['suitable', 'available'], 1, 'Disponibile → available.'),
      gap('Have you ___ your homework?', 'done', 'Do homework.'),
      gap('Someone ___ my bike yesterday!', 'stole', 'Steal (oggetto) → stole.'),
      fix('This photo remembers me of my holiday.', 'This photo reminds me of my holiday.', 'Remind sb of sth.'),
      fix('I did a lot of mistakes in the test.', 'I made a lot of mistakes in the test.', 'Make a mistake.'),
      tr('Puoi prestarmi la penna?', ['Can you lend me your pen?', 'Could you lend me your pen?', 'Can I borrow your pen?', 'Could I borrow your pen?'], 'Lend me / borrow.'),
    ],
    test: [
      mcq('I ___ some money from my brother.', ['lent', 'borrowed'], 1, 'Borrow from.'),
      mcq('Can you ___ me of the date of the meeting?', ['remind', 'remember'], 0, 'Remind of.'),
      mcq('She ___ that she was tired.', ['said', 'told'], 0, 'Say that...'),
      mcq('We ___ a lot of business with German companies.', ['make', 'do'], 1, 'Do business.'),
      mcq('The bank was ___ last night.', ['stolen', 'robbed'], 1, 'Rob a bank.'),
      gap('This job isn\'t ___ for me: I hate working at night. (adatto)', 'suitable', 'Suitable.'),
      fix('Can you borrow me 5 euros?', ['Can you lend me 5 euros?', 'Could you lend me 5 euros?'], 'Lend.'),
      tr('In realtà non sono italiano.', ["Actually, I'm not Italian.", "Actually I'm not Italian.", 'Actually, I am not Italian.'], 'Actually = in realtà.'),
    ],
    sources: ['Materiale docente: HTEC 8 LEX1 – Borrow vs lend, remember vs remind, available, suitable'],
  },

  {
    id: 'm3-reported', module: 3, level: 'B1', minutes: 25, prereq: ['m3-past-perfect'],
    title: 'Reported speech', titleIt: 'Il discorso indiretto',
    weight: { A2: 1, B1: 3, B2: 3 },
    explain: [
      'Per riferire ciò che qualcuno ha detto, si usa il discorso indiretto. Se il verbo introduttivo è al passato (said, told), i tempi verbali "fanno un passo indietro": present → past, past → past perfect, will → would, can → could.',
      'Cambiano anche pronomi ed espressioni di tempo: now → then, today → that day, tomorrow → the next day, yesterday → the day before, here → there.',
      'Domande: si usa l\'ordine della frase affermativa (niente do/did): "Where do you live?" → She asked me where I lived. Domande sì/no con IF/WHETHER: "Are you ready?" → He asked if I was ready.',
      'Ordini: tell/ask someone (not) to do: "Close the door" → He told me to close the door.',
    ],
    rules: [
      { head: ['Diretto', 'Indiretto'], rows: [
        ['"I work here."', 'He said (that) he worked there.'], ['"I\'m working."', 'She said she was working.'], ['"I saw it."', 'He said he had seen it.'],
        ['"I will call you."', 'She said she would call me.'], ['"I can help."', 'He said he could help.'], ['"Where is the office?"', 'She asked where the office was.'], ['"Don\'t touch it!"', 'He told me not to touch it.'],
      ] },
    ],
    examples: [
      { en: 'The manager said that the meeting was cancelled.', it: 'Il responsabile ha detto che la riunione era annullata.' },
      { en: 'They told me they would send a replacement.', it: 'Mi hanno detto che avrebbero mandato una sostituzione.' },
      { en: 'She asked me if I had finished the report.', it: 'Mi ha chiesto se avessi finito il report.' },
      { en: 'The technician told us not to open the panel.', it: 'Il tecnico ci ha detto di non aprire il pannello.' },
    ],
    breakdown: [
      { sentence: 'He asked me where I worked.', parts: [{ t: 'He asked me', role: 'verbo introduttivo' }, { t: 'where', role: 'parola interrogativa' }, { t: 'I worked', role: 'ordine affermativo, tempo indietro' }], it: 'Mi ha chiesto dove lavoravo.' },
    ],
    errors: [
      { wrong: 'He asked me where did I live.', right: 'He asked me where I lived.', why: 'Nelle domande indirette niente do/did e niente inversione.' },
      { wrong: 'She said me that...', right: 'She told me that... / She said that...', why: 'Tell + persona.' },
      { wrong: 'He told me don\'t do it.', right: 'He told me not to do it.', why: 'Ordine negativo: not to.' },
    ],
    guided: [
      mcq('"I am tired." → She said she ___ tired.', ['is', 'was', 'were'], 1, 'Present → past.'),
      mcq('"I will help you." → He said he ___ help me.', ['will', 'would'], 1, 'Will → would.'),
      mcq('"Are you hungry?" → She asked me ___ I was hungry.', ['that', 'if', 'what'], 1, 'Domanda sì/no → if.'),
    ],
    practice: [
      gap('"I can\'t come." → He said he ___ come.', ["couldn't", 'could not'], 'Can\'t → couldn\'t.'),
      gap('"Wait here!" → She told me ___ wait there.', 'to', 'Ordine → to + base.'),
      fix('He asked me what time did the train leave.', 'He asked me what time the train left.', 'Niente did, ordine affermativo.'),
      order('She told me not to worry.', 'Tell + persona + not to.'),
      tr('Mi ha detto che era stanco.', ['He told me he was tired.', 'He told me that he was tired.', 'He said he was tired.', 'He said that he was tired.'], 'Tell me / say + past.'),
    ],
    test: [
      mcq('"I saw the film." → He said he ___ the film.', ['saw', 'had seen', 'has seen'], 1, 'Past → past perfect.'),
      gap('"Where do you work?" → She asked me where I ___.', 'worked', 'Ordine affermativo + past.'),
      mcq('"Don\'t be late!" → He told us ___ late.', ["don't be", 'not to be', 'to not'], 1, 'Not to + base.'),
      fix('She said me she was busy.', ['She told me she was busy.', 'She said she was busy.', 'She told me that she was busy.', 'She said that she was busy.'], 'Tell me / said.'),
      tr('Mi ha chiesto se parlavo inglese.', ['He asked me if I spoke English.', 'She asked me if I spoke English.', 'He asked me whether I spoke English.', 'She asked me whether I spoke English.'], 'Asked + if + past.'),
    ],
  },

  {
    id: 'm3-too-enough', module: 3, level: 'B1', minutes: 15,
    title: 'Too, enough, so, such', titleIt: 'Too, enough, so, such',
    weight: { A2: 2, B1: 3, B2: 3 },
    explain: [
      'TOO + aggettivo = troppo (in senso negativo): "It\'s too expensive" (non posso comprarlo).',
      'ENOUGH va DOPO l\'aggettivo e PRIMA del nome: "He isn\'t old enough" / "We don\'t have enough time".',
      'SO + aggettivo e SUCH (a/an) + (aggettivo) + nome = così / tale: "It was so cold!" / "It was such a cold day!" Spesso seguiti da THAT per la conseguenza: "It was so late that we took a taxi."',
    ],
    rules: [
      { head: ['Struttura', 'Esempio'], rows: [['too + agg. (+ to + base)', 'too heavy to lift'], ['agg. + enough (+ to + base)', 'strong enough to lift it'], ['enough + nome', 'enough money'], ['so + agg.', 'so beautiful'], ['such + a/an + agg. + nome', 'such a beautiful day'], ['such + agg. + nome plurale/non num.', 'such good people / such bad weather']] },
    ],
    examples: [
      { en: 'This box is too heavy to carry.', it: 'Questa scatola è troppo pesante da portare.' },
      { en: 'The cable isn\'t long enough.', it: 'Il cavo non è abbastanza lungo.' },
      { en: 'We haven\'t got enough spare parts.', it: 'Non abbiamo abbastanza pezzi di ricambio.' },
      { en: 'It was such an interesting course!', it: 'È stato un corso così interessante!' },
    ],
    breakdown: [
      { sentence: 'The room was so noisy that I couldn\'t concentrate.', parts: [{ t: 'The room was', role: 'soggetto + verbo' }, { t: 'so noisy', role: 'so + aggettivo' }, { t: 'that I couldn\'t concentrate', role: 'conseguenza' }], it: 'La stanza era così rumorosa che non riuscivo a concentrarmi.' },
    ],
    errors: [
      { wrong: 'enough old', right: 'old enough', why: 'Enough va dopo l\'aggettivo.' },
      { wrong: 'so a nice day', right: 'such a nice day', why: 'Con il nome: such a.' },
      { wrong: 'It\'s too much expensive.', right: 'It\'s too expensive.', why: 'Too + aggettivo (senza much).' },
    ],
    guided: [
      mcq('He isn\'t ___ to drive.', ['enough old', 'old enough'], 1, 'Aggettivo + enough.'),
      mcq('It was ___ a long meeting!', ['so', 'such'], 1, 'Such a + nome.'),
      mcq('The music is ___ loud. Turn it down!', ['too', 'enough'], 0, 'Troppo → too.'),
    ],
    practice: [
      gap('We don\'t have ___ chairs for everyone.', 'enough', 'Enough + nome.'),
      gap('The test was ___ difficult that nobody passed.', 'so', 'So + aggettivo + that.'),
      fix('It\'s too much cold to go out.', "It's too cold to go out.", 'Too + aggettivo.'),
      tr('È troppo tardi.', ["It's too late.", 'It is too late.'], 'Too + aggettivo.'),
    ],
    test: [
      mcq('She\'s ___ a good engineer.', ['so', 'such'], 1, 'Such a + nome.'),
      gap('Is the water warm ___ to swim?', 'enough', 'Agg. + enough.'),
      mcq('I\'m ___ tired to go out tonight.', ['so', 'too', 'enough'], 1, 'Too + agg. + to.'),
      fix('They are such nice.', ['They are so nice.', 'They are such nice people.'], 'So + aggettivo.'),
      tr('Non ho abbastanza tempo.', ["I don't have enough time.", "I haven't got enough time.", 'I do not have enough time.'], 'Enough + nome.'),
    ],
  },

  {
    id: 'm3-linkers', module: 3, level: 'B1', minutes: 20, prereq: ['m1-connectors'],
    title: 'B1 linking words: although, however, while, in order to...', titleIt: 'Connettivi B1 per scrivere meglio',
    weight: { A2: 1, B1: 3, B2: 3 },
    explain: [
      'Per il criterio "Organisation" del Writing B1/B2 devi usare connettivi più vari di and/but/so. Ecco i più utili.',
      'CONTRASTO: although + frase (anche se), however (tuttavia, a inizio frase seguito da virgola), while/whereas (mentre, per confrontare), despite/in spite of + nome o -ing.',
      'AGGIUNTA: also, as well as, moreover/what\'s more (inoltre). SCOPO: to / in order to + base, so that + frase. CAUSA: because, as, since; because of + nome. CONSEGUENZA: so, therefore, as a result.',
      'SEQUENZA (storie): first, then, after that, later, finally, in the end, suddenly.',
    ],
    rules: [
      { head: ['Funzione', 'Connettivi', 'Esempio'], rows: [
        ['contrasto', 'although, however, but, despite', 'Although it was late, we continued working.'], ['aggiunta', 'also, as well as, moreover', 'It\'s cheap. Moreover, it\'s reliable.'],
        ['scopo', 'to, in order to, so that', 'I study English in order to work abroad.'], ['causa', 'because, as, because of', 'The line stopped because of a fault.'],
        ['conseguenza', 'so, therefore, as a result', 'The sensor was broken. Therefore, the robot stopped.'], ['sequenza', 'first, then, suddenly, finally', 'Suddenly, the alarm went off.'],
      ] },
    ],
    examples: [
      { en: 'Although I was tired, I finished the project.', it: 'Anche se ero stanco, ho finito il progetto.' },
      { en: 'The job is well paid. However, it is very stressful.', it: 'Il lavoro è ben pagato. Tuttavia, è molto stressante.' },
      { en: 'Despite the rain, the event was a success.', it: 'Nonostante la pioggia, l\'evento è stato un successo.' },
      { en: 'I\'m saving money in order to buy a car.', it: 'Sto risparmiando per comprare un\'auto.' },
    ],
    breakdown: [
      { sentence: 'Despite being expensive, the new robot saves time.', parts: [{ t: 'Despite', role: 'contrasto' }, { t: 'being expensive', role: '-ing (dopo despite)' }, { t: 'the new robot saves time', role: 'frase principale' }], it: 'Pur essendo costoso, il nuovo robot fa risparmiare tempo.' },
    ],
    errors: [
      { wrong: 'Despite it was raining...', right: 'Although it was raining... / Despite the rain...', why: 'Despite + nome/-ing; although + frase.' },
      { wrong: 'I came here for study.', right: 'I came here to study.', why: 'Scopo con un verbo: to + base.' },
      { wrong: 'However it is cheap, ...', right: 'Although it is cheap, ...', why: 'However collega due frasi separate.' },
    ],
    guided: [
      mcq('___ it was raining, we played football.', ['Although', 'Despite', 'However'], 0, 'Although + frase.'),
      mcq('___ the traffic, I arrived on time.', ['Although', 'Despite'], 1, 'Despite + nome.'),
      mcq('I went to the shop ___ buy some bread.', ['for', 'to'], 1, 'Scopo: to + base.'),
    ],
    practice: [
      gap('The flat is small. ___, it\'s in a great position.', 'However', 'Contrasto tra due frasi.'),
      gap('The flight was cancelled because ___ the storm.', 'of', 'Because of + nome.'),
      mcq('She is very shy, ___ her sister is very outgoing.', ['whereas', 'despite', 'so'], 0, 'Confronto → whereas/while.'),
      fix('Despite it was expensive, I bought it.', ['Although it was expensive, I bought it.', 'Despite the price, I bought it.', 'Despite being expensive, I bought it.'], 'Despite + nome/-ing.'),
      tr('Studio inglese per trovare un lavoro migliore.', ["I'm studying English to find a better job.", 'I study English to find a better job.', "I'm studying English in order to find a better job.", 'I study English in order to find a better job.'], 'Scopo: to / in order to.'),
    ],
    test: [
      mcq('___ he studied hard, he failed the exam.', ['Although', 'Despite', 'Because'], 0, 'Contrasto + frase.'),
      mcq('The machine broke down. ___, production stopped.', ['Although', 'As a result', 'Despite'], 1, 'Conseguenza.'),
      gap('In spite ___ the problems, we finished on time.', 'of', 'In spite of.'),
      mcq('I left early ___ that I could catch the train.', ['so', 'for', 'to'], 0, 'So that + frase.'),
      fix('I called him for ask about the meeting.', 'I called him to ask about the meeting.', 'Scopo: to.'),
      tr('Anche se ero stanco, sono andato al lavoro.', ['Although I was tired, I went to work.', 'Even though I was tired, I went to work.', 'Although I was tired I went to work.'], 'Although + frase.'),
    ],
    sources: ['Cambridge compact B1 p.98 – linking words (and, but, because, although, also, as well)'],
  },

  {
    id: 'm3-phrasal-verbs', module: 3, level: 'B1', minutes: 20,
    title: 'Common phrasal verbs (B1)', titleIt: 'Phrasal verbs essenziali B1',
    weight: { A2: 1, B1: 3, B2: 3 },
    explain: [
      'Un phrasal verb è verbo + particella (up, out, off, on...) con un significato spesso nuovo: give up = arrendersi/smettere, look for = cercare.',
      'Non si possono tradurre parola per parola: impara ognuno come una parola nuova con un esempio. Questi sono i più frequenti negli esami B1 e nel lavoro.',
      'Alcuni si separano con il pronome: "Turn it off" (non "turn off it").',
    ],
    rules: [
      { head: ['Phrasal verb', 'Significato', 'Esempio'], rows: [
        ['look for', 'cercare', 'I\'m looking for a job.'], ['look after', 'prendersi cura di', 'She looks after her brother.'], ['look forward to (+ -ing)', 'non vedere l\'ora di', 'I look forward to hearing from you.'],
        ['find out', 'scoprire', 'Find out what happened.'], ['give up', 'smettere/arrendersi', 'Don\'t give up!'], ['turn on / off', 'accendere / spegnere', 'Turn off the machine.'],
        ['set up', 'installare, avviare', 'We set up the new line.'], ['break down', 'guastarsi', 'The machine broke down.'], ['fill in', 'compilare', 'Fill in the form.'],
        ['get on (well) with', 'andare d\'accordo con', 'I get on well with my colleagues.'], ['carry on', 'continuare', 'Carry on working.'], ['run out of', 'esaurire', 'We\'ve run out of paper.'],
        ['pick up', 'andare a prendere/raccogliere', 'I\'ll pick you up at 8.'], ['take off', 'decollare/togliersi', 'The plane took off.'], ['get back to', 'ricontattare', 'Please get back to me asap.'],
      ] },
    ],
    examples: [
      { en: 'One of our machines has broken down.', it: 'Una delle nostre macchine si è guastata.', note: 'Dall\'email della docente.' },
      { en: 'Please get back to me asap.', it: 'Per favore ricontattami il prima possibile.', note: 'Dagli appunti sulle email informali.' },
      { en: 'I look forward to hearing from you.', it: 'Resto in attesa di una sua risposta.' },
      { en: 'We\'ve run out of spare parts.', it: 'Abbiamo esaurito i pezzi di ricambio.' },
    ],
    breakdown: [
      { sentence: 'Could you fill in this form, please?', parts: [{ t: 'Could you', role: 'richiesta' }, { t: 'fill in', role: 'phrasal verb (compilare)' }, { t: 'this form', role: 'oggetto' }], it: 'Potresti compilare questo modulo, per favore?' },
    ],
    errors: [
      { wrong: 'I look forward to hear from you.', right: 'I look forward to hearing from you.', why: 'Look forward to + -ing (to è una preposizione).' },
      { wrong: 'Turn off it.', right: 'Turn it off.', why: 'Il pronome va in mezzo.' },
    ],
    guided: [
      mcq('I\'m ___ my keys. Have you seen them?', ['looking for', 'looking after'], 0, 'Cercare = look for.'),
      mcq('Our car ___ on the motorway.', ['broke down', 'gave up'], 0, 'Guastarsi = break down.'),
      mcq('Please ___ the form.', ['fill in', 'find out'], 0, 'Compilare = fill in.'),
    ],
    practice: [
      gap('I look forward to ___ (meet) you.', 'meeting', 'To + -ing.'),
      gap('We\'ve run ___ of coffee.', 'out', 'Run out of.'),
      mcq('Don\'t ___! You can do it!', ['give up', 'set up'], 0, 'Arrendersi.'),
      fix('Turn off it, please.', 'Turn it off, please.', 'Pronome in mezzo.'),
      tr('Vado d\'accordo con i miei colleghi.', ['I get on well with my colleagues.', 'I get on with my colleagues.', 'I get along with my colleagues.', 'I get along well with my colleagues.'], 'Get on (well) with.'),
    ],
    test: [
      mcq('Who ___ your dog when you are on holiday?', ['looks after', 'looks for'], 0, 'Prendersi cura.'),
      mcq('We need to ___ why the system stopped.', ['find out', 'turn off'], 0, 'Scoprire.'),
      mcq('The technicians ___ the new robot yesterday.', ['set up', 'gave up'], 0, 'Installare.'),
      gap('Please get ___ to me as soon as possible.', 'back', 'Get back to.'),
      fix('I look forward to see you.', 'I look forward to seeing you.', 'To + -ing.'),
      tr('Spegni la macchina, per favore.', ['Turn off the machine, please.', 'Please turn off the machine.', 'Switch off the machine, please.', 'Please switch off the machine.'], 'Turn/switch off.'),
    ],
    sources: ['Materiale docente: email (machine has broken down; get back to me asap; look forward to hearing from you)'],
  },
]
