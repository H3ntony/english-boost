import type { VocabCategory, VocabWord } from '../../types/content'
import { GENERAL_VOCAB } from './general'
import { TECHNICAL_VOCAB } from './technical'

export const VOCAB: VocabCategory[] = [...GENERAL_VOCAB, ...TECHNICAL_VOCAB]

export interface WordRef extends VocabWord { id: string; cat: string; catTitle: string; technical: boolean }

export const wordId = (cat: string, en: string) => `${cat}:${en.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`

export const ALL_WORDS: WordRef[] = VOCAB.flatMap((c) =>
  c.words.map((wd) => ({ ...wd, id: wordId(c.id, wd.en), cat: c.id, catTitle: c.titleIt, technical: !!c.technical })),
)

export const WORD_BY_ID: Record<string, WordRef> = Object.fromEntries(ALL_WORDS.map((x) => [x.id, x]))
