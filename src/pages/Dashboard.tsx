import { Link } from 'react-router-dom'
import { useStore } from '../store'
import { LESSONS } from '../content/lessons'
import { ALL_WORDS } from '../content/vocab'
import { dayKey, isLearned, DAY } from '../engine/srs'
import { buildDailyPlan } from '../engine/planner'
import { daysLeft, dueCounts, isTopicComplete, readiness, recommendations, recurringErrors, skillEstimates, SKILL_IT, targetExam } from '../engine/recommender'
import { Card, LevelBadge, PageHeader, Progress, Ring, Stat, cx, fmtMin } from '../ui/components'

export default function Dashboard() {
  const s = useStore()
  const plan = buildDailyPlan(s)
  const today = dayKey()
  const done = s.planDone[today] ?? {}
  const next = plan.tasks.find((t) => !done[t.id])
  const recs = recommendations(s, 6)
  const ready = readiness(s)
  const due = dueCounts(s)
  const left = daysLeft(s.profile?.examDate)
  const completed = LESSONS.filter((l) => isTopicComplete(s.topics[l.id])).length
  const learned = Object.values(s.cards).filter((c) => isLearned(c)).length
  const totalMin = Object.values(s.studyMinutes).reduce((a, b) => a + b, 0)
  const todayMin = s.studyMinutes[today] ?? 0
  const skills = skillEstimates(s)
  const weakest = [...skills].filter((x) => x.value !== null).sort((a, b) => (a.value ?? 0) - (b.value ?? 0))[0]
  const recurring = recurringErrors(s, 5)
  const week = Array.from({ length: 7 }, (_, i) => { const d = dayKey(Date.now() - (6 - i) * DAY); return { d, m: s.studyMinutes[d] ?? 0 } })
  const maxWeek = Math.max(30, ...week.map((w) => w.m))
  const continueLink = next?.link ?? recs[0]?.link ?? '/path'

  return (
    <div className="space-y-6">
      <PageHeader title={s.profile?.name ? `Ciao ${s.profile.name}! 👋` : 'Benvenuto in English Boost 👋'} subtitle="Piattaforma intensiva di inglese e preparazione agli esami Cambridge A2 Key, B1 Preliminary e B2 First.">
        <Link to={continueLink} className="btn-primary px-5 py-3 text-base">▶ Continua a studiare</Link>
      </PageHeader>

      {(!s.profile || !s.diagnostic) && (
        <div className="grid gap-4 md:grid-cols-2">
          {!s.profile && (
            <Card className="border-brand-300 bg-brand-50/60 dark:bg-brand-900/20">
              <div className="h3">1 · Imposta il tuo obiettivo</div>
              <p className="muted my-2 text-sm">Certificazione, data dell'esame, minuti al giorno e abilità su cui concentrarti: servono per costruire il piano di studio.</p>
              <Link to="/profile" className="btn-primary">Imposta profilo</Link>
            </Card>
          )}
          {!s.diagnostic && (
            <Card className="border-amber-300 bg-amber-50/60 dark:bg-amber-900/20">
              <div className="h3">2 · Fai il test diagnostico</div>
              <p className="muted my-2 text-sm">Test adattivo (parte facile, diventa più difficile): determina il tuo livello per abilità, le lacune e il percorso personalizzato. Circa 20–30 minuti.</p>
              <Link to="/diagnostic" className="btn-primary">Inizia il test</Link>
            </Card>
          )}
        </div>
      )}

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label="Livello stimato" value={s.diagnostic ? <LevelBadge level={s.diagnostic.overall} /> : '—'} hint={s.diagnostic ? 'dal test diagnostico' : 'fai il test diagnostico'} to="/diagnostic" />
        <Stat label="Obiettivo" value={s.profile?.target ? `${s.profile.target === 'A2' ? 'A2 Key' : s.profile.target === 'B1' ? 'B1 Preliminary' : 'B2 First'}` : '—'} hint={left !== null ? `${left} giorni all'esame` : 'imposta la data'} to="/profile" />
        <Stat label="Tempo di studio" value={fmtMin(todayMin)} hint={`oggi · totale ${fmtMin(totalMin)}`} />
        <Stat label="Vocabolario appreso" value={`${learned}`} hint={`su ${ALL_WORDS.length} parole · ${due.cardsDue} da ripassare`} to="/vocabulary" />
        <Stat label="Argomenti completati" value={`${completed}/${LESSONS.length}`} hint="verifica finale superata" to="/path" />
        <Stat label="Da ripassare" value={`${due.topicsDue.length}`} hint="argomenti in scadenza oggi" to="/grammar" />
        <Stat label="Errori aperti" value={`${due.openErrors}`} hint={`${due.errorsDue} da recuperare ora`} to="/errors" />
        <Stat label="Abilità più debole" value={weakest ? SKILL_IT[weakest.skill] : '—'} hint={weakest ? `${Math.round((weakest.value ?? 0) * 100)}% · ${weakest.source}` : 'servono più dati'} />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card title={`Preparazione ${targetExam(s)}`} className="lg:col-span-1">
          <div className="flex items-center gap-4">
            <Ring value={ready.pct} label="pronto" />
            <div className="flex-1 space-y-2 text-xs">
              {ready.parts.map((p) => (
                <div key={p.label}>
                  <div className="flex justify-between"><span>{p.label}</span><span className="font-semibold">{p.pct}%</span></div>
                  <Progress value={p.pct} />
                </div>
              ))}
            </div>
          </div>
          <p className="mt-3 text-xs muted">Stima interna basata sui tuoi progressi nella piattaforma: non è una previsione del punteggio Cambridge né una garanzia di superamento.</p>
        </Card>

        <Card title="Oggi" className="lg:col-span-2" action={<Link to="/plan" className="text-sm text-brand-600 hover:underline dark:text-brand-300">Piano completo →</Link>}>
          <ol className="space-y-2">
            {plan.tasks.map((t, i) => (
              <li key={t.id} className={cx('flex items-start gap-3 rounded-xl border p-3', done[t.id] ? 'border-emerald-200 bg-emerald-50/50 dark:border-emerald-900 dark:bg-emerald-900/10' : 'border-slate-200 dark:border-slate-800')}>
                <input type="checkbox" className="mt-1 h-4 w-4 accent-emerald-600" checked={!!done[t.id]} onChange={() => s.togglePlanTask(today, t.id)} aria-label={`Segna come fatto: ${t.title}`} />
                <div className="min-w-0 flex-1">
                  <Link to={t.link} className={cx('font-medium hover:underline', done[t.id] && 'line-through opacity-60')}>{i + 1}. {t.title}</Link>
                  <div className="text-xs muted">{t.detail}</div>
                </div>
                <span className="shrink-0 text-xs font-semibold muted">{t.minutes} min</span>
              </li>
            ))}
          </ol>
          {plan.advice.map((a, i) => <p key={i} className="mt-2 text-xs text-amber-700 dark:text-amber-300">⚠️ {a}</p>)}
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card title="Prossime attività consigliate" className="lg:col-span-2">
          <div className="space-y-2">
            {recs.map((r) => (
              <Link key={r.id} to={r.link} className="block rounded-xl border border-slate-200 p-3 transition hover:border-brand-400 hover:bg-brand-50/40 dark:border-slate-800 dark:hover:bg-brand-900/10">
                <div className="flex items-center justify-between gap-2"><span className="font-medium">{r.title}</span><span className="text-xs muted">{r.minutes} min</span></div>
                <div className="mt-1 text-xs muted">Perché: {r.reasons.join(' · ')}</div>
              </Link>
            ))}
          </div>
        </Card>
        <div className="space-y-6">
          <Card title="Abilità">
            <div className="space-y-2 text-sm">
              {skills.map((k) => (
                <div key={k.skill}>
                  <div className="flex justify-between"><span>{SKILL_IT[k.skill]}</span><span className="text-xs muted">{k.value === null ? 'n.d.' : `${Math.round(k.value * 100)}%`}</span></div>
                  <Progress value={(k.value ?? 0) * 100} color={k === weakest ? 'bg-rose-500' : 'bg-brand-500'} />
                </div>
              ))}
            </div>
          </Card>
          <Card title="Errori ricorrenti">
            {recurring.length ? (
              <ul className="space-y-1 text-sm">{recurring.map((r) => <li key={r.topic} className="flex justify-between"><Link to={`/errors?topic=${r.topic}`} className="hover:underline">{r.title}</Link><span className="chip bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-200">{r.count}</span></li>)}</ul>
            ) : <p className="muted text-sm">Nessun errore registrato finora.</p>}
          </Card>
          <Card title="Ultimi 7 giorni">
            <div className="flex h-24 items-end gap-2">
              {week.map((w) => (
                <div key={w.d} className="flex flex-1 flex-col items-center gap-1">
                  <div className="w-full rounded-t bg-brand-400 dark:bg-brand-600" style={{ height: `${(w.m / maxWeek) * 80}px` }} title={`${w.d}: ${fmtMin(w.m)}`} />
                  <span className="text-[10px] muted">{new Date(w.d + 'T12:00:00').toLocaleDateString('it-IT', { weekday: 'short' })}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
