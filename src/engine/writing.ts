import type { SpellChecker } from './spell'

/**
 * CORRETTORE DI SCRITTURA A REGOLE (offline, trasparente).
 * Individua errori tipici degli studenti italiani, ortografia (Hunspell), punteggiatura, registro,
 * varietà dei tempi verbali e coesione. NON assegna punteggi Cambridge: fornisce indicazioni.
 * Limite dichiarato: un sistema a regole non trova tutti gli errori e può segnalare falsi positivi
 * (per questo alcune segnalazioni sono solo "da verificare").
 */

export type IssueCat = 'grammar' | 'spelling' | 'lexis' | 'punctuation' | 'register' | 'tense' | 'structure' | 'coherence'
export type Severity = 'error' | 'warning' | 'info'

export interface Issue {
  cat: IssueCat
  severity: Severity
  start: number
  end: number
  original: string
  suggestion?: string
  msg: string
}

export interface WritingOptions {
  minWords?: number
  maxWords?: number
  register?: 'formal' | 'informal' | 'neutral'
  type?: string // email-informal, email-formal, article, story, essay, review, report...
  level?: string
}

export interface SentenceFeedback { original: string; corrected: string; issues: Issue[] }

export interface WritingReport {
  issues: Issue[]
  sentences: SentenceFeedback[]
  stats: { words: number; sentences: number; paragraphs: number; avgLen: number; connectors: string[]; tenses: string[]; uniqueRatio: number }
  criteria: { name: string; it: string; good: string[]; improve: string[] }[]
  counts: Record<IssueCat, number>
}

export const CAT_LABEL: Record<IssueCat, string> = {
  grammar: 'Grammatica', spelling: 'Ortografia', lexis: 'Lessico', punctuation: 'Punteggiatura',
  register: 'Registro', tense: 'Tempi verbali', structure: 'Struttura', coherence: 'Coerenza e coesione',
}

/* ------------------------------------------------------------------ utilità */

const NUM = '(?:\\d+|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty(?:[- ](?:one|two|three|four|five|six|seven|eight|nine))?|thirty|forty|fifty|a few|many|several)'

function matchCase(src: string, repl: string): string {
  if (!src) return repl
  if (src[0] === src[0].toUpperCase() && src[0] !== src[0].toLowerCase()) return repl[0].toUpperCase() + repl.slice(1)
  return repl
}

export function thirdPerson(v: string): string {
  const irr: Record<string, string> = { have: 'has', do: 'does', go: 'goes', be: 'is' }
  if (irr[v]) return irr[v]
  if (/[^aeiou]y$/.test(v)) return v.slice(0, -1) + 'ies'
  if (/(s|sh|ch|x|z|o)$/.test(v)) return v + 'es'
  return v + 's'
}

export function toIng(v: string): string {
  if (v.endsWith('ie')) return v.slice(0, -2) + 'ying'
  if (v.endsWith('ee')) return v + 'ing'
  if (v.endsWith('e') && v.length > 2) return v.slice(0, -1) + 'ing'
  if (/^(stop|plan|run|swim|get|put|sit|shop|begin|travel)$/.test(v)) return v + v.slice(-1) + 'ing'
  return v + 'ing'
}

const PAST_TO_BASE: Record<string, string> = {
  went: 'go', saw: 'see', came: 'come', did: 'do', had: 'have', made: 'make', took: 'take', got: 'get', bought: 'buy', said: 'say',
  knew: 'know', thought: 'think', ate: 'eat', wrote: 'write', left: 'leave', gave: 'give', found: 'find', told: 'tell', spoke: 'speak',
  goes: 'go', has: 'have', does: 'do', makes: 'make', works: 'work', likes: 'like', wants: 'want', needs: 'need', lives: 'live',
  worked: 'work', liked: 'like', wanted: 'want', needed: 'need', lived: 'live', played: 'play', watched: 'watch', studied: 'study', visited: 'visit',
}
const PAST_WORDS = Object.keys(PAST_TO_BASE).join('|')

const UNCOUNT: Record<string, string> = {
  informations: 'information', advices: 'advice', furnitures: 'furniture', equipments: 'equipment', datas: 'data', homeworks: 'homework',
  knowledges: 'knowledge', feedbacks: 'feedback', softwares: 'software', hardwares: 'hardware', luggages: 'luggage', baggages: 'baggage', stuffs: 'stuff', researches: 'research',
}

const COMPARATIVE = 'bigger|smaller|faster|better|worse|easier|cheaper|older|younger|longer|shorter|higher|lower|larger|harder|happier|nicer|safer|stronger|quicker|slower|warmer|colder'
const SUPERLATIVE = 'biggest|smallest|fastest|best|worst|easiest|cheapest|oldest|youngest|longest|shortest|highest|lowest|largest|hardest|happiest|nicest|safest|strongest'
const BASE_VERBS = 'go|do|have|work|like|want|live|need|play|study|watch|know|think|make|take|say|get|come|use|start|finish|help|love|feel|seem|look|try|speak|write|eat|drink|leave|open|close|mean|prefer|hate|teach|learn|enjoy|travel|visit|buy|sell|send|repair|check|install|control'

const CONTRACTIONS: Record<string, string> = {
  "i'm": 'I am', "i've": 'I have', "i'll": 'I will', "i'd": 'I would', "don't": 'do not', "doesn't": 'does not', "didn't": 'did not',
  "can't": 'cannot', "won't": 'will not', "isn't": 'is not', "aren't": 'are not', "wasn't": 'was not', "weren't": 'were not',
  "haven't": 'have not', "hasn't": 'has not', "it's": 'it is', "that's": 'that is', "there's": 'there is', "we're": 'we are',
  "they're": 'they are', "you're": 'you are', "let's": 'let us', "shouldn't": 'should not', "wouldn't": 'would not', "couldn't": 'could not',
  "we've": 'we have', "they've": 'they have', "you've": 'you have', "we'll": 'we will', "you'll": 'you will', "they'll": 'they will',
}

const CONNECTORS = [
  'and', 'but', 'because', 'so', 'also', 'then', 'or', 'when', 'while', 'however', 'although', 'though', 'even though', 'moreover', 'furthermore',
  'in addition', 'firstly', 'first of all', 'secondly', 'finally', 'in conclusion', 'to sum up', 'on the other hand', 'for example', 'for instance',
  'as a result', 'therefore', 'despite', 'in spite of', 'whereas', 'unless', 'since', 'as well as', 'after that', 'afterwards', 'later', 'in the end',
  'what is more', "what's more", 'besides', 'overall', 'all in all', 'nevertheless', 'such as', 'in my opinion', 'personally', 'that is why', "that's why",
]

const STOP = new Set('about after again also because before being between could does doing during each every from have having here into just like many more most much only other over same should some such than that their them then there these they this those through very what when where which while will with would your yours really things thing people'.split(' '))

/* ------------------------------------------------------------------ regole */

interface Rule {
  cat: IssueCat
  sev?: Severity
  re: RegExp
  msg: string
  fix?: (m: RegExpExecArray) => string | null
  /** se false la regola è case-sensitive */
  when?: (o: WritingOptions) => boolean
}

const R = (cat: IssueCat, re: RegExp, msg: string, fix?: Rule['fix'], sev: Severity = 'error', when?: Rule['when']): Rule => ({ cat, re, msg, fix, sev, when })

const RULES: Rule[] = [
  /* ---------- grammatica: errori tipici degli italiani ---------- */
  R('grammar', new RegExp(`\\b(I|you|we|they|he|she) (have|has|had) (${NUM}) years( old)?\\b`, 'gi'),
    'L\'età si esprime con il verbo BE, non con have: I am 21 (years old).',
    (m) => {
      const be: Record<string, string> = { i: 'am', you: 'are', we: 'are', they: 'are', he: 'is', she: 'is' }
      const past = m[2].toLowerCase() === 'had'
      const verb = past ? (/^(i|he|she)$/i.test(m[1]) ? 'was' : 'were') : be[m[1].toLowerCase()]
      return `${m[1].toLowerCase() === 'i' ? 'I' : m[1]} ${verb} ${m[3]} years old`
    }),
  R('grammar', /\b(I|you|we|they) (am|are|is) agree\b/gi, '"Agree" è un verbo: I agree (non "I am agree").', (m) => `${m[1]} agree`),
  R('grammar', /\b(he|she) is agree\b/gi, '"Agree" è un verbo: she agrees.', (m) => `${m[1]} agrees`),
  R('grammar', /\b(people|police) (is|was|has)\b/gi, '"People" è plurale: people are / were / have.', (m) => `${m[1]} ${({ is: 'are', was: 'were', has: 'have' } as Record<string, string>)[m[2].toLowerCase()]}`),
  R('grammar', /\bpeople (thinks|says|wants|likes|needs|knows)\b/gi, '"People" è plurale: niente -s sul verbo.', (m) => `people ${m[1].slice(0, -1)}`),
  R('grammar', new RegExp(`(?<!\\b(?:does|did|do|can|will|would|should|must|may|might|could|shall|let|make|makes|made|help|helps|helped|n't|not|to)\\s)\\b(he|she|it) (${BASE_VERBS})\\b`, 'gi'),
    'Terza persona singolare del present simple: aggiungi -s (he works, she goes, it has).', (m) => `${m[1]} ${thirdPerson(m[2].toLowerCase())}`),
  R('grammar', /\b(I|you|we|they) has\b/gi, 'Con I/you/we/they si usa have.', (m) => `${m[1]} have`),
  R('grammar', new RegExp(`\\b(doesn't|does not|didn't|did not|don't|do not) (${PAST_WORDS})\\b`, 'gi'),
    'Dopo do/does/did (anche negativi) il verbo va alla forma base.', (m) => `${m[1]} ${PAST_TO_BASE[m[2].toLowerCase()]}`),
  R('grammar', new RegExp(`\\b(did) (I|you|he|she|it|we|they) (${PAST_WORDS})\\b`, 'gi'),
    'Nelle domande con did il verbo resta alla forma base: Did you go?', (m) => `${m[1]} ${m[2]} ${PAST_TO_BASE[m[3].toLowerCase()]}`),
  R('grammar', new RegExp(`\\bmore (${COMPARATIVE})\\b`, 'gi'), 'Doppio comparativo: con gli aggettivi in -er non serve "more".', (m) => m[1]),
  R('grammar', /\bmore (good|bad)\b/gi, 'Comparativi irregolari: good → better, bad → worse.', (m) => (m[1].toLowerCase() === 'good' ? 'better' : 'worse')),
  R('grammar', new RegExp(`\\bthe most (${SUPERLATIVE})\\b`, 'gi'), 'Doppio superlativo: "the most" non serve con -est.', (m) => `the ${m[1]}`),
  R('grammar', /\ba (?!(?:uni|use|usu|uti|eu|one|once|ur)\w*)([aeiou]\w*)/gi, 'Davanti a un suono vocalico si usa "an".', (m) => (/^[A-Z]{2,}$/.test(m[1]) ? null : `${matchCase(m[0], 'an')} ${m[1]}`)),
  R('grammar', /\ban (?!(?:hour|honest|honou?r|heir)\w*)([b-df-hj-np-tv-z]\w*)/gi, 'Davanti a un suono consonantico si usa "a".', (m) => (/^[A-Z]{2,}$/.test(m[1]) || /^[A-Z]/.test(m[1]) && m[1].length <= 4 ? null : `${matchCase(m[0], 'a')} ${m[1]}`)),
  R('grammar', new RegExp(`\\bsince (${NUM}) (years?|months?|weeks?|days?|hours?|minutes?)\\b`, 'gi'),
    'Durata → FOR (for three years). SINCE indica il punto di partenza (since 2020).', (m) => `for ${m[1]} ${m[2]}`),
  R('grammar', /(?<!\bfrom\s)\b(will|can|must|should|might|may|could|would) to (\w+)/gi, 'Dopo i verbi modali non si usa "to".', (m) => `${m[1]} ${m[2]}`),
  R('grammar', /\bwill can\b/gi, 'Due modali insieme non vanno: will be able to.', () => 'will be able to'),
  R('grammar', /\b(enjoy|enjoys|enjoyed|finish|finished|avoid|avoided|mind|suggest|suggested|consider|considered) to (\w+)/gi,
    'Questo verbo vuole il verbo in -ing (enjoy doing, finish working).', (m) => `${m[1]} ${toIng(m[2].toLowerCase())}`),
  R('grammar', /\blook(s|ed|ing)? forward to (see|meet|hear|work|start|receive|visit|come|go|talk|read|join|speak)\b/gi,
    'Look forward to + -ing (to è una preposizione).', (m) => `look${m[1] ?? ''} forward to ${toIng(m[2].toLowerCase())}`),
  R('grammar', /\bthere is (many|several|two|three|four|five|lots of|a lot of|some \w+s)\b/gi, 'Con un nome plurale: there are.', (m) => `there are ${m[1]}`),
  R('grammar', /\bmuch (people|friends|things|cars|books|problems|machines|students|times)\b/gi, 'Con nomi numerabili plurali si usa many.', (m) => `many ${m[1]}`),
  R('grammar', /\bevery (days|weeks|months|years|mornings|evenings|times)\b/gi, 'Dopo every il nome è singolare.', (m) => `every ${m[1].replace(/s$/, '')}`),
  R('grammar', /\b(I|you|he|she|it|we|they) (always|usually|often|never|sometimes) (am|is|are|was|were)\b/gi, 'Con il verbo be l\'avverbio di frequenza va DOPO: I am always...', (m) => `${m[1]} ${m[3]} ${m[2]}`),
  R('grammar', /\b(is|are) (arrived|happened|become)\b/gi, 'Questi verbi formano il passato prossimo con HAVE: has arrived, has happened.', (m) => `${m[1].toLowerCase() === 'is' ? 'has' : 'have'} ${m[2]}`),
  R('grammar', /\b(go|goes|went|going|come|comes|came|get|got|arrive|arrived|return|returned) to home\b/gi, 'Home senza "to": go home, get home.', (m) => `${m[1]} home`),
  R('grammar', /\bif (I|you|he|she|we|they|it) would have\b/gi, 'Nella frase con if non si usa would: if I had...', (m) => `if ${m[1]} had`),
  R('grammar', /\bif (I|you|he|she|we|they|it) will\b/gi, 'Dopo if (condizionale di tipo 1) si usa il presente, non will.', (m) => `if ${m[1]}`, 'warning'),
  R('grammar', /\bwhen (I|you|he|she|we|they) will\b/gi, 'Nelle frasi temporali sul futuro si usa il presente: When I finish... (verifica: se è una domanda indiretta, will può essere corretto).', (m) => `when ${m[1]}`, 'warning'),
  R('grammar', /\bfor to (\w+)/gi, 'Scopo: to + verbo (non "for to").', (m) => `to ${m[1]}`),
  R('grammar', /\bfor (buy|see|learn|make|get|improve|find|become|pay|meet|understand|explain|ask)\b/gi, 'Per esprimere lo scopo: TO + verbo (I went there to buy...).', (m) => `to ${m[1]}`),
  R('grammar', /\b(can't|don't|doesn't|didn't|won't|never) (\w+ )?(nothing|nobody|nowhere)\b/gi, 'Doppia negazione: in inglese una sola negazione (I don\'t know anything).',
    (m) => `${m[1]} ${m[2] ?? ''}${({ nothing: 'anything', nobody: 'anybody', nowhere: 'anywhere' } as Record<string, string>)[m[3].toLowerCase()]}`),
  R('grammar', /\b(informations|advices|furnitures|equipments|datas|homeworks|knowledges|feedbacks|softwares|hardwares|luggages|baggages|stuffs|researches)\b/gi,
    'Nome non numerabile: non ha plurale con -s.', (m) => UNCOUNT[m[1].toLowerCase()] ?? null),
  R('grammar', /\b(an?) (information|advice|furniture|equipment|homework|news|software|luggage)\b/gi, 'Nome non numerabile: niente a/an (some information, a piece of advice).', (m) => `some ${m[2]}`),
  R('grammar', /\bthe most of\b/gi, '"La maggior parte di" = most of (senza the).', () => 'most of'),
  R('grammar', /\b(explain|explained|explains) me\b/gi, 'Explain something TO somebody: explain to me.', (m) => `${m[1]} to me`),
  R('grammar', /\b(say|says|said) (me|him|her|us|them)\b/gi, 'Say non vuole la persona diretta: tell me / say to me.', (m) => `${({ say: 'tell', says: 'tells', said: 'told' } as Record<string, string>)[m[1].toLowerCase()]} ${m[2]}`),
  R('grammar', /\bdepend(s|ed|ing)? (from|of)\b/gi, 'Depend ON (non from).', (m) => `depend${m[1] ?? ''} on`),
  R('grammar', /\bmarried with\b/gi, 'Married TO somebody.', () => 'married to'),
  R('grammar', /\bdiscuss(es|ed|ing)? about\b/gi, 'Discuss non vuole "about": discuss a problem.', (m) => `discuss${m[1] ?? ''}`),
  R('grammar', /\blisten(s|ed|ing)? (music|the radio|him|her|me|them|you|it|podcasts?)\b/gi, 'Listen TO something/somebody.', (m) => `listen${m[1] ?? ''} to ${m[2]}`),
  R('grammar', /\bat the (morning|afternoon|evening)\b/gi, 'In the morning / afternoon / evening (ma at night).', (m) => `in the ${m[1]}`),
  R('grammar', /\bin (monday|tuesday|wednesday|thursday|friday|saturday|sunday)s?\b/gi, 'Con i giorni si usa ON: on Monday.', (m) => `on ${m[1][0].toUpperCase()}${m[1].slice(1).toLowerCase()}`),
  R('grammar', /\bon (january|february|april|june|july|august|september|october|november|december)\b(?!\s+\d)/gi, 'Con i mesi si usa IN: in June (on solo con la data: on 5 June).', (m) => `in ${m[1][0].toUpperCase()}${m[1].slice(1).toLowerCase()}`),

  /* ---------- lessico: collocazioni e falsi amici ---------- */
  R('lexis', /\b(do|did|does|doing|done) (a|an|many|some|lots of|a lot of) (mistakes?|errors?)\b/gi, 'Collocazione: MAKE a mistake.', (m) => `${({ do: 'make', did: 'made', does: 'makes', doing: 'making', done: 'made' } as Record<string, string>)[m[1].toLowerCase()]} ${m[2]} ${m[3]}`),
  R('lexis', /\b(make|made|makes|making) (a|some) (photos?|pictures?)\b/gi, 'Collocazione: TAKE a photo.', (m) => `${({ make: 'take', made: 'took', makes: 'takes', making: 'taking' } as Record<string, string>)[m[1].toLowerCase()]} ${m[2]} ${m[3]}`),
  R('lexis', /\b(make|made|makes|making) (a|some) (questions?)\b/gi, 'Collocazione: ASK a question.', (m) => `${({ make: 'ask', made: 'asked', makes: 'asks', making: 'asking' } as Record<string, string>)[m[1].toLowerCase()]} ${m[2]} ${m[3]}`),
  R('lexis', /\b(do|did|does|doing) (a|the) party\b/gi, 'Collocazione: HAVE / THROW a party.', (m) => `${({ do: 'have', did: 'had', does: 'has', doing: 'having' } as Record<string, string>)[m[1].toLowerCase()]} ${m[2]} party`),
  R('lexis', /\b(make|made|makes|making) (sport|sports|exercise)\b/gi, 'Collocazione: DO sport / exercise.', (m) => `${({ make: 'do', made: 'did', makes: 'does', making: 'doing' } as Record<string, string>)[m[1].toLowerCase()]} ${m[2]}`),
  R('lexis', /\b(do|did|doing) (an|a) (experience)\b/gi, '"Fare un\'esperienza/stage": have an experience / do an internship.', (m) => `${({ do: 'have', did: 'had', doing: 'having' } as Record<string, string>)[m[1].toLowerCase()]} ${m[2]} experience`, 'warning'),
  R('lexis', /\bassist(s|ed|ing)? (at|to)\b/gi, 'Falso amico: "assistere a" = ATTEND (assist = aiutare).', (m) => `attend${m[1] ?? ''}`),
  R('lexis', /\bactually\b/gi, 'Verifica: ACTUALLY = in realtà. Se intendi "attualmente" usa currently / at the moment.', undefined, 'info'),
  R('lexis', /\beventually\b/gi, 'Verifica: EVENTUALLY = alla fine. "Eventualmente" = if necessary / possibly.', undefined, 'info'),
  R('lexis', /\bsensible\b/gi, 'Verifica: SENSIBLE = assennato. "Sensibile" = sensitive.', undefined, 'info'),
  R('lexis', /\bfabrics?\b/gi, 'Verifica: FABRIC = tessuto. "Fabbrica" = factory.', undefined, 'info'),
  R('lexis', /\bconvenient\b/gi, 'Verifica: CONVENIENT = comodo. "Conveniente" (economico) = cheap / good value.', undefined, 'info'),
  R('lexis', /\bpretend(s|ed)?\b/gi, 'Verifica: PRETEND = fingere. "Pretendere" = expect / demand.', undefined, 'info'),
  R('lexis', /\bstages?\b/gi, 'Verifica: lo "stage" aziendale in inglese è internship / work placement.', undefined, 'info'),
  R('lexis', /\b(wanna|gonna|gotta)\b/gi, 'Forma parlata molto informale: in un testo scritto usa want to / going to / have to.', (m) => ({ wanna: 'want to', gonna: 'going to', gotta: 'have to' } as Record<string, string>)[m[1].toLowerCase()], 'warning'),

  /* ---------- punteggiatura e maiuscole (case-sensitive) ---------- */
  R('punctuation', /(?<![\w'’.])i(?!\.e\.)(?=(?:'m|'ve|'ll|'d|’m|’ve|’ll|’d)?(?![\w'’]))/g, 'Il pronome "I" si scrive sempre maiuscolo.', () => 'I'),
  R('punctuation', /\b(monday|tuesday|wednesday|thursday|friday|saturday|sunday|january|february|april|june|july|august|september|october|november|december|english|italian|french|spanish|german|chinese|european|american|british|italy|england|london|rome|milan)\b/g,
    'Giorni, mesi, lingue, nazionalità e nomi propri vogliono la maiuscola.', (m) => m[1][0].toUpperCase() + m[1].slice(1)),
  R('punctuation', / +([,.!?;:])/g, 'Niente spazio prima della punteggiatura.', (m) => m[1]),
  R('punctuation', /([,;])(?=[A-Za-z])/g, 'Serve uno spazio dopo la virgola.', (m) => `${m[1]} `),
  R('punctuation', /([a-z])\.([A-Z][a-z])/g, 'Serve uno spazio dopo il punto.', (m) => `${m[1]}. ${m[2]}`),
  R('punctuation', /(?<!\b(?:e\.g|i\.e|etc|vs|approx))([.!?]\s+)([a-z])/g, 'Dopo il punto la frase inizia con la maiuscola.', (m) => m[1] + m[2].toUpperCase()),
  R('punctuation', /[!?]{2,}/g, 'Evita punti esclamativi/interrogativi multipli in un testo d\'esame.', (m) => m[0][0], 'info'),
  R('punctuation', / {2,}/g, 'Doppio spazio.', () => ' ', 'info'),

  /* ---------- registro ---------- */
  R('register', /\b(I'm|I've|I'll|I'd|don't|doesn't|didn't|can't|won't|isn't|aren't|wasn't|weren't|haven't|hasn't|it's|that's|there's|we're|they're|you're|let's|shouldn't|wouldn't|couldn't|we've|they've|you've|we'll|you'll|they'll)\b/gi,
    'Registro formale: evita le contrazioni.', (m) => matchCase(m[1], CONTRACTIONS[m[1].toLowerCase()] ?? m[1]), 'warning', (o) => o.register === 'formal'),
  R('register', /\b(hi|hey|bye|thanks a lot|yeah|cool|awesome|guys|kids|stuff|lots of)\b/gi, 'Espressione informale: in un testo formale scegli un\'alternativa più neutra.',
    (m) => ({ hi: 'Dear', hey: 'Dear', bye: 'Kind regards', 'thanks a lot': 'thank you very much', yeah: 'yes', cool: 'very good', awesome: 'excellent', guys: 'everyone', kids: 'children', stuff: 'things', 'lots of': 'many' } as Record<string, string>)[m[1].toLowerCase()] ?? null,
    'warning', (o) => o.register === 'formal'),
  R('register', /\b(Dear Sir or Madam|Yours faithfully|Yours sincerely|I am writing to enquire)\b/g, 'Formula molto formale in un testo informale a un amico: usa Hi... / Love / Best wishes.', undefined, 'warning', (o) => o.register === 'informal'),
]

/* ------------------------------------------------------------------ analisi */

function splitSentences(text: string): { s: string; start: number; end: number }[] {
  const out: { s: string; start: number; end: number }[] = []
  const re = /[^.!?\n]+(?:[.!?]+|\n|$)/g
  let m: RegExpExecArray | null
  while ((m = re.exec(text))) {
    const raw = m[0]
    if (!raw.trim()) { if (re.lastIndex === m.index) re.lastIndex++; continue }
    const lead = raw.length - raw.trimStart().length
    const s = raw.trim()
    out.push({ s, start: m.index + lead, end: m.index + lead + s.length })
    if (re.lastIndex === m.index) re.lastIndex++
  }
  return out
}

export function countWords(text: string): number {
  return (text.match(/[A-Za-zÀ-ÿ0-9]+(?:['’-][A-Za-z]+)*/g) ?? []).length
}

const TENSES: { name: string; re: RegExp }[] = [
  { name: 'present continuous', re: /\b(am|is|are|'m|'re)\s+\w+ing\b/i },
  { name: 'present perfect', re: /\b(have|has|'ve)\s+(been|done|seen|made|had|gone|got|taken|written|known|found|\w+ed)\b/i },
  { name: 'past simple', re: /\b(went|saw|came|did|had|made|took|got|bought|said|knew|thought|ate|wrote|left|gave|found|told|spoke|was|were|\w{3,}ed)\b/i },
  { name: 'past continuous', re: /\b(was|were)\s+\w+ing\b/i },
  { name: 'past perfect', re: /\bhad\s+(been|done|seen|made|had|gone|got|taken|written|known|found|\w+ed)\b/i },
  { name: 'future (will)', re: /\b(will|'ll)\s+\w+/i },
  { name: 'future (going to)', re: /\bgoing to\s+\w+/i },
  { name: 'conditional (would)', re: /\bwould\b|'d\s+(like|love|prefer)\b/i },
  { name: 'passive', re: /\b(is|are|was|were|been|be)\s+(\w+ed|made|done|built|written|sent|given|taken|known|found|seen)\b/i },
  { name: 'modals', re: /\b(can|could|should|must|might|may)\b/i },
]

export function detectTenses(text: string): string[] {
  return TENSES.filter((t) => t.re.test(text)).map((t) => t.name)
}

export function findConnectors(text: string): string[] {
  const low = ' ' + text.toLowerCase().replace(/[^a-z' ]+/g, ' ') + ' '
  return CONNECTORS.filter((c) => low.includes(` ${c} `))
}

function overlaps(a: Issue, list: Issue[]): boolean {
  return list.some((b) => a.start < b.end && b.start < a.end)
}

export function analyzeWriting(text: string, opts: WritingOptions = {}, spell?: SpellChecker | null): WritingReport {
  const issues: Issue[] = []
  const add = (i: Issue) => { if (!overlaps(i, issues.filter((x) => x.suggestion !== undefined && i.suggestion !== undefined))) issues.push(i) }

  // 1. regole
  for (const rule of RULES) {
    if (rule.when && !rule.when(opts)) continue
    const re = new RegExp(rule.re.source, rule.re.flags)
    let m: RegExpExecArray | null
    while ((m = re.exec(text))) {
      if (m[0].length === 0) { re.lastIndex++; continue }
      const sug = rule.fix ? rule.fix(m) : undefined
      if (rule.fix && sug === null) continue
      const suggestion = sug == null ? undefined : matchCase(m[0], sug)
      if (suggestion !== undefined && suggestion === m[0]) continue
      add({ cat: rule.cat, severity: rule.sev ?? 'error', start: m.index, end: m.index + m[0].length, original: m[0], suggestion, msg: rule.msg })
    }
  }

  // 2. ortografia
  if (spell) {
    const re = /[A-Za-z0-9]+(?:['’][A-Za-z]+)?/g
    let m: RegExpExecArray | null
    let n = 0
    while ((m = re.exec(text)) && n < 40) {
      const w = m[0]
      if (w.length < 2 || spell.check(w)) continue
      // parola con maiuscola a metà frase = probabile nome proprio: non la segnaliamo
      const before = text.slice(0, m.index).replace(/[ \t]+$/, '')
      const atStart = before === '' || /[.!?:\n]$/.test(before)
      if (/^[A-Z]/.test(w) && !atStart) continue
      // firma o nome da solo su una riga (es. "Luca" in fondo all'email)
      const lineStart = text.lastIndexOf('\n', m.index - 1) + 1
      const lineEnd = text.indexOf('\n', m.index) === -1 ? text.length : text.indexOf('\n', m.index)
      if (/^[A-Z]/.test(w) && /^[\s,.!]*$/.test(text.slice(lineStart, m.index) + text.slice(m.index + w.length, lineEnd))) continue
      n++
      const sugs = spell.suggest(w, 3)
      const i: Issue = { cat: 'spelling', severity: 'error', start: m.index, end: m.index + w.length, original: w, suggestion: sugs[0], msg: sugs.length ? `Parola non trovata nel dizionario. Forse: ${sugs.join(', ')}` : 'Parola non trovata nel dizionario: controlla l\'ortografia.' }
      if (!overlaps(i, issues)) issues.push(i)
    }
  }

  // 3. struttura, tempi, coesione (osservazioni globali, posizionate a fine testo)
  const words = countWords(text)
  const sents = splitSentences(text)
  const paragraphs = text.split(/\n\s*\n|\n(?=\s*\S)/).filter((p) => p.trim()).length
  const connectors = findConnectors(text)
  const tenses = detectTenses(text)
  const end = text.length
  const global = (cat: IssueCat, msg: string, severity: Severity = 'warning') => issues.push({ cat, severity, start: end, end, original: '', msg })

  if (opts.minWords && words < opts.minWords) global('structure', `Testo troppo breve: ${words} parole (minimo richiesto ${opts.minWords}). Un testo corto rischia di non trattare tutti i punti (Content).`, 'error')
  if (opts.maxWords && words > Math.round(opts.maxWords * 1.1)) global('structure', `Testo lungo: ${words} parole (indicazione ${opts.maxWords}). Rischi di perdere precisione: taglia le ripetizioni.`)
  if (words >= 70 && paragraphs < 2) global('structure', 'Dividi il testo in paragrafi (uno per idea/punto): migliora l\'Organisation.')
  const isEmail = /email|letter/.test(opts.type ?? '')
  if (isEmail && words > 15) {
    if (!/^\s*(dear|hi|hello|hey|good (morning|afternoon))\b/i.test(text)) global('structure', 'Manca un saluto iniziale (Hi Sam, / Dear Mr Smith,).')
    if (!/(best wishes|love|see you|regards|yours|bye|take care|cheers|all the best|speak soon|write soon|hope to hear|look forward)[^\n]*\n?[^\n]*$/i.test(text.trim().split('\n').slice(-3).join('\n'))) global('structure', 'Manca una chiusura (Best wishes, / Kind regards, / See you soon,).')
  }
  if (opts.type === 'essay' && words > 60 && !/\b(in conclusion|to sum up|to conclude|all in all|overall|on balance)\b/i.test(text)) global('structure', 'Saggio: aggiungi una conclusione chiara (In conclusion, ... / To sum up, ...).')
  if (opts.type === 'story' && !tenses.includes('past simple')) global('tense', 'Una storia si racconta al passato (past simple, past continuous, past perfect).', 'error')
  if (words >= 60 && tenses.length < 3 && /B1|B2/.test(opts.level ?? '')) global('tense', `Hai usato poche forme verbali (${tenses.join(', ') || 'nessuna riconosciuta'}). Per B1/B2 mostra varietà: present perfect, past, future, condizionale, passivo.`, 'info')
  if (sents.length >= 4 && connectors.length < 2) global('coherence', 'Pochi connettivi: collega le idee con because, so, but, however, also, then, finally...')
  const long = sents.find((s) => countWords(s.s) > 40)
  if (long) global('coherence', 'Una frase supera le 40 parole: dividila in due per renderla più chiara.', 'info')
  if (sents.length >= 5 && words / sents.length < 6) global('coherence', 'Frasi molto brevi: prova a unirle con connettivi e frasi relative (who, which).', 'info')
  const freq: Record<string, number> = {}
  for (const w of text.toLowerCase().match(/[a-z]{5,}/g) ?? []) if (!STOP.has(w)) freq[w] = (freq[w] ?? 0) + 1
  const rep = Object.entries(freq).filter(([, c]) => c >= 4).map(([w]) => w)
  if (rep.length) global('lexis', `Ripeti spesso: ${rep.join(', ')}. Usa sinonimi o pronomi per variare.`, 'info')
  if (text.trim() && !/[.!?)"']$/.test(text.trim()) && !isEmail) global('punctuation', 'Chiudi l\'ultima frase con un punto.', 'info')

  issues.sort((a, b) => a.start - b.start)

  // 4. frase per frase: originale → corretta
  const sentences: SentenceFeedback[] = sents.map((s) => {
    const own = issues.filter((i) => i.start >= s.start && i.end <= s.end && i.end > i.start)
    let corrected = s.s
    const fixes = own.filter((i) => i.suggestion !== undefined).sort((a, b) => b.start - a.start)
    let lastStart = Infinity
    for (const f of fixes) {
      if (f.end > lastStart) continue
      const a = f.start - s.start, b = f.end - s.start
      corrected = corrected.slice(0, a) + (f.suggestion as string) + corrected.slice(b)
      lastStart = f.start
    }
    return { original: s.s, corrected, issues: own }
  }).filter((x) => x.issues.length > 0)

  const counts = { grammar: 0, spelling: 0, lexis: 0, punctuation: 0, register: 0, tense: 0, structure: 0, coherence: 0 } as Record<IssueCat, number>
  for (const i of issues) counts[i.cat]++

  const uniq = new Set((text.toLowerCase().match(/[a-z']+/g) ?? []))
  const uniqueRatio = words ? Math.round((uniq.size / words) * 100) / 100 : 0
  const errs = issues.filter((i) => i.severity === 'error' && ['grammar', 'spelling', 'lexis'].includes(i.cat)).length

  // 5. osservazioni per criterio (qualitative, nessun punteggio)
  const criteria: WritingReport['criteria'] = [
    {
      name: 'Content', it: 'Contenuto: hai fatto ciò che chiedeva il compito?',
      good: [...(opts.minWords && words >= opts.minWords ? [`Lunghezza adeguata (${words} parole).`] : [])],
      improve: [...(opts.minWords && words < opts.minWords ? ['Allunga il testo per trattare tutti i punti richiesti.'] : []), 'Controlla con la checklist che OGNI punto del compito sia trattato: il correttore automatico non può verificarlo.'],
    },
    {
      name: 'Communicative Achievement', it: 'Efficacia comunicativa: registro e formato adatti al lettore.',
      good: [...(counts.register === 0 && opts.register ? [`Nessun problema di registro rilevato (${opts.register}).`] : [])],
      improve: [...(counts.register ? ['Uniforma il registro: vedi segnalazioni "Registro".'] : []), ...(isEmail && issues.some((i) => i.cat === 'structure' && /saluto|chiusura/.test(i.msg)) ? ['Usa le formule di apertura e chiusura tipiche dell\'email.'] : [])],
    },
    {
      name: 'Organisation', it: 'Organizzazione: paragrafi, connettivi, collegamenti.',
      good: [...(paragraphs >= 2 ? [`Testo diviso in ${paragraphs} paragrafi.`] : []), ...(connectors.length >= 3 ? [`Connettivi usati: ${connectors.slice(0, 8).join(', ')}.`] : [])],
      improve: [...(paragraphs < 2 && words >= 70 ? ['Dividi in paragrafi.'] : []), ...(connectors.length < 3 ? ['Usa più connettivi, anche meno comuni (however, although, as a result).'] : [])],
    },
    {
      name: 'Language', it: 'Lingua: correttezza e varietà di grammatica e lessico.',
      good: [...(tenses.length >= 3 ? [`Varietà di forme verbali: ${tenses.join(', ')}.`] : []), ...(uniqueRatio >= 0.6 && words > 40 ? ['Buona varietà di parole.'] : []), ...(errs === 0 && words > 20 ? ['Nessun errore rilevato dalle regole automatiche.'] : [])],
      improve: [...(errs ? [`${errs} errori di grammatica/ortografia/lessico rilevati: correggili e rileggi.`] : []), ...(tenses.length < 3 ? ['Inserisci strutture più varie (present perfect, condizionale, passivo, relative).'] : [])],
    },
  ]

  return {
    issues,
    sentences,
    stats: { words, sentences: sents.length, paragraphs, avgLen: sents.length ? Math.round((words / sents.length) * 10) / 10 : 0, connectors, tenses, uniqueRatio },
    criteria,
    counts,
  }
}
