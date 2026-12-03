import { Fragment, useState } from 'react'
import { CAT_LABEL, type Issue, type IssueCat, type WritingReport } from '../engine/writing'
import { cx } from './components'

const CAT_COLOR: Record<IssueCat, string> = {
  grammar: 'bg-rose-200/80 dark:bg-rose-800/60',
  spelling: 'bg-orange-200/80 dark:bg-orange-800/60',
  lexis: 'bg-violet-200/80 dark:bg-violet-800/60',
  punctuation: 'bg-sky-200/80 dark:bg-sky-800/60',
  register: 'bg-amber-200/80 dark:bg-amber-800/60',
  tense: 'bg-teal-200/80 dark:bg-teal-800/60',
  structure: 'bg-slate-200 dark:bg-slate-700',
  coherence: 'bg-lime-200/80 dark:bg-lime-800/60',
}

/** Testo con gli errori evidenziati per categoria. */
export function HighlightedText({ text, issues }: { text: string; issues: Issue[] }) {
  const [sel, setSel] = useState<Issue | null>(null)
  const spans = issues.filter((i) => i.end > i.start).sort((a, b) => a.start - b.start)
  const parts: { t: string; i?: Issue }[] = []
  let pos = 0
  for (const i of spans) {
    if (i.start < pos) continue
    if (i.start > pos) parts.push({ t: text.slice(pos, i.start) })
    parts.push({ t: text.slice(i.start, i.end), i })
    pos = i.end
  }
  if (pos < text.length) parts.push({ t: text.slice(pos) })
  return (
    <div>
      <div className="whitespace-pre-wrap rounded-xl border border-slate-200 bg-white p-4 leading-8 dark:border-slate-700 dark:bg-slate-900">
        {parts.map((p, k) => p.i ? (
          <button key={k} type="button" onClick={() => setSel(p.i!)} className={cx('rounded px-0.5', CAT_COLOR[p.i.cat], p.i.severity === 'info' && 'opacity-60', sel === p.i && 'ring-2 ring-brand-500')} title={`${CAT_LABEL[p.i.cat]}: ${p.i.msg}`}>{p.t}</button>
        ) : <Fragment key={k}>{p.t}</Fragment>)}
      </div>
      {sel && (
        <div className="mt-2 rounded-xl bg-slate-100 p-3 text-sm dark:bg-slate-800">
          <b>{CAT_LABEL[sel.cat]}</b>: <span className="line-through">{sel.original}</span>{sel.suggestion !== undefined && <> → <b className="text-emerald-700 dark:text-emerald-300">{sel.suggestion || '(eliminare)'}</b></>}
          <div className="mt-1">{sel.msg}</div>
        </div>
      )}
      <div className="mt-2 flex flex-wrap gap-2 text-xs">
        {(Object.keys(CAT_LABEL) as IssueCat[]).filter((c) => c !== 'structure').map((c) => <span key={c} className={cx('chip', CAT_COLOR[c])}>{CAT_LABEL[c]}</span>)}
      </div>
    </div>
  )
}

export function WritingFeedback({ text, report }: { text: string; report: WritingReport }) {
  const global = report.issues.filter((i) => i.end === i.start)
  const errs = report.issues.filter((i) => i.severity === 'error').length
  return (
    <div className="space-y-5 fade-in">
      <div className="flex flex-wrap gap-2 text-sm">
        <span className="chip bg-slate-100 dark:bg-slate-800">📝 {report.stats.words} parole</span>
        <span className="chip bg-slate-100 dark:bg-slate-800">{report.stats.sentences} frasi · {report.stats.paragraphs} paragrafi</span>
        <span className="chip bg-slate-100 dark:bg-slate-800">🔗 {report.stats.connectors.length} connettivi</span>
        <span className={cx('chip', errs ? 'bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-200' : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200')}>{errs ? `${errs} errori rilevati` : 'Nessun errore rilevato dalle regole'}</span>
      </div>

      <div>
        <h3 className="h3 mb-2">Il tuo testo (clicca sulle parti evidenziate)</h3>
        <HighlightedText text={text} issues={report.issues} />
      </div>

      {report.sentences.length > 0 && (
        <div>
          <h3 className="h3 mb-2">Frase originale → frase corretta</h3>
          <div className="space-y-3">
            {report.sentences.map((s, i) => (
              <div key={i} className="rounded-xl border border-slate-200 p-3 dark:border-slate-700">
                <div className="text-sm"><span className="muted">Originale: </span>{s.original}</div>
                {s.corrected !== s.original && <div className="mt-1 text-sm"><span className="muted">Corretta: </span><b className="text-emerald-700 dark:text-emerald-300">{s.corrected}</b></div>}
                <ul className="mt-2 space-y-1 text-sm">
                  {s.issues.map((x, j) => (
                    <li key={j}><span className={cx('chip mr-1', CAT_COLOR[x.cat])}>{CAT_LABEL[x.cat]}</span>{x.msg}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {global.length > 0 && (
        <div>
          <h3 className="h3 mb-2">Osservazioni sul testo</h3>
          <ul className="space-y-1 text-sm">
            {global.map((g, i) => <li key={i}><span className={cx('chip mr-1', CAT_COLOR[g.cat])}>{CAT_LABEL[g.cat]}</span>{g.msg}</li>)}
          </ul>
        </div>
      )}

      <div>
        <h3 className="h3 mb-2">Criteri di valutazione Cambridge (osservazioni, nessun punteggio)</h3>
        <div className="grid gap-3 md:grid-cols-2">
          {report.criteria.map((c) => (
            <div key={c.name} className="rounded-xl bg-slate-50 p-3 text-sm dark:bg-slate-800/60">
              <div className="font-semibold">{c.name}</div>
              <div className="muted mb-1 text-xs">{c.it}</div>
              {c.good.map((g, i) => <div key={i}>✅ {g}</div>)}
              {c.improve.map((g, i) => <div key={i}>➡️ {g}</div>)}
            </div>
          ))}
        </div>
        <p className="mt-2 text-xs muted">La correzione è automatica e basata su regole: individua molti errori tipici, ma non tutti, e non sostituisce la valutazione di un insegnante o di un esaminatore. La piattaforma non assegna punteggi Cambridge ufficiali.</p>
      </div>
    </div>
  )
}
