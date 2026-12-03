import { useEffect, useMemo, useRef, useState } from 'react'
import type { Exercise } from '../types/content'
import type { ErrorEntry } from '../store/types'
import { checkExercise, correctAnswerText, questionText, shuffleStable, type CheckResult } from '../engine/answer'
import { useStore } from '../store'
import { LESSON_BY_ID } from '../content/lessons'
import { Progress, SpeakButton, cx } from './components'

const KIND_LABEL: Record<Exercise['k'], string> = {
  mcq: 'Scelta multipla', gap: 'Completa', order: 'Riordina le parole', fix: 'Correggi l\'errore', tr: 'Traduci in inglese', kwt: 'Key word transformation', wf: 'Word formation',
}

export interface RunnerProps {
  ex: Exercise
  source: string
  guided?: boolean
  record?: boolean
  exRef?: ErrorEntry['exRef']
  onAnswered?: (correct: boolean, given: string) => void
  autoFocus?: boolean
}

/** Mostra un esercizio di qualsiasi tipo, lo corregge subito e registra il risultato (e l'eventuale errore). */
export function ExerciseRunner({ ex, source, guided, record = true, exRef, onAnswered, autoFocus = true }: RunnerProps) {
  const recordAnswer = useStore((s) => s.recordAnswer)
  const [text, setText] = useState('')
  const [choice, setChoice] = useState<number | null>(null)
  const [picked, setPicked] = useState<number[]>([])
  const [res, setRes] = useState<CheckResult | null>(null)
  const [showHint, setShowHint] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const tiles = useMemo(() => (ex.k === 'order' ? shuffleStable(ex.a[0].replace(/[.?!]$/, '').split(' '), (ex.id ?? ex.a[0]).length) : []), [ex])
  // le opzioni mcq vengono mostrate nell'ordine originale (coerente con le spiegazioni)

  useEffect(() => { setText(''); setChoice(null); setPicked([]); setRes(null); setShowHint(false) }, [ex])
  useEffect(() => { if (autoFocus) inputRef.current?.focus() }, [ex, autoFocus])

  const given = ex.k === 'mcq' ? String(choice ?? '') : ex.k === 'order' ? picked.map((i) => tiles[i]).join(' ') : text
  const canCheck = ex.k === 'mcq' ? choice !== null : given.trim().length > 0

  function check(g = given) {
    if (res) return
    const r = checkExercise(ex, g)
    setRes(r)
    const ok = r.verdict !== 'wrong'
    if (record) {
      const lesson = ex.topic ? LESSON_BY_ID[ex.topic] : undefined
      recordAnswer({
        itemId: ex.id ?? `${source}:${questionText(ex)}`,
        topic: ex.topic ?? 'general',
        correct: ok,
        source,
        question: questionText(ex),
        given: ex.k === 'mcq' ? (ex.o[Number(g)] ?? '') : g,
        correctText: correctAnswerText(ex),
        explanation: ex.ex,
        exRef: exRef ?? (lesson ? { lessonId: lesson.id } : undefined),
      })
    }
    onAnswered?.(ok, g)
  }

  const hint = ex.k === 'gap' ? ex.hint : undefined
  const itHelp = 'it' in ex ? ex.it : undefined

  return (
    <div className="fade-in">
      <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-brand-600 dark:text-brand-300">{KIND_LABEL[ex.k]}</div>

      {ex.k === 'mcq' && (
        <>
          <p className="en mb-3 text-lg">{ex.q}</p>
          <div className="grid gap-2">
            {ex.o.map((o, i) => {
              const isAns = res && i === ex.a
              const isWrongPick = res && i === choice && i !== ex.a
              return (
                <button
                  key={i}
                  disabled={!!res}
                  onClick={() => { setChoice(i); if (!guided) check(String(i)) }}
                  className={cx('btn justify-start border text-left text-base', isAns ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/30' : isWrongPick ? 'border-rose-500 bg-rose-50 dark:bg-rose-900/30' : choice === i ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/30' : 'border-slate-200 bg-white hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700')}
                >
                  <span className="mr-2 font-mono text-xs muted">{String.fromCharCode(65 + i)}</span>{o}
                </button>
              )
            })}
          </div>
        </>
      )}

      {(ex.k === 'gap' || ex.k === 'wf') && (
        <>
          <p className="en mb-3 text-lg">
            {ex.q.split('___').map((p, i, arr) => (
              <span key={i}>{p}{i < arr.length - 1 && <span className="mx-1 inline-block min-w-16 border-b-2 border-brand-400 text-center text-brand-700 dark:text-brand-300">{res ? correctAnswerText(ex).split(' / ')[0] : ' '}</span>}</span>
            ))}
            {ex.k === 'wf' && <span className="ml-2 font-mono text-sm font-bold text-brand-600">({ex.root})</span>}
          </p>
          <input ref={inputRef} className="input" value={text} disabled={!!res} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && canCheck) check() }} placeholder="Scrivi la risposta" autoCapitalize="off" autoCorrect="off" spellCheck={false} />
        </>
      )}

      {ex.k === 'kwt' && (
        <>
          <p className="en mb-2 text-lg">{ex.q}</p>
          <p className="mb-2"><span className="chip bg-slate-900 font-mono text-white dark:bg-white dark:text-slate-900">{ex.key}</span> <span className="muted text-xs">(non modificare la parola; 2–5 parole in totale)</span></p>
          <p className="en mb-3 text-lg">{ex.s.replace('___', '________')}</p>
          <input ref={inputRef} className="input" value={text} disabled={!!res} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && canCheck) check() }} placeholder="Parole mancanti" autoCapitalize="off" spellCheck={false} />
        </>
      )}

      {(ex.k === 'fix' || ex.k === 'tr') && (
        <>
          <p className={cx('mb-3 text-lg', ex.k === 'fix' ? 'en line-through decoration-rose-400/70' : 'font-medium')}>{ex.q}</p>
          <input ref={inputRef} className="input" value={text} disabled={!!res} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && canCheck) check() }} placeholder={ex.k === 'fix' ? 'Riscrivi la frase corretta' : 'Traduzione in inglese'} autoCapitalize="sentences" spellCheck={false} />
        </>
      )}

      {ex.k === 'order' && (
        <>
          <div className="mb-3 min-h-12 rounded-xl border-2 border-dashed border-slate-300 p-2 dark:border-slate-700">
            {picked.length === 0 && <span className="muted text-sm">Tocca le parole nell'ordine giusto…</span>}
            <div className="flex flex-wrap gap-2">
              {picked.map((ti, i) => (
                <button key={i} disabled={!!res} className="btn-secondary px-3 py-1" onClick={() => setPicked(picked.filter((_, j) => j !== i))}>{tiles[ti]}</button>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {tiles.map((w, i) => (
              <button key={i} disabled={!!res || picked.includes(i)} className={cx('btn-secondary px-3 py-1', picked.includes(i) && 'opacity-30')} onClick={() => setPicked([...picked, i])}>{w}</button>
            ))}
          </div>
        </>
      )}

      {guided && !res && (hint || itHelp) && (
        <div className="mt-3">
          {!showHint ? <button className="btn-ghost px-2 py-1 text-xs" onClick={() => setShowHint(true)}>💡 Suggerimento</button> : (
            <div className="rounded-xl bg-amber-50 p-3 text-sm text-amber-900 dark:bg-amber-900/20 dark:text-amber-200">{hint && <div>💡 {hint}</div>}{itHelp && <div>🇮🇹 {itHelp}</div>}</div>
          )}
        </div>
      )}

      {!res && !(ex.k === 'mcq' && !guided) && (
        <div className="mt-4"><button className="btn-primary" disabled={!canCheck} onClick={() => check()}>Controlla</button></div>
      )}

      {res && <Feedback ex={ex} res={res} given={given} />}
    </div>
  )
}

function Feedback({ ex, res, given }: { ex: Exercise; res: CheckResult; given: string }) {
  const ok = res.verdict !== 'wrong'
  return (
    <div className={cx('mt-4 rounded-xl border p-4 fade-in', ok ? 'border-emerald-300 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-900/20' : 'border-rose-300 bg-rose-50 dark:border-rose-800 dark:bg-rose-900/20')} role="status">
      <div className="mb-1 font-semibold">{res.verdict === 'correct' ? '✅ Corretto!' : res.verdict === 'typo' ? '✅ Corretto (attenzione all\'ortografia)' : '❌ Non corretto'}</div>
      {res.verdict === 'typo' && <div className="text-sm">Hai scritto <b>{given}</b>; la forma corretta è <b>{res.best}</b>.</div>}
      {!ok && (
        <div className="text-sm">
          Risposta corretta: <b className="en">{correctAnswerText(ex)}</b> <SpeakButton text={ex.k === 'mcq' ? ex.o[ex.a] : correctAnswerText(ex)} />
          {res.diff && ex.k !== 'mcq' && (
            <div className="mt-2 flex flex-wrap gap-1">
              {res.diff.map((d, i) => (
                <span key={i} className={cx('rounded px-1', d.status === 'ok' ? '' : d.status === 'missing' ? 'bg-emerald-200 dark:bg-emerald-800' : 'bg-rose-200 line-through dark:bg-rose-800')} title={d.status === 'missing' ? 'mancante' : d.status === 'extra' ? 'in più / sbagliata' : ''}>{d.w}</span>
              ))}
            </div>
          )}
        </div>
      )}
      <div className="mt-2 text-sm">📘 {ex.ex}</div>
    </div>
  )
}

export interface SetResult { correct: number; total: number; wrong: Exercise[] }

/** Serie di esercizi uno alla volta, con riepilogo finale. */
export function ExerciseSet({ items, source, guided, title, onFinish, exRefFor, finishLabel = 'Fine', record = true }: {
  items: Exercise[]; source: string; guided?: boolean; title?: string; onFinish?: (r: SetResult) => void; exRefFor?: (ex: Exercise) => ErrorEntry['exRef']; finishLabel?: string; record?: boolean
}) {
  const [list, setList] = useState(items)
  const [idx, setIdx] = useState(0)
  const [answers, setAnswers] = useState<(boolean | null)[]>(() => items.map(() => null))
  const [done, setDone] = useState(false)

  useEffect(() => { setList(items); setIdx(0); setAnswers(items.map(() => null)); setDone(false) }, [items])

  if (!list.length) return <p className="muted">Nessun esercizio disponibile.</p>
  const answered = answers[idx] !== null
  const correct = answers.filter((a) => a === true).length
  const wrong = list.filter((_, i) => answers[i] === false)

  if (done) {
    const pct = Math.round((correct / list.length) * 100)
    return (
      <div className="fade-in">
        <div className="mb-3 text-center">
          <div className="text-4xl">{pct >= 80 ? '🎉' : pct >= 50 ? '💪' : '📚'}</div>
          <div className="h2 mt-2">{correct} / {list.length} corrette ({pct}%)</div>
          <p className="muted text-sm">{pct >= 80 ? 'Ottimo lavoro!' : pct >= 50 ? 'Buona base: ripassa gli errori qui sotto.' : 'Rivedi la spiegazione e riprova: gli errori sono stati salvati nel quaderno.'}</p>
        </div>
        {wrong.length > 0 && (
          <div className="mb-4 space-y-2">
            <div className="h3">Da rivedere</div>
            {wrong.map((w, i) => (
              <div key={i} className="rounded-xl bg-slate-50 p-3 text-sm dark:bg-slate-800">
                <div>{questionText(w)}</div>
                <div className="mt-1">→ <b className="en">{correctAnswerText(w)}</b></div>
                <div className="muted mt-1">{w.ex}</div>
              </div>
            ))}
          </div>
        )}
        <div className="flex flex-wrap justify-center gap-2">
          {wrong.length > 0 && <button className="btn-secondary" onClick={() => { setList(wrong); setAnswers(wrong.map(() => null)); setIdx(0); setDone(false) }}>Rifai solo gli errori</button>}
          <button className="btn-secondary" onClick={() => { setList(items); setAnswers(items.map(() => null)); setIdx(0); setDone(false) }}>Ricomincia</button>
        </div>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-4 flex items-center gap-3">
        {title && <div className="h3 shrink-0">{title}</div>}
        <Progress value={(answers.filter((a) => a !== null).length / list.length) * 100} />
        <span className="shrink-0 text-sm muted">{idx + 1}/{list.length}</span>
      </div>
      <ExerciseRunner
        key={`${source}-${idx}-${list.length}`}
        ex={list[idx]}
        source={source}
        guided={guided}
        record={record}
        exRef={exRefFor?.(list[idx])}
        onAnswered={(ok) => setAnswers((a) => a.map((x, i) => (i === idx ? ok : x)))}
      />
      {answered && (
        <div className="mt-4 flex justify-end">
          {idx < list.length - 1 ? (
            <button className="btn-primary" autoFocus onClick={() => setIdx(idx + 1)}>Avanti →</button>
          ) : (
            <button className="btn-primary" autoFocus onClick={() => { setDone(true); if (list === items) onFinish?.({ correct, total: list.length, wrong }) }}>{finishLabel}</button>
          )}
        </div>
      )}
    </div>
  )
}
