// Tipi dei contenuti didattici. I contenuti vivono in src/content/** e sono separati dall'interfaccia.

export type Level = 'PreA1' | 'A1' | 'A2' | 'B1' | 'B2' | 'C1'
export const LEVELS: Level[] = ['PreA1', 'A1', 'A2', 'B1', 'B2', 'C1']
export type ExamId = 'A2' | 'B1' | 'B2'
export type Skill = 'grammar' | 'vocabulary' | 'reading' | 'listening' | 'writing' | 'speaking'

/** Esercizio: tipi supportati dal motore di correzione */
export type Exercise =
  /** Scelta multipla. a = indice della risposta corretta */
  | { k: 'mcq'; q: string; o: string[]; a: number; ex: string; it?: string; id?: string; topic?: string }
  /** Completamento: q contiene ___ (un solo spazio). a = risposte accettate */
  | { k: 'gap'; q: string; a: string[]; ex: string; hint?: string; it?: string; id?: string; topic?: string }
  /** Riordino parole. a = frasi corrette accettate (la prima è usata per le parole) */
  | { k: 'order'; a: string[]; ex: string; it?: string; id?: string; topic?: string }
  /** Correzione dell'errore: q = frase sbagliata, a = versioni corrette accettate */
  | { k: 'fix'; q: string; a: string[]; ex: string; it?: string; id?: string; topic?: string }
  /** Traduzione italiano → inglese */
  | { k: 'tr'; q: string; a: string[]; ex: string; id?: string; topic?: string }
  /** Key word transformation (B2 First Part 4): s contiene ___ */
  | { k: 'kwt'; q: string; key: string; s: string; a: string[]; ex: string; id?: string; topic?: string }
  /** Word formation (B2 First Part 3 / B1): q contiene ___, root = parola base */
  | { k: 'wf'; q: string; root: string; a: string[]; ex: string; id?: string; topic?: string }

export type ExerciseKind = Exercise['k']

export interface Example { en: string; it: string; note?: string }
export interface TypicalError { wrong: string; right: string; why: string }
/** Analisi della frase: blocchi con ruolo grammaticale */
export interface Breakdown { sentence: string; parts: { t: string; role: string }[]; it: string }
export interface RuleTable { title?: string; head: string[]; rows: string[][] }

export interface Lesson {
  id: string
  module: 1 | 2 | 3 | 4
  title: string
  titleIt: string
  level: Level
  /** Rilevanza per esame 0-3 (3 = indispensabile) */
  weight: Record<ExamId, number>
  minutes: number
  prereq?: string[]
  /** 1. Spiegazione semplice in italiano (paragrafi) */
  explain: string[]
  /** 2. Regola */
  rules: RuleTable[]
  /** 3. Esempi */
  examples: Example[]
  /** 4. Analisi struttura */
  breakdown: Breakdown[]
  /** 5. Errori tipici degli italiani */
  errors: TypicalError[]
  /** 6. Esercizi guidati (con suggerimento) */
  guided: Exercise[]
  /** 7. Esercizi autonomi */
  practice: Exercise[]
  /** 8. Verifica finale */
  test: Exercise[]
  /** Fonte: materiale docente / libro collegato */
  sources?: string[]
  /** Riferimenti a pagine dei libri della cartella Materiale */
  bookRefs?: BookRef[]
  tips?: string[]
}

export interface BookRef { file: string; page: number; label: string }

export interface VocabWord {
  en: string
  it: string
  ipa?: string
  ex: string
  exIt: string
  col?: string[]
  syn?: string[]
  ant?: string[]
  pos?: string
  level?: Level
}
export interface VocabCategory { id: string; title: string; titleIt: string; icon: string; technical?: boolean; words: VocabWord[] }

export interface Line { s: string; t: string; v?: 'm' | 'f' }
export interface ListeningItem {
  id: string
  title: string
  type: 'dialogue' | 'phone' | 'announcement' | 'interview' | 'technical' | 'monologue' | 'work'
  level: Level
  context: string
  lines: Line[]
  it: string[]
  hard: { w: string; it: string }[]
  questions: Exercise[]
  source?: string
}

export interface ReadingItem {
  id: string
  title: string
  type: 'notice' | 'email' | 'message' | 'article' | 'ad' | 'info' | 'professional' | 'technical' | 'dialogue' | 'story'
  level: Level
  text: string
  it: string
  glossary: { w: string; it: string }[]
  questions: Exercise[]
}

export interface WritingTask {
  id: string
  level: Level
  type: 'sentences' | 'description' | 'email-informal' | 'email-formal' | 'message' | 'letter' | 'article' | 'story' | 'essay' | 'review' | 'report' | 'professional'
  exam?: string
  title: string
  prompt: string
  promptIt: string
  minWords: number
  maxWords?: number
  register: 'formal' | 'informal' | 'neutral'
  mustInclude?: string[]
  checklist: string[]
  model: string
  modelIt?: string
  usefulPhrases: { en: string; it: string }[]
  source?: string
}

export interface SpeakingTask {
  id: string
  level: Level
  type: 'repeat' | 'read-aloud' | 'question' | 'picture' | 'roleplay' | 'exam'
  title: string
  instructionIt: string
  /** Testo da ripetere/leggere o domanda */
  prompt: string
  promptIt?: string
  /** Risposta attesa (per ripetizione) o risposta modello */
  expected?: string
  modelAnswer?: string
  keywords?: string[]
  seconds?: number
  scene?: string[]
  usefulPhrases?: { en: string; it: string }[]
  turns?: { examiner: string; hint: string }[]
  source?: string
}

/* ------------------- Simulazioni d'esame ------------------- */
export interface ExamQuestion {
  n: number
  q?: string
  o?: string[]
  /** risposte: indice (mcq) o stringhe accettate */
  a: number | string[]
  ex?: string
  topic?: string
  /** Per KWT */
  key?: string
  first?: string
  /** Per word formation */
  root?: string
  marks?: number
}

export interface ExamPart {
  id: string
  title: string
  task: string
  instructions: string
  instructionsIt: string
  /** Testo/i della parte */
  texts?: { title?: string; label?: string; body: string }[]
  /** Script audio (listening) letto con sintesi vocale */
  audio?: { label?: string; lines: Line[] }[]
  questions: ExamQuestion[]
  /** writing/speaking: compito aperto */
  open?: { kind: 'writing' | 'speaking'; prompts: { title: string; body: string; minWords?: number; maxWords?: number; register?: 'formal' | 'informal' | 'neutral'; choice?: boolean }[]; seconds?: number; examinerScript?: string[] }
  strategyIt: string
}

export interface ExamPaper {
  id: string
  title: string
  titleIt: string
  minutes: number
  weightPct: number | null
  parts: ExamPart[]
  criteria?: string[]
}

export interface MockExam {
  id: string
  exam: ExamId
  title: string
  note: string
  papers: ExamPaper[]
}

/* ------------------- Test diagnostico ------------------- */
export interface DiagItem { level: Exclude<Level, 'PreA1' | 'C1'>; skill: 'grammar' | 'vocabulary'; topic: string; ex: Exercise }
export interface DiagReading { level: Exclude<Level, 'PreA1' | 'C1'>; text: string; questions: Exercise[] }
export interface DiagListening { level: Exclude<Level, 'PreA1' | 'C1'>; lines: Line[]; questions: Exercise[] }
