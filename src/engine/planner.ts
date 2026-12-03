import type { Skill } from '../types/content'
import type { StudyMode } from '../store/types'
import { MOCK_EXAMS } from '../content/exams'
import { OFFICIAL_TESTS } from '../content/official'
import { dayKey } from './srs'
import { SKILL_IT, SKILL_LINK, daysLeft, dueCounts, targetExam, topicPriorities, weakestSkills, type StateView } from './recommender'

/**
 * PIANO DI STUDIO GIORNALIERO.
 * Il tempo disponibile viene diviso in blocchi secondo la modalità scelta; i contenuti di ogni blocco
 * vengono scelti dal sistema di raccomandazione (lacune e argomenti ad alto impatto per l'esame).
 * Ordine: ripasso (attiva la memoria) → grammatica nuova → abilità → pratica d'esame → lessico.
 */

export interface PlanTask { id: string; kind: 'review' | 'grammar' | 'vocab' | 'skill' | 'exam'; title: string; detail: string; minutes: number; link: string; why: string }
export interface DailyPlan { day: string; mode: StudyMode; minutes: number; daysLeft: number | null; tasks: PlanTask[]; advice: string[] }

export const MODE_INFO: Record<StudyMode, { label: string; desc: string; split: Record<PlanTask['kind'], number> }> = {
  emergency: { label: 'Emergenza', desc: 'Pochi giorni all\'esame: solo argomenti ad alto impatto, molte prove nel formato d\'esame.', split: { review: 0.1, grammar: 0.3, skill: 0.3, exam: 0.25, vocab: 0.05 } },
  intensive: { label: 'Intensiva', desc: 'Costruzione rapida delle basi e delle abilità, con pratica d\'esame regolare.', split: { review: 0.15, grammar: 0.35, skill: 0.25, exam: 0.1, vocab: 0.15 } },
  review: { label: 'Ripasso generale', desc: 'Consolidamento: ripasso dilazionato, errori, lessico e abilità.', split: { review: 0.3, grammar: 0.15, skill: 0.25, exam: 0.1, vocab: 0.2 } },
}

const hash = (s: string) => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return Math.abs(h) }

export function buildDailyPlan(s: StateView, now = Date.now()): DailyPlan {
  const day = dayKey(now)
  const mode: StudyMode = s.profile?.mode ?? 'intensive'
  const total = Math.max(10, s.profile?.minutesPerDay ?? 45)
  const left = daysLeft(s.profile?.examDate, now)
  const target = targetExam(s)
  const split = MODE_INFO[mode].split
  const due = dueCounts(s, now)
  const tasks: PlanTask[] = []
  const alloc = (k: PlanTask['kind']) => Math.max(5, Math.round((total * split[k]) / 5) * 5)

  // 1. ripasso
  const rev = alloc('review')
  if (due.errorsDue || due.cardsDue || due.topicsDue.length) {
    const parts = [due.errorsDue ? `${due.errorsDue} errori` : '', due.cardsDue ? `${due.cardsDue} flashcard` : '', due.topicsDue.length ? `${due.topicsDue.length} argomenti` : ''].filter(Boolean)
    tasks.push({ id: `${day}:review`, kind: 'review', title: 'Ripasso dilazionato', detail: `In scadenza oggi: ${parts.join(', ')}`, minutes: rev, link: due.errorsDue ? '/errors?due=1' : due.cardsDue ? '/vocabulary?mode=review' : `/grammar?topic=${due.topicsDue[0]}`, why: 'Ripassare quando stai per dimenticare fissa i contenuti nella memoria a lungo termine.' })
  } else {
    tasks.push({ id: `${day}:review`, kind: 'review', title: 'Richiamo attivo', detail: 'Nessun ripasso in scadenza: fai un quiz misto sugli argomenti già studiati', minutes: Math.min(rev, 10), link: '/grammar?mode=mixed', why: 'Il richiamo attivo (provare a ricordare) è più efficace della rilettura.' })
  }

  // 2. grammatica: argomenti con priorità più alta
  let gram = alloc('grammar')
  const prio = topicPriorities(s, now)
  for (const p of prio) {
    if (gram < 5) break
    const m = Math.min(gram, Math.max(10, Math.round(p.lesson.minutes / 5) * 5))
    tasks.push({ id: `${day}:lesson:${p.lesson.id}`, kind: 'grammar', title: `${p.lesson.titleIt} (${p.lesson.level})`, detail: 'Spiegazione → esempi → esercizi guidati e autonomi → verifica finale', minutes: m, link: `/lesson/${p.lesson.id}`, why: p.reasons.slice(0, 3).join(' · ') })
    gram -= m
  }

  // 3. abilità: la più debole, alternata con le abilità di focus
  const weak = weakestSkills(s, 4).map((w) => w.skill).filter((k) => k !== 'grammar' && k !== 'vocabulary')
  const focus = (s.profile?.focus ?? []).filter((k) => k !== 'grammar' && k !== 'vocabulary')
  const pool: Skill[] = Array.from(new Set([...weak, ...focus])) as Skill[]
  const skillOrder: Skill[] = pool.length ? pool : ['reading', 'listening', 'writing', 'speaking']
  const sk = skillOrder[hash(day) % Math.min(2, skillOrder.length)]
  tasks.push({ id: `${day}:skill:${sk}`, kind: 'skill', title: `Allenamento: ${SKILL_IT[sk]}`, detail: skillDetail(sk, target), minutes: alloc('skill'), link: SKILL_LINK[sk], why: (weak as Skill[]).includes(sk) ? 'È tra le tue abilità più deboli.' : 'È un\'abilità su cui hai chiesto di concentrarti.' })

  // 4. pratica d'esame: una parte diversa ogni giorno
  const mock = MOCK_EXAMS.find((m) => m.exam === target)
  if (mock) {
    const allParts = mock.papers.flatMap((p) => p.parts.filter((pt) => !pt.open).map((pt) => ({ p, pt })))
    const official = target === 'B1' ? OFFICIAL_TESTS : []
    const useOfficial = official.length > 0 && hash(day + 'o') % 2 === 0
    if (useOfficial) {
      const t = official[hash(day) % official.length]
      tasks.push({ id: `${day}:exam:${t.id}`, kind: 'exam', title: `Test ufficiale: ${t.title}`, detail: 'Svolgi una o due parti dal PDF originale e correggi con il foglio risposte', minutes: alloc('exam'), link: `/official/${t.id}`, why: 'Allenarsi su materiale ufficiale abitua al formato e ai tempi reali.' })
    } else {
      const x = allParts[hash(day) % allParts.length]
      tasks.push({ id: `${day}:exam:${mock.id}:${x.p.id}:${x.pt.id}`, kind: 'exam', title: `${mock.title.split(' – ')[0]}: ${x.p.title} ${x.pt.title}`, detail: x.pt.task, minutes: alloc('exam'), link: `/exams/${mock.id}?paper=${x.p.id}&part=${x.pt.id}`, why: 'Pratica nel formato d\'esame (simulazione originale).' })
    }
  }

  // 5. lessico nuovo
  tasks.push({ id: `${day}:vocab`, kind: 'vocab', title: 'Lessico nuovo', detail: `${Math.max(5, alloc('vocab') * 2)} parole nuove con flashcard e pronuncia`, minutes: alloc('vocab'), link: '/vocabulary?mode=new', why: 'Poche parole al giorno, ripassate con la ripetizione dilazionata.' })

  // adatta la somma al tempo disponibile (riduce prima lessico ed esame)
  let sum = tasks.reduce((a, t) => a + t.minutes, 0)
  for (const k of ['vocab', 'exam', 'skill', 'grammar'] as PlanTask['kind'][]) {
    for (const t of tasks.filter((x) => x.kind === k)) {
      while (sum > total && t.minutes > 5) { t.minutes -= 5; sum -= 5 }
    }
  }
  const tasksFinal = tasks.filter((t) => t.minutes > 0)

  const advice: string[] = []
  if (left !== null && left <= 7 && mode !== 'emergency') advice.push('Mancano meno di 7 giorni: valuta la modalità Emergenza nel profilo.')
  if (left !== null && left <= 2) advice.push('Negli ultimi giorni privilegia simulazioni brevi e ripasso degli errori; dormi bene prima dell\'esame.')
  if (!s.diagnostic) advice.push('Fai il test diagnostico: il piano diventerà personalizzato sulle tue lacune.')
  if (due.openErrors > 20) advice.push(`Hai ${due.openErrors} errori aperti: dedica qualche minuto al Quaderno degli errori.`)

  return { day, mode, minutes: total, daysLeft: left, tasks: tasksFinal, advice }
}

function skillDetail(k: Skill, target: string): string {
  switch (k) {
    case 'listening': return `Un ascolto di livello ${target}: prima senza testo, poi con trascrizione`
    case 'reading': return `Un testo di livello ${target} con domande e glossario`
    case 'writing': return 'Un compito di scrittura con correzione automatica e modello'
    case 'speaking': return 'Ripetizione, lettura ad alta voce o domanda d\'esame con registrazione'
    default: return ''
  }
}

/** Strategia complessiva fino all'esame, spiegata in italiano. */
export function strategySummary(mode: StudyMode, left: number | null, target: string): string[] {
  const out: string[] = [MODE_INFO[mode].desc]
  if (left === null) { out.push('Imposta la data dell\'esame nel profilo per vedere i giorni rimanenti.'); return out }
  if (left <= 3) out.push(`Ultimi ${left} giorni: simulazioni parziali cronometrate, ripasso degli errori, frasi utili per Writing e Speaking.`)
  else if (left <= 14) out.push(`Prime giornate: colmare le lacune più gravi (argomenti ad alto peso per ${target}). Poi: almeno una parte d'esame al giorno. Ultimi 3 giorni: simulazioni e ripasso.`)
  else out.push(`Prima metà: costruisci le basi (moduli 1–${target === 'A2' ? 2 : target === 'B1' ? 3 : 4}). Seconda metà: aumenta la pratica d'esame. Ultima settimana: simulazioni complete.`)
  return out
}
