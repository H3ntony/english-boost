import type { DiagItem, DiagListening, DiagReading } from '../types/content'
import { gap, mcq, order, tr } from './helpers'

/**
 * TEST DIAGNOSTICO ADATTIVO — contenuti originali.
 * Blocchi per livello (A1 → B2). Ogni item è collegato a un argomento (id lezione) così il risultato
 * alimenta direttamente il percorso personalizzato.
 */

type DL = DiagItem['level']
const G = (level: DL, topic: string, ex: DiagItem['ex']): DiagItem => ({ level, skill: 'grammar', topic, ex })
const V = (level: DL, topic: string, ex: DiagItem['ex']): DiagItem => ({ level, skill: 'vocabulary', topic, ex })

export const DIAG_ITEMS: DiagItem[] = [
  /* ---------------- A1 ---------------- */
  G('A1', 'm1-be', mcq('My brother ___ an engineer.', ['am', 'is', 'are'], 1, 'He/she/it → is.')),
  G('A1', 'm1-be', mcq('___ you tired?', ['Is', 'Do', 'Are'], 2, 'Domanda con be: Are you...?')),
  G('A1', 'm1-have', mcq('She ___ two sisters.', ['have got', 'has got', 'is'], 1, 'He/she/it → has got.')),
  G('A1', 'm1-present-simple', mcq('He ___ in a factory.', ['work', 'works', 'working'], 1, 'Present simple, 3ª persona singolare: -s.')),
  G('A1', 'm1-present-simple', mcq('I ___ like coffee.', ["don't", "doesn't", 'not'], 0, 'Negativa: I don\'t + verbo.')),
  G('A1', 'm1-articles-plurals', mcq('I need ___ umbrella.', ['a', 'an', 'the'], 1, 'An davanti a suono vocalico.')),
  G('A1', 'm1-there-is', mcq('___ two computers in the room.', ['There is', 'There are', 'It is'], 1, 'Plurale: there are.')),
  G('A1', 'm1-pronouns', mcq('This is Anna. ___ car is red.', ['She', 'Her', 'His'], 1, 'Aggettivo possessivo femminile: her.')),
  G('A1', 'm1-prepositions', mcq('The meeting is ___ Monday.', ['in', 'at', 'on'], 2, 'On + giorni.')),
  G('A1', 'm1-questions', mcq('Where ___ you live?', ['are', 'do', 'does'], 1, 'Domanda al present simple: do + soggetto + verbo.')),
  V('A1', 'm1-alphabet', mcq('"Mercoledì" in inglese è...', ['Wednesday', 'Thursday', 'Tuesday'], 0, 'Wednesday /ˈwenzdeɪ/.')),
  V('A1', 'm1-alphabet', mcq('What time is it? 7:30 =', ['half past seven', 'half to seven', 'seven and half'], 0, 'Half past seven.')),
  V('A1', 'm1-present-simple', mcq('I ___ breakfast at 7.', ['make', 'have', 'take'], 1, 'Have breakfast.')),

  /* ---------------- A2 ---------------- */
  G('A2', 'm1-past-simple', mcq('Yesterday I ___ to the cinema.', ['go', 'went', 'gone'], 1, 'Past simple di go: went.')),
  G('A2', 'm1-past-simple', mcq('___ you see the match last night?', ['Did', 'Do', 'Were'], 0, 'Domanda al past simple: did.')),
  G('A2', 'm1-present-continuous', mcq('Listen! Somebody ___ at the door.', ['knocks', 'is knocking', 'knock'], 1, 'Azione in corso adesso.')),
  G('A2', 'm1-comparatives', mcq('This machine is ___ than the old one.', ['more fast', 'faster', 'fastest'], 1, 'Aggettivo corto: -er.')),
  G('A2', 'm1-future', mcq('Look at those clouds! It ___ rain.', ['is going to', 'will to', 'goes to'], 0, 'Previsione basata su evidenze: going to.')),
  G('A2', 'm1-modals', mcq('You ___ wear a helmet here. It\'s the rule.', ['must', 'can', 'would'], 0, 'Obbligo: must.')),
  G('A2', 'm2-countable', mcq('How ___ money do you need?', ['many', 'much', 'lot'], 1, 'Money è non numerabile: much.')),
  G('A2', 'm2-present-perfect', mcq('I ___ never been to London.', ['have', 'am', 'did'], 0, 'Present perfect: have + participio.')),
  G('A2', 'm2-past-continuous', mcq('I ___ TV when you called.', ['watched', 'was watching', 'am watching'], 1, 'Azione in corso interrotta: past continuous.')),
  G('A2', 'm1-adj-adv', mcq('She speaks English very ___.', ['good', 'well', 'nice'], 1, 'Avverbio: well.')),
  G('A2', 'm2-irregular-verbs', gap('I ___ (buy) a new phone last week.', ['bought'], 'Buy – bought – bought.')),
  G('A2', 'm1-present-simple', order(['I usually go to work by bus'], 'Soggetto + avverbio di frequenza + verbo + complementi.')),
  V('A2', 'm1-prepositions', mcq('I\'m interested ___ robotics.', ['on', 'in', 'at'], 1, 'Interested in.')),
  V('A2', 'm3-confusing-words', mcq('Can you ___ me your pen?', ['borrow', 'lend', 'give back'], 1, 'Lend = prestare (dare); borrow = prendere in prestito.')),
  V('A2', 'm2-requests', mcq('___ I open the window? – Sure.', ['Could', 'Must', 'Should'], 0, 'Richiesta di permesso: Could I...?')),

  /* ---------------- B1 ---------------- */
  G('B1', 'm2-present-perfect', mcq('I\'ve worked here ___ 2022.', ['for', 'since', 'from'], 1, 'Since + punto di partenza.')),
  G('B1', 'm3-pp-continuous', mcq('She\'s tired because she ___ all day.', ['has been working', 'worked', 'works'], 0, 'Present perfect continuous: attività prolungata con effetti ora.')),
  G('B1', 'm3-past-perfect', mcq('When I arrived, the train ___.', ['already left', 'had already left', 'has already left'], 1, 'Azione precedente a un\'altra nel passato: past perfect.')),
  G('B1', 'm3-used-to', mcq('I ___ play football, but now I don\'t.', ['used to', 'use to', 'was used to'], 0, 'Abitudine passata: used to + verbo.')),
  G('B1', 'm3-second-conditional', mcq('If I ___ more money, I would buy a car.', ['have', 'had', 'would have'], 1, 'Secondo condizionale: if + past simple.')),
  G('B1', 'm3-passive', mcq('The parts ___ in Germany.', ['make', 'are made', 'are making'], 1, 'Passivo presente: are + participio.')),
  G('B1', 'm3-relative', mcq('The technician ___ repaired the robot is Italian.', ['which', 'who', 'what'], 1, 'Persona: who.')),
  G('B1', 'm3-reported', mcq('He said he ___ tired.', ['is', 'was', 'be'], 1, 'Reported speech: backshift is → was.')),
  G('B1', 'm3-verb-patterns', mcq('I\'m looking forward to ___ you.', ['see', 'seeing', 'saw'], 1, 'Look forward to + -ing.')),
  G('B1', 'm2-conditionals-01', gap('If it ___ (rain) tomorrow, we\'ll stay at home.', ['rains'], 'Primo condizionale: if + present simple.')),
  G('B1', 'm3-modals-deduction', mcq('He\'s not answering. He ___ be in a meeting.', ['must', 'can', 'should to'], 0, 'Deduzione quasi certa: must be.')),
  G('B1', 'm2-present-perfect', tr('Lavoro qui da tre anni.', ['I have worked here for three years', 'I have been working here for three years'], 'Present perfect + for (non "I work here since").')),
  V('B1', 'm3-phrasal-verbs', mcq('Please ___ the form and sign it.', ['fill in', 'fill up', 'fill on'], 0, 'Fill in a form = compilare.')),
  V('B1', 'm3-linkers', mcq('___ the rain, we went out.', ['Although', 'Despite', 'However'], 1, 'Despite + nome.')),
  V('B1', 'm3-confusing-words', mcq('The machine is very ___: it\'s easy to use.', ['sensible', 'practical', 'sensitive'], 1, 'Sensible = assennato (falso amico).')),

  /* ---------------- B2 ---------------- */
  G('B2', 'm4-third-conditional', mcq('If you had told me, I ___ you.', ['would help', 'would have helped', 'had helped'], 1, 'Terzo condizionale: would have + participio.')),
  G('B2', 'm4-wish', mcq('I wish I ___ harder at school.', ['studied', 'had studied', 'would study'], 1, 'Rimpianto sul passato: wish + past perfect.')),
  G('B2', 'm4-causative', mcq('I\'m going to ___ my car repaired.', ['make', 'have', 'let'], 1, 'Causativo: have something done.')),
  G('B2', 'm4-modals-perfect', mcq('You ___ have told me! I didn\'t know.', ['should', 'must', 'can'], 0, 'Rimprovero sul passato: should have.')),
  G('B2', 'm4-reporting-verbs', mcq('She ___ me to check the cables again.', ['suggested', 'advised', 'said'], 1, 'Advise somebody to do.')),
  G('B2', 'm4-future-advanced', mcq('By next June, I ___ my course.', ['will finish', 'will have finished', 'finish'], 1, 'Future perfect: will have + participio.')),
  G('B2', 'm4-kwt', mcq('"It\'s not necessary to come." = You ___ come.', ['mustn\'t', 'don\'t have to', 'can\'t'], 1, 'Assenza di obbligo: don\'t have to (mustn\'t = divieto).')),
  G('B2', 'm3-passive', mcq('The report is said ___ errors.', ['to contain', 'containing', 'that contains'], 0, 'Passivo impersonale: is said to + infinito.')),
  G('B2', 'm4-word-formation', gap('The new system improved the ___ (EFFICIENT) of the plant.', ['efficiency'], 'Nome: efficiency.')),
  V('B2', 'm4-collocations', mcq('We need to ___ a decision today.', ['do', 'make', 'take on'], 1, 'Make a decision.')),
  V('B2', 'm4-collocations', mcq('It\'s hard to ___ a balance between work and life.', ['hit', 'strike', 'beat'], 1, 'Strike a balance.')),
  V('B2', 'm4-word-formation', gap('The instructions were completely ___ (CLEAR), so nobody understood them.', ['unclear'], 'Prefisso negativo: unclear.')),
]

export const DIAG_READING: DiagReading[] = [
  {
    level: 'A1',
    text: 'NOTICE – Gym\nOpen Monday to Friday, 7 am – 9 pm.\nSaturday 9 am – 1 pm. Closed on Sunday.\nPlease bring a towel.',
    questions: [
      mcq('Can you go to the gym on Sunday?', ['Yes', 'No', 'Only in the morning'], 1, 'Closed on Sunday.'),
      mcq('What do you need to bring?', ['A towel', 'A ticket', 'Water'], 0, 'Please bring a towel.'),
    ],
  },
  {
    level: 'A2',
    text: 'Hi Marco,\nThanks for inviting me to your party on Saturday. I\'d love to come, but I\'m working until 8. Is it OK if I arrive at about 9? I\'ll bring some pizza. Can you send me your address again? I deleted your message by mistake!\nSee you,\nLuca',
    questions: [
      mcq('Why will Luca arrive late?', ['He has to work.', 'He has to buy pizza.', 'He doesn\'t know the way.'], 0, 'I\'m working until 8.'),
      mcq('What does Luca ask Marco to do?', ['Buy some pizza', 'Send his address', 'Call him'], 1, 'Can you send me your address again?'),
      mcq('What happened to Marco\'s message?', ['Luca lost his phone.', 'Luca deleted it.', 'Marco didn\'t send it.'], 1, 'I deleted your message by mistake.'),
    ],
  },
  {
    level: 'B1',
    text: 'Our company has decided to introduce a four-day working week for a six-month trial period. Employees will work the same number of hours, but over four days instead of five. Managers hope this will reduce stress and improve productivity. However, some staff are worried that longer days will be tiring, especially for those who travel a long way to work. At the end of the trial, everyone will complete a survey, and the results will decide whether the change becomes permanent.',
    questions: [
      mcq('What will change during the trial?', ['The total hours worked', 'The number of working days', 'The salary'], 1, 'Same hours, four days instead of five.'),
      mcq('Why are some employees worried?', ['They will earn less.', 'Their days will be longer.', 'They will lose their jobs.'], 1, 'Longer days will be tiring.'),
      mcq('How will the company decide about the future?', ['Managers will decide alone.', 'It will depend on employees\' opinions.', 'It will become permanent automatically.'], 1, 'Survey results will decide.'),
    ],
  },
  {
    level: 'B2',
    text: 'Predictive maintenance is often presented as a revolution, yet its underlying principle is hardly new: experienced technicians have always listened for unusual noises or felt for vibrations before a machine failed. What has changed is scale. Sensors now monitor thousands of variables continuously, and algorithms can detect patterns no human could notice. Nevertheless, companies that install sensors without training their staff to interpret the data frequently end up with dashboards full of alerts that nobody acts upon. The technology, in other words, is only as effective as the people who use it.',
    questions: [
      mcq('According to the writer, what is new about predictive maintenance?', ['The basic idea', 'The amount of data that can be analysed', 'The role of technicians'], 1, 'What has changed is scale.'),
      mcq('What problem does the writer mention?', ['Sensors are too expensive.', 'Alerts are ignored when staff are not trained.', 'Algorithms make too many mistakes.'], 1, 'Dashboards full of alerts that nobody acts upon.'),
      mcq('What is the writer\'s main point?', ['Technology will replace technicians.', 'People are essential for technology to work well.', 'Traditional methods are better.'], 1, 'Only as effective as the people who use it.'),
    ],
  },
]

export const DIAG_LISTENING: DiagListening[] = [
  {
    level: 'A1',
    lines: [{ s: 'Woman', t: 'Hello, I\'d like two coffees and one orange juice, please.', v: 'f' }, { s: 'Man', t: 'Sure. That\'s six pounds fifty.', v: 'm' }],
    questions: [
      mcq('How many coffees does the woman want?', ['One', 'Two', 'Three'], 1, 'Two coffees.'),
      mcq('How much does she pay?', ['£6.50', '£5.60', '£16.50'], 0, 'Six pounds fifty.'),
    ],
  },
  {
    level: 'A2',
    lines: [{ s: 'Man', t: 'Hi Sara, it\'s Tom. The meeting tomorrow isn\'t at nine any more – it\'s at half past ten, in room twelve. Please bring the new price list. Thanks!', v: 'm' }],
    questions: [
      mcq('What time is the meeting now?', ['9.00', '10.30', '12.00'], 1, 'Half past ten.'),
      mcq('What must Sara bring?', ['A price list', 'A laptop', 'Room keys'], 0, 'Bring the new price list.'),
    ],
  },
  {
    level: 'B1',
    lines: [
      { s: 'Woman', t: 'How was your first week at the new job?', v: 'f' },
      { s: 'Man', t: 'Better than I expected, actually. I was worried the work would be too technical, but my supervisor explains everything clearly. The only problem is the shifts – I start at six, so I have to get up really early.', v: 'm' },
    ],
    questions: [
      mcq('How does the man feel about his new job?', ['It\'s worse than he expected.', 'It\'s better than he expected.', 'It\'s too technical.'], 1, 'Better than I expected.'),
      mcq('What is the problem for him?', ['His supervisor', 'The early start', 'The salary'], 1, 'I start at six.'),
    ],
  },
  {
    level: 'B2',
    lines: [
      { s: 'Man', t: 'People assume that automation will simply eliminate jobs, but in our plant the picture has been more nuanced. Yes, some repetitive roles disappeared. However, we\'ve had to recruit people to program and maintain the robots, and those positions are actually harder to fill. Frankly, our biggest headache isn\'t technology – it\'s finding staff with the right skills.', v: 'm' },
    ],
    questions: [
      mcq('What does the speaker say about automation in his plant?', ['It has only destroyed jobs.', 'Its effects have been more complex than people think.', 'It has had no effect.'], 1, 'The picture has been more nuanced.'),
      mcq('What is his main difficulty?', ['The cost of robots', 'Finding qualified workers', 'Technical faults'], 1, 'Finding staff with the right skills.'),
    ],
  },
]

/** Compito di scrittura breve del diagnostico, adattato al livello raggiunto. */
export const DIAG_WRITING: Record<DL, { prompt: string; promptIt: string; minWords: number }> = {
  A1: { prompt: 'Write 3–5 sentences about yourself: your name, age, where you live, what you study or do, what you like.', promptIt: 'Scrivi 3–5 frasi su di te.', minWords: 20 },
  A2: { prompt: 'Write a short message (35–50 words) to a friend. Tell them what you did last weekend and invite them to do something next weekend.', promptIt: 'Messaggio a un amico: cosa hai fatto lo scorso weekend + invito.', minWords: 35 },
  B1: { prompt: 'Write an email (80–100 words) to an English friend. Tell them about your school/course, what you like and don\'t like about it, and your plans for the future.', promptIt: 'Email a un amico: il tuo corso, cosa ti piace o no, progetti futuri.', minWords: 80 },
  B2: { prompt: 'Write a paragraph (120–150 words) giving your opinion: "Technology makes our lives easier but also more stressful." Do you agree?', promptIt: 'Paragrafo argomentativo con opinione motivata.', minWords: 120 },
}

/** Speaking del diagnostico: frasi da ripetere/leggere (per livello) e una domanda aperta. */
export const DIAG_SPEAKING = {
  read: [
    { level: 'A1' as DL, text: 'My name is Marco and I live in Italy.' },
    { level: 'A2' as DL, text: 'Last weekend I went to the cinema with my friends.' },
    { level: 'B1' as DL, text: 'I have been studying mechatronics for two years, and I would like to work abroad.' },
    { level: 'B2' as DL, text: 'If I had known about the problem earlier, I would have replaced the sensor immediately.' },
  ],
  question: { text: 'Tell me about your studies and what job you would like to do in the future.', textIt: 'Parla dei tuoi studi e del lavoro che vorresti fare (30–60 secondi).' },
}

/** Autovalutazione (descrittori ispirati ai "can do" del QCER, formulati per la piattaforma). */
export const DIAG_SELF: { skill: 'speaking' | 'writing' | 'listening'; level: DL; it: string }[] = [
  { skill: 'speaking', level: 'A1', it: 'Riesco a presentarmi e a rispondere a domande semplici (nome, età, dove vivo).' },
  { skill: 'speaking', level: 'A2', it: 'Riesco a descrivere la mia giornata e a raccontare cosa ho fatto ieri con frasi semplici.' },
  { skill: 'speaking', level: 'B1', it: 'Riesco a esprimere un\'opinione motivandola e a raccontare un\'esperienza in modo collegato.' },
  { skill: 'speaking', level: 'B2', it: 'Riesco a discutere un argomento astratto con un madrelingua senza grande sforzo, argomentando pro e contro.' },
]
