import { useEffect, useRef, useState, type ReactNode } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { useStore } from '../store'
import { dayKey } from '../engine/srs'
import { dueCounts, daysLeft } from '../engine/recommender'
import { getTheme, setTheme, type Theme } from './theme'
import { cx } from './components'

const NAV: { to: string; label: string; icon: string; group?: string }[] = [
  { to: '/', label: 'Dashboard', icon: '🏠' },
  { to: '/plan', label: 'Piano di studio', icon: '📅' },
  { to: '/diagnostic', label: 'Test diagnostico', icon: '🧭' },
  { to: '/path', label: 'Percorso', icon: '🗺️', group: 'Studia' },
  { to: '/grammar', label: 'Grammatica', icon: '📐' },
  { to: '/vocabulary', label: 'Vocabolario', icon: '🔤' },
  { to: '/listening', label: 'Ascolto', icon: '🎧' },
  { to: '/reading', label: 'Lettura', icon: '📖' },
  { to: '/writing', label: 'Scrittura', icon: '✍️' },
  { to: '/speaking', label: 'Parlato', icon: '🗣️' },
  { to: '/technical', label: 'Inglese tecnico e business', icon: '⚙️' },
  { to: '/exams', label: 'Simulazioni d\'esame', icon: '📝', group: 'Esame' },
  { to: '/official', label: 'Test ufficiali B1', icon: '🏛️' },
  { to: '/errors', label: 'Quaderno degli errori', icon: '❗' },
  { to: '/materials', label: 'Materiale e fonti', icon: '📚', group: 'Altro' },
  { to: '/profile', label: 'Profilo e obiettivo', icon: '👤' },
  { to: '/settings', label: 'Impostazioni e backup', icon: '🔧' },
]

/** Conta il tempo di studio: 30 secondi alla volta, solo se la pagina è visibile e c'è stata attività recente. */
function useStudyTimer() {
  const add = useStore((s) => s.addStudyMinutes)
  const hydrated = useStore((s) => s.hydrated)
  const last = useRef(Date.now())
  useEffect(() => {
    const mark = () => { last.current = Date.now() }
    const evs = ['pointerdown', 'keydown', 'scroll', 'touchstart'] as const
    evs.forEach((e) => window.addEventListener(e, mark, { passive: true }))
    const t = setInterval(() => {
      if (!hydrated || document.visibilityState !== 'visible') return
      const speaking = typeof window !== 'undefined' && 'speechSynthesis' in window && window.speechSynthesis.speaking
      if (Date.now() - last.current < 120000 || speaking) add(dayKey(), 0.5)
    }, 30000)
    return () => { evs.forEach((e) => window.removeEventListener(e, mark)); clearInterval(t) }
  }, [add, hydrated])
}

export function Layout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const [theme, setT] = useState<Theme>(getTheme())
  const loc = useLocation()
  const state = useStore()
  useStudyTimer()
  useEffect(() => { setOpen(false); window.scrollTo(0, 0) }, [loc.pathname])
  useEffect(() => {
    if (theme !== 'system') return
    const mq = matchMedia('(prefers-color-scheme: dark)')
    const h = () => setTheme('system')
    mq.addEventListener('change', h)
    return () => mq.removeEventListener('change', h)
  }, [theme])

  const due = dueCounts(state)
  const left = daysLeft(state.profile?.examDate)
  const badge: Record<string, number> = { '/errors': due.errorsDue, '/vocabulary': due.cardsDue }

  const nav = (
    <nav className="flex flex-col gap-0.5 p-3" aria-label="Navigazione principale">
      {NAV.map((n) => (
        <div key={n.to}>
          {n.group && <div className="mb-1 mt-4 px-3 text-[11px] font-semibold uppercase tracking-wider muted">{n.group}</div>}
          <NavLink to={n.to} end={n.to === '/'} className={({ isActive }) => cx('flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition', isActive ? 'bg-brand-600 font-medium text-white shadow-sm' : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800')}>
            <span className="w-5 text-center" aria-hidden>{n.icon}</span>
            <span className="flex-1">{n.label}</span>
            {badge[n.to] ? <span className="rounded-full bg-rose-500 px-1.5 text-[11px] font-bold text-white">{badge[n.to]}</span> : null}
          </NavLink>
        </div>
      ))}
    </nav>
  )

  const cycle = () => { const n: Theme = theme === 'light' ? 'dark' : theme === 'dark' ? 'system' : 'light'; setT(n); setTheme(n) }

  return (
    <div className="min-h-screen md:flex">
      <aside className={cx('fixed inset-y-0 left-0 z-40 w-72 transform overflow-y-auto border-r border-slate-200 bg-white transition-transform md:sticky md:top-0 md:h-screen md:translate-x-0 dark:border-slate-800 dark:bg-slate-900', open ? 'translate-x-0' : '-translate-x-full')}>
        <div className="flex items-center gap-3 border-b border-slate-200 px-5 py-4 dark:border-slate-800">
          <img src="./icon.svg" alt="" className="h-9 w-9" />
          <div>
            <div className="font-bold leading-tight text-slate-900 dark:text-white">English Boost</div>
            <div className="text-xs muted">Preparazione Cambridge</div>
          </div>
        </div>
        {state.profile && (
          <div className="mx-3 mt-3 rounded-xl bg-brand-50 px-3 py-2 text-xs text-brand-900 dark:bg-brand-900/30 dark:text-brand-100">
            🎯 Obiettivo <b>{state.profile.target ?? '—'}</b>{left !== null && <> · <b>{left}</b> giorni all'esame</>}
          </div>
        )}
        {nav}
        <div className="border-t border-slate-200 p-3 dark:border-slate-800">
          <button className="btn-ghost w-full justify-start" onClick={cycle} title="Cambia tema">
            {theme === 'light' ? '☀️ Tema chiaro' : theme === 'dark' ? '🌙 Tema scuro' : '🖥️ Tema di sistema'}
          </button>
        </div>
      </aside>
      {open && <div className="fixed inset-0 z-30 bg-black/30 md:hidden" onClick={() => setOpen(false)} />}
      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-slate-200 bg-white/90 px-4 py-3 backdrop-blur md:hidden dark:border-slate-800 dark:bg-slate-900/90">
          <button className="btn-ghost px-2" onClick={() => setOpen(true)} aria-label="Apri menu">☰</button>
          <span className="font-semibold">English Boost</span>
        </header>
        <main className="mx-auto max-w-6xl px-4 py-6 md:px-8 md:py-8">{children}</main>
      </div>
    </div>
  )
}
