import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { MOCK_BY_ID } from '../content/exams'
import type { ExamPaper, ExamPart, ExamQuestion, MockExam } from '../types/content'
import type { ExamAttempt } from '../store/types'
import { useStore } from '../store'
import { correctText, gradeAttempt, gradeQuestion, isAuto, paperSeconds, partsOf, qKey, questionMarks } from '../engine/exam'
import { analyzeWriting, countWords } from '../engine/writing'
import { Card, PageHeader, Progress, SourceBadge, SpeakButton, Timer, cx } from '../ui/components'
import { AudioPlayer, Recorder } from '../ui/Media'
import { WritingFeedback } from '../ui/WritingFeedback'
import { useSpell } from './Writing'

const uid = () => Math.random().toString(36).slice(2, 9) + Date.now().toString(36)

export default function ExamRunner() {
  const { id = '' } = useParams()
  const [params] = useSearchParams()
  const mock = MOCK_BY_ID[id]
  const s = useStore()
  const [attempt, setAttempt] = useState<ExamAttempt | null>(null)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    if (!mock) return
    const aid = params.get('attempt')
    const existing = aid ? s.examAttempts.find((x) => x.id === aid) : undefined
    if (existing) { setAttempt(existing); return }
    const paper = params.get('paper'), part = params.get('part')
    const paperIds = paper ? [paper] : mock.papers.map((p) => p.id)
    const partIds = paper && part ? [`${paper}:${part}`] : undefined
    const base = { paperIds, partIds }
    const remaining: Record<string, number> = {}
    for (const x of partsOf(mock, base)) remaining[x.paper.id] = paperSeconds(x.paper, x.parts)
    setAttempt({ id: uid(), mockId: mock.id, paperIds, partIds, started: Date.now(), answers: {}, texts: {}, selfMarks: {}, remaining, current: { paper: 0, part: 0 } })
  }, [id]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!mock) return <Card>Simulazione non trovata. <Link className="underline" to="/exams">Torna alle simulazioni</Link></Card>
  if (!attempt) return <div className="muted">Preparazione…</div>
  if (attempt.finished) return <Results mock={mock} attempt={attempt} />
  if (!running) return <Intro mock={mock} attempt={attempt} onStart={() => { setRunning(true); s.saveAttempt(attempt) }} />
  return <Runner mock={mock} attempt={attempt} setAttempt={setAttempt} />
}

function Intro({ mock, attempt, onStart }: { mock: MockExam; attempt: ExamAttempt; onStart: () => void }) {
  const groups = partsOf(mock, attempt)
  const resumed = Object.keys(attempt.answers).length > 0 || Object.keys(attempt.texts).length > 0
  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <PageHeader title={mock.title} subtitle={attempt.partIds ? 'Simulazione parziale' : attempt.paperIds.length === mock.papers.length ? 'Simulazione completa' : 'Simulazione di una prova'}><SourceBadge kind="original" /></PageHeader>
      <Card>
        <ul className="space-y-2 text-sm">
          {groups.map(({ paper, parts }) => (
            <li key={paper.id} className="flex justify-between gap-3"><span><b>{paper.title}</b> – {parts.map((p) => p.title).join(', ')}</span><span className="muted">{Math.round((attempt.remaining[paper.id] ?? 0) / 60)} min</span></li>
          ))}
        </ul>
        <ul className="mt-4 list-disc space-y-1 pl-5 text-sm muted">
          <li>Il timer parte quando premi "Inizia" ed è separato per ogni prova; allo scadere si passa alla prova successiva.</li>
          <li>Puoi muoverti liberamente tra le parti della stessa prova. Le risposte vengono salvate automaticamente: puoi riprendere più tardi.</li>
          <li>Listening: ogni registrazione si può ascoltare al massimo 2 volte (voce sintetica).</li>
          <li>Reading/Listening sono corretti automaticamente. Writing riceve una correzione indicativa; Speaking prevede autovalutazione. Nessun punteggio Cambridge ufficiale.</li>
        </ul>
        <p className="mt-3 text-xs muted">{mock.note}</p>
        <button className="btn-primary mt-4 px-6 py-3" onClick={onStart}>{resumed ? 'Riprendi' : 'Inizia'}</button>
      </Card>
    </div>
  )
}

function Runner({ mock, attempt, setAttempt }: { mock: MockExam; attempt: ExamAttempt; setAttempt: (a: ExamAttempt) => void }) {
  const s = useStore()
  const nav = useNavigate()
  const groups = useMemo(() => partsOf(mock, attempt), [mock, attempt.paperIds, attempt.partIds]) // eslint-disable-line react-hooks/exhaustive-deps
  const cur = attempt.current ?? { paper: 0, part: 0 }
  const g = groups[Math.min(cur.paper, groups.length - 1)]
  const part = g.parts[Math.min(cur.part, g.parts.length - 1)]
  const [showIt, setShowIt] = useState(false)
  const [showTip, setShowTip] = useState(false)
  const ref = useRef(attempt)
  ref.current = attempt

  // salvataggio automatico ogni 5 secondi (il timer cambia lo stato ogni secondo)
  const finishedRef = useRef(false)
  useEffect(() => {
    const t = setInterval(() => { if (!finishedRef.current) s.saveAttempt(ref.current) }, 5000)
    const onHide = () => { if (!finishedRef.current && document.visibilityState === 'hidden') s.saveAttempt(ref.current) }
    document.addEventListener('visibilitychange', onHide)
    return () => { clearInterval(t); document.removeEventListener('visibilitychange', onHide) }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // timer della prova corrente
  useEffect(() => {
    const t = setInterval(() => {
      const a = ref.current
      const pid = groups[a.current?.paper ?? 0].paper.id
      const left = (a.remaining[pid] ?? 0) - 1
      if (left <= 0) {
        const nextPaper = (a.current?.paper ?? 0) + 1
        if (nextPaper < groups.length) { alert(`Tempo scaduto per ${groups[nextPaper - 1].paper.title}. Si passa a ${groups[nextPaper].paper.title}.`); setAttempt({ ...a, remaining: { ...a.remaining, [pid]: 0 }, current: { paper: nextPaper, part: 0 } }) }
        else { finish({ ...a, remaining: { ...a.remaining, [pid]: 0 } }) }
        return
      }
      setAttempt({ ...a, remaining: { ...a.remaining, [pid]: left } })
    }, 1000)
    return () => clearInterval(t)
  }, [groups]) // eslint-disable-line react-hooks/exhaustive-deps

  function setAnswer(q: ExamQuestion, v: string) { setAttempt({ ...ref.current, answers: { ...ref.current.answers, [qKey(g.paper.id, part.id, q.n)]: v } }) }
  function setText(k: string, v: string) { setAttempt({ ...ref.current, texts: { ...ref.current.texts, [k]: v } }) }
  function go(paper: number, p: number) { setAttempt({ ...ref.current, current: { paper, part: p } }); setShowIt(false); setShowTip(false); window.scrollTo(0, 0) }

  function finish(a: ExamAttempt) {
    if (finishedRef.current) return
    finishedRef.current = true
    const result = gradeAttempt(mock, a)
    const done: ExamAttempt = { ...a, finished: Date.now(), result }
    // errori nel quaderno + log
    for (const { paper, parts } of partsOf(mock, a)) {
      for (const pt of parts) {
        if (!isAuto(pt)) continue
        for (const q of pt.questions) {
          const given = a.answers[qKey(paper.id, pt.id, q.n)]
          const ok = gradeQuestion(q, given)
          if (ok && !q.topic) continue
          s.recordAnswer({
            itemId: `${mock.id}:${paper.id}:${pt.id}:${q.n}`, topic: q.topic ?? `exam-${mock.exam}-${paper.id}`, correct: ok,
            source: `${mock.title} · ${paper.title} ${pt.title}`, question: `Q${q.n}. ${q.q ?? pt.task}${q.o ? `  [${q.o.join(' | ')}]` : ''}${q.key ? ` (${q.key}) ${q.first}` : ''}${q.root ? ` (${q.root})` : ''}`,
            given: given === undefined ? '(nessuna risposta)' : typeof q.a === 'number' ? (q.o?.[Number(given)] ?? given) : given,
            correctText: correctText(q), explanation: q.ex ?? `Vedi ${paper.title} ${pt.title} della simulazione.`, exRef: { exam: mock.id },
          })
        }
      }
      const r = result.byPaper[paper.id]
      const skill = paper.id === 'l' ? 'listening' : paper.id === 'w' ? 'writing' : paper.id === 's' ? 'speaking' : 'reading'
      if (r && r.t) s.addLog({ kind: 'exam', refId: `${mock.id}:${paper.id}`, score: r.c / r.t, correct: r.c, total: r.t, skill, detail: paper.title })
    }
    s.saveAttempt(done)
    setAttempt(done)
    window.scrollTo(0, 0)
  }

  const paperIdx = cur.paper
  const isLastPaper = paperIdx >= groups.length - 1
  const answeredInPart = part.questions.filter((q) => attempt.answers[qKey(g.paper.id, part.id, q.n)] !== undefined && attempt.answers[qKey(g.paper.id, part.id, q.n)] !== '').length

  return (
    <div className="space-y-4">
      <div className="sticky top-0 z-10 -mx-4 flex flex-wrap items-center gap-3 border-b border-slate-200 bg-slate-50/95 px-4 py-3 backdrop-blur md:-mx-8 md:px-8 dark:border-slate-800 dark:bg-slate-950/95">
        <div className="font-semibold">{mock.title.split(' – ')[0]} · {g.paper.title}</div>
        <Timer seconds={attempt.remaining[g.paper.id] ?? 0} />
        <div className="ml-auto flex gap-2">
          <button className="btn-ghost text-sm" onClick={() => { s.saveAttempt(ref.current); nav('/exams') }}>Salva ed esci</button>
          {!isLastPaper ? (
            <button className="btn-secondary text-sm" onClick={() => { if (confirm(`Concludere ${g.paper.title} e passare a ${groups[paperIdx + 1].paper.title}? Non potrai tornare indietro.`)) go(paperIdx + 1, 0) }}>Prova successiva →</button>
          ) : (
            <button className="btn-primary text-sm" onClick={() => { if (confirm('Consegnare la simulazione? Vedrai correzione e risultati.')) finish(ref.current) }}>Consegna</button>
          )}
        </div>
      </div>

      <div className="flex flex-wrap gap-1">
        {g.parts.map((pt, i) => {
          const n = pt.questions.length
          const a = pt.questions.filter((q) => attempt.answers[qKey(g.paper.id, pt.id, q.n)]).length
          return <button key={pt.id} className={cx('btn px-3 py-1.5 text-sm', i === cur.part ? 'bg-brand-600 text-white' : 'border border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-800')} onClick={() => go(paperIdx, i)}>{pt.title}{isAuto(pt) && <span className="ml-1 text-xs opacity-75">{a}/{n}</span>}</button>
        })}
      </div>

      <Card>
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div><div className="h2">{part.title} · <span className="font-normal">{part.task}</span></div><p className="en mt-1 font-normal">{part.instructions}</p></div>
          <div className="flex gap-1"><button className="btn-ghost px-2 py-1 text-xs" onClick={() => setShowIt(!showIt)}>🇮🇹 Istruzioni</button><button className="btn-ghost px-2 py-1 text-xs" onClick={() => setShowTip(!showTip)}>💡 Strategia</button></div>
        </div>
        {showIt && <p className="mt-2 rounded-xl bg-slate-50 p-3 text-sm dark:bg-slate-800">{part.instructionsIt}</p>}
        {showTip && <p className="mt-2 rounded-xl bg-amber-50 p-3 text-sm text-amber-900 dark:bg-amber-900/20 dark:text-amber-200">{part.strategyIt}</p>}
        {isAuto(part) && <div className="mt-3 flex items-center gap-2 text-xs muted"><Progress value={(answeredInPart / part.questions.length) * 100} /> {answeredInPart}/{part.questions.length}</div>}
      </Card>

      {part.audio?.map((a, i) => (
        <Card key={`${part.id}-a${i}`} title={a.label}>
          <AudioPlayer lines={a.lines} maxPlays={2} compact />
        </Card>
      ))}

      <div className={cx('grid gap-4', part.texts?.length && !part.open ? 'lg:grid-cols-2' : '')}>
        {part.texts?.length ? (
          <div className="space-y-3">
            {part.texts.map((t, i) => (
              <Card key={i}>
                {(t.title || t.label) && <div className="h3 mb-1">{t.label ? `${t.label}` : ''}{t.title && t.label ? ' – ' : ''}{t.title}</div>}
                <div className="en whitespace-pre-wrap font-normal leading-relaxed">{t.body}</div>
              </Card>
            ))}
          </div>
        ) : null}
        {isAuto(part) && (
          <Card>
            <div className="space-y-5">
              {part.questions.map((q) => <ExamQuestionView key={q.n} q={q} value={attempt.answers[qKey(g.paper.id, part.id, q.n)]} onChange={(v) => setAnswer(q, v)} />)}
            </div>
          </Card>
        )}
      </div>

      {part.open?.kind === 'writing' && <WritingPart paper={g.paper} part={part} texts={attempt.texts} setText={setText} />}
      {part.open?.kind === 'speaking' && <SpeakingPart paper={g.paper} part={part} marks={attempt.selfMarks[`${g.paper.id}:${part.id}`] ?? {}} setMarks={(m) => setAttempt({ ...ref.current, selfMarks: { ...ref.current.selfMarks, [`${g.paper.id}:${part.id}`]: m } })} />}

      <div className="flex justify-between">
        <button className="btn-secondary" disabled={cur.part === 0} onClick={() => go(paperIdx, cur.part - 1)}>← Parte precedente</button>
        {cur.part < g.parts.length - 1 && <button className="btn-primary" onClick={() => go(paperIdx, cur.part + 1)}>Parte successiva →</button>}
      </div>
    </div>
  )
}

function ExamQuestionView({ q, value, onChange }: { q: ExamQuestion; value?: string; onChange: (v: string) => void }) {
  const letters = q.o && q.o.every((o) => /^[A-H]$/.test(o))
  return (
    <div>
      <div className="mb-1.5 flex gap-2">
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white dark:bg-white dark:text-slate-900">{q.n}</span>
        <div className="min-w-0 flex-1">
          {q.key ? (
            <>
              <p className="en font-normal">{q.q}</p>
              <p className="my-1"><span className="chip bg-slate-900 font-mono text-white dark:bg-white dark:text-slate-900">{q.key}</span> {questionMarks(q) > 1 && <span className="text-xs muted">({questionMarks(q)} punti)</span>}</p>
              <p className="en font-normal">{q.first}</p>
            </>
          ) : q.root ? (
            <p className="text-sm">Parola da trasformare: <b className="font-mono">{q.root}</b></p>
          ) : q.q ? <p className="en font-normal">{q.q}</p> : null}
        </div>
      </div>
      {q.o ? (
        letters ? (
          <div className="flex flex-wrap gap-1.5 pl-8">{q.o.map((o, i) => <button key={i} className={cx('h-9 w-9 rounded-lg border font-semibold', value === String(i) ? 'border-brand-600 bg-brand-600 text-white' : 'border-slate-300 hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800')} onClick={() => onChange(String(i))}>{o}</button>)}</div>
        ) : (
          <div className="grid gap-1.5 pl-8">{q.o.map((o, i) => <button key={i} className={cx('btn justify-start border text-left', value === String(i) ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/30' : 'border-slate-200 dark:border-slate-700')} onClick={() => onChange(String(i))}><span className="mr-2 font-mono text-xs muted">{String.fromCharCode(65 + i)}</span>{o}</button>)}</div>
        )
      ) : (
        <div className="pl-8"><input className="input max-w-md" value={value ?? ''} onChange={(e) => onChange(e.target.value)} placeholder="Risposta" autoCapitalize="off" autoCorrect="off" spellCheck={false} /></div>
      )}
    </div>
  )
}

function WritingPart({ paper, part, texts, setText }: { paper: ExamPaper; part: ExamPart; texts: Record<string, string>; setText: (k: string, v: string) => void }) {
  const prompts = part.open!.prompts
  const choice = prompts.some((p) => p.choice)
  const chosenKey = `${paper.id}:${part.id}:choice`
  const chosen = Number(texts[chosenKey] ?? 0)
  return (
    <div className="space-y-4">
      {choice && <div className="flex flex-wrap gap-2">{prompts.map((p, i) => <button key={i} className={i === chosen ? 'btn-primary' : 'btn-secondary'} onClick={() => setText(chosenKey, String(i))}>{p.title}</button>)}</div>}
      {prompts.map((p, i) => (choice && i !== chosen ? null : (
        <Card key={i} title={p.title}>
          <p className="en whitespace-pre-wrap font-normal">{p.body}</p>
          <p className="mt-2 text-sm muted">{p.minWords ? `${p.minWords}${p.maxWords ? `–${p.maxWords}` : '+'} parole` : ''}{p.register ? ` · registro ${p.register}` : ''}</p>
          <textarea className="input mt-3 min-h-64" value={texts[`${paper.id}:${part.id}:${i}`] ?? ''} onChange={(e) => setText(`${paper.id}:${part.id}:${i}`, e.target.value)} spellCheck={false} />
          <div className="mt-1 text-xs muted">{countWords(texts[`${paper.id}:${part.id}:${i}`] ?? '')} parole</div>
        </Card>
      )))}
    </div>
  )
}

function SpeakingPart({ paper, part, marks, setMarks }: { paper: ExamPaper; part: ExamPart; marks: Record<string, number>; setMarks: (m: Record<string, number>) => void }) {
  const o = part.open!
  return (
    <div className="space-y-4">
      <Card title="Esaminatore">
        <ol className="list-decimal space-y-2 pl-5">{o.examinerScript?.map((x, i) => <li key={i} className="en font-normal">{x} <SpeakButton text={x} /></li>)}</ol>
        {o.prompts.map((p, i) => <div key={i} className="mt-3 rounded-xl bg-slate-50 p-3 text-sm whitespace-pre-wrap dark:bg-slate-800"><b>{p.title}</b><br />{p.body}</div>)}
        {o.seconds && <p className="mt-2 text-sm muted">Tempo indicativo: {Math.round(o.seconds / 60 * 10) / 10} minuti.</p>}
      </Card>
      <Card title="Registrati"><Recorder seconds={o.seconds ? o.seconds + 60 : undefined} /></Card>
      {paper.criteria && (
        <Card title="Autovalutazione (facoltativa)">
          <p className="mb-2 text-xs muted">Riascolta la registrazione e valuta te stesso da 0 a 5 per ogni criterio Cambridge. È solo un'autovalutazione, non un punteggio ufficiale.</p>
          {paper.criteria.map((c) => (
            <div key={c} className="mb-2 flex items-center gap-3 text-sm"><span className="w-56">{c}</span><input type="range" min={0} max={5} value={marks[c] ?? 0} onChange={(e) => setMarks({ ...marks, [c]: Number(e.target.value) })} className="flex-1 accent-brand-600" /><span className="w-6 text-right font-semibold">{marks[c] ?? 0}</span></div>
          ))}
        </Card>
      )}
    </div>
  )
}

function Results({ mock, attempt }: { mock: MockExam; attempt: ExamAttempt }) {
  const { spell } = useSpell()
  const groups = partsOf(mock, attempt)
  const r = attempt.result ?? gradeAttempt(mock, attempt)
  const tot = Object.values(r.byPaper).reduce((a, v) => ({ c: a.c + v.c, t: a.t + v.t }), { c: 0, t: 0 })
  return (
    <div className="space-y-6">
      <PageHeader title={`Risultati · ${mock.title}`} subtitle="Percentuale di punti nelle parti a correzione automatica. Non è un punteggio della Cambridge English Scale.">
        <Link to="/exams" className="btn-secondary">← Simulazioni</Link>
        <Link to="/errors" className="btn-primary">Ripassa gli errori</Link>
      </PageHeader>
      {tot.t > 0 && (
        <Card>
          <div className="text-3xl font-bold">{Math.round((tot.c / tot.t) * 100)}% <span className="text-base font-normal muted">({tot.c}/{tot.t} punti)</span></div>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {groups.map(({ paper, parts }) => {
              const p = r.byPaper[paper.id]
              return (
                <div key={paper.id} className="rounded-xl border border-slate-200 p-3 dark:border-slate-800">
                  <div className="font-semibold">{paper.title}</div>
                  {p && p.t ? <><div className="text-2xl font-bold">{Math.round((p.c / p.t) * 100)}%</div><Progress value={(p.c / p.t) * 100} /></> : <div className="text-sm muted">Valutazione non automatica</div>}
                  <ul className="mt-2 text-xs">{parts.filter(isAuto).map((pt) => { const x = r.byPart[`${paper.id}:${pt.id}`]; return <li key={pt.id} className="flex justify-between"><span>{pt.title}</span><span>{x?.c}/{x?.t}</span></li> })}</ul>
                </div>
              )
            })}
          </div>
        </Card>
      )}
      {groups.map(({ paper, parts }) => parts.map((pt) => {
        if (isAuto(pt)) {
          const wrong = pt.questions.filter((q) => !gradeQuestion(q, attempt.answers[qKey(paper.id, pt.id, q.n)]))
          if (!wrong.length) return <Card key={`${paper.id}${pt.id}`} title={`${paper.title} ${pt.title}`}><p className="text-sm text-emerald-700 dark:text-emerald-300">✔ Tutte corrette.</p></Card>
          return (
            <Card key={`${paper.id}${pt.id}`} title={`${paper.title} ${pt.title} · errori (${wrong.length})`}>
              <div className="space-y-2 text-sm">
                {wrong.map((q) => {
                  const g = attempt.answers[qKey(paper.id, pt.id, q.n)]
                  return (
                    <div key={q.n} className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800">
                      <b>Q{q.n}.</b> {q.q ?? (q.root ? `(${q.root})` : '')}
                      <div>Tua risposta: <span className="line-through">{g === undefined || g === '' ? '(nessuna)' : typeof q.a === 'number' ? q.o?.[Number(g)] : g}</span> → <b className="text-emerald-700 dark:text-emerald-300">{correctText(q)}</b></div>
                      {q.ex && <div className="muted">{q.ex}</div>}
                    </div>
                  )
                })}
              </div>
              <p className="mt-2 text-xs muted">💡 {pt.strategyIt}</p>
            </Card>
          )
        }
        if (pt.open?.kind === 'writing') {
          return pt.open.prompts.map((p, i) => {
            const text = attempt.texts[`${paper.id}:${pt.id}:${i}`]
            if (!text?.trim()) return null
            const rep = analyzeWriting(text, { minWords: p.minWords, maxWords: p.maxWords, register: p.register, type: /email/i.test(p.title + p.body) ? 'email' : /essay/i.test(p.title) ? 'essay' : /story/i.test(p.title) ? 'story' : undefined, level: mock.exam }, spell)
            return <Card key={`${paper.id}${pt.id}${i}`} title={`${paper.title} ${pt.title} · ${p.title}`}><WritingFeedback text={text} report={rep} /></Card>
          })
        }
        if (pt.open?.kind === 'speaking') {
          const m = attempt.selfMarks[`${paper.id}:${pt.id}`]
          return <Card key={`${paper.id}${pt.id}`} title={`${paper.title} ${pt.title}`}>{m && Object.keys(m).length ? <ul className="text-sm">{Object.entries(m).map(([k, v]) => <li key={k}>{k}: <b>{v}/5</b> (autovalutazione)</li>)}</ul> : <p className="text-sm muted">Nessuna autovalutazione inserita.</p>}</Card>
        }
        return null
      }))}
    </div>
  )
}
