import type { CardState } from '../engine/srs'
import type { ExamId, Level, Skill } from '../types/content'

export type StudyMode = 'emergency' | 'intensive' | 'review'

export interface Profile {
  name: string
  target: ExamId | null
  examDate: string | null // YYYY-MM-DD
  minutesPerDay: number
  focus: Skill[]
  mode: StudyMode
  createdAt: number
}

export interface SkillResult { level: Level; score: number; total: number; tested: boolean; note?: string }
export interface DiagnosticResult {
  date: number
  overall: Level
  skills: Record<Skill, SkillResult>
  topicScores: Record<string, { c: number; t: number }>
  wrongTopics: string[]
  reasoning: string[]
}

export interface TopicStat {
  attempts: number
  correct: number
  recent: number[] // ultimi 12 risultati (1/0)
  mastery: number // 0-1
  read: boolean // spiegazione letta
  guidedDone: boolean
  practiceDone: boolean
  testBest: number // miglior % nella verifica finale (-1 = mai fatta)
  testPassed: boolean
  box: number // Leitner
  due: number // prossimo ripasso
  last: number
}

export interface ErrorEntry {
  id: string
  date: number
  itemId: string
  topic: string
  source: string // es. "Lezione: Present simple", "Simulazione B1"
  question: string
  given: string
  correct: string
  explanation: string
  box: number
  due: number
  reviews: number
  resolved: boolean
  /** riferimento all'esercizio originale per poterlo ripetere */
  exRef?: { lessonId?: string; listId?: string; index?: number; exam?: string }
}

export interface ActivityLog {
  id: string
  date: number
  kind: 'lesson' | 'grammar' | 'vocab' | 'listening' | 'reading' | 'writing' | 'speaking' | 'exam' | 'official' | 'diagnostic' | 'errors' | 'technical'
  refId: string
  score: number // 0-1 (−1 se non valutabile)
  correct?: number
  total?: number
  skill?: Skill
  detail?: string
}

export interface ExamAttempt {
  id: string
  mockId: string
  paperIds: string[]
  /** simulazione parziale: solo queste parti (chiave `${paperId}:${partId}`) */
  partIds?: string[]
  started: number
  finished?: number
  /** risposte: chiave `${paperId}:${partId}:${n}` */
  answers: Record<string, string>
  /** testi scritti: chiave `${paperId}:${partId}:${promptIndex}` */
  texts: Record<string, string>
  /** autovalutazione criteri (writing/speaking) */
  selfMarks: Record<string, Record<string, number>>
  remaining: Record<string, number> // secondi rimasti per paper
  current?: { paper: number; part: number }
  result?: { byPart: Record<string, { c: number; t: number }>; byPaper: Record<string, { c: number; t: number }> }
}

export interface PersistedState {
  version: number
  profile: Profile | null
  diagnostic: DiagnosticResult | null
  topics: Record<string, TopicStat>
  cards: Record<string, CardState>
  errors: ErrorEntry[]
  log: ActivityLog[]
  studyMinutes: Record<string, number> // per giorno
  planDone: Record<string, Record<string, boolean>> // giorno -> task -> fatto
  examAttempts: ExamAttempt[]
  official: Record<string, Record<string, string>> // testId -> domanda -> risposta
  officialTexts: Record<string, string>
  writings: { id: string; taskId: string; date: number; text: string; issues: number; words: number }[]
  unlocks: number[] // moduli sbloccati manualmente
}
