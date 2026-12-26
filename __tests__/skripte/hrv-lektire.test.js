import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import { expect, it } from 'vitest'

function data(id) {
  const jsx = readFileSync('app/skripte/data/hrv-components/poglavlje'+id+'.jsx', 'utf8')
  const start = jsx.indexOf('const SCRIPTS_JS = ')
  const script = runInNewContext(jsx.slice(start,jsx.indexOf('\n`;',start)+3)+'\nSCRIPTS_JS',
    {prviIspit:'2027-06-01',esejIspit:'2027-06-17'})
  const rows = key => {
    const from = script.indexOf('const '+key+' ')
    const pos = from < 0 ? script.indexOf('const '+key+'=') : from
    return runInNewContext(script.slice(pos, script.indexOf('\n];',pos)+3)+'\n'+key)
  }
  return { quiz: rows('KVIZ_Q'), cards: rows('CIT_DATA2') }
}

it.each([
  [12, /Komu je posvećena/, /Dujmu Balistriliću/],
  [12, /moli pred odlazak/, /IV\. pjevanje/],
  [12, /događa u V\./, /ubija Holoferna/],
  [13, /znamenje u crkvi/, /Lerovo/],
  [14, /II\. pjevanje Noćnik/, /Novičino/],
  [15, /Kada je objavljen Prijan/, /1873/],
])('H%i · %s', (id, question, answer) => {
  const { quiz, cards } = data(id)
  const item = quiz.find(row=>question.test(row.q))
  expect(item.o[item.t]).toMatch(answer)
  expect(item.e.length).toBeGreaterThan(15)
  expect(cards).toHaveLength(40)
})

it('H12 · svaki ulomak ima stranicu izvornika', () => {
  const { cards } = data(12)
  expect(new Set(cards.map(row=>row.text)).size).toBe(40)
  cards.forEach(row=>expect(row.meta).toMatch(/str\. \d+/))
  expect(cards.find(row=>row.text.includes('bičag')).meta).toContain('str. 68')
})
