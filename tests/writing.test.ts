import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { beforeAll, describe, expect, it } from 'vitest'
import { analyzeWriting, countWords, detectTenses, thirdPerson, toIng } from '../src/engine/writing'
import { createSpellChecker, type SpellChecker } from '../src/engine/spell'
import { WRITING } from '../src/content/writing'

let spell: SpellChecker
beforeAll(() => {
  const d = (f: string) => readFileSync(resolve(__dirname, '../public/dict', f), 'utf-8')
  spell = createSpellChecker(d('en_GB.aff'), d('en_GB.dic'), d('en_US.aff'), d('en_US.dic'))
}, 60000)

const fixes = (text: string, o = {}) => analyzeWriting(text, o, spell).issues.filter((i) => i.suggestion).map((i) => `${i.original}→${i.suggestion}`)

describe('helpers', () => {
  it('third person and -ing', () => {
    expect(thirdPerson('go')).toBe('goes')
    expect(thirdPerson('study')).toBe('studies')
    expect(thirdPerson('watch')).toBe('watches')
    expect(thirdPerson('play')).toBe('plays')
    expect(toIng('make')).toBe('making')
    expect(toIng('stop')).toBe('stopping')
  })
  it('counts words with contractions as one', () => {
    expect(countWords("I'm fine, thanks. It's 5 o'clock.")).toBe(6)
  })
})

describe('typical Italian errors', () => {
  it('detects and corrects common mistakes', () => {
    const f = fixes('i have 21 years and my brother work in a factory. I am agree with you. Yesterday I didn\'t went to school. People is friendly. I live here since three years.')
    expect(f).toContain('i have 21 years→I am 21 years old')
    expect(f).toContain('I am agree→I agree')
    expect(f).toContain("didn't went→didn't go")
    expect(f).toContain('People is→People are')
    expect(f).toContain('since three years→for three years')
  })
  it('third person -s after he/she/it', () => {
    expect(fixes('She work in Milan.')).toContain('She work→She works')
    expect(fixes('He go to school.')).toContain('He go→He goes')
  })
  it('does not flag correct sentences', () => {
    const t = 'Does she work in Milan? I can\'t make it work. It cost me ten pounds yesterday. She read the book last week. From May to June we were in London. The data is sent to the cloud, i.e. a remote server.'
    const r = analyzeWriting(t, {}, spell)
    const errs = r.issues.filter((i) => i.severity === 'error')
    expect(errs.map((e) => e.original)).toEqual([])
  })
  it('collocations and uncountables', () => {
    const f = fixes('I did a mistake and I need some informations. Can you explain me the problem? I want to make a photo.')
    expect(f).toContain('did a mistake→made a mistake')
    expect(f).toContain('informations→information')
    expect(f).toContain('explain me→explain to me')
    expect(f).toContain('make a photo→take a photo')
  })
  it('articles a/an', () => {
    expect(fixes('I have a apple and an car.')).toEqual(expect.arrayContaining(['a apple→an apple', 'an car→a car']))
    expect(fixes('She is a university student and an hour late. He bought an LED.')).toEqual([])
  })
  it('register: contractions only flagged in formal texts', () => {
    expect(fixes("I'm writing to ask for information.", { register: 'formal' })).toContain("I'm→I am")
    expect(fixes("I'm writing to ask for information.", { register: 'informal' })).toEqual([])
  })
  it('spelling uses the dictionary', () => {
    const r = analyzeWriting('I recieve many emails from my freind.', {}, spell)
    const sp = r.issues.filter((i) => i.cat === 'spelling').map((i) => i.original)
    expect(sp).toEqual(['recieve', 'freind'])
    expect(r.issues.find((i) => i.original === 'recieve')?.msg).toContain('receive')
  })
  it('builds corrected sentences', () => {
    const r = analyzeWriting('He go to work every days.', {}, spell)
    expect(r.sentences[0].corrected).toBe('He goes to work every day.')
  })
  it('structure checks: length, greeting, closing', () => {
    const r = analyzeWriting('Thanks for the email. I am fine and I am happy that you are coming to my town next month. See you.', { minWords: 25, type: 'email-informal' }, spell)
    const msgs = r.issues.filter((i) => i.cat === 'structure').map((i) => i.msg).join(' ')
    expect(msgs).toMatch(/troppo breve/)
    expect(msgs).toMatch(/saluto/)
  })
  it('detects tense variety', () => {
    expect(detectTenses('I have lived here. I went there. I will go. I would like it. It was built in 1990.')).toEqual(
      expect.arrayContaining(['present perfect', 'past simple', 'future (will)', 'conditional (would)', 'passive']),
    )
  })
})

describe('model answers of the platform', () => {
  it('model texts contain no rule-based errors', () => {
    const problems: string[] = []
    for (const t of WRITING) {
      const r = analyzeWriting(t.model, { register: t.register, type: t.type }, spell)
      for (const i of r.issues.filter((x) => x.severity === 'error')) problems.push(`${t.id}: ${i.cat} "${i.original}" ${i.msg.slice(0, 60)}`)
    }
    expect(problems).toEqual([])
  })
})
