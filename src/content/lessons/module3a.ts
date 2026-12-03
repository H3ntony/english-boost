import type { Lesson } from '../../types/content'
import { fix, gap, mcq, order, tr } from '../helpers'

/** MODULO 3 — Grammatica B1 (parte A: tempi verbali e strutture) */
export const module3a: Lesson[] = [
  {
    id: 'm3-pp-continuous', module: 3, level: 'B1', minutes: 25, prereq: ['m2-present-perfect'],
    title: 'Present perfect continuous, for and since', titleIt: 'Present perfect continuous e la durata (for/since)',
    weight: { A2: 1, B1: 3, B2: 3 },
    explain: [
      'Il present perfect continuous (HAVE/HAS BEEN + -ING) esprime la DURATA di un\'azione iniziata nel passato e ancora in corso (o appena finita, con effetti visibili). "I\'ve been studying English for two hours." "She\'s been living here since she started at Cuccovillo" (esempio della docente).',
      'Dagli appunti della docente: Present perfect SIMPLE = esperienze di vita e durata dei verbi di STATO (I\'ve known him for years); Present perfect CONTINUOUS = durata delle AZIONI (I\'ve been working all day).',
      'Il simple sottolinea il RISULTATO o il NUMERO ("I\'ve written three emails"); il continuous sottolinea l\'ATTIVITÀ e la durata ("I\'ve been writing emails all morning").',
      'La domanda tipica è HOW LONG...? "How long have you been learning English?" In italiano diciamo "Da quanto tempo studi...?" con il PRESENTE: è un errore frequentissimo tradurre col presente.',
    ],
    rules: [
      { head: ['', 'Forma', 'Esempio'], rows: [['+', 'S + have/has been + -ing', 'I\'ve been waiting for an hour.'], ['−', 'S + haven\'t/hasn\'t been + -ing', 'He hasn\'t been working.'], ['?', 'Have/Has + S + been + -ing?', 'How long have you been waiting?']] },
      { title: 'FOR e SINCE', head: ['FOR (per il PERiodo di)', 'SINCE (DA QUANDO – momento preciso)'], rows: [['for two hours', 'since 9 o\'clock'], ['for three years', 'since 2022'], ['for a long time', 'since I was a child'], ['for ages', 'since Monday']] },
    ],
    examples: [
      { en: 'I\'ve been working on this project since January.', it: 'Lavoro a questo progetto da gennaio.' },
      { en: 'How long have you been studying at the ITS?', it: 'Da quanto tempo studi all\'ITS?' },
      { en: 'You look tired. – Yes, I\'ve been running.', it: 'Sembri stanco. – Sì, ho corso.', note: 'Effetto visibile.' },
      { en: 'I\'ve known Luca for ten years.', it: 'Conosco Luca da dieci anni.', note: 'Know = stato → simple.' },
    ],
    breakdown: [
      { sentence: 'She has been living here since she started at Cuccovillo.', parts: [{ t: 'She', role: 'soggetto' }, { t: 'has been living', role: 'present perfect continuous (durata)' }, { t: 'here', role: 'luogo' }, { t: 'since she started...', role: 'da quando (momento preciso)' }], it: 'Vive qui da quando ha iniziato al Cuccovillo.' },
    ],
    errors: [
      { wrong: 'I study English since three years.', right: 'I have been studying English for three years.', why: 'Durata fino ad ora → present perfect continuous + for.' },
      { wrong: 'How long are you living here?', right: 'How long have you been living here?', why: 'How long (fino ad ora) → present perfect.' },
      { wrong: 'I\'ve been knowing him for years.', right: 'I\'ve known him for years.', why: 'Know è un verbo di stato → simple.' },
    ],
    guided: [
      mcq('I\'ve been waiting ___ 20 minutes.', ['for', 'since'], 0, 'Periodo → for.'),
      mcq('She\'s been working here ___ 2021.', ['for', 'since'], 1, 'Momento preciso → since.'),
      gap('How long ___ you been learning English?', 'have', 'How long have you been...?', 'ausiliare'),
      mcq('I ___ him since primary school.', ["'ve known", "'ve been knowing"], 0, 'Know: verbo di stato.'),
    ],
    practice: [
      gap('They ___ (play) video games all afternoon.', ["have been playing", "'ve been playing"], 'Durata di un\'azione.'),
      mcq('I\'ve ___ three reports today.', ['written', 'been writing'], 0, 'Numero/risultato → simple.'),
      fix('I work here since 2022.', ["I have worked here since 2022.", "I've worked here since 2022.", "I've been working here since 2022.", 'I have been working here since 2022.'], 'Durata fino ad ora → present perfect.'),
      fix('How long do you study at the ITS?', ['How long have you been studying at the ITS?', 'How long have you studied at the ITS?'], 'How long → present perfect.'),
      tr('Aspetto da un\'ora.', ["I've been waiting for an hour.", 'I have been waiting for an hour.'], 'Durata → have been + -ing + for.'),
    ],
    test: [
      mcq('It ___ all day. The streets are wet.', ['has rained', 'has been raining'], 1, 'Attività prolungata con effetto visibile.'),
      gap('We\'ve lived in this town ___ I was born.', 'since', 'Since + frase (momento).'),
      gap('He has been learning German ___ six months.', 'for', 'Periodo.'),
      fix('I\'m living here for two years.', ["I've been living here for two years.", 'I have been living here for two years.', "I've lived here for two years.", 'I have lived here for two years.'], 'Present perfect per la durata.'),
      mcq('How many cups of coffee ___ today?', ['have you had', 'have you been having'], 0, 'How many → simple.'),
      tr('Da quanto tempo lavori qui?', ['How long have you been working here?', 'How long have you worked here?'], 'How long + present perfect.'),
    ],
    sources: ['Materiale docente: HTEC 8 LEX1 – Present perfect simple vs continuous, FOR/SINCE', 'Materiale docente: HTEC8 BASIC COMPARATIVE GRAMMAR SCHEME (She\'s been living here since...)'],
  },

  {
    id: 'm3-past-perfect', module: 3, level: 'B1', minutes: 20, prereq: ['m1-past-simple', 'm2-irregular-verbs'],
    title: 'Past perfect', titleIt: 'Past perfect (trapassato)',
    weight: { A2: 1, B1: 3, B2: 3 },
    explain: [
      'Il past perfect (HAD + participio) indica un\'azione avvenuta PRIMA di un\'altra azione passata. È il "trapassato prossimo" italiano (avevo fatto).',
      '"When I arrived at the station, the train had left." = il treno era partito PRIMA che arrivassi. Confronta: "When I arrived, the train left" = è partito nel momento in cui sono arrivato.',
      'È molto utile nelle storie (B1 Writing Part 2): rende la narrazione più ricca e mostra un range di tempi verbali, che migliora il punteggio "Language".',
    ],
    rules: [
      { head: ['', 'Forma', 'Esempio'], rows: [['+', 'S + had + participio', 'She had finished.'], ['−', 'S + hadn\'t + participio', 'I hadn\'t seen it.'], ['?', 'Had + S + participio?', 'Had you met him before?']] },
      { title: 'Parole chiave', head: ['Inglese', 'Italiano'], rows: [['before / after', 'prima / dopo'], ['already / just', 'già / appena'], ['by the time', 'quando ormai'], ['never ... before', 'mai ... prima']] },
    ],
    examples: [
      { en: 'I had never seen a robot like that before.', it: 'Non avevo mai visto un robot così prima.' },
      { en: 'By the time we arrived, the meeting had started.', it: 'Quando siamo arrivati, la riunione era già iniziata.' },
      { en: 'She was tired because she had worked all night.', it: 'Era stanca perché aveva lavorato tutta la notte.' },
    ],
    breakdown: [
      { sentence: 'When I got home, I realised I had lost my keys.', parts: [{ t: 'When I got home', role: 'azione passata (past simple)' }, { t: 'I realised', role: 'azione passata' }, { t: 'I had lost my keys', role: 'azione ancora precedente (past perfect)' }], it: 'Quando sono arrivato a casa, mi sono accorto che avevo perso le chiavi.' },
    ],
    errors: [
      { wrong: 'When I arrived, the film started (= era già iniziato).', right: 'When I arrived, the film had started.', why: 'Azione precedente → past perfect.' },
      { wrong: 'I had went.', right: 'I had gone.', why: 'Had + participio (3ª forma).' },
    ],
    guided: [
      mcq('When we got to the cinema, the film ___.', ['already started', 'had already started'], 1, 'Prima del nostro arrivo → past perfect.'),
      gap('She ___ (never / fly) before her trip to London.', 'had never flown', 'Fly – flew – flown.', 'had + participio'),
      mcq('I didn\'t go to the party because I ___ my leg.', ['broke', 'had broken'], 1, 'Causa precedente.'),
    ],
    practice: [
      gap('By the time the technician arrived, we ___ (fix) the problem.', 'had fixed', 'Prima dell\'arrivo.'),
      fix('After I had ate, I went out.', 'After I had eaten, I went out.', 'Participio: eaten.'),
      order('They had left before we arrived.', 'S + had + participio + before.'),
      tr('Non avevo mai visto una fabbrica così grande.', ['I had never seen such a big factory.', "I'd never seen such a big factory.", 'I had never seen a factory so big.', 'I had never seen a factory that big.'], 'Had never + participio.'),
    ],
    test: [
      mcq('When I opened the fridge, someone ___ my sandwich.', ['ate', 'had eaten'], 1, 'Azione precedente.'),
      gap('She told me she ___ (lose) her phone.', 'had lost', 'Past perfect.'),
      mcq('He was nervous because he ___ an interview before.', ["hadn't had", "didn't have"], 0, 'Mai prima → past perfect.'),
      fix('When I arrived the bus has left.', ['When I arrived the bus had left.', 'When I arrived, the bus had left.'], 'Had + participio.'),
      tr('Quando sono arrivato, erano già partiti.', ['When I arrived, they had already left.', 'When I arrived they had already left.'], 'Had already + participio.'),
    ],
  },

  {
    id: 'm3-used-to', module: 3, level: 'B1', minutes: 15, prereq: ['m1-past-simple'],
    title: 'Used to and would', titleIt: 'Used to: abitudini passate',
    weight: { A2: 1, B1: 3, B2: 2 },
    explain: [
      'USED TO + verbo base descrive abitudini o stati del passato che ORA NON SONO PIÙ VERI. Corrisponde all\'imperfetto italiano: "I used to play football" = giocavo a calcio (ora no).',
      'Negativa e domanda: DIDN\'T USE TO / DID YOU USE TO (senza -d). "I didn\'t use to like coffee." "Did you use to live here?"',
      'Non confondere con BE USED TO + -ing = essere abituato: "I\'m used to working at night" (sono abituato a lavorare di notte).',
    ],
    rules: [
      { head: ['', 'Forma', 'Esempio'], rows: [['+', 'S + used to + base', 'I used to live in Rome.'], ['−', 'S + didn\'t use to + base', 'I didn\'t use to work.'], ['?', 'Did + S + use to + base?', 'Did you use to play?']] },
    ],
    examples: [
      { en: 'I used to hate English at school.', it: 'A scuola odiavo l\'inglese.' },
      { en: 'Factories used to need many more workers.', it: 'Le fabbriche avevano bisogno di molti più operai.' },
      { en: 'Did you use to have long hair?', it: 'Avevi i capelli lunghi?' },
      { en: 'I\'m used to getting up early.', it: 'Sono abituato ad alzarmi presto.' },
    ],
    breakdown: [
      { sentence: 'We didn\'t use to have a computer at home.', parts: [{ t: 'We', role: 'soggetto' }, { t: 'didn\'t use to', role: 'negativa (use senza -d)' }, { t: 'have', role: 'verbo base' }, { t: 'a computer at home', role: 'resto' }], it: 'Non avevamo un computer a casa.' },
    ],
    errors: [
      { wrong: 'I use to play tennis (passato).', right: 'I used to play tennis.', why: 'Affermativa: used to.' },
      { wrong: 'Did you used to...?', right: 'Did you use to...?', why: 'Dopo did: use (senza -d).' },
      { wrong: 'I\'m used to work at night.', right: 'I\'m used to working at night.', why: 'Be used to + -ing.' },
    ],
    guided: [
      mcq('When I was a child, I ___ play outside every day.', ['use to', 'used to'], 1, 'Affermativa passata.'),
      mcq('Did you ___ wear glasses?', ['use to', 'used to'], 0, 'Dopo did: use to.'),
      gap('She ___ (non) use to like vegetables.', "didn't", 'Negativa: didn\'t use to.', 'negazione'),
    ],
    practice: [
      gap('There ___ to be a cinema here, but now it\'s a supermarket.', 'used', 'There used to be.'),
      fix('I didn\'t used to like maths.', "I didn't use to like maths.", 'Didn\'t use to.'),
      mcq('I\'m used to ___ by train.', ['travel', 'travelling'], 1, 'Be used to + -ing.'),
      tr('Da bambino giocavo a calcio.', ['When I was a child, I used to play football.', 'I used to play football when I was a child.', 'As a child, I used to play football.'], 'Used to = imperfetto.'),
    ],
    test: [
      mcq('My grandfather ___ work in a steel factory.', ['used to', 'was used to'], 0, 'Abitudine passata.'),
      gap('___ you use to live in Bari?', 'Did', 'Domanda: Did you use to...?'),
      fix('We use to go to the beach every summer when we were young.', 'We used to go to the beach every summer when we were young.', 'Used to.'),
      mcq('Now I\'m used to ___ English at work.', ['speak', 'speaking'], 1, 'Be used to + -ing.'),
      tr('Prima non mi piaceva il caffè.', ["I didn't use to like coffee.", 'I did not use to like coffee.'], 'Didn\'t use to.'),
    ],
  },

  {
    id: 'm3-second-conditional', module: 3, level: 'B1', minutes: 20, prereq: ['m2-conditionals-01'],
    title: 'Second conditional', titleIt: 'Periodo ipotetico di 2° tipo',
    weight: { A2: 1, B1: 3, B2: 3 },
    explain: [
      'Il SECOND CONDITIONAL descrive situazioni IMMAGINARIE o poco probabili nel presente/futuro: IF + past simple, WOULD + verbo base. "If I had more money, I would buy a car" (Se avessi... comprerei...).',
      'Il past simple qui NON indica il passato: indica che la situazione è irreale. In italiano usiamo il congiuntivo (se avessi) e il condizionale (comprerei).',
      'Con il verbo be si usa spesso WERE per tutte le persone: "If I were you, I would accept the job" (Se fossi in te... = per dare consigli).',
      'Confronto: "If I win the lottery..." (1°: ci credo) vs "If I won the lottery..." (2°: improbabile).',
    ],
    rules: [
      { head: ['Frase con IF', 'Frase principale', 'Esempio'], rows: [['if + past simple', 'would / could / might + base', 'If I lived in London, I would speak English every day.'], ['if I were you', 'I would / I wouldn\'t', 'If I were you, I wouldn\'t do that.']] },
    ],
    examples: [
      { en: 'If I had more time, I would study more.', it: 'Se avessi più tempo, studierei di più.' },
      { en: 'What would you do if you lost your job?', it: 'Cosa faresti se perdessi il lavoro?' },
      { en: 'If I were you, I would apply for that job.', it: 'Se fossi in te, mi candiderei per quel lavoro.' },
      { en: 'If the robot was faster, we could produce more.', it: 'Se il robot fosse più veloce, potremmo produrre di più.' },
    ],
    breakdown: [
      { sentence: 'If I spoke better English, I would work abroad.', parts: [{ t: 'If I spoke better English', role: 'condizione irreale (past simple)' }, { t: 'I would work abroad', role: 'conseguenza (would + base)' }], it: 'Se parlassi meglio l\'inglese, lavorerei all\'estero.' },
    ],
    errors: [
      { wrong: 'If I would have money, I would buy it.', right: 'If I had money, I would buy it.', why: 'Dopo if: past simple, non would.' },
      { wrong: 'If I am you, I will...', right: 'If I were you, I would...', why: 'Consiglio: If I were you + would.' },
    ],
    guided: [
      mcq('If I ___ rich, I would travel the world.', ['am', 'were', 'would be'], 1, 'Irreale: were.'),
      mcq('If she studied more, she ___ pass.', ['will', 'would'], 1, 'Would + base.'),
      gap('If I ___ (have) a car, I would drive to work.', 'had', 'Past simple dopo if.', 'past simple'),
    ],
    practice: [
      gap('What ___ you do if you won a million euros?', 'would', 'What would you do...?'),
      fix('If I would know the answer, I would tell you.', ['If I knew the answer, I would tell you.', "If I knew the answer, I'd tell you."], 'If + past simple.'),
      mcq('If I ___ you, I\'d talk to the manager.', ['was', 'were', 'am'], 1, 'If I were you.'),
      tr('Se avessi più tempo, imparerei il tedesco.', ['If I had more time, I would learn German.', "If I had more time, I'd learn German."], 'If + past, would + base.'),
    ],
    test: [
      mcq('If we ___ a bigger factory, we could hire more people.', ['have', 'had', 'would have'], 1, 'Irreale → past simple.'),
      gap('I ___ (buy) a house if I had enough money.', ['would buy', "'d buy"], 'Would + base.'),
      mcq('Which is the 2nd conditional?', ['If it rains, I\'ll stay home.', 'If it rained, I\'d stay home.', 'If it rains, I stay home.'], 1, 'If + past, would.'),
      fix('If I am you, I will accept.', ["If I were you, I would accept.", "If I were you, I'd accept."], 'Consiglio.'),
      tr('Se fossi in te, studierei di più.', ['If I were you, I would study more.', "If I were you, I'd study more.", 'If I was you, I would study more.'], 'If I were you.'),
    ],
  },

  {
    id: 'm3-passive', module: 3, level: 'B1', minutes: 25, prereq: ['m2-irregular-verbs'],
    title: 'The passive', titleIt: 'La forma passiva',
    weight: { A2: 1, B1: 3, B2: 3 },
    explain: [
      'Il passivo si usa quando è più importante l\'AZIONE o l\'OGGETTO rispetto a chi compie l\'azione. È molto frequente nei testi tecnici, nei manuali e nei processi industriali: "The parts are checked by a robot."',
      'Forma: BE (al tempo giusto) + PARTICIPIO. Il tempo verbale si vede dal verbo BE: is made (presente), was made (passato), has been made (present perfect), will be made (futuro), can be made (modale).',
      'Chi compie l\'azione si introduce con BY: "The machine was designed by our engineers." Spesso si omette.',
    ],
    rules: [
      { head: ['Tempo', 'Attiva', 'Passiva'], rows: [
        ['present simple', 'They make cars here.', 'Cars are made here.'], ['past simple', 'They built the plant in 1990.', 'The plant was built in 1990.'],
        ['present perfect', 'Someone has stolen my bike.', 'My bike has been stolen.'], ['future', 'They will deliver it tomorrow.', 'It will be delivered tomorrow.'],
        ['modale', 'You must wear gloves.', 'Gloves must be worn.'], ['present continuous', 'They are repairing the line.', 'The line is being repaired.'],
      ] },
    ],
    examples: [
      { en: 'This machine is controlled by a PLC.', it: 'Questa macchina è controllata da un PLC.' },
      { en: 'The first industrial robot was installed in 1961.', it: 'Il primo robot industriale fu installato nel 1961.' },
      { en: 'The order will be shipped next week.', it: 'L\'ordine sarà spedito la settimana prossima.' },
      { en: 'Safety glasses must be worn at all times.', it: 'Gli occhiali di sicurezza devono essere indossati sempre.' },
    ],
    breakdown: [
      { sentence: 'The data is sent to the cloud every minute.', parts: [{ t: 'The data', role: 'soggetto (riceve l\'azione)' }, { t: 'is sent', role: 'be + participio (presente passivo)' }, { t: 'to the cloud', role: 'destinazione' }, { t: 'every minute', role: 'tempo' }], it: 'I dati vengono inviati al cloud ogni minuto.' },
    ],
    errors: [
      { wrong: 'The car was repair yesterday.', right: 'The car was repaired yesterday.', why: 'Serve il participio.' },
      { wrong: 'It is made from Germany.', right: 'It is made in Germany.', why: 'Made in (luogo), made of/from (materiale).' },
      { wrong: 'My phone has stolen.', right: 'My phone has been stolen.', why: 'Present perfect passivo: has been + participio.' },
    ],
    guided: [
      mcq('English ___ all over the world.', ['speaks', 'is spoken'], 1, 'Passivo presente.'),
      mcq('The bridge ___ in 2010.', ['was built', 'built'], 0, 'Passivo passato.'),
      gap('The results will ___ (publish) tomorrow.', 'be published', 'Will be + participio.', 'futuro passivo'),
    ],
    practice: [
      gap('My wallet has ___ (steal)!', 'been stolen', 'Has been + participio.'),
      gap('These phones ___ (make) in China.', 'are made', 'Presente passivo.'),
      fix('The email was send yesterday.', 'The email was sent yesterday.', 'Send – sent – sent.'),
      mcq('The machine is ___ repaired at the moment.', ['been', 'being'], 1, 'Continuous passivo: is being.'),
      tr('Il motore è stato riparato ieri.', ['The motor was repaired yesterday.', 'The engine was repaired yesterday.'], 'Yesterday → past simple passivo.'),
    ],
    test: [
      mcq('The parts ___ by robots.', ['are assembled', 'assemble'], 0, 'Passivo presente.'),
      gap('The new line ___ (open) next month. (futuro)', 'will be opened', 'Futuro passivo.'),
      gap('Helmets must ___ (wear) in this area.', 'be worn', 'Modale + be + participio.'),
      fix('The report has wrote by Anna.', ['The report has been written by Anna.', 'The report was written by Anna.'], 'Has been + participio.'),
      mcq('Mona Lisa was painted ___ Leonardo.', ['from', 'by', 'of'], 1, 'Agente: by.'),
      tr('Questo prodotto è fatto in Italia.', ['This product is made in Italy.'], 'Made in.'),
    ],
  },

  {
    id: 'm3-relative', module: 3, level: 'B1', minutes: 20,
    title: 'Relative clauses: who, which, that, where, whose', titleIt: 'Frasi relative (che, il quale, dove, il cui)',
    weight: { A2: 2, B1: 3, B2: 3 },
    explain: [
      'Il "che" italiano in inglese cambia: WHO per le persone, WHICH per le cose, THAT per persone e cose (frasi essenziali), WHERE per i luoghi, WHOSE per il possesso (il cui).',
      'Se il pronome relativo è OGGETTO del verbo, si può omettere: "The man (who) I met" = l\'uomo che ho incontrato.',
      'Frasi NON essenziali (aggiungono un\'informazione extra, tra virgole): si usano who/which, MAI that. "My brother, who lives in Milan, is an engineer."',
    ],
    rules: [
      { head: ['Pronome', 'Per', 'Esempio'], rows: [['who', 'persone', 'The engineer who designed it...'], ['which', 'cose/animali', 'The robot which paints the cars...'], ['that', 'persone e cose (no virgole)', 'The tool that I need...'], ['where', 'luoghi', 'The factory where I work...'], ['whose', 'possesso', 'The colleague whose car broke down...']] },
    ],
    examples: [
      { en: 'A technician is a person who repairs machines.', it: 'Un tecnico è una persona che ripara macchine.' },
      { en: 'This is the sensor which measures the pressure.', it: 'Questo è il sensore che misura la pressione.' },
      { en: 'That\'s the company where I did my internship.', it: 'Quella è l\'azienda dove ho fatto il tirocinio.' },
      { en: 'The student whose project won the prize is Italian.', it: 'Lo studente il cui progetto ha vinto il premio è italiano.' },
    ],
    breakdown: [
      { sentence: 'The man who is wearing a helmet is the supervisor.', parts: [{ t: 'The man', role: 'soggetto' }, { t: 'who is wearing a helmet', role: 'frase relativa (who = persona)' }, { t: 'is the supervisor', role: 'verbo + complemento' }], it: 'L\'uomo che indossa il casco è il supervisore.' },
    ],
    errors: [
      { wrong: 'The man which I met', right: 'The man who/that I met', why: 'Persone → who/that.' },
      { wrong: 'The town where I live in', right: 'The town where I live', why: 'Where contiene già "in".' },
      { wrong: 'My car, that is red, ...', right: 'My car, which is red, ...', why: 'Con le virgole non si usa that.' },
    ],
    guided: [
      mcq('She\'s the teacher ___ helped me.', ['who', 'which', 'where'], 0, 'Persona → who.'),
      mcq('This is the machine ___ cuts the metal.', ['who', 'which', 'whose'], 1, 'Cosa → which.'),
      gap('That\'s the restaurant ___ we had dinner.', 'where', 'Luogo → where.', 'luogo'),
    ],
    practice: [
      gap('He\'s the man ___ dog bit me.', 'whose', 'Possesso → whose.'),
      mcq('My sister, ___ lives in Rome, is a nurse.', ['that', 'who'], 1, 'Con le virgole: who.'),
      fix('The phone who I bought is broken.', ['The phone which I bought is broken.', 'The phone that I bought is broken.', 'The phone I bought is broken.'], 'Cosa → which/that.'),
      tr('Questo è il libro che mi hai prestato.', ['This is the book you lent me.', 'This is the book that you lent me.', 'This is the book which you lent me.'], 'Pronome oggetto omettibile.'),
    ],
    test: [
      gap('An engineer is someone ___ designs things.', ['who', 'that'], 'Persona.'),
      mcq('The city ___ I was born is small.', ['which', 'where', 'who'], 1, 'Luogo.'),
      mcq('The company, ___ was founded in 1950, makes robots.', ['that', 'which'], 1, 'Virgole → which.'),
      gap('I know a girl ___ father is a pilot.', 'whose', 'Possesso.'),
      fix('This is the factory where my father works in.', 'This is the factory where my father works.', 'Niente "in" dopo where.'),
      tr('La ragazza che indossa la giacca rossa è mia sorella.', ['The girl who is wearing the red jacket is my sister.', 'The girl wearing the red jacket is my sister.', 'The girl that is wearing the red jacket is my sister.', 'The girl in the red jacket is my sister.'], 'Persona → who.'),
    ],
  },

  {
    id: 'm3-modals-deduction', module: 3, level: 'B1', minutes: 20, prereq: ['m1-modals'],
    title: 'Modals of deduction: must, might, could, can\'t', titleIt: 'Deduzione e ipotesi: must, might, can\'t',
    weight: { A2: 1, B1: 3, B2: 3 },
    explain: [
      'Per fare IPOTESI su una foto o una situazione (Speaking B1 Part 2, B2 Part 2) si usano i modali di deduzione.',
      'MUST = sono quasi sicuro che SÌ ("They must be happy – they\'re smiling"). CAN\'T = sono quasi sicuro che NO ("He can\'t be the boss, he\'s too young"). MIGHT / MAY / COULD = forse ("They might be colleagues").',
      'Dalla scheda della docente: "I think they are happy / THEY MUST/MIGHT BE HAPPY because they are smiling." Dai sempre una RAGIONE con because!',
      'Altre espressioni utili: It looks like..., They seem to be..., Maybe..., Perhaps..., I\'m not sure, but...',
    ],
    rules: [
      { head: ['Certezza', 'Modale', 'Esempio'], rows: [['~95% sì', 'must + base', 'She must be tired.'], ['~50%', 'might / may / could + base', 'It might be a family party.'], ['~95% no', 'can\'t + base', 'It can\'t be winter – they\'re wearing T-shirts.']] },
    ],
    examples: [
      { en: 'They must be on holiday – they\'re at the beach.', it: 'Devono essere in vacanza: sono in spiaggia.' },
      { en: 'The man might be a mechanic because he\'s wearing overalls.', it: 'L\'uomo potrebbe essere un meccanico perché indossa una tuta.' },
      { en: 'It can\'t be very cold – they\'re wearing short sleeves.', it: 'Non può fare molto freddo: hanno le maniche corte.' },
    ],
    breakdown: [
      { sentence: 'They might be colleagues because they are wearing the same uniform.', parts: [{ t: 'They', role: 'soggetto' }, { t: 'might be', role: 'ipotesi (forse)' }, { t: 'colleagues', role: 'complemento' }, { t: 'because they are wearing...', role: 'ragione (present continuous)' }], it: 'Potrebbero essere colleghi perché indossano la stessa divisa.' },
    ],
    errors: [
      { wrong: 'They must to be happy.', right: 'They must be happy.', why: 'Modale + base.' },
      { wrong: 'He mustn\'t be the boss (= non può essere).', right: 'He can\'t be the boss.', why: 'Deduzione negativa = can\'t (mustn\'t = divieto).' },
    ],
    guided: [
      mcq('She\'s yawning. She ___ be tired.', ['must', "can't", 'mustn\'t'], 0, 'Quasi sicuro: must.'),
      mcq('He ___ be 18 – he looks about 50!', ['must', "can't", 'might'], 1, 'Quasi sicuramente no.'),
      mcq('I\'m not sure. They ___ be brothers.', ['must', 'might', "can't"], 1, 'Forse: might.'),
    ],
    practice: [
      gap('It ___ be summer – there\'s snow everywhere!', "can't", 'Certamente no.'),
      gap('They\'re smiling, so they ___ be happy.', ['must', 'might'], 'Deduzione con ragione.'),
      fix('He mustn\'t be at home, his car isn\'t here.', ["He can't be at home, his car isn't here.", "He can't be at home because his car isn't here."], 'Deduzione negativa → can\'t.'),
      tr('Potrebbero essere in un ufficio.', ['They might be in an office.', 'They could be in an office.', 'They may be in an office.'], 'Ipotesi: might/could/may.'),
    ],
    test: [
      mcq('The lights are off. They ___ be out.', ['must', "can't"], 0, 'Deduzione positiva.'),
      mcq('That ___ be Paolo – he\'s in Germany this week.', ['might', "can't", 'must'], 1, 'Impossibile.'),
      gap('The woman ___ be a doctor – I\'m not sure.', ['might', 'may', 'could'], 'Ipotesi incerta.'),
      fix('They must to be at work.', 'They must be at work.', 'Must + base.'),
      tr('Deve essere stanco perché lavora molto.', ['He must be tired because he works a lot.', "He must be tired because he's working a lot.", 'He must be tired because he works hard.'], 'Must + be + ragione.'),
    ],
    sources: ['Materiale docente: BASIC PICTURE DESCRIPTION for B1 (THEY MUST/MIGHT BE HAPPY)'],
  },
]
