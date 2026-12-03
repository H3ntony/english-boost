import { useMemo, useState } from 'react'
import { READING } from '../content/reading'
import type { Level } from '../types/content'
import { useStore } from '../store'
import { Card, LevelBadge, PageHeader, Pill, SourceBadge, SpeakButton, cx } from '../ui/components'
import { QuestionList } from '../ui/QuestionList'

const TYPE_IT: Record<string, string> = { notice: 'Avvisi', email: 'Email', message: 'Messaggi', article: 'Articolo', ad: 'Annuncio', info: 'Informazioni', professional: 'Professionale', technical: 'Tecnico', dialogue: 'Dialogo', story: 'Racconto' }

export default function Reading() {
  const s = useStore()
  const [level, setLevel] = useState<Level | 'all'>('all')
  const [id, setId] = useState<string | null>(null)
  const [gloss, setGloss] = useState(false)
  const [done, setDone] = useState<{ c: number; t: number } | null>(null)
  const [showIt, setShowIt] = useState(false)
  const item = READING.find((x) => x.id === id)
  const questions = useMemo(() => item?.questions.map((q, i) => ({ ...q, id: `${item.id}:q${i}`, topic: 'reading' })) ?? [], [item])
  const list = READING.filter((x) => level === 'all' || x.level === level)
  const doneIds = new Set(s.log.filter((l) => l.kind === 'reading').map((l) => l.refId))

  const highlighted = useMemo(() => {
    if (!item || !gloss) return null
    const words = item.glossary.map((g) => g.w).sort((a, b) => b.length - a.length).map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    if (!words.length) return null
    const re = new RegExp(`\\b(${words.join('|')})\\b`, 'gi')
    return item.text.split(re).map((p, i) => {
      const g = item.glossary.find((x) => x.w.toLowerCase() === p.toLowerCase())
      return g ? <mark key={i} className="rounded bg-amber-200 px-0.5 dark:bg-amber-700/60" title={g.it}>{p}</mark> : <span key={i}>{p}</span>
    })
  }, [item, gloss])

  if (item) return (
    <div className="space-y-5">
      <PageHeader title={item.title}>
        <LevelBadge level={item.level} /><Pill>{TYPE_IT[item.type]}</Pill><SourceBadge kind="original" />
        <button className="btn-secondary" onClick={() => { setId(null); setDone(null); setShowIt(false); setGloss(false) }}>← Elenco</button>
      </PageHeader>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="Testo" action={<div className="flex gap-2"><SpeakButton text={item.text} label="leggi" /><button className={cx('btn-ghost px-2 py-1 text-xs', gloss && 'bg-amber-100 dark:bg-amber-900/30')} onClick={() => setGloss(!gloss)}>📒 Glossario</button></div>}>
          <div className="en whitespace-pre-wrap font-normal leading-relaxed">{highlighted ?? item.text}</div>
          {gloss && <ul className="mt-4 grid grid-cols-1 gap-1 border-t border-slate-200 pt-3 text-sm sm:grid-cols-2 dark:border-slate-800">{item.glossary.map((g) => <li key={g.w}><b className="en">{g.w}</b> — {g.it}</li>)}</ul>}
          {showIt && <div className="mt-4 rounded-xl bg-slate-50 p-3 text-sm whitespace-pre-wrap dark:bg-slate-800"><div className="mb-1 font-semibold">🇮🇹 Traduzione</div>{item.it}</div>}
          {!showIt && done && <button className="btn-ghost mt-3 text-sm" onClick={() => setShowIt(true)}>Mostra la traduzione</button>}
        </Card>
        <Card title={done ? `Domande · ${done.c}/${done.t}` : 'Domande'}>
          <QuestionList items={questions} source={`Reading: ${item.title}`} onComplete={(c, t) => { setDone({ c, t }); s.addLog({ kind: 'reading', refId: item.id, score: c / t, correct: c, total: t, skill: 'reading' }) }} />
        </Card>
      </div>
    </div>
  )

  return (
    <div className="space-y-6">
      <PageHeader title="Reading Trainer" subtitle="Testi originali di diversi tipi (avvisi, email, articoli, annunci, testi tecnici e professionali) con domande, glossario e traduzione.">
        <SourceBadge kind="original" />
      </PageHeader>
      <div className="flex flex-wrap gap-2">{(['all', 'A1', 'A2', 'B1', 'B2'] as const).map((l) => <button key={l} className={l === level ? 'btn-primary' : 'btn-secondary'} onClick={() => setLevel(l)}>{l === 'all' ? 'Tutti' : l}</button>)}</div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((x) => (
          <button key={x.id} onClick={() => setId(x.id)} className={cx('card p-4 text-left transition hover:border-brand-400', doneIds.has(x.id) && 'border-emerald-300 dark:border-emerald-900')}>
            <div className="flex items-center gap-2"><LevelBadge level={x.level} /><Pill>{TYPE_IT[x.type]}</Pill>{doneIds.has(x.id) && <span className="text-emerald-600">✔</span>}</div>
            <div className="mt-2 font-semibold">{x.title}</div>
            <div className="mt-1 line-clamp-2 text-sm muted">{x.text}</div>
          </button>
        ))}
      </div>
      <Card title="Lettura d'esame">
        <p className="text-sm">Per il formato d'esame usa le <a className="underline" href="#/exams">Simulazioni</a> e, per B1, i <a className="underline" href="#/official">Test ufficiali</a> (Reading Part 1–6 dal PDF originale).</p>
      </Card>
    </div>
  )
}
