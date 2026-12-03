import { useMemo, useState } from 'react'
import { LISTENING } from '../content/listening'
import type { Level } from '../types/content'
import { useStore } from '../store'
import { Card, LevelBadge, PageHeader, Pill, SourceBadge, cx } from '../ui/components'
import { AudioPlayer, Transcript } from '../ui/Media'
import { QuestionList } from '../ui/QuestionList'

const TYPE_IT: Record<string, string> = { dialogue: 'Dialogo', phone: 'Telefonata', announcement: 'Annuncio', interview: 'Intervista', technical: 'Tecnico', monologue: 'Monologo', work: 'Lavoro' }

export default function Listening() {
  const s = useStore()
  const [level, setLevel] = useState<Level | 'all'>('all')
  const [id, setId] = useState<string | null>(null)
  const [done, setDone] = useState<{ c: number; t: number } | null>(null)
  const [showT, setShowT] = useState(false)
  const list = LISTENING.filter((x) => level === 'all' || x.level === level)
  const item = LISTENING.find((x) => x.id === id)
  const questions = useMemo(() => item?.questions.map((q, i) => ({ ...q, id: `${item.id}:q${i}`, topic: 'listening' })) ?? [], [item])
  const doneIds = new Set(s.log.filter((l) => l.kind === 'listening').map((l) => l.refId))

  if (item) return (
    <div className="space-y-5">
      <PageHeader title={item.title} subtitle={item.context}>
        <LevelBadge level={item.level} /><Pill>{TYPE_IT[item.type]}</Pill><SourceBadge kind="original" />
        <button className="btn-secondary" onClick={() => { setId(null); setDone(null); setShowT(false) }}>← Elenco</button>
      </PageHeader>
      <Card title="1 · Ascolta (senza leggere il testo)">
        <AudioPlayer lines={item.lines} />
        <p className="mt-2 text-xs muted">Strategia: leggi prima le domande, ascolta una volta per l'idea generale, poi riascolta per i dettagli. Puoi rallentare la velocità.</p>
      </Card>
      <Card title="2 · Rispondi">
        <QuestionList items={questions} source={`Listening: ${item.title}`} onComplete={(c, t) => { setDone({ c, t }); setShowT(true); s.addLog({ kind: 'listening', refId: item.id, score: c / t, correct: c, total: t, skill: 'listening' }) }} />
        {!done && <button className="btn-ghost mt-3 text-sm" onClick={() => setShowT(true)}>Mostra comunque la trascrizione</button>}
      </Card>
      {showT && (
        <Card title={done ? `3 · Trascrizione e traduzione · risultato ${done.c}/${done.t}` : '3 · Trascrizione e traduzione'}>
          <div className="grid gap-6 lg:grid-cols-2">
            <div>
              <div className="h3 mb-1">Trascrizione</div>
              <p className="text-xs muted">Le parole evidenziate sono difficili: passa sopra per la traduzione.</p>
              <Transcript lines={item.lines} current={-1} hard={item.hard} />
            </div>
            <div>
              <div className="h3 mb-1">Traduzione italiana</div>
              <div className="space-y-1.5 text-sm">{item.it.map((x, i) => <p key={i}>{x}</p>)}</div>
              <div className="h3 mb-1 mt-4">Parole difficili</div>
              <ul className="text-sm">{item.hard.map((h) => <li key={h.w}><b className="en">{h.w}</b> — {h.it}</li>)}</ul>
            </div>
          </div>
          {item.source && <p className="mt-3 text-xs muted">📎 {item.source}</p>}
        </Card>
      )}
    </div>
  )

  return (
    <div className="space-y-6">
      <PageHeader title="Listening Trainer" subtitle="Ascolti originali letti dalla sintesi vocale del browser (voce sintetica, non registrazioni reali). Dopo le risposte vedi trascrizione, traduzione e parole difficili.">
        <SourceBadge kind="original" />
      </PageHeader>
      <div className="flex flex-wrap gap-2">{(['all', 'A1', 'A2', 'B1', 'B2'] as const).map((l) => <button key={l} className={l === level ? 'btn-primary' : 'btn-secondary'} onClick={() => setLevel(l)}>{l === 'all' ? 'Tutti' : l}</button>)}</div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((x) => (
          <button key={x.id} onClick={() => setId(x.id)} className={cx('card p-4 text-left transition hover:border-brand-400', doneIds.has(x.id) && 'border-emerald-300 dark:border-emerald-900')}>
            <div className="flex items-center gap-2"><LevelBadge level={x.level} /><Pill>{TYPE_IT[x.type]}</Pill>{doneIds.has(x.id) && <span className="text-emerald-600">✔</span>}</div>
            <div className="mt-2 font-semibold">{x.title}</div>
            <div className="text-sm muted">{x.context}</div>
            <div className="mt-1 text-xs muted">{x.questions.length} domande</div>
          </button>
        ))}
      </div>
      <Card title="Ascolti d'esame">
        <p className="text-sm">Per allenarti nel formato d'esame usa le <a className="underline" href="#/exams">Simulazioni</a> (Listening A2, B1, B2) e, per B1, i <a className="underline" href="#/official">Test ufficiali</a>. Gli audio ufficiali dei test B1 non sono presenti nel materiale fornito.</p>
      </Card>
    </div>
  )
}
