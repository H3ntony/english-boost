import { describe, expect, it } from 'vitest'
import type { Exercise, ExamPaper } from '../src/types/content'
import { LESSONS, LESSON_BY_ID, MODULES } from '../src/content/lessons'
import { ALL_WORDS, VOCAB } from '../src/content/vocab'
import { LISTENING } from '../src/content/listening'
import { READING } from '../src/content/reading'
import { WRITING } from '../src/content/writing'
import { SPEAKING } from '../src/content/speaking'
import { PRO_UNITS } from '../src/content/professional'
import { DIAG_ITEMS, DIAG_LISTENING, DIAG_READING } from '../src/content/diagnostic'
import { MOCK_BY_ID, MOCK_EXAMS, EXAM_INFO } from '../src/content/exams'
import { OFFICIAL_TESTS } from '../src/content/official'
import { BOOKS, LESSON_BOOK_REFS } from '../src/content/books'
import { checkExercise, correctAnswerText } from '../src/engine/answer'
import { countWords } from '../src/engine/writing'
import fs from 'node:fs'
import path from 'node:path'

/** Tutti gli esercizi della piattaforma con un'etichetta per i messaggi di errore. */
const ALL_EX: [string, Exercise][] = [
  ...LESSONS.flatMap((l) => (['guided', 'practice', 'test'] as const).flatMap((sec) => l[sec].map((e, i) => [`${l.id}/${sec}/${i}`, e] as [string, Exercise]))),
  ...LISTENING.flatMap((x) => x.questions.map((e, i) => [`${x.id}/q${i}`, e] as [string, Exercise])),
  ...READING.flatMap((x) => x.questions.map((e, i) => [`${x.id}/q${i}`, e] as [string, Exercise])),
  ...PRO_UNITS.flatMap((u) => u.exercises.map((e, i) => [`${u.id}/${i}`, e] as [string, Exercise])),
  ...DIAG_ITEMS.map((d, i) => [`diag/${i}`, d.ex] as [string, Exercise]),
  ...DIAG_READING.flatMap((d) => d.questions.map((e, i) => [`diagR/${d.level}/${i}`, e] as [string, Exercise])),
  ...DIAG_LISTENING.flatMap((d) => d.questions.map((e, i) => [`diagL/${d.level}/${i}`, e] as [string, Exercise])),
]

describe('integrità degli esercizi', () => {
  it(`ogni esercizio è ben formato (${ALL_EX.length} esercizi)`, () => {
    const problems: string[] = []
    for (const [id, e] of ALL_EX) {
      if (!e.ex?.trim()) problems.push(`${id}: manca la spiegazione`)
      switch (e.k) {
        case 'mcq':
          if (e.o.length < 2 || e.a < 0 || e.a >= e.o.length) problems.push(`${id}: indice risposta fuori range`)
          if (new Set(e.o.map((o) => o.trim().toLowerCase())).size !== e.o.length) problems.push(`${id}: opzioni duplicate`)
          break
        case 'gap': case 'wf':
          if ((e.q.match(/___/g) ?? []).length !== 1) problems.push(`${id}: il testo deve contenere esattamente un ___`)
          if (!e.a.length || e.a.some((a) => !a.trim())) problems.push(`${id}: risposte vuote`)
          break
        case 'kwt':
          if (!e.s.includes('___')) problems.push(`${id}: la frase KWT non contiene ___`)
          for (const a of e.a) {
            const n = a.trim().replace(/n't\b/g, ' not').split(/\s+/).length
            if (n < 2 || n > 5) problems.push(`${id}: risposta KWT "${a}" non ha 2–5 parole`)
            if (!a.toLowerCase().includes(e.key.toLowerCase())) problems.push(`${id}: la risposta "${a}" non usa la parola chiave ${e.key}`)
          }
          break
        default:
          if (!e.a.length || e.a.some((a) => !a.trim())) problems.push(`${id}: risposte vuote`)
      }
    }
    expect(problems).toEqual([])
  })

  it('la risposta corretta dichiarata viene accettata dal correttore', () => {
    const bad: string[] = []
    for (const [id, e] of ALL_EX) {
      const given = e.k === 'mcq' ? String(e.a) : e.a[0]
      if (checkExercise(e, given).verdict !== 'correct') bad.push(`${id}: ${correctAnswerText(e)}`)
    }
    expect(bad).toEqual([])
  })

  it('la risposta corretta non è sempre nella stessa posizione (nessuna posizione > 45% nelle domande a 3 opzioni)', () => {
    const three = ALL_EX.filter(([, e]) => e.k === 'mcq' && e.o.length === 3).map(([, e]) => (e as { a: number }).a)
    for (const pos of [0, 1, 2]) expect(three.filter((a) => a === pos).length / three.length).toBeLessThan(0.45)
    for (const m of MOCK_EXAMS) {
      const all = m.papers.flatMap((p) => p.parts.filter((x) => !x.open).flatMap((x) => x.questions)).filter((q) => typeof q.a === 'number' && (q.o?.length ?? 0) === 3)
      for (const pos of [0, 1, 2]) expect(all.filter((q) => q.a === pos).length / all.length, `${m.id} posizione ${pos}`).toBeLessThan(0.55)
    }
  })

  it('negli abbinamenti le risposte non seguono l\'ordine delle opzioni', () => {
    for (const m of MOCK_EXAMS) for (const p of m.papers) for (const pt of p.parts) {
      const qs = pt.questions.filter((q) => typeof q.a === 'number' && (q.o?.length ?? 0) >= 5)
      if (qs.length < 3) continue
      const seq = qs.map((q) => q.a as number)
      const ascending = seq.every((a, i) => i === 0 || a > seq[i - 1])
      expect(ascending, `${m.id}/${p.id}/${pt.id}: ${seq.join(',')}`).toBe(false)
    }
  })

  it('gli id degli esercizi sono unici', () => {
    const ids = ALL_EX.map(([, e]) => e.id).filter(Boolean)
    expect(new Set(ids).size).toBe(ids.length)
  })
})

describe('lezioni', () => {
  it('ogni lezione ha tutte le fasi richieste (spiegazione → verifica)', () => {
    const bad: string[] = []
    for (const l of LESSONS) {
      for (const k of ['explain', 'rules', 'examples', 'breakdown', 'errors', 'guided', 'practice', 'test'] as const) if (!l[k].length) bad.push(`${l.id}: ${k} vuoto`)
      if (l.test.length < 4) bad.push(`${l.id}: verifica finale troppo corta`)
      for (const p of l.prereq ?? []) if (!LESSON_BY_ID[p]) bad.push(`${l.id}: prerequisito inesistente ${p}`)
    }
    expect(bad).toEqual([])
  })
  it('id unici e moduli 1–4 tutti presenti', () => {
    expect(new Set(LESSONS.map((l) => l.id)).size).toBe(LESSONS.length)
    for (const m of MODULES) expect(LESSONS.some((l) => l.module === m.n)).toBe(true)
  })
  it('i riferimenti ai libri puntano a file esistenti della cartella Materiale', () => {
    const files = new Set<string>(Object.values(BOOKS))
    for (const refs of Object.values(LESSON_BOOK_REFS)) for (const r of refs) expect(files.has(r.file)).toBe(true)
    const dir = path.resolve(__dirname, '..', '..', 'Materiale')
    if (fs.existsSync(dir)) for (const f of files) expect(fs.existsSync(path.join(dir, f)), f).toBe(true)
  })
})

describe('vocabolario, ascolti, letture, scrittura, parlato', () => {
  it('parole complete e id unici', () => {
    expect(new Set(ALL_WORDS.map((w) => w.id)).size).toBe(ALL_WORDS.length)
    for (const w of ALL_WORDS) expect(w.en && w.it && w.ex && w.exIt, w.id).toBeTruthy()
    expect(VOCAB.some((c) => c.technical)).toBe(true)
  })
  it('ogni ascolto ha trascrizione, traduzione e parole difficili', () => {
    for (const l of LISTENING) {
      expect(l.lines.length, l.id).toBeGreaterThan(0)
      expect(l.it.length, l.id).toBeGreaterThan(0)
      expect(l.questions.length, l.id).toBeGreaterThan(0)
    }
  })
  it('ogni lettura ha traduzione e domande', () => {
    for (const r of READING) { expect(r.it.length, r.id).toBeGreaterThan(0); expect(r.questions.length, r.id).toBeGreaterThan(0) }
    expect(new Set(READING.map((r) => r.type)).size).toBeGreaterThanOrEqual(6)
  })
  it('i testi modello di scrittura rispettano i limiti di parole del compito (±15%)', () => {
    const bad: string[] = []
    for (const w of WRITING) {
      const n = countWords(w.model)
      if (n < w.minWords * 0.85) bad.push(`${w.id}: ${n} < ${w.minWords}`)
      if (w.maxWords && n > w.maxWords * 1.15) bad.push(`${w.id}: ${n} > ${w.maxWords}`)
    }
    expect(bad).toEqual([])
  })
  it('i compiti di parlato hanno istruzioni e un testo atteso o un modello', () => {
    for (const s of SPEAKING) {
      expect(s.instructionIt, s.id).toBeTruthy()
      expect(!!(s.expected || s.modelAnswer || s.turns?.length), s.id).toBe(true)
    }
  })
})

const autoCount = (p: ExamPaper) => p.parts.filter((x) => !x.open).reduce((a, x) => a + x.questions.length, 0)

describe('simulazioni: struttura conforme al formato ufficiale', () => {
  it('A2 Key: Reading 30 domande + 2 writing, Listening 25 (5 parti), Speaking 2 parti', () => {
    const m = MOCK_BY_ID['a2-mock-1']
    const rw = m.papers.find((p) => p.id === 'rw')!
    expect(rw.parts).toHaveLength(7)
    expect(autoCount(rw)).toBe(30)
    expect(rw.minutes).toBe(60)
    const l = m.papers.find((p) => p.id === 'l')!
    expect(l.parts).toHaveLength(5)
    expect(autoCount(l)).toBe(25)
    expect(m.papers.find((p) => p.id === 's')!.parts).toHaveLength(2)
  })
  it('B1 Preliminary: Reading 32 (6 parti), Writing 2 parti, Listening 25 (4 parti), Speaking 4 parti', () => {
    const m = MOCK_BY_ID['b1-mock-1']
    const r = m.papers.find((p) => p.id === 'r')!
    expect(r.parts).toHaveLength(6)
    expect(autoCount(r)).toBe(32)
    expect(r.minutes).toBe(45)
    expect(m.papers.find((p) => p.id === 'w')!.parts).toHaveLength(2)
    const l = m.papers.find((p) => p.id === 'l')!
    expect(l.parts).toHaveLength(4)
    expect(autoCount(l)).toBe(25)
    expect(m.papers.find((p) => p.id === 's')!.parts).toHaveLength(4)
  })
  it('B2 First: Reading & Use of English 52 (7 parti, 75 min), Writing 2 parti, Listening 30 (4 parti), Speaking 4 parti', () => {
    const m = MOCK_BY_ID['b2-mock-1']
    const rue = m.papers.find((p) => p.id === 'rue')!
    expect(rue.parts).toHaveLength(7)
    expect(autoCount(rue)).toBe(52)
    expect(rue.minutes).toBe(75)
    expect(m.papers.find((p) => p.id === 'w')!.parts).toHaveLength(2)
    const l = m.papers.find((p) => p.id === 'l')!
    expect(l.parts).toHaveLength(4)
    expect(autoCount(l)).toBe(30)
    expect(m.papers.find((p) => p.id === 's')!.parts).toHaveLength(4)
  })
  it('domande numerate senza buchi, risposte valide, audio presente nel listening', () => {
    const bad: string[] = []
    for (const m of MOCK_EXAMS) for (const p of m.papers) {
      const qs = p.parts.filter((x) => !x.open).flatMap((x) => x.questions)
      qs.forEach((q, i) => { if (q.n !== i + 1) bad.push(`${m.id}/${p.id}: domanda ${q.n} in posizione ${i + 1}`) })
      for (const part of p.parts) {
        if (p.id === 'l' && !part.audio?.length) bad.push(`${m.id}/${p.id}/${part.id}: manca l'audio`)
        for (const q of part.open ? [] : part.questions) {
          if (typeof q.a === 'number') { if (!q.o || q.a < 0 || q.a >= q.o.length) bad.push(`${m.id}/${p.id}/${q.n}: indice fuori range`) }
          else if (!q.a.length) bad.push(`${m.id}/${p.id}/${q.n}: nessuna risposta`)
        }
      }
    }
    expect(bad).toEqual([])
  })
  it('B2: KWT valgono 2 punti con risposte di 2–5 parole', () => {
    const p4 = MOCK_BY_ID['b2-mock-1'].papers[0].parts.find((x) => x.id === 'p4')!
    for (const q of p4.questions) {
      expect(q.marks).toBe(2)
      for (const a of q.a as string[]) { const n = a.replace(/n't\b/g, ' not').split(/\s+/).length; expect(n >= 2 && n <= 5, a).toBe(true) }
    }
  })
  it('ogni esame ha fonti ufficiali cambridgeenglish.org', () => {
    for (const e of Object.values(EXAM_INFO)) {
      expect(e.sources.length).toBeGreaterThan(0)
      for (const s of e.sources) expect(s.url).toMatch(/^https:\/\/www\.cambridgeenglish\.org\//)
    }
  })
})

describe('test ufficiali B1 (Answer Key)', () => {
  it('4 test, ognuno con 32 risposte di Reading e 25 di Listening', () => {
    expect(OFFICIAL_TESTS).toHaveLength(4)
    for (const t of OFFICIAL_TESTS) {
      const count = (paper: string) => t.parts.filter((p) => p.paper === paper).reduce((a, p) => a + p.questions.length, 0)
      expect(count('Reading'), t.id).toBe(32)
      expect(count('Listening'), t.id).toBe(25)
      expect(t.parts.filter((p) => p.paper === 'Writing')).toHaveLength(2)
    }
  })
  it('le risposte a scelta sono tra le opzioni e la numerazione è continua', () => {
    for (const t of OFFICIAL_TESTS) for (const paper of ['Reading', 'Listening']) {
      const qs = t.parts.filter((p) => p.paper === paper).flatMap((p) => p.questions)
      qs.forEach((q, i) => {
        expect(q.n, `${t.id} ${paper}`).toBe(i + 1)
        if (q.options) expect(q.options, `${t.id} ${paper} ${q.n}`).toContain(q.a[0])
        expect(q.a.length).toBeGreaterThan(0)
      })
    }
  })
})
