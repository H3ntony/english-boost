import { useEffect, useRef, useState } from 'react'
import { snapshot, useStore, validateBackup } from '../store'
import { englishVoices, preferredVoiceName, setPreferredVoice, speak, sttAvailable, ttsAvailable, recorderAvailable } from '../engine/speech'
import { getRate, getTheme, setRate, setTheme, type Theme } from '../ui/theme'
import { Card, PageHeader } from '../ui/components'

export default function Settings() {
  const s = useStore()
  const [theme, setT] = useState<Theme>(getTheme())
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([])
  const [voice, setVoice] = useState(preferredVoiceName() ?? '')
  const [rate, setR] = useState(getRate())
  const [msg, setMsg] = useState<string | null>(null)
  const fileRef = useRef<HTMLInputElement>(null)
  useEffect(() => { englishVoices().then(setVoices) }, [])

  function exportData() {
    const data = JSON.stringify({ app: 'english-boost', exported: new Date().toISOString(), state: snapshot() }, null, 2)
    const blob = new Blob([data], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `english-boost-backup-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 1000)
    setMsg('✔ Backup esportato.')
  }

  async function importData(f: File) {
    try {
      const json = JSON.parse(await f.text())
      const st = json?.state ?? json
      if (!validateBackup(st)) { setMsg('✗ File non valido: non sembra un backup di English Boost.'); return }
      if (!confirm('Importare il backup? I progressi attuali verranno sostituiti.')) return
      s.importState(st)
      setMsg('✔ Backup importato.')
    } catch { setMsg('✗ Impossibile leggere il file.') }
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Impostazioni e backup" subtitle="I progressi sono salvati sul dispositivo (IndexedDB); le preferenze in localStorage. La piattaforma non invia i tuoi dati a nessun server: l'unica eccezione è il riconoscimento vocale di Chrome/Edge, che elabora l'audio sui server del produttore del browser mentre usi il microfono." />
      <Card title="Aspetto">
        <div className="flex flex-wrap gap-2">{(['light', 'dark', 'system'] as Theme[]).map((t) => <button key={t} className={t === theme ? 'btn-primary' : 'btn-secondary'} onClick={() => { setT(t); setTheme(t) }}>{t === 'light' ? '☀️ Chiaro' : t === 'dark' ? '🌙 Scuro' : '🖥️ Sistema'}</button>)}</div>
      </Card>
      <Card title="Voce e audio">
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="label" htmlFor="voice">Voce inglese preferita</label>
            <select id="voice" className="input" value={voice} onChange={(e) => { setVoice(e.target.value); setPreferredVoice(e.target.value) }}>
              <option value="">Automatica (preferenza inglese britannico)</option>
              {voices.map((v) => <option key={v.name} value={v.name}>{v.name} ({v.lang})</option>)}
            </select>
            <p className="mt-1 text-xs muted">{voices.length} voci inglesi disponibili nel browser. Le voci "Natural/Online" di Edge sono le più realistiche.</p>
          </div>
          <div>
            <label className="label" htmlFor="rate">Velocità predefinita: {rate}×</label>
            <input id="rate" type="range" min={0.6} max={1.3} step={0.05} value={rate} onChange={(e) => { const r = Number(e.target.value); setR(r); setRate(r) }} className="w-full accent-brand-600" />
            <button className="btn-secondary mt-2" onClick={() => speak('Hello! This is how I sound. Good luck with your Cambridge exam.', { rate })}>🔊 Prova la voce</button>
          </div>
        </div>
        <ul className="mt-4 space-y-1 text-sm">
          <li>{ttsAvailable() ? '✅' : '❌'} Sintesi vocale (ascolti e pronuncia)</li>
          <li>{sttAvailable() ? '✅' : '❌'} Riconoscimento vocale (trascrizione dello speaking – Chrome/Edge, richiede connessione)</li>
          <li>{recorderAvailable() ? '✅' : '❌'} Registrazione dal microfono</li>
        </ul>
      </Card>
      <Card title="Backup dei progressi">
        <p className="mb-3 text-sm muted">Esporta i progressi in un file JSON (da conservare o trasferire su un altro computer) e reimportali quando vuoi.</p>
        <div className="flex flex-wrap gap-2">
          <button className="btn-primary" onClick={exportData}>⬇ Esporta progressi</button>
          <button className="btn-secondary" onClick={() => fileRef.current?.click()}>⬆ Importa progressi</button>
          <input ref={fileRef} type="file" accept="application/json,.json" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) void importData(f); e.target.value = '' }} />
        </div>
        {msg && <p className="mt-2 text-sm">{msg}</p>}
        <div className="mt-4 text-xs muted">Contenuto: {Object.keys(s.topics).length} argomenti, {Object.keys(s.cards).length} flashcard, {s.errors.length} errori, {s.log.length} attività, {s.examAttempts.length} simulazioni.</div>
      </Card>
      <Card title="Zona pericolosa">
        <button className="btn-danger" onClick={() => { if (confirm('Cancellare TUTTI i progressi? Ti consiglio di esportare prima un backup.') && confirm('Confermi definitivamente?')) { s.resetAll(); setMsg('Progressi azzerati.') } }}>Azzera tutti i progressi</button>
      </Card>
      <Card title="Informazioni">
        <ul className="list-disc space-y-1 pl-5 text-sm">
          <li>English Boost funziona offline (PWA) dopo il primo caricamento, tranne il riconoscimento vocale del browser.</li>
          <li>Nessun servizio a pagamento e nessuna IA esterna: correzioni e raccomandazioni si basano su regole trasparenti.</li>
          <li>La piattaforma non rilascia punteggi Cambridge ufficiali e non può garantire il superamento dell'esame.</li>
        </ul>
      </Card>
    </div>
  )
}
