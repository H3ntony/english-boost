import { useEffect, useRef, useState } from 'react'
import type { Line } from '../types/content'
import { englishVoices, listen, pauseSpeaking, playLines, recorderAvailable, resumeSpeaking, startRecording, stopSpeaking, sttAvailable, ttsAvailable, type Recording } from '../engine/speech'
import { materialeUrl } from '../content/books'
import { getRate, setRate } from './theme'
import { cx } from './components'

const RATES = [0.7, 0.85, 1, 1.15]

/**
 * Lettore audio basato sulla sintesi vocale del browser (Web Speech API).
 * Play / pausa / stop / riascolta / velocità. Se il TTS non è disponibile mostra il testo come alternativa.
 */
export function AudioPlayer({ lines, showTranscript = false, maxPlays, onPlayed, compact }: { lines: Line[]; showTranscript?: boolean; maxPlays?: number; onPlayed?: (n: number) => void; compact?: boolean }) {
  const [state, setState] = useState<'idle' | 'playing' | 'paused'>('idle')
  const [current, setCurrent] = useState(-1)
  const [rate, setR] = useState(getRate())
  const [plays, setPlays] = useState(0)
  const [voicesReady, setVoicesReady] = useState(false)
  const stopRef = useRef<() => void>(() => {})

  useEffect(() => { englishVoices().then(() => setVoicesReady(true)); return () => { stopRef.current(); stopSpeaking() } }, [])
  useEffect(() => { stopRef.current(); setState('idle'); setCurrent(-1); setPlays(0) }, [lines])

  if (!ttsAvailable()) {
    return (
      <div className="rounded-xl border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900 dark:border-amber-800 dark:bg-amber-900/20 dark:text-amber-200">
        ⚠️ Il tuo browser non supporta la sintesi vocale: l'audio non può essere riprodotto. Ecco il testo da leggere (oppure usa Chrome / Edge).
        <Transcript lines={lines} current={-1} />
      </div>
    )
  }

  const limitReached = maxPlays !== undefined && plays >= maxPlays && state === 'idle'

  const play = (from = 0) => {
    stopRef.current()
    setState('playing')
    const n = plays + 1
    setPlays(n)
    onPlayed?.(n)
    stopRef.current = playLines(lines, { rate, startAt: from, onLine: setCurrent, onDone: () => { setState('idle'); setCurrent(-1) } })
  }

  return (
    <div className={cx('rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800/60', compact && 'p-2')}>
      <div className="flex flex-wrap items-center gap-2">
        {state === 'idle' && <button className="btn-primary" disabled={limitReached} onClick={() => play(0)}>▶ {plays ? 'Riascolta' : 'Ascolta'}</button>}
        {state === 'playing' && <button className="btn-secondary" onClick={() => { pauseSpeaking(); setState('paused') }}>⏸ Pausa</button>}
        {state === 'paused' && <button className="btn-primary" onClick={() => { resumeSpeaking(); setState('playing') }}>▶ Riprendi</button>}
        {state !== 'idle' && <button className="btn-ghost" onClick={() => { stopRef.current(); setState('idle'); setCurrent(-1) }}>⏹ Stop</button>}
        {state !== 'idle' && current > 0 && <button className="btn-ghost" onClick={() => play(Math.max(0, current - 1))} title="Torna alla battuta precedente">⏮</button>}
        <div className="ml-auto flex items-center gap-1 text-xs">
          <span className="muted">Velocità</span>
          {RATES.map((r) => (
            <button key={r} className={cx('rounded-lg px-2 py-1', r === rate ? 'bg-brand-600 text-white' : 'hover:bg-slate-200 dark:hover:bg-slate-700')} onClick={() => { setR(r); setRate(r) }}>{r}×</button>
          ))}
        </div>
      </div>
      <div className="mt-2 text-xs muted">
        {state === 'playing' && current >= 0 ? `🔊 ${lines[current]?.s ?? ''}…` : `Ascolti: ${plays}${maxPlays ? ` / ${maxPlays}` : ''}`} · voce sintetica del browser{!voicesReady && ' (caricamento voci…)'}
      </div>
      {showTranscript && <Transcript lines={lines} current={current} />}
    </div>
  )
}

export function Transcript({ lines, current, hard }: { lines: Line[]; current: number; hard?: { w: string; it: string }[] }) {
  const mark = (t: string) => {
    if (!hard?.length) return t
    const re = new RegExp(`\\b(${hard.map((h) => h.w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})\\b`, 'gi')
    const parts = t.split(re)
    return parts.map((p, i) => {
      const h = hard.find((x) => x.w.toLowerCase() === p.toLowerCase())
      return h ? <mark key={i} className="rounded bg-amber-200 px-0.5 dark:bg-amber-700/60" title={h.it}>{p}</mark> : <span key={i}>{p}</span>
    })
  }
  return (
    <div className="mt-3 space-y-1.5 text-sm">
      {lines.map((l, i) => (
        <p key={i} className={cx('rounded-lg px-2 py-1', i === current && 'bg-brand-100 dark:bg-brand-900/40')}>
          <b className="mr-1">{l.s}:</b><span className="en font-normal">{mark(l.t)}</span>
        </p>
      ))}
    </div>
  )
}

/** Registratore: microfono → registrazione riascoltabile + trascrizione automatica (se disponibile). */
export function Recorder({ onTranscript, onAudio, onStart, seconds }: { onTranscript?: (t: string) => void; onAudio?: (url: string) => void; onStart?: () => void; seconds?: number }) {
  const [rec, setRec] = useState<Recording | null>(null)
  const [url, setUrl] = useState<string | null>(null)
  const [text, setText] = useState('')
  const [interim, setInterim] = useState('')
  const [err, setErr] = useState<string | null>(null)
  const [elapsed, setElapsed] = useState(0)
  const [active, setActive] = useState(false)
  const stopListen = useRef<() => void>(() => {})
  const textRef = useRef('')
  const recRef = useRef<Recording | null>(null)
  recRef.current = rec

  useEffect(() => {
    if (!active) return
    const t = setInterval(() => setElapsed((e) => e + 1), 1000)
    return () => clearInterval(t)
  }, [active])
  useEffect(() => { if (active && seconds && elapsed >= seconds) void stop() }, [elapsed]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => { stopListen.current(); if (url) URL.revokeObjectURL(url) }, [url])
  useEffect(() => () => { recRef.current?.cancel() }, [])

  async function start() {
    setErr(null); setText(''); setInterim(''); textRef.current = ''; setElapsed(0)
    if (url) { URL.revokeObjectURL(url); setUrl(null) }
    stopSpeaking()
    if (!recorderAvailable() && !sttAvailable()) { setErr('Questo browser non supporta né la registrazione né il riconoscimento vocale.'); return }
    if (recorderAvailable()) {
      try { setRec(await startRecording()) } catch { setErr('Microfono non disponibile o permesso negato. Consenti l\'accesso al microfono nel browser.'); return }
    }
    setActive(true)
    onStart?.()
    if (sttAvailable()) {
      stopListen.current = listen(
        (t) => { textRef.current = t.text; setText(t.text); setInterim(t.interim) },
        (m) => setErr(m),
      )
    }
  }

  async function stop() {
    stopListen.current()
    setActive(false)
    if (rec) {
      const blob = await rec.stop()
      const u = URL.createObjectURL(blob)
      setUrl(u)
      onAudio?.(u)
    }
    setRec(null)
    // il riconoscitore può consegnare l'ultimo risultato poco dopo lo stop
    setTimeout(() => { setInterim(''); onTranscript?.(textRef.current) }, 700)
  }

  const recording = active
  return (
    <div className="rounded-xl border border-slate-200 p-3 dark:border-slate-700">
      <div className="flex flex-wrap items-center gap-2">
        {!recording ? <button className="btn-primary" onClick={start}>🎙️ Registra</button> : <button className="btn-danger" onClick={stop}>⏹ Stop ({elapsed}s{seconds ? ` / ${seconds}s` : ''})</button>}
        {url && <audio src={url} controls className="h-9 max-w-full" />}
      </div>
      {sttAvailable() && <p className="mt-2 text-xs muted">La trascrizione usa il riconoscimento vocale del browser: in Chrome/Edge l'audio viene elaborato online dal produttore del browser. La registrazione per il riascolto resta sul tuo dispositivo.</p>}
      {!sttAvailable() && <p className="mt-2 text-xs muted">Trascrizione automatica non disponibile in questo browser (serve Chrome o Edge): puoi comunque registrarti e riascoltarti, oppure scrivere ciò che hai detto qui sotto.</p>}
      {(text || interim) && <p className="mt-2 text-sm"><span className="muted">Trascrizione: </span><span className="en">{text} <span className="opacity-50">{interim}</span></span></p>}
      {!sttAvailable() && !recording && (
        <textarea className="input mt-2" rows={2} placeholder="(Facoltativo) scrivi ciò che hai detto per ricevere il feedback" onBlur={(e) => { textRef.current = e.target.value; onTranscript?.(e.target.value) }} />
      )}
      {err && <p className="mt-2 text-sm text-rose-600">{err}</p>}
    </div>
  )
}

/** Visualizza un PDF della cartella Materiale; se non raggiungibile permette di aprirlo dal computer. */
export function PdfViewer({ file, page, height = '75vh' }: { file: string; page?: number; height?: string }) {
  const [status, setStatus] = useState<'checking' | 'ok' | 'missing'>('checking')
  const [localUrl, setLocalUrl] = useState<string | null>(null)
  const url = materialeUrl(file)
  useEffect(() => {
    let alive = true
    setStatus('checking')
    fetch(url, { method: 'HEAD' }).then((r) => { if (alive) setStatus(r.ok && (r.headers.get('content-type') ?? '').includes('pdf') ? 'ok' : 'missing') }).catch(() => alive && setStatus('missing'))
    return () => { alive = false }
  }, [url])
  useEffect(() => () => { if (localUrl) URL.revokeObjectURL(localUrl) }, [localUrl])

  const src = localUrl ?? (status === 'ok' ? url : null)
  return (
    <div>
      {src ? (
        <iframe key={`${src}#${page}`} title={file} src={`${src}${page ? `#page=${page}` : ''}`} className="w-full rounded-xl border border-slate-200 bg-white dark:border-slate-700" style={{ height }} />
      ) : status === 'checking' ? (
        <div className="muted p-6 text-center">Caricamento PDF…</div>
      ) : (
        <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900 dark:border-amber-800 dark:bg-amber-900/20 dark:text-amber-200">
          Il file <b>{file}</b> non è raggiungibile dal server (la cartella <code>Materiale</code> è servita solo con <code>npm run dev</code> o <code>npm run preview</code>).
          <label className="btn-secondary mt-3 cursor-pointer">📂 Apri il PDF dal computer
            <input type="file" accept="application/pdf" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) setLocalUrl(URL.createObjectURL(f)) }} />
          </label>
        </div>
      )}
      <div className="mt-1 flex flex-wrap gap-2 text-xs muted">
        {page && <span>Pagina {page}</span>}
        {status === 'ok' && <a className="underline" href={`${url}${page ? `#page=${page}` : ''}`} target="_blank" rel="noreferrer">Apri in una nuova scheda ↗</a>}
      </div>
    </div>
  )
}
