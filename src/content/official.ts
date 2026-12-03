import type { Line } from '../types/content'
import { BOOKS } from './books'

/**
 * TEST UFFICIALI B1 PRELIMINARY (2020) forniti dalla docente nella cartella Materiale.
 * La piattaforma NON copia i testi: mostra il PDF originale e offre un foglio risposte interattivo
 * con correzione automatica. Le chiavi provengono da "ANSWER KEY.PDF" (trascritte via OCR e
 * verificate a vista pagina per pagina).
 */

export interface OfficialQ { n: number; options?: string[]; a: string[] }
export interface OfficialPart {
  paper: 'Reading' | 'Writing' | 'Listening'
  part: number
  task: string
  /** pagine del PDF del test (1-based) */
  pages: [number, number]
  questions: OfficialQ[]
  tipIt: string
  open?: { minWords: number; maxWords?: number; promptIt: string }
}
export interface OfficialTranscript { q: number; question: string; lines: Line[] }
export interface OfficialTest {
  id: string
  n: 1 | 2 | 3 | 4
  title: string
  file: string
  parts: OfficialPart[]
  keyPages: { reading: number; listening: number; writing?: number }
  transcripts: OfficialTranscript[]
}

/** Crea domande a scelta da una stringa di lettere, es. L(1,'BCACB','ABC') */
const L = (start: number, answers: string, options: string): OfficialQ[] =>
  answers.split('').map((a, i) => ({ n: start + i, options: options.split(''), a: [a] }))
/** Domande a risposta aperta: ogni elemento = risposte accettate separate da | */
const T = (start: number, answers: string[]): OfficialQ[] => answers.map((a, i) => ({ n: start + i, a: a.split('|') }))

const TIPS = {
  r1: 'Testi brevi (avvisi, messaggi): individua lo scopo e scegli l\'opzione che dice la stessa cosa con altre parole.',
  r2: 'Sottolinea i 3 requisiti di ogni persona: il testo giusto li soddisfa tutti.',
  r3: 'Domande in ordine; l\'ultima riguarda il testo intero (scopo o opinione dello scrittore).',
  r4: 'Guarda pronomi e connettivi prima e dopo lo spazio.',
  r5: 'Collocazioni e preposizioni dipendenti decidono la risposta.',
  r6: 'Una sola parola grammaticale. Controlla l\'ortografia: con un errore la risposta vale 0.',
  w1: 'Email di circa 100 parole: tratta tutte e 4 le note scritte accanto al testo.',
  w2: 'Scegli articolo O storia, circa 100 parole.',
  l1: 'L\'audio ufficiale non è nel Materiale: per le prime domande puoi ascoltare la trascrizione presente nell\'Answer Key; per le altre usa l\'audio del tuo libro/insegnante.',
  l2: 'Domande su opinioni e accordo tra i parlanti.',
  l3: 'Scrivi le parole esatte che senti (1–2 parole, numero, ora).',
  l4: 'Intervista: le domande seguono l\'ordine dell\'audio.',
}

function parts(r: { p1: string; p2: string; p3: string; p4: string; p5: string; p6: string[] }, l: { p1: string; p2: string; p3: string[]; p4: string }): OfficialPart[] {
  return [
    { paper: 'Reading', part: 1, task: 'Multiple choice – 5 short texts', pages: [1, 2], questions: L(1, r.p1, 'ABC'), tipIt: TIPS.r1 },
    { paper: 'Reading', part: 2, task: 'Matching – 5 people, 8 texts', pages: [3, 4], questions: L(6, r.p2, 'ABCDEFGH'), tipIt: TIPS.r2 },
    { paper: 'Reading', part: 3, task: 'Multiple choice – long text', pages: [5, 6], questions: L(11, r.p3, 'ABCD'), tipIt: TIPS.r3 },
    { paper: 'Reading', part: 4, task: 'Gapped text – 5 sentences', pages: [7, 8], questions: L(16, r.p4, 'ABCDEFGH'), tipIt: TIPS.r4 },
    { paper: 'Reading', part: 5, task: 'Multiple-choice cloze', pages: [9, 9], questions: L(21, r.p5, 'ABCD'), tipIt: TIPS.r5 },
    { paper: 'Reading', part: 6, task: 'Open cloze', pages: [10, 10], questions: T(27, r.p6), tipIt: TIPS.r6 },
    { paper: 'Writing', part: 1, task: 'Email (about 100 words)', pages: [11, 11], questions: [], tipIt: TIPS.w1, open: { minWords: 80, maxWords: 130, promptIt: 'Leggi il compito a pagina 11 del PDF e scrivi qui la tua email.' } },
    { paper: 'Writing', part: 2, task: 'Article or story (about 100 words)', pages: [12, 12], questions: [], tipIt: TIPS.w2, open: { minWords: 80, maxWords: 130, promptIt: 'Leggi i compiti a pagina 12 del PDF, scegline UNO e scrivi qui.' } },
    { paper: 'Listening', part: 1, task: 'Multiple choice – 7 pictures', pages: [13, 14], questions: L(1, l.p1, 'ABC'), tipIt: TIPS.l1 },
    { paper: 'Listening', part: 2, task: 'Multiple choice – 6 dialogues', pages: [15, 16], questions: L(8, l.p2, 'ABC'), tipIt: TIPS.l2 },
    { paper: 'Listening', part: 3, task: 'Gap fill', pages: [17, 17], questions: T(14, l.p3), tipIt: TIPS.l3 },
    { paper: 'Listening', part: 4, task: 'Multiple choice – interview', pages: [18, 18], questions: L(20, l.p4, 'ABC'), tipIt: TIPS.l4 },
  ]
}

const M = (t: string): Line => ({ s: 'Man', t, v: 'm' })
const W = (t: string): Line => ({ s: 'Woman', t, v: 'f' })

export const OFFICIAL_TESTS: OfficialTest[] = [
  {
    id: 'b1-official-1', n: 1, title: 'B1 Preliminary 2020 – Test 1', file: BOOKS.t1,
    keyPages: { reading: 1, listening: 2 },
    parts: parts(
      { p1: 'BCACB', p2: 'GCEBH', p3: 'CBDAC', p4: 'GDABE', p5: 'ACDABB', p6: ['It', 'most', 'all', 'forward', 'at', 'if'] },
      { p1: 'BBACAAB', p2: 'CACABC', p3: ['Brokley', 'half past eight|eight thirty|8.30|8:30|half past 8', 'blue', 'receptionist', 'hall', '3|three'], p4: 'ACBACB' },
    ),
    transcripts: [
      { q: 1, question: 'Where does the man think he left his wallet?', lines: [M('Hello, my name\'s Joe Smith. I\'m ringing because I lost my black leather wallet on Monday. I got off the eleven twenty train from Reading and went to the shop at the end of platform two. I bought some sandwiches so I had my wallet then. Afterwards I went to sit in the waiting room. I remember putting my wallet down. I probably left it there because my next train arrived, so I hurried off to get it. If it\'s handed in, please can you contact me on 07577886.')] },
      { q: 2, question: 'What is tomorrow\'s talk at the Nature Society about?', lines: [W('Do you fancy coming along to tomorrow\'s Nature Society talk?'), M('Yeah, the last one on rivers and the plants around them was very good, wasn\'t it?'), W('Well, you\'ll like the next topic too. It\'s something you\'re interested in.'), M('Ah – so it\'s about rainforests then?'), W('I knew you\'d think that – actually there\'s a talk on that next month. This one\'ll deal with something closer to home – wild flowers in parks and gardens.'), M('Oh, OK. Not as interesting as jungle wildlife but it still sounds worth going to.')] },
    ],
  },
  {
    id: 'b1-official-2', n: 2, title: 'B1 Preliminary 2020 – Test 2', file: BOOKS.t2,
    keyPages: { reading: 3, listening: 5, writing: 4 },
    parts: parts(
      { p1: 'ACBAB', p2: 'BEFCH', p3: 'CABDB', p4: 'CFDGB', p5: 'CDABAD', p6: ['be', 'with', 'of', 'us', 'to', 'than'] },
      { p1: 'ACBAAAC', p2: 'BABCBA', p3: ['art', 'people', 'animals', 'acting', 'eight months|8 months|eight|8', 'website'], p4: 'BCACAB' },
    ),
    transcripts: [
      { q: 1, question: 'What has the man forgotten to pack for the trip?', lines: [W('Hi Freddy! All ready for the camping trip? Your backpack looks very full.'), M('Well, I didn\'t want to forget my sleeping bag like the last time I went camping. I was lucky then and it wasn\'t too cold. I hope I\'ve remembered everything this time.'), W('Well, so long as you\'ve got your sleeping bag, plus a torch and walking boots, you\'ll be fine.'), M('Oh dear. I\'ve just realised I\'ve left my torch behind. At least I\'ve got my walking boots. Never mind, I\'ll probably manage.'), W('You\'ll be fine.')] },
      { q: 2, question: 'What time is the plane expected to depart?', lines: [M('This is an announcement for all passengers waiting to travel on the 10.45 flight to Glasgow. Due to poor weather, this flight is delayed and is unlikely to take off until 12.15. All passengers travelling on this flight can collect a special ticket at the information desk, which they can exchange for a drink and a snack at the cafe. Please note the check-in desk will close at 11.30. We apologise for the delay to your flight and will give you further updates as soon as we can.')] },
      { q: 3, question: 'Where did the family go at the weekend?', lines: [M('How was your weekend? Were there any tickets left for the play you wanted to see?'), W('Yes, but we decided to do something else in the end. I found a few more options online. We ended up getting some discount tickets to visit a castle. We all enjoyed it far more than the art gallery we went to last time we had a family day out. We\'re actually thinking of going there again. It\'s just as much fun as going to see a show at the theatre.')] },
    ],
  },
  {
    id: 'b1-official-3', n: 3, title: 'B1 Preliminary 2020 – Test 3', file: BOOKS.t3,
    keyPages: { reading: 6, listening: 8, writing: 7 },
    parts: parts(
      { p1: 'BAAAC', p2: 'FAHBD', p3: 'CBABD', p4: 'EADHB', p5: 'DBBDAC', p6: ['so', 'every|each', 'if|when|whenever', 'why', 'about', 'There'] },
      { p1: 'BCBBACA', p2: 'BBCCBA', p3: ['8.15|8:15|quarter past 8|quarter past eight|a quarter past eight', 'entrance', 'palace', 'Wakizi', 'diving', 'sun cream|sun-cream|suncream'], p4: 'ABABCC' },
    ),
    transcripts: [
      { q: 1, question: 'Why was the man late?', lines: [W('What happened? I was getting worried.'), M('Sorry I\'m so late. You know I\'ve been having problems with my car. Well, it broke down completely last night so the bus was my only way of getting here, but it took ages.'), W('Did the rain make the journey difficult?'), M('Actually that wasn\'t it. We were moving along quite fast until we got to the traffic lights in the town centre. I don\'t think they were working properly, and there were long delays before we got moving again.'), W('Oh well, you\'re here now.')] },
      { q: 2, question: 'Why is the main road closed today?', lines: [W('... and in today\'s local news, the main road in and out of town is closed so traffic is slow. It\'s best to avoid the area if you\'re driving. But if you\'re on foot, it\'s worth going to have a look at what\'s going on. They\'re filming a movie, and people can come and watch. There\'ll be a really good atmosphere in fact, just like the weekend when the charity bike race came through town. And remember, there\'s a street party next weekend, and the road will be closed for that too.')] },
    ],
  },
  {
    id: 'b1-official-4', n: 4, title: 'B1 Preliminary 2020 – Test 4', file: BOOKS.t4,
    keyPages: { reading: 9, listening: 10 },
    parts: parts(
      { p1: 'CCBCA', p2: 'DHFBE', p3: 'CBADB', p4: 'GBHED', p5: 'BDACAD', p6: ['since', 'me', 'for', 'same', 'one|some', 'than'] },
      { p1: 'BAACCAB', p2: 'ACACAA', p3: ['five|5', 'bikes|bicycles', 'lake', 'butterflies', 'castle', 'bus|bus service'], p4: 'ACBABC' },
    ),
    transcripts: [
      { q: 1, question: 'How will the man travel to the city centre?', lines: [M('Excuse me, what\'s the best way to get to the city centre?'), W('Well, it\'s probably easiest to take a taxi, especially if you\'ve got a lot of luggage.'), M('I\'ve just got a light bag. Is there a bus that goes there?'), W('Yes there is, but it takes quite a long route. What about the underground? It\'s a short walk from here and the trains go every 10 minutes. It\'d be faster than a taxi.'), M('That sounds perfect. I\'ll do that. Thanks so much for your help.'), W('No problem.')] },
      { q: 2, question: 'What did the girl dislike at the hostel she stayed in?', lines: [M('How was your holiday?'), { s: 'Girl', t: 'Good. The hostel was OK but not great!', v: 'f' }, M('Oh, I\'ve heard about problems with mice in some of the hostels in the area you visited.'), { s: 'Girl', t: 'Really? Well, they\'ve obviously done something about that. The thing was, our beds didn\'t have mosquito nets, so we got bitten almost every night. Even after putting on insect cream.', v: 'f' }, M('Right.'), { s: 'Girl', t: 'And then every morning we heard monkeys running across the roof. I didn\'t mind that at all though – it was like being in a hostel in the jungle!', v: 'f' }] },
    ],
  },
]

export const OFFICIAL_BY_ID: Record<string, OfficialTest> = Object.fromEntries(OFFICIAL_TESTS.map((t) => [t.id, t]))
export const ANSWER_KEY_FILE = BOOKS.key

/** Note di onestà mostrate nell'interfaccia */
export const OFFICIAL_NOTES = [
  'Questi sono test ufficiali Cambridge B1 Preliminary (2020) forniti dalla docente. I testi restano nel PDF originale: la piattaforma fornisce solo il foglio risposte e la correzione.',
  'Gli audio del Listening non sono presenti nel Materiale. Per alcune domande della Part 1 l\'Answer Key contiene la trascrizione, che puoi ascoltare con la sintesi vocale (voce sintetica, non la registrazione ufficiale).',
  'La parte Speaking non è inclusa nei PDF forniti.',
  'Writing: l\'Answer Key contiene risposte modello commentate da esaminatori per il Test 2 (pagina 4) e il Test 3 (pagina 7). La correzione automatica del tuo testo è solo indicativa.',
]
