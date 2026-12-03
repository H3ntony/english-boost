import type { Lesson } from '../../types/content'
import { fix, gap, mcq, order, tr } from '../helpers'

/** MODULO 2 — Grammatica A2 (A2 Key) */
export const module2: Lesson[] = [
  {
    id: 'm2-irregular-verbs', module: 2, level: 'A2', minutes: 25, prereq: ['m1-past-simple'],
    title: 'Essential irregular verbs', titleIt: 'I verbi irregolari essenziali',
    weight: { A2: 3, B1: 3, B2: 2 },
    explain: [
      'I verbi irregolari hanno tre forme: BASE (presente), PAST SIMPLE (passato), PAST PARTICIPLE (participio, usato con have e nel passivo). Esempio dalla scheda della docente: EAT – ATE – EATEN.',
      'Non serve impararli tutti: questi sono i più frequenti negli esami A2/B1. Impara le tre forme a voce alta, a gruppi simili (stesso suono): buy-bought-bought, bring-brought-brought, think-thought-thought.',
      'Il trucco per ricordarli: usali in frasi su di te. "Last summer I went to Spain. I have never been to London."',
    ],
    rules: [
      { title: 'Gruppo A — tre forme uguali', head: ['Base', 'Past', 'Participle', 'Italiano'], rows: [['cut', 'cut', 'cut', 'tagliare'], ['put', 'put', 'put', 'mettere'], ['let', 'let', 'let', 'lasciare'], ['set', 'set', 'set', 'impostare'], ['cost', 'cost', 'cost', 'costare']] },
      { title: 'Gruppo B — past = participle', head: ['Base', 'Past', 'Participle', 'Italiano'], rows: [['buy', 'bought', 'bought', 'comprare'], ['bring', 'brought', 'brought', 'portare'], ['think', 'thought', 'thought', 'pensare'], ['teach', 'taught', 'taught', 'insegnare'], ['make', 'made', 'made', 'fare'], ['send', 'sent', 'sent', 'inviare'], ['build', 'built', 'built', 'costruire'], ['find', 'found', 'found', 'trovare'], ['have', 'had', 'had', 'avere'], ['tell', 'told', 'told', 'dire'], ['leave', 'left', 'left', 'partire/lasciare'], ['meet', 'met', 'met', 'incontrare'], ['pay', 'paid', 'paid', 'pagare'], ['sell', 'sold', 'sold', 'vendere'], ['understand', 'understood', 'understood', 'capire'], ['lose', 'lost', 'lost', 'perdere'], ['spend', 'spent', 'spent', 'spendere']] },
      { title: 'Gruppo C — tre forme diverse', head: ['Base', 'Past', 'Participle', 'Italiano'], rows: [['be', 'was/were', 'been', 'essere'], ['go', 'went', 'gone', 'andare'], ['do', 'did', 'done', 'fare'], ['eat', 'ate', 'eaten', 'mangiare'], ['see', 'saw', 'seen', 'vedere'], ['take', 'took', 'taken', 'prendere'], ['give', 'gave', 'given', 'dare'], ['write', 'wrote', 'written', 'scrivere'], ['speak', 'spoke', 'spoken', 'parlare'], ['break', 'broke', 'broken', 'rompere'], ['choose', 'chose', 'chosen', 'scegliere'], ['drive', 'drove', 'driven', 'guidare'], ['know', 'knew', 'known', 'sapere'], ['begin', 'began', 'begun', 'iniziare'], ['drink', 'drank', 'drunk', 'bere'], ['forget', 'forgot', 'forgotten', 'dimenticare'], ['get', 'got', 'got', 'ottenere'], ['fall', 'fell', 'fallen', 'cadere'], ['wear', 'wore', 'worn', 'indossare'], ['come', 'came', 'come', 'venire'], ['become', 'became', 'become', 'diventare'], ['run', 'ran', 'run', 'correre']] },
    ],
    examples: [
      { en: 'I bought a new phone last week.', it: 'Ho comprato un telefono nuovo la settimana scorsa.' },
      { en: 'Have you ever eaten sushi?', it: 'Hai mai mangiato il sushi?' },
      { en: 'Someone has broken the printer.', it: 'Qualcuno ha rotto la stampante.' },
      { en: 'She wrote the report and sent it to the manager.', it: 'Ha scritto il report e l\'ha mandato al responsabile.' },
    ],
    breakdown: [
      { sentence: 'We have already taken the photos.', parts: [{ t: 'We', role: 'soggetto' }, { t: 'have', role: 'ausiliare' }, { t: 'already', role: 'avverbio' }, { t: 'taken', role: 'participio (3ª forma)' }, { t: 'the photos', role: 'oggetto' }], it: 'Abbiamo già fatto le foto.' },
    ],
    errors: [
      { wrong: 'I have went.', right: 'I have gone / I went.', why: 'Con have si usa la 3ª forma (participle).' },
      { wrong: 'I buyed', right: 'I bought', why: 'Verbo irregolare.' },
      { wrong: 'He has broke it.', right: 'He has broken it.', why: 'Participio di break = broken.' },
    ],
    guided: [
      gap('go – went – ___', 'gone', 'Participio di go.', 'participio'),
      gap('buy – ___ – bought', 'bought', 'Past di buy.'),
      gap('write – wrote – ___', 'written', 'Participio di write (due t).'),
      mcq('Past simple di "think":', ['thinked', 'thought', 'thank'], 1, 'think – thought – thought.'),
    ],
    practice: [
      gap('take – ___ – taken', 'took', 'Past di take.'),
      gap('speak – spoke – ___', 'spoken', 'Participio di speak.'),
      gap('choose – ___ – chosen', 'chose', 'Past di choose.'),
      gap('Yesterday I ___ (forget) my keys.', 'forgot', 'Past di forget.'),
      gap('Have you ever ___ (drive) a truck?', 'driven', 'Participio di drive.'),
      gap('She ___ (teach) maths for 10 years.', 'taught', 'Past di teach.'),
      fix('I have drank too much coffee.', ['I have drunk too much coffee.', "I've drunk too much coffee."], 'drink – drank – drunk.'),
      gap('They ___ (leave) the office at 6.', 'left', 'Past di leave.'),
    ],
    test: [
      gap('begin – began – ___', 'begun', 'Participio.'),
      gap('see – ___ – seen', 'saw', 'Past.'),
      gap('pay – paid – ___', 'paid', 'Participio = past.'),
      gap('Last year we ___ (sell) 2000 machines.', 'sold', 'Past di sell.'),
      gap('I\'ve never ___ (be) to London.', 'been', 'Participio di be.'),
      gap('He ___ (fall) and hurt his leg.', 'fell', 'Past di fall.'),
      fix('She has wrote three emails.', ['She has written three emails.', "She's written three emails."], 'Participio: written.'),
      gap('What did you ___ (bring)?', 'bring', 'Dopo did: base!'),
    ],
    sources: ['Materiale docente: HTEC8 BASIC COMPARATIVE GRAMMAR SCHEME (EAT – ATE – EATEN)'],
  },

  {
    id: 'm2-present-perfect', module: 2, level: 'A2', minutes: 30, prereq: ['m1-past-simple', 'm2-irregular-verbs'],
    title: 'Present perfect vs past simple', titleIt: 'Present perfect e differenza con il past simple',
    weight: { A2: 3, B1: 3, B2: 3 },
    explain: [
      'Il present perfect si forma con HAVE/HAS + PARTICIPIO (3ª forma): I have eaten, she has worked.',
      'Si usa per azioni nel passato in un momento NON SPECIFICATO, soprattutto ESPERIENZE di vita ("Have you ever been to London?"), azioni recenti con effetto sul presente ("I\'ve lost my keys" → ora non le ho) e situazioni iniziate nel passato e ANCORA VERE ("I\'ve lived here all my life").',
      'La regola chiave della tua docente: PAST SIMPLE = sappiamo/chiediamo QUANDO (yesterday, in 2020, ago, When...?). PRESENT PERFECT = NON diciamo quando (ever, never, already, just, yet, so far, in my life, How many times...?).',
      'Parole chiave: ever (mai, nelle domande), never (mai), just (appena), already (già), yet (ancora/già, in negative e domande, a fine frase), for (per un periodo), since (da un momento preciso), so far / up until now.',
      'FOR = per il PERiodo di (for 3 years); SINCE = DA QUANDO, da un momento specifico (since 2020, since Monday).',
    ],
    rules: [
      { head: ['', 'Forma', 'Esempio'], rows: [
        ['+', 'S + have/has + participio', 'I\'ve eaten / He\'s eaten'], ['−', 'S + haven\'t/hasn\'t + participio', 'I haven\'t eaten'], ['?', 'Have/Has + S + participio?', 'Have you eaten?'],
      ] },
      { title: 'Past simple vs present perfect', head: ['Past simple (quando è noto)', 'Present perfect (quando non è detto)'], rows: [
        ['I went to London in 2022.', 'I have been to London twice.'], ['She lost her keys yesterday.', 'She has lost her keys (e ora non le ha).'], ['When did you start?', 'How long have you worked here?'], ['yesterday, ago, last..., in 2019', 'ever, never, just, already, yet, for, since'],
      ] },
    ],
    examples: [
      { en: 'I\'ve never been to the UK.', it: 'Non sono mai stato nel Regno Unito.' },
      { en: 'Have you ever used a 3D printer?', it: 'Hai mai usato una stampante 3D?' },
      { en: 'The technician has just arrived.', it: 'Il tecnico è appena arrivato.' },
      { en: 'We haven\'t finished the test yet.', it: 'Non abbiamo ancora finito il test.' },
      { en: 'She has lived in Massafra all her life.', it: 'Ha vissuto (e vive) a Massafra tutta la vita.', note: 'Esempio della docente.' },
      { en: 'I\'ve worked here for two years / since 2023.', it: 'Lavoro qui da due anni / dal 2023.', note: 'In italiano usiamo il presente!' },
    ],
    breakdown: [
      { sentence: 'Have you finished the report yet?', parts: [{ t: 'Have', role: 'ausiliare' }, { t: 'you', role: 'soggetto' }, { t: 'finished', role: 'participio' }, { t: 'the report', role: 'oggetto' }, { t: 'yet?', role: 'già? (in fondo alla domanda)' }], it: 'Hai già finito il report?' },
    ],
    errors: [
      { wrong: 'I have seen him yesterday.', right: 'I saw him yesterday.', why: 'Yesterday = momento preciso → past simple.' },
      { wrong: 'I live here since 2020.', right: 'I have lived here since 2020.', why: 'Da quando... ancora vero → present perfect (in italiano usiamo il presente).' },
      { wrong: 'I work here from two years.', right: 'I have worked here for two years.', why: 'Durata → for + present perfect.' },
      { wrong: 'Did you ever go to Paris?', right: 'Have you ever been to Paris?', why: 'Esperienza di vita senza tempo → present perfect.' },
    ],
    guided: [
      mcq('I ___ to London in 2022.', ['have been', 'went'], 1, 'Data precisa → past simple.'),
      mcq('___ you ever ___ a robot?', ['Did / programmed', 'Have / programmed'], 1, 'Esperienza (ever) → present perfect.'),
      gap('I\'ve lived here ___ 2019.', 'since', 'Momento preciso → since.', 'da (momento)'),
      gap('She has worked here ___ five years.', 'for', 'Periodo → for.', 'da (periodo)'),
    ],
    practice: [
      gap('We have ___ finished. Look, it\'s ready! (appena)', 'just', 'Just = appena.'),
      gap('Have you done your homework ___?', 'yet', 'Yet in fondo alle domande.'),
      mcq('How long ___ you known Marco?', ['do', 'have', 'did'], 1, 'How long + present perfect.'),
      fix('I know him since we were children.', ["I've known him since we were children.", 'I have known him since we were children.'], 'Ancora vero → present perfect.'),
      fix('Have you seen the match last night?', 'Did you see the match last night?', 'Last night → past simple.'),
      gap('She ___ (already / send) the invoice.', ["has already sent", "'s already sent"], 'Already tra has e participio.'),
      tr('Non sono mai stato a Londra.', ["I've never been to London.", 'I have never been to London.'], 'Esperienza → present perfect.'),
      tr('Lavoro qui da tre anni.', ["I've worked here for three years.", 'I have worked here for three years.', "I've been working here for three years.", 'I have been working here for three years.'], 'Da + periodo → present perfect + for.'),
    ],
    test: [
      mcq('When ___ you start your course?', ['have', 'did'], 1, 'When → past simple.'),
      mcq('I ___ my phone. I can\'t find it anywhere!', ['lost', 'have lost'], 1, 'Effetto sul presente.'),
      gap('He hasn\'t called me ___.', 'yet', 'Yet nelle negative.'),
      gap('They have been married ___ 2015.', 'since', 'Since + anno.'),
      fix('I have finished school two years ago.', 'I finished school two years ago.', 'Ago → past simple.'),
      mcq('How many times ___ to Rome?', ['have you been', 'did you go'], 0, 'How many times (senza tempo) → present perfect.'),
      gap('I\'ve ___ (never / eat) sushi.', 'never eaten', 'never + participio.'),
      tr('Sei mai stato in Inghilterra?', ['Have you ever been to England?'], 'Have you ever been to...?'),
    ],
    sources: ['Materiale docente: HTEC 8 LEX1 – Past simple vs Present perfect; FOR/SINCE', 'Materiale docente: HTEC8 BASIC COMPARATIVE GRAMMAR SCHEME (keywords ALREADY, JUST, YET, EVER, NEVER, FOR/SINCE)'],
  },

  {
    id: 'm2-past-continuous', module: 2, level: 'A2', minutes: 20, prereq: ['m1-past-simple'],
    title: 'Past continuous', titleIt: 'Past continuous (stavo facendo)',
    weight: { A2: 2, B1: 3, B2: 2 },
    explain: [
      'Il past continuous (WAS/WERE + -ING) descrive un\'azione IN CORSO in un momento del passato: "At 9 pm I was watching TV" (stavo guardando).',
      'Si combina con il past simple: l\'azione lunga (sfondo) va al continuous, l\'azione breve che la interrompe va al simple. "I was driving home WHEN the phone rang."',
      'WHILE (mentre) introduce di solito l\'azione lunga: "While I was working, the alarm went off."',
      'È fondamentale per raccontare storie (A2 Key Part 7, B1 Writing Part 2 story).',
    ],
    rules: [
      { head: ['', 'Forma', 'Esempio'], rows: [
        ['+', 'S + was/were + -ing', 'They were working.'], ['−', 'S + wasn\'t/weren\'t + -ing', 'I wasn\'t listening.'], ['?', 'Was/Were + S + -ing?', 'What were you doing?'],
      ] },
    ],
    examples: [
      { en: 'What were you doing at 10 last night?', it: 'Cosa stavi facendo ieri sera alle 10?' },
      { en: 'I was checking the cables when the power went off.', it: 'Stavo controllando i cavi quando è andata via la corrente.' },
      { en: 'While we were waiting, it started to rain.', it: 'Mentre aspettavamo, ha cominciato a piovere.' },
    ],
    breakdown: [
      { sentence: 'She was walking home when she saw the accident.', parts: [{ t: 'She was walking home', role: 'azione lunga (sfondo)' }, { t: 'when', role: 'quando' }, { t: 'she saw the accident', role: 'azione breve (past simple)' }], it: 'Stava tornando a casa quando ha visto l\'incidente.' },
    ],
    errors: [
      { wrong: 'When I arrived, they had dinner (= stavano cenando).', right: 'When I arrived, they were having dinner.', why: 'Azione in corso → past continuous.' },
      { wrong: 'While I cooked, the phone was ringing.', right: 'While I was cooking, the phone rang.', why: 'Lunga = continuous, breve = simple.' },
    ],
    guided: [
      mcq('At 8 o\'clock I ___ breakfast.', ['had', 'was having'], 1, 'In corso a un\'ora precisa.'),
      mcq('I was sleeping when the alarm ___.', ['rang', 'was ringing'], 0, 'Azione breve → past simple.'),
      gap('They ___ (play) football when it started to rain.', 'were playing', 'Azione lunga.', 'were + -ing'),
      gap('___ you working at midnight?', 'Were', 'You → were.'),
    ],
    practice: [
      gap('While I ___ (drive), I saw an accident.', 'was driving', 'While + continuous.'),
      mcq('She ___ when I called her.', ["wasn't listening", "didn't listening"], 0, 'Negativa: wasn\'t + -ing.'),
      fix('When I arrived, she cooked dinner (= stava cucinando).', ['When I arrived, she was cooking dinner.'], 'In corso → continuous.'),
      order('What were you doing at 9 last night?', 'Was/were + S + -ing.'),
      tr('Stavo lavorando quando è arrivato il capo.', ['I was working when the boss arrived.'], 'Lunga + breve.'),
    ],
    test: [
      mcq('The sun ___ when we left the hotel.', ['shone', 'was shining'], 1, 'Sfondo descrittivo.'),
      gap('I ___ (cut) the cable when I hurt my finger.', 'was cutting', 'Azione lunga.'),
      gap('He fell while he ___ (run).', 'was running', 'While + continuous.'),
      mcq('What ___ when the fire alarm went off?', ['did you do', 'were you doing'], 1, 'Azione in corso.'),
      fix('While I was reading, the lights were going out.', 'While I was reading, the lights went out.', 'Azione breve → simple.'),
      tr('Mentre aspettavo, ho letto il giornale.', ['While I was waiting, I read the newspaper.', 'I read the newspaper while I was waiting.'], 'While + continuous.'),
    ],
  },

  {
    id: 'm2-countable', module: 2, level: 'A2', minutes: 20,
    title: 'Countable and uncountable: much, many, a lot of, a few, a little', titleIt: 'Numerabili e non numerabili, quantificatori',
    weight: { A2: 3, B1: 3, B2: 2 },
    explain: [
      'Nomi NUMERABILI: si contano (one tool, two tools). Nomi NON NUMERABILI: non hanno plurale e non vogliono a/an (water, money, time, information, advice, furniture, equipment, news, homework, luggage, work).',
      'Attenzione: in italiano diciamo "le informazioni", "i consigli", "i mobili", ma in inglese sono non numerabili: information, advice, furniture — MAI con la -s!',
      'MANY (molti) con numerabili plurali, MUCH (molto) con non numerabili, soprattutto in negative e domande. A LOT OF va bene con tutti, specialmente nelle affermative.',
      'A FEW (alcuni) con numerabili, A LITTLE (un po\' di) con non numerabili. HOW MANY? / HOW MUCH?',
    ],
    rules: [
      { head: ['', 'Numerabili (plurale)', 'Non numerabili'], rows: [
        ['molti/molto', 'many / a lot of', 'much / a lot of'], ['alcuni / un po\'', 'a few / some', 'a little / some'], ['quanti/quanto?', 'How many?', 'How much?'], ['troppi/troppo', 'too many', 'too much'],
      ] },
      { title: 'Non numerabili traditori', head: ['Inglese', 'Italiano', 'Per contarli'], rows: [
        ['information', 'informazioni', 'a piece of information'], ['advice', 'consigli', 'a piece of advice'], ['furniture', 'mobili', 'a piece of furniture'], ['equipment', 'attrezzatura', 'a piece of equipment'], ['news', 'notizie', 'a piece of news'], ['luggage', 'bagagli', 'a suitcase'],
      ] },
    ],
    examples: [
      { en: 'How much money do you need?', it: 'Quanti soldi ti servono?' },
      { en: 'We don\'t have many spare parts.', it: 'Non abbiamo molti pezzi di ricambio.' },
      { en: 'Can you give me some information about the course?', it: 'Puoi darmi delle informazioni sul corso?' },
      { en: 'I need a little help with this.', it: 'Mi serve un po\' di aiuto con questo.' },
    ],
    breakdown: [
      { sentence: 'There isn\'t much time left.', parts: [{ t: 'There isn\'t', role: 'non c\'è' }, { t: 'much', role: 'molto (non numerabile)' }, { t: 'time', role: 'nome non numerabile' }, { t: 'left', role: 'rimasto' }], it: 'Non è rimasto molto tempo.' },
    ],
    errors: [
      { wrong: 'informations / advices', right: 'information / advice', why: 'Non numerabili: niente -s.' },
      { wrong: 'How many money?', right: 'How much money?', why: 'Money è non numerabile.' },
      { wrong: 'an advice', right: 'some advice / a piece of advice', why: 'Niente a/an con i non numerabili.' },
    ],
    guided: [
      mcq('How ___ people work here?', ['much', 'many'], 1, 'People è numerabile plurale.'),
      mcq('I don\'t have ___ time.', ['much', 'many'], 0, 'Time → non numerabile.'),
      mcq('Could you give me some ___?', ['informations', 'information'], 1, 'Information non ha plurale.'),
      gap('There are a ___ biscuits left. (alcuni)', 'few', 'Numerabile → a few.', 'numerabile'),
    ],
    practice: [
      gap('Add a ___ salt. (un po\')', 'little', 'Non numerabile → a little.'),
      gap('How ___ does it cost?', 'much', 'Prezzo → how much.'),
      fix('He gave me a good advice.', ['He gave me some good advice.', 'He gave me a good piece of advice.', 'He gave me good advice.'], 'Advice non numerabile.'),
      fix('The news are good.', 'The news is good.', 'News è singolare.'),
      mcq('There\'s too ___ noise in here.', ['much', 'many'], 0, 'Noise → non numerabile.'),
      tr('Abbiamo bisogno di nuovi mobili.', ['We need new furniture.', 'We need some new furniture.'], 'Furniture non ha plurale.'),
    ],
    test: [
      mcq('How ___ water do you drink?', ['much', 'many'], 0, 'Water → much.'),
      mcq('There weren\'t ___ students in class.', ['much', 'many'], 1, 'Students → many.'),
      gap('I have a ___ friends in London.', 'few', 'Numerabile.'),
      fix('I need some informations.', 'I need some information.', 'Niente -s.'),
      mcq('The company bought new ___.', ['equipments', 'equipment'], 1, 'Equipment non numerabile.'),
      gap('We have a ___ of work today.', 'lot', 'A lot of.'),
      tr('Quanti soldi hai?', ['How much money do you have?', 'How much money have you got?'], 'How much + non numerabile.'),
    ],
  },

  {
    id: 'm2-conditionals-01', module: 2, level: 'A2', minutes: 20, prereq: ['m1-present-simple', 'm1-future'],
    title: 'Zero and first conditional', titleIt: 'Periodo ipotetico di tipo 0 e 1',
    weight: { A2: 2, B1: 3, B2: 2 },
    explain: [
      'ZERO CONDITIONAL (fatti sempre veri): IF + present simple, present simple. "If you heat ice, it melts." "If the sensor detects smoke, the alarm starts."',
      'FIRST CONDITIONAL (situazioni reali e probabili nel futuro): IF + present simple, WILL + verbo base. "If it rains tomorrow, I\'ll stay at home."',
      'Errore tipico: dopo IF NON si mette will! In italiano diciamo "se pioverà", in inglese "if it rains". Lo stesso vale con WHEN, AS SOON AS, UNLESS (= if not).',
    ],
    rules: [
      { head: ['Tipo', 'Frase con IF', 'Frase principale', 'Esempio'], rows: [
        ['0', 'present simple', 'present simple', 'If you press this, the machine stops.'], ['1', 'present simple', 'will + base', 'If you study, you\'ll pass.'],
      ] },
    ],
    examples: [
      { en: 'If you don\'t hurry, you\'ll miss the train.', it: 'Se non ti sbrighi, perderai il treno.' },
      { en: 'If the temperature is too high, the system shuts down.', it: 'Se la temperatura è troppo alta, il sistema si spegne.' },
      { en: 'I\'ll call you when I arrive.', it: 'Ti chiamo quando arrivo.' },
      { en: 'Unless you wear gloves, you can\'t enter.', it: 'Se non indossi i guanti, non puoi entrare.' },
    ],
    breakdown: [
      { sentence: 'If I pass the exam, I will celebrate.', parts: [{ t: 'If I pass the exam', role: 'condizione: present simple' }, { t: 'I will celebrate', role: 'risultato: will + base' }], it: 'Se passo l\'esame, festeggerò.' },
    ],
    errors: [
      { wrong: 'If it will rain, I will stay home.', right: 'If it rains, I will stay home.', why: 'Mai will dopo if.' },
      { wrong: 'When I will arrive, I call you.', right: 'When I arrive, I\'ll call you.', why: 'Dopo when (futuro) → present simple.' },
    ],
    guided: [
      mcq('If it ___ tomorrow, we\'ll cancel the trip.', ['rains', 'will rain'], 0, 'Dopo if: present simple.'),
      mcq('If you mix red and white, you ___ pink.', ['get', 'will get'], 0, 'Fatto sempre vero → zero conditional.'),
      gap('If you study hard, you ___ (pass) the exam.', ['will pass', "'ll pass"], 'Primo condizionale.', 'will + base'),
      mcq('I\'ll call you when I ___ home.', ['get', 'will get'], 0, 'Dopo when: present.'),
    ],
    practice: [
      gap('If she ___ (not / come), we\'ll start without her.', ["doesn't come", 'does not come'], 'Present simple negativo dopo if.'),
      gap('If you press the red button, the machine ___ (stop).', ['stops', 'will stop'], 'Zero (o primo) conditional.'),
      fix('If I will see him, I will tell him.', ["If I see him, I will tell him.", "If I see him, I'll tell him."], 'Niente will dopo if.'),
      order('What will you do if you fail the test?', 'Domanda con primo condizionale.'),
      tr('Se piove, resto a casa.', ["If it rains, I'll stay at home.", 'If it rains, I will stay at home.', "If it rains, I'll stay home.", 'If it rains, I stay at home.', 'If it rains, I stay home.'], 'If + present, will + base.'),
    ],
    test: [
      mcq('If you ___ water to 100°C, it boils.', ['heat', 'will heat'], 0, 'Zero conditional.'),
      gap('If we miss the bus, we ___ (be) late.', ['will be', "'ll be"], 'Primo condizionale.'),
      mcq('___ you hurry, you\'ll miss the start.', ['If', 'Unless'], 1, 'Unless = if not.'),
      fix('As soon as I will finish, I will call you.', ["As soon as I finish, I will call you.", "As soon as I finish, I'll call you."], 'Dopo as soon as: present.'),
      gap('If the light ___ (turn) red, the robot stops.', 'turns', 'It → turns.'),
      tr('Se finisco presto, ti chiamo.', ["If I finish early, I'll call you.", 'If I finish early, I will call you.'], 'If + present, will.'),
    ],
  },

  {
    id: 'm2-verb-patterns', module: 2, level: 'A2', minutes: 20,
    title: 'Like, want, would like + -ing / to', titleIt: 'Verbi + -ing o + to (base)',
    weight: { A2: 3, B1: 3, B2: 2 },
    explain: [
      'Dopo alcuni verbi si usa -ING: like, love, hate, enjoy, don\'t mind, finish, stop. "I enjoy working in a team."',
      'Dopo altri si usa TO + verbo: want, would like, need, decide, hope, plan, learn, try, agree, promise. "I want to become a technician."',
      'Attenzione: WOULD LIKE (vorrei) + TO: "I would like to work abroad." LIKE (mi piace) + -ING: "I like working with my hands."',
      'Dopo le preposizioni (in, at, of, about, for, without) il verbo va sempre in -ING: "I\'m good at solving problems." "I\'m interested in learning programming."',
    ],
    rules: [
      { head: ['+ -ing', '+ to + base'], rows: [
        ['like, love, hate, enjoy', 'want, would like, need'], ['finish, stop, don\'t mind, avoid', 'decide, hope, plan, learn'], ['preposizione + -ing (good at doing)', 'agree, promise, offer, try'],
      ] },
    ],
    examples: [
      { en: 'In my free time, I like listening to music and playing football.', it: 'Nel tempo libero mi piace ascoltare musica e giocare a calcio.', note: 'Dal materiale della docente.' },
      { en: 'I would like to work in robotics.', it: 'Vorrei lavorare nella robotica.' },
      { en: 'I\'m good at problem-solving.', it: 'Sono bravo a risolvere problemi.' },
      { en: 'She decided to study engineering.', it: 'Ha deciso di studiare ingegneria.' },
    ],
    breakdown: [
      { sentence: 'I am interested in learning programming.', parts: [{ t: 'I am interested', role: 'sono interessato' }, { t: 'in', role: 'preposizione' }, { t: 'learning', role: 'verbo -ing (dopo preposizione)' }, { t: 'programming', role: 'oggetto' }], it: 'Mi interessa imparare a programmare.' },
    ],
    errors: [
      { wrong: 'I would like working abroad.', right: 'I would like to work abroad.', why: 'Would like + to.' },
      { wrong: 'I enjoy to travel.', right: 'I enjoy travelling.', why: 'Enjoy + -ing.' },
      { wrong: 'I\'m good in to fix things.', right: 'I\'m good at fixing things.', why: 'Good at + -ing.' },
      { wrong: 'I want that you come.', right: 'I want you to come.', why: 'Want + persona + to.' },
    ],
    guided: [
      mcq('I enjoy ___ new things.', ['to learn', 'learning'], 1, 'Enjoy + -ing.'),
      mcq('I\'d like ___ a coffee, please.', ['having', 'to have'], 1, 'Would like + to.'),
      gap('She\'s interested ___ studying abroad.', 'in', 'Interested in + -ing.', 'preposizione'),
      mcq('We decided ___ a new car.', ['buying', 'to buy'], 1, 'Decide + to.'),
    ],
    practice: [
      gap('I\'m good at ___ (fix) computers.', 'fixing', 'At + -ing.'),
      gap('He wants ___ (become) an engineer.', 'to become', 'Want + to.'),
      mcq('Have you finished ___ the report?', ['writing', 'to write'], 0, 'Finish + -ing.'),
      fix('I hope seeing you soon.', 'I hope to see you soon.', 'Hope + to.'),
      fix('My boss wants that I work on Saturday.', 'My boss wants me to work on Saturday.', 'Want + persona + to.'),
      tr('Mi piace lavorare in squadra.', ['I like working in a team.', 'I like to work in a team.', 'I enjoy working in a team.'], 'Like + -ing.'),
    ],
    test: [
      mcq('I don\'t mind ___ late.', ['working', 'to work'], 0, 'Don\'t mind + -ing.'),
      mcq('They need ___ more staff.', ['hiring', 'to hire'], 1, 'Need + to.'),
      gap('Thank you for ___ (help) me.', 'helping', 'For + -ing.'),
      fix('I would like visiting London.', 'I would like to visit London.', 'Would like + to.'),
      gap('She promised ___ (call) me.', 'to call', 'Promise + to.'),
      tr('Vorrei lavorare all\'estero.', ["I'd like to work abroad.", 'I would like to work abroad.'], 'Would like + to.'),
    ],
    sources: ['Materiale docente: Inglese.pdf – Parlare di sé, skills lavorative (I am good at...)'],
  },

  {
    id: 'm2-requests', module: 2, level: 'A2', minutes: 20,
    title: 'Requests, offers and suggestions', titleIt: 'Richieste, offerte e proposte (funzioni comunicative)',
    weight: { A2: 3, B1: 3, B2: 2 },
    explain: [
      'Nelle email (A2 Key Part 6, B1 Writing Part 1) e nello Speaking devi saper CHIEDERE, OFFRIRE, PROPORRE, ACCETTARE e RIFIUTARE. Sono frasi fisse: imparale a memoria.',
      'Richieste: Can you...? (informale) – Could you...? (più cortese) – Could you please...? – Would you mind + -ing? (molto cortese).',
      'Proposte: Let\'s + base (Let\'s meet at 6) – Why don\'t we + base? – How about / What about + -ing? (How about going to the cinema?) – Shall we...?',
      'Offerte: Shall I + base? (Shall I open the window?) – I\'ll... – Would you like...?',
    ],
    rules: [
      { head: ['Funzione', 'Espressioni', 'Struttura'], rows: [
        ['Chiedere', 'Can you / Could you / Would you mind', 'Could you + base? / Would you mind + -ing?'],
        ['Proporre', 'Let\'s / Why don\'t we / How about / Shall we', 'Let\'s + base; How about + -ing'],
        ['Offrire', 'Shall I / I\'ll / Would you like', 'Shall I + base?; Would you like + nome / to + base'],
        ['Accettare', 'Sure! / Of course. / That\'s a great idea!', ''], ['Rifiutare', 'I\'m sorry, but I can\'t... / I\'m afraid...', ''],
      ] },
    ],
    examples: [
      { en: 'Could you please send me directions to your office?', it: 'Potrebbe gentilmente inviarmi le indicazioni per il suo ufficio?', note: 'Email formale della docente.' },
      { en: 'Could you help us by handling some of the work?', it: 'Potresti aiutarci occupandoti di parte del lavoro?', note: 'Email della docente.' },
      { en: 'How about meeting on Friday?', it: 'Che ne dici di vederci venerdì?' },
      { en: 'Why don\'t we ask the supplier?', it: 'Perché non chiediamo al fornitore?' },
      { en: 'Shall I book a table?', it: 'Prenoto un tavolo?' },
    ],
    breakdown: [
      { sentence: 'Would you mind checking my email?', parts: [{ t: 'Would you mind', role: 'richiesta molto cortese' }, { t: 'checking', role: 'verbo -ing' }, { t: 'my email?', role: 'oggetto' }], it: 'Ti dispiacerebbe controllare la mia email?' },
    ],
    errors: [
      { wrong: 'How about to go to the cinema?', right: 'How about going to the cinema?', why: 'How about + -ing.' },
      { wrong: 'Let\'s to meet at 6.', right: 'Let\'s meet at 6.', why: 'Let\'s + base.' },
      { wrong: 'Would you mind to open the window?', right: 'Would you mind opening the window?', why: 'Would you mind + -ing.' },
    ],
    guided: [
      mcq('How about ___ a pizza tonight?', ['to have', 'having', 'have'], 1, 'How about + -ing.'),
      mcq('Let\'s ___ the meeting at 10.', ['start', 'to start', 'starting'], 0, 'Let\'s + base.'),
      mcq('___ I carry your bag? (offerta)', ['Shall', 'Will', 'Do'], 0, 'Offerta: Shall I...?'),
      gap('Would you mind ___ (close) the door?', 'closing', 'Would you mind + -ing.', '-ing'),
    ],
    practice: [
      gap('Why ___ we go by train?', "don't", 'Why don\'t we...?'),
      gap('___ you please call me back?', ['Could', 'Can', 'Would'], 'Richiesta cortese.'),
      fix('What about to meet on Monday?', 'What about meeting on Monday?', 'What about + -ing.'),
      order('Could you send me the price list?', 'Could you + base?'),
      tr('Che ne dici di andare al cinema?', ['How about going to the cinema?', 'What about going to the cinema?'], 'How about + -ing.'),
    ],
    test: [
      mcq('___ go to the beach! (proposta)', ["Let's", 'Shall', 'How about'], 0, 'Let\'s + base.'),
      gap('Would you like ___ (come) with us?', 'to come', 'Would you like + to.'),
      fix('Let\'s to have a break.', "Let's have a break.", 'Let\'s + base.'),
      mcq('Formale: "___ you please confirm the booking?"', ['Can', 'Could', 'Shall'], 1, 'Could = più cortese.'),
      gap('Shall I ___ (open) the window?', 'open', 'Shall I + base.'),
      tr('Potresti aiutarmi, per favore?', ['Could you help me, please?', 'Could you please help me?', 'Can you help me, please?', 'Can you please help me?'], 'Could you + base.'),
    ],
    sources: ['Materiale docente: HTEC 8 LEX1 – email (Could you please..., Please get back to me asap)', 'Materiale docente: Inglese.pdf – email di richiesta'],
  },
]
