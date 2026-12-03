import { useEffect, useState } from 'react'
import { WRITING } from '../content/writing'
import { SKILL_BOOK_REFS } from '../content/books'
import type { Level, WritingTask } from '../types/content'
import { useStore } from '../store'
import { analyzeWriting, countWords, type WritingReport } from '../engine/writing'
import { loadSpellChecker, type SpellChecker } from '../engine/spell'
import { BookRefs, Card, LevelBadge, PageHeader, Pill, SourceBadge, SpeakButton, cx, fmtDate } from '../ui/components'
import { WritingFeedback } from '../ui/WritingFeedback'

const TYPE_IT: Record<string, string> = { sentences: 'Frasi', description: 'Descrizione', 'email-informal': 'Email informale', 'email-formal': 'Email formale', message: 'Messaggio', letter: 'Lettera', article: 'Articolo', story: 'Storia', essay: 'Essay', review: 'Recensione', report: 'Report', professional: 'Professionale' }
const REF_KEY: Record<string, string> = { 'email-informal': 'writing-email', 'email-formal': 'writing-email', message: 'writing-email', letter: 'writing-email', professional: 'writing-email', article: 'writing-article', story: 'writing-story', essay: 'writing-essay', review: 'writing-review', report: 'writing-report' }

/** Punteggio interno 0–1 per le statistiche (NON è un punteggio Cambridge). */
export function writingScore(r: WritingReport, minWords: number): number {
  const errs = r.issues.filter((i) => i.severity === 'error' && ['grammar', 'spelling', 'lexis'].includes(i.cat)).length
  const per100 = (errs / Math.max(1, r.stats.words)) * 100
  const len = Math.min(1, r.stats.words / Math.max(1, minWords))
  return Math.max(0, Math.min(1, 1 - per100 / 15)) * len
}

export function useSpell() {
  const [spell, setSpell] = useState<SpellChecker | null>(null)
  const [failed, setFailed] = useState(false)
  useEffect(() => { loadSpellChecker().then((x) => { if (x) setSpell(x); else setFailed(true) }) }, [])
  return { spell, failed }
}

export default function Writing() {
  const [level, setLevel] = useState<Level | 'all'>('all')
  const [task, setTask] = useState<WritingTask | null>(null)
  const list = WRITING.filter((x) => level === 'all' || x.level === level)
  const s = useStore()
  if (task) return <WritingTaskView task={task} onBack={() => setTask(null)} />
  return (
    <div className="space-y-6">
      <PageHeader title="Writing Trainer" subtitle="Scrivi, ricevi una correzione automatica (grammatica, ortografia, lessico, struttura, tempi, coerenza, punteggiatura, registro) con frase originale, frase corretta e spiegazione in italiano. Nessun punteggio Cambridge ufficiale.">
        <SourceBadge kind="original" />
      </PageHeader>
      <div className="flex flex-wrap gap-2">{(['all', 'A1', 'A2', 'B1', 'B2'] as const).map((l) => <button key={l} className={l === level ? 'btn-primary' : 'btn-secondary'} onClick={() => setLevel(l)}>{l === 'all' ? 'Tutti' : l}</button>)}</div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((t) => {
          const n = s.writings.filter((w) => w.taskId === t.id).length
          return (
            <button key={t.id} onClick={() => setTask(t)} className={cx('card p-4 text-left transition hover:border-brand-400', n > 0 && 'border-emerald-300 dark:border-emerald-900')}>
              <div className="flex flex-wrap items-center gap-2"><LevelBadge level={t.level} /><Pill>{TYPE_IT[t.type]}</Pill>{t.exam && <Pill color="brand">{t.exam}</Pill>}</div>
              <div className="mt-2 font-semibold">{t.title}</div>
              <div className="text-xs muted">{t.minWords}{t.maxWords ? `–${t.maxWords}` : '+'} parole · registro {t.register}{n ? ` · ${n} tentativi` : ''}</div>
            </button>
          )
        })}
      </div>
    </div>
  )
}

function WritingTaskView({ task, onBack }: { task: WritingTask; onBack: () => void }) {
  const s = useStore()
  const { spell, failed } = useSpell()
  const draftKey = `eb-draft-${task.id}`
  const [text, setText] = useState(() => localStorage.getItem(draftKey) ?? '')
  const [report, setReport] = useState<WritingReport | null>(null)
  const [checkedText, setCheckedText] = useState('')
  const [showModel, setShowModel] = useState(false)
  const words = countWords(text)
  useEffect(() => { try { localStorage.setItem(draftKey, text) } catch { /* ignore */ } }, [text, draftKey])
  const history = s.writings.filter((w) => w.taskId === task.id)

  function correct() {
    const r = analyzeWriting(text, { minWords: task.minWords, maxWords: task.maxWords, register: task.register, type: task.type, level: task.level }, spell)
    setReport(r); setCheckedText(text)
    const errs = r.issues.filter((i) => i.severity === 'error').length
    s.addWriting({ id: `${task.id}-${Date.now()}`, taskId: task.id, date: Date.now(), text, issues: errs, words: r.stats.words })
    s.addLog({ kind: 'writing', refId: task.id, score: writingScore(r, task.minWords), skill: 'writing', detail: `${r.stats.words} parole, ${errs} errori` })
  }

  return (
    <div className="space-y-5">
      <PageHeader title={task.title}>
        <LevelBadge level={task.level} /><Pill>{TYPE_IT[task.type]}</Pill>{task.exam && <Pill color="brand">{task.exam}</Pill>}<SourceBadge kind="original" />
        <button className="btn-secondary" onClick={onBack}>← Elenco</button>
      </PageHeader>
      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="space-y-5">
          <Card title="Compito">
            <p className="en whitespace-pre-wrap font-normal">{task.prompt}</p>
            <p className="mt-2 text-sm muted">🇮🇹 {task.promptIt}</p>
            <p className="mt-2 text-sm"><b>{task.minWords}{task.maxWords ? `–${task.maxWords}` : '+'}</b> parole · registro <b>{task.register === 'formal' ? 'formale' : task.register === 'informal' ? 'informale' : 'neutro'}</b></p>
            {task.mustInclude?.length ? <p className="mt-1 text-sm">Punti da trattare: {task.mustInclude.map((m) => <span key={m} className="chip mr-1 bg-slate-100 dark:bg-slate-800">{m}</span>)}</p> : null}
            <BookRefs refs={SKILL_BOOK_REFS[REF_KEY[task.type] ?? '']} />
            {task.source && <p className="mt-2 text-xs muted">📎 {task.source}</p>}
          </Card>
          <Card title="Il tuo testo" action={<span className={cx('text-sm', words < task.minWords ? 'text-amber-600' : task.maxWords && words > task.maxWords ? 'text-rose-600' : 'text-emerald-600')}>{words} parole</span>}>
            <textarea className="input min-h-64 font-normal leading-relaxed" value={text} onChange={(e) => setText(e.target.value)} spellCheck={false} placeholder="Scrivi qui… (la bozza viene salvata automaticamente)" />
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <button className="btn-primary" disabled={words < 3} onClick={correct}>Correggi</button>
              <button className="btn-ghost" onClick={() => setShowModel(!showModel)}>{showModel ? 'Nascondi' : 'Mostra'} il modello</button>
              {!spell && !failed && <span className="text-xs muted">caricamento dizionario ortografico…</span>}
              {failed && <span className="text-xs text-amber-600">dizionario non disponibile: controllo ortografico disattivato</span>}
            </div>
          </Card>
          {report && <Card title="Correzione"><WritingFeedback text={checkedText} report={report} /></Card>}
          {showModel && (
            <Card title="Testo modello (originale della piattaforma)">
              <p className="en whitespace-pre-wrap font-normal leading-relaxed">{task.model}</p>
              {task.modelIt && <p className="mt-3 whitespace-pre-wrap text-sm muted">🇮🇹 {task.modelIt}</p>}
            </Card>
          )}
        </div>
        <div className="space-y-5">
          <Card title="Checklist">
            <ul className="space-y-1.5 text-sm">{task.checklist.map((c, i) => <li key={i} className="flex gap-2"><input type="checkbox" className="mt-1 accent-brand-600" aria-label={c} /><span>{c}</span></li>)}</ul>
          </Card>
          <Card title="Frasi utili">
            <ul className="space-y-2 text-sm">{task.usefulPhrases.map((p, i) => <li key={i}><span className="en">{p.en}</span> <SpeakButton text={p.en} /><div className="text-xs muted">{p.it}</div></li>)}</ul>
          </Card>
          {history.length > 0 && (
            <Card title="Tentativi precedenti">
              <ul className="space-y-2 text-sm">{history.slice(0, 6).map((h) => <li key={h.id}><button className="text-left hover:underline" onClick={() => setText(h.text)}>{fmtDate(h.date)} · {h.words} parole · {h.issues} errori</button></li>)}</ul>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
