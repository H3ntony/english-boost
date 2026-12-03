// Copia i dizionari Hunspell (en-US e en-GB, licenze libere) in public/dict per il correttore ortografico offline.
import fs from 'node:fs'
import path from 'node:path'
const dst = path.resolve('public/dict')
fs.mkdirSync(dst, { recursive: true })
for (const [pkg, name] of [['dictionary-en', 'en_US'], ['dictionary-en-gb', 'en_GB']]) {
  const src = path.resolve('node_modules', pkg)
  if (!fs.existsSync(src)) { console.warn('Dizionario mancante:', pkg); continue }
  fs.copyFileSync(path.join(src, 'index.aff'), path.join(dst, `${name}.aff`))
  fs.copyFileSync(path.join(src, 'index.dic'), path.join(dst, `${name}.dic`))
}
console.log('Dizionari copiati in public/dict')
