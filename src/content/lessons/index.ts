import type { Exercise, Lesson } from '../../types/content'
import { LESSON_BOOK_REFS } from '../books'
import { module1a } from './module1a'
import { module1b } from './module1b'
import { module2 } from './module2'
import { module3a } from './module3a'
import { module3b } from './module3b'
import { module4 } from './module4'

export const MODULES = [
  { n: 1, title: 'Fondamenta dell\'inglese', level: 'A1', desc: 'Le basi assolute: essere, avere, presente, passato, futuro, domande, preposizioni.' },
  { n: 2, title: 'Grammatica A2', level: 'A2', desc: 'Strutture necessarie per A2 Key: present perfect, past continuous, quantità, condizionali, funzioni comunicative.' },
  { n: 3, title: 'Grammatica B1', level: 'B1', desc: 'Strutture per B1 Preliminary: durata, passivo, relative, discorso indiretto, deduzione, connettivi.' },
  { n: 4, title: 'Grammatica B2', level: 'B2', desc: 'Strutture ad alto impatto per B2 First: condizionali, wish, causativa, word formation, key word transformation.' },
] as const

const SECTIONS = ['guided', 'practice', 'test'] as const

/** Assegna id stabili e argomento a ogni esercizio, aggiunge i riferimenti ai libri. */
function prepare(l: Lesson): Lesson {
  const withIds = (list: Exercise[], sec: string) => list.map((e, i) => ({ ...e, id: e.id ?? `${l.id}:${sec}:${i}`, topic: e.topic ?? l.id }))
  const out: Lesson = { ...l, bookRefs: [...(l.bookRefs ?? []), ...(LESSON_BOOK_REFS[l.id] ?? [])] }
  for (const s of SECTIONS) out[s] = withIds(l[s], s)
  return out
}

export const LESSONS: Lesson[] = [...module1a, ...module1b, ...module2, ...module3a, ...module3b, ...module4].map(prepare)

export const LESSON_BY_ID: Record<string, Lesson> = Object.fromEntries(LESSONS.map((l) => [l.id, l]))

export function lessonsOfModule(n: number): Lesson[] {
  return LESSONS.filter((l) => l.module === n)
}

/** Tutti gli esercizi di grammatica (per il Grammar Trainer e il ripasso). */
export const ALL_GRAMMAR_EXERCISES: { lesson: Lesson; ex: Exercise; section: string }[] = LESSONS.flatMap((l) =>
  SECTIONS.flatMap((s) => l[s].map((ex) => ({ lesson: l, ex, section: s }))),
)

export const EXERCISE_BY_ID: Record<string, { lesson: Lesson; ex: Exercise }> = Object.fromEntries(
  ALL_GRAMMAR_EXERCISES.map((x) => [x.ex.id as string, { lesson: x.lesson, ex: x.ex }]),
)
