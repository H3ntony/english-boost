import type { BookRef } from '../types/content'

/** File della cartella Materiale (letti, mai modificati). I numeri di pagina sono quelli del PDF. */
export const BOOKS = {
  pet: "Compact Preliminary for Schools - Student's book without answers.pdf",
  b2sb: "B2 First compact 3rd Edition Student's Book without Answers.pdf",
  b2tb: 'B2 First compact 3rd Edition Teacher Book.pdf',
  b1p98: "Cambridge compact B1 student's book II ed. Page 98.pdf",
  key: 'ANSWER KEY.PDF',
  t1: 'B1 PRELIMINARY 2020 - TEST 1.PDF',
  t2: 'B1 PRELIMINARY 2020 - TEST 2.PDF',
  t3: 'B1 PRELIMINARY 2020 - TEST 3.PDF',
  t4: 'B1 PRELIMINARY 2020 - TEST 4.PDF',
  emails: 'Inglese.pdf',
  lex1: 'HTEC 8 LEX1 14. 10 26.pdf',
} as const

export const materialeUrl = (file: string, page?: number) => `./materiale/${encodeURIComponent(file)}${page ? `#page=${page}` : ''}`

const P = (page: number, label: string): BookRef => ({ file: BOOKS.pet, page, label: `Compact Preliminary – ${label}` })
const B = (page: number, label: string): BookRef => ({ file: BOOKS.b2sb, page, label: `Compact B2 First – ${label}` })

/** Collegamenti tra lezioni e pagine dei libri forniti dalla docente (pagine PDF, verificate tramite OCR). */
export const LESSON_BOOK_REFS: Record<string, BookRef[]> = {
  'm1-modals': [P(9, 'Unit 1, Listening: modals'), P(79, 'Grammar reference – Modals (1)'), P(42, 'Unit 5 – Modals (2)'), P(154, 'Modal verbs (practice)')],
  'm1-present-simple': [P(11, 'Unit 1 Grammar – Present simple & continuous'), P(80, 'Grammar reference – Present simple')],
  'm1-present-continuous': [P(11, 'Unit 1 Grammar – Present simple & continuous'), P(81, 'Grammar reference – Present continuous, state verbs'), B(5, 'Unit 1 Grammar – Present tenses')],
  'm1-questions': [P(87, 'Grammar reference – Question forms & short answers'), P(155, 'Questions and negatives: review')],
  'm1-past-simple': [P(17, 'Unit 2 Grammar – Past simple'), P(82, 'Grammar reference – Past simple'), B(8, 'Unit 2 Grammar – Past tenses')],
  'm2-past-continuous': [P(17, 'Unit 2 Grammar – Past continuous'), P(82, 'Grammar reference – Past continuous')],
  'm1-comparatives': [P(25, 'Unit 3 Grammar – Comparative & superlative'), P(83, 'Grammar reference – Comparatives'), P(149, 'Spelling: comparatives; good or well?')],
  'm1-adj-adv': [P(148, 'Adjectives: position and form'), P(149, 'Good or well?')],
  'm2-present-perfect': [P(33, 'Unit 4 Grammar – Present perfect'), P(38, 'ever, never, yet, already, just / since & for'), P(86, 'Grammar reference – ever, never, yet, already, just'), B(17, 'Unit 4 – Present perfect')],
  'm3-pp-continuous': [B(17, 'Unit 4 – Present perfect'), P(38, 'since & for')],
  'm1-future': [P(41, 'Unit 5 Grammar – Future forms'), P(87, 'Grammar reference – Future forms'), B(21, 'Unit 5 – Future forms')],
  'm3-used-to': [P(49, 'Unit 6 Grammar – used to'), P(88, 'Grammar reference – used to')],
  'm2-verb-patterns': [P(89, 'Grammar reference – Verbs + infinitive / -ing'), P(152, 'Verb + -ing or to infinitive?'), B(16, 'Unit 4 – Verbs + to / -ing')],
  'm3-verb-patterns': [P(89, 'Grammar reference – Verbs + infinitive / -ing'), B(16, 'Unit 4 – Verbs + to / -ing')],
  'm3-past-perfect': [P(57, 'Unit 7 Grammar – Past perfect'), P(90, 'Grammar reference – Past perfect'), B(8, 'Unit 2 – Past tenses')],
  'm3-reported': [P(91, 'Grammar reference – Reported speech'), P(92, 'Reported questions'), B(36, 'Unit 9 – Reported speech')],
  'm3-passive': [P(93, 'Grammar reference – The passive'), B(32, 'Unit 8 – Passive forms')],
  'm2-conditionals-01': [P(65, 'Unit 8 Grammar – First & second conditional'), P(94, 'Grammar reference – Conditionals')],
  'm3-second-conditional': [P(65, 'Unit 8 Grammar – First & second conditional'), P(94, 'Grammar reference – Conditionals'), B(29, 'Unit 7 – Conditionals 1–3')],
  'm4-third-conditional': [B(29, 'Unit 7 – Conditionals 1–3, mixed conditionals'), B(55, 'Grammar reference – Unit 7')],
  'm3-relative': [P(85, 'Grammar reference – who, which & where'), B(24, 'Unit 6 – Relative clauses'), B(54, 'Grammar reference – Non-defining relative clauses')],
  'm2-irregular-verbs': [P(115, 'Irregular verbs (1)'), P(116, 'Irregular verbs (2)'), P(153, 'Irregular verbs: past forms and spelling')],
  'm3-phrasal-verbs': [P(117, 'Phrasal verb builder'), P(118, 'Phrasal verbs: communication, daily routines'), B(70, 'Phrasal verb builder')],
  'm2-countable': [P(145, 'Nouns: singular and plural'), P(146, 'Quantifiers and determiners')],
  'm1-articles-plurals': [P(145, 'Nouns: singular and plural'), P(147, 'Spelling: regular plural nouns')],
  'm3-too-enough': [B(17, 'Unit 4 – Too and enough'), P(140, 'Very, so or too?')],
  'm3-linkers': [P(95, 'Writing bank – making your writing more interesting'), B(30, 'Unit 7 – Contrast links'), B(26, 'Unit 6 – Purpose links')],
  'm1-connectors': [P(95, 'Writing bank – linking words'), { file: BOOKS.b1p98, page: 1, label: 'Compact B1 p.98 – linking words' }],
  'm3-modals-deduction': [P(106, 'Speaking bank Part 2 – guesses (It might be...)'), B(13, 'Unit 3 – Modal verbs')],
  'm4-modals-perfect': [B(13, 'Unit 3 – Modal verbs'), B(51, 'Grammar reference – can\'t have / couldn\'t have')],
  'm4-wish': [B(40, 'Unit 10 – Wish and if only'), B(58, 'Grammar reference – Wish and if only')],
  'm4-causative': [B(40, 'Unit 10 – Causative have and get'), B(58, 'Grammar reference – causative')],
  'm4-reporting-verbs': [B(36, 'Unit 9 – Reported speech'), B(57, 'Grammar reference – Reported speech')],
  'm4-word-formation': [B(6, 'Unit 1 – Forming adjectives (Part 3)'), B(38, 'Unit 9 – Noun suffixes (Part 3)'), B(22, 'Unit 5 – Noun suffixes')],
  'm4-kwt': [B(17, 'Unit 4 – Quick steps to Part 4'), B(30, 'Unit 7 – Part 4'), B(47, 'Revision – sentence transformation')],
  'm4-collocations': [B(14, 'Unit 3 – Dependent prepositions'), B(33, 'Unit 8 – Collocations'), B(10, 'Unit 2 – Fixed phrases')],
  'm4-future-advanced': [B(21, 'Unit 5 – Future forms')],
  'm3-confusing-words': [P(127, 'English for Spanish speakers – which preposition?'), P(129, 'Go, get to, arrive; come, go, bring, take')],
}

/** Riferimenti per le sezioni di abilità */
export const SKILL_BOOK_REFS: Record<string, BookRef[]> = {
  'writing-email': [P(96, 'Writing bank – Part 1: an email'), P(97, 'Key language for emails'), B(60, 'Writing bank – email/letter')],
  'writing-article': [P(99, 'Writing bank – Part 2: an article'), { file: BOOKS.b1p98, page: 1, label: 'Compact B1 p.98 – Writing Part 2: an article (model answer)' }, B(62, 'Writing bank – article')],
  'writing-story': [P(101, 'Writing bank – Part 2: a story'), P(21, 'Unit 2 – Writing a story')],
  'writing-essay': [B(59, 'Writing bank – Part 1: essay'), B(42, 'Unit 10 – Essay, extreme adjectives')],
  'writing-review': [B(61, 'Writing bank – review'), B(18, 'Unit 4 – Review')],
  'writing-report': [B(63, 'Writing bank – report')],
  'speaking-p1': [P(103, 'Speaking bank – Part 1'), B(64, 'Speaking bank – Part 1')],
  'speaking-p2': [P(106, 'Speaking bank – Part 2 (describing a photo)'), P(107, 'Where things are in a photo'), B(65, 'Speaking bank – Part 2')],
  'speaking-p3': [P(111, 'Speaking bank – Part 3'), B(67, 'Speaking bank – Part 3')],
  'speaking-p4': [P(113, 'Speaking bank – Part 4'), B(68, 'Speaking bank – Part 4')],
  'b2-exam-info': [B(75, 'Exam information (B2 First)')],
}
