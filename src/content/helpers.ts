import type { Exercise } from '../types/content'

/** Costruttori compatti per scrivere esercizi nei file di contenuto. */
const arr = (x: string | string[]) => (Array.isArray(x) ? x : [x])

/** Scelta multipla. La posizione della risposta corretta viene bilanciata (vedi balanceOptions). */
export const mcq = (q: string, o: string[], a: number, ex: string, it?: string): Exercise => {
  const b = balanceOptions(o, a, q)
  return { k: 'mcq', q, o: b.o, a: b.a, ex, it }
}
export const gap = (q: string, a: string | string[], ex: string, hint?: string, it?: string): Exercise => ({ k: 'gap', q, a: arr(a), ex, hint, it })
export const order = (a: string | string[], ex: string, it?: string): Exercise => ({ k: 'order', a: arr(a), ex, it })
export const fix = (q: string, a: string | string[], ex: string, it?: string): Exercise => ({ k: 'fix', q, a: arr(a), ex, it })
export const tr = (q: string, a: string | string[], ex: string): Exercise => ({ k: 'tr', q, a: arr(a), ex })
export const kwt = (q: string, key: string, s: string, a: string | string[], ex: string): Exercise => ({ k: 'kwt', q, key, s, a: arr(a), ex })
export const wf = (q: string, root: string, a: string | string[], ex: string): Exercise => ({ k: 'wf', q, root, a: arr(a), ex })

/* ------------------------------------------------------------------------------------------
 * BILANCIAMENTO DELLE OPZIONI
 * Nei contenuti scritti a mano la risposta giusta tende a finire sempre nella stessa posizione.
 * Per evitare che si possa "indovinare la posizione", la risposta corretta viene scambiata con
 * l'opzione in una posizione deterministica (hash del testo della domanda): stesso ordine a ogni
 * visualizzazione, distribuzione uniforme. Le opzioni che sono solo etichette (A–H) non si toccano.
 * ------------------------------------------------------------------------------------------ */
export function hashStr(s: string): number {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) }
  return h >>> 0
}
const isLabelList = (o: string[]) => o.every((x) => /^[A-H]$/.test(x.trim()))

export function balanceOptions(o: string[], a: number, seed: string): { o: string[]; a: number } {
  if (o.length < 2 || a < 0 || a >= o.length || isLabelList(o)) return { o, a }
  const target = hashStr(seed) % o.length
  if (target === a) return { o, a }
  const out = [...o]
  ;[out[a], out[target]] = [out[target], out[a]]
  return { o: out, a: target }
}
