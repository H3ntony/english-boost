import 'fake-indexeddb/auto'
import { beforeEach, describe, expect, it } from 'vitest'
import { initialState, snapshot, useStore, validateBackup } from '../src/store'

const ev = (correct: boolean, itemId = 'l1:test:0') => ({
  itemId, topic: 'present-simple', correct, source: 'Test', question: 'She ___ (work) here.', given: correct ? 'works' : 'work', correctText: 'works', explanation: '3ª persona: -s',
})

describe('archivio dei progressi', () => {
  beforeEach(() => useStore.getState().resetAll())

  it('una risposta sbagliata crea una voce nel quaderno degli errori e abbassa la padronanza', () => {
    const s = useStore.getState()
    s.recordAnswer(ev(true))
    s.recordAnswer(ev(false))
    const st = useStore.getState()
    expect(st.topics['present-simple'].attempts).toBe(2)
    expect(st.topics['present-simple'].correct).toBe(1)
    expect(st.topics['present-simple'].mastery).toBeCloseTo(0.1875, 2)
    expect(st.errors).toHaveLength(1)
    expect(st.errors[0]).toMatchObject({ given: 'work', correct: 'works', resolved: false, box: 0 })
  })

  it('lo stesso errore ripetuto non duplica la voce', () => {
    const s = useStore.getState()
    s.recordAnswer(ev(false))
    s.recordAnswer(ev(false))
    expect(useStore.getState().errors).toHaveLength(1)
  })

  it('l\'errore si risolve dopo 3 recuperi corretti consecutivi; un errore lo riporta a 0', () => {
    const s = useStore.getState()
    s.recordAnswer(ev(false))
    const id = useStore.getState().errors[0].id
    s.reviewError(id, true)
    s.reviewError(id, true)
    s.reviewError(id, false)
    expect(useStore.getState().errors[0]).toMatchObject({ box: 0, resolved: false, reviews: 3 })
    s.reviewError(id, true); s.reviewError(id, true)
    expect(useStore.getState().errors[0].resolved).toBe(false)
    s.reviewError(id, true)
    expect(useStore.getState().errors[0].resolved).toBe(true)
  })

  it('leggere la lezione non basta: l\'argomento è superato solo con la verifica ≥ 80%', () => {
    const s = useStore.getState()
    s.markLesson('present-simple', { read: true, guidedDone: true, practiceDone: true })
    expect(useStore.getState().topics['present-simple'].testPassed).toBe(false)
    s.recordTest('present-simple', 0.7)
    expect(useStore.getState().topics['present-simple'].testPassed).toBe(false)
    s.recordTest('present-simple', 0.9)
    expect(useStore.getState().topics['present-simple']).toMatchObject({ testPassed: true, testBest: 0.9, box: 1 })
  })

  it('flashcard e minuti di studio', () => {
    const s = useStore.getState()
    s.gradeCard('daily:work', 2)
    s.addStudyMinutes('2026-12-02', 0.5)
    s.addStudyMinutes('2026-12-02', 0.5)
    expect(useStore.getState().cards['daily:work'].reps).toBe(1)
    expect(useStore.getState().studyMinutes['2026-12-02']).toBe(1)
  })

  it('esportazione e importazione del backup', () => {
    const s = useStore.getState()
    s.recordAnswer(ev(false))
    s.addLog({ kind: 'grammar', refId: 'x', score: 0.5 })
    const snap = JSON.parse(JSON.stringify(snapshot()))
    expect(Object.keys(snap).sort()).toEqual(Object.keys(initialState).sort())
    expect(validateBackup(snap)).toBe(true)
    expect(validateBackup({ foo: 1 })).toBe(false)
    expect(validateBackup(null)).toBe(false)
    s.resetAll()
    expect(useStore.getState().errors).toHaveLength(0)
    useStore.getState().importState(snap)
    expect(useStore.getState().errors).toHaveLength(1)
    expect(useStore.getState().log).toHaveLength(1)
  })

  it('i dati vengono salvati in IndexedDB', async () => {
    useStore.getState().addLog({ kind: 'grammar', refId: 'persist', score: 1 })
    await new Promise((r) => setTimeout(r, 50))
    const { get } = await import('idb-keyval')
    const raw = await get<string>('english-boost-progress')
    expect(raw).toBeTruthy()
    expect(JSON.parse(raw!).state.log[0].refId).toBe('persist')
  })
})
