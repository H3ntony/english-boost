import { useEffect, useState } from 'react'
import { SPEAKING } from '../content/speaking'
import { SKILL_BOOK_REFS } from '../content/books'
import type { SpeakingTask } from '../types/content'
import { useStore } from '../store'
import { compareSpeech, keywordsUsed, speak, sttAvailable, stopSpeaking, type SpeechComparison } from '../engine/speech'
import { analyzeWriting, countWords, findConnectors, CAT_LABEL } from '../engine/writing'
import { BookRefs, Card, LevelBadge, PageHeader, Pill, SourceBadge, SpeakButton, Tabs, cx } from '../ui/components'
import { Recorder } from '../ui/Media'
import { getRate } from '../ui/theme'

const TYPE_IT: Record<SpeakingTask['type'], string> = { repeat: 'Ripetizione', 'read-aloud': 'Lettura ad alta voce', question: 'Domanda', picture: 'Descrizione immagine', roleplay: 'Role-play', exam: 'Simulazione d\'esame' }

export default function Speaking() {
  const [type, setType] = useState<SpeakingTask['type'] | 'all'>('all')
  const [task, setTask] = useState<SpeakingTask | null>(null)
  const s = useStore()
  const done = new Set(s.log.filter((l) => l.kind === 'speaking').map((l) => l.refId))
  if (task) return <SpeakingTaskView key={task.id} task={task} onBack={() => setTask(null)} />
  const list = SPEAKING.filter((x) => type === 'all' || x.type === type)
  return (
    <div className="space-y-6">
      <PageHeader title="Speaking Trainer" subtitle="Registrati, riascoltati e confronta ciò che volevi dire con ciò che il riconoscimento vocale ha capito. Feedback separato su grammatica, lessico e pronuncia.">
        <SourceBadge kind="original" />
      </PageHeader>
      <div className="rounded-xl border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900 dark:border-amber-800 dark:bg-amber-900/20 dark:text-amber-200">
        ℹ️ Il riconoscimento vocale del browser (Chrome/Edge) trascrive ciò che dici: se una parola non viene riconosciuta, potrebbe non essere stata pronunciata chiaramente, ma può dipendere anche da microfono, rumore o accento. <b>Non è una misura scientifica della pronuncia.</b> {sttAvailable() ? '' : 'In questo browser il riconoscimento vocale non è disponibile: puoi registrarti e riascoltarti.'}
      </div>
      <Tabs tabs={[{ id: 'all', label: 'Tutte' }, ...(Object.keys(TYPE_IT) as SpeakingTask['type'][]).map((k) => ({ id: k, label: TYPE_IT[k] }))]} value={type} onChange={(v) => setType(v as SpeakingTask['type'] | 'all')} />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((t) => (
          <button key={t.id} onClick={() => setTask(t)} className={cx('card p-4 text-left transition hover:border-brand-400', done.has(t.id) && 'border-emerald-300 dark:border-emerald-900')}>
            <div className="flex items-center gap-2"><LevelBadge level={t.level} /><Pill>{TYPE_IT[t.type]}</Pill>{done.has(t.id) && <span className="text-emerald-600">✔</span>}</div>
            <div className="mt-2 font-semibold">{t.title}</div>
            <div className="line-clamp-2 text-sm muted">{t.instructionIt}</div>
          </button>
        ))}
      </div>
    </div>
  )
}

function SpeakingTaskView({ task, onBack }: { task: SpeakingTask; onBack: () => void }) {
  const isExact = task.type === 'repeat' || task.type === 'read-aloud'
  const refKey = task.type === 'picture' ? 'speaking-p2' : task.type === 'exam' ? (task.level === 'B2' ? 'speaking-p3' : 'speaking-p1') : null
  return (
    <div className="space-y-5">
      <PageHeader title={task.title} subtitle={task.instructionIt}>
        <LevelBadge level={task.level} /><Pill>{TYPE_IT[task.type]}</Pill>{task.source ? <SourceBadge kind="teacher" /> : <SourceBadge kind="original" />}
        <button className="btn-secondary" onClick={() => { stopSpeaking(); onBack() }}>← Elenco</button>
      </PageHeader>
      {task.turns?.length ? <TurnsView task={task} /> : isExact ? <ExactView task={task} /> : <FreeView task={task} />}
      {task.usefulPhrases?.length ? (
        <Card title="Frasi utili">
          <ul className="grid gap-2 text-sm sm:grid-cols-2">{task.usefulPhrases.map((p, i) => <li key={i}><span className="en">{p.en}</span> <SpeakButton text={p.en} /><div className="text-xs muted">{p.it}</div></li>)}</ul>
        </Card>
      ) : null}
      {refKey && <BookRefs refs={SKILL_BOOK_REFS[refKey]} />}
      {task.source && <p className="text-xs muted">📎 {task.source}</p>}
    </div>
  )
}

/** Ripetizione / lettura: confronto parola per parola con il testo atteso. */
function ExactView({ task }: { task: SpeakingTask }) {
  const s = useStore()
  const expected = task.expected ?? task.prompt
  const [cmp, setCmp] = useState<SpeechComparison | null>(null)
  const [said, setSaid] = useState('')
  return (
    <>
      <Card title="1 · Ascolta il modello">
        <p className="en text-lg">{task.prompt} <SpeakButton text={task.prompt} label="normale" /> <SpeakButton text={task.prompt} rate={0.7} label="lento" /></p>
        {task.promptIt && <p className="mt-1 text-sm muted">🇮🇹 {task.promptIt}</p>}
      </Card>
      <Card title="2 · Registrati">
        <Recorder onTranscript={(t) => { setSaid(t); if (t.trim()) { const c = compareSpeech(expected, t); setCmp(c); s.addLog({ kind: 'speaking', refId: task.id, score: c.recognisedPct / 100, skill: 'speaking', detail: `${c.recognisedPct}% parole riconosciute` }) } }} />
      </Card>
      {cmp && (
        <Card title="3 · Confronto: testo atteso vs ciò che è stato riconosciuto">
          <div className="flex flex-wrap gap-1 text-lg">
            {cmp.diff.map((d, i) => <span key={i} className={cx('rounded px-1', d.status === 'ok' ? 'bg-emerald-100 dark:bg-emerald-900/40' : d.status === 'missing' ? 'bg-rose-200 dark:bg-rose-800/60' : 'bg-slate-200 italic line-through dark:bg-slate-700')} title={d.status === 'missing' ? 'non riconosciuta' : d.status === 'extra' ? 'riconosciuta in più / al posto di un\'altra' : 'ok'}>{d.w}</span>)}
          </div>
          <p className="mt-3 text-sm">Parole riconosciute: <b>{cmp.matched}/{cmp.expected} ({cmp.recognisedPct}%)</b></p>
          <p className="text-sm muted">Hai detto (trascrizione): "{said}"</p>
          <div className="mt-3 grid gap-3 md:grid-cols-3">
            <div className="rounded-xl bg-slate-50 p-3 text-sm dark:bg-slate-800"><b>Pronuncia</b><br />{cmp.missing.length ? <>Parole da riascoltare e ripetere: {cmp.missing.map((w) => <span key={w} className="mr-1 inline-flex items-center"><b>{w}</b><SpeakButton text={w} /></span>)}</> : 'Tutte le parole sono state riconosciute. 👍'}</div>
            <div className="rounded-xl bg-slate-50 p-3 text-sm dark:bg-slate-800"><b>Grammatica</b><br />Esercizio di ripetizione: la grammatica è data dal modello. Concentrati su ritmo e suoni.</div>
            <div className="rounded-xl bg-slate-50 p-3 text-sm dark:bg-slate-800"><b>Lessico</b><br />{cmp.extra.length ? `Parole riconosciute in modo diverso: ${cmp.extra.join(', ')}` : 'Nessuna parola diversa.'}</div>
          </div>
          <p className="mt-3 text-xs muted">Il confronto dipende dal riconoscimento vocale del browser: è un'indicazione utile, non una valutazione scientifica della pronuncia.</p>
        </Card>
      )}
    </>
  )
}

function FreeFeedback({ said, task, secs }: { said: string; task: SpeakingTask; secs: number }) {
  const r = analyzeWriting(said, {}, null)
  const gram = r.issues.filter((i) => (i.cat === 'grammar' || i.cat === 'lexis') && i.end > i.start && i.severity !== 'info')
  const kw = keywordsUsed(said, task.keywords ?? [])
  const words = countWords(said)
  const conn = findConnectors(said)
  const wpm = secs > 0 ? Math.round((words / secs) * 60) : null
  return (
    <div className="grid gap-3 md:grid-cols-3">
      <div className="rounded-xl bg-slate-50 p-3 text-sm dark:bg-slate-800">
        <b>Grammatica</b>
        {gram.length ? <ul className="mt-1 space-y-1">{gram.map((g, i) => <li key={i}><span className="line-through">{g.original}</span>{g.suggestion && <> → <b>{g.suggestion}</b></>}<div className="text-xs muted">{CAT_LABEL[g.cat]}: {g.msg}</div></li>)}</ul> : <p className="mt-1">Nessun errore tipico rilevato nella trascrizione. (Il controllo è automatico e non vede tutti gli errori.)</p>}
        <p className="mt-1 text-xs muted">Tempi verbali usati: {r.stats.tenses.join(', ') || '—'}</p>
      </div>
      <div className="rounded-xl bg-slate-50 p-3 text-sm dark:bg-slate-800">
        <b>Lessico e organizzazione</b>
        <p className="mt-1">{words} parole · {new Set(said.toLowerCase().match(/[a-z']+/g) ?? []).size} diverse</p>
        {task.keywords?.length ? <p>Parole chiave usate: {kw.used.length ? kw.used.join(', ') : 'nessuna'}{kw.missing.length ? <><br /><span className="muted">Potevi usare: {kw.missing.join(', ')}</span></> : null}</p> : null}
        <p>Connettivi: {conn.length ? conn.join(', ') : <span className="text-amber-600">nessuno – prova con because, so, but, and then</span>}</p>
      </div>
      <div className="rounded-xl bg-slate-50 p-3 text-sm dark:bg-slate-800">
        <b>Pronuncia e fluidità</b>
        {wpm !== null && <p className="mt-1">Velocità: circa {wpm} parole al minuto{wpm < 60 ? ' (molte pause: prova a collegare le frasi)' : ''}.</p>}
        <p className="mt-1">Rileggi la trascrizione: le parole trascritte in modo strano probabilmente non erano chiare. Riascolta la tua registrazione e confrontala con il modello.</p>
      </div>
    </div>
  )
}

/** Domanda libera / immagine / role-play senza turni. */
function FreeView({ task }: { task: SpeakingTask }) {
  const s = useStore()
  const [said, setSaid] = useState('')
  const [secs, setSecs] = useState(0)
  const [start, setStart] = useState(0)
  const [showModel, setShowModel] = useState(false)
  return (
    <>
      <Card title="Compito">
        <p className="en text-lg">{task.prompt} <SpeakButton text={task.prompt} /></p>
        {task.promptIt && <p className="mt-1 text-sm muted">🇮🇹 {task.promptIt}</p>}
        {task.scene?.length ? <div className="mt-3 rounded-xl border border-dashed border-slate-300 p-3 text-sm dark:border-slate-700"><div className="mb-1 font-semibold">🖼️ Immagine (descritta a parole)</div><ul className="list-disc pl-5">{task.scene.map((x, i) => <li key={i}>{x}</li>)}</ul></div> : null}
        {task.seconds && <p className="mt-2 text-sm">Tempo: circa <b>{task.seconds} secondi</b>.</p>}
      </Card>
      <Card title="Registrati e parla">
        <div>
          <Recorder onStart={() => setStart(Date.now())} seconds={task.seconds ? task.seconds + 30 : undefined} onTranscript={(t) => { setSaid(t); const sec = start ? Math.round((Date.now() - start) / 1000) : 0; setSecs(sec); if (t.trim()) s.addLog({ kind: 'speaking', refId: task.id, score: Math.min(1, countWords(t) / Math.max(20, (task.seconds ?? 60) * 1.2)), skill: 'speaking', detail: `${countWords(t)} parole` }) }} />
        </div>
      </Card>
      {said.trim() && <Card title="Feedback"><p className="mb-3 text-sm">Trascrizione: <span className="en font-normal">"{said}"</span></p><FreeFeedback said={said} task={task} secs={secs} /></Card>}
      {task.modelAnswer && (
        <Card title="Risposta modello">
          {showModel ? <p className="en font-normal">{task.modelAnswer} <SpeakButton text={task.modelAnswer} /></p> : <button className="btn-secondary" onClick={() => setShowModel(true)}>Mostra la risposta modello</button>}
        </Card>
      )}
    </>
  )
}

/** Simulazione con l'esaminatore: le domande vengono lette dalla sintesi vocale, una alla volta. */
function TurnsView({ task }: { task: SpeakingTask }) {
  const s = useStore()
  const turns = task.turns ?? []
  const [i, setI] = useState(0)
  const [answers, setAnswers] = useState<string[]>([])
  const [showHint, setShowHint] = useState(false)
  const t = turns[i]
  useEffect(() => { if (t) { stopSpeaking(); speak(t.examiner, { rate: getRate() }) } setShowHint(false) }, [i]) // eslint-disable-line react-hooks/exhaustive-deps
  const finished = i >= turns.length
  return (
    <>
      {task.prompt && <Card><p className="en">{task.prompt}</p>{task.promptIt && <p className="text-sm muted">🇮🇹 {task.promptIt}</p>}{task.scene?.length ? <ul className="mt-2 list-disc pl-5 text-sm">{task.scene.map((x, k) => <li key={k}>{x}</li>)}</ul> : null}</Card>}
      {!finished ? (
        <Card title={`Esaminatore · domanda ${i + 1} di ${turns.length}`}>
          <p className="en text-lg">🧑‍🏫 {t.examiner} <SpeakButton text={t.examiner} /></p>
          <div className="mt-2">{showHint ? <p className="text-sm text-brand-700 dark:text-brand-300">💡 {t.hint}</p> : <button className="btn-ghost px-2 py-1 text-xs" onClick={() => setShowHint(true)}>💡 Suggerimento</button>}</div>
          <div className="mt-3"><Recorder key={i} seconds={task.seconds} onTranscript={(x) => setAnswers((a) => { const b = [...a]; b[i] = x; return b })} /></div>
          {answers[i] && <div className="mt-3"><FreeFeedback said={answers[i]} task={task} secs={0} /></div>}
          <div className="mt-4 flex justify-end"><button className="btn-primary" onClick={() => { const n = i + 1; setI(n); if (n >= turns.length) { const said = answers.filter(Boolean).join(' '); s.addLog({ kind: 'speaking', refId: task.id, score: Math.min(1, countWords(said) / (turns.length * 25)), skill: 'speaking', detail: `${turns.length} turni` }) } }}>{i < turns.length - 1 ? 'Domanda successiva →' : 'Fine'}</button></div>
        </Card>
      ) : (
        <Card title="Simulazione completata">
          <div className="space-y-3 text-sm">{turns.map((tt, k) => <div key={k}><div className="en">🧑‍🏫 {tt.examiner}</div><div className="muted">Tu: {answers[k] || '(nessuna trascrizione)'}</div></div>)}</div>
          {task.modelAnswer && <div className="mt-4 rounded-xl bg-slate-50 p-3 text-sm dark:bg-slate-800"><b>Esempio di risposta:</b> <span className="en font-normal">{task.modelAnswer}</span> <SpeakButton text={task.modelAnswer} /></div>}
          <p className="mt-3 text-xs muted">Criteri Cambridge per lo Speaking: Grammar and Vocabulary, Discourse Management (B1/B2), Pronunciation, Interactive Communication, Global Achievement. La piattaforma non assegna punteggi ufficiali.</p>
          <button className="btn-secondary mt-3" onClick={() => { setI(0); setAnswers([]) }}>Ricomincia</button>
        </Card>
      )}
    </>
  )
}
