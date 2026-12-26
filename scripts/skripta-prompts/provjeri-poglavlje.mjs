// node scripts/skripta-prompts/provjeri-poglavlje.mjs nje 01
// Kao wiewers/lekcija/provjeri.mjs, ali „crteži” jezika su snimke iz samoga poglavlja.
// Uz pravila kostura traži i opseg koji vrijedi za jezike.
import { readFileSync } from 'node:fs'
import { pregledajPoglavlje, blokovi } from '../../app/skripte/wiewers/lekcija/provjera.js'

const [predmet, nn] = process.argv.slice(2)
const baza = new URL(`../../app/skripte/data/${predmet}/`, import.meta.url)
const izvor = readFileSync(new URL(`poglavlja/p${nn}.js`, baza), 'utf8')
const p = (await import('data:text/javascript;charset=utf-8,' + encodeURIComponent(izvor))).default
const zahtjevi = JSON.parse(readFileSync(new URL('katalog.json', baza))).filter(z => z.poglavlje === Number(nn)).map(z => z.id)
const slike = Object.fromEntries(Object.keys(p.snimke || {}).map(k => [k, true]))
const g = pregledajPoglavlje({ ...p, slike }, zahtjevi)
const uvjet = (ok, poruka) => { if (!ok) g.push(poruka) }
uvjet(p.broj === Number(nn), 'broj ne odgovara imenu datoteke')
uvjet(p.lekcije.length >= 3, 'najmanje 3 lekcije')
uvjet(p.dijagnostika.length === 5, 'dijagnostika: točno 5')
uvjet(p.kviz.length >= 10, 'kviz: najmanje 10')
uvjet(p.kartice.length >= 12, 'kartice: najmanje 12')
uvjet(p.vjezbe.length >= 6, 'vježbe: najmanje 6')
for (const l of p.lekcije) for (const v of ['primjer', 'provjera']) uvjet(l.blokovi.some(b => b[v]), `${l.id}: nema ${v}`)
const dulji = p.kviz.filter(q => q.o.every((o, i) => i === q.t || o.length < q.o[q.t].length))
uvjet(dulji.length <= p.kviz.length * 0.4, 'kviz: točan je prečesto najdulji')
for (const t of blokovi(p, 'slika')) uvjet(p.snimke?.[t], 'nema snimke ' + t)
console.log(g.length ? g.join('\n') : `U redu: ${predmet} p${nn} (${zahtjevi.length} zahtjeva)`)
process.exitCode = g.length ? 1 : 0
