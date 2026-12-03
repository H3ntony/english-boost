import Typo from 'typo-js'

/** Interfaccia minima di un correttore ortografico (permette di usarne uno finto nei test). */
export interface SpellChecker {
  check(word: string): boolean
  suggest(word: string, limit?: number): string[]
}

/** Parole tecniche/nomi accettati anche se assenti dal dizionario Hunspell. */
const EXTRA = new Set(
  'plc plcs hmi hmis iot cad cam cnc pcb pcbs led leds usb wifi wi-fi app apps online offline email emails e-mail smartphone smartphones cobot cobots robotics mechatronics mechatronic microcontroller microcontrollers arduino raspberry ai ok okay its ict pneumatic pneumatics servo servos firmware dataset datasets lidar tpu 3d 2d covid youtube instagram tiktok whatsapp google internship internships workflow scada'
    .split(' '),
)

export function createSpellChecker(gbAff: string, gbDic: string, usAff?: string, usDic?: string): SpellChecker {
  const gb = new Typo('en_GB', gbAff, gbDic)
  const us = usAff && usDic ? new Typo('en_US', usAff, usDic) : null
  return {
    check(word) {
      const w = word.replace(/[’]/g, "'")
      if (!/[a-z]/i.test(w)) return true
      if (EXTRA.has(w.toLowerCase())) return true
      if (/^[A-Z0-9-]{2,}$/.test(w)) return true // sigle
      if (/\d/.test(w)) return true
      const ok = (x: string) => gb.check(x) || (us ? us.check(x) : false)
      return ok(w) || (/'s$/i.test(w) && ok(w.slice(0, -2)))
    },
    suggest(word, limit = 3) {
      try { return gb.suggest(word, limit) } catch { return [] }
    },
  }
}

let loading: Promise<SpellChecker | null> | null = null

/** Carica i dizionari offline da /dict (copiati da dictionary-en / dictionary-en-gb). */
export function loadSpellChecker(base = './dict/'): Promise<SpellChecker | null> {
  if (!loading) {
    loading = (async () => {
      try {
        const get = (f: string) => fetch(base + f).then((r) => { if (!r.ok) throw new Error(f); return r.text() })
        const [ga, gd, ua, ud] = await Promise.all([get('en_GB.aff'), get('en_GB.dic'), get('en_US.aff'), get('en_US.dic')])
        return createSpellChecker(ga, gd, ua, ud)
      } catch (e) {
        console.warn('Dizionario non disponibile', e)
        loading = null
        return null
      }
    })()
  }
  return loading
}
