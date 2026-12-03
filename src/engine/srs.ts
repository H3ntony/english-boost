/**
 * Ripetizione dilazionata (Spaced Repetition).
 * - Vocabolario: SM-2 semplificato (ease factor + intervallo in giorni).
 * - Argomenti di grammatica ed errori: sistema Leitner a 6 scatole.
 * Tutte le regole sono deterministiche e verificabili (vedi tests/engine.test.ts).
 */

export const DAY = 24 * 60 * 60 * 1000

export function dayKey(t: number = Date.now()): string {
  const d = new Date(t)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}
export function startOfDay(t: number = Date.now()): number {
  const d = new Date(t)
  d.setHours(0, 0, 0, 0)
  return d.getTime()
}

/* ---------------- SM-2 per le flashcard ---------------- */
export interface CardState {
  ease: number // 1.3 – 3.0
  interval: number // giorni
  reps: number // ripetizioni corrette consecutive
  lapses: number // quante volte dimenticata
  due: number // timestamp
  seen: number // numero totale di revisioni
  last: number // ultimo ripasso
}

export type Grade = 0 | 1 | 2 | 3 // 0 = non la sapevo, 1 = difficile, 2 = bene, 3 = facile

export function newCard(now = Date.now()): CardState {
  return { ease: 2.3, interval: 0, reps: 0, lapses: 0, due: now, seen: 0, last: 0 }
}

export function reviewCard(c: CardState, grade: Grade, now = Date.now()): CardState {
  const n = { ...c, seen: c.seen + 1, last: now }
  if (grade === 0) {
    // errore: la carta torna tra 10 minuti e la sua facilità diminuisce
    n.lapses += 1
    n.reps = 0
    n.interval = 0
    n.ease = Math.max(1.3, c.ease - 0.2)
    n.due = now + 10 * 60 * 1000
    return n
  }
  n.reps += 1
  if (grade === 1) n.ease = Math.max(1.3, c.ease - 0.15)
  if (grade === 3) n.ease = Math.min(3.0, c.ease + 0.15)
  if (n.reps === 1) n.interval = grade === 3 ? 2 : 1
  else if (n.reps === 2) n.interval = grade === 1 ? 2 : grade === 3 ? 5 : 3
  else n.interval = Math.round(Math.max(1, c.interval) * (grade === 1 ? 1.2 : n.ease) * (grade === 3 ? 1.3 : 1))
  // in preparazione intensiva l'intervallo massimo è 30 giorni
  n.interval = Math.min(30, Math.max(1, n.interval))
  n.due = startOfDay(now) + n.interval * DAY
  return n
}

/** Una parola è "memorizzata" quando è stata ricordata almeno 3 volte di fila con intervallo ≥ 4 giorni. */
export function isLearned(c?: CardState): boolean {
  return !!c && c.reps >= 3 && c.interval >= 4
}
/** Una parola è "difficile" quando è stata dimenticata almeno 2 volte o ha facilità bassa. */
export function isDifficult(c?: CardState): boolean {
  return !!c && (c.lapses >= 2 || c.ease < 1.8)
}

/* ---------------- Leitner per argomenti ed errori ---------------- */
export const LEITNER_DAYS = [0, 1, 2, 4, 7, 15]

export function leitnerNext(box: number, success: boolean, now = Date.now()): { box: number; due: number } {
  const nb = success ? Math.min(LEITNER_DAYS.length - 1, box + 1) : 0
  const due = nb === 0 ? now + 5 * 60 * 1000 : startOfDay(now) + LEITNER_DAYS[nb] * DAY
  return { box: nb, due }
}
