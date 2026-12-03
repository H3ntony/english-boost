import type { ExamPaper, ExamPart, ExamQuestion, MockExam } from '../types/content'
import type { ExamAttempt } from '../store/types'
import { checkText } from './answer'

/** Chiave di una risposta nel tentativo. */
export const qKey = (paper: string, part: string, n: number) => `${paper}:${part}:${n}`

export const isAuto = (p: ExamPart) => !p.open && p.questions.length > 0

export function questionMarks(q: ExamQuestion): number { return q.marks ?? 1 }

/** Corregge una domanda d'esame. Ortografia rigorosa (come all'esame): un refuso è un errore. */
export function gradeQuestion(q: ExamQuestion, given: string | undefined): boolean {
  if (given === undefined || given === '') return false
  if (typeof q.a === 'number') return Number(given) === q.a
  if (!q.a.length) return false
  return checkText(given, q.a).verdict === 'correct'
}

export function correctText(q: ExamQuestion): string {
  if (typeof q.a === 'number') return q.o?.[q.a] ?? String(q.a)
  return q.a.join(' / ')
}

/** Parti incluse in un tentativo (tutte quelle dei paper scelti, o solo alcune se parziale). */
export function partsOf(mock: MockExam, a: Pick<ExamAttempt, 'paperIds' | 'partIds'>): { paper: ExamPaper; parts: ExamPart[] }[] {
  return mock.papers
    .filter((p) => a.paperIds.includes(p.id))
    .map((p) => ({ paper: p, parts: p.parts.filter((pt) => !a.partIds || a.partIds.includes(`${p.id}:${pt.id}`)) }))
    .filter((x) => x.parts.length > 0)
}

/** Durata in secondi di un paper nel tentativo (proporzionale se la simulazione è parziale). */
export function paperSeconds(paper: ExamPaper, parts: ExamPart[]): number {
  if (parts.length === paper.parts.length) return paper.minutes * 60
  const w = (pt: ExamPart) => (pt.open ? 5 : pt.questions.length)
  const tot = paper.parts.reduce((a, p) => a + w(p), 0)
  const mine = parts.reduce((a, p) => a + w(p), 0)
  return Math.max(5 * 60, Math.round(((paper.minutes * mine) / Math.max(1, tot)) * 60))
}

export interface ExamResult { byPart: Record<string, { c: number; t: number }>; byPaper: Record<string, { c: number; t: number }> }

export function gradeAttempt(mock: MockExam, a: ExamAttempt): ExamResult {
  const byPart: ExamResult['byPart'] = {}
  const byPaper: ExamResult['byPaper'] = {}
  for (const { paper, parts } of partsOf(mock, a)) {
    const pp = (byPaper[paper.id] = { c: 0, t: 0 })
    for (const part of parts) {
      if (!isAuto(part)) continue
      const r = (byPart[`${paper.id}:${part.id}`] = { c: 0, t: 0 })
      for (const q of part.questions) {
        const m = questionMarks(q)
        r.t += m
        if (gradeQuestion(q, a.answers[qKey(paper.id, part.id, q.n)])) r.c += m
      }
      pp.c += r.c
      pp.t += r.t
    }
  }
  return { byPart, byPaper }
}
