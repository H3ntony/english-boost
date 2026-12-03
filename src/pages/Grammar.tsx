import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import type { Exercise, Level } from '../types/content'
import { ALL_GRAMMAR_EXERCISES, LESSONS, LESSON_BY_ID, MODULES } from '../content/lessons'
import { useStore } from '../store'
import { Card, LevelBadge, PageHeader, SourceBadge, Tabs } from '../ui/components'
import { ExerciseSet } from '../ui/Exercise'

type Mode = 'topic' | 'type' | 'mixed' | 'test'
const KINDS: { k: Exercise['k']; label: string }[] = [
  { k: 'mcq', label: 'Scelta multipla' }, { k: 'gap', label: 'Completamento' }, { k: 'order', label: 'Riordino parole' },
  { k: 'fix', label: 'Correzione errori' }, { k: 'tr', label: 'Traduzione IT→EN' }, { k: 'kwt', label: 'Key word transformation' }, { k: 'wf', label: 'Word formation' },
]

function shuffle<T>(a: T[]): T[] { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]] } return b }

export default function Grammar() {
  const [params] = useSearchParams()
  const s = useStore()
  const initialTopic = params.get('topic')
  const [mode, setMode] = useState<Mode>(params.get('mode') === 'mixed' ? 'mixed' : initialTopic ? 'test' : 'topic')
  const [topic, setTopic] = useState(initialTopic ?? LESSONS[0].id)
  const [kind, setKind] = useState<Exercise['k']>('mcq')
  const [level, setLevel] = useState<Level | 'all'>('all')
  const [n, setN] = useState(10)
  const [items, setItems] = useState<Exercise[] | null>(null)
  const [runKey, setRunKey] = useState(0)

  const pool = useMemo(() => ALL_GRAMMAR_EXERCISES.filter((x) => level === 'all' || x.lesson.level === level), [level])
  const studied = useMemo(() => Object.keys(s.topics).filter((t) => LESSON_BY_ID[t] && (s.topics[t].attempts > 0 || s.topics[t].read)), [s.topics])

  function start() {
    let list: Exercise[] = []
    if (mode === 'topic') list = shuffle(ALL_GRAMMAR_EXERCISES.filter((x) => x.lesson.id === topic && x.section !== 'test').map((x) => x.ex)).slice(0, n)
    if (mode === 'test') list = LESSON_BY_ID[topic].test
    if (mode === 'type') list = shuffle(pool.filter((x) => x.ex.k === kind).map((x) => x.ex)).slice(0, n)
    if (mode === 'mixed') {
      const from = studied.length >= 2 ? pool.filter((x) => studied.includes(x.lesson.id)) : pool
      list = shuffle(from.map((x) => x.ex)).slice(0, n)
    }
    setItems(list)
    setRunKey((k) => k + 1)
  }

  const counts = useMemo(() => Object.fromEntries(KINDS.map((k) => [k.k, pool.filter((x) => x.ex.k === k.k).length])), [pool])
  const lesson = LESSON_BY_ID[topic]

  return (
    <div className="space-y-6">
      <PageHeader title="Grammar Trainer" subtitle={`${ALL_GRAMMAR_EXERCISES.length} esercizi originali con correzione immediata e spiegazione. Gli errori finiscono nel Quaderno degli errori.`}>
        <SourceBadge kind="original" />
      </PageHeader>

      <Card>
        <Tabs<Mode> tabs={[{ id: 'topic', label: 'Per argomento' }, { id: 'type', label: 'Per tipo di esercizio' }, { id: 'mixed', label: 'Quiz misto' }, { id: 'test', label: 'Test di argomento' }]} value={mode} onChange={(m) => { setMode(m); setItems(null) }} />
        <div className="flex flex-wrap items-end gap-3">
          {(mode === 'topic' || mode === 'test') && (
            <div className="min-w-64 flex-1">
              <label className="label" htmlFor="topic">Argomento</label>
              <select id="topic" className="input" value={topic} onChange={(e) => { setTopic(e.target.value); setItems(null) }}>
                {MODULES.map((m) => (
                  <optgroup key={m.n} label={`Modulo ${m.n} · ${m.title}`}>
                    {LESSONS.filter((l) => l.module === m.n).map((l) => <option key={l.id} value={l.id}>{l.titleIt} ({l.level})</option>)}
                  </optgroup>
                ))}
              </select>
            </div>
          )}
          {mode === 'type' && (
            <div className="min-w-64 flex-1">
              <label className="label" htmlFor="kind">Tipo di esercizio</label>
              <select id="kind" className="input" value={kind} onChange={(e) => { setKind(e.target.value as Exercise['k']); setItems(null) }}>
                {KINDS.map((k) => <option key={k.k} value={k.k}>{k.label} ({counts[k.k]})</option>)}
              </select>
            </div>
          )}
          {(mode === 'type' || mode === 'mixed') && (
            <div>
              <label className="label" htmlFor="lv">Livello</label>
              <select id="lv" className="input" value={level} onChange={(e) => { setLevel(e.target.value as Level | 'all'); setItems(null) }}>
                <option value="all">Tutti</option>{(['A1', 'A2', 'B1', 'B2'] as Level[]).map((l) => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>
          )}
          {mode !== 'test' && (
            <div>
              <label className="label" htmlFor="n">Domande</label>
              <select id="n" className="input" value={n} onChange={(e) => setN(Number(e.target.value))}>{[5, 10, 15, 20].map((x) => <option key={x}>{x}</option>)}</select>
            </div>
          )}
          <button className="btn-primary" onClick={start}>{items ? 'Nuova serie' : 'Inizia'}</button>
        </div>
        {(mode === 'topic' || mode === 'test') && lesson && (
          <p className="mt-3 text-sm muted"><LevelBadge level={lesson.level} /> {lesson.title} · <Link className="underline" to={`/lesson/${lesson.id}`}>apri la lezione</Link>{mode === 'test' && ' · il test di argomento conta per il ripasso programmato'}</p>
        )}
        {mode === 'mixed' && <p className="mt-3 text-sm muted">{studied.length >= 2 ? `Domande dagli argomenti che hai già studiato (${studied.length}).` : 'Non hai ancora studiato abbastanza argomenti: le domande sono prese da tutti gli argomenti.'}</p>}
      </Card>

      {items && (
        <Card key={runKey}>
          <ExerciseSet
            items={items}
            source={mode === 'test' ? `Test di argomento: ${lesson?.titleIt}` : 'Grammar Trainer'}
            onFinish={(r) => {
              const pct = r.correct / r.total
              s.addLog({ kind: 'grammar', refId: mode === 'test' || mode === 'topic' ? topic : mode, score: pct, correct: r.correct, total: r.total, skill: 'grammar' })
              if (mode === 'test') { if (s.topics[topic]?.testPassed) s.reviewTopic(topic, pct >= 0.8); else s.recordTest(topic, pct) }
            }}
          />
        </Card>
      )}
    </div>
  )
}
