import { BOOKS, LESSON_BOOK_REFS, SKILL_BOOK_REFS, materialeUrl } from '../content/books'
import { EXAM_INFO, GENERAL_SOURCES } from '../content/exams'
import { LESSON_BY_ID } from '../content/lessons'
import { Card, PageHeader, SourceBadge } from '../ui/components'

const DESCR: Record<keyof typeof BOOKS, { title: string; kind: 'official' | 'teacher'; use: string }> = {
  pet: { title: 'Compact Preliminary for Schools – Student\'s Book (senza soluzioni)', kind: 'teacher', use: 'Riferimenti di grammatica, Writing bank e Speaking bank collegati alle lezioni (pagine indicate nelle lezioni).' },
  b2sb: { title: 'B2 First Compact (3rd ed.) – Student\'s Book (senza soluzioni, parziale)', kind: 'teacher', use: 'Grammar reference, Writing bank, Speaking bank e unità collegate alle lezioni B2.' },
  b2tb: { title: 'B2 First Compact (3rd ed.) – Teacher\'s Book', kind: 'teacher', use: 'Chiavi del libro dello studente: consultalo dopo aver svolto gli esercizi del libro.' },
  b1p98: { title: 'Compact B1 Student\'s Book – pagina 98', kind: 'teacher', use: 'Writing Part 2: articolo modello e connettivi (collegato alle lezioni sui connettivi e al Writing Trainer).' },
  key: { title: 'ANSWER KEY – B1 Preliminary 2020 Test 1–4', kind: 'official', use: 'Chiavi usate per la correzione automatica dei test ufficiali; trascrizioni parziali del Listening; risposte modello del Writing (Test 2 e 3).' },
  t1: { title: 'B1 Preliminary 2020 – Test 1', kind: 'official', use: 'Test ufficiale con foglio risposte interattivo.' },
  t2: { title: 'B1 Preliminary 2020 – Test 2', kind: 'official', use: 'Test ufficiale con foglio risposte interattivo.' },
  t3: { title: 'B1 Preliminary 2020 – Test 3', kind: 'official', use: 'Test ufficiale con foglio risposte interattivo.' },
  t4: { title: 'B1 Preliminary 2020 – Test 4', kind: 'official', use: 'Test ufficiale con foglio risposte interattivo.' },
  emails: { title: 'Inglese.pdf – modelli di email e frasi per lo speaking (materiale docente)', kind: 'teacher', use: 'Base per Writing (email formali/informali), Speaking (presentarsi, competenze, esperienze) e ascolti tecnici.' },
  lex1: { title: 'HTEC 8 LEX1 – appunti della docente', kind: 'teacher', use: 'Present simple/continuous, present perfect, for/since, email formali e informali, remember/remind, borrow/lend.' },
}

export default function Materials() {
  return (
    <div className="space-y-6">
      <PageHeader title="Materiale e fonti" subtitle="I file della cartella Materiale sono letti in sola lettura e non vengono mai modificati. Qui trovi come sono stati usati nella piattaforma." />
      <Card title="Legenda">
        <div className="flex flex-wrap gap-3 text-sm"><span><SourceBadge kind="official" /> materiale ufficiale Cambridge fornito</span><span><SourceBadge kind="teacher" /> materiale fornito dalla docente / libri</span><span><SourceBadge kind="original" /> contenuto originale creato per la piattaforma</span></div>
      </Card>
      <Card title="File della cartella Materiale">
        <div className="space-y-3">
          {(Object.keys(BOOKS) as (keyof typeof BOOKS)[]).map((k) => (
            <div key={k} className="rounded-xl border border-slate-200 p-3 dark:border-slate-800">
              <div className="flex flex-wrap items-center gap-2"><a className="font-medium hover:underline" href={materialeUrl(BOOKS[k])} target="_blank" rel="noreferrer">📄 {DESCR[k].title}</a><SourceBadge kind={DESCR[k].kind} /></div>
              <div className="font-mono text-xs muted">{BOOKS[k]}</div>
              <div className="mt-1 text-sm">{DESCR[k].use}</div>
            </div>
          ))}
          <p className="text-xs muted">Altri file presenti: "HTEC 8 LEX1 14. 10 26.docx" (stesso contenuto del PDF), "HTEC8 BASIC COMPARATIVE GRAMMAR SCHEME example verb EAT.docx" (schema dei tempi verbali, usato nelle lezioni sui tempi), "BASIC PICTURE DESCRIPTION for B1.docx" (usato nelle attività di descrizione immagini dello Speaking). I PDF si aprono solo con <code>npm run dev</code> o <code>npm run preview</code>; in alternativa puoi aprirli dal computer.</p>
        </div>
      </Card>
      <Card title="Collegamenti lezioni → pagine dei libri">
        <ul className="grid gap-1 text-sm md:grid-cols-2">
          {Object.entries(LESSON_BOOK_REFS).map(([id, refs]) => <li key={id}><b>{LESSON_BY_ID[id]?.titleIt ?? id}</b>: {refs.map((r) => `${r.label.split(' – ')[0]} p.${r.page}`).join(', ')}</li>)}
          {Object.entries(SKILL_BOOK_REFS).map(([id, refs]) => <li key={id}><b>{id}</b>: {refs.map((r) => `${r.label.split(' – ')[0]} p.${r.page}`).join(', ')}</li>)}
        </ul>
        <p className="mt-2 text-xs muted">I numeri sono le pagine del file PDF (non sempre coincidono con il numero stampato sul libro).</p>
      </Card>
      <Card title="Fonti ufficiali Cambridge consultate">
        <ul className="space-y-1 text-sm">
          {[...Object.values(EXAM_INFO).flatMap((e) => e.sources), ...GENERAL_SOURCES].map((x) => <li key={x.url}><a className="underline" href={x.url} target="_blank" rel="noreferrer">{x.label}</a></li>)}
        </ul>
        <p className="mt-2 text-xs muted">Struttura degli esami, criteri di valutazione e scale di punteggio riportati nella piattaforma provengono da queste fonti. Le simulazioni sono originali e non riproducono materiale Cambridge.</p>
      </Card>
    </div>
  )
}
