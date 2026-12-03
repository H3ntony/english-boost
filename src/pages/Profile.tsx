import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { ExamId, Skill } from '../types/content'
import type { Profile as P, StudyMode } from '../store/types'
import { useStore } from '../store'
import { MODE_INFO } from '../engine/planner'
import { examAdvice } from '../engine/diagnostic'
import { daysLeft, SKILL_IT, SKILLS } from '../engine/recommender'
import { Card, PageHeader, cx } from '../ui/components'

const EXAMS: { id: ExamId; name: string; desc: string }[] = [
  { id: 'A2', name: 'A2 Key', desc: 'Livello elementare: comunicare in situazioni quotidiane semplici.' },
  { id: 'B1', name: 'B1 Preliminary', desc: 'Livello intermedio: lavoro, studio, viaggi; testi e conversazioni di uso comune.' },
  { id: 'B2', name: 'B2 First', desc: 'Livello intermedio superiore: argomentare, testi complessi, Use of English.' },
]

export default function Profile() {
  const s = useStore()
  const nav = useNavigate()
  const p = s.profile
  const [name, setName] = useState(p?.name ?? '')
  const [target, setTarget] = useState<ExamId | null>(p?.target ?? null)
  const [examDate, setExamDate] = useState(p?.examDate ?? '')
  const [minutes, setMinutes] = useState(p?.minutesPerDay ?? 60)
  const [focus, setFocus] = useState<Skill[]>(p?.focus ?? [])
  const [mode, setMode] = useState<StudyMode>(p?.mode ?? 'intensive')
  const [saved, setSaved] = useState(false)
  const left = daysLeft(examDate || null)
  const advice = s.diagnostic ? examAdvice(s.diagnostic.overall, left) : null

  function save() {
    const prof: P = { name: name.trim(), target, examDate: examDate || null, minutesPerDay: minutes, focus, mode, createdAt: p?.createdAt ?? Date.now() }
    s.setProfile(prof)
    setSaved(true)
    setTimeout(() => nav(s.diagnostic ? '/plan' : '/diagnostic'), 600)
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Profilo e obiettivo" subtitle="Questi dati servono a costruire il piano di studio. Restano solo sul tuo dispositivo." />

      <Card title="Chi sei">
        <label className="label" htmlFor="name">Nome (facoltativo)</label>
        <input id="name" className="input max-w-sm" value={name} onChange={(e) => setName(e.target.value)} placeholder="Il tuo nome" />
      </Card>

      <Card title="Certificazione obiettivo">
        {advice && <div className="mb-3 rounded-xl bg-sky-50 p-3 text-sm text-sky-900 dark:bg-sky-900/20 dark:text-sky-200">🧭 In base al test diagnostico: {advice.text} <b>Suggerito: {advice.suggested}</b></div>}
        <div className="grid gap-3 md:grid-cols-3">
          {EXAMS.map((e) => (
            <button key={e.id} onClick={() => setTarget(e.id)} className={cx('rounded-2xl border-2 p-4 text-left transition', target === e.id ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/30' : 'border-slate-200 hover:border-brand-300 dark:border-slate-700')}>
              <div className="font-semibold">{e.name}</div>
              <div className="mt-1 text-sm muted">{e.desc}</div>
            </button>
          ))}
        </div>
        <p className="mt-2 text-xs muted">Non sei sicuro? Fai prima il test diagnostico: ti suggerirà l'obiettivo più realistico. Nessuna piattaforma può garantire il superamento dell'esame.</p>
      </Card>

      <Card title="Tempo disponibile">
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="label" htmlFor="date">Data dell'esame</label>
            <input id="date" type="date" className="input" value={examDate} onChange={(e) => setExamDate(e.target.value)} />
            {left !== null && <p className="mt-1 text-sm muted">Mancano <b>{left}</b> giorni.</p>}
          </div>
          <div>
            <label className="label" htmlFor="min">Minuti di studio al giorno: <b>{minutes}</b></label>
            <input id="min" type="range" min={15} max={300} step={15} value={minutes} onChange={(e) => setMinutes(Number(e.target.value))} className="w-full accent-brand-600" />
            <div className="flex justify-between text-xs muted"><span>15 min</span><span>5 ore</span></div>
          </div>
        </div>
      </Card>

      <Card title="Modalità di studio">
        <div className="grid gap-3 md:grid-cols-3">
          {(Object.keys(MODE_INFO) as StudyMode[]).map((m) => (
            <button key={m} onClick={() => setMode(m)} className={cx('rounded-2xl border-2 p-4 text-left transition', mode === m ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/30' : 'border-slate-200 hover:border-brand-300 dark:border-slate-700')}>
              <div className="font-semibold">{m === 'emergency' ? '🚨' : m === 'intensive' ? '🔥' : '🔁'} {MODE_INFO[m].label}</div>
              <div className="mt-1 text-sm muted">{MODE_INFO[m].desc}</div>
            </button>
          ))}
        </div>
      </Card>

      <Card title="Abilità su cui concentrarti (facoltativo)">
        <div className="flex flex-wrap gap-2">
          {SKILLS.map((k) => (
            <label key={k} className={cx('chip cursor-pointer border px-3 py-1.5 text-sm', focus.includes(k) ? 'border-brand-500 bg-brand-100 dark:bg-brand-900/40' : 'border-slate-300 dark:border-slate-700')}>
              <input type="checkbox" className="hidden" checked={focus.includes(k)} onChange={() => setFocus(focus.includes(k) ? focus.filter((x) => x !== k) : [...focus, k])} />
              {SKILL_IT[k]}
            </label>
          ))}
        </div>
      </Card>

      <div className="flex items-center gap-3">
        <button className="btn-primary px-6 py-3" onClick={save}>Salva</button>
        {saved && <span className="text-emerald-600">✔ Salvato</span>}
      </div>
    </div>
  )
}
