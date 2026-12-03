import type { Lesson } from '../../types/content'
import { fix, gap, mcq, order, tr } from '../helpers'

/** MODULO 1 — Fondamenta (parte A) */
export const module1a: Lesson[] = [
  {
    id: 'm1-alphabet', module: 1, level: 'A1', minutes: 15,
    title: 'Alphabet, spelling and numbers', titleIt: 'Alfabeto, spelling, numeri e pronuncia',
    weight: { A2: 3, B1: 2, B2: 1 },
    explain: [
      'In inglese le lettere si pronunciano in modo diverso dall\'italiano. All\'esame ti possono chiedere di fare lo spelling del tuo cognome (Speaking Part 1) e nel Listening dovrai scrivere nomi che vengono "spellati" lettera per lettera (A2 Key Part 2, B1 Preliminary Part 3).',
      'Le lettere più pericolose per un italiano sono: A (si dice "ei"), E (si dice "i"), I (si dice "ai"), G (si dice "gi") e J (si dice "gei"), R (si dice "ar"), Y (si dice "uai"), W (si dice "dabliu").',
      'Anche i numeri sono fondamentali: orari, prezzi, date e numeri di telefono compaiono in ogni prova di ascolto. Attenzione a 13/30, 14/40, 15/50: nei numeri in -teen l\'accento cade alla fine (thir-TEEN), in quelli in -ty all\'inizio (THIR-ty).',
    ],
    rules: [
      { title: 'Lettere difficili', head: ['Lettera', 'Pronuncia approssimativa', 'Attenzione'], rows: [
        ['A', 'ei', 'come in "name"'], ['E', 'i', 'come in "me"'], ['I', 'ai', 'come in "my"'],
        ['G', 'gi', 'non "ge"'], ['J', 'gei', 'G e J si confondono spesso'], ['H', 'eic', 'non "acca"'],
        ['R', 'ar', ''], ['W', 'dabliu', '"double u"'], ['Y', 'uai', 'non "ipsilon"'], ['Z', 'zed (UK) / zi (US)', ''],
      ] },
      { title: 'Numeri, date e orari', head: ['Scrivi', 'Leggi'], rows: [
        ['13 / 30', 'thirteen / thirty'], ['1st, 2nd, 3rd, 4th', 'first, second, third, fourth'],
        ['12th May', 'the twelfth of May'], ['8.30', 'eight thirty / half past eight'], ['7.15', 'quarter past seven'], ['7.45', 'quarter to eight'],
        ['£4.50', 'four pounds fifty'], ['0', '"oh" nei numeri di telefono, "zero" in matematica'],
      ] },
    ],
    examples: [
      { en: 'My surname is Rossi: R-O-double S-I.', it: 'Il mio cognome è Rossi: R-O-doppia S-I.', note: 'Due lettere uguali: "double S".' },
      { en: 'The course starts at half past eight.', it: 'Il corso inizia alle otto e mezza.' },
      { en: 'My birthday is on the third of June.', it: 'Il mio compleanno è il tre giugno.' },
      { en: 'It costs fifteen euros.', it: 'Costa quindici euro.' },
    ],
    breakdown: [
      { sentence: 'Can you spell your surname, please?', parts: [{ t: 'Can', role: 'verbo modale (domanda)' }, { t: 'you', role: 'soggetto' }, { t: 'spell', role: 'verbo: fare lo spelling' }, { t: 'your surname', role: 'complemento oggetto' }, { t: 'please?', role: 'cortesia' }], it: 'Puoi fare lo spelling del tuo cognome, per favore?' },
    ],
    errors: [
      { wrong: 'I = "i"', right: 'I = "ai"', why: 'Le vocali inglesi si leggono come i loro nomi: A "ei", E "i", I "ai".' },
      { wrong: 'thirty (per dire 13)', right: 'thirteen', why: 'Nei numeri -teen l\'accento è alla fine e la "n" si sente chiaramente.' },
      { wrong: 'the 3 of June (letto "three")', right: 'the third of June', why: 'Nelle date si usano i numeri ordinali (first, second, third...).' },
    ],
    guided: [
      mcq('Come si pronuncia la lettera "I"?', ['i', 'ai', 'ei'], 1, 'La I si legge "ai", come nella parola "my".'),
      mcq('Come si legge "8.30"?', ['eight thirteen', 'half past eight', 'half to eight'], 1, '8.30 = "half past eight" oppure "eight thirty".'),
      mcq('"The ___ of May" (12/5)', ['twelve', 'twelfth', 'twelveth'], 1, 'L\'ordinale di 12 è "twelfth" (attenzione alla grafia).'),
      gap('7.15 = quarter ___ seven', 'past', '"Past" = dopo l\'ora; "to" = prima dell\'ora.', 'dopo le sette'),
    ],
    practice: [
      mcq('Quale numero ha l\'accento sull\'ultima sillaba?', ['forty', 'fourteen', 'fifty'], 1, '-teen: accento finale (four-TEEN).'),
      gap('7.45 = quarter ___ eight', 'to', '7.45 è un quarto PRIMA delle otto: "quarter to eight".'),
      mcq('Come si dice "doppia L" nello spelling?', ['two L', 'double L', 'L L'], 1, 'Si dice "double L".'),
      gap('1st = ___', 'first', 'Ordinali irregolari: first, second, third.'),
      gap('22nd = twenty-___', 'second', '22nd = twenty-second.'),
      mcq('Nel numero di telefono "07577" lo zero si dice di solito...', ['oh', 'nothing', 'none'], 0, 'Nei numeri di telefono 0 si legge "oh".'),
    ],
    test: [
      mcq('La lettera "E" si pronuncia:', ['e', 'i', 'ai'], 1, 'E = "i".'),
      mcq('La lettera "Y" si pronuncia:', ['ipsilon', 'uai', 'i'], 1, 'Y = "uai".'),
      mcq('"Quarter past nine" =', ['9.45', '9.15', '8.45'], 1, 'Past = dopo: 9.15.'),
      gap('3rd = ___', 'third', 'Third è irregolare.'),
      mcq('Come si legge 50?', ['fifteen', 'fifty', 'fivety'], 1, '50 = fifty (accento all\'inizio).'),
      gap('"Half past ten" = 10.___', '30', 'Half past = e mezza.'),
      mcq('Quale lettera si legge "gei"?', ['G', 'J', 'H'], 1, 'J = "gei"; G = "gi".'),
      tr('Il mio compleanno è il due marzo.', ['My birthday is on the second of March.', 'My birthday is on March the second.', 'My birthday is on 2nd March.', 'My birthday is on March 2nd.', 'My birthday is the second of March.'], 'Date: on + the second of March.'),
    ],
    tips: ['All\'esame lo spelling del cognome è spesso la prima domanda dello Speaking: allenati a dirlo velocemente.'],
  },

  {
    id: 'm1-be', module: 1, level: 'A1', minutes: 20,
    title: 'The verb TO BE', titleIt: 'Il verbo essere (to be)',
    weight: { A2: 3, B1: 3, B2: 1 },
    explain: [
      '"To be" significa "essere" ma si usa anche dove in italiano usiamo "avere": l\'età (I am 21 = ho 21 anni), la fame (I\'m hungry = ho fame), il freddo (I\'m cold = ho freddo), la paura (I\'m afraid = ho paura).',
      'In inglese il soggetto va SEMPRE espresso. In italiano diciamo "È tardi", in inglese diciamo "IT is late". Questo è uno degli errori più comuni degli italiani.',
      'Per fare la domanda si inverte soggetto e verbo: You are → Are you? Per la negazione si aggiunge NOT: I am not, he is not (isn\'t).',
    ],
    rules: [
      { title: 'Presente', head: ['Affermativa', 'Negativa', 'Domanda'], rows: [
        ['I am (I\'m)', 'I am not (I\'m not)', 'Am I?'],
        ['you are (you\'re)', 'you aren\'t', 'Are you?'],
        ['he/she/it is (he\'s)', 'he isn\'t', 'Is he?'],
        ['we/they are (we\'re)', 'we aren\'t', 'Are we?'],
      ] },
      { title: 'Passato', head: ['Affermativa', 'Negativa', 'Domanda'], rows: [
        ['I/he/she/it was', 'wasn\'t', 'Was he?'], ['you/we/they were', 'weren\'t', 'Were you?'],
      ] },
    ],
    examples: [
      { en: 'I\'m 21 years old.', it: 'Ho 21 anni.', note: 'Età = to be, mai "have".' },
      { en: 'It\'s cold today.', it: 'Oggi fa freddo.', note: 'Soggetto "it" obbligatorio.' },
      { en: 'Are you a student? – Yes, I am.', it: 'Sei uno studente? – Sì.' },
      { en: 'The machine isn\'t ready.', it: 'La macchina non è pronta.' },
      { en: 'We were at the factory yesterday.', it: 'Ieri eravamo in fabbrica.' },
    ],
    breakdown: [
      { sentence: 'It is important to wear gloves.', parts: [{ t: 'It', role: 'soggetto (obbligatorio!)' }, { t: 'is', role: 'verbo to be' }, { t: 'important', role: 'aggettivo' }, { t: 'to wear gloves', role: 'infinito' }], it: 'È importante indossare i guanti.' },
      { sentence: 'Is the PLC on?', parts: [{ t: 'Is', role: 'verbo (prima del soggetto = domanda)' }, { t: 'the PLC', role: 'soggetto' }, { t: 'on?', role: 'complemento' }], it: 'Il PLC è acceso?' },
    ],
    errors: [
      { wrong: 'I have 21 years.', right: 'I am 21 (years old).', why: 'L\'età si esprime con "to be".' },
      { wrong: 'Is very important.', right: 'It is very important.', why: 'In inglese il soggetto non si può omettere.' },
      { wrong: 'I have hungry.', right: 'I am hungry.', why: 'Fame, sete, freddo, caldo, paura, ragione = to be.' },
      { wrong: 'You are student?', right: 'Are you a student?', why: 'Nella domanda il verbo va prima del soggetto; davanti ai mestieri serve "a/an".' },
    ],
    guided: [
      gap('I ___ 21 years old.', ['am', "'m"], 'Età = to be: I am.', 'verbo essere, 1ª persona'),
      gap('___ is raining.', 'It', 'Il soggetto è obbligatorio: "It is raining".', 'soggetto impersonale'),
      mcq('They ___ at home yesterday.', ['was', 'were', 'are'], 1, 'Passato plurale: were.'),
      mcq('___ she an engineer?', ['Is', 'Are', 'Does'], 0, 'Domanda con to be: Is she...?'),
    ],
    practice: [
      gap('My brother ___ (not) at work today.', ["isn't", 'is not'], 'Terza persona singolare negativa: isn\'t.'),
      gap('We ___ cold, can you close the window?', ['are', "'re"], 'Avere freddo = to be cold.'),
      fix('I have 19 years.', ['I am 19 years old.', "I'm 19 years old.", 'I am 19.', "I'm 19."], 'Età con to be.'),
      fix('Is very late!', ["It's very late!", 'It is very late!'], 'Manca il soggetto "It".'),
      order('Are you ready for the exam?', 'Domanda: verbo + soggetto + resto.'),
      gap('I ___ tired yesterday evening.', 'was', 'Passato di I am = I was.'),
      tr('Hai ragione.', ["You're right.", 'You are right.'], 'Avere ragione = to be right.'),
    ],
    test: [
      mcq('I ___ hungry.', ['have', 'am', 'is'], 1, 'Avere fame = to be hungry.'),
      mcq('___ important to study every day.', ['Is', 'It is', 'It'], 1, 'Serve il soggetto: It is.'),
      gap('You ___ (not) late.', ["aren't", 'are not', "'re not"], 'Negativa: you aren\'t.'),
      mcq('Where ___ you last night?', ['was', 'were', 'are'], 1, 'Passato con you: were.'),
      fix('She have 25 years.', ['She is 25 years old.', "She's 25 years old.", 'She is 25.', "She's 25."], 'Età: she is 25.'),
      gap('___ the machines safe? – Yes, they are.', 'Are', 'Plurale: Are...?'),
      tr('Ho freddo.', ["I'm cold.", 'I am cold.'], 'Freddo = to be cold.'),
      order('The engineer was in the office.', 'Soggetto + was + luogo.'),
    ],
  },

  {
    id: 'm1-pronouns', module: 1, level: 'A1', minutes: 20,
    title: 'Pronouns and possessives', titleIt: 'Pronomi personali, complemento e possessivi',
    weight: { A2: 3, B1: 2, B2: 1 },
    explain: [
      'In inglese ci sono pronomi soggetto (I, you, he...), pronomi complemento (me, you, him...) e aggettivi possessivi (my, your, his...).',
      'Il possessivo dipende da CHI possiede, non dalla cosa posseduta: "Marco e sua sorella" = Marco and HIS sister; "Anna e suo fratello" = Anna and HER brother. In italiano "suo" vale per tutti, in inglese no!',
      'Il possessivo non vuole l\'articolo: "la mia macchina" = my car (non "the my car").',
    ],
    rules: [
      { head: ['Soggetto', 'Complemento', 'Agg. possessivo', 'Pron. possessivo'], rows: [
        ['I', 'me', 'my', 'mine'], ['you', 'you', 'your', 'yours'], ['he', 'him', 'his', 'his'], ['she', 'her', 'her', 'hers'],
        ['it', 'it', 'its', '—'], ['we', 'us', 'our', 'ours'], ['they', 'them', 'their', 'theirs'],
      ] },
      { title: 'Genitivo sassone', head: ['Regola', 'Esempio'], rows: [
        ['persona + \'s + cosa', 'Luca\'s phone = il telefono di Luca'], ['plurale in -s + \'', 'my parents\' house'],
      ] },
    ],
    examples: [
      { en: 'Marco called his sister.', it: 'Marco ha chiamato sua sorella.' },
      { en: 'Anna loves her job.', it: 'Anna ama il suo lavoro.' },
      { en: 'Can you help me?', it: 'Puoi aiutarmi?' },
      { en: 'The robot and its controller.', it: 'Il robot e il suo controller.', note: 'its (possessivo) ≠ it\'s (it is).' },
      { en: 'This is my colleague\'s laptop.', it: 'Questo è il portatile del mio collega.' },
    ],
    breakdown: [
      { sentence: 'I sent them my CV.', parts: [{ t: 'I', role: 'soggetto' }, { t: 'sent', role: 'verbo (past)' }, { t: 'them', role: 'pronome complemento' }, { t: 'my CV', role: 'possessivo + nome' }], it: 'Ho mandato loro il mio CV.' },
    ],
    errors: [
      { wrong: 'Marco and her sister', right: 'Marco and his sister', why: 'Il possessivo si accorda con il possessore (Marco = he → his).' },
      { wrong: 'the my car', right: 'my car', why: 'Mai l\'articolo davanti al possessivo.' },
      { wrong: 'The car of Luca', right: 'Luca\'s car', why: 'Per le persone si usa il genitivo sassone.' },
      { wrong: 'it\'s wheels', right: 'its wheels', why: '"it\'s" = it is; il possessivo è "its" senza apostrofo.' },
    ],
    guided: [
      mcq('Paolo lives with ___ parents.', ['her', 'his', 'their'], 1, 'Paolo = he → his.'),
      mcq('Sara phoned ___ boss.', ['her', 'his', 'she'], 0, 'Sara = she → her.'),
      mcq('Please call ___ tomorrow.', ['I', 'me', 'my'], 1, 'Dopo il verbo serve il pronome complemento: me.'),
      gap('This is Tom___ bike.', "'s", 'Genitivo sassone: Tom\'s bike.', 'apostrofo + s'),
    ],
    practice: [
      gap('We love ___ new office.', 'our', 'We → our.'),
      mcq('The company changed ___ logo.', ["it's", 'its', 'their'], 1, 'Possessivo di it = its.'),
      gap('I don\'t know ___ (loro). ', 'them', 'Complemento di they = them.'),
      fix('Giulia and his brother are engineers.', 'Giulia and her brother are engineers.', 'Giulia = she → her.'),
      fix('The phone of my father is old.', "My father's phone is old.", 'Genitivo sassone con le persone.'),
      tr('Questo è il mio libro, non il tuo.', ['This is my book, not yours.', "This is my book, it isn't yours."], 'my + nome; yours = il tuo (pronome).'),
    ],
    test: [
      mcq('Luca is with ___ girlfriend.', ['her', 'his', 'its'], 1, 'Luca → his.'),
      mcq('Can you give ___ the report?', ['he', 'him', 'his'], 1, 'Complemento: him.'),
      gap('They sold ___ house.', 'their', 'They → their.'),
      mcq('The machine needs ___ oil changed.', ['its', "it's", 'it'], 0, 'Possessivo: its.'),
      fix('This is the my desk.', 'This is my desk.', 'Niente articolo prima del possessivo.'),
      gap('Is this pen yours or ___ (mio)?', 'mine', 'Pronome possessivo: mine.'),
      tr('La macchina di mia sorella è rossa.', ["My sister's car is red."], 'Genitivo sassone.'),
      order('She explained the problem to us.', 'to us = a noi (complemento).'),
    ],
  },

  {
    id: 'm1-articles-plurals', module: 1, level: 'A1', minutes: 20,
    title: 'Articles and plurals', titleIt: 'Articoli (a/an/the) e plurali',
    weight: { A2: 3, B1: 2, B2: 2 },
    explain: [
      'L\'articolo indeterminativo è A davanti a suono consonantico (a car, a university) e AN davanti a suono vocalico (an engineer, an hour). Conta il SUONO, non la lettera: "university" inizia con il suono "iu" → a university; "hour" ha la h muta → an hour.',
      'L\'articolo determinativo THE è uno solo. Ma attenzione: in inglese si usa MENO che in italiano. Con le cose in generale non si mette: "Life is beautiful", "I like music", "People are friendly".',
      'Con i mestieri si usa sempre a/an: "I am a technician" (in italiano "sono tecnico").',
      'Il plurale si forma con -s. Dopo -s, -sh, -ch, -x si aggiunge -es (boxes). Consonante + y → -ies (company → companies). Alcuni plurali sono irregolari: man/men, woman/women, child/children, person/people, foot/feet, tooth/teeth.',
    ],
    rules: [
      { head: ['Regola', 'Esempi'], rows: [
        ['a + suono consonante', 'a machine, a user, a European company'], ['an + suono vocale', 'an engineer, an hour, an MP3'],
        ['the = cosa specifica/unica', 'the sun, the machine in room 3'], ['nessun articolo = in generale', 'Robots are useful. I love football.'],
        ['mestieri: a/an', 'She is an electrician.'],
      ] },
      { title: 'Plurali', head: ['Singolare', 'Plurale'], rows: [
        ['tool', 'tools'], ['box / switch', 'boxes / switches'], ['company', 'companies'], ['day', 'days (vocale + y)'],
        ['knife / life', 'knives / lives'], ['person', 'people'], ['child', 'children'], ['man / woman', 'men / women'],
      ] },
    ],
    examples: [
      { en: 'I am an electronics technician.', it: 'Sono un tecnico elettronico.' },
      { en: 'Engineers solve problems.', it: 'Gli ingegneri risolvono problemi.', note: 'In generale: niente "the".' },
      { en: 'The engineers in my team are young.', it: 'Gli ingegneri del mio team sono giovani.', note: 'Specifici: "the".' },
      { en: 'I waited for an hour.', it: 'Ho aspettato per un\'ora.' },
      { en: 'Three people are waiting.', it: 'Tre persone stanno aspettando.' },
    ],
    breakdown: [
      { sentence: 'Life is easier with a good team.', parts: [{ t: 'Life', role: 'nome generale senza articolo' }, { t: 'is easier', role: 'verbo + comparativo' }, { t: 'with a good team', role: 'a + nome singolare' }], it: 'La vita è più facile con un buon team.' },
    ],
    errors: [
      { wrong: 'The life is beautiful.', right: 'Life is beautiful.', why: 'Concetti generali senza "the".' },
      { wrong: 'I am engineer.', right: 'I am an engineer.', why: 'Con i mestieri serve a/an.' },
      { wrong: 'a hour / an university', right: 'an hour / a university', why: 'Conta il suono iniziale, non la lettera.' },
      { wrong: 'peoples / childs', right: 'people / children', why: 'Plurali irregolari.' },
    ],
    guided: [
      mcq('She is ___ engineer.', ['a', 'an', 'the'], 1, 'Engineer inizia con suono vocalico → an.'),
      mcq('He studies at ___ university in Turin.', ['a', 'an'], 0, 'University si pronuncia "iu..." → a.'),
      mcq('___ are important in Industry 4.0.', ['The robots', 'Robots'], 1, 'In generale: niente "the".'),
      gap('one child, two ___', 'children', 'Plurale irregolare.', 'irregolare'),
    ],
    practice: [
      gap('one company, two ___', 'companies', 'Consonante + y → -ies.'),
      gap('one box, two ___', 'boxes', 'Dopo -x si aggiunge -es.'),
      mcq('I waited for ___ hour.', ['a', 'an'], 1, 'Hour ha la h muta → an.'),
      fix('My father is mechanic.', 'My father is a mechanic.', 'Mestiere: serve "a".'),
      fix('The people are often stressed at work.', ['People are often stressed at work.'], 'Discorso generale: niente "the".'),
      mcq('Can you close ___ door, please?', ['a', 'the', '—'], 1, 'Una porta specifica (quella della stanza): the.'),
      tr('Mi piace la musica.', ['I like music.', 'I love music.'], 'Generale: niente articolo.'),
    ],
    test: [
      mcq('My sister is ___ nurse.', ['a', 'an', '—'], 0, 'Mestiere + suono consonante: a.'),
      mcq('It\'s ___ honour to meet you.', ['a', 'an'], 1, 'H muta → an honour.'),
      gap('one person, two ___', 'people', 'Plurale irregolare.'),
      gap('one knife, two ___', 'knives', '-fe → -ves.'),
      mcq('___ is expensive in London.', ['The life', 'Life'], 1, 'Generale: Life.'),
      fix('I need an USB cable.', 'I need a USB cable.', 'USB si legge "iu-es-bi": suono consonantico → a.'),
      gap('one woman, two ___', 'women', 'Plurale irregolare.'),
      tr('Sono un elettricista.', ["I'm an electrician.", 'I am an electrician.'], 'Mestiere con an (suono vocale).'),
    ],
  },

  {
    id: 'm1-have', module: 1, level: 'A1', minutes: 15,
    title: 'HAVE and HAVE GOT', titleIt: 'Il verbo avere: have / have got',
    weight: { A2: 3, B1: 2, B2: 1 },
    explain: [
      '"Have got" e "have" significano entrambi "avere/possedere". "Have got" è più britannico e informale: I\'ve got a car = I have a car.',
      'Con "have" normale le domande e le negazioni si fanno con DO: Do you have a car? I don\'t have a car. Con "have got" si usa have: Have you got a car? I haven\'t got a car.',
      '"Have" si usa anche in tante espressioni dove NON significa possedere: have breakfast (fare colazione), have a shower (fare la doccia), have a break (fare una pausa), have a meeting (avere una riunione). In questi casi non si usa "got".',
    ],
    rules: [
      { head: ['', 'have', 'have got'], rows: [
        ['+', 'I have / she has', 'I\'ve got / she\'s got'], ['−', 'I don\'t have / she doesn\'t have', 'I haven\'t got / she hasn\'t got'],
        ['?', 'Do you have? / Does she have?', 'Have you got? / Has she got?'], ['Passato', 'I had / Did you have?', '(si usa "had")'],
      ] },
    ],
    examples: [
      { en: 'I\'ve got two brothers.', it: 'Ho due fratelli.' },
      { en: 'Does the robot have a camera?', it: 'Il robot ha una telecamera?' },
      { en: 'We have a meeting at 10.', it: 'Abbiamo una riunione alle 10.' },
      { en: 'She doesn\'t have a driving licence.', it: 'Lei non ha la patente.' },
    ],
    breakdown: [
      { sentence: 'Has your team got enough tools?', parts: [{ t: 'Has', role: 'ausiliare (domanda)' }, { t: 'your team', role: 'soggetto' }, { t: 'got', role: 'parte di "have got"' }, { t: 'enough tools?', role: 'oggetto' }], it: 'Il tuo team ha abbastanza attrezzi?' },
    ],
    errors: [
      { wrong: 'She have a car.', right: 'She has a car.', why: 'Terza persona: has.' },
      { wrong: 'Have you a car?', right: 'Do you have a car? / Have you got a car?', why: 'Con "have" semplice serve "do".' },
      { wrong: 'Does she has...?', right: 'Does she have...?', why: 'Dopo does il verbo torna alla forma base.' },
    ],
    guided: [
      mcq('My cousin ___ a new motorbike.', ['have', 'has', 'haves'], 1, 'He/she/it → has.'),
      mcq('___ you have a laptop?', ['Have', 'Do', 'Are'], 1, 'Con "have" semplice la domanda vuole Do.'),
      gap('I ___ got any money. (negativo)', ["haven't", 'have not'], 'Have got negativo: haven\'t got.', 'negativo'),
      mcq('We usually ___ lunch at 1 pm.', ['have', 'have got', 'make'], 0, 'Have lunch = pranzare (non "got").'),
    ],
    practice: [
      gap('___ she got a sister?', 'Has', 'Domanda con have got: Has she got...?'),
      fix('He don\'t have time.', ["He doesn't have time.", 'He does not have time.'], 'Terza persona: doesn\'t.'),
      fix('Does she has a car?', 'Does she have a car?', 'Dopo does: forma base.'),
      gap('Yesterday we ___ a long meeting.', 'had', 'Passato di have: had.'),
      tr('Faccio una pausa.', ["I'm having a break.", 'I have a break.', "I'm taking a break.", 'I take a break.'], 'Have a break.'),
      order('Have you got a pen?', 'Have + soggetto + got + oggetto?'),
    ],
    test: [
      mcq('The factory ___ 200 workers.', ['have', 'has', 'is'], 1, 'Terza persona: has.'),
      mcq('I ___ a shower every morning.', ['have', 'have got', 'do'], 0, 'Have a shower = fare la doccia.'),
      gap('___ you got a minute?', 'Have', 'Have you got...?'),
      fix('Have you a pen?', ['Do you have a pen?', 'Have you got a pen?'], 'Serve do o got.'),
      gap('He ___ have a car. (negativo, forma con do)', ["doesn't", 'does not'], 'He doesn\'t have.'),
      mcq('Did you ___ a good weekend?', ['had', 'have', 'has'], 1, 'Dopo did: forma base.'),
      tr('Hanno due figli.', ['They have two children.', "They've got two children.", 'They have got two children.'], 'Plurale irregolare: children.'),
    ],
  },

  {
    id: 'm1-there-is', module: 1, level: 'A1', minutes: 15,
    title: 'There is / there are, some / any', titleIt: 'C\'è / ci sono, some / any',
    weight: { A2: 3, B1: 3, B2: 1 },
    explain: [
      '"There is" = c\'è (singolare), "there are" = ci sono (plurale). Si usa per dire che qualcosa esiste in un luogo. È fondamentale nella descrizione delle foto (Speaking B1 Part 2): "In the picture there are three people...".',
      '"Some" si usa nelle frasi affermative (alcuni/un po\' di), "any" nelle negative e nelle domande: There are some tools. There aren\'t any tools. Are there any tools?',
      'Eccezione: nelle offerte e richieste si usa "some" anche nelle domande: Would you like some coffee?',
    ],
    rules: [
      { head: ['', 'Singolare', 'Plurale'], rows: [
        ['+', 'There is (There\'s) a printer.', 'There are some printers.'], ['−', 'There isn\'t a printer.', 'There aren\'t any printers.'],
        ['?', 'Is there a printer?', 'Are there any printers?'], ['Passato', 'There was', 'There were'],
      ] },
    ],
    examples: [
      { en: 'There\'s a problem with the motor.', it: 'C\'è un problema con il motore.' },
      { en: 'There are some people in the background.', it: 'Ci sono alcune persone sullo sfondo.' },
      { en: 'Are there any questions?', it: 'Ci sono domande?' },
      { en: 'There wasn\'t any coffee left.', it: 'Non era rimasto caffè.' },
    ],
    breakdown: [
      { sentence: 'In the foreground there are two workers.', parts: [{ t: 'In the foreground', role: 'luogo (in primo piano)' }, { t: 'there are', role: 'ci sono' }, { t: 'two workers', role: 'soggetto reale plurale' }], it: 'In primo piano ci sono due operai.' },
    ],
    errors: [
      { wrong: 'There is two people.', right: 'There are two people.', why: 'Plurale → there are.' },
      { wrong: 'It there is a problem / Is a problem.', right: 'There is a problem.', why: '"C\'è" = there is.' },
      { wrong: 'I haven\'t some money.', right: 'I don\'t have any money.', why: 'Nelle negative si usa any.' },
    ],
    guided: [
      mcq('___ a cat on the sofa.', ['There is', 'There are', 'It is'], 0, 'Singolare: there is.'),
      mcq('There ___ three cars outside.', ['is', 'are'], 1, 'Plurale: are.'),
      mcq('Are there ___ messages for me?', ['some', 'any'], 1, 'Domanda: any.'),
      gap('There ___ (era) a meeting yesterday.', 'was', 'Passato singolare: there was.', 'passato'),
    ],
    practice: [
      gap('There aren\'t ___ spare parts in the warehouse.', 'any', 'Negativa: any.'),
      gap('There are ___ trees in the background.', 'some', 'Affermativa: some.'),
      fix('There is many people at the station.', ['There are many people at the station.', 'There are a lot of people at the station.'], 'People è plurale.'),
      mcq('Would you like ___ tea?', ['some', 'any'], 0, 'Offerta: some.'),
      order('Is there a bank near here?', 'Domanda: Is there...?'),
      tr('Ci sono dei problemi con la rete.', ['There are some problems with the network.', 'There are problems with the network.'], 'Plurale: there are.'),
    ],
    test: [
      mcq('___ any milk in the fridge?', ['Is there', 'Are there', 'There is'], 0, 'Milk è non numerabile → is.'),
      gap('There ___ ten students in the class.', 'are', 'Plurale.'),
      mcq('We don\'t have ___ time.', ['some', 'any'], 1, 'Negativa: any.'),
      fix('Is a problem with my computer.', ['There is a problem with my computer.', "There's a problem with my computer."], 'C\'è = there is.'),
      gap('There ___ (erano) a lot of people at the concert.', 'were', 'Passato plurale: were.'),
      mcq('Can I have ___ water, please?', ['some', 'any'], 0, 'Richiesta: some.'),
      tr('C\'è un ristorante vicino alla stazione.', ['There is a restaurant near the station.', "There's a restaurant near the station.", 'There is a restaurant next to the station.'], 'There is + singolare.'),
    ],
    sources: ['Materiale docente: BASIC PICTURE DESCRIPTION for B1 (THERE IS / THERE ARE)'],
  },

  {
    id: 'm1-present-simple', module: 1, level: 'A1', minutes: 25,
    title: 'Present simple', titleIt: 'Present simple (abitudini, fatti, routine)',
    weight: { A2: 3, B1: 3, B2: 2 },
    explain: [
      'Il present simple si usa per ABITUDINI, ROUTINE, FATTI sempre veri, situazioni PERMANENTI e PREFERENZE (come negli appunti della tua docente). Es.: I work in Bari. Water boils at 100°C.',
      'Si usa anche con espressioni di tempo futuro per ORARI prestabiliti (treni, cinema): The train leaves at 8.',
      'Regola d\'oro: alla terza persona singolare (he, she, it) si aggiunge -S: I work → she workS. È l\'errore più frequente all\'esame!',
      'Per negazioni e domande si usa l\'ausiliare DO/DOES e il verbo torna alla forma base: She works → She doesn\'t work / Does she work? (la -s passa a "does").',
      'Parole chiave: always, usually, often, sometimes, rarely, hardly ever, never, every day, once a week, twice a month.',
    ],
    rules: [
      { head: ['', 'I/you/we/they', 'he/she/it'], rows: [
        ['+', 'I eat', 'He eats'], ['−', 'I don\'t eat', 'He doesn\'t eat'], ['?', 'Do you eat?', 'Does he eat?'],
      ] },
      { title: 'Ortografia della 3ª persona', head: ['Regola', 'Esempio'], rows: [
        ['normale: +s', 'work → works'], ['-s, -sh, -ch, -x, -o: +es', 'watch → watches, go → goes, do → does'], ['consonante + y: -ies', 'study → studies'], ['irregolare', 'have → has'],
      ] },
      { title: 'Avverbi di frequenza (posizione)', head: ['Posizione', 'Esempio'], rows: [
        ['prima del verbo principale', 'I usually get up at 7.'], ['dopo il verbo to be', 'He is never late.'],
      ] },
    ],
    examples: [
      { en: 'I usually start work at 8 o\'clock.', it: 'Di solito inizio a lavorare alle 8.' },
      { en: 'The robot checks every piece.', it: 'Il robot controlla ogni pezzo.' },
      { en: 'She doesn\'t like meetings.', it: 'A lei non piacciono le riunioni.' },
      { en: 'Does this machine need oil?', it: 'Questa macchina ha bisogno di olio?' },
      { en: 'The train leaves at 7.15.', it: 'Il treno parte alle 7.15.', note: 'Orario prestabilito.' },
    ],
    breakdown: [
      { sentence: 'Does your brother work in a factory?', parts: [{ t: 'Does', role: 'ausiliare (3ª persona, prende la -s)' }, { t: 'your brother', role: 'soggetto' }, { t: 'work', role: 'verbo forma base (senza -s!)' }, { t: 'in a factory?', role: 'luogo' }], it: 'Tuo fratello lavora in una fabbrica?' },
      { sentence: 'He never drinks coffee.', parts: [{ t: 'He', role: 'soggetto' }, { t: 'never', role: 'avverbio di frequenza (prima del verbo)' }, { t: 'drinks', role: 'verbo + s' }, { t: 'coffee', role: 'oggetto' }], it: 'Lui non beve mai caffè.' },
    ],
    errors: [
      { wrong: 'She work in an office.', right: 'She works in an office.', why: 'Terza persona singolare: +s.' },
      { wrong: 'He don\'t like it.', right: 'He doesn\'t like it.', why: 'Con he/she/it si usa does.' },
      { wrong: 'Does she works?', right: 'Does she work?', why: 'La -s è già in "does": il verbo resta base.' },
      { wrong: 'I go always to the gym.', right: 'I always go to the gym.', why: 'L\'avverbio di frequenza va prima del verbo.' },
      { wrong: 'You like pizza?', right: 'Do you like pizza?', why: 'Nelle domande serve l\'ausiliare do.' },
    ],
    guided: [
      mcq('My father ___ in a car factory.', ['work', 'works', 'working'], 1, 'He → works (+s).'),
      mcq('___ you speak English?', ['Are', 'Do', 'Does'], 1, 'You → Do.'),
      gap('She ___ (not) eat meat.', ["doesn't", 'does not'], 'Negativa 3ª persona: doesn\'t.', 'does + not'),
      gap('He ___ (study) engineering.', 'studies', 'Consonante + y → -ies.', '3ª persona di study'),
    ],
    practice: [
      gap('The shop ___ (open) at 9.', 'opens', 'It → opens.'),
      gap('___ your sister live in Milan?', 'Does', 'Sister = she → Does.'),
      mcq('I ___ late for work.', ['am never', 'never am', 'never'], 0, 'Con to be l\'avverbio va dopo il verbo: I am never late.'),
      fix('He go to work by bus.', 'He goes to work by bus.', 'Go → goes.'),
      fix('Does she likes her job?', 'Does she like her job?', 'Dopo does: forma base.'),
      order('We often have meetings on Monday.', 'Avverbio di frequenza prima del verbo.'),
      tr('Lui non lavora il sabato.', ["He doesn't work on Saturdays.", "He doesn't work on Saturday.", 'He does not work on Saturdays.'], 'Negativa con doesn\'t + base.'),
      tr('Di solito faccio colazione alle 7.', ['I usually have breakfast at 7.', 'I usually have breakfast at seven.', "I usually have breakfast at 7 o'clock."], 'Usually prima del verbo; have breakfast.'),
    ],
    test: [
      mcq('The sensor ___ the temperature.', ['measure', 'measures', 'measuring'], 1, 'It → measures.'),
      mcq('They ___ like football.', ["doesn't", "don't", 'not'], 1, 'They → don\'t.'),
      gap('What time ___ the film start?', 'does', 'Film = it → does.'),
      gap('She ___ (watch) TV every evening.', 'watches', '-ch → -es.'),
      fix('My brother don\'t drive.', ["My brother doesn't drive.", 'My brother does not drive.'], 'He → doesn\'t.'),
      fix('I eat always pasta for lunch.', 'I always eat pasta for lunch.', 'Posizione dell\'avverbio.'),
      mcq('Water ___ at 100 degrees.', ['boil', 'boils', 'is boiling'], 1, 'Fatto scientifico: present simple.'),
      tr('Parli inglese?', ['Do you speak English?'], 'Domanda con do.'),
    ],
    sources: ['Materiale docente: HTEC8 BASIC COMPARATIVE GRAMMAR SCHEME (verb EAT)', 'Materiale docente: HTEC 8 LEX1 – Present simple vs continuous'],
  },

  {
    id: 'm1-questions', module: 1, level: 'A1', minutes: 20,
    title: 'Word order, questions and negatives', titleIt: 'Ordine della frase, domande e negazioni',
    weight: { A2: 3, B1: 3, B2: 2 },
    explain: [
      'La frase inglese ha un ordine FISSO: Soggetto + Verbo + Oggetto + (Modo) + Luogo + Tempo. "I fixed the machine quickly in the lab yesterday." In italiano possiamo spostare le parole; in inglese no.',
      'Per fare una domanda serve sempre un AUSILIARE prima del soggetto: be, do/does/did, have, can, will... Se nella frase non c\'è un ausiliare, si aggiunge DO/DOES/DID.',
      'Schema della domanda: (Parola interrogativa) + Ausiliare + Soggetto + Verbo base + resto? → Where do you work? What did she say?',
      'Per la negazione: ausiliare + NOT. Una sola negazione per frase: "I don\'t know anything" (non "I don\'t know nothing").',
    ],
    rules: [
      { title: 'Parole interrogative', head: ['Inglese', 'Italiano'], rows: [
        ['What', 'Che cosa / Quale'], ['Where', 'Dove'], ['When', 'Quando'], ['Who', 'Chi'], ['Why', 'Perché'], ['How', 'Come'],
        ['How much / How many', 'Quanto (non numerabile) / Quanti'], ['How long', 'Quanto tempo'], ['How often', 'Quanto spesso'], ['Which', 'Quale (tra alternative)'], ['Whose', 'Di chi'],
      ] },
      { title: 'Schema QASI', head: ['Q', 'A', 'S', 'I'], rows: [['Where', 'do', 'you', 'live?'], ['What', 'did', 'he', 'buy?'], ['How long', 'have', 'you', 'worked here?']] },
    ],
    examples: [
      { en: 'Where do you live?', it: 'Dove vivi?' },
      { en: 'What time does the shop close?', it: 'A che ora chiude il negozio?' },
      { en: 'Why didn\'t you call me?', it: 'Perché non mi hai chiamato?' },
      { en: 'How often do you check the filters?', it: 'Ogni quanto controllate i filtri?' },
      { en: 'I don\'t know anybody here.', it: 'Non conosco nessuno qui.' },
    ],
    breakdown: [
      { sentence: 'What did you do last weekend?', parts: [{ t: 'What', role: 'parola interrogativa' }, { t: 'did', role: 'ausiliare (passato)' }, { t: 'you', role: 'soggetto' }, { t: 'do', role: 'verbo base' }, { t: 'last weekend?', role: 'tempo' }], it: 'Cosa hai fatto lo scorso fine settimana?' },
      { sentence: 'I repaired the robot in the lab yesterday.', parts: [{ t: 'I', role: 'S' }, { t: 'repaired', role: 'V' }, { t: 'the robot', role: 'O' }, { t: 'in the lab', role: 'luogo' }, { t: 'yesterday', role: 'tempo' }], it: 'Ieri ho riparato il robot in laboratorio.' },
    ],
    errors: [
      { wrong: 'Where you live?', right: 'Where do you live?', why: 'Manca l\'ausiliare.' },
      { wrong: 'What means this word?', right: 'What does this word mean?', why: 'Serve does + verbo base.' },
      { wrong: 'I don\'t know nothing.', right: 'I don\'t know anything.', why: 'Una sola negazione per frase.' },
      { wrong: 'I like very much football.', right: 'I like football very much.', why: 'Non separare verbo e oggetto.' },
    ],
    guided: [
      mcq('Where ___ you work?', ['are', 'do', 'does'], 1, 'Verbo "work" senza ausiliare → do.'),
      mcq('What ___ this word mean?', ['do', 'does', 'is'], 1, 'Word = it → does.'),
      order('What time does the train leave?', 'Q + A + S + I.'),
      mcq('I didn\'t see ___.', ['nobody', 'anybody'], 1, 'Già negativa → anybody.'),
    ],
    practice: [
      gap('___ much does it cost?', 'How', 'How much = quanto costa.'),
      gap('___ is your birthday? – In May.', 'When', 'Quando = when.'),
      fix('Where you went yesterday?', 'Where did you go yesterday?', 'Passato: did + verbo base.'),
      fix('I like very much this job.', 'I like this job very much.', 'Verbo + oggetto + very much.'),
      order('How often do you go to the gym?', 'How often = quanto spesso.'),
      gap('___ car is this? – It\'s Marco\'s.', 'Whose', 'Di chi = whose.'),
      tr('Perché sei in ritardo?', ['Why are you late?'], 'Why + are + you.'),
    ],
    test: [
      mcq('___ do you go to work? – By train.', ['What', 'How', 'Where'], 1, 'Mezzo = how.'),
      fix('What means "warehouse"?', 'What does "warehouse" mean?', 'Serve does.'),
      order('Where did you buy that jacket?', 'Did + soggetto + base.'),
      gap('___ many people work here?', 'How', 'How many + plurale.'),
      fix('She doesn\'t want nothing.', ["She doesn't want anything.", 'She wants nothing.'], 'Doppia negazione vietata.'),
      mcq('Which is the correct order?', ['I yesterday fixed the printer.', 'I fixed the printer yesterday.', 'Yesterday fixed I the printer.'], 1, 'S + V + O + tempo.'),
      tr('Dove lavora tua sorella?', ['Where does your sister work?'], 'Does + soggetto + verbo base.'),
      gap('___ long have you lived here?', 'How', 'Durata: how long.'),
    ],
  },

  {
    id: 'm1-present-continuous', module: 1, level: 'A1', minutes: 25, prereq: ['m1-present-simple'],
    title: 'Present continuous (vs present simple)', titleIt: 'Present continuous e differenza con il simple',
    weight: { A2: 3, B1: 3, B2: 2 },
    explain: [
      'Il present continuous si forma con TO BE + verbo-ING: I am working, she is eating. Si usa per azioni IN CORSO nel momento in cui parli, per situazioni TEMPORANEE e (con un\'espressione di tempo futuro) per PIANI già DECISI: I\'m meeting the boss tomorrow.',
      'Confronta (dagli appunti della docente): "She lives in Massafra" (permanente) / "She\'s living in Bari" (temporaneo, in questo periodo).',
      'Parole chiave: now, right now, at the moment, today, currently, at present, this week/month.',
      'È il tempo PRINCIPALE per descrivere una foto (Speaking B1/B2): "The man is repairing a car. Two people are talking."',
      'Alcuni verbi di STATO non si usano quasi mai al continuous: know, like, love, hate, want, need, believe, understand, belong, seem. Si dice "I know", non "I\'m knowing".',
    ],
    rules: [
      { head: ['', 'Forma', 'Esempio'], rows: [
        ['+', 'S + am/is/are + -ing', 'He\'s eating.'], ['−', 'S + am/is/are + not + -ing', 'You aren\'t eating.'], ['?', 'Am/Is/Are + S + -ing?', 'Is he eating?'],
      ] },
      { title: 'Ortografia di -ing', head: ['Regola', 'Esempio'], rows: [
        ['-e finale cade', 'make → making, write → writing'], ['consonante raddoppia (sillaba breve accentata)', 'run → running, stop → stopping, sit → sitting'], ['-ie → -ying', 'lie → lying, die → dying'],
      ] },
      { title: 'Simple vs continuous', head: ['Present simple', 'Present continuous'], rows: [
        ['abitudini, fatti, routine', 'azioni in corso adesso'], ['situazioni permanenti', 'situazioni temporanee'], ['orari (The bus leaves at 6)', 'piani decisi (I\'m leaving at 6)'], ['always, usually, every day', 'now, at the moment, today, this week'],
      ] },
    ],
    examples: [
      { en: 'Look! It\'s snowing.', it: 'Guarda! Sta nevicando.' },
      { en: 'I\'m working on a new project this month.', it: 'Questo mese sto lavorando a un nuovo progetto.' },
      { en: 'In the picture, two technicians are checking a machine.', it: 'Nella foto due tecnici stanno controllando una macchina.' },
      { en: 'We\'re visiting the factory next Monday.', it: 'Lunedì prossimo visitiamo la fabbrica.', note: 'Piano già deciso.' },
      { en: 'I usually drive, but today I\'m taking the train.', it: 'Di solito guido, ma oggi prendo il treno.' },
    ],
    breakdown: [
      { sentence: 'The woman on the left is wearing a helmet.', parts: [{ t: 'The woman on the left', role: 'soggetto + posizione' }, { t: 'is', role: 'to be' }, { t: 'wearing', role: 'verbo -ing' }, { t: 'a helmet', role: 'oggetto' }], it: 'La donna a sinistra indossa un casco.' },
    ],
    errors: [
      { wrong: 'I working now.', right: 'I\'m working now.', why: 'Manca il verbo to be.' },
      { wrong: 'I\'m knowing the answer.', right: 'I know the answer.', why: 'Know è un verbo di stato.' },
      { wrong: 'Now I study English (azione in corso).', right: 'Now I\'m studying English.', why: 'Azione in corso → continuous.' },
      { wrong: 'He is go to work every day.', right: 'He goes to work every day.', why: 'Abitudine → present simple.' },
    ],
    guided: [
      mcq('Be quiet! The baby ___.', ['sleeps', 'is sleeping', 'sleeping'], 1, 'Azione in corso adesso.'),
      mcq('She ___ in a bank. It\'s her job.', ['works', 'is working'], 0, 'Lavoro permanente: simple.'),
      gap('They ___ (wait) for the bus at the moment.', ['are waiting', "'re waiting"], 'At the moment → continuous.', 'are + -ing'),
      mcq('I ___ what you mean.', ['understand', 'am understanding'], 0, 'Understand è un verbo di stato.'),
    ],
    practice: [
      gap('Look! The man ___ (run) for the bus.', ['is running', "'s running"], 'Run → running (raddoppio).'),
      mcq('We ___ to London next weekend. We\'ve got the tickets.', ['go', 'are going', 'goes'], 1, 'Piano deciso → continuous.'),
      mcq('Water ___ at 0 degrees.', ['freezes', 'is freezing'], 0, 'Fatto scientifico → simple.'),
      fix('He is wanting a new phone.', 'He wants a new phone.', 'Want = verbo di stato.'),
      fix('Listen! Someone sing.', ['Listen! Someone is singing.', "Listen! Someone's singing."], 'Azione in corso.'),
      gap('___ you working today?', 'Are', 'Domanda: Are + you + -ing.'),
      tr('In questo periodo sto vivendo a Bari.', ["I'm living in Bari at the moment.", 'I am living in Bari at the moment.', "At the moment I'm living in Bari.", "I'm living in Bari these days.", "I'm currently living in Bari."], 'Situazione temporanea.'),
      order('The people in the picture are smiling.', 'Descrizione foto: continuous.'),
    ],
    test: [
      mcq('What ___ now?', ['do you do', 'are you doing', 'you are doing'], 1, 'Now → continuous; domanda con inversione.'),
      mcq('My brother usually ___ to work.', ['cycles', 'is cycling'], 0, 'Usually → simple.'),
      gap('She ___ (write) an email right now.', ['is writing', "'s writing"], 'Write → writing.'),
      mcq('I ___ this song.', ['love', 'am loving'], 0, 'Love = verbo di stato.'),
      fix('Why you are laughing?', 'Why are you laughing?', 'Inversione: are + you.'),
      mcq('The meeting ___ at 3 pm every Friday.', ['starts', 'is starting'], 0, 'Orario regolare → simple.'),
      gap('We ___ (not / use) the old machine this week.', ["aren't using", 'are not using', "'re not using"], 'Temporaneo, negativo.'),
      tr('Cosa stai facendo?', ['What are you doing?'], 'What + are + you + -ing.'),
    ],
    sources: ['Materiale docente: HTEC8 BASIC COMPARATIVE GRAMMAR SCHEME', 'Materiale docente: HTEC 8 LEX1', 'Materiale docente: BASIC PICTURE DESCRIPTION for B1'],
  },
]
