import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import type { Exercise, Level, Skill } from '../types/content'
import { DIAG_ITEMS, DIAG_LISTENING, DIAG_READING, DIAG_SELF, DIAG_SPEAKING, DIAG_WRITING } from '../content/diagnostic'
import { LESSON_BY_ID } from '../content/lessons'
import { checkExercise, correctAnswerText, shuffleStable } from '../engine/answer'
import { computeDiagnostic, DIAG_LEVELS, examAdvice, shouldContinue, type DiagAnswer, type DL } from '../engine/diagnostic'
import { analyzeWriting, countWords } from '../engine/writing'
import { loadSpellChecker, type SpellChecker } from '../engine/spell'
import { compareSpeech, sttAvailable } from '../engine/speech'
import { daysLeft, SKILL_IT, topicPriorities } from '../engine/recommender'
import { useStore } from '../store'
import { Card, LevelBadge, PageHeader, Progress, cx, fmtDate } from '../ui/components'
import { AudioPlayer, Recorder } from '../ui/Media'

type Phase = { kind: 'intro' } | { kind: 'items'; level: DL; i: number } | { kind: 'reading'; level: DL } | { kind: 'listening'; level: DL } | { kind: 'writing' } | { kind: 'speaking' } | { kind: 'done' }

interface Wrong { level: DL; q: string; given: string; correct: string; topic?: string; ex?: string }

export default function Diagnostic() {
  const s = useStore()
  const [phase, setPhase] = useState<Phase>(s.diagnostic ? { kind: 'done' } : { kind: 'intro' })
  const [answers, setAnswers] = useState<DiagAnswer[]>([])
  const [wrong, setWrong] = useState<Wrong[]>([])
  const [stoppedAt, setStoppedAt] = useState<DL | null>(null)
  const [reached, setReached] = useState<DL>('A1')
  const [spell, setSpell] = useState<SpellChecker | null>(null)

  useEffect(() => { if (phase.kind === 'writing' && !spell) loadSpellChecker().then(setSpell) }, [phase.kind, spell])

  const itemsBy = useMemo(() => Object.fromEntries(DIAG_LEVELS.map((l) => [l, DIAG_ITEMS.filter((x) => x.level === l)])) as Record<DL, typeof DIAG_ITEMS>, [])
  const totalItems = DIAG_ITEMS.length + DIAG_READING.reduce((a, r) => a + r.questions.length, 0) + DIAG_LISTENING.reduce((a, r) => a + r.questions.length, 0)

  function push(a: DiagAnswer, w?: Wrong) {
    setAnswers((x) => [...x, a])
    if (w) setWrong((x) => [...x, w])
  }

  function afterBlock(level: DL, all: DiagAnswer[]) {
    const block = all.filter((a) => a.level === level)
    const idx = DIAG_LEVELS.indexOf(level)
    setReached(level)
    if (!shouldContinue(block)) { setStoppedAt(level); setPhase({ kind: 'writing' }); return }
    if (idx < DIAG_LEVELS.length - 1) setPhase({ kind: 'items', level: DIAG_LEVELS[idx + 1], i: 0 })
    else setPhase({ kind: 'writing' })
  }

  function restart() { setAnswers([]); setWrong([]); setStoppedAt(null); setReached('A1'); setPhase({ kind: 'items', level: 'A1', i: 0 }) }

  function finish(writing: Parameters<typeof computeDiagnostic>[0]['writing'], speaking: Parameters<typeof computeDiagnostic>[0]['speaking']) {
    const res = computeDiagnostic({ answers, writing, speaking, stoppedAt })
    s.setDiagnostic(res)
    const c = answers.filter((a) => a.correct).length
    s.addLog({ kind: 'diagnostic', refId: 'diagnostic', score: answers.length ? c / answers.length : 0, correct: c, total: answers.length, detail: `Livello ${res.overall}` })
    sessionStorage.setItem('eb-diag-wrong', JSON.stringify(wrong))
    setPhase({ kind: 'done' })
  }

  const progress = Math.min(100, (answers.length / totalItems) * 100)

  if (phase.kind === 'intro') return (
    <div className="space-y-6">
      <PageHeader title="Test diagnostico" subtitle="Test adattivo: parte da domande facili e diventa più difficile. Si ferma quando le domande diventano troppo difficili per te." />
      <Card>
        <ul className="list-disc space-y-1 pl-5 text-sm">
          <li>Blocchi per livello: <b>A1 → A2 → B1 → B2</b>. Ogni blocco ha grammatica, lessico, una lettura e un ascolto.</li>
          <li>Se in un blocco rispondi correttamente a meno del 60% delle domande di grammatica e lessico, il test passa alla scrittura (regola di arresto).</li>
          <li>Alla fine: una breve prova di scrittura e una prova di parlato (puoi saltarle, ma la stima sarà meno completa).</li>
          <li>Non usare dizionari o traduttori: se non sai la risposta, premi <b>"Non lo so"</b>. Il risultato serve a te.</li>
          <li>Durata: circa 15–35 minuti. Il risultato indica il livello per abilità, le lacune e le priorità del tuo percorso.</li>
        </ul>
        <p className="mt-3 text-xs muted">Tutte le domande sono originali, create per la piattaforma. Il risultato è una stima per orientare lo studio, non una certificazione.</p>
        <button className="btn-primary mt-4 px-6 py-3" onClick={restart}>Inizia il test</button>
      </Card>
    </div>
  )

  if (phase.kind === 'done') return <DiagResult onRestart={restart} />

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <div className="flex items-center gap-3">
        <span className="text-sm font-semibold">Test diagnostico</span>
        <Progress value={phase.kind === 'writing' || phase.kind === 'speaking' ? 100 : progress} />
        {'level' in phase && <LevelBadge level={phase.level} />}
      </div>

      {phase.kind === 'items' && (() => {
        const list = itemsBy[phase.level]
        const it = list[phase.i]
        return (
          <Card>
            <div className="mb-2 text-xs muted">{SKILL_IT[it.skill]} · domanda {phase.i + 1} di {list.length}</div>
            <DiagQuestion key={`${phase.level}-${phase.i}`} ex={it.ex} onAnswer={(ok, given) => {
              const a: DiagAnswer = { level: phase.level, skill: it.skill, topic: it.topic, correct: ok }
              push(a, ok ? undefined : { level: phase.level, q: 'q' in it.ex ? it.ex.q : it.ex.a[0], given, correct: correctAnswerText(it.ex), topic: it.topic, ex: it.ex.ex })
              if (phase.i + 1 < list.length) setPhase({ ...phase, i: phase.i + 1 })
              else setPhase({ kind: 'reading', level: phase.level })
            }} />
          </Card>
        )
      })()}

      {phase.kind === 'reading' && (() => {
        const r = DIAG_READING.find((x) => x.level === phase.level)!
        return (
          <Card title="Lettura">
            <div className="mb-4 whitespace-pre-wrap rounded-xl bg-slate-50 p-4 en font-normal leading-relaxed dark:bg-slate-800">{r.text}</div>
            <McqGroup items={r.questions} onSubmit={(res) => {
              const add = res.map((ok) => ({ level: phase.level, skill: 'reading' as Skill, correct: ok }))
              setAnswers((x) => [...x, ...add])
              setPhase({ kind: 'listening', level: phase.level })
            }} />
          </Card>
        )
      })()}

      {phase.kind === 'listening' && (() => {
        const l = DIAG_LISTENING.find((x) => x.level === phase.level)!
        return (
          <Card title="Ascolto">
            <p className="mb-2 text-sm muted">Puoi ascoltare al massimo 2 volte, come all'esame. Leggi prima le domande.</p>
            <AudioPlayer lines={l.lines} maxPlays={2} />
            <div className="mt-4">
              <McqGroup items={l.questions} onSubmit={(res) => {
                const add = res.map((ok) => ({ level: phase.level, skill: 'listening' as Skill, correct: ok }))
                const all = [...answers, ...add]
                setAnswers(all)
                afterBlock(phase.level, all)
              }} />
            </div>
          </Card>
        )
      })()}

      {phase.kind === 'writing' && <DiagWritingStep level={reached} spell={spell} stoppedAt={stoppedAt} onDone={(w) => { setPhase({ kind: 'speaking' }); sessionStorage.setItem('eb-diag-w', JSON.stringify(w)) }} />}

      {phase.kind === 'speaking' && <DiagSpeakingStep level={reached} onDone={(sp) => finish(JSON.parse(sessionStorage.getItem('eb-diag-w') ?? 'null'), sp)} />}
    </div>
  )
}

/** Domanda del diagnostico: nessun feedback immediato (il test misura, non insegna). */
function DiagQuestion({ ex, onAnswer }: { ex: Exercise; onAnswer: (ok: boolean, given: string) => void }) {
  const [text, setText] = useState('')
  const [picked, setPicked] = useState<number[]>([])
  const tiles = useMemo(() => (ex.k === 'order' ? shuffleStable(ex.a[0].split(' '), 11) : []), [ex])
  const submit = (g: string) => onAnswer(checkExercise(ex, g).verdict !== 'wrong', ex.k === 'mcq' ? (ex.o[Number(g)] ?? '') : g)
  return (
    <div>
      {ex.k === 'mcq' && (
        <>
          <p className="en mb-3 text-lg">{ex.q}</p>
          <div className="grid gap-2">{ex.o.map((o, i) => <button key={i} className="btn-secondary justify-start text-base" onClick={() => submit(String(i))}>{o}</button>)}</div>
        </>
      )}
      {(ex.k === 'gap' || ex.k === 'tr' || ex.k === 'wf' || ex.k === 'fix') && (
        <>
          <p className="en mb-3 text-lg">{ex.q}</p>
          <input autoFocus className="input" value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && text.trim()) submit(text) }} spellCheck={false} autoCapitalize="off" />
          <button className="btn-primary mt-3" disabled={!text.trim()} onClick={() => submit(text)}>Conferma</button>
        </>
      )}
      {ex.k === 'order' && (
        <>
          <p className="mb-2 text-sm muted">Metti le parole in ordine</p>
          <div className="mb-3 min-h-12 rounded-xl border-2 border-dashed border-slate-300 p-2 dark:border-slate-700"><div className="flex flex-wrap gap-2">{picked.map((ti, i) => <button key={i} className="btn-secondary px-3 py-1" onClick={() => setPicked(picked.filter((_, j) => j !== i))}>{tiles[ti]}</button>)}</div></div>
          <div className="flex flex-wrap gap-2">{tiles.map((w, i) => <button key={i} disabled={picked.includes(i)} className={cx('btn-secondary px-3 py-1', picked.includes(i) && 'opacity-30')} onClick={() => setPicked([...picked, i])}>{w}</button>)}</div>
          <button className="btn-primary mt-3" disabled={picked.length !== tiles.length} onClick={() => submit(picked.map((i) => tiles[i]).join(' '))}>Conferma</button>
        </>
      )}
      <div className="mt-4 border-t border-slate-200 pt-3 dark:border-slate-800"><button className="btn-ghost text-sm" onClick={() => onAnswer(false, '(non lo so)')}>🤷 Non lo so</button></div>
    </div>
  )
}

function McqGroup({ items, onSubmit }: { items: Exercise[]; onSubmit: (res: boolean[]) => void }) {
  const [sel, setSel] = useState<(number | null)[]>(items.map(() => null))
  return (
    <div className="space-y-4">
      {items.map((ex, qi) => ex.k === 'mcq' && (
        <div key={qi}>
          <p className="en mb-2">{qi + 1}. {ex.q}</p>
          <div className="grid gap-1.5">
            {ex.o.map((o, i) => <button key={i} className={cx('btn justify-start border text-left', sel[qi] === i ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/30' : 'border-slate-200 dark:border-slate-700')} onClick={() => setSel(sel.map((x, j) => (j === qi ? i : x)))}>{o}</button>)}
          </div>
        </div>
      ))}
      <button className="btn-primary" disabled={sel.some((x) => x === null)} onClick={() => onSubmit(items.map((ex, i) => ex.k === 'mcq' && sel[i] === ex.a))}>Conferma risposte</button>
    </div>
  )
}

function DiagWritingStep({ level, spell, stoppedAt, onDone }: { level: DL; spell: SpellChecker | null; stoppedAt: DL | null; onDone: (w: { level: DL; words: number; minWords: number; errors: number; skipped?: boolean }) => void }) {
  // se il test si è fermato a un livello, la scrittura si fa al livello precedente (più alla portata)
  const lv: DL = stoppedAt ? (DIAG_LEVELS[Math.max(0, DIAG_LEVELS.indexOf(stoppedAt) - 1)]) : level
  const task = DIAG_WRITING[lv]
  const [text, setText] = useState('')
  const words = countWords(text)
  return (
    <Card title="Scrittura">
      <p className="en mb-1">{task.prompt}</p>
      <p className="mb-3 text-sm muted">🇮🇹 {task.promptIt} (almeno {task.minWords} parole)</p>
      <textarea className="input min-h-48" value={text} onChange={(e) => setText(e.target.value)} spellCheck={false} />
      <div className="mt-1 text-xs muted">{words} parole {!spell && '· caricamento dizionario…'}</div>
      <div className="mt-3 flex gap-2">
        <button className="btn-primary" disabled={words < 3} onClick={() => {
          const r = analyzeWriting(text, { minWords: task.minWords, level: lv }, spell)
          const errors = r.issues.filter((i) => i.severity === 'error' && ['grammar', 'spelling', 'lexis'].includes(i.cat)).length
          onDone({ level: lv, words, minWords: task.minWords, errors })
        }}>Conferma</button>
        <button className="btn-ghost" onClick={() => onDone({ level: lv, words: 0, minWords: task.minWords, errors: 0, skipped: true })}>Salta</button>
      </div>
    </Card>
  )
}

function DiagSpeakingStep({ level, onDone }: { level: DL; onDone: (s: { readPct: Partial<Record<DL, number>>; selfLevel: Level | null; skipped?: boolean }) => void }) {
  const maxI = Math.min(DIAG_LEVELS.length - 1, DIAG_LEVELS.indexOf(level) + 1)
  const sentences = DIAG_SPEAKING.read.filter((r) => DIAG_LEVELS.indexOf(r.level) <= maxI)
  const [readPct, setReadPct] = useState<Partial<Record<DL, number>>>({})
  const [checked, setChecked] = useState<DL[]>([])
  const stt = sttAvailable()
  const selfLevel: Level | null = (() => { let l: Level | null = null; for (const d of DIAG_SELF) { if (checked.includes(d.level)) l = d.level; else break } return l ?? (checked.length ? null : 'PreA1') })()
  return (
    <Card title="Parlato">
      {stt ? (
        <div className="space-y-4">
          <p className="text-sm muted">Leggi ad alta voce ogni frase dopo aver premuto "Registra". Il riconoscimento vocale del browser trascrive ciò che dici: è un indicatore, non una misura scientifica della pronuncia.</p>
          {sentences.map((r) => (
            <div key={r.level} className="rounded-xl border border-slate-200 p-3 dark:border-slate-700">
              <div className="mb-2 flex items-center gap-2"><LevelBadge level={r.level} /><span className="en">{r.text}</span></div>
              <Recorder onTranscript={(t) => setReadPct((x) => ({ ...x, [r.level]: compareSpeech(r.text, t).recognisedPct }))} />
              {readPct[r.level] !== undefined && <div className="mt-1 text-sm">Parole riconosciute: <b>{readPct[r.level]}%</b></div>}
            </div>
          ))}
        </div>
      ) : <p className="mb-3 text-sm text-amber-700 dark:text-amber-300">Il riconoscimento vocale non è disponibile in questo browser (usa Chrome o Edge): la stima del parlato si baserà solo sull'autovalutazione.</p>}
      <div className="mt-5">
        <div className="h3 mb-2">Autovalutazione: cosa riesci a fare parlando in inglese?</div>
        <div className="space-y-2">
          {DIAG_SELF.map((d) => (
            <label key={d.level} className="flex cursor-pointer items-start gap-2 text-sm">
              <input type="checkbox" className="mt-1 accent-brand-600" checked={checked.includes(d.level)} onChange={() => setChecked(checked.includes(d.level) ? checked.filter((x) => x !== d.level) : [...checked, d.level])} />
              <span><LevelBadge level={d.level} /> {d.it}</span>
            </label>
          ))}
        </div>
      </div>
      <div className="mt-4 flex gap-2">
        <button className="btn-primary" onClick={() => onDone({ readPct, selfLevel })}>Vedi il risultato</button>
        <button className="btn-ghost" onClick={() => onDone({ readPct: {}, selfLevel: null, skipped: true })}>Salta il parlato</button>
      </div>
    </Card>
  )
}

function DiagResult({ onRestart }: { onRestart: () => void }) {
  const s = useStore()
  const d = s.diagnostic!
  const wrong: Wrong[] = JSON.parse(sessionStorage.getItem('eb-diag-wrong') ?? '[]')
  const left = daysLeft(s.profile?.examDate)
  const advice = examAdvice(d.overall, left)
  const known = Object.entries(d.topicScores).filter(([, v]) => v.c === v.t).map(([k]) => k)
  const prio = topicPriorities(s).slice(0, 6)
  const skills = Object.entries(d.skills) as [Skill, (typeof d.skills)[Skill]][]
  return (
    <div className="space-y-6">
      <PageHeader title="Risultato del test diagnostico" subtitle={`Svolto il ${fmtDate(d.date)}`}>
        <button className="btn-secondary" onClick={onRestart}>Rifai il test</button>
        <Link to={s.profile ? '/plan' : '/profile'} className="btn-primary">{s.profile ? 'Vai al piano di studio' : 'Imposta l\'obiettivo'}</Link>
      </PageHeader>
      <div className="grid gap-6 lg:grid-cols-3">
        <Card title="Livello complessivo stimato">
          <div className="text-5xl font-bold"><LevelBadge level={d.overall} /></div>
          <p className="mt-3 text-sm">{advice.text}</p>
        </Card>
        <Card title="Livello per abilità" className="lg:col-span-2">
          <table className="tbl"><tbody>
            {skills.map(([k, v]) => (
              <tr key={k}><td className="font-medium">{SKILL_IT[k]}</td><td>{v.tested ? <LevelBadge level={v.level} /> : <span className="muted">non valutato</span>}</td><td className="text-xs muted">{v.total ? `${v.score}/${v.total} corrette` : ''} {v.note}</td></tr>
            ))}
          </tbody></table>
        </Card>
      </div>
      <Card title="Come è stato calcolato">
        <ul className="list-disc space-y-1 pl-5 text-sm">{d.reasoning.map((r, i) => <li key={i}>{r}</li>)}</ul>
      </Card>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="✅ Argomenti che conosci">
          {known.length ? <div className="flex flex-wrap gap-2">{known.map((k) => <span key={k} className="chip bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200">{LESSON_BY_ID[k]?.titleIt ?? k}</span>)}</div> : <p className="muted text-sm">Nessun argomento ancora completamente corretto.</p>}
        </Card>
        <Card title="⚠️ Lacune da colmare">
          {d.wrongTopics.length ? <div className="flex flex-wrap gap-2">{d.wrongTopics.map((k) => <Link key={k} to={`/lesson/${k}`} className="chip bg-rose-100 text-rose-800 hover:underline dark:bg-rose-900/40 dark:text-rose-200">{LESSON_BY_ID[k]?.titleIt ?? k}</Link>)}</div> : <p className="muted text-sm">Nessuna lacuna rilevata negli argomenti testati.</p>}
        </Card>
      </div>
      {wrong.length > 0 && (
        <Card title="Errori del test (con correzione)">
          <div className="space-y-2 text-sm">
            {wrong.map((w, i) => (
              <div key={i} className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800">
                <LevelBadge level={w.level} /> <span className="en">{w.q}</span>
                <div className="mt-1">Tua risposta: <span className="line-through">{w.given}</span> → <b>{w.correct}</b></div>
                {w.ex && <div className="muted">{w.ex}</div>}
              </div>
            ))}
          </div>
        </Card>
      )}
      <Card title="Priorità del tuo percorso personalizzato">
        <ol className="list-decimal space-y-1 pl-5 text-sm">{prio.map((p) => <li key={p.lesson.id}><Link to={`/lesson/${p.lesson.id}`} className="font-medium hover:underline">{p.lesson.titleIt}</Link> <LevelBadge level={p.lesson.level} /> <span className="text-xs muted">{p.reasons.slice(0, 2).join(' · ')}</span></li>)}</ol>
      </Card>
    </div>
  )
}
