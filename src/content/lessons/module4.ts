import type { Lesson } from '../../types/content'
import { fix, gap, kwt, mcq, tr, wf } from '../helpers'

/** MODULO 4 — Grammatica B2 (B2 First): strutture con maggiore impatto sull'esame */
export const module4: Lesson[] = [
  {
    id: 'm4-third-conditional', module: 4, level: 'B2', minutes: 25, prereq: ['m3-second-conditional', 'm3-past-perfect'],
    title: 'Third and mixed conditionals', titleIt: 'Periodo ipotetico di 3° tipo e misto',
    weight: { A2: 0, B1: 1, B2: 3 },
    explain: [
      'Il THIRD CONDITIONAL parla del PASSATO irreale (cose che NON sono successe): IF + past perfect, WOULD HAVE + participio. "If I had studied, I would have passed" (Se avessi studiato, avrei passato).',
      'Il MIXED CONDITIONAL collega un passato irreale a una conseguenza nel PRESENTE: IF + past perfect, WOULD + base. "If I had taken that job, I would be rich now."',
      'Al posto di would si possono usare could have / might have (possibilità). Nelle key word transformations B2 Part 4 il terzo condizionale compare spesso!',
    ],
    rules: [
      { head: ['Tipo', 'Condizione', 'Conseguenza', 'Esempio'], rows: [
        ['3°', 'if + had + participio', 'would have + participio', 'If you had told me, I would have helped.'], ['Misto', 'if + had + participio', 'would + base (ora)', 'If I had slept more, I wouldn\'t be tired now.'],
      ] },
    ],
    examples: [
      { en: 'If we had checked the sensor, the line wouldn\'t have stopped.', it: 'Se avessimo controllato il sensore, la linea non si sarebbe fermata.' },
      { en: 'She might have won if she had trained harder.', it: 'Avrebbe potuto vincere se si fosse allenata di più.' },
      { en: 'If I hadn\'t missed the bus, I would be at work now.', it: 'Se non avessi perso l\'autobus, ora sarei al lavoro.' },
    ],
    breakdown: [
      { sentence: 'If I had known, I would have called you.', parts: [{ t: 'If I had known', role: 'condizione irreale passata (past perfect)' }, { t: 'I would have called you', role: 'would have + participio' }], it: 'Se l\'avessi saputo, ti avrei chiamato.' },
    ],
    errors: [
      { wrong: 'If I would have known...', right: 'If I had known...', why: 'Dopo if: past perfect.' },
      { wrong: 'I would have went.', right: 'I would have gone.', why: 'Would have + participio.' },
    ],
    guided: [
      mcq('If you ___ earlier, you would have caught the train.', ['left', 'had left', 'would leave'], 1, 'Past perfect.'),
      gap('If I had seen him, I would ___ (tell) him.', 'have told', 'Would have + participio.', 'have + participio'),
      mcq('If I had saved money, I ___ a car now.', ['would have', 'would have had'], 0, 'Conseguenza presente → misto.'),
    ],
    practice: [
      gap('If they ___ (not / help) us, we would have failed.', ["hadn't helped", 'had not helped'], 'Past perfect negativo.'),
      kwt('I didn\'t know about the meeting, so I didn\'t go.', 'HAD', 'If ___ about the meeting, I would have gone.', ['I had known'], 'If + past perfect.'),
      fix('If I would have studied, I would have passed.', ["If I had studied, I would have passed.", "If I'd studied, I would have passed.", "If I'd studied, I'd have passed."], 'If + had + participio.'),
      tr('Se avessi studiato, avrei passato l\'esame.', ['If I had studied, I would have passed the exam.', "If I'd studied, I would have passed the exam.", "If I had studied, I'd have passed the exam."], 'Terzo condizionale.'),
    ],
    test: [
      mcq('If it ___ rained, we would have gone to the beach.', ["hadn't", "didn't", "wouldn't"], 0, 'Past perfect negativo.'),
      gap('She would have come if you ___ (invite) her.', 'had invited', 'Past perfect.'),
      kwt('We lost because Tom was injured.', 'IF', 'We wouldn\'t have lost ___ injured.', ['if Tom had not been', "if Tom hadn't been"], 'Terzo condizionale negativo (max 5 parole: hadn\'t conta come 2).'),
      mcq('If I had gone to bed earlier, I ___ so tired now.', ["wouldn't be", "wouldn't have been"], 0, 'Misto: conseguenza presente.'),
      fix('If he had asked me, I would helped him.', ['If he had asked me, I would have helped him.'], 'Would have + participio.'),
    ],
    bookRefs: [],
  },

  {
    id: 'm4-wish', module: 4, level: 'B2', minutes: 20, prereq: ['m3-second-conditional'],
    title: 'Wish and if only', titleIt: 'Wish e if only (desideri e rimpianti)',
    weight: { A2: 0, B1: 2, B2: 3 },
    explain: [
      'WISH / IF ONLY + PAST SIMPLE = desiderio sul PRESENTE (vorrei che fosse diverso): "I wish I had more time" (Vorrei avere più tempo – ma non ce l\'ho).',
      'WISH / IF ONLY + PAST PERFECT = rimpianto sul PASSATO: "I wish I had studied more" (Vorrei aver studiato di più).',
      'WISH + WOULD = lamentela per un comportamento altrui che vorremmo cambiasse: "I wish you would stop talking."',
    ],
    rules: [
      { head: ['Riferimento', 'Struttura', 'Esempio'], rows: [['presente', 'wish + past simple / were', 'I wish I were taller.'], ['passato', 'wish + past perfect', 'I wish I hadn\'t said that.'], ['lamentela', 'wish + sb + would', 'I wish it would stop raining.'], ['abilità', 'wish + could', 'I wish I could speak German.']] },
    ],
    examples: [
      { en: 'I wish I spoke English fluently.', it: 'Vorrei parlare inglese fluentemente.' },
      { en: 'If only I hadn\'t forgotten the password!', it: 'Se solo non avessi dimenticato la password!' },
      { en: 'I wish my neighbours would be quieter.', it: 'Vorrei che i miei vicini fossero più silenziosi.' },
    ],
    breakdown: [
      { sentence: 'I wish I had taken the job.', parts: [{ t: 'I wish', role: 'desiderio/rimpianto' }, { t: 'I had taken', role: 'past perfect = passato' }, { t: 'the job', role: 'oggetto' }], it: 'Vorrei aver accettato il lavoro.' },
    ],
    errors: [
      { wrong: 'I wish I have a car.', right: 'I wish I had a car.', why: 'Presente → past simple.' },
      { wrong: 'I wish I didn\'t say that (passato).', right: 'I wish I hadn\'t said that.', why: 'Rimpianto passato → past perfect.' },
    ],
    guided: [
      mcq('I wish I ___ more free time.', ['have', 'had', 'will have'], 1, 'Presente irreale → past.'),
      mcq('I wish I ___ to the party last night.', ['went', 'had gone'], 1, 'Passato → past perfect.'),
      gap('I wish I ___ (can) play the guitar.', 'could', 'Wish + could.', 'abilità'),
    ],
    practice: [
      kwt('I regret not studying harder.', 'WISH', 'I ___ harder.', ['wish I had studied', "wish I'd studied"], 'Rimpianto → past perfect.'),
      kwt('It\'s a pity I don\'t live near the sea.', 'ONLY', 'If ___ near the sea.', ['only I lived'], 'If only + past.'),
      fix('I wish I would be richer.', ['I wish I were richer.', 'I wish I was richer.'], 'Wish + past (non would con il soggetto I).'),
    ],
    test: [
      mcq('If only I ___ my phone at home!', ["didn't leave", "hadn't left"], 1, 'Rimpianto passato.'),
      gap('I wish it ___ (stop) raining. (lamentela)', 'would stop', 'Wish + would.'),
      kwt('I\'m sorry I didn\'t call you.', 'WISH', 'I ___ you.', ['wish I had called', "wish I'd called"], 'Past perfect.'),
      tr('Vorrei avere più tempo.', ['I wish I had more time.', 'If only I had more time.'], 'Wish + past.'),
    ],
  },

  {
    id: 'm4-causative', module: 4, level: 'B2', minutes: 20, prereq: ['m3-passive'],
    title: 'Causative: have / get something done', titleIt: 'Forma causativa: farsi fare qualcosa',
    weight: { A2: 0, B1: 1, B2: 3 },
    explain: [
      'In italiano diciamo "Mi faccio tagliare i capelli", "Ho fatto riparare la macchina". In inglese si usa HAVE/GET + OGGETTO + PARTICIPIO: "I have my hair cut", "I had my car repaired".',
      'Errore classico: "I cut my hair" significa che te li tagli da solo! Se lo fa un altro, serve la causativa.',
      'GET è più informale di HAVE. Il tempo verbale si mette su have/get: I\'m having my laptop fixed / I\'ll get it checked.',
    ],
    rules: [
      { head: ['Struttura', 'Esempio'], rows: [['have + oggetto + participio', 'We had the machine serviced.'], ['get + oggetto + participio', 'I got my phone repaired.'], ['have + persona + base', 'I had the technician check it.'], ['get + persona + to + base', 'I got my brother to help me.']] },
    ],
    examples: [
      { en: 'We need to have the robot calibrated.', it: 'Dobbiamo far calibrare il robot.' },
      { en: 'She\'s getting her car serviced tomorrow.', it: 'Domani fa fare il tagliando alla macchina.' },
      { en: 'I had my bike stolen.', it: 'Mi hanno rubato la bici.', note: 'Esperienza negativa subita.' },
    ],
    breakdown: [
      { sentence: 'We had the software updated last week.', parts: [{ t: 'We had', role: 'have (passato)' }, { t: 'the software', role: 'oggetto' }, { t: 'updated', role: 'participio' }, { t: 'last week', role: 'tempo' }], it: 'Abbiamo fatto aggiornare il software la settimana scorsa.' },
    ],
    errors: [
      { wrong: 'I cut my hair at the hairdresser\'s.', right: 'I had my hair cut at the hairdresser\'s.', why: 'Lo fa un altro → causativa.' },
      { wrong: 'I had repaired my car.', right: 'I had my car repaired.', why: 'Ordine: have + oggetto + participio.' },
    ],
    guided: [
      mcq('I ___ my eyes tested yesterday.', ['had', 'made', 'did'], 0, 'Have sth done.'),
      gap('We\'re getting the roof ___ (repair).', 'repaired', 'Participio.', 'participio'),
      mcq('Choose the correct order:', ['I had cleaned my jacket.', 'I had my jacket cleaned.'], 1, 'Have + oggetto + participio.'),
    ],
    practice: [
      kwt('A mechanic is going to service my car tomorrow.', 'HAVING', 'I ___ tomorrow.', ['am having my car serviced', "'m having my car serviced"], 'Causativa + present continuous.'),
      kwt('Someone stole his wallet on the train.', 'HAD', 'He ___ on the train.', ['had his wallet stolen'], 'Esperienza subita.'),
      tr('Mi sono fatto tagliare i capelli.', ['I had my hair cut.', 'I got my hair cut.', "I've had my hair cut.", 'I have had my hair cut.'], 'Have + hair + cut.'),
    ],
    test: [
      gap('You should get that tooth ___ (check).', 'checked', 'Participio.'),
      mcq('Where do you ___ your hair cut?', ['have', 'make'], 0, 'Have sth done.'),
      kwt('They are painting our office this week.', 'HAVING', 'We ___ this week.', ['are having our office painted', "'re having our office painted"], 'Causativa.'),
      fix('I repaired my phone at the shop.', ['I had my phone repaired at the shop.', 'I got my phone repaired at the shop.'], 'Lo ha fatto il negozio.'),
    ],
  },

  {
    id: 'm4-reporting-verbs', module: 4, level: 'B2', minutes: 20, prereq: ['m3-reported'],
    title: 'Reporting verbs: suggest, advise, warn, deny...', titleIt: 'Verbi per riferire: suggest, advise, warn, deny...',
    weight: { A2: 0, B1: 1, B2: 3 },
    explain: [
      'Al B2 non basta "said" e "told": servono verbi più precisi, ognuno con la SUA struttura. Sono spesso testati in B2 Part 4.',
      'verbo + TO + base: agree, offer, promise, refuse, threaten. verbo + persona + TO + base: advise, warn, remind, persuade, encourage, invite, tell, ask.',
      'verbo + -ING: suggest, deny, admit, recommend. verbo + preposizione + -ING: apologise for, insist on, accuse sb of, congratulate sb on, blame sb for.',
      'Attenzione: SUGGEST non vuole la persona + to: "He suggested going" / "He suggested that we (should) go", MAI "suggested me to go".',
    ],
    rules: [
      { head: ['Struttura', 'Verbi', 'Esempio'], rows: [
        ['+ to + base', 'agree, offer, promise, refuse', 'She refused to sign.'], ['+ persona + to + base', 'advise, warn, remind, persuade, invite', 'He warned me not to touch it.'],
        ['+ -ing', 'suggest, deny, admit, recommend', 'He denied breaking the machine.'], ['+ prep + -ing', 'apologise for, insist on, accuse of', 'She apologised for being late.'],
      ] },
    ],
    examples: [
      { en: 'The engineer advised us to replace the motor.', it: 'L\'ingegnere ci ha consigliato di sostituire il motore.' },
      { en: 'He admitted making a mistake.', it: 'Ha ammesso di aver fatto un errore.' },
      { en: 'She suggested meeting on Friday.', it: 'Ha suggerito di vederci venerdì.' },
      { en: 'They accused him of stealing the data.', it: 'Lo hanno accusato di aver rubato i dati.' },
    ],
    breakdown: [
      { sentence: 'The manager apologised for the delay.', parts: [{ t: 'The manager', role: 'soggetto' }, { t: 'apologised for', role: 'verbo + preposizione' }, { t: 'the delay', role: 'nome (o -ing)' }], it: 'Il responsabile si è scusato per il ritardo.' },
    ],
    errors: [
      { wrong: 'He suggested me to go.', right: 'He suggested (that) I go / suggested going.', why: 'Suggest non vuole persona + to.' },
      { wrong: 'She denied to take it.', right: 'She denied taking it.', why: 'Deny + -ing.' },
      { wrong: 'I apologise for be late.', right: 'I apologise for being late.', why: 'Preposizione + -ing.' },
    ],
    guided: [
      mcq('He offered ___ me with my bags.', ['helping', 'to help'], 1, 'Offer + to.'),
      mcq('She denied ___ the window.', ['breaking', 'to break'], 0, 'Deny + -ing.'),
      mcq('The doctor advised ___ more exercise.', ['me to do', 'me doing', 'to me do'], 0, 'Advise + persona + to.'),
    ],
    practice: [
      kwt('"I\'m sorry I\'m late," said Tom.', 'APOLOGISED', 'Tom ___ late.', ['apologised for being'], 'Apologise for + -ing.'),
      kwt('"Don\'t touch the cables," the technician said to us.', 'WARNED', 'The technician ___ the cables.', ['warned us not to touch'], 'Warn + persona + not to.'),
      kwt('"Let\'s take a break," said Anna.', 'SUGGESTED', 'Anna ___ a break.', ['suggested taking', 'suggested that we take', 'suggested that we should take', 'suggested we take'], 'Suggest + -ing.'),
    ],
    test: [
      mcq('They refused ___ the contract.', ['signing', 'to sign'], 1, 'Refuse + to.'),
      mcq('He insisted ___ for the meal.', ['to pay', 'on paying'], 1, 'Insist on + -ing.'),
      kwt('"You broke the printer!" she said to him.', 'ACCUSED', 'She ___ the printer.', ['accused him of breaking'], 'Accuse sb of + -ing.'),
      fix('My teacher suggested me to read more.', ['My teacher suggested that I read more.', 'My teacher suggested reading more.', 'My teacher suggested that I should read more.', 'My teacher advised me to read more.'], 'Suggest senza persona + to.'),
    ],
  },

  {
    id: 'm4-modals-perfect', module: 4, level: 'B2', minutes: 20, prereq: ['m3-modals-deduction'],
    title: 'Past modals: should have, must have, can\'t have, needn\'t have', titleIt: 'Modali al passato: should have, must have...',
    weight: { A2: 0, B1: 1, B2: 3 },
    explain: [
      'MODALE + HAVE + PARTICIPIO parla del passato. SHOULD HAVE done = avresti dovuto (critica/rimpianto). "You should have told me."',
      'MUST HAVE done = deve aver fatto (deduzione sicura sul passato). CAN\'T/COULDN\'T HAVE done = non può aver fatto. MIGHT/MAY/COULD HAVE done = potrebbe aver fatto.',
      'NEEDN\'T HAVE done = hai fatto qualcosa che non era necessario. DIDN\'T NEED TO do = non era necessario (e probabilmente non l\'hai fatto).',
    ],
    rules: [
      { head: ['Struttura', 'Significato', 'Esempio'], rows: [
        ['should have + pp', 'avrebbe dovuto', 'We should have checked the oil.'], ['must have + pp', 'deve aver (sicuro)', 'He must have forgotten.'],
        ['can\'t have + pp', 'non può aver', 'She can\'t have finished already.'], ['might have + pp', 'potrebbe aver', 'It might have been a power cut.'], ['needn\'t have + pp', 'non c\'era bisogno (ma l\'ho fatto)', 'I needn\'t have worried.'],
      ] },
    ],
    examples: [
      { en: 'The line stopped. Someone must have pressed the emergency button.', it: 'La linea si è fermata. Qualcuno deve aver premuto il pulsante di emergenza.' },
      { en: 'You shouldn\'t have left the door open.', it: 'Non avresti dovuto lasciare la porta aperta.' },
      { en: 'He can\'t have seen us – he didn\'t say hello.', it: 'Non può averci visto: non ci ha salutato.' },
    ],
    breakdown: [
      { sentence: 'She might have missed the bus.', parts: [{ t: 'She', role: 'soggetto' }, { t: 'might have', role: 'ipotesi sul passato' }, { t: 'missed', role: 'participio' }, { t: 'the bus', role: 'oggetto' }], it: 'Potrebbe aver perso l\'autobus.' },
    ],
    errors: [
      { wrong: 'You should told me.', right: 'You should have told me.', why: 'Modale + have + participio.' },
      { wrong: 'He must have went.', right: 'He must have gone.', why: 'Participio.' },
    ],
    guided: [
      mcq('The ground is wet. It ___ rained.', ['must have', "can't have"], 0, 'Deduzione sicura.'),
      mcq('You ___ me! I would have helped.', ['should have told', 'must have told'], 0, 'Critica → should have.'),
      gap('She can\'t have ___ (finish) already!', 'finished', 'Participio.', 'participio'),
    ],
    practice: [
      kwt('I\'m sure he forgot about the meeting.', 'MUST', 'He ___ about the meeting.', ['must have forgotten'], 'Deduzione sul passato.'),
      kwt('It was a mistake to leave so late.', 'SHOULD', 'We ___ so late.', ["shouldn't have left", 'should not have left'], 'Critica.'),
      kwt('It wasn\'t necessary to bring food, but we did.', 'NEEDN\'T', 'We ___ food.', ["needn't have brought"], 'Needn\'t have + pp.'),
    ],
    test: [
      mcq('I\'m not sure where Tom is. He ___ gone home.', ['might have', 'must have', "can't have"], 0, 'Incertezza.'),
      kwt('I\'m sure she didn\'t see the email.', 'CAN\'T', 'She ___ the email.', ["can't have seen"], 'Deduzione negativa.'),
      fix('You should of called me.', 'You should have called me.', 'Have, non "of".'),
      tr('Avrei dovuto studiare di più.', ['I should have studied more.', 'I should have studied harder.'], 'Should have + pp.'),
    ],
  },

  {
    id: 'm4-future-advanced', module: 4, level: 'B2', minutes: 15, prereq: ['m1-future'],
    title: 'Future continuous and future perfect', titleIt: 'Future continuous e future perfect',
    weight: { A2: 0, B1: 1, B2: 2 },
    explain: [
      'FUTURE CONTINUOUS (will be + -ing): azione in corso in un momento futuro. "This time tomorrow I\'ll be sitting the exam."',
      'FUTURE PERFECT (will have + participio): azione che sarà COMPLETATA entro un momento futuro, spesso con BY. "By 2030, robots will have replaced many jobs."',
    ],
    rules: [
      { head: ['Forma', 'Uso', 'Esempio'], rows: [['will be + -ing', 'in corso nel futuro', 'At 9 I\'ll be working.'], ['will have + pp', 'completata entro', 'I\'ll have finished by Friday.']] },
    ],
    examples: [
      { en: 'Don\'t call at 3 – I\'ll be having an interview.', it: 'Non chiamare alle 3: starò facendo un colloquio.' },
      { en: 'We will have installed the new line by June.', it: 'Avremo installato la nuova linea entro giugno.' },
    ],
    breakdown: [
      { sentence: 'By next year I will have finished my course.', parts: [{ t: 'By next year', role: 'entro (scadenza)' }, { t: 'I will have finished', role: 'future perfect' }, { t: 'my course', role: 'oggetto' }], it: 'Entro l\'anno prossimo avrò finito il corso.' },
    ],
    errors: [{ wrong: 'By Friday I will finish (= avrò finito).', right: 'By Friday I will have finished.', why: 'Completata entro → future perfect.' }],
    guided: [
      mcq('This time next week I ___ on a beach.', ['will lie', 'will be lying'], 1, 'In corso nel futuro.'),
      mcq('By 6 pm we ___ the report.', ['will have finished', 'will be finishing'], 0, 'Completato entro.'),
    ],
    practice: [
      gap('By the end of the year, I ___ (save) 2000 euros.', 'will have saved', 'Future perfect.'),
      gap('At 10 tomorrow I ___ (travel) to Milan.', 'will be travelling', 'Future continuous.'),
    ],
    test: [
      mcq('Don\'t phone at 8 – we ___ dinner.', ['will have', 'will be having'], 1, 'In corso.'),
      gap('By 2030 the company ___ (build) three new plants.', 'will have built', 'Completata entro.'),
      tr('Domani a quest\'ora starò lavorando.', ["This time tomorrow I'll be working.", 'This time tomorrow I will be working.', "I'll be working this time tomorrow."], 'Future continuous.'),
      mcq('By the time you arrive, the technician ___ the machine.', ['will repair', 'will have repaired', 'is repairing'], 1, 'Future perfect: azione completata prima di un momento futuro (by the time…).'),
      gap('This time next week I ___ (lie) on a beach.', ['will be lying', "'ll be lying"], 'Future continuous: azione in corso in un momento futuro preciso.'),
      fix('By June I will finish my course.', 'By June I will have finished my course.', 'Con \"by + momento futuro\" si usa il future perfect: will have + participio passato.'),
    ],
  },

  {
    id: 'm4-word-formation', module: 4, level: 'B2', minutes: 30,
    title: 'Word formation: prefixes and suffixes', titleIt: 'Formazione delle parole (B2 Part 3)',
    weight: { A2: 0, B1: 2, B2: 3 },
    explain: [
      'Nel B2 First, Reading & Use of English Part 3, devi trasformare una parola (es. ACHIEVE → achievement) per completare un testo. Vale 8 punti!',
      'Passo 1: guarda la parola PRIMA e DOPO lo spazio e decidi che tipo di parola serve: nome (dopo a/the/aggettivo), aggettivo (prima di un nome o dopo be), avverbio (descrive un verbo), verbo.',
      'Passo 2: decidi se serve il PLURALE o il NEGATIVO (un-, in-, im-, dis-, ir-, il-). Passo 3: controlla l\'ORTOGRAFIA.',
      'Suffissi per NOMI: -ment, -tion/-sion, -ness, -ity, -ance/-ence, -er/-or/-ist/-ian (persone). AGGETTIVI: -ful, -less, -able/-ible, -ous, -ive, -al, -ic, -y. AVVERBI: -ly. VERBI: -ise/-ize, -en.',
    ],
    rules: [
      { title: 'Esempi frequenti', head: ['Base', 'Nome', 'Aggettivo', 'Avverbio/Negativo'], rows: [
        ['achieve', 'achievement', 'achievable', 'unachievable'], ['create', 'creation, creativity, creator', 'creative', 'creatively'], ['decide', 'decision', 'decisive', 'indecisive'],
        ['succeed', 'success', 'successful', 'unsuccessfully'], ['able', 'ability', 'able', 'unable, disability'], ['rely', 'reliability', 'reliable', 'unreliable'],
        ['danger', 'danger', 'dangerous', 'dangerously'], ['electric', 'electricity, electrician', 'electrical', 'electrically'], ['employ', 'employment, employee, employer', 'employed', 'unemployed'],
        ['responsible', 'responsibility', 'responsible', 'irresponsible'], ['possible', 'possibility', 'possible', 'impossible'], ['patient', 'patience', 'patient', 'impatient'],
      ] },
    ],
    examples: [
      { en: 'The company offers excellent employment opportunities.', it: 'L\'azienda offre ottime opportunità di impiego.' },
      { en: 'This machine is very reliable.', it: 'Questa macchina è molto affidabile.' },
      { en: 'Unfortunately, the test was unsuccessful.', it: 'Purtroppo il test non ha avuto successo.' },
    ],
    breakdown: [
      { sentence: 'Safety is our main ___ (RESPONSIBLE).', parts: [{ t: 'our main', role: 'possessivo + aggettivo → serve un NOME' }, { t: 'responsibility', role: 'nome (-ity)' }], it: 'La sicurezza è la nostra principale responsabilità.' },
    ],
    errors: [
      { wrong: 'He is very responsability.', right: 'He is very responsible.', why: 'Dopo very serve un aggettivo.' },
      { wrong: 'unpossible', right: 'impossible', why: 'Prefisso negativo im- davanti a p.' },
      { wrong: 'successfull', right: 'successful', why: 'Il suffisso -ful ha una sola l.' },
    ],
    guided: [
      wf('She is a very ___ designer.', 'CREATE', 'creative', 'Prima di un nome → aggettivo.'),
      wf('We were impressed by his ___ to solve problems.', 'ABLE', 'ability', 'Dopo "his" → nome.'),
      wf('The project was a great ___.', 'SUCCEED', 'success', 'Dopo "a great" → nome.'),
    ],
    practice: [
      wf('The old machine was very ___ and often broke down.', 'RELY', 'unreliable', 'Senso negativo (broke down) → un- + aggettivo.'),
      wf('Working at height can be ___.', 'DANGER', 'dangerous', 'Dopo be → aggettivo.'),
      wf('He drove ___ and caused an accident.', 'CARE', 'carelessly', 'Descrive il verbo, senso negativo → avverbio.'),
      wf('The ___ fixed the lights in ten minutes.', 'ELECTRIC', 'electrician', 'Persona → -ian.'),
      wf('It\'s ___ to finish everything today.', 'POSSIBLE', 'impossible', 'Negativo → im-.'),
      wf('Youth ___ is a serious problem in some regions.', 'EMPLOY', 'unemployment', 'Nome con senso negativo.'),
    ],
    test: [
      wf('Her biggest ___ was winning the national prize.', 'ACHIEVE', 'achievement', 'Nome (-ment).'),
      wf('We need to make a ___ quickly.', 'DECIDE', 'decision', 'Make a + nome.'),
      wf('Please be ___ – the technician will arrive soon.', 'PATIENT', 'patient', 'Dopo be → aggettivo (positivo).'),
      wf('Leaving the machine on was very ___ of him.', 'RESPONSIBLE', 'irresponsible', 'Negativo con ir-.'),
      wf('The new software is ___ with older computers.', 'COMPATIBILITY', 'compatible', 'Dopo be → aggettivo.'),
      wf('She answered all the questions ___.', 'CORRECT', 'correctly', 'Descrive il verbo → avverbio.'),
    ],
  },

  {
    id: 'm4-kwt', module: 4, level: 'B2', minutes: 30, prereq: ['m2-present-perfect', 'm3-passive', 'm3-reported'],
    title: 'Key word transformations: the most common patterns', titleIt: 'Key word transformation: gli schemi più frequenti',
    weight: { A2: 0, B1: 1, B2: 3 },
    explain: [
      'B2 First, Reading & Use of English Part 4: riscrivi una frase usando una PAROLA CHIAVE (che non puoi cambiare) e da 2 a 5 parole in totale. Ogni frase vale fino a 2 punti: anche una risposta parzialmente giusta prende 1 punto!',
      'Strategia: 1) leggi entrambe le frasi e capisci cosa cambia; 2) guarda la parola chiave e chiediti quale struttura richiede (es. "since" → present perfect; "by" → passivo); 3) conta le parole (le contrazioni contano come 2, es. don\'t = 2); 4) rileggi tutta la frase.',
      'Gli schemi più frequenti: passivo, discorso indiretto/verbi per riferire, condizionali, wish, comparativi (not as...as), present perfect (since/for/it\'s the first time), phrasal verbs, too/enough, modali al passato, "used to", espressioni fisse (look forward to, it\'s worth, be used to).',
    ],
    rules: [
      { head: ['Parola chiave', 'Trasformazione tipica', 'Esempio'], rows: [
        ['SINCE / FOR', 'past simple → present perfect', 'I started working here in 2020 → I have worked here since 2020.'], ['AS', 'comparativo → not as ... as', 'Tom is taller than Ben → Ben is not as tall as Tom.'],
        ['BY', 'attivo → passivo', 'A robot paints the cars → The cars are painted by a robot.'], ['WISH', 'rimpianto', 'I regret not going → I wish I had gone.'],
        ['UNLESS', 'if not', 'If you don\'t hurry → Unless you hurry'], ['USED', 'abitudine passata', 'I don\'t play any more → I used to play.'], ['WORTH', 'vale la pena', 'You should visit it → It\'s worth visiting.'],
      ] },
    ],
    examples: [
      { en: 'It\'s the first time I have used this software.', it: 'È la prima volta che uso questo software.', note: '= I have never used this software before.' },
      { en: 'The meeting was called off because of the strike.', it: 'La riunione è stata annullata a causa dello sciopero.', note: 'call off = cancel' },
    ],
    breakdown: [
      { sentence: 'I haven\'t seen Marco for ages. (LAST) → It\'s ages since I last saw Marco.', parts: [{ t: 'It\'s ages', role: 'è molto tempo' }, { t: 'since', role: 'da quando' }, { t: 'I last saw Marco', role: 'past simple + last' }], it: 'È da tanto che non vedo Marco.' },
    ],
    errors: [
      { wrong: 'Cambiare la parola chiave (es. GIVE → gave).', right: 'Usare la parola chiave esattamente com\'è.', why: 'Se la modifichi, la risposta vale 0.' },
      { wrong: 'Scrivere 6 parole.', right: 'Da 2 a 5 parole, parola chiave inclusa.', why: 'Oltre le 5 parole la risposta non è accettata.' },
    ],
    guided: [
      kwt('I started learning English three years ago.', 'FOR', 'I ___ three years.', ['have been learning English for', "'ve been learning English for", 'have learnt English for', 'have learned English for'], 'Ago → present perfect + for.'),
      kwt('My car is faster than yours.', 'AS', 'Your car ___ mine.', ['is not as fast as', "isn't as fast as"], 'Not as ... as.'),
      kwt('They cancelled the match because of the rain.', 'CALLED', 'The match ___ because of the rain.', ['was called off'], 'Passivo + phrasal verb (call off = cancel).'),
    ],
    practice: [
      kwt('If you don\'t leave now, you\'ll miss the train.', 'UNLESS', 'You\'ll miss the train ___ now.', ['unless you leave'], 'Unless = if not.'),
      kwt('I\'ve never been to Scotland before.', 'TIME', 'It\'s the first ___ to Scotland.', ['time I have been', "time I've been"], 'It\'s the first time + present perfect.'),
      kwt('It\'s a good idea to visit the new museum.', 'WORTH', 'The new museum ___.', ['is worth visiting', "'s worth visiting"], 'Be worth + -ing.'),
      kwt('He doesn\'t play football any more.', 'USED', 'He ___ football.', ['used to play'], 'Used to.'),
      kwt('"Where is the station?" she asked me.', 'WHERE', 'She asked me ___ was.', ['where the station'], 'Domanda indiretta.'),
    ],
    test: [
      kwt('The last time I saw her was in May.', 'SINCE', 'I ___ May.', ["haven't seen her since", 'have not seen her since'], 'Present perfect + since.'),
      kwt('The box was too heavy for me to lift.', 'ENOUGH', 'I wasn\'t ___ the box.', ['strong enough to lift'], 'Aggettivo + enough + to.'),
      kwt('Somebody has repaired my laptop.', 'BEEN', 'My laptop ___.', ['has been repaired'], 'Present perfect passivo.'),
      kwt('"You should rest," the doctor said to me.', 'ADVISED', 'The doctor ___ rest.', ['advised me to'], 'Advise sb to.'),
      kwt('I didn\'t go to the party and now I regret it.', 'WISH', 'I ___ to the party.', ['wish I had gone', "wish I'd gone"], 'Wish + past perfect.'),
      kwt('It isn\'t necessary for you to come.', 'HAVE', 'You ___ come.', ["don't have to", 'do not have to'], 'Don\'t have to = non necessario.'),
    ],
  },

  {
    id: 'm4-collocations', module: 4, level: 'B2', minutes: 25,
    title: 'Collocations, dependent prepositions and fixed phrases', titleIt: 'Collocazioni, preposizioni dipendenti, espressioni fisse',
    weight: { A2: 1, B1: 2, B2: 3 },
    explain: [
      'Il multiple-choice cloze (B2 Part 1, B1 Part 5) testa spesso parole che "vanno insieme" (collocazioni) e preposizioni che dipendono da un verbo o aggettivo. Non c\'è una regola logica: vanno imparate in blocco.',
      'Esempi: take a decision? NO → make a decision. Pay attention TO, depend ON, interested IN, good AT, responsible FOR, aware OF, take part IN, keen ON.',
      'Strategia d\'esame: leggi le parole PRIMA e DOPO lo spazio. Spesso la preposizione dopo lo spazio indica quale parola è giusta (es. "_____ on" → depend / rely / insist).',
    ],
    rules: [
      { head: ['Struttura', 'Esempi'], rows: [
        ['verbo + preposizione', 'depend on, rely on, apply for, belong to, consist of, succeed in, insist on, concentrate on'], ['aggettivo + preposizione', 'interested in, good at, responsible for, aware of, keen on, afraid of, proud of, similar to'],
        ['make + ...', 'a decision, a mistake, an effort, progress, a complaint, sure'], ['do + ...', 'research, your best, damage, a favour, business'], ['take + ...', 'part in, place, care of, advantage of, into account'], ['pay + ...', 'attention to, a visit, a compliment'],
      ] },
    ],
    examples: [
      { en: 'The final result depends on the quality of the data.', it: 'Il risultato finale dipende dalla qualità dei dati.' },
      { en: 'I\'m responsible for the maintenance of the robots.', it: 'Sono responsabile della manutenzione dei robot.' },
      { en: 'We must take safety into account.', it: 'Dobbiamo tenere conto della sicurezza.' },
      { en: 'I applied for an internship.', it: 'Ho fatto domanda per un tirocinio.' },
    ],
    breakdown: [
      { sentence: 'She took part in a robotics competition.', parts: [{ t: 'She', role: 'soggetto' }, { t: 'took part in', role: 'collocazione: partecipare a' }, { t: 'a robotics competition', role: 'oggetto' }], it: 'Ha partecipato a una gara di robotica.' },
    ],
    errors: [
      { wrong: 'depend from', right: 'depend on', why: 'Preposizione dipendente.' },
      { wrong: 'take a decision (UK meno naturale)', right: 'make a decision', why: 'Collocazione standard.' },
      { wrong: 'participate to', right: 'take part in / participate in', why: 'Preposizione: in.' },
    ],
    guided: [
      mcq('It depends ___ the weather.', ['of', 'on', 'from'], 1, 'Depend on.'),
      mcq('I\'m not very good ___ maths.', ['in', 'at', 'on'], 1, 'Good at.'),
      mcq('Please ___ attention to the safety rules.', ['make', 'pay', 'do'], 1, 'Pay attention to.'),
    ],
    practice: [
      gap('He applied ___ a job in Germany.', 'for', 'Apply for.'),
      gap('The team consists ___ five engineers.', 'of', 'Consist of.'),
      mcq('The meeting will take ___ in room 3.', ['part', 'place', 'care'], 1, 'Take place = avere luogo.'),
      mcq('We are ___ of the risks.', ['aware', 'conscious about', 'known'], 0, 'Aware of.'),
      fix('I\'m very interested on robotics.', "I'm very interested in robotics.", 'Interested in.'),
    ],
    test: [
      mcq('She is responsible ___ quality control.', ['of', 'for', 'to'], 1, 'Responsible for.'),
      mcq('We should take ___ of the good weather.', ['advantage', 'benefit', 'profit'], 0, 'Take advantage of.'),
      gap('I\'m proud ___ my results.', 'of', 'Proud of.'),
      mcq('Our engineers ___ a lot of research.', ['make', 'do'], 1, 'Do research.'),
      fix('I want to participate to the course.', ['I want to participate in the course.', 'I want to take part in the course.'], 'Participate in.'),
    ],
  },
]
