// node --test scripts/skripta-emit.selftest.mjs
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildChapterFile, citajKatalog, cuvaRedoslijed, izmijesaj, provjeriPoglavlje } from './skripta-emit.mjs'

const primjer = () => JSON.parse(readFileSync(new URL('./primjeri/poglavlje-sociologija.json', import.meta.url), 'utf8'))
const katalog = citajKatalog('\uFEFFID,Vrsta,Zahtjev,Plan\nSOC-09-001,x,"a, b",S01\nSOC-09-002,x,c,S01\nSOC-09-003,x,d,S01\n')

test('ispravan primjer prolazi i javlja nepokrivenu stavku', () => {
  const r = provjeriPoglavlje(primjer(), katalog)
  assert.deepEqual(r.greske, [])
  assert.match(r.upozorenja[0], /SOC-09-003/)
})

test('pokvareno poglavlje se odbija', () => {
  const p = primjer()
  p.katalog = ['SOC-99-999']
  p.quiz[0].answer = 7
  p.quiz[1].exp = 'Točan je odgovor A.'
  p.theory[0].content = 'Tekst <div>ručni HTML</div>'
  p.viska = 1
  delete p.izvori
  const g = provjeriPoglavlje(p, katalog).greske.join('\n')
  for (const ocekivano of [/SOC-99-999/, /answer nije indeks/, /poziva na slovo/, /HTML u gradivu/, /nepoznato polje: viska/, /izvori/]) assert.match(g, ocekivano)
})

test('miješanje čuva točan odgovor, ponovljivo je i ne dira nizove', () => {
  const q = { q: 'x', opts: ['prvi', 'drugi', 'treći', 'četvrti'], answer: 0 }
  const a = izmijesaj(q)
  assert.equal(a.opts[a.answer], 'prvi')
  assert.deepEqual(izmijesaj(q), a)
  for (const opts of [['1945', '1968', '1991'], ['10 %', '20 %'], ['prvi', 'Ništa od navedenog']]) assert.ok(cuvaRedoslijed({ opts }))
})

test('točan odgovor nije uvijek na istom mjestu', () => {
  const p = primjer()
  p.quiz = Array.from({ length: 5 }, (_, i) => ({ q: `p${i}`, opts: ['da', 'ne', 'možda'], answer: 0, exp: 'e' }))
  const quiz = JSON.parse(buildChapterFile(p).split('export default ')[1]).quiz
  assert.ok(new Set(quiz.map(q => q.answer)).size > 1)
  assert.ok(quiz.every(q => q.opts[q.answer] === 'da'))
})

test('obrazloženje koje imenuje slovo odbija se u svakom obliku', () => {
  const g = exp => { const p = primjer(); p.quiz[0].exp = exp; return provjeriPoglavlje(p, katalog).greske.join() }
  for (const exp of ['Točno je pod A.', 'Vidi pod b).', 'Točan je C jer tako stoji.', 'Ispravno: D.', 'B je netočan.', 'Opcija (A) miješa pojmove.', 'Odgovor B vrijedi.'])
    assert.match(g(exp), /poziva na slovo/, exp)
  for (const exp of ['Skupina AB je rijetka.', 'Vitamin A pomaže vidu.', 'Točno je: Aristotel.', 'Pod Austrijom je bila do 1918.', 'Točno je B-stanica.'])
    assert.doesNotMatch(g(exp), /poziva na slovo/, exp)
})
