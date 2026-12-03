import type { Line } from '../types/content'
import { normalize, wordDiff, type WordDiff } from './answer'

/* =========================== SINTESI VOCALE (TTS) =========================== */

export const ttsAvailable = (): boolean => typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined'

let voicesCache: SpeechSynthesisVoice[] = []

/** Restituisce le voci inglesi disponibili (alcuni browser le caricano in modo asincrono). */
export function englishVoices(): Promise<SpeechSynthesisVoice[]> {
  if (!ttsAvailable()) return Promise.resolve([])
  const pick = () => window.speechSynthesis.getVoices().filter((v) => /^en[-_]/i.test(v.lang) || /english/i.test(v.name))
  const now = pick()
  if (now.length) { voicesCache = now; return Promise.resolve(now) }
  return new Promise((resolve) => {
    let done = false
    const finish = () => { if (done) return; done = true; voicesCache = pick(); resolve(voicesCache) }
    window.speechSynthesis.addEventListener?.('voiceschanged', finish, { once: true })
    setTimeout(finish, 1500)
  })
}

const PREF_KEY = 'eb-voice'
export function preferredVoiceName(): string | null { try { return localStorage.getItem(PREF_KEY) } catch { return null } }
export function setPreferredVoice(name: string) { try { localStorage.setItem(PREF_KEY, name) } catch { /* ignore */ } }

function rankVoice(v: SpeechSynthesisVoice): number {
  let r = 0
  if (/en[-_]GB/i.test(v.lang)) r += 3
  else if (/en[-_]US/i.test(v.lang)) r += 2
  if (/natural|neural|online|google/i.test(v.name)) r += 2
  return r
}

/** Sceglie una voce: preferita dall'utente, altrimenti la migliore per genere (euristica sul nome). */
export function chooseVoice(gender?: 'm' | 'f', avoid?: SpeechSynthesisVoice | null): SpeechSynthesisVoice | null {
  const list = voicesCache.length ? voicesCache : (ttsAvailable() ? window.speechSynthesis.getVoices().filter((v) => /^en/i.test(v.lang)) : [])
  if (!list.length) return null
  const pref = preferredVoiceName()
  const female = /female|woman|zira|hazel|susan|libby|sonia|jenny|aria|samantha|karen|moira|tessa|serena|kate|fiona|victoria|emma|olivia|amy|salli|joanna|kimberly|ivy|ava|allison|catherine|google uk english female|google us english/i
  const male = /male|man|david|george|ryan|guy|daniel|alex|fred|oliver|arthur|brian|matthew|justin|joey|thomas|james|mark|google uk english male/i
  const byGender = gender ? list.filter((v) => (gender === 'f' ? female.test(v.name) && !/\bmale\b/i.test(v.name.replace(/female/i, '')) : male.test(v.name) && !/female/i.test(v.name))) : []
  if (pref && !gender) { const p = list.find((v) => v.name === pref); if (p) return p }
  const pool = (byGender.length ? byGender : list).filter((v) => v !== avoid)
  const sorted = [...(pool.length ? pool : list)].sort((a, b) => rankVoice(b) - rankVoice(a))
  if (pref) { const p = sorted.find((v) => v.name === pref); if (p && (!gender || byGender.includes(p))) return p }
  return sorted[0] ?? null
}

export interface SpeakOptions { rate?: number; voice?: SpeechSynthesisVoice | null; onEnd?: () => void; onStart?: () => void; onBoundary?: (charIndex: number) => void }

/** Pronuncia un testo singolo. */
export function speak(text: string, o: SpeakOptions = {}): void {
  if (!ttsAvailable()) { o.onEnd?.(); return }
  const u = new SpeechSynthesisUtterance(text)
  u.lang = o.voice?.lang ?? 'en-GB'
  if (o.voice) u.voice = o.voice
  else { const v = chooseVoice(); if (v) { u.voice = v; u.lang = v.lang } }
  u.rate = o.rate ?? 1
  u.onend = () => o.onEnd?.()
  u.onerror = () => o.onEnd?.()
  u.onstart = () => o.onStart?.()
  if (o.onBoundary) u.onboundary = (e) => o.onBoundary?.(e.charIndex)
  window.speechSynthesis.speak(u)
}

export function stopSpeaking() { if (ttsAvailable()) window.speechSynthesis.cancel() }
export function pauseSpeaking() { if (ttsAvailable()) window.speechSynthesis.pause() }
export function resumeSpeaking() { if (ttsAvailable()) window.speechSynthesis.resume() }

/**
 * Riproduce un dialogo battuta per battuta, alternando voci maschili/femminili quando disponibili.
 * Restituisce una funzione per interrompere.
 */
export function playLines(lines: Line[], opts: { rate?: number; startAt?: number; onLine?: (i: number) => void; onDone?: () => void; pauseMs?: number } = {}): () => void {
  let cancelled = false
  if (!ttsAvailable()) { opts.onDone?.(); return () => {} }
  window.speechSynthesis.cancel()
  const speakers = Array.from(new Set(lines.map((l) => l.s)))
  const voiceFor = new Map<string, SpeechSynthesisVoice | null>()
  let prev: SpeechSynthesisVoice | null = null
  for (const s of speakers) {
    const g = lines.find((l) => l.s === s)?.v
    const v = chooseVoice(g, prev)
    voiceFor.set(s, v)
    prev = v
  }
  const step = (i: number) => {
    if (cancelled) return
    if (i >= lines.length) { opts.onDone?.(); return }
    opts.onLine?.(i)
    speak(lines[i].t, {
      rate: opts.rate,
      voice: voiceFor.get(lines[i].s) ?? null,
      onEnd: () => { if (!cancelled) setTimeout(() => step(i + 1), opts.pauseMs ?? 350) },
    })
  }
  step(opts.startAt ?? 0)
  return () => { cancelled = true; window.speechSynthesis.cancel() }
}

/* ========================= RICONOSCIMENTO VOCALE (STT) ========================= */

// Tipi minimi (Web Speech API non è tipizzata in tutte le versioni di lib.dom)
interface SRAlternative { transcript: string; confidence: number }
interface SRResultList { length: number; [i: number]: { isFinal: boolean; length: number; [j: number]: SRAlternative } }
interface SREvent { resultIndex: number; results: SRResultList }
export interface SpeechRec {
  lang: string; continuous: boolean; interimResults: boolean; maxAlternatives: number
  start(): void; stop(): void; abort(): void
  onresult: ((e: SREvent) => void) | null
  onerror: ((e: { error: string }) => void) | null
  onend: (() => void) | null
}

export function sttAvailable(): boolean {
  if (typeof window === 'undefined') return false
  const w = window as unknown as Record<string, unknown>
  return !!(w.SpeechRecognition || w.webkitSpeechRecognition)
}

export function createRecognizer(lang = 'en-GB'): SpeechRec | null {
  if (!sttAvailable()) return null
  const w = window as unknown as Record<string, new () => SpeechRec>
  const Ctor = w.SpeechRecognition || w.webkitSpeechRecognition
  const r = new Ctor()
  r.lang = lang
  r.continuous = true
  r.interimResults = true
  r.maxAlternatives = 3
  return r
}

export interface Transcription { text: string; interim: string; confidence: number | null }

/** Avvia l'ascolto e notifica la trascrizione man mano. Restituisce stop(). */
export function listen(onUpdate: (t: Transcription) => void, onError: (msg: string) => void, onEnd?: () => void, lang = 'en-GB'): () => void {
  const r = createRecognizer(lang)
  if (!r) { onError('Il riconoscimento vocale non è disponibile in questo browser (funziona in Chrome ed Edge).'); return () => {} }
  let finalText = ''
  const confs: number[] = []
  r.onresult = (e) => {
    let interim = ''
    for (let i = e.resultIndex; i < e.results.length; i++) {
      const res = e.results[i]
      if (res.isFinal) { finalText += (finalText ? ' ' : '') + res[0].transcript.trim(); if (res[0].confidence) confs.push(res[0].confidence) }
      else interim += res[0].transcript
    }
    onUpdate({ text: finalText, interim, confidence: confs.length ? confs.reduce((a, b) => a + b, 0) / confs.length : null })
  }
  r.onerror = (e) => {
    const map: Record<string, string> = {
      'not-allowed': 'Permesso microfono negato. Consenti l\'accesso al microfono nelle impostazioni del browser.',
      'no-speech': 'Non ho sentito nulla. Riprova parlando più vicino al microfono.',
      network: 'Il riconoscimento vocale del browser richiede una connessione Internet (Chrome/Edge usano un servizio online).',
      'audio-capture': 'Nessun microfono trovato.',
    }
    onError(map[e.error] ?? `Errore del riconoscimento vocale: ${e.error}`)
  }
  r.onend = () => onEnd?.()
  try { r.start() } catch { onError('Impossibile avviare il riconoscimento vocale.') }
  return () => { try { r.stop() } catch { /* ignore */ } }
}

/* ================================ REGISTRAZIONE ================================ */

export const recorderAvailable = (): boolean => typeof window !== 'undefined' && typeof MediaRecorder !== 'undefined' && !!navigator.mediaDevices?.getUserMedia

export interface Recording { stop: () => Promise<Blob>; cancel: () => void }

export async function startRecording(): Promise<Recording> {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
  const rec = new MediaRecorder(stream)
  const chunks: BlobPart[] = []
  rec.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data) }
  rec.start()
  const release = () => stream.getTracks().forEach((t) => t.stop())
  return {
    stop: () => new Promise<Blob>((resolve) => {
      rec.onstop = () => { release(); resolve(new Blob(chunks, { type: rec.mimeType || 'audio/webm' })) }
      rec.stop()
    }),
    cancel: () => { try { rec.stop() } catch { /* ignore */ } release() },
  }
}

/* ============================ CONFRONTO PRONUNCIA ============================ */

export interface SpeechComparison {
  diff: WordDiff[]
  matched: number
  expected: number
  /** % parole attese riconosciute: NON è una misura scientifica della pronuncia */
  recognisedPct: number
  missing: string[]
  extra: string[]
}

/**
 * Confronta testo atteso e trascrizione del riconoscimento vocale.
 * Le parole "mancanti" sono quelle che il riconoscitore non ha capito: indicano possibili problemi
 * di pronuncia, ma possono dipendere anche da microfono, rumore o accento del motore di riconoscimento.
 */
export function compareSpeech(expected: string, said: string): SpeechComparison {
  const diff = wordDiff(said, expected)
  const exp = normalize(expected).split(' ').filter(Boolean)
  const matched = diff.filter((d) => d.status === 'ok').length
  return {
    diff,
    matched,
    expected: exp.length,
    recognisedPct: exp.length ? Math.round((matched / exp.length) * 100) : 0,
    missing: diff.filter((d) => d.status === 'missing').map((d) => d.w),
    extra: diff.filter((d) => d.status === 'extra').map((d) => d.w),
  }
}

/** Parole chiave presenti in una risposta libera (per il feedback lessicale). */
export function keywordsUsed(said: string, keywords: string[]): { used: string[]; missing: string[] } {
  const s = ' ' + normalize(said) + ' '
  const used: string[] = [], missing: string[] = []
  for (const k of keywords) (s.includes(' ' + normalize(k) + ' ') ? used : missing).push(k)
  return { used, missing }
}
