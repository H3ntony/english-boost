import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ALL_WORDS, VOCAB, wordId, type WordRef } from '../content/vocab'
import { useStore } from '../store'
import { isDifficult, isLearned, type Grade } from '../engine/srs'
import { checkText } from '../engine/answer'
import { Card, Empty, PageHeader, Pill, Progress, SourceBadge, SpeakButton, Tabs, Timer, cx } from '../ui/components'

type TabId = 'browse' | 'study' | 'quick' | 'lists'
type Dir = 'en-it' | 'it-en' | 'mixed'
type Source = 'review' | 'new' | 'difficult' | 'category'

export default function Vocabulary() {
  const [params] = useSearchParams()
  const s = useStore()
  const m = params.get('mode')
  const [tab, setTab] = useState<TabId>(m === 'review' || m === 'new' ? 'study' : 'browse')
  const [source, setSource] = useState<Source>(m === 'new' ? 'new' : 'review')
  const [cat, setCat] = useState<string>(VOCAB[0].id)
  const [dir, setDir] = useState<Dir>('en-it')
  const [session, setSession] = useState<WordRef[] | null>(null)
  const [quickMin, setQuickMin] = useState(5)
  const [quick, setQuick] = useState<WordRef[] | null>(null)
  const now = Date.now()

  const due = useMemo(() => ALL_WORDS.filter((w) => s.cards[w.id] && s.cards[w.id].due <= now), [s.cards, now])
  const learned = ALL_WORDS.filter((w) => isLearned(s.cards[w.id]))
  const difficult = ALL_WORDS.filter((w) => isDifficult(s.cards[w.id]))
  const unseen = (c?: string) => ALL_WORDS.filter((w) => !s.cards[w.id] && (!c || w.cat === c))

  function startStudy() {
    let list: WordRef[] = []
    if (source === 'review') list = due.slice(0, 40)
    if (source === 'new') list = unseen(cat).slice(0, 10)
    if (source === 'difficult') list = difficult
    if (source === 'category') list = ALL_WORDS.filter((w) => w.cat === cat)
    setSession(list.sort(() => Math.random() - 0.5))
  }

  function startQuick() {
    const pool = [...due, ...difficult, ...learned]
    const base = pool.length >= 10 ? pool : [...pool, ...ALL_WORDS.filter((w) => s.cards[w.id])]
    const list = (base.length ? base : ALL_WORDS.slice(0, 40)).filter((w, i, a) => a.findIndex((x) => x.id === w.id) === i)
    setQuick(list.sort(() => Math.random() - 0.5))
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Vocabulary Trainer" subtitle={`${ALL_WORDS.length} parole in ${VOCAB.length} categorie (generali e tecniche), con traduzione, pronuncia, esempio e collocazioni. Ripasso con ripetizione dilazionata.`}>
        <SourceBadge kind="original" />
      </PageHeader>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <div className="card p-4"><div className="text-xs muted">Da ripassare oggi</div><div className="text-2xl font-bold">{due.length}</div></div>
        <div className="card p-4"><div className="text-xs muted">Imparate</div><div className="text-2xl font-bold">{learned.length}</div></div>
        <div className="card p-4"><div className="text-xs muted">Difficili</div><div className="text-2xl font-bold">{difficult.length}</div></div>
        <div className="card p-4"><div className="text-xs muted">Mai viste</div><div className="text-2xl font-bold">{unseen().length}</div></div>
      </div>

      <Tabs<TabId> tabs={[{ id: 'browse', label: '📚 Categorie' }, { id: 'study', label: '🃏 Flashcard' }, { id: 'quick', label: '⚡ Ripasso rapido' }, { id: 'lists', label: '📋 Difficili e imparate' }]} value={tab} onChange={(t) => { setTab(t); setSession(null); setQuick(null) }} />

      {tab === 'browse' && <Browse cat={cat} setCat={setCat} />}

      {tab === 'study' && !session && (
        <Card title="Nuova sessione di flashcard">
          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <label className="label">Quali parole</label>
              <div className="space-y-1 text-sm">
                {([['review', `Da ripassare oggi (${due.length})`], ['new', 'Nuove parole (10)'], ['difficult', `Parole difficili (${difficult.length})`], ['category', 'Tutta una categoria']] as [Source, string][]).map(([k, l]) => (
                  <label key={k} className="flex items-center gap-2"><input type="radio" name="src" className="accent-brand-600" checked={source === k} onChange={() => setSource(k)} />{l}</label>
                ))}
              </div>
            </div>
            {(source === 'new' || source === 'category') && (
              <div>
                <label className="label" htmlFor="cat">Categoria</label>
                <select id="cat" className="input" value={cat} onChange={(e) => setCat(e.target.value)}>
                  {VOCAB.map((c) => <option key={c.id} value={c.id}>{c.icon} {c.titleIt}{c.technical ? ' (tecnico)' : ''} – {unseen(c.id).length} nuove</option>)}
                </select>
              </div>
            )}
            <div>
              <label className="label">Direzione</label>
              <div className="space-y-1 text-sm">
                {([['en-it', 'Inglese → Italiano'], ['it-en', 'Italiano → Inglese (scrivi)'], ['mixed', 'Mista']] as [Dir, string][]).map(([k, l]) => (
                  <label key={k} className="flex items-center gap-2"><input type="radio" name="dir" className="accent-brand-600" checked={dir === k} onChange={() => setDir(k)} />{l}</label>
                ))}
              </div>
            </div>
          </div>
          <button className="btn-primary mt-4" onClick={startStudy}>Inizia</button>
          {source === 'review' && due.length === 0 && <p className="mt-2 text-sm muted">Nessuna parola da ripassare oggi: inizia con parole nuove.</p>}
        </Card>
      )}
      {tab === 'study' && session && (
        session.length ? <FlashSession words={session} dir={dir} onExit={() => setSession(null)} /> : <Card><Empty title="Nessuna parola in questa selezione" icon="🎉"><button className="btn-secondary mt-2" onClick={() => setSession(null)}>Indietro</button></Empty></Card>
      )}

      {tab === 'quick' && !quick && (
        <Card title="Ripasso rapido a tempo">
          <p className="mb-3 text-sm muted">Ripassa il più possibile nel tempo scelto: parole in scadenza, difficili e già imparate.</p>
          <div className="flex gap-2">{[5, 10, 15].map((x) => <button key={x} className={x === quickMin ? 'btn-primary' : 'btn-secondary'} onClick={() => setQuickMin(x)}>{x} minuti</button>)}</div>
          <button className="btn-primary mt-4" onClick={startQuick}>Avvia</button>
        </Card>
      )}
      {tab === 'quick' && quick && <FlashSession words={quick} dir="mixed" timeLimit={quickMin * 60} onExit={() => setQuick(null)} />}

      {tab === 'lists' && (
        <div className="grid gap-6 lg:grid-cols-2">
          <Card title={`Parole difficili (${difficult.length})`}>{difficult.length ? <WordList words={difficult} /> : <p className="muted text-sm">Nessuna parola difficile: le parole sbagliate più volte compaiono qui.</p>}</Card>
          <Card title={`Parole imparate (${learned.length})`}>{learned.length ? <WordList words={learned} /> : <p className="muted text-sm">Una parola è "imparata" dopo almeno 3 ripassi corretti con intervallo di 4+ giorni.</p>}</Card>
        </div>
      )}
    </div>
  )
}

function Browse({ cat, setCat }: { cat: string; setCat: (c: string) => void }) {
  const s = useStore()
  const c = VOCAB.find((x) => x.id === cat)!
  return (
    <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
      <div className="space-y-1">
        {VOCAB.map((v) => {
          const n = v.words.length
          const l = v.words.filter((w) => isLearned(s.cards[wordId(v.id, w.en)])).length
          return (
            <button key={v.id} onClick={() => setCat(v.id)} className={cx('flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm', v.id === cat ? 'bg-brand-600 text-white' : 'hover:bg-slate-100 dark:hover:bg-slate-800')}>
              <span>{v.icon}</span><span className="flex-1">{v.titleIt}</span><span className="text-xs opacity-70">{l}/{n}</span>
            </button>
          )
        })}
      </div>
      <Card title={<>{c.icon} {c.titleIt} <span className="en text-sm font-normal muted">· {c.title}</span></>} action={c.technical ? <Pill color="blue">Tecnico</Pill> : undefined}>
        <WordList words={ALL_WORDS.filter((w) => w.cat === cat)} detailed />
      </Card>
    </div>
  )
}

function WordList({ words, detailed }: { words: WordRef[]; detailed?: boolean }) {
  const s = useStore()
  return (
    <ul className="divide-y divide-slate-100 dark:divide-slate-800">
      {words.map((w) => {
        const c = s.cards[w.id]
        return (
          <li key={w.id} className="py-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="en text-base">{w.en}</span><SpeakButton text={w.en} />
              {w.ipa && <span className="font-mono text-xs muted">/{w.ipa.replace(/^\/|\/$/g, '')}/</span>}
              <span className="text-sm">— {w.it}</span>
              {isLearned(c) ? <Pill color="green">imparata</Pill> : isDifficult(c) ? <Pill color="red">difficile</Pill> : c ? <Pill color="amber">in studio</Pill> : null}
            </div>
            {detailed && (
              <div className="mt-1 text-sm">
                <div><span className="en font-normal italic">{w.ex}</span> <SpeakButton text={w.ex} /></div>
                <div className="muted">{w.exIt}</div>
                {w.col?.length ? <div className="mt-1 text-xs"><b>Collocazioni:</b> {w.col.join(' · ')}</div> : null}
                {(w.syn?.length || w.ant?.length) ? <div className="text-xs muted">{w.syn?.length ? `Sinonimi: ${w.syn.join(', ')}` : ''}{w.ant?.length ? ` · Contrari: ${w.ant.join(', ')}` : ''}</div> : null}
              </div>
            )}
          </li>
        )
      })}
    </ul>
  )
}

function FlashSession({ words, dir, timeLimit, onExit }: { words: WordRef[]; dir: Dir; timeLimit?: number; onExit: () => void }) {
  const s = useStore()
  const [i, setI] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [typed, setTyped] = useState('')
  const [stats, setStats] = useState({ seen: 0, good: 0 })
  const [left, setLeft] = useState(timeLimit ?? 0)
  const [over, setOver] = useState(false)
  const w = words[i % words.length]
  const d: 'en-it' | 'it-en' = dir === 'mixed' ? (i % 2 ? 'it-en' : 'en-it') : dir

  useEffect(() => {
    if (!timeLimit || over) return
    const t = setInterval(() => setLeft((x) => { if (x <= 1) { setOver(true); return 0 } return x - 1 }), 1000)
    return () => clearInterval(t)
  }, [timeLimit, over])
  useEffect(() => { if (over || (!timeLimit && i >= words.length)) s.addLog({ kind: 'vocab', refId: timeLimit ? 'quick' : 'flashcards', score: stats.seen ? stats.good / stats.seen : 0, correct: stats.good, total: stats.seen, skill: 'vocabulary' }) }, [over, i >= words.length]) // eslint-disable-line react-hooks/exhaustive-deps

  if (over || (!timeLimit && i >= words.length)) {
    return (
      <Card>
        <Empty icon="🎉" title={`Sessione conclusa: ${stats.good}/${stats.seen} ricordate bene`}>
          Le parole sono state programmate per il prossimo ripasso.
          <div className="mt-3"><button className="btn-primary" onClick={onExit}>Fine</button></div>
        </Empty>
      </Card>
    )
  }

  const typedCheck = d === 'it-en' && flipped && typed.trim() ? checkText(typed, [w.en]) : null
  const grade = (g: Grade) => {
    s.gradeCard(w.id, g)
    setStats((x) => ({ seen: x.seen + 1, good: x.good + (g >= 2 ? 1 : 0) }))
    setFlipped(false); setTyped(''); setI(i + 1)
  }

  return (
    <div className="mx-auto max-w-xl space-y-4">
      <div className="flex items-center gap-3">
        {timeLimit ? <Timer seconds={left} warnAt={30} /> : <Progress value={(i / words.length) * 100} />}
        <span className="shrink-0 text-sm muted">{timeLimit ? `${stats.seen} ripassate` : `${i + 1}/${words.length}`}</span>
        <button className="btn-ghost text-sm" onClick={() => (timeLimit ? setOver(true) : onExit())}>Termina</button>
      </div>
      <div className="flip-card">
        <div className={cx('flip-inner min-h-64', flipped && 'flipped')}>
          <div className="flip-face card flex min-h-64 flex-col items-center justify-center text-center">
            <div className="mb-2 text-xs uppercase tracking-wide muted">{d === 'en-it' ? 'Che cosa significa?' : 'Come si dice in inglese?'} · {w.catTitle}</div>
            {d === 'en-it' ? (
              <><div className="en text-3xl">{w.en}</div><SpeakButton text={w.en} className="mt-2" label="ascolta" /></>
            ) : (
              <>
                <div className="text-3xl font-semibold">{w.it}</div>
                <input className="input mt-4 max-w-xs text-center" placeholder="Scrivi in inglese (facoltativo)" value={typed} onChange={(e) => setTyped(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') setFlipped(true) }} autoCapitalize="off" spellCheck={false} />
              </>
            )}
            <button className="btn-primary mt-6" onClick={() => setFlipped(true)}>Mostra risposta</button>
          </div>
          <div className="flip-face flip-back card flex min-h-64 flex-col items-center justify-center text-center">
            <div className="en text-2xl">{w.en} <SpeakButton text={w.en} /></div>
            {w.ipa && <div className="font-mono text-sm muted">/{w.ipa.replace(/^\/|\/$/g, '')}/</div>}
            <div className="mt-1 text-xl">{w.it}</div>
            {typedCheck && <div className={cx('mt-2 text-sm', typedCheck.verdict === 'wrong' ? 'text-rose-600' : 'text-emerald-600')}>{typedCheck.verdict === 'correct' ? '✔ Scritta correttamente' : typedCheck.verdict === 'typo' ? '≈ Quasi: controlla l\'ortografia' : `✗ Hai scritto "${typed}"`}</div>}
            <div className="mt-3 text-sm"><span className="en font-normal italic">{w.ex}</span> <SpeakButton text={w.ex} /></div>
            <div className="text-sm muted">{w.exIt}</div>
            {w.col?.length ? <div className="mt-2 text-xs">{w.col.join(' · ')}</div> : null}
          </div>
        </div>
      </div>
      {flipped && (
        <div className="grid grid-cols-4 gap-2 fade-in">
          <button className="btn bg-rose-600 text-white hover:bg-rose-700" onClick={() => grade(0)}>Non la sapevo</button>
          <button className="btn bg-amber-500 text-white hover:bg-amber-600" onClick={() => grade(1)}>Difficile</button>
          <button className="btn bg-emerald-600 text-white hover:bg-emerald-700" onClick={() => grade(2)}>Bene</button>
          <button className="btn bg-sky-600 text-white hover:bg-sky-700" onClick={() => grade(3)}>Facile</button>
        </div>
      )}
      <p className="text-center text-xs muted">Prova a ricordare PRIMA di girare la carta (richiamo attivo). Il prossimo ripasso viene programmato in base alla tua risposta.</p>
    </div>
  )
}
