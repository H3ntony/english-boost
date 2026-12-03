import { Link } from 'react-router-dom'
import { useStore } from '../store'
import { buildDailyPlan, MODE_INFO, strategySummary } from '../engine/planner'
import { dayKey } from '../engine/srs'
import { targetExam, topicPriorities } from '../engine/recommender'
import { EXAM_INFO } from '../content/exams'
import { Card, LevelBadge, PageHeader, Progress, cx } from '../ui/components'

const KIND_ICON = { review: '🔁', grammar: '📐', vocab: '🔤', skill: '🎯', exam: '📝' } as const

export default function Plan() {
  const s = useStore()
  const plan = buildDailyPlan(s)
  const today = dayKey()
  const done = s.planDone[today] ?? {}
  const doneMin = plan.tasks.filter((t) => done[t.id]).reduce((a, t) => a + t.minutes, 0)
  const target = targetExam(s)
  const info = EXAM_INFO[target]
  const prio = topicPriorities(s).slice(0, 10)
  const history = Object.entries(s.planDone).filter(([d]) => d !== today).sort((a, b) => b[0].localeCompare(a[0])).slice(0, 7)

  return (
    <div className="space-y-6">
      <PageHeader title="Piano di studio" subtitle={<>Modalità <b>{MODE_INFO[plan.mode].label}</b> · {plan.minutes} minuti al giorno{plan.daysLeft !== null && <> · <b>{plan.daysLeft}</b> giorni all'esame {info.name}</>}</>}>
        <Link to="/profile" className="btn-secondary">Modifica obiettivo</Link>
      </PageHeader>

      <Card title={`Oggi · ${new Date().toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long' })}`}>
        <div className="mb-4 flex items-center gap-3 text-sm"><Progress value={(doneMin / Math.max(1, plan.tasks.reduce((a, t) => a + t.minutes, 0))) * 100} color="bg-emerald-500" /><span className="shrink-0 muted">{doneMin} / {plan.tasks.reduce((a, t) => a + t.minutes, 0)} min</span></div>
        <ol className="space-y-3">
          {plan.tasks.map((t, i) => (
            <li key={t.id} className={cx('rounded-2xl border p-4', done[t.id] ? 'border-emerald-300 bg-emerald-50/60 dark:border-emerald-900 dark:bg-emerald-900/10' : 'border-slate-200 dark:border-slate-800')}>
              <div className="flex flex-wrap items-start gap-3">
                <div className="text-2xl" aria-hidden>{KIND_ICON[t.kind]}</div>
                <div className="min-w-0 flex-1">
                  <div className="font-semibold">{i + 1}. {t.title} <span className="ml-1 text-sm font-normal muted">· {t.minutes} min</span></div>
                  <div className="text-sm">{t.detail}</div>
                  <div className="mt-1 text-xs muted">Perché: {t.why}</div>
                </div>
                <div className="flex gap-2">
                  <Link to={t.link} className="btn-primary">Inizia</Link>
                  <button className={done[t.id] ? 'btn-success' : 'btn-secondary'} onClick={() => s.togglePlanTask(today, t.id)}>{done[t.id] ? '✔ Fatto' : 'Segna fatto'}</button>
                </div>
              </div>
            </li>
          ))}
        </ol>
        {plan.advice.map((a, i) => <p key={i} className="mt-3 text-sm text-amber-700 dark:text-amber-300">⚠️ {a}</p>)}
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="Strategia fino all'esame">
          <ul className="list-disc space-y-1 pl-5 text-sm">{strategySummary(plan.mode, plan.daysLeft, target).map((x, i) => <li key={i}>{x}</li>)}</ul>
          <div className="mt-4 text-sm">
            <div className="h3 mb-1">Come viene costruito il piano</div>
            <p className="muted">Il tempo è diviso in blocchi (ripasso, grammatica, abilità, pratica d'esame, lessico) secondo la modalità. Gli argomenti sono scelti con una regola trasparente: <i>peso per l'esame × (1 − padronanza) × livello × prerequisiti</i>, con priorità extra per gli errori del diagnostico e gli errori aperti.</p>
          </div>
        </Card>
        <Card title="Argomenti prioritari (in ordine)">
          <ol className="space-y-2 text-sm">
            {prio.map((p, i) => (
              <li key={p.lesson.id} className="flex items-start gap-2">
                <span className="w-5 shrink-0 text-right muted">{i + 1}.</span>
                <div className="flex-1"><Link className="font-medium hover:underline" to={`/lesson/${p.lesson.id}`}>{p.lesson.titleIt}</Link> <LevelBadge level={p.lesson.level} /><div className="text-xs muted">{p.reasons.slice(0, 3).join(' · ')}</div></div>
              </li>
            ))}
          </ol>
        </Card>
      </div>

      <Card title={`Struttura ufficiale dell'esame ${info.name}`}>
        <div className="overflow-x-auto">
          <table className="tbl">
            <thead><tr><th>Prova</th><th>Durata</th><th>Parti</th><th>Peso</th></tr></thead>
            <tbody>{info.papers.map((p) => <tr key={p.name}><td className="font-medium">{p.name}</td><td>{p.time}</td><td>{p.parts}</td><td>{p.weight}</td></tr>)}</tbody>
          </table>
        </div>
        <p className="mt-2 text-xs muted">Fonte: <a className="underline" href={info.sources[0].url} target="_blank" rel="noreferrer">{info.sources[0].label}</a>. Dettagli completi in <Link className="underline" to="/exams">Simulazioni d'esame</Link>.</p>
      </Card>

      {history.length > 0 && (
        <Card title="Giorni precedenti">
          <ul className="text-sm">{history.map(([d, t]) => <li key={d}>{new Date(d + 'T12:00:00').toLocaleDateString('it-IT', { weekday: 'short', day: 'numeric', month: 'short' })}: {Object.values(t).filter(Boolean).length} attività completate · {Math.round(s.studyMinutes[d] ?? 0)} min di studio</li>)}</ul>
        </Card>
      )}
    </div>
  )
}
