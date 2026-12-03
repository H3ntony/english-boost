import type { ExamId, Lesson, Level, Skill } from '../types/content'
import { LEVELS } from '../types/content'
import type { PersistedState, TopicStat } from '../store/types'
import { LESSONS, LESSON_BY_ID } from '../content/lessons'
import { ALL_WORDS } from '../content/vocab'
import { isDifficult, isLearned } from './srs'

/**
 * SISTEMA DI RACCOMANDAZIONE A REGOLE (trasparente, nessuna IA esterna).
 * Priorità di un argomento = (peso per l'esame) × (1 − padronanza) × fattore livello × fattore prerequisiti
 *                            + bonus (errori nel diagnostico, errori aperti, ripasso in scadenza).
 * Ogni raccomandazione riporta le motivazioni.
 */

export type StateView = Pick<PersistedState, 'profile' | 'diagnostic' | 'topics' | 'cards' | 'errors' | 'log' | 'examAttempts'>

export const SKILLS: Skill[] = ['grammar', 'vocabulary', 'reading', 'listening', 'writing', 'speaking']
export const SKILL_IT: Record<Skill, string> = { grammar: 'Grammatica', vocabulary: 'Lessico', reading: 'Lettura', listening: 'Ascolto', writing: 'Scrittura', speaking: 'Parlato' }

const li = (l: Level) => LEVELS.indexOf(l)

export function currentLevel(s: StateView): Level { return s.diagnostic?.overall ?? 'A1' }
export function targetExam(s: StateView): ExamId { return s.profile?.target ?? 'B1' }

export function topicStat(s: StateView, id: string): TopicStat | undefined { return s.topics[id] }
export function mastery(s: StateView, id: string): number { return s.topics[id]?.mastery ?? 0 }
export function isTopicComplete(t?: TopicStat): boolean { return !!t && t.testPassed && t.mastery >= 0.75 }

export interface TopicPriority { lesson: Lesson; score: number; reasons: string[] }

export function topicPriorities(s: StateView, now = Date.now()): TopicPriority[] {
  const target = targetExam(s)
  const cur = li(currentLevel(s))
  const ti = li(target)
  const wrong = new Set(s.diagnostic?.wrongTopics ?? [])
  const openErr: Record<string, number> = {}
  for (const e of s.errors) if (!e.resolved) openErr[e.topic] = (openErr[e.topic] ?? 0) + 1

  const out: TopicPriority[] = []
  for (const l of LESSONS) {
    const t = s.topics[l.id]
    const m = t?.mastery ?? 0
    const w = l.weight[target] ?? 0
    const lv = li(l.level)
    const reasons: string[] = []
    if (isTopicComplete(t) && !(t && t.due <= now)) continue

    let levelF: number
    if (lv > ti) { levelF = 0.15; reasons.push(`Livello ${l.level}: oltre il tuo obiettivo ${target}`) }
    else if (lv <= cur) { levelF = 1.25; reasons.push(`Livello ${l.level}: base che dovresti già padroneggiare`) }
    else if (lv === cur + 1) { levelF = 1 }
    else { levelF = 0.6; reasons.push(`Livello ${l.level}: da affrontare dopo le basi`) }

    const pre = (l.prereq ?? []).filter((p) => LESSON_BY_ID[p])
    const preM = pre.length ? pre.reduce((a, p) => a + mastery(s, p), 0) / pre.length : 1
    const preF = preM < 0.4 ? 0.45 : 1
    if (preF < 1) reasons.push(`Prima conviene consolidare: ${pre.map((p) => LESSON_BY_ID[p].titleIt).join(', ')}`)

    let score = (w / 3 + 0.15) * (1 - m) * levelF * preF
    if (w >= 2) reasons.unshift(`Peso ${w}/3 per l'esame ${target}`)
    if (m > 0) reasons.push(`Padronanza attuale ${Math.round(m * 100)}%`)
    else reasons.push('Argomento non ancora studiato')
    if (wrong.has(l.id)) { score += 0.3 * (1 - m); reasons.push('Errori nel test diagnostico') }
    if (openErr[l.id]) { score += Math.min(0.4, 0.1 * openErr[l.id]); reasons.push(`${openErr[l.id]} errori aperti nel quaderno`) }
    if (t && t.testPassed && t.due <= now) { score += 0.25; reasons.push('Ripasso programmato in scadenza') }
    out.push({ lesson: l, score: Math.round(score * 1000) / 1000, reasons })
  }
  return out.sort((a, b) => b.score - a.score)
}

/* -------------------- abilità -------------------- */

export interface SkillEstimate { skill: Skill; value: number | null; source: string }

/** Stima 0–1 per abilità: media degli ultimi risultati, altrimenti livello del diagnostico rispetto all'obiettivo. */
export function skillEstimates(s: StateView): SkillEstimate[] {
  const target = targetExam(s)
  return SKILLS.map((k) => {
    const recent = s.log.filter((l) => l.skill === k && l.score >= 0).slice(0, 10)
    if (recent.length >= 2) return { skill: k, value: recent.reduce((a, b) => a + b.score, 0) / recent.length, source: `media ultime ${recent.length} attività` }
    const d = s.diagnostic?.skills[k]
    if (d?.tested) return { skill: k, value: Math.min(1, li(d.level) / li(target)), source: `diagnostico (${d.level})` }
    if (recent.length === 1) return { skill: k, value: recent[0].score, source: '1 attività' }
    return { skill: k, value: null, source: 'nessun dato' }
  })
}

export function weakestSkills(s: StateView, n = 3): SkillEstimate[] {
  const focus = new Set(s.profile?.focus ?? [])
  return skillEstimates(s)
    .map((e) => ({ e, key: (e.value ?? 0.3) - (focus.has(e.skill) ? 0.1 : 0) }))
    .sort((a, b) => a.key - b.key)
    .slice(0, n)
    .map((x) => x.e)
}

/* -------------------- prontezza -------------------- */

const VOCAB_GOAL: Record<ExamId, number> = { A2: 150, B1: 220, B2: 280 }

export interface Readiness { pct: number; parts: { label: string; pct: number; weight: number; note: string }[] }

/** Stima di prontezza per l'esame obiettivo (NON è una previsione del punteggio Cambridge). */
export function readiness(s: StateView): Readiness {
  const target = targetExam(s)
  const ti = li(target)
  const rel = LESSONS.filter((l) => li(l.level) <= ti && (l.weight[target] ?? 0) >= 2)
  const wsum = rel.reduce((a, l) => a + l.weight[target], 0) || 1
  const grammar = rel.reduce((a, l) => a + mastery(s, l.id) * l.weight[target], 0) / wsum
  const learned = Object.values(s.cards).filter((c) => isLearned(c)).length
  const vocab = Math.min(1, learned / Math.min(VOCAB_GOAL[target], ALL_WORDS.length))
  const est = skillEstimates(s).filter((e) => ['reading', 'listening', 'writing', 'speaking'].includes(e.skill))
  const skillVals = est.map((e) => e.value ?? 0)
  const skills = skillVals.reduce((a, b) => a + b, 0) / skillVals.length
  const exams = s.examAttempts.filter((a) => a.result && a.mockId.startsWith(target.toLowerCase()))
  let examPct: number | null = null
  for (const a of exams) {
    const vals = Object.values(a.result!.byPaper)
    const c = vals.reduce((x, v) => x + v.c, 0), t = vals.reduce((x, v) => x + v.t, 0)
    if (t) examPct = Math.max(examPct ?? 0, c / t)
  }
  const parts = [
    { label: 'Grammatica chiave', pct: grammar, weight: 0.3, note: `${rel.length} argomenti importanti per ${target}` },
    { label: 'Lessico', pct: vocab, weight: 0.15, note: `${learned} parole imparate (obiettivo piattaforma ${Math.min(VOCAB_GOAL[target], ALL_WORDS.length)})` },
    { label: 'Abilità (lettura, ascolto, scrittura, parlato)', pct: skills, weight: examPct === null ? 0.55 : 0.35, note: 'dagli ultimi esercizi o dal diagnostico' },
    ...(examPct === null ? [] : [{ label: 'Simulazioni d\'esame', pct: examPct, weight: 0.2, note: 'miglior simulazione completata' }]),
  ]
  const pct = parts.reduce((a, p) => a + p.pct * p.weight, 0)
  return { pct: Math.round(pct * 100), parts: parts.map((p) => ({ ...p, pct: Math.round(p.pct * 100) })) }
}

/* -------------------- prossime attività -------------------- */

export interface Recommendation { id: string; kind: 'diagnostic' | 'profile' | 'lesson' | 'review' | 'errors' | 'vocab' | 'skill' | 'exam'; title: string; reasons: string[]; minutes: number; link: string; score: number }

export const SKILL_LINK: Record<Skill, string> = { grammar: '/grammar', vocabulary: '/vocabulary', reading: '/reading', listening: '/listening', writing: '/writing', speaking: '/speaking' }

export function dueCounts(s: StateView, now = Date.now()) {
  const cardsDue = Object.values(s.cards).filter((c) => c.due <= now).length
  const errorsDue = s.errors.filter((e) => !e.resolved && e.due <= now).length
  const topicsDue = Object.entries(s.topics).filter(([, t]) => t.testPassed && t.due <= now).map(([k]) => k)
  const difficult = Object.values(s.cards).filter((c) => isDifficult(c)).length
  return { cardsDue, errorsDue, topicsDue, difficult, openErrors: s.errors.filter((e) => !e.resolved).length }
}

export function recommendations(s: StateView, n = 6, now = Date.now()): Recommendation[] {
  const out: Recommendation[] = []
  if (!s.profile) out.push({ id: 'profile', kind: 'profile', title: 'Imposta obiettivo e data dell\'esame', reasons: ['Serve per calcolare il piano di studio'], minutes: 2, link: '/profile', score: 100 })
  if (!s.diagnostic) out.push({ id: 'diagnostic', kind: 'diagnostic', title: 'Fai il test diagnostico', reasons: ['Determina il tuo livello per abilità e le lacune da colmare'], minutes: 25, link: '/diagnostic', score: 99 })
  const d = dueCounts(s, now)
  if (d.errorsDue) out.push({ id: 'errors', kind: 'errors', title: `Recupera ${d.errorsDue} errori in scadenza`, reasons: ['Ripasso dilazionato degli errori: rifare subito ciò che hai sbagliato è il modo più rapido per non ripeterlo'], minutes: Math.min(15, 2 + d.errorsDue), link: '/errors?due=1', score: 50 + d.errorsDue })
  if (d.cardsDue) out.push({ id: 'vocab-review', kind: 'vocab', title: `Ripassa ${d.cardsDue} parole (flashcard)`, reasons: ['Ripetizione dilazionata: le parole sono in scadenza oggi'], minutes: Math.min(15, Math.ceil(d.cardsDue / 4) + 2), link: '/vocabulary?mode=review', score: 45 + Math.min(10, d.cardsDue / 5) })
  for (const t of d.topicsDue.slice(0, 2)) {
    const l = LESSON_BY_ID[t]
    if (l) out.push({ id: `review-${t}`, kind: 'review', title: `Ripasso: ${l.titleIt}`, reasons: ['Ripasso programmato (Leitner): consolida ciò che hai già superato'], minutes: 6, link: `/grammar?topic=${t}`, score: 40 })
  }
  for (const p of topicPriorities(s, now).slice(0, 3)) {
    out.push({ id: `lesson-${p.lesson.id}`, kind: 'lesson', title: `${p.lesson.titleIt} (${p.lesson.level})`, reasons: p.reasons, minutes: p.lesson.minutes, link: `/lesson/${p.lesson.id}`, score: 20 + p.score * 20 })
  }
  for (const w of weakestSkills(s, 2)) {
    if (w.skill === 'grammar') continue
    out.push({ id: `skill-${w.skill}`, kind: 'skill', title: `Allena: ${SKILL_IT[w.skill]}`, reasons: [w.value === null ? 'Abilità non ancora valutata' : `Abilità più debole (${Math.round((w.value ?? 0) * 100)}%, ${w.source})`], minutes: 15, link: SKILL_LINK[w.skill], score: 25 + (1 - (w.value ?? 0.3)) * 10 })
  }
  return out.sort((a, b) => b.score - a.score).slice(0, n)
}

/** Errori ricorrenti: argomenti con più errori. */
export function recurringErrors(s: StateView, n = 5): { topic: string; title: string; count: number }[] {
  const c: Record<string, number> = {}
  for (const e of s.errors) c[e.topic] = (c[e.topic] ?? 0) + 1
  return Object.entries(c).sort((a, b) => b[1] - a[1]).slice(0, n).map(([topic, count]) => ({ topic, count, title: LESSON_BY_ID[topic]?.titleIt ?? topic }))
}

export function daysLeft(examDate: string | null | undefined, now = Date.now()): number | null {
  if (!examDate) return null
  const d = new Date(examDate + 'T00:00:00').getTime()
  if (Number.isNaN(d)) return null
  return Math.max(0, Math.ceil((d - now) / 86400000))
}
