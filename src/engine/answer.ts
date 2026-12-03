import type { Exercise } from '../types/content'

/** Forme contratte ⇄ forme estese: entrambe sono accettate. */
const CONTRACTIONS: [RegExp, string][] = [
  [/\bwon't\b/g, 'will not'],
  [/\bcan't\b/g, 'cannot'],
  [/\bshan't\b/g, 'shall not'],
  [/\bain't\b/g, 'am not'],
  [/\b(\w+)n't\b/g, '$1 not'],
  [/\bi'm\b/g, 'i am'],
  [/\b(you|we|they)'re\b/g, '$1 are'],
  [/\b(i|you|we|they|who|that)'ve\b/g, '$1 have'],
  [/\b(i|you|he|she|it|we|they|that|there)'ll\b/g, '$1 will'],
  [/\blet's\b/g, 'let us'],
]

/** Normalizza una risposta: minuscole, apostrofi, spazi, punteggiatura finale, contrazioni. */
export function normalize(s: string): string {
  let t = (s || '')
    .toLowerCase()
    .replace(/[’‘`´]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/^[\s"'(]+|[\s.!?;,:"')]+$/g, '')
    .replace(/\s*([,;:!?])\s*/g, '$1 ')
    .replace(/\s+/g, ' ')
    .trim()
  for (const [re, rep] of CONTRACTIONS) t = t.replace(re, rep)
  t = t.replace(/\bcan not\b/g, 'cannot')
  // la punteggiatura interna non conta per la correzione
  t = t.replace(/[,;:!?.]/g, '').replace(/\s+/g, ' ').trim()
  return t
}

/** Varianti normalizzate: 's può essere is/has, 'd può essere would/had. */
export function variants(s: string): string[] {
  const base = normalize(s)
  let out = [base]
  const amb: [RegExp, string[]][] = [
    [/\b(he|she|it|that|there|what|where|who|here)'s\b/, ['is', 'has']],
    [/\b(i|you|he|she|it|we|they|that|there)'d\b/, ['would', 'had']],
  ]
  for (let guard = 0; guard < 4; guard++) {
    let changed = false
    const next: string[] = []
    for (const v of out) {
      const hit = amb.find(([re]) => re.test(v))
      if (!hit) { next.push(v); continue }
      changed = true
      for (const rep of hit[1]) next.push(v.replace(hit[0], `$1 ${rep}`))
    }
    out = next.slice(0, 16)
    if (!changed) break
  }
  return out
}

/** Distanza di Levenshtein (per tollerare un refuso). */
export function levenshtein(a: string, b: string): number {
  if (a === b) return 0
  const m = a.length, n = b.length
  if (!m) return n
  if (!n) return m
  let prev = Array.from({ length: n + 1 }, (_, i) => i)
  for (let i = 1; i <= m; i++) {
    const cur = [i]
    for (let j = 1; j <= n; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1))
    }
    prev = cur
  }
  return prev[n]
}

export type Verdict = 'correct' | 'typo' | 'wrong'
export interface CheckResult { verdict: Verdict; best: string; diff?: WordDiff[] }
export interface WordDiff { w: string; status: 'ok' | 'missing' | 'extra' }

/** Confronto parola per parola (LCS) tra risposta data e risposta attesa. */
export function wordDiff(given: string, expected: string): WordDiff[] {
  const g = normalize(given).split(' ').filter(Boolean)
  const e = normalize(expected).split(' ').filter(Boolean)
  const dp: number[][] = Array.from({ length: g.length + 1 }, () => Array(e.length + 1).fill(0))
  for (let i = g.length - 1; i >= 0; i--)
    for (let j = e.length - 1; j >= 0; j--)
      dp[i][j] = g[i] === e[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1])
  const out: WordDiff[] = []
  let i = 0, j = 0
  while (i < g.length && j < e.length) {
    if (g[i] === e[j]) { out.push({ w: e[j], status: 'ok' }); i++; j++ }
    else if (dp[i + 1][j] >= dp[i][j + 1]) { out.push({ w: g[i], status: 'extra' }); i++ }
    else { out.push({ w: e[j], status: 'missing' }); j++ }
  }
  while (i < g.length) out.push({ w: g[i++], status: 'extra' })
  while (j < e.length) out.push({ w: e[j++], status: 'missing' })
  return out
}

/**
 * Verifica una risposta libera contro l'elenco delle risposte accettate.
 * - correct: identica dopo la normalizzazione
 * - typo: differisce di un solo carattere in una sola parola lunga ≥ 4 (refuso tollerato, ma segnalato)
 * - wrong: altrimenti
 */
export function checkText(given: string, accepted: string[]): CheckResult {
  const gv = variants(given)
  const g = gv[0]
  let best = accepted[0] ?? ''
  let bestDist = Infinity
  for (const a of accepted) {
    const av = variants(a)
    if (av.some((x) => gv.includes(x))) return { verdict: 'correct', best: a }
    const d = levenshtein(av[0], g)
    if (d < bestDist) { bestDist = d; best = a }
  }
  if (g.length > 0) {
    const gw = g.split(' '), bw = normalize(best).split(' ')
    if (gw.length === bw.length) {
      const diffs = gw.map((w, i) => [w, bw[i]] as const).filter(([a, b]) => a !== b)
      if (diffs.length === 1 && diffs[0][1].length >= 4 && levenshtein(diffs[0][0], diffs[0][1]) === 1) {
        return { verdict: 'typo', best }
      }
    }
  }
  return { verdict: 'wrong', best, diff: wordDiff(given, best) }
}

/** Correzione di un esercizio. Per mcq "given" è l'indice come stringa. */
export function checkExercise(ex: Exercise, given: string): CheckResult {
  switch (ex.k) {
    case 'mcq': {
      const ok = Number(given) === ex.a
      return { verdict: ok ? 'correct' : 'wrong', best: ex.o[ex.a] }
    }
    case 'gap':
    case 'wf':
      // per i completamenti di una sola parola il refuso è un errore (l'ortografia conta all'esame)
      return strictSpelling(checkText(given, ex.a))
    case 'kwt':
      return checkText(given, ex.a)
    case 'order':
    case 'fix':
    case 'tr':
      return checkText(given, ex.a)
  }
}

function strictSpelling(r: CheckResult): CheckResult {
  return r.verdict === 'typo' ? { ...r, verdict: 'wrong', diff: undefined } : r
}

/** Risposta corretta "leggibile" per il feedback. */
export function correctAnswerText(ex: Exercise): string {
  switch (ex.k) {
    case 'mcq': return ex.o[ex.a]
    case 'kwt': return `${ex.s.replace('___', ex.a[0].toUpperCase())}`
    case 'gap': case 'wf': return ex.a.join(' / ')
    default: return ex.a[0]
  }
}

/** Domanda "leggibile" per il quaderno degli errori. */
export function questionText(ex: Exercise): string {
  switch (ex.k) {
    case 'mcq': return `${ex.q}  [${ex.o.join(' | ')}]`
    case 'gap': return ex.q
    case 'order': return `Riordina: ${shuffleStable(ex.a[0].replace(/[.?!]$/, '').split(' ')).join(' / ')}`
    case 'fix': return `Correggi: ${ex.q}`
    case 'tr': return `Traduci: ${ex.q}`
    case 'kwt': return `${ex.q} → (${ex.key}) ${ex.s}`
    case 'wf': return `${ex.q} (${ex.root})`
  }
}

/** Mescolamento deterministico (stesso ordine a ogni visualizzazione). */
export function shuffleStable<T>(items: T[], seed = 7): T[] {
  const a = [...items]
  let s = seed + a.length * 31
  for (let i = a.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280
    const j = Math.floor((s / 233280) * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  // evita che il risultato coincida con l'ordine corretto
  if (a.length > 2 && a.every((x, i) => x === items[i])) a.push(a.shift() as T)
  return a
}
