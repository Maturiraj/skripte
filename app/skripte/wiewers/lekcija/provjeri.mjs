// Brza provjera jednoga poglavlja bez pokretanja aplikacije:
//   node app/skripte/wiewers/lekcija/provjeri.mjs <predmet> <nn>
// Datoteka poglavlja je data/<predmet>/poglavlja/<slovo><nn>.js, a crteži wiewers/<predmet>/slike/<slovo><nn>.jsx.
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { pregledajPoglavlje } from './provjera.js'

const [predmet, nn] = process.argv.slice(2)
const korijen = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const mapa = path.join(korijen, 'data', predmet)
const datoteka = readdirSync(path.join(mapa, 'poglavlja')).find(f => f.endsWith(nn + '.js'))
const p = (await import(pathToFileURL(path.join(mapa, 'poglavlja', datoteka)))).default
const katalog = JSON.parse(readFileSync(path.join(mapa, 'katalog.json'), 'utf8'))
const crtezi = path.join(korijen, 'wiewers', predmet, 'slike', datoteka + 'x')
// JSX se ovdje ne izvodi: čitaju se samo imena iz završnoga `export default { ime: Komponenta }`.
const imena = existsSync(crtezi) ? readFileSync(crtezi, 'utf8').match(/export default \{([^}]*)\}/)?.[1] ?? '' : ''
const slike = Object.fromEntries([...imena.matchAll(/(\w+)\s*(?=[:,]|$)/g)].map(m => [m[1], true]))
const greske = pregledajPoglavlje({ ...p, slike }, katalog.filter(z => z.poglavlje === Number(nn)).map(z => z.id))
console.log(greske.length ? greske.join('\n') : `U redu: ${datoteka}`)
process.exitCode = greske.length ? 1 : 0
