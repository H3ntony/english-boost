import type { ExamId, MockExam } from '../../types/content'
import { balanceOptions } from '../helpers'
import { A2_KEY_MOCK } from './a2key'
import { B1_PRELIMINARY_MOCK } from './b1preliminary'
import { B2_FIRST_MOCK } from './b2first'

/** Bilancia la posizione delle risposte nelle parti a scelta multipla (non negli abbinamenti A–H). */
function balanceMock(m: MockExam): MockExam {
  return {
    ...m,
    papers: m.papers.map((p) => ({
      ...p,
      parts: p.parts.map((pt) => {
        const shared = pt.questions.length > 1 && pt.questions.every((q) => JSON.stringify(q.o) === JSON.stringify(pt.questions[0].o))
        if (shared) return pt
        return {
          ...pt,
          questions: pt.questions.map((q) => {
            if (typeof q.a !== 'number' || !q.o) return q
            const b = balanceOptions(q.o, q.a, `${m.id}|${p.id}|${pt.id}|${q.n}|${q.q ?? ''}`)
            return { ...q, o: b.o, a: b.a }
          }),
        }
      }),
    })),
  }
}

export const MOCK_EXAMS: MockExam[] = [A2_KEY_MOCK, B1_PRELIMINARY_MOCK, B2_FIRST_MOCK].map(balanceMock)
export const MOCK_BY_ID: Record<string, MockExam> = Object.fromEntries(MOCK_EXAMS.map((m) => [m.id, m]))

export interface ExamInfoPaper { name: string; time: string; parts: string; weight: string; detail: string[] }
export interface ExamInfo {
  id: ExamId
  name: string
  cefr: string
  papers: ExamInfoPaper[]
  scale: { range: string; result: string }[]
  writingCriteria: string[]
  speakingCriteria: string[]
  notes: string[]
  sources: { label: string; url: string }[]
}

/**
 * Informazioni UFFICIALI sul formato d'esame, verificate sulle pagine Cambridge English
 * (consultate per la piattaforma). Riportiamo solo dati presenti nelle fonti: dove la fonte non
 * indica un valore, lo diciamo esplicitamente.
 */
export const EXAM_INFO: Record<ExamId, ExamInfo> = {
  A2: {
    id: 'A2', name: 'A2 Key', cefr: 'A2',
    papers: [
      { name: 'Reading and Writing', time: '1 ora', parts: '7 parti / 32 domande', weight: '50%', detail: ['Part 1: 6 domande a scelta multipla su testi brevi', 'Part 2: 7 domande di abbinamento (3 testi)', 'Part 3: 5 domande a scelta multipla su un testo lungo', 'Part 4: 6 domande cloze a scelta multipla', 'Part 5: 6 spazi da completare (open cloze)', 'Part 6: email guidata di almeno 25 parole', 'Part 7: storia da 3 immagini di almeno 35 parole'] },
      { name: 'Listening', time: '30 minuti circa (incluso il tempo per trascrivere le risposte)', parts: '5 parti / 25 domande', weight: '25%', detail: ['Part 1: 5 brevi dialoghi, scelta tra 3 immagini', 'Part 2: monologo, completamento di 5 spazi', 'Part 3: dialogo, 5 domande a scelta multipla', 'Part 4: 5 brevi registrazioni, scelta multipla', 'Part 5: dialogo, 5 abbinamenti'] },
      { name: 'Speaking', time: '8–10 minuti (a coppie)', parts: '2 parti', weight: '25%', detail: ['Part 1: intervista con l\'esaminatore (3–4 min)', 'Part 2: discussione con il compagno su immagini (5–6 min)'] },
    ],
    scale: [{ range: '140–150', result: 'Grade A (livello B1)' }, { range: '133–139', result: 'Grade B (A2)' }, { range: '120–132', result: 'Grade C (A2)' }, { range: '100–119', result: 'Livello A1' }],
    writingCriteria: ['Content', 'Organisation', 'Language (0–5 ciascuno, Part 6 e Part 7)'],
    speakingCriteria: ['Grammar and Vocabulary', 'Pronunciation', 'Interactive Communication', 'Global Achievement'],
    notes: ['Secondo Cambridge, la versione su carta di A2 Key non sarà più disponibile dopo dicembre 2027: verifica la modalità (computer/carta) con il centro d\'esame.'],
    sources: [
      { label: 'A2 Key – Exam format', url: 'https://www.cambridgeenglish.org/exams-and-tests/qualifications/key/format/' },
      { label: 'A2 Key – Preparation (sample tests)', url: 'https://www.cambridgeenglish.org/exams-and-tests/qualifications/key/preparation/' },
      { label: 'A2 Key – Handbook for teachers', url: 'https://www.cambridgeenglish.org/Images/610842-a2-key-handbook-for-teachers.pdf' },
      { label: 'A2 Key – Information for candidates', url: 'https://www.cambridgeenglish.org/Images/557749-a2-key-information-for-candidates.pdf' },
      { label: 'A2 Key – Teacher guide for assessing speaking', url: 'https://www.cambridgeenglish.org/Images/735386-a2-key-teacher-guide-assessing-speaking.pdf' },
      { label: 'A2 Key for Schools – Teacher guide for writing', url: 'https://www.cambridgeenglish.org/Images/600973-teacher-guide-for-writing-a2-key-for-schools.pdf' },
    ],
  },
  B1: {
    id: 'B1', name: 'B1 Preliminary', cefr: 'B1',
    papers: [
      { name: 'Reading', time: '45 minuti', parts: '6 parti / 32 domande', weight: '25%', detail: ['Part 1: 5 testi brevi, scelta multipla', 'Part 2: abbinamento 5 persone – 8 testi', 'Part 3: testo lungo, 5 domande a scelta multipla', 'Part 4: testo con 5 frasi mancanti (gapped text)', 'Part 5: cloze a scelta multipla, 6 spazi', 'Part 6: open cloze, 6 spazi'] },
      { name: 'Writing', time: '45 minuti', parts: '2 parti', weight: '25%', detail: ['Part 1 (obbligatoria): email di circa 100 parole', 'Part 2: articolo OPPURE storia, circa 100 parole'] },
      { name: 'Listening', time: '30 minuti circa', parts: '4 parti / 25 domande', weight: '25%', detail: ['Part 1: 7 brevi registrazioni, scelta tra 3 immagini', 'Part 2: 6 brevi dialoghi, scelta multipla', 'Part 3: monologo, 6 spazi da completare', 'Part 4: intervista, 6 domande a scelta multipla'] },
      { name: 'Speaking', time: '10–12 minuti (a coppie)', parts: '4 parti', weight: '25%', detail: ['Part 1: domande personali (2 min)', 'Part 2: descrizione di una foto (3 min in totale)', 'Part 3: discussione collaborativa (4 min)', 'Part 4: conversazione generale (3 min)'] },
    ],
    scale: [{ range: '160–170', result: 'Grade A (livello B2)' }, { range: '153–159', result: 'Grade B (B1)' }, { range: '140–152', result: 'Grade C (B1)' }, { range: '120–139', result: 'Livello A2' }],
    writingCriteria: ['Content', 'Communicative Achievement', 'Organisation', 'Language (0–5 ciascuno)'],
    speakingCriteria: ['Grammar and Vocabulary', 'Discourse Management', 'Pronunciation', 'Interactive Communication', 'Global Achievement'],
    notes: ['Il materiale fornito (B1 Preliminary 2020 Test 1–4) contiene Reading, Writing e Listening ma non gli audio né la parte Speaking.'],
    sources: [
      { label: 'B1 Preliminary – Exam format', url: 'https://www.cambridgeenglish.org/exams-and-tests/qualifications/preliminary/format/' },
      { label: 'B1 Preliminary – Preparation', url: 'https://www.cambridgeenglish.org/exams-and-tests/qualifications/preliminary/preparation/' },
      { label: 'B1 Preliminary – Handbook for teachers', url: 'https://www.cambridgeenglish.org/Images/168150-b1-preliminary-teachers-handbook.pdf' },
      { label: 'B1 Preliminary – Information for candidates', url: 'https://www.cambridgeenglish.org/Images/557770-b1-preliminary-information-for-candidates.pdf' },
      { label: 'Assessing writing performance at level B1', url: 'https://www.cambridgeenglish.org/images/231794-cambridge-english-assessing-writing-performance-at-level-b1.pdf' },
      { label: 'B1 Preliminary – Teacher guide for assessing speaking', url: 'https://www.cambridgeenglish.org/Images/735390-b1-preliminary-teacher-guide-assessing-speaking.pdf' },
    ],
  },
  B2: {
    id: 'B2', name: 'B2 First', cefr: 'B2',
    papers: [
      { name: 'Reading and Use of English', time: '1 ora 15 minuti', parts: '7 parti / 52 domande', weight: '40%', detail: ['Part 1: cloze a scelta multipla, 8 spazi', 'Part 2: open cloze, 8 spazi', 'Part 3: word formation, 8 spazi', 'Part 4: key word transformations, 6 domande (fino a 2 punti ciascuna)', 'Part 5: testo lungo, 6 domande a scelta multipla', 'Part 6: gapped text, 6 frasi', 'Part 7: multiple matching, 10 domande'] },
      { name: 'Writing', time: '1 ora 20 minuti', parts: '2 parti', weight: '20%', detail: ['Part 1 (obbligatoria): essay, 140–190 parole', 'Part 2: a scelta tra article, email/letter, report, review – 140–190 parole'] },
      { name: 'Listening', time: '40 minuti circa', parts: '4 parti / 30 domande', weight: 'non indicato nella pagina consultata', detail: ['Part 1: 8 brevi estratti, scelta multipla', 'Part 2: monologo, 10 frasi da completare', 'Part 3: 5 parlanti, abbinamento con 8 opzioni', 'Part 4: intervista, 7 domande a scelta multipla'] },
      { name: 'Speaking', time: '14 minuti (a coppie)', parts: '4 parti', weight: 'non indicato nella pagina consultata', detail: ['Part 1: intervista (2 min)', 'Part 2: confronto di due foto (1 min a testa + 30 s di risposta)', 'Part 3: compito collaborativo (2 min + 1 min di decisione)', 'Part 4: discussione (circa 4 min)'] },
    ],
    scale: [{ range: '180–190', result: 'Grade A (livello C1)' }, { range: '173–179', result: 'Grade B (B2)' }, { range: '160–172', result: 'Grade C (B2)' }, { range: '140–159', result: 'Livello B1' }],
    writingCriteria: ['Content', 'Communicative Achievement', 'Organisation', 'Language (0–5 ciascuno)'],
    speakingCriteria: ['Grammar and Vocabulary', 'Discourse Management', 'Pronunciation', 'Interactive Communication', 'Global Achievement'],
    notes: ['Il materiale fornito contiene parte del B2 First Compact Student\'s Book e il Teacher Book (con le chiavi): sono usati come riferimento di studio, non come test.'],
    sources: [
      { label: 'B2 First – Exam format', url: 'https://www.cambridgeenglish.org/exams-and-tests/qualifications/first/format/' },
      { label: 'B2 First – Preparation', url: 'https://www.cambridgeenglish.org/exams-and-tests/qualifications/first/preparation/' },
      { label: 'B2 First – Information for candidates', url: 'https://www.cambridgeenglish.org/Images/181310-first-information-for-candidates-.pdf' },
      { label: 'B2 First for Schools – Teacher guide for writing', url: 'https://www.cambridgeenglish.org/Images/600975-teacher-guide-for-writing-b2-first-for-schools.pdf' },
      { label: 'B2 First – Checklist to improve your writing', url: 'https://www.cambridgeenglish.org/Images/630454-checklist-to-improve-your-writing-b2-first-and-b2-first-for-schools.pdf' },
      { label: 'B2 First for Schools – Teacher guide for speaking', url: 'https://www.cambridgeenglish.org/Images/735850-teacher-guide-for-speaking-b2-first-for-schools.pdf' },
    ],
  },
}

export const GENERAL_SOURCES = [
  { label: 'Cambridge English Scale', url: 'https://www.cambridgeenglish.org/exams-and-tests/cambridge-english-scale/' },
  { label: 'Risultati degli esami', url: 'https://www.cambridgeenglish.org/exams-and-tests/qualifications/results/' },
]
