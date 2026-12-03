import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { EXAM_INFO, GENERAL_SOURCES, MOCK_EXAMS } from '../content/exams'
import { SKILL_BOOK_REFS } from '../content/books'
import type { ExamId } from '../types/content'
import { useStore } from '../store'
import { BookRefs, Card, PageHeader, SourceBadge, Tabs, cx, fmtDate } from '../ui/components'
import { targetExam } from '../engine/recommender'

export default function Exams() {
  const s = useStore()
  const nav = useNavigate()
  const [ex, setEx] = useState<ExamId>(targetExam(s))
  const info = EXAM_INFO[ex]
  const mock = MOCK_EXAMS.find((m) => m.exam === ex)!
  const attempts = s.examAttempts.filter((a) => a.mockId === mock.id)

  return (
    <div className="space-y-6">
      <PageHeader title="Simulazioni d'esame" subtitle="Percorsi Cambridge separati: struttura ufficiale verificata sulle fonti Cambridge English e simulazioni ORIGINALI nello stesso formato (complete o parziali), con timer, navigazione, salvataggio e correzione automatica." />
      <Tabs<ExamId> tabs={[{ id: 'A2', label: 'A2 Key' }, { id: 'B1', label: 'B1 Preliminary' }, { id: 'B2', label: 'B2 First' }]} value={ex} onChange={setEx} />

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <Card title={<>Struttura ufficiale · {info.name} <SourceBadge kind="official" /></>}>
          <div className="space-y-4">
            {info.papers.map((p) => (
              <div key={p.name} className="rounded-xl border border-slate-200 p-3 dark:border-slate-800">
                <div className="flex flex-wrap items-baseline justify-between gap-2"><span className="font-semibold">{p.name}</span><span className="text-sm muted">{p.time} · {p.parts} · peso {p.weight}</span></div>
                <ul className="mt-1 list-disc pl-5 text-sm">{p.detail.map((d) => <li key={d}>{d}</li>)}</ul>
              </div>
            ))}
            <div className="grid gap-3 md:grid-cols-2">
              <div className="text-sm"><div className="font-semibold">Criteri Writing</div>{info.writingCriteria.join(' · ')}</div>
              <div className="text-sm"><div className="font-semibold">Criteri Speaking</div>{info.speakingCriteria.join(' · ')}</div>
            </div>
            <div className="text-sm">
              <div className="font-semibold">Risultati (Cambridge English Scale)</div>
              <table className="tbl mt-1"><tbody>{info.scale.map((x) => <tr key={x.range}><td className="font-mono">{x.range}</td><td>{x.result}</td></tr>)}</tbody></table>
            </div>
            {info.notes.map((n) => <p key={n} className="text-sm text-amber-700 dark:text-amber-300">ℹ️ {n}</p>)}
            <div className="text-xs muted">
              Fonti ufficiali: {[...info.sources, ...GENERAL_SOURCES].map((x, i) => <span key={x.url}>{i ? ' · ' : ''}<a className="underline" href={x.url} target="_blank" rel="noreferrer">{x.label}</a></span>)}
            </div>
            {ex === 'B2' && <BookRefs refs={SKILL_BOOK_REFS['b2-exam-info']} />}
          </div>
        </Card>

        <div className="space-y-6">
          <Card title={mock.title} action={<SourceBadge kind="original" />}>
            <p className="mb-3 text-sm muted">{mock.note}</p>
            <button className="btn-primary w-full" onClick={() => nav(`/exams/${mock.id}`)}>▶ Simulazione completa</button>
            <div className="mt-4 space-y-3">
              {mock.papers.map((p) => (
                <div key={p.id} className="rounded-xl border border-slate-200 p-3 dark:border-slate-800">
                  <div className="flex items-center justify-between"><span className="font-medium">{p.title}</span><span className="text-xs muted">{p.minutes} min</span></div>
                  <button className="btn-secondary mt-2 w-full py-1.5 text-xs" onClick={() => nav(`/exams/${mock.id}?paper=${p.id}`)}>Solo questa prova</button>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {p.parts.map((pt) => <Link key={pt.id} to={`/exams/${mock.id}?paper=${p.id}&part=${pt.id}`} className="chip bg-slate-100 hover:bg-brand-100 dark:bg-slate-800 dark:hover:bg-brand-900/40" title={pt.task}>{pt.title}</Link>)}
                  </div>
                </div>
              ))}
            </div>
          </Card>
          {ex === 'B1' && (
            <Card title="Test ufficiali B1"><p className="text-sm">Nel materiale fornito ci sono 4 test ufficiali B1 Preliminary (2020). <Link to="/official" className="underline">Aprili con il foglio risposte →</Link></p></Card>
          )}
          <Card title="Tentativi">
            {attempts.length ? (
              <ul className="space-y-2 text-sm">
                {attempts.map((a) => {
                  const vals = a.result ? Object.values(a.result.byPaper) : []
                  const c = vals.reduce((x, v) => x + v.c, 0), t = vals.reduce((x, v) => x + v.t, 0)
                  return (
                    <li key={a.id} className="flex items-center justify-between gap-2">
                      <Link to={`/exams/${mock.id}?attempt=${a.id}`} className="hover:underline">{fmtDate(a.started)} · {a.partIds ? 'parziale' : a.paperIds.length === mock.papers.length ? 'completa' : a.paperIds.join(', ')}</Link>
                      <span className={cx('chip', a.finished ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200' : 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200')}>{a.finished ? (t ? `${Math.round((c / t) * 100)}%` : 'fatto') : 'da finire'}</span>
                      <button className="text-xs text-rose-600 hover:underline" onClick={() => s.deleteAttempt(a.id)} aria-label="Elimina tentativo">✕</button>
                    </li>
                  )
                })}
              </ul>
            ) : <p className="text-sm muted">Nessun tentativo.</p>}
          </Card>
        </div>
      </div>
    </div>
  )
}
