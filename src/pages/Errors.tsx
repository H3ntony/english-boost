import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import type { Exercise } from '../types/content'
import type { ErrorEntry } from '../store/types'
import { EXERCISE_BY_ID, LESSON_BY_ID } from '../content/lessons'
import { LISTENING } from '../content/listening'
import { READING } from '../content/reading'
import { PRO_UNITS } from '../content/professional'
import { useStore } from '../store'
import { checkText } from '../engine/answer'
import { LEITNER_DAYS } from '../engine/srs'
import { Card, Empty, PageHeader, Pill, cx, fmtDate } from '../ui/components'
import { ExerciseRunner } from '../ui/Exercise'

/** Tutti gli esercizi ripetibili, indicizzati per id (per rifare esattamente l'esercizio sbagliato). */
const EX_INDEX: Record<string, Exercise> = (() => {
  const m: Record<string, Exercise> = {}
  for (const [k, v] of Object.entries(EXERCISE_BY_ID)) m[k] = v.ex
  for (const l of LISTENING) l.questions.forEach((q, i) => { m[`${l.id}:q${i}`] = { ...q, id: `${l.id}:q${i}`, topic: 'listening' } })
  for (const r of READING) r.questions.forEach((q, i) => { m[`${r.id}:q${i}`] = { ...q, id: `${r.id}:q${i}`, topic: 'reading' } })
  for (const u of PRO_UNITS) for (const e of u.exercises) if (e.id) m[e.id] = e
  return m
})()

const TOPIC_LABEL: Record<string, string> = { listening: 'Ascolto', reading: 'Lettura', general: 'Generale', 'official-b1-reading': 'Test ufficiali B1 – Reading', 'official-b1-listening': 'Test ufficiali B1 – Listening' }
export function topicTitle(t: string): string {
  if (LESSON_BY_ID[t]) return LESSON_BY_ID[t].titleIt
  if (TOPIC_LABEL[t]) return TOPIC_LABEL[t]
  const pro = PRO_UNITS.find((u) => u.id === t)
  if (pro) return `Inglese tecnico: ${pro.titleIt}`
  const m = t.match(/^exam-(A2|B1|B2)-(\w+)$/)
  if (m) return `Simulazione ${m[1]} – ${({ rw: 'Reading & Writing', r: 'Reading', rue: 'Reading & Use of English', l: 'Listening', w: 'Writing', s: 'Speaking' } as Record<string, string>)[m[2]] ?? m[2]}`
  return t
}

export default function Errors() {
  const s = useStore()
  const [params] = useSearchParams()
  const [onlyDue, setOnlyDue] = useState(params.get('due') === '1')
  const [topic, setTopic] = useState(params.get('topic') ?? 'all')
  const [showResolved, setShowResolved] = useState(false)
  const [reviewing, setReviewing] = useState<ErrorEntry[] | null>(null)
  const now = Date.now()

  const topics = useMemo(() => Array.from(new Set(s.errors.map((e) => e.topic))), [s.errors])
  const list = s.errors.filter((e) => (showResolved || !e.resolved) && (!onlyDue || e.due <= now) && (topic === 'all' || e.topic === topic))
  const dueCount = s.errors.filter((e) => !e.resolved && e.due <= now).length
  const open = s.errors.filter((e) => !e.resolved).length
  const resolved = s.errors.filter((e) => e.resolved).length

  if (reviewing) return <Review list={reviewing} onExit={() => setReviewing(null)} />

  return (
    <div className="space-y-6">
      <PageHeader title="Quaderno degli errori" subtitle="Ogni errore viene salvato con domanda, tua risposta, risposta corretta, spiegazione e argomento. Viene riproposto con intervalli crescenti finché non lo risolvi (3 recuperi corretti di fila).">
        <button className="btn-primary" disabled={!dueCount} onClick={() => setReviewing(s.errors.filter((e) => !e.resolved && e.due <= now).slice(0, 20))}>▶ Recupera {dueCount} errori in scadenza</button>
        <button className="btn-secondary" disabled={!list.filter((e) => !e.resolved).length} onClick={() => setReviewing(list.filter((e) => !e.resolved).slice(0, 30))}>Rivedi solo gli errori filtrati</button>
      </PageHeader>
      <div className="grid grid-cols-3 gap-3">
        <div className="card p-4"><div className="text-xs muted">Aperti</div><div className="text-2xl font-bold">{open}</div></div>
        <div className="card p-4"><div className="text-xs muted">Da recuperare ora</div><div className="text-2xl font-bold text-rose-600">{dueCount}</div></div>
        <div className="card p-4"><div className="text-xs muted">Risolti</div><div className="text-2xl font-bold text-emerald-600">{resolved}</div></div>
      </div>
      <Card>
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <label className="flex items-center gap-2"><input type="checkbox" className="accent-brand-600" checked={onlyDue} onChange={(e) => setOnlyDue(e.target.checked)} />Solo in scadenza</label>
          <label className="flex items-center gap-2"><input type="checkbox" className="accent-brand-600" checked={showResolved} onChange={(e) => setShowResolved(e.target.checked)} />Mostra risolti</label>
          <select className="input max-w-xs py-1.5" value={topic} onChange={(e) => setTopic(e.target.value)} aria-label="Filtra per argomento">
            <option value="all">Tutti gli argomenti</option>
            {topics.map((t) => <option key={t} value={t}>{topicTitle(t)} ({s.errors.filter((e) => e.topic === t && !e.resolved).length})</option>)}
          </select>
        </div>
      </Card>
      {list.length === 0 ? (
        <Card><Empty icon="✨" title="Nessun errore da mostrare">Gli errori fatti in lezioni, trainer, simulazioni e test ufficiali compaiono qui automaticamente.</Empty></Card>
      ) : (
        <div className="space-y-3">
          {list.map((e) => (
            <div key={e.id} className={cx('card p-4', e.resolved && 'opacity-60')}>
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <Pill color="brand">{topicTitle(e.topic)}</Pill>
                <span className="muted">{e.source} · {fmtDate(e.date)}</span>
                {e.resolved ? <Pill color="green">risolto</Pill> : e.due <= now ? <Pill color="red">da recuperare</Pill> : <Pill>prossimo ripasso {fmtDate(e.due)}</Pill>}
                <span className="muted">livello {e.box}/{LEITNER_DAYS.length - 1} · {e.reviews} ripassi</span>
                <button className="ml-auto text-rose-600 hover:underline" onClick={() => s.deleteError(e.id)}>Elimina</button>
              </div>
              <div className="mt-2 text-sm">{e.question}</div>
              <div className="mt-1 text-sm">Tua risposta: <span className="text-rose-600 line-through dark:text-rose-400">{e.given}</span> → <b className="text-emerald-700 dark:text-emerald-300">{e.correct}</b></div>
              <div className="mt-1 text-sm muted">📘 {e.explanation}</div>
              {e.exRef?.lessonId && <Link to={`/lesson/${e.exRef.lessonId}`} className="mt-1 inline-block text-xs text-brand-600 hover:underline dark:text-brand-300">Rivedi la lezione →</Link>}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function Review({ list, onExit }: { list: ErrorEntry[]; onExit: () => void }) {
  const s = useStore()
  const [i, setI] = useState(0)
  const [answered, setAnswered] = useState<boolean | null>(null)
  const [typed, setTyped] = useState('')
  const [score, setScore] = useState(0)
  if (i >= list.length) return (
    <Card><Empty icon="🎉" title={`Recupero completato: ${score}/${list.length} corretti`}>Gli errori risolti escono dal quaderno dopo 3 recuperi corretti a intervalli crescenti.<div className="mt-3"><button className="btn-primary" onClick={onExit}>Torna al quaderno</button></div></Empty></Card>
  )
  const e = list[i]
  const ex = EX_INDEX[e.itemId]
  const done = (ok: boolean) => { setAnswered(ok); s.reviewError(e.id, ok); if (ok) setScore((x) => x + 1) }
  const next = () => { setI(i + 1); setAnswered(null); setTyped('') }
  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <div className="flex items-center justify-between text-sm"><span className="muted">Errore {i + 1} di {list.length} · {topicTitle(e.topic)}</span><button className="btn-ghost" onClick={onExit}>Esci</button></div>
      <Card>
        {ex ? (
          <ExerciseRunner key={e.id} ex={ex} source={e.source} record={false} onAnswered={(ok) => done(ok)} />
        ) : (
          <div>
            <p className="mb-1 text-xs muted">{e.source}</p>
            <p className="mb-3">{e.question}</p>
            <input className="input" value={typed} disabled={answered !== null} onChange={(x) => setTyped(x.target.value)} onKeyDown={(x) => { if (x.key === 'Enter' && typed.trim()) done(checkText(typed, e.correct.split(' / ')).verdict === 'correct') }} placeholder="Scrivi la risposta corretta" spellCheck={false} />
            {answered === null ? <button className="btn-primary mt-3" disabled={!typed.trim()} onClick={() => done(checkText(typed, e.correct.split(' / ')).verdict === 'correct')}>Controlla</button> : (
              <div className={cx('mt-3 rounded-xl p-3 text-sm', answered ? 'bg-emerald-50 dark:bg-emerald-900/20' : 'bg-rose-50 dark:bg-rose-900/20')}>{answered ? '✅ Corretto!' : '❌ Non ancora.'} Risposta: <b>{e.correct}</b><div className="muted">{e.explanation}</div></div>
            )}
          </div>
        )}
        {answered !== null && <div className="mt-4 flex justify-end"><button className="btn-primary" autoFocus onClick={next}>Avanti →</button></div>}
      </Card>
    </div>
  )
}
