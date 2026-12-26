// node --test scripts/skripta-prompts/provjera-sadrzaja.selftest.mjs   (svi primjeri su izmišljeni)
import test from 'node:test'
import assert from 'node:assert/strict'
import { provjeriKod, indeksIspita } from './provjera-sadrzaja.mjs'

const kat = { ids: new Set(['ABC-01-001']), prefiksi: new Set(['ABC']) }
const ispiti = indeksIspita([{ id: 'X-1', pitanje: 'Koja izmišljena životinja živi na ljubičastom otoku iza sedam mora?', ponudeno: { A: 'zmaj', B: 'grifon', C: 'feniks' } }])

test('ispravno poglavlje nema nalaza', () => {
  const kod = `export default { pokriva: ['ABC-01-001'], kviz: [{ q: 'Koliko je dva i dva?', o: ['3', '4', ','], t: 1, exp: 'Zbroj.' }] }`
  const r = provjeriKod(kod, { kat, ispiti })
  assert.deepEqual([r.pitanja, r.nalazi], [1, []])
})

test('pokvareno poglavlje', () => {
  const kod = [
    "const a = ['ABC-01-009']",
    "const k = [{ q: 'Prvo?', opts: ['a', ''], correct: 5, exp: 'x' },",
    "  { q: 'Koja izmišljena životinja živi na ljubičastom otoku iza sedam mora?', o: ['feniks', 'zmaj', 'grifon'], t: 0 }]",
    'const HTML = `<script>var Q=[{q:\\`Prvo?\\`, opts:[\\`a\\`,\\`\\`], correct:1}]</script>`',
  ].join('\n')
  const v = provjeriKod(kod, { kat, ispiti }).nalazi.map(n => n.vrsta)
  for (const x of ['oznaka nije u katalogu', 'prazno', 'točan odgovor ne postoji', 'isto pitanje i odgovori na ispitu', 'pitanje se ponavlja']) assert.ok(v.includes(x), x)
})

test('točan odgovor uvijek na istom mjestu', () => {
  const kod = 'const k = [' + Array.from({ length: 8 }, (_, i) => `{q:'P${i}?',o:['a','b','c'],t:2}`) + ']'
  assert.match(provjeriKod(kod).nalazi.at(-1).opis, /C u 8 od 8/)
})
