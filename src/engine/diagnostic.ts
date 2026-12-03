import type { Level, Skill } from '../types/content'
import { LEVELS } from '../types/content'
import type { DiagnosticResult, SkillResult } from '../store/types'

/**
 * VALUTAZIONE DEL TEST DIAGNOSTICO (regole trasparenti).
 * - Il test procede per blocchi A1 → A2 → B1 → B2 e si ferma quando un blocco di grammatica+lessico
 *   scende sotto la soglia (regola di arresto), così non si somministrano domande troppo difficili.
 * - Ogni abilità riceve un livello: il più alto livello CONSECUTIVO superato con almeno il 60%.
 * - Il livello complessivo è prudente: mediana bassa delle abilità ricettive e linguistiche,
 *   limitata da lettura e ascolto (non si assegna un B2 sulla base della sola grammatica).
 */

export type DL = 'A1' | 'A2' | 'B1' | 'B2'
export const DIAG_LEVELS: DL[] = ['A1', 'A2', 'B1', 'B2']
export const PASS = 0.6

export interface DiagAnswer { level: DL; skill: Skill; topic?: string; correct: boolean }

export interface DiagWriting { level: DL; words: number; minWords: number; errors: number; skipped?: boolean }
export interface DiagSpeaking { readPct: Partial<Record<DL, number>>; selfLevel: Level | null; skipped?: boolean }

export interface DiagInput {
  answers: DiagAnswer[]
  writing?: DiagWriting | null
  speaking?: DiagSpeaking | null
  stoppedAt: DL | null // blocco in cui si è applicata la regola di arresto
}

export const levelIdx = (l: Level) => LEVELS.indexOf(l)
export const idxLevel = (i: number): Level => LEVELS[Math.max(0, Math.min(LEVELS.length - 1, i))]

/** Percentuale di risposte corrette in un insieme. */
export function rate(list: { correct: boolean }[]): number {
  return list.length ? list.filter((a) => a.correct).length / list.length : 0
}

/** Regola di arresto: si passa al blocco successivo solo se grammatica+lessico del blocco ≥ soglia. */
export function shouldContinue(blockAnswers: DiagAnswer[]): boolean {
  const core = blockAnswers.filter((a) => a.skill === 'grammar' || a.skill === 'vocabulary')
  return core.length > 0 && rate(core) >= PASS
}

/** Livello di un'abilità: più alto livello consecutivo superato. */
export function skillLevel(answers: DiagAnswer[], skill: Skill): SkillResult {
  const mine = answers.filter((a) => a.skill === skill)
  if (!mine.length) return { level: 'PreA1', score: 0, total: 0, tested: false }
  let level: Level = 'PreA1'
  for (const l of DIAG_LEVELS) {
    const block = mine.filter((a) => a.level === l)
    if (!block.length) break
    if (rate(block) >= PASS) level = l
    else break
  }
  return { level, score: mine.filter((a) => a.correct).length, total: mine.length, tested: true }
}

/** Stima della scrittura (indicativa): lunghezza adeguata e densità di errori rilevati dalle regole. */
export function writingLevel(w: DiagWriting | null | undefined): SkillResult {
  if (!w || w.skipped || w.words === 0) return { level: 'PreA1', score: 0, total: 0, tested: false, note: 'Non svolto' }
  const density = (w.errors / Math.max(1, w.words)) * 100 // errori ogni 100 parole
  const longEnough = w.words >= w.minWords * 0.8
  const i = levelIdx(w.level)
  let level: Level
  if (longEnough && density <= 6) level = w.level
  else if (longEnough && density <= 12) level = idxLevel(i - 1)
  else level = idxLevel(i - 1 - (density > 12 ? 1 : 0))
  if (levelIdx(level) < levelIdx('PreA1')) level = 'PreA1'
  return {
    level, score: Math.max(0, Math.round(100 - density * 5)), total: 100, tested: true,
    note: `Stima indicativa: ${w.words} parole, circa ${Math.round(density)} errori rilevati ogni 100 parole. Il correttore automatico non vede tutti gli errori.`,
  }
}

/** Stima del parlato: lettura ad alta voce riconosciuta + autovalutazione (si prende il valore più prudente). */
export function speakingLevel(s: DiagSpeaking | null | undefined): SkillResult {
  if (!s || s.skipped) return { level: 'PreA1', score: 0, total: 0, tested: false, note: 'Non svolto' }
  let read: Level | null = null
  const entries = DIAG_LEVELS.filter((l) => s.readPct[l] !== undefined)
  if (entries.length) {
    read = 'PreA1'
    for (const l of DIAG_LEVELS) {
      const v = s.readPct[l]
      if (v === undefined) break
      if (v >= 70) read = l
      else break
    }
  }
  const candidates = [read, s.selfLevel].filter((x): x is Level => !!x)
  if (!candidates.length) return { level: 'PreA1', score: 0, total: 0, tested: false, note: 'Non svolto' }
  const level = candidates.reduce((a, b) => (levelIdx(a) <= levelIdx(b) ? a : b))
  const parts = [read ? `lettura ad alta voce riconosciuta fino a ${read}` : null, s.selfLevel ? `autovalutazione ${s.selfLevel}` : null].filter(Boolean)
  return { level, score: 0, total: 0, tested: true, note: `Stima indicativa (${parts.join(', ')}). Il riconoscimento vocale non misura scientificamente la pronuncia.` }
}

export function computeDiagnostic(input: DiagInput, now = Date.now()): DiagnosticResult {
  const { answers } = input
  const skills = {
    grammar: skillLevel(answers, 'grammar'),
    vocabulary: skillLevel(answers, 'vocabulary'),
    reading: skillLevel(answers, 'reading'),
    listening: skillLevel(answers, 'listening'),
    writing: writingLevel(input.writing),
    speaking: speakingLevel(input.speaking),
  } as Record<Skill, SkillResult>

  const reasoning: string[] = []
  const core: Skill[] = ['grammar', 'vocabulary', 'reading', 'listening']
  const tested = core.filter((k) => skills[k].tested)
  let overallIdx = 0
  if (tested.length) {
    const sorted = tested.map((k) => levelIdx(skills[k].level)).sort((a, b) => a - b)
    overallIdx = sorted[Math.floor((sorted.length - 1) / 2)] // mediana bassa
    reasoning.push(`Livelli per abilità: ${core.map((k) => `${k} ${skills[k].tested ? skills[k].level : 'n.d.'}`).join(', ')}. Si prende la mediana "prudente": ${idxLevel(overallIdx)}.`)
    const receptive = (['reading', 'listening'] as Skill[]).filter((k) => skills[k].tested).map((k) => levelIdx(skills[k].level))
    if (receptive.length) {
      const cap = Math.min(...receptive) + 1
      if (overallIdx > cap) {
        overallIdx = cap
        reasoning.push(`Limite applicato: la comprensione (lettura/ascolto) è più bassa, quindi il livello complessivo non può superare ${idxLevel(cap)}.`)
      }
    }
    const g = levelIdx(skills.grammar.level)
    if (g > overallIdx) reasoning.push('La grammatica è più avanti delle altre abilità: il livello complessivo non si basa solo sulla grammatica.')
  } else {
    reasoning.push('Nessuna abilità testata: livello non determinabile, impostato a Pre-A1.')
  }
  if (input.stoppedAt) reasoning.push(`Il test si è fermato al blocco ${input.stoppedAt} perché i risultati di grammatica e lessico erano sotto il 60% (regola di arresto).`)
  for (const k of ['writing', 'speaking'] as Skill[]) if (skills[k].tested && skills[k].note) reasoning.push(`${k === 'writing' ? 'Scrittura' : 'Parlato'}: ${skills[k].note}`)
  reasoning.push('Questa è una stima per orientare lo studio, non una certificazione né una previsione del voto d\'esame.')

  const topicScores: DiagnosticResult['topicScores'] = {}
  for (const a of answers) {
    if (!a.topic) continue
    const t = (topicScores[a.topic] ??= { c: 0, t: 0 })
    t.t++
    if (a.correct) t.c++
  }
  const wrongTopics = Object.entries(topicScores).filter(([, v]) => v.c < v.t).map(([k]) => k)

  return { date: now, overall: idxLevel(overallIdx), skills, topicScores, wrongTopics, reasoning }
}

/** Consiglio (onesto) sulla certificazione più adatta. */
export function examAdvice(overall: Level, daysLeft: number | null): { suggested: 'A2' | 'B1' | 'B2'; text: string } {
  const i = levelIdx(overall)
  const days = daysLeft ?? 30
  if (i <= levelIdx('A1')) {
    return { suggested: 'A2', text: `Con un livello stimato ${overall}, l'obiettivo più realistico a breve è A2 Key. Puntare a B1 in ${days} giorni è molto ambizioso: è possibile migliorare molto, ma nessuna piattaforma può garantire il risultato.` }
  }
  if (i === levelIdx('A2')) {
    return { suggested: days >= 21 ? 'B1' : 'A2', text: days >= 21 ? `Livello stimato A2: B1 Preliminary è un obiettivo sfidante ma sensato se studi con costanza. Concentrati su present perfect, past tenses, connettivi e sulle parti d'esame.` : `Livello stimato A2 con pochi giorni a disposizione: A2 Key è l'obiettivo più sicuro; B1 richiede di colmare diverse lacune.` }
  }
  if (i === levelIdx('B1')) {
    return { suggested: days >= 45 ? 'B2' : 'B1', text: days >= 45 ? 'Livello stimato B1: B1 Preliminary è alla tua portata; B2 First è possibile se hai tempo per lavorare su Use of English e Writing.' : 'Livello stimato B1: B1 Preliminary è l\'obiettivo adatto ai tempi che hai.' }
  }
  return { suggested: 'B2', text: 'Livello stimato B2: B2 First è l\'obiettivo adatto. Lavora su word formation, key word transformations e writing.' }
}
