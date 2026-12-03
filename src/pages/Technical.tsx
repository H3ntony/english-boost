import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { PRO_BY_ID, PRO_UNITS } from '../content/professional'
import { ALL_WORDS, VOCAB } from '../content/vocab'
import { useStore } from '../store'
import { Card, LevelBadge, PageHeader, SourceBadge, SpeakButton, cx } from '../ui/components'
import { AudioPlayer, Transcript } from '../ui/Media'
import { ExerciseSet } from '../ui/Exercise'

export default function Technical() {
  const { id } = useParams()
  const u = id ? PRO_BY_ID[id] : undefined
  const s = useStore()
  if (u) return <UnitView key={u.id} id={u.id} />
  const done = new Set(s.log.filter((l) => l.kind === 'technical').map((l) => l.refId))
  const techCats = VOCAB.filter((c) => c.technical)
  return (
    <div className="space-y-6">
      <PageHeader title="Inglese tecnico e business" subtitle="Unità pensate per uno studente di meccatronica: PLC, sensori, robotica, elettronica, manutenzione, sicurezza, qualità, Industria 4.0, IA, IoT e sistemi embedded; colloqui, riunioni, email e telefonate.">
        <SourceBadge kind="original" />
      </PageHeader>
      {(['technical', 'business'] as const).map((area) => (
        <div key={area}>
          <h2 className="h2 mb-3">{area === 'technical' ? '⚙️ Inglese tecnico' : '💼 Inglese per il lavoro'}</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {PRO_UNITS.filter((x) => x.area === area).map((x) => (
              <Link key={x.id} to={`/technical/${x.id}`} className={cx('card p-4 transition hover:border-brand-400', done.has(x.id) && 'border-emerald-300 dark:border-emerald-900')}>
                <div className="flex items-center gap-2"><span className="text-2xl">{x.icon}</span><LevelBadge level={x.level} />{done.has(x.id) && <span className="text-emerald-600">✔</span>}</div>
                <div className="mt-2 font-semibold">{x.titleIt}</div>
                <div className="en text-sm font-normal muted">{x.title}</div>
              </Link>
            ))}
          </div>
        </div>
      ))}
      <Card title="Vocabolario tecnico">
        <p className="mb-3 text-sm muted">{techCats.reduce((a, c) => a + c.words.length, 0)} parole tecniche con pronuncia, esempio e collocazioni, ripassabili con le flashcard.</p>
        <div className="flex flex-wrap gap-2">{techCats.map((c) => <Link key={c.id} to="/vocabulary" className="chip bg-slate-100 px-3 py-1 text-sm hover:bg-brand-100 dark:bg-slate-800">{c.icon} {c.titleIt} ({c.words.length})</Link>)}</div>
      </Card>
    </div>
  )
}

function UnitView({ id }: { id: string }) {
  const u = PRO_BY_ID[id]
  const s = useStore()
  const [showT, setShowT] = useState(false)
  const words = ALL_WORDS.filter((w) => w.cat === u.vocabCategory).slice(0, 12)
  return (
    <div className="space-y-5">
      <PageHeader title={`${u.icon} ${u.titleIt}`} subtitle={<span className="en font-normal">{u.title}</span>}>
        <LevelBadge level={u.level} /><SourceBadge kind="original" />
        <Link to="/technical" className="btn-secondary">← Unità</Link>
      </PageHeader>
      <Card><p className="leading-relaxed">{u.introIt}</p></Card>
      <Card title="Frasi chiave">
        <ul className="space-y-2">{u.phrases.map((p, i) => <li key={i} className="rounded-xl border border-slate-200 p-3 dark:border-slate-800"><span className="en">{p.en}</span> <SpeakButton text={p.en} /><div className="text-sm muted">{p.it}</div></li>)}</ul>
      </Card>
      <Card title="Dialogo (ascolto)">
        <AudioPlayer lines={u.dialogue} />
        <button className="btn-ghost mt-2 text-sm" onClick={() => setShowT(!showT)}>{showT ? 'Nascondi' : 'Mostra'} testo e traduzione</button>
        {showT && <><Transcript lines={u.dialogue} current={-1} /><p className="mt-3 rounded-xl bg-slate-50 p-3 text-sm dark:bg-slate-800">🇮🇹 {u.dialogueIt}</p></>}
      </Card>
      <Card title="Esercizi">
        <ExerciseSet items={u.exercises} source={`Inglese tecnico: ${u.titleIt}`} onFinish={(r) => s.addLog({ kind: 'technical', refId: u.id, score: r.correct / r.total, correct: r.correct, total: r.total, skill: 'vocabulary' })} />
      </Card>
      {words.length > 0 && (
        <Card title="Parole collegate" action={<Link to="/vocabulary" className="text-sm text-brand-600 hover:underline dark:text-brand-300">Flashcard →</Link>}>
          <ul className="grid gap-2 text-sm sm:grid-cols-2">{words.map((w) => <li key={w.id}><span className="en">{w.en}</span> <SpeakButton text={w.en} /> — {w.it}</li>)}</ul>
        </Card>
      )}
    </div>
  )
}
