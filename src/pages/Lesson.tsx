import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { LESSON_BY_ID, LESSONS, EXERCISE_BY_ID } from '../content/lessons'
import { useStore } from '../store'
import { Card, BookRefs, LevelBadge, PageHeader, Progress, SourceBadge, SpeakButton, Tabs } from '../ui/components'
import { ExerciseSet } from '../ui/Exercise'
import { lessonStatus } from './Path'
import type { Exercise } from '../types/content'

type Step = 'explain' | 'rules' | 'examples' | 'analysis' | 'errors' | 'guided' | 'practice' | 'test' | 'review'

const STEPS: { id: Step; label: string }[] = [
  { id: 'explain', label: '1 Spiegazione' },
  { id: 'rules', label: '2 Regola' },
  { id: 'examples', label: '3 Esempi' },
  { id: 'analysis', label: '4 Analisi' },
  { id: 'errors', label: '5 Errori tipici' },
  { id: 'guided', label: '6 Guidati' },
  { id: 'practice', label: '7 Autonomi' },
  { id: 'test', label: '8 Verifica' },
  { id: 'review', label: '9 I tuoi errori' },
]

export default function Lesson() {
  const { id = '' } = useParams()
  const l = LESSON_BY_ID[id]
  const s = useStore()
  const [step, setStep] = useState<Step>('explain')
  useEffect(() => { setStep('explain') }, [id])
  const t = s.topics[id]
  const myErrors = useMemo(() => s.errors.filter((e) => e.topic === id && !e.resolved), [s.errors, id])
  const reviewItems = useMemo(() => myErrors.map((e) => EXERCISE_BY_ID[e.itemId]?.ex).filter((x): x is Exercise => !!x), [myErrors])

  if (!l) return <Card><p>Lezione non trovata. <Link className="underline" to="/path">Torna al percorso</Link></p></Card>
  const idx = LESSONS.findIndex((x) => x.id === id)
  const prev = LESSONS[idx - 1], next = LESSONS[idx + 1]
  const st = lessonStatus(t)
  const go = (x: Step) => { setStep(x); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  const nextStep = (x: Step) => { const i = STEPS.findIndex((y) => y.id === x); return STEPS[i + 1]?.id }

  return (
    <div className="space-y-5">
      <PageHeader title={l.titleIt} subtitle={<span className="en font-normal">{l.title}</span>}>
        <LevelBadge level={l.level} />
        <span className="chip bg-slate-100 dark:bg-slate-800">⏱ {l.minutes} min</span>
        <span className="chip bg-slate-100 dark:bg-slate-800">Peso esame: A2 {l.weight.A2}/3 · B1 {l.weight.B1}/3 · B2 {l.weight.B2}/3</span>
      </PageHeader>

      <div className="flex flex-wrap items-center gap-4 text-sm">
        <span className={st.color}>{st.icon} {st.label}</span>
        <div className="flex w-56 items-center gap-2"><span className="muted">Padronanza</span><Progress value={(t?.mastery ?? 0) * 100} /></div>
        {t?.testBest !== undefined && t.testBest >= 0 && <span className="muted">Miglior verifica: {Math.round(t.testBest * 100)}%</span>}
        {l.sources?.length ? <SourceBadge kind="teacher" /> : <SourceBadge kind="original" />}
      </div>

      <Tabs tabs={STEPS.map((x) => ({ id: x.id, label: <>{x.label}{x.id === 'review' && myErrors.length ? ` (${myErrors.length})` : ''}{(x.id === 'guided' && t?.guidedDone) || (x.id === 'practice' && t?.practiceDone) || (x.id === 'test' && t?.testPassed) ? ' ✔' : ''}</> }))} value={step} onChange={go} />

      {step === 'explain' && (
        <Card>
          <div className="prose-it">{l.explain.map((p, i) => <p key={i} dangerouslySetInnerHTML={{ __html: md(p) }} />)}</div>
          {l.tips?.length ? <div className="mt-4 rounded-xl bg-sky-50 p-4 text-sm dark:bg-sky-900/20"><div className="mb-1 font-semibold">💡 Consigli</div><ul className="list-disc space-y-1 pl-5">{l.tips.map((x, i) => <li key={i} dangerouslySetInnerHTML={{ __html: md(x) }} />)}</ul></div> : null}
          {(l.sources?.length || l.bookRefs?.length) ? (
            <div className="mt-4 border-t border-slate-200 pt-3 text-sm dark:border-slate-800">
              {l.sources?.map((x, i) => <div key={i} className="muted">📎 {x}</div>)}
              <BookRefs refs={l.bookRefs} />
            </div>
          ) : null}
        </Card>
      )}

      {step === 'rules' && (
        <div className="space-y-4">
          {l.rules.map((r, i) => (
            <Card key={i} title={r.title}>
              <div className="overflow-x-auto">
                <table className="tbl">
                  <thead><tr>{r.head.map((h, j) => <th key={j}>{h}</th>)}</tr></thead>
                  <tbody>{r.rows.map((row, j) => <tr key={j}>{row.map((c, k) => <td key={k} className={k === 0 ? 'font-medium' : ''} dangerouslySetInnerHTML={{ __html: md(c) }} />)}</tr>)}</tbody>
                </table>
              </div>
            </Card>
          ))}
        </div>
      )}

      {step === 'examples' && (
        <Card>
          <ul className="space-y-3">
            {l.examples.map((e, i) => (
              <li key={i} className="rounded-xl border border-slate-200 p-3 dark:border-slate-800">
                <div className="flex items-start gap-2"><span className="en text-lg">{e.en}</span><SpeakButton text={e.en} /></div>
                <div className="text-sm muted">🇮🇹 {e.it}</div>
                {e.note && <div className="mt-1 text-xs text-brand-700 dark:text-brand-300">→ {e.note}</div>}
              </li>
            ))}
          </ul>
        </Card>
      )}

      {step === 'analysis' && (
        <div className="space-y-4">
          {l.breakdown.map((b, i) => (
            <Card key={i}>
              <div className="mb-3 flex items-center gap-2"><span className="en text-lg">{b.sentence}</span><SpeakButton text={b.sentence} /></div>
              <div className="flex flex-wrap gap-2">
                {b.parts.map((p, j) => (
                  <div key={j} className="rounded-xl border border-brand-200 bg-brand-50 px-3 py-2 text-center dark:border-brand-800 dark:bg-brand-900/20">
                    <div className="en">{p.t}</div>
                    <div className="text-[11px] uppercase tracking-wide text-brand-700 dark:text-brand-300">{p.role}</div>
                  </div>
                ))}
              </div>
              <div className="mt-3 text-sm muted">🇮🇹 {b.it}</div>
            </Card>
          ))}
        </div>
      )}

      {step === 'errors' && (
        <Card title="Errori tipici degli studenti italiani">
          <div className="space-y-3">
            {l.errors.map((e, i) => (
              <div key={i} className="rounded-xl border border-slate-200 p-3 dark:border-slate-800">
                <div className="text-rose-600 line-through dark:text-rose-400">✗ {e.wrong}</div>
                <div className="font-medium text-emerald-700 dark:text-emerald-300">✓ {e.right} <SpeakButton text={e.right} /></div>
                <div className="mt-1 text-sm muted">{e.why}</div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {step === 'guided' && (
        <Card title="Esercizi guidati" action={<span className="text-xs muted">con suggerimenti</span>}>
          <ExerciseSet items={l.guided} source={`Lezione: ${l.titleIt} (guidati)`} guided onFinish={() => { s.markLesson(l.id, { guidedDone: true, read: true }); s.addLog({ kind: 'lesson', refId: `${l.id}:guided`, score: -1, skill: 'grammar' }) }} finishLabel="Concludi" />
        </Card>
      )}

      {step === 'practice' && (
        <Card title="Esercizi autonomi">
          <ExerciseSet items={l.practice} source={`Lezione: ${l.titleIt} (autonomi)`} onFinish={(r) => { s.markLesson(l.id, { practiceDone: true, read: true }); s.addLog({ kind: 'lesson', refId: `${l.id}:practice`, score: r.correct / r.total, correct: r.correct, total: r.total, skill: 'grammar' }) }} finishLabel="Concludi" />
        </Card>
      )}

      {step === 'test' && (
        <Card title="Verifica finale" action={<span className="text-xs muted">serve almeno l'80% per completare l'argomento</span>}>
          {!t?.practiceDone && !t?.guidedDone && <p className="mb-3 rounded-xl bg-amber-50 p-3 text-sm text-amber-900 dark:bg-amber-900/20 dark:text-amber-200">Consiglio: fai prima gli esercizi guidati e autonomi.</p>}
          <ExerciseSet items={l.test} source={`Verifica: ${l.titleIt}`} onFinish={(r) => { const pct = r.correct / r.total; s.recordTest(l.id, pct); s.addLog({ kind: 'lesson', refId: `${l.id}:test`, score: pct, correct: r.correct, total: r.total, skill: 'grammar', detail: pct >= 0.8 ? 'superata' : 'non superata' }) }} finishLabel="Vedi il risultato" />
          {t?.testPassed && <p className="mt-4 text-sm text-emerald-700 dark:text-emerald-300">✔ Verifica superata. L'argomento tornerà nel piano per un ripasso programmato.</p>}
        </Card>
      )}

      {step === 'review' && (
        <Card title="Revisione dei tuoi errori su questo argomento">
          {reviewItems.length ? (
            <ExerciseSet items={reviewItems} source={`Revisione errori: ${l.titleIt}`} finishLabel="Concludi" />
          ) : <p className="muted text-sm">Nessun errore aperto su questo argomento. 🎉 Gli errori fatti negli esercizi compaiono qui e nel Quaderno degli errori.</p>}
        </Card>
      )}

      <div className="flex flex-wrap justify-between gap-2">
        {nextStep(step) ? <button className="btn-primary" onClick={() => { if (step === 'errors' || step === 'explain') s.markLesson(l.id, { read: true }); go(nextStep(step)!) }}>Avanti: {STEPS.find((x) => x.id === nextStep(step))?.label.slice(2)} →</button> : <span />}
        <div className="flex gap-2">
          {prev && <Link className="btn-ghost" to={`/lesson/${prev.id}`} onClick={() => setStep('explain')}>← {prev.titleIt}</Link>}
          {next && <Link className="btn-ghost" to={`/lesson/${next.id}`} onClick={() => setStep('explain')}>{next.titleIt} →</Link>}
        </div>
      </div>
    </div>
  )
}

/** Markdown minimo: **grassetto**, *corsivo*, `codice` (il contenuto è statico e controllato). */
export function md(s: string): string {
  return s
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
    .replace(/(^|[^*])\*(?!\s)(.+?)\*(?!\*)/g, '$1<i>$2</i>')
    .replace(/`(.+?)`/g, '<code class="rounded bg-slate-100 px-1 dark:bg-slate-800">$1</code>')
}

