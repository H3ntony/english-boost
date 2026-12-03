import { create } from 'zustand'
import { persist, createJSONStorage, type StateStorage } from 'zustand/middleware'
import { get as idbGet, set as idbSet, del as idbDel } from 'idb-keyval'
import { leitnerNext, newCard, reviewCard, type Grade } from '../engine/srs'
import type { ActivityLog, DiagnosticResult, ErrorEntry, ExamAttempt, PersistedState, Profile, TopicStat } from './types'

/** Archiviazione persistente su IndexedDB (fallback su localStorage se IndexedDB non è disponibile). */
const idbStorage: StateStorage = {
  getItem: async (name) => {
    try { return (await idbGet<string>(name)) ?? null } catch { return localStorage.getItem(name) }
  },
  setItem: async (name, value) => {
    try { await idbSet(name, value) } catch { try { localStorage.setItem(name, value) } catch { /* spazio esaurito */ } }
  },
  removeItem: async (name) => {
    try { await idbDel(name) } catch { localStorage.removeItem(name) }
  },
}

export const STORE_KEY = 'english-boost-progress'
export const STATE_VERSION = 1

export const initialState: PersistedState = {
  version: STATE_VERSION,
  profile: null,
  diagnostic: null,
  topics: {},
  cards: {},
  errors: [],
  log: [],
  studyMinutes: {},
  planDone: {},
  examAttempts: [],
  official: {},
  officialTexts: {},
  writings: [],
  unlocks: [],
}

export const emptyTopic = (): TopicStat => ({
  attempts: 0, correct: 0, recent: [], mastery: 0, read: false, guidedDone: false, practiceDone: false,
  testBest: -1, testPassed: false, box: 0, due: 0, last: 0,
})

export interface AnswerEvent {
  itemId: string
  topic: string
  correct: boolean
  source: string
  question: string
  given: string
  correctText: string
  explanation: string
  exRef?: ErrorEntry['exRef']
}

interface Actions {
  hydrated: boolean
  setProfile: (p: Profile) => void
  setDiagnostic: (d: DiagnosticResult) => void
  recordAnswer: (e: AnswerEvent) => void
  markLesson: (topic: string, patch: Partial<Pick<TopicStat, 'read' | 'guidedDone' | 'practiceDone'>>) => void
  recordTest: (topic: string, pct: number) => void
  reviewTopic: (topic: string, success: boolean) => void
  gradeCard: (wordId: string, grade: Grade) => void
  reviewError: (id: string, success: boolean) => void
  deleteError: (id: string) => void
  addLog: (l: Omit<ActivityLog, 'id' | 'date'>) => void
  addStudyMinutes: (day: string, min: number) => void
  togglePlanTask: (day: string, task: string, value?: boolean) => void
  saveAttempt: (a: ExamAttempt) => void
  deleteAttempt: (id: string) => void
  setOfficial: (testId: string, q: string, value: string) => void
  setOfficialText: (key: string, value: string) => void
  resetOfficial: (testId: string) => void
  addWriting: (w: PersistedState['writings'][number]) => void
  unlockModule: (m: number) => void
  importState: (s: PersistedState) => void
  resetAll: () => void
}

export type Store = PersistedState & Actions

const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36)

export const useStore = create<Store>()(
  persist(
    (set) => ({
      ...initialState,
      hydrated: false,

      setProfile: (profile) => set({ profile }),

      setDiagnostic: (d) =>
        set((s) => {
          // la diagnosi fornisce una stima iniziale della padronanza degli argomenti testati
          const topics = { ...s.topics }
          for (const [t, sc] of Object.entries(d.topicScores)) {
            const cur = topics[t] ?? emptyTopic()
            if (cur.attempts === 0) topics[t] = { ...cur, mastery: Math.round((sc.c / Math.max(1, sc.t)) * 0.6 * 100) / 100 }
          }
          return { diagnostic: d, topics }
        }),

      recordAnswer: (e) =>
        set((s) => {
          const now = Date.now()
          const cur = s.topics[e.topic] ?? emptyTopic()
          const recent = [...cur.recent, e.correct ? 1 : 0].slice(-12)
          const mastery = Math.round((cur.mastery * 0.75 + (e.correct ? 1 : 0) * 0.25) * 1000) / 1000
          const topics = { ...s.topics, [e.topic]: { ...cur, attempts: cur.attempts + 1, correct: cur.correct + (e.correct ? 1 : 0), recent, mastery, last: now } }
          let errors = s.errors
          const open = errors.find((x) => x.itemId === e.itemId && !x.resolved)
          if (!e.correct) {
            if (open) {
              errors = errors.map((x) => (x.id === open.id ? { ...x, given: e.given, date: now, box: 0, due: now + 5 * 60 * 1000 } : x))
            } else {
              const entry: ErrorEntry = {
                id: uid(), date: now, itemId: e.itemId, topic: e.topic, source: e.source, question: e.question, given: e.given,
                correct: e.correctText, explanation: e.explanation, box: 0, due: now + 5 * 60 * 1000, reviews: 0, resolved: false, exRef: e.exRef,
              }
              errors = [entry, ...errors].slice(0, 2000)
            }
          } else if (open) {
            const nx = leitnerNext(open.box, true, now)
            errors = errors.map((x) => (x.id === open.id ? { ...x, ...nx, reviews: x.reviews + 1, resolved: nx.box >= 3 } : x))
          }
          return { topics, errors }
        }),

      markLesson: (topic, patch) =>
        set((s) => ({ topics: { ...s.topics, [topic]: { ...(s.topics[topic] ?? emptyTopic()), ...patch, last: Date.now() } } })),

      recordTest: (topic, pct) =>
        set((s) => {
          const cur = s.topics[topic] ?? emptyTopic()
          const passed = pct >= 0.8
          const nx = leitnerNext(cur.box, passed)
          return {
            topics: {
              ...s.topics,
              [topic]: {
                ...cur,
                testBest: Math.max(cur.testBest, pct),
                testPassed: cur.testPassed || passed,
                mastery: passed ? Math.max(cur.mastery, Math.min(1, pct * 0.95)) : Math.min(cur.mastery, 0.6),
                box: nx.box,
                due: passed ? nx.due : Date.now() + 24 * 3600 * 1000,
                last: Date.now(),
              },
            },
          }
        }),

      reviewTopic: (topic, success) =>
        set((s) => {
          const cur = s.topics[topic] ?? emptyTopic()
          const nx = leitnerNext(cur.box, success)
          return { topics: { ...s.topics, [topic]: { ...cur, box: nx.box, due: nx.due, last: Date.now() } } }
        }),

      gradeCard: (wordId, grade) =>
        set((s) => ({ cards: { ...s.cards, [wordId]: reviewCard(s.cards[wordId] ?? newCard(), grade) } })),

      reviewError: (id, success) =>
        set((s) => ({
          errors: s.errors.map((x) => {
            if (x.id !== id) return x
            const nx = leitnerNext(x.box, success)
            return { ...x, ...nx, reviews: x.reviews + 1, resolved: success && nx.box >= 3 }
          }),
        })),

      deleteError: (id) => set((s) => ({ errors: s.errors.filter((x) => x.id !== id) })),

      addLog: (l) => set((s) => ({ log: [{ ...l, id: uid(), date: Date.now() }, ...s.log].slice(0, 3000) })),

      addStudyMinutes: (day, min) => set((s) => ({ studyMinutes: { ...s.studyMinutes, [day]: Math.round(((s.studyMinutes[day] ?? 0) + min) * 100) / 100 } })),

      togglePlanTask: (day, task, value) =>
        set((s) => {
          const d = { ...(s.planDone[day] ?? {}) }
          d[task] = value ?? !d[task]
          return { planDone: { ...s.planDone, [day]: d } }
        }),

      saveAttempt: (a) => set((s) => ({ examAttempts: [a, ...s.examAttempts.filter((x) => x.id !== a.id)].slice(0, 100) })),
      deleteAttempt: (id) => set((s) => ({ examAttempts: s.examAttempts.filter((x) => x.id !== id) })),

      setOfficial: (testId, q, value) => set((s) => ({ official: { ...s.official, [testId]: { ...(s.official[testId] ?? {}), [q]: value } } })),
      setOfficialText: (key, value) => set((s) => ({ officialTexts: { ...s.officialTexts, [key]: value } })),
      resetOfficial: (testId) => set((s) => ({ official: { ...s.official, [testId]: {} } })),

      addWriting: (w) => set((s) => ({ writings: [w, ...s.writings].slice(0, 300) })),

      unlockModule: (m) => set((s) => ({ unlocks: Array.from(new Set([...s.unlocks, m])) })),

      importState: (imp) => set({ ...initialState, ...imp, version: STATE_VERSION }),
      resetAll: () => set({ ...initialState }),
    }),
    {
      name: STORE_KEY,
      version: STATE_VERSION,
      storage: createJSONStorage(() => idbStorage),
      partialize: (s) => {
        const { hydrated: _h, ...rest } = s
        const out: Record<string, unknown> = {}
        for (const k of Object.keys(initialState)) out[k] = (rest as Record<string, unknown>)[k]
        return out as unknown as Store
      },
      onRehydrateStorage: () => () => {
        useStore.setState({ hydrated: true })
      },
    },
  ),
)

/** Estrae lo stato persistente (per esportazione). */
export function snapshot(): PersistedState {
  const s = useStore.getState()
  const out: Record<string, unknown> = {}
  for (const k of Object.keys(initialState)) out[k] = (s as unknown as Record<string, unknown>)[k]
  return out as unknown as PersistedState
}

/** Valida un file di backup prima dell'importazione. */
export function validateBackup(x: unknown): x is PersistedState {
  if (!x || typeof x !== 'object') return false
  const o = x as Record<string, unknown>
  return typeof o.topics === 'object' && typeof o.cards === 'object' && Array.isArray(o.errors) && Array.isArray(o.log)
}
