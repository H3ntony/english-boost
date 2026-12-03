import { useEffect, useState } from 'react'
import type { Exercise } from '../types/content'
import { ExerciseRunner } from './Exercise'

/** Tutte le domande visibili insieme (come in un test di comprensione); notifica quando sono state tutte risposte. */
export function QuestionList({ items, source, onComplete }: { items: Exercise[]; source: string; onComplete?: (correct: number, total: number) => void }) {
  const [res, setRes] = useState<(boolean | null)[]>(() => items.map(() => null))
  useEffect(() => { setRes(items.map(() => null)) }, [items])
  useEffect(() => {
    if (res.length && res.every((x) => x !== null)) onComplete?.(res.filter(Boolean).length, res.length)
  }, [res]) // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className="space-y-6">
      {items.map((ex, i) => (
        <div key={ex.id ?? i} className="border-b border-slate-100 pb-5 last:border-0 dark:border-slate-800">
          <div className="mb-1 text-xs font-semibold muted">Domanda {i + 1}</div>
          <ExerciseRunner ex={ex} source={source} autoFocus={false} onAnswered={(ok) => setRes((r) => r.map((x, j) => (j === i ? ok : x)))} />
        </div>
      ))}
    </div>
  )
}
