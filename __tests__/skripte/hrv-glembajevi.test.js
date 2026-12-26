import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { Window } from 'happy-dom'
import { createContext, runInContext, runInNewContext } from 'node:vm'
import { describe, expect, it } from 'vitest'

const dir = 'app/skripte/data/hrv-components/'
const chapter = readFileSync(dir + 'poglavlje16.jsx', 'utf8')
const quotes = readFileSync(dir + 'H16_CitatnikTab.jsx', 'utf8')
const start = chapter.indexOf('function scannerGo(){')
const end = chapter.indexOf('/* Scanner */', start)

function analyze(value) {
  const output = {}
  const document = { getElementById: id => id === 'scanner-in' ? { value } : output }
  // The chapter embeds the analyzer inside a template literal.
  const source = runInNewContext('`' + chapter.slice(start, end) + '`')
  runInNewContext(source + '\nscannerGo()', { document })
  return output.innerHTML
}

describe('H16 · likovi i prizori', () => {
  it.each(['Beatrice', 'Beatrix Zygmuntowicz', 'sestra Angelika'])('%s označava šogoricu', name => {
    const html = analyze(name)
    expect(html).toContain('Leoneova šogorica')
    expect(html).not.toContain('maćeha')
  })
  it.each(['Šarlota', 'Charlotte', 'Castelli'])('%s označava maćehu', name => {
    expect(analyze(name)).toContain('maćeha')
    expect(analyze(name)).not.toContain('šogorica')
  })
  it('ne pripisuje neodređenu titulu jednoj osobi', () => {
    expect(analyze('barunica')).toContain('Nisu eksplicitno imenovani')
  })
  it('razlikuje činove po motivima', () => {
    expect(analyze('Puba spominje Faniku Canjeg')).toContain('I. čin (salon')
    expect(analyze('Sukob sina i oca, prošlost barunice')).toContain('II. čin (sukob s ocem)')
    expect(analyze('borim protiv Glembaja u samome sebi')).toContain('III. čin (razgovor')
  })
  it('razlikuje likove i uklanja neutemeljeno zanimanje iz ponavljanja', () => {
    expect(chapter + quotes).not.toMatch(/Castelli-Beatrice|Zygtmuntowicz|zabavljačica|bivša pjevačica/i)
    expect(chapter).toContain('Sestra je ovdje redovnički naslov')
  })
})

it('H16 · filtriranje, spremanje i kopiranje razlikuju navode i prepričane prizore', () => {
  const rawHtml = quotes.split('const CITATNIK_HTML = ')[1].split('function scheduleTabInit')[0].trim()
  const html = runInNewContext(rawHtml)
  const start = chapter.indexOf('const SCRIPTS_JS = ')
  const stop = chapter.indexOf('\n`;', start) + 3
  const scripts = runInNewContext(chapter.slice(start,stop) + '\nSCRIPTS_JS', {prviIspit:'2027-06-01',esejIspit:'2027-06-17'})
  const tools = scripts.slice(scripts.indexOf('const CIT_DATA2'), scripts.indexOf('/* ═══════════════════════════════════\n   POJMOVNIK v2'))
  const search = scripts.slice(scripts.indexOf('function citSearch('), scripts.indexOf('/* ══ SIDEBAR ACTIVATION'))
  const w = new Window({url: 'https://test.local'})
  w.document.body.innerHTML = html
  let copied = ''
  const ctx = createContext({document: w.document, localStorage: w.localStorage, navigator: {clipboard: {writeText: async t => {copied = t;}}}, setTimeout: () => {}})
  runInContext(tools + search, ctx)
  const grid = w.document.getElementById('cit-grid2')
  assert.equal(grid.querySelectorAll('.featured-quote').length, 40)
  assert.equal(w.document.querySelectorAll('.fq-napamet').length, 21)
  assert.equal(w.document.querySelectorAll('#cit-filter-row button').length, 9)
  const select = cat => ctx.citFilter2(cat, w.document.querySelector('[data-cat='+cat+']'))
  select('cin2')
  assert.equal(grid.querySelectorAll('.featured-quote').length, 6)
  grid.querySelector('[aria-label="Spremi zapis"]').click()
  assert.deepEqual(JSON.parse(w.localStorage.getItem('mt.hrv.h16.cit_stars')), [8])
  select('stars')
  assert.equal(grid.querySelectorAll('.featured-quote').length, 1)
  const copy = grid.querySelector('.fq-copy[onclick]')
  runInContext('(function () { '+copy.getAttribute('onclick')+' })', ctx).call(copy)
  assert.match(copied, /Prepričano.*Alisina sprovoda.*II\. čin/u)
  grid.querySelector('[aria-label="Ukloni iz spremljenih"]').click()
  assert.match(grid.textContent, /spremljenih/)
  const featured = w.document.querySelector('.fq-copy[data-copy]')
  runInContext('(function () { '+featured.getAttribute('onclick')+' })',ctx).call(featured)
  assert.match(copied,/borim protiv Glembaja u samome sebi!.*III\. čin/u)
  select('all')
  const input = w.document.getElementById('cit-search')
  input.value = 'Cvrkut ptica'
  ctx.citSearch(input.value)
  assert.equal([...grid.querySelectorAll('.featured-quote')].filter(el=>el.style.display!=='none').length, 1)
  assert.deepEqual([...w.document.querySelectorAll('.nav-row span')].map(e=>e.getAttribute('onclick')), ['sw(2)','sw(4)'])
  w.close()
})
