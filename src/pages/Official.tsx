import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ANSWER_KEY_FILE, OFFICIAL_BY_ID, OFFICIAL_NOTES, OFFICIAL_TESTS, type OfficialPart, type OfficialTest } from '../content/official'
import { useStore } from '../store'
import { checkText } from '../engine/answer'
import { analyzeWriting, countWords } from '../engine/writing'
import { Card, PageHeader, Progress, SourceBadge, cx } from '../ui/components'
import { AudioPlayer, PdfViewer } from '../ui/Media'
import { WritingFeedback } from '../ui/WritingFeedback'
import { useSpell } from './Writing'

const partKey = (p: OfficialPart) => `${p.paper[0]}${p.part}`
const ansKey = (p: OfficialPart, n: number) => `${partKey(p)}:${n}`

function isRight(p: OfficialPart, n: number, given?: string): boolean {
  const q = p.questions.find((x) => x.n === n)
  if (!q || !given?.trim()) return false
  if (q.options) return given === q.a[0]
  return checkText(given, q.a).verdict === 'correct'
}

export default function Official() {
  const { id } = useParams()
  const test = id ? OFFICIAL_BY_ID[id] : undefined
  const s = useStore()
  if (test) return <OfficialRunner test={test} />
  return (
    <div className="space-y-6">
      <PageHeader title="Test ufficiali B1 Preliminary" subtitle="Quattro test ufficiali Cambridge B1 Preliminary (2020) dalla cartella Materiale, con foglio risposte interattivo e correzione basata sull'Answer Key fornito.">
        <SourceBadge kind="official" />
      </PageHeader>
      <Card>
        <ul className="list-disc space-y-1 pl-5 text-sm">{OFFICIAL_NOTES.map((n) => <li key={n}>{n}</li>)}</ul>
      </Card>
      <div className="grid gap-4 md:grid-cols-2">
        {OFFICIAL_TESTS.map((t) => {
          const ans = s.official[t.id] ?? {}
          const auto = t.parts.filter((p) => p.questions.length)
          const total = auto.reduce((a, p) => a + p.questions.length, 0)
          const answered = auto.reduce((a, p) => a + p.questions.filter((q) => ans[ansKey(p, q.n)]?.trim()).length, 0)
          const checked = auto.filter((p) => ans[`checked:${partKey(p)}`])
          const right = checked.reduce((a, p) => a + p.questions.filter((q) => isRight(p, q.n, ans[ansKey(p, q.n)])).length, 0)
          const checkedTotal = checked.reduce((a, p) => a + p.questions.length, 0)
          return (
            <Link key={t.id} to={`/official/${t.id}`} className="card block p-5 transition hover:border-brand-400">
              <div className="flex items-center justify-between"><div className="h2">{t.title}</div><SourceBadge kind="official" /></div>
              <p className="mt-1 text-sm muted">Reading (6 parti) · Writing (2 parti) · Listening (4 parti, senza audio)</p>
              <div className="mt-3 flex items-center gap-2 text-sm"><Progress value={(answered / total) * 100} /><span className="shrink-0 muted">{answered}/{total}</span></div>
              {checkedTotal > 0 && <p className="mt-2 text-sm">Parti corrette: {checked.length} · punteggio <b>{right}/{checkedTotal}</b></p>}
            </Link>
          )
        })}
      </div>
    </div>
  )
}

function OfficialRunner({ test }: { test: OfficialTest }) {
  const s = useStore()
  const [pi, setPi] = useState(0)
  const [showKey, setShowKey] = useState(false)
  const part = test.parts[pi]
  const ans = s.official[test.id] ?? {}
  const checked = !!ans[`checked:${partKey(part)}`]
  const [page, setPage] = useState(part.pages[0])

  function select(i: number) { setPi(i); setPage(test.parts[i].pages[0]); setShowKey(false) }

  function correct() {
    s.setOfficial(test.id, `checked:${partKey(part)}`, '1')
    let c = 0
    for (const q of part.questions) {
      const given = ans[ansKey(part, q.n)] ?? ''
      const ok = isRight(part, q.n, given)
      if (ok) c++
      s.recordAnswer({
        itemId: `${test.id}:${ansKey(part, q.n)}`, topic: `official-b1-${part.paper.toLowerCase()}`, correct: ok,
        source: `${test.title} · ${part.paper} Part ${part.part}`, question: `${part.paper} Part ${part.part}, domanda ${q.n} (vedi PDF pagina ${part.pages[0]}${part.pages[1] !== part.pages[0] ? `–${part.pages[1]}` : ''})`,
        given: given || '(nessuna risposta)', correctText: q.a.join(' / '), explanation: `Risposta dall'Answer Key ufficiale. ${part.tipIt}`, exRef: { exam: test.id },
      })
    }
    s.addLog({ kind: 'official', refId: `${test.id}:${partKey(part)}`, score: c / part.questions.length, correct: c, total: part.questions.length, skill: part.paper === 'Listening' ? 'listening' : 'reading', detail: `${test.title} ${part.paper} Part ${part.part}` })
  }

  const transcripts = part.paper === 'Listening' && part.part === 1 ? test.transcripts : []
  const keyPage = part.paper === 'Listening' ? test.keyPages.listening : part.paper === 'Writing' ? test.keyPages.writing : test.keyPages.reading

  return (
    <div className="space-y-4">
      <PageHeader title={test.title}>
        <SourceBadge kind="official" />
        <Link to="/official" className="btn-secondary">← Test ufficiali</Link>
      </PageHeader>
      <div className="flex flex-wrap gap-1">
        {test.parts.map((p, i) => {
          const done = !!ans[`checked:${partKey(p)}`]
          return <button key={i} className={cx('btn px-3 py-1.5 text-xs', i === pi ? 'bg-brand-600 text-white' : done ? 'border border-emerald-400 bg-emerald-50 dark:bg-emerald-900/20' : 'border border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-800')} onClick={() => select(i)}>{p.paper} {p.part}</button>
        })}
      </div>
      <div className="grid gap-4 xl:grid-cols-[1fr_420px]">
        <div>
          <div className="mb-2 flex flex-wrap items-center gap-2 text-sm">
            <span className="muted">Pagine del PDF:</span>
            {Array.from({ length: part.pages[1] - part.pages[0] + 1 }, (_, k) => part.pages[0] + k).map((p) => <button key={p} className={p === page ? 'btn-primary px-2 py-1' : 'btn-secondary px-2 py-1'} onClick={() => setPage(p)}>{p}</button>)}
          </div>
          <PdfViewer file={test.file} page={page} />
        </div>
        <div className="space-y-4">
          <Card title={`${part.paper} Part ${part.part}`}>
            <p className="text-sm">{part.task}</p>
            <p className="mt-2 rounded-xl bg-amber-50 p-3 text-xs text-amber-900 dark:bg-amber-900/20 dark:text-amber-200">💡 {part.tipIt}</p>
          </Card>

          {transcripts.length > 0 && (
            <Card title="Audio non disponibile: trascrizioni dall'Answer Key">
              <p className="mb-2 text-xs muted">Per queste domande puoi ascoltare la trascrizione con la voce sintetica del browser (non è la registrazione ufficiale). Per le altre usa l'audio del libro o dell'insegnante.</p>
              {transcripts.map((t) => <div key={t.q} className="mb-3"><div className="mb-1 text-sm font-medium">Domanda {t.q}: <span className="en font-normal">{t.question}</span></div><AudioPlayer lines={t.lines} maxPlays={2} compact /></div>)}
            </Card>
          )}

          {part.questions.length > 0 && (
            <Card title="Foglio risposte">
              <div className="space-y-3">
                {part.questions.map((q) => {
                  const v = ans[ansKey(part, q.n)] ?? ''
                  const ok = checked ? isRight(part, q.n, v) : null
                  return (
                    <div key={q.n} className="flex flex-wrap items-center gap-2">
                      <span className={cx('flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold', ok === null ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900' : ok ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white')}>{q.n}</span>
                      {q.options ? (
                        <div className="flex flex-wrap gap-1">{q.options.map((o) => <button key={o} className={cx('h-8 w-8 rounded-lg border text-sm font-semibold', v === o ? 'border-brand-600 bg-brand-600 text-white' : 'border-slate-300 hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800', checked && o === q.a[0] && v !== o && 'ring-2 ring-emerald-500')} onClick={() => s.setOfficial(test.id, ansKey(part, q.n), o)}>{o}</button>)}</div>
                      ) : (
                        <input className="input max-w-56 py-1" value={v} onChange={(e) => s.setOfficial(test.id, ansKey(part, q.n), e.target.value)} spellCheck={false} autoCapitalize="off" />
                      )}
                      {checked && !ok && <span className="text-xs text-emerald-700 dark:text-emerald-300">→ {q.a.join(' / ')}</span>}
                    </div>
                  )
                })}
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <button className="btn-primary" onClick={correct}>{checked ? 'Ricorreggi' : 'Correggi'}</button>
                {checked && <button className="btn-ghost text-sm" onClick={() => { for (const q of part.questions) s.setOfficial(test.id, ansKey(part, q.n), ''); s.setOfficial(test.id, `checked:${partKey(part)}`, '') }}>Svuota e rifai</button>}
              </div>
              {checked && <p className="mt-3 text-sm">Risultato: <b>{part.questions.filter((q) => isRight(part, q.n, ans[ansKey(part, q.n)])).length}/{part.questions.length}</b>. Gli errori sono stati salvati nel Quaderno degli errori.</p>}
            </Card>
          )}

          {part.open && <OfficialWriting test={test} part={part} />}

          {(checked || part.open) && keyPage && (
            <Card title="Answer Key ufficiale">
              <p className="mb-2 text-xs muted">{part.paper === 'Writing' ? 'L\'Answer Key contiene una risposta modello commentata dall\'esaminatore per questo test.' : 'Pagina dell\'Answer Key con chiavi e trascrizioni.'}</p>
              {showKey ? <PdfViewer file={ANSWER_KEY_FILE} page={keyPage} height="60vh" /> : <button className="btn-secondary" onClick={() => setShowKey(true)}>Mostra pagina {keyPage} dell'Answer Key</button>}
            </Card>
          )}
          {part.paper === 'Writing' && !keyPage && <p className="text-xs muted">Per questo test l'Answer Key fornito non contiene risposte modello per il Writing.</p>}
        </div>
      </div>
    </div>
  )
}

function OfficialWriting({ test, part }: { test: OfficialTest; part: OfficialPart }) {
  const s = useStore()
  const { spell } = useSpell()
  const key = `${test.id}:W${part.part}`
  const text = s.officialTexts[key] ?? ''
  const [report, setReport] = useState<ReturnType<typeof analyzeWriting> | null>(null)
  return (
    <Card title="Il tuo testo">
      <p className="mb-2 text-sm muted">{part.open!.promptIt}</p>
      <textarea className="input min-h-56" value={text} onChange={(e) => s.setOfficialText(key, e.target.value)} spellCheck={false} />
      <div className="mt-1 text-xs muted">{countWords(text)} parole (circa 100 richieste)</div>
      <button className="btn-primary mt-3" disabled={countWords(text) < 5} onClick={() => {
        const r = analyzeWriting(text, { minWords: part.open!.minWords, maxWords: part.open!.maxWords, type: part.part === 1 ? 'email' : undefined, level: 'B1' }, spell)
        setReport(r)
        s.addLog({ kind: 'writing', refId: key, score: -1, skill: 'writing', detail: `${r.stats.words} parole` })
      }}>Correggi</button>
      {report && <div className="mt-4"><WritingFeedback text={text} report={report} /></div>}
    </Card>
  )
}
