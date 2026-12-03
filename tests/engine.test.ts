import { describe, expect, it } from 'vitest'
import { checkExercise, checkText, normalize, variants, wordDiff } from '../src/engine/answer'
import { DAY, LEITNER_DAYS, isDifficult, isLearned, leitnerNext, newCard, reviewCard, startOfDay } from '../src/engine/srs'
import { computeDiagnostic, examAdvice, shouldContinue, skillLevel, speakingLevel, writingLevel, type DiagAnswer, type DL } from '../src/engine/diagnostic'
import { gradeAttempt, gradeQuestion, paperSeconds, partsOf, qKey } from '../src/engine/exam'
import { buildDailyPlan, MODE_INFO } from '../src/engine/planner'
import { daysLeft, readiness, recommendations, topicPriorities, type StateView } from '../src/engine/recommender'
import { compareSpeech, keywordsUsed } from '../src/engine/speech'
import { MOCK_BY_ID } from '../src/content/exams'
import { initialState } from '../src/store'
import type { ExamAttempt } from '../src/store/types'
import type { Skill } from '../src/types/content'

const NOW = new Date('2026-12-02T10:00:00').getTime()

describe('correzione delle risposte', () => {
  it('normalizza maiuscole, apostrofi tipografici, punteggiatura e contrazioni', () => {
    expect(normalize('  I’m   HERE. ')).toBe('i am here')
    expect(normalize("They don't know!")).toBe('they do not know')
    expect(normalize("I won't go")).toBe('i will not go')
    expect(normalize("can't")).toBe('cannot')
  })
  it("'s e 'd ambigui generano entrambe le varianti", () => {
    expect(variants("she's gone")).toEqual(expect.arrayContaining(['she is gone', 'she has gone']))
    expect(variants("I'd go")).toEqual(expect.arrayContaining(['i would go', 'i had go']))
  })
  it('accetta forma contratta ed estesa', () => {
    expect(checkText('He has not finished', ["He hasn't finished"]).verdict).toBe('correct')
    expect(checkText("She's been to London", ['She has been to London']).verdict).toBe('correct')
  })
  it('segnala un refuso in una parola lunga ma rifiuta una parola diversa', () => {
    expect(checkText('I have finised', ['I have finished']).verdict).toBe('typo')
    expect(checkText('I have started', ['I have finished']).verdict).toBe('wrong')
    expect(checkText('', ['anything']).verdict).toBe('wrong')
  })
  it('nei completamenti (gap) il refuso conta come errore', () => {
    expect(checkExercise({ k: 'gap', q: 'I ___ there.', a: ['lived'], ex: '' }, 'livd').verdict).toBe('wrong')
    expect(checkExercise({ k: 'gap', q: 'I ___ there.', a: ['lived'], ex: '' }, 'Lived').verdict).toBe('correct')
  })
  it('scelta multipla confronta l\'indice', () => {
    const ex = { k: 'mcq' as const, q: 'x', o: ['a', 'b', 'c'], a: 2, ex: '' }
    expect(checkExercise(ex, '2').verdict).toBe('correct')
    expect(checkExercise(ex, '1').verdict).toBe('wrong')
  })
  it('wordDiff individua parole mancanti ed extra', () => {
    const d = wordDiff('I go to school', 'I went to school')
    expect(d.filter((x) => x.status === 'extra').map((x) => x.w)).toEqual(['go'])
    expect(d.filter((x) => x.status === 'missing').map((x) => x.w)).toEqual(['went'])
  })
})

describe('ripetizione dilazionata', () => {
  it('SM-2: risposta corretta allunga l\'intervallo, errore lo azzera', () => {
    let c = newCard(NOW)
    c = reviewCard(c, 2, NOW)
    expect(c.interval).toBe(1)
    expect(c.due).toBe(startOfDay(NOW) + DAY)
    c = reviewCard(c, 2, NOW)
    expect(c.interval).toBe(3)
    c = reviewCard(c, 2, NOW)
    expect(c.interval).toBeGreaterThan(3)
    expect(isLearned(c)).toBe(true)
    const lapsed = reviewCard(c, 0, NOW)
    expect(lapsed.reps).toBe(0)
    expect(lapsed.lapses).toBe(1)
    expect(lapsed.due).toBe(NOW + 10 * 60 * 1000)
    expect(lapsed.ease).toBeLessThan(c.ease)
  })
  it('una parola dimenticata due volte è "difficile"', () => {
    let c = newCard(NOW)
    c = reviewCard(c, 0, NOW)
    c = reviewCard(c, 0, NOW)
    expect(isDifficult(c)).toBe(true)
  })
  it('intervallo massimo 30 giorni', () => {
    let c = newCard(NOW)
    for (let i = 0; i < 20; i++) c = reviewCard(c, 3, NOW)
    expect(c.interval).toBe(30)
  })
  it('Leitner: successo sale di scatola, errore torna a 0 entro 5 minuti', () => {
    expect(leitnerNext(0, true, NOW)).toEqual({ box: 1, due: startOfDay(NOW) + LEITNER_DAYS[1] * DAY })
    expect(leitnerNext(5, true, NOW).box).toBe(5)
    expect(leitnerNext(3, false, NOW)).toEqual({ box: 0, due: NOW + 5 * 60 * 1000 })
  })
})

const block = (level: DL, skill: Skill, ok: number, tot: number, topic?: string): DiagAnswer[] =>
  Array.from({ length: tot }, (_, i) => ({ level, skill, correct: i < ok, topic }))

describe('test diagnostico', () => {
  it('regola di arresto: si continua solo con grammatica+lessico ≥ 60%', () => {
    expect(shouldContinue([...block('A1', 'grammar', 6, 10), ...block('A1', 'reading', 0, 3)])).toBe(true)
    expect(shouldContinue(block('A2', 'grammar', 5, 10))).toBe(false)
    expect(shouldContinue([])).toBe(false)
  })
  it('livello di abilità = più alto livello CONSECUTIVO superato', () => {
    const a = [...block('A1', 'grammar', 5, 5), ...block('A2', 'grammar', 2, 5), ...block('B1', 'grammar', 5, 5)]
    expect(skillLevel(a, 'grammar').level).toBe('A1')
    expect(skillLevel(a, 'reading').tested).toBe(false)
  })
  it('non assegna B2 sulla base della sola grammatica (limite di lettura/ascolto)', () => {
    const answers = [
      ...(['A1', 'A2', 'B1', 'B2'] as DL[]).flatMap((l) => [...block(l, 'grammar', 5, 5), ...block(l, 'vocabulary', 5, 5)]),
      ...block('A1', 'reading', 3, 3), ...block('A2', 'reading', 0, 3),
      ...block('A1', 'listening', 3, 3), ...block('A2', 'listening', 0, 3),
    ]
    const r = computeDiagnostic({ answers, stoppedAt: null }, NOW)
    expect(r.skills.grammar.level).toBe('B2')
    expect(r.skills.reading.level).toBe('A1')
    // livelli B2, B2, A1, A1 → mediana bassa A1 (e comunque mai oltre lettura/ascolto + 1)
    expect(r.overall).toBe('A1')
    expect(r.reasoning.join(' ')).toMatch(/non si basa solo sulla grammatica/)
  })
  it('profilo principiante: livello basso e argomenti sbagliati registrati', () => {
    const answers = [...block('A1', 'grammar', 2, 6, 'present-simple'), ...block('A1', 'vocabulary', 3, 6), ...block('A1', 'reading', 1, 3), ...block('A1', 'listening', 1, 3)]
    const r = computeDiagnostic({ answers, stoppedAt: 'A1' }, NOW)
    expect(r.overall).toBe('PreA1')
    expect(r.wrongTopics).toContain('present-simple')
    expect(r.topicScores['present-simple']).toEqual({ c: 2, t: 6 })
  })
  it('scrittura e parlato: stime indicative e prudenti', () => {
    expect(writingLevel({ level: 'B1', words: 100, minWords: 100, errors: 4 }).level).toBe('B1')
    expect(writingLevel({ level: 'B1', words: 100, minWords: 100, errors: 10 }).level).toBe('A2')
    expect(writingLevel({ level: 'B1', words: 30, minWords: 100, errors: 0 }).level).toBe('A2')
    expect(writingLevel(null).tested).toBe(false)
    expect(speakingLevel({ readPct: { A1: 90, A2: 80, B1: 50 }, selfLevel: 'B1' }).level).toBe('A2')
    expect(speakingLevel({ readPct: {}, selfLevel: 'A1' }).level).toBe('A1')
  })
  it('consiglio sull\'esame onesto', () => {
    expect(examAdvice('A1', 10).suggested).toBe('A2')
    expect(examAdvice('A2', 10).suggested).toBe('A2')
    expect(examAdvice('A2', 30).suggested).toBe('B1')
    expect(examAdvice('B1', 20).suggested).toBe('B1')
  })
})

describe('simulazioni d\'esame', () => {
  const b2 = MOCK_BY_ID['b2-mock-1']
  it('le KWT valgono 2 punti e l\'ortografia è rigorosa', () => {
    const p4 = b2.papers[0].parts.find((p) => p.id === 'p4')!
    const q = p4.questions[0]
    expect(q.marks).toBe(2)
    expect(gradeQuestion(q, (q.a as string[])[0])).toBe(true)
    expect(gradeQuestion(q, '')).toBe(false)
    expect(gradeQuestion({ n: 1, a: ['necessary'] }, 'necesary')).toBe(false)
    expect(gradeQuestion({ n: 1, a: 2, o: ['a', 'b', 'c'] }, '2')).toBe(true)
  })
  it('gradeAttempt somma i punti per parte e per paper', () => {
    const rue = b2.papers.find((p) => p.id === 'rue')!
    const p1 = rue.parts.find((p) => p.id === 'p1')!
    const answers: Record<string, string> = {}
    p1.questions.forEach((q, i) => { answers[qKey('rue', 'p1', q.n)] = i < 5 ? String(q.a) : '99' })
    const a: ExamAttempt = { id: 'x', mockId: b2.id, paperIds: ['rue'], partIds: ['rue:p1', 'rue:p4'], started: NOW, answers, texts: {}, selfMarks: {}, remaining: {} }
    const r = gradeAttempt(b2, a)
    expect(r.byPart['rue:p1']).toEqual({ c: 5, t: 8 })
    expect(r.byPart['rue:p4']).toEqual({ c: 0, t: 12 })
    expect(r.byPaper.rue).toEqual({ c: 5, t: 20 })
    expect(r.byPart['rue:p2']).toBeUndefined()
  })
  it('simulazione parziale: tempo proporzionale (minimo 5 minuti), completa: tempo ufficiale', () => {
    const rue = b2.papers.find((p) => p.id === 'rue')!
    expect(paperSeconds(rue, rue.parts)).toBe(75 * 60)
    const one = partsOf(b2, { paperIds: ['rue'], partIds: ['rue:p1'] })[0].parts
    const s = paperSeconds(rue, one)
    expect(s).toBeGreaterThanOrEqual(5 * 60)
    expect(s).toBeLessThan(75 * 60)
  })
})

const baseState = (over: Partial<StateView> = {}): StateView => ({
  profile: initialState.profile, diagnostic: null, topics: {}, cards: {}, errors: [], log: [], examAttempts: [], ...over,
})

describe('raccomandazioni e piano', () => {
  it('daysLeft calcola i giorni all\'esame', () => {
    expect(daysLeft('2026-12-12', NOW)).toBe(10)
    expect(daysLeft(null, NOW)).toBeNull()
  })
  it('senza profilo e diagnostico vengono proposti per primi, sempre con motivazioni', () => {
    const r = recommendations(baseState(), 6, NOW)
    expect(r.slice(0, 2).map((x) => x.kind)).toEqual(['profile', 'diagnostic'])
    for (const x of r) expect(x.reasons.length).toBeGreaterThan(0)
  })
  it('gli argomenti sbagliati nel diagnostico salgono di priorità', () => {
    const before = topicPriorities(baseState(), NOW)
    const target = before[before.length - 1].lesson.id
    const diag = { date: NOW, overall: 'A2' as const, skills: {} as never, topicScores: { [target]: { c: 0, t: 2 } }, wrongTopics: [target], reasoning: [] }
    const after = topicPriorities(baseState({ diagnostic: diag }), NOW)
    const pos = (l: typeof before) => l.findIndex((p) => p.lesson.id === target)
    expect(pos(after)).toBeLessThan(pos(before))
  })
  it('readiness è tra 0 e 100 e parte da 0', () => {
    const r = readiness(baseState())
    expect(r.pct).toBeGreaterThanOrEqual(0)
    expect(r.pct).toBeLessThanOrEqual(5)
  })
  it.each(Object.keys(MODE_INFO) as (keyof typeof MODE_INFO)[])('piano giornaliero modalità %s: rispetta il tempo e segue l\'ordine', (mode) => {
    const total = Object.values(MODE_INFO[mode].split).reduce((a, b) => a + b, 0)
    expect(total).toBeCloseTo(1, 5)
    for (const minutes of [20, 45, 120]) {
      const s = baseState({ profile: { name: 'x', target: 'B1', examDate: '2026-12-20', minutesPerDay: minutes, focus: [], mode, createdAt: NOW } })
      const p = buildDailyPlan(s, NOW)
      const sum = p.tasks.reduce((a, t) => a + t.minutes, 0)
      expect(sum).toBeLessThanOrEqual(Math.max(minutes, p.tasks.length * 5))
      expect(p.tasks[0].kind).toBe('review')
      expect(p.tasks.map((t) => t.kind)).toContain('exam')
      for (const t of p.tasks) expect(t.why.length).toBeGreaterThan(0)
    }
  })
})

describe('confronto del parlato', () => {
  it('compareSpeech calcola la percentuale di parole riconosciute', () => {
    const c = compareSpeech('I work in a factory', 'I work in factory')
    expect(c.missing).toEqual(['a'])
    expect(c.recognisedPct).toBe(80)
  })
  it('keywordsUsed', () => {
    expect(keywordsUsed('I like robots and sensors', ['robot', 'sensor', 'PLC']).missing).toContain('PLC')
  })
})
