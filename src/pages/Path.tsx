import { Link } from 'react-router-dom'
import { useStore } from '../store'
import { MODULES, lessonsOfModule } from '../content/lessons'
import { isTopicComplete, targetExam } from '../engine/recommender'
import type { TopicStat } from '../store/types'
import { Card, LevelBadge, PageHeader, Progress, cx } from '../ui/components'
import type { PersistedState } from '../store/types'

const MODULE_LEVEL_IDX: Record<number, number> = { 1: 1, 2: 2, 3: 3, 4: 4 } // A1, A2, B1, B2
const LV = ['PreA1', 'A1', 'A2', 'B1', 'B2', 'C1']

export function lessonStatus(t?: TopicStat, now = Date.now()): { label: string; color: string; icon: string } {
  if (!t || (!t.read && t.attempts === 0)) return { label: 'Da iniziare', color: 'text-slate-500', icon: '○' }
  if (isTopicComplete(t) && t.due <= now) return { label: 'Da ripassare', color: 'text-amber-600', icon: '↻' }
  if (isTopicComplete(t)) return { label: 'Completato', color: 'text-emerald-600', icon: '✔' }
  if (t.testBest >= 0 && !t.testPassed) return { label: `Verifica ${Math.round(t.testBest * 100)}% (serve 80%)`, color: 'text-rose-600', icon: '✗' }
  return { label: 'In corso', color: 'text-brand-600', icon: '◐' }
}

export function isModuleUnlocked(s: Pick<PersistedState, 'diagnostic' | 'topics' | 'unlocks'>, n: number): { open: boolean; why: string } {
  if (n === 1) return { open: true, why: 'Modulo di base' }
  if (s.unlocks.includes(n)) return { open: true, why: 'Sbloccato manualmente' }
  const diagIdx = s.diagnostic ? LV.indexOf(s.diagnostic.overall) : 0
  if (diagIdx + 1 >= MODULE_LEVEL_IDX[n]) return { open: true, why: `Sbloccato dal test diagnostico (${s.diagnostic?.overall})` }
  const prev = lessonsOfModule(n - 1)
  const done = prev.filter((l) => isTopicComplete(s.topics[l.id])).length
  if (done / prev.length >= 0.6) return { open: true, why: `Hai completato il ${Math.round((done / prev.length) * 100)}% del modulo precedente` }
  return { open: false, why: `Si sblocca completando il 60% del modulo ${n - 1} (ora ${done}/${prev.length}) o con il test diagnostico` }
}

export default function Path() {
  const s = useStore()
  const target = targetExam(s)
  return (
    <div className="space-y-6">
      <PageHeader title="Percorso di apprendimento" subtitle="Quattro moduli progressivi. Un argomento è completato solo quando superi la verifica finale (almeno 80%), non quando leggi la spiegazione. Il ripasso degli argomenti già iniziati è sempre disponibile." />
      <div className="grid gap-3 md:grid-cols-3">
        <Link to="/vocabulary" className="card p-4 hover:border-brand-300"><div className="h3">🔤 Modulo 5 · Vocabolario</div><p className="text-sm muted">Parole per categoria con traduzione, pronuncia, esempio e collocazioni.</p></Link>
        <Link to="/exams" className="card p-4 hover:border-brand-300"><div className="h3">📝 Modulo 6 · Percorsi Cambridge</div><p className="text-sm muted">Struttura ufficiale, strategie e simulazioni per A2 Key, B1 Preliminary, B2 First.</p></Link>
        <Link to="/technical" className="card p-4 hover:border-brand-300"><div className="h3">⚙️ Inglese tecnico e business</div><p className="text-sm muted">PLC, sensori, robotica, manutenzione, sicurezza, colloqui, email, riunioni.</p></Link>
      </div>
      {MODULES.map((m) => {
        const lessons = lessonsOfModule(m.n)
        const done = lessons.filter((l) => isTopicComplete(s.topics[l.id])).length
        const lock = isModuleUnlocked(s, m.n)
        return (
          <Card key={m.n} className={cx(!lock.open && 'opacity-90')}>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2"><h2 className="h2">Modulo {m.n} · {m.title}</h2><LevelBadge level={m.level} />{!lock.open && <span className="chip bg-slate-200 dark:bg-slate-700">🔒 Bloccato</span>}</div>
                <p className="text-sm muted">{m.desc}</p>
                <p className="text-xs muted">{lock.why}</p>
              </div>
              <div className="w-48"><div className="mb-1 text-right text-xs muted">{done}/{lessons.length} completati</div><Progress value={(done / lessons.length) * 100} color="bg-emerald-500" /></div>
            </div>
            {!lock.open && <button className="btn-secondary mb-3 text-xs" onClick={() => s.unlockModule(m.n)}>Sblocca comunque (se pensi di conoscere già le basi)</button>}
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {lessons.map((l) => {
                const t = s.topics[l.id]
                const st = lessonStatus(t)
                const accessible = lock.open || !!t
                const w = l.weight[target]
                return accessible ? (
                  <Link key={l.id} to={`/lesson/${l.id}`} className="rounded-xl border border-slate-200 p-3 transition hover:border-brand-400 hover:bg-brand-50/40 dark:border-slate-800 dark:hover:bg-brand-900/10">
                    <div className="flex items-start justify-between gap-2"><span className="font-medium">{l.titleIt}</span><span className={cx('text-lg leading-none', st.color)} title={st.label}>{st.icon}</span></div>
                    <div className="en text-xs font-normal muted">{l.title}</div>
                    <div className="mt-2 flex items-center gap-2 text-xs">
                      <span className={st.color}>{st.label}</span>
                      <span className="muted">· {l.minutes} min</span>
                      {w >= 3 && <span className="chip bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200" title={`Peso per ${target}`}>★ {target}</span>}
                    </div>
                    {t && <Progress className="mt-2 h-1" value={t.mastery * 100} />}
                  </Link>
                ) : (
                  <div key={l.id} className="rounded-xl border border-dashed border-slate-300 p-3 opacity-60 dark:border-slate-700">
                    <div className="font-medium">🔒 {l.titleIt}</div>
                    <div className="text-xs muted">{l.title}</div>
                  </div>
                )
              })}
            </div>
          </Card>
        )
      })}
    </div>
  )
}
