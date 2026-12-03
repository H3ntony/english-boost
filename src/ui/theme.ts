/** Preferenze di interfaccia salvate in localStorage (separate dai progressi, che stanno in IndexedDB). */
export type Theme = 'light' | 'dark' | 'system'
const KEY = 'eb-theme'

export function getTheme(): Theme {
  try { return (localStorage.getItem(KEY) as Theme) || 'system' } catch { return 'system' }
}

export function applyTheme(t: Theme) {
  const dark = t === 'dark' || (t === 'system' && typeof matchMedia !== 'undefined' && matchMedia('(prefers-color-scheme: dark)').matches)
  document.documentElement.classList.toggle('dark', dark)
}

export function setTheme(t: Theme) {
  try { localStorage.setItem(KEY, t) } catch { /* ignore */ }
  applyTheme(t)
}

const RATE_KEY = 'eb-rate'
export function getRate(): number { try { return Number(localStorage.getItem(RATE_KEY)) || 0.9 } catch { return 0.9 } }
export function setRate(r: number) { try { localStorage.setItem(RATE_KEY, String(r)) } catch { /* ignore */ } }
