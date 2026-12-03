import { useEffect, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import type { BookRef, Level } from '../types/content'
import { materialeUrl } from '../content/books'
import { speak, stopSpeaking, ttsAvailable } from '../engine/speech'
import { getRate } from './theme'

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ')

export function PageHeader({ title, subtitle, children }: { title: string; subtitle?: ReactNode; children?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="h1">{title}</h1>
        {subtitle && <p className="muted mt-1 max-w-3xl">{subtitle}</p>}
      </div>
      {children && <div className="flex flex-wrap gap-2">{children}</div>}
    </div>
  )
}

export function Card({ children, className, title, action }: { children: ReactNode; className?: string; title?: ReactNode; action?: ReactNode }) {
  return (
    <section className={cx('card', className)}>
      {(title || action) && (
        <div className="mb-3 flex items-center justify-between gap-2">
          {title && <h2 className="h2">{title}</h2>}
          {action}
        </div>
      )}
      {children}
    </section>
  )
}

export function Progress({ value, className, color = 'bg-brand-500' }: { value: number; className?: string; color?: string }) {
  const v = Math.max(0, Math.min(100, value))
  return (
    <div className={cx('h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800', className)} role="progressbar" aria-valuenow={Math.round(v)} aria-valuemin={0} aria-valuemax={100}>
      <div className={cx('h-full rounded-full transition-all', color)} style={{ width: `${v}%` }} />
    </div>
  )
}

export function Ring({ value, size = 96, label }: { value: number; size?: number; label?: string }) {
  const r = size / 2 - 8
  const c = 2 * Math.PI * r
  const v = Math.max(0, Math.min(100, value))
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} strokeWidth={8} className="fill-none stroke-slate-200 dark:stroke-slate-800" />
        <circle cx={size / 2} cy={size / 2} r={r} strokeWidth={8} strokeLinecap="round" className="fill-none stroke-brand-500 transition-all" strokeDasharray={c} strokeDashoffset={c - (v / 100) * c} />
      </svg>
      <div className="absolute text-center">
        <div className="text-xl font-bold">{Math.round(v)}%</div>
        {label && <div className="text-[10px] uppercase tracking-wide muted">{label}</div>}
      </div>
    </div>
  )
}

const LEVEL_COLOR: Record<string, string> = {
  PreA1: 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200',
  A1: 'bg-sky-100 text-sky-800 dark:bg-sky-900/50 dark:text-sky-200',
  A2: 'bg-teal-100 text-teal-800 dark:bg-teal-900/50 dark:text-teal-200',
  B1: 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-200',
  B2: 'bg-orange-100 text-orange-800 dark:bg-orange-900/50 dark:text-orange-200',
  C1: 'bg-rose-100 text-rose-800 dark:bg-rose-900/50 dark:text-rose-200',
}
export const levelLabel = (l: string) => (l === 'PreA1' ? 'Pre-A1' : l)
export function LevelBadge({ level }: { level: Level | string }) {
  return <span className={cx('chip', LEVEL_COLOR[level] ?? LEVEL_COLOR.PreA1)}>{levelLabel(level)}</span>
}

/** Distinzione obbligatoria tra materiale ufficiale Cambridge e contenuti originali della piattaforma. */
export function SourceBadge({ kind }: { kind: 'official' | 'original' | 'teacher' }) {
  if (kind === 'official') return <span className="chip bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-200" title="Materiale ufficiale Cambridge fornito nella cartella Materiale">🏛️ Ufficiale Cambridge</span>
  if (kind === 'teacher') return <span className="chip bg-violet-100 text-violet-800 dark:bg-violet-900/40 dark:text-violet-200" title="Dal materiale della docente">📎 Materiale docente</span>
  return <span className="chip bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300" title="Esercizio originale creato per la piattaforma">✏️ Originale piattaforma</span>
}

export function Pill({ children, color = 'slate' }: { children: ReactNode; color?: 'slate' | 'green' | 'red' | 'amber' | 'brand' | 'blue' }) {
  const map = {
    slate: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
    green: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200',
    red: 'bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-200',
    amber: 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200',
    brand: 'bg-brand-100 text-brand-800 dark:bg-brand-900/50 dark:text-brand-200',
    blue: 'bg-sky-100 text-sky-800 dark:bg-sky-900/40 dark:text-sky-200',
  }
  return <span className={cx('chip', map[color])}>{children}</span>
}

/** Pulsante per ascoltare una parola/frase con la sintesi vocale. */
export function SpeakButton({ text, className, label, rate }: { text: string; className?: string; label?: string; rate?: number }) {
  const [on, setOn] = useState(false)
  if (!ttsAvailable()) return null
  return (
    <button
      type="button"
      className={cx('inline-flex cursor-pointer items-center gap-1 rounded-lg px-1.5 py-0.5 text-brand-600 hover:bg-brand-50 dark:text-brand-300 dark:hover:bg-brand-900/30', className)}
      title="Ascolta la pronuncia (voce sintetica)"
      aria-label={`Ascolta: ${text}`}
      onClick={(e) => {
        e.stopPropagation()
        if (on) { stopSpeaking(); setOn(false); return }
        stopSpeaking()
        setOn(true)
        speak(text, { rate: rate ?? getRate(), onEnd: () => setOn(false) })
      }}
    >
      {on ? '⏹' : '🔊'}{label && <span className="text-xs">{label}</span>}
    </button>
  )
}

export function Empty({ icon = '📭', title, children }: { icon?: string; title: string; children?: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-2 py-10 text-center">
      <div className="text-4xl">{icon}</div>
      <div className="h3">{title}</div>
      {children && <div className="muted max-w-md text-sm">{children}</div>}
    </div>
  )
}

export function Tabs<T extends string>({ tabs, value, onChange }: { tabs: { id: T; label: ReactNode }[]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="mb-4 flex flex-wrap gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-900" role="tablist">
      {tabs.map((t) => (
        <button key={t.id} role="tab" aria-selected={value === t.id} className={cx('btn px-3 py-1.5', value === t.id ? 'bg-white shadow-sm dark:bg-slate-700' : 'text-slate-600 hover:bg-white/60 dark:text-slate-400 dark:hover:bg-slate-800')} onClick={() => onChange(t.id)}>
          {t.label}
        </button>
      ))}
    </div>
  )
}

/** Collegamenti alle pagine dei libri forniti (si aprono nel visualizzatore PDF del browser). */
export function BookRefs({ refs }: { refs?: BookRef[] }) {
  if (!refs?.length) return null
  return (
    <div className="mt-2 flex flex-wrap gap-2">
      {refs.map((r, i) => (
        <a key={i} href={materialeUrl(r.file, r.page)} target="_blank" rel="noreferrer" className="chip bg-violet-50 text-violet-800 hover:bg-violet-100 dark:bg-violet-900/30 dark:text-violet-200" title={`${r.file} – pagina PDF ${r.page}`}>
          📖 {r.label} (p. {r.page})
        </a>
      ))}
    </div>
  )
}

export function Stat({ label, value, hint, to }: { label: string; value: ReactNode; hint?: ReactNode; to?: string }) {
  const body = (
    <div className="card h-full p-4 transition hover:border-brand-300">
      <div className="text-xs font-medium uppercase tracking-wide muted">{label}</div>
      <div className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">{value}</div>
      {hint && <div className="mt-1 text-xs muted">{hint}</div>}
    </div>
  )
  return to ? <Link to={to}>{body}</Link> : body
}

export function Modal({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: ReactNode }) {
  useEffect(() => {
    if (!open) return
    const h = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [open, onClose])
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={onClose}>
      <div className="card max-h-[90vh] w-full max-w-lg overflow-auto fade-in" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label={title}>
        <div className="mb-3 flex items-center justify-between"><h2 className="h2">{title}</h2><button className="btn-ghost px-2" onClick={onClose} aria-label="Chiudi">✕</button></div>
        {children}
      </div>
    </div>
  )
}

export function fmtMin(m: number): string {
  const r = Math.round(m)
  if (r < 60) return `${r} min`
  return `${Math.floor(r / 60)} h ${r % 60 ? `${r % 60} min` : ''}`.trim()
}

export function fmtDate(t: number): string {
  return new Date(t).toLocaleDateString('it-IT', { day: '2-digit', month: 'short', year: 'numeric' })
}

export function Timer({ seconds, warnAt = 300 }: { seconds: number; warnAt?: number }) {
  const m = Math.floor(Math.max(0, seconds) / 60), s = Math.max(0, seconds) % 60
  return <span className={cx('font-mono text-lg font-semibold tabular-nums', seconds <= warnAt ? 'text-rose-600' : '')}>⏱ {String(m).padStart(2, '0')}:{String(s).padStart(2, '0')}</span>
}
