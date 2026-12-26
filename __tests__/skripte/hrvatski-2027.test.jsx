// @vitest-environment happy-dom
import { readFileSync } from 'node:fs'
import { runInNewContext, Script } from 'node:vm'
import { describe, expect, it, vi } from 'vitest'
import H27 from '@/app/skripte/data/hrv-components/poglavlje27'
import H28 from '@/app/skripte/data/hrv-components/poglavlje28'
import { esejDjela2027 } from '@/app/skripte/data/hrv-components/esejDjela2027'
import { lektiraHtml, lektira, izborEseja, prviIspit, esejIspit } from '@/app/skripte/data/hrv-components/hrvKatalog'
import { feedbackScript } from '@/app/skripte/data/hrv-components/hrvPisanje'

vi.mock('@/app/skripte/data/hrv-components/ChapterWrapper', () => ({ default: () => null }))

// Ugrađene skripte stvaraju vlastiti DOM. Izoliramo samo provjeravani dio bez
// pokretanja analitike, mrežnih poziva ili intervala.
const esej = H27().props
const sazetak = H28().props
function dio(js, od, doRetka) {
  const start = js.indexOf(od)
  const end = js.indexOf(doRetka, start + od.length)
  if (start < 0 || end < 0) throw new Error(od + ' / ' + doRetka)
  return js.slice(start, end)
}

describe('Hrvatski jezik 2026./2027.', () => {
  it('sva poglavlja koriste zajedničku navigaciju i aktualni kalendar', () => {
    for (let n = 1; n <= 28; n++) {
      const file = 'app/skripte/data/hrv-components/poglavlje' + String(n).padStart(2, '0') + '.jsx'
      const source = readFileSync(file, 'utf8')
      expect(source.includes('\u0024{lektiraHtml}'), file).toBe(true)
      expect(/2026-06-08|2026,5,1[56]|data-star="2026"|HRV-2026.pdf/.test(source), file).toBe(false)
    }
    expect(prviIspit).toBe('2027-06-16T09:00:00+02:00')
    expect(esejIspit).toBe('2027-06-17T09:00:00+02:00')
    const nav = document.createElement('nav')
    nav.innerHTML = lektiraHtml
    expect(nav.querySelectorAll('a')).toHaveLength(21)
    expect(nav.querySelectorAll('[data-star="2027"]')).toHaveLength(6)
    expect(izborEseja).toEqual(['d09','d07','d11','d18','d03','d20'])
    expect(esejDjela2027).toHaveLength(6)
    esejDjela2027.forEach((v, i) => {
      const code = izborEseja[i]
      const a = nav.querySelector('[data-code="' + code + '"]')
      expect(a.dataset.star).toBe('2027')
      expect(new URL(a.href).searchParams.get('lektira')).toBe(lektira[code].djelo)
      expect(v.autor.split(' ').pop()).toBe(lektira[code].autor.split(' ').pop())
      expect(v.argumenti).toHaveLength(2)
    })
  })

  it('razlikuje toleranciju od cilja i ne uvodi gornju granicu eseja', () => {
    new Script(esej.scriptsJs)
    const rules = dio(esej.scriptsJs, 'const ESSAY_TARGET_WORDS', '/* ══ SUPABASE')
    const { essayLengthStatus, ESSAY_TIMER_SECONDS } = runInNewContext(rules + '\n({essayLengthStatus,ESSAY_TIMER_SECONDS})')
    expect([395,396,439,440,451].map(essayLengthStatus)).toEqual(['short','tolerance','tolerance','target','target'])
    expect(ESSAY_TIMER_SECONDS).toBe(9600)
    expect(esej.scriptsJs.match(/examPractice: true/g)).toHaveLength(6)
  })

  it('provjerava sažetak na granicama i otvara aktualni nacrt', () => {
    const js = sazetak.scriptsJs
    new Script(js)
    const code = dio(js, 'function summaryLengthStatus', '\n}') + '\n}\n' +
      dio(js, 'const SUM_STORAGE_PREFIX', 'function sumInit') +
      dio(js, 'function aiGetEssayText', 'async function aiRunFeedback') +
      dio(js, 'function chkGetEssayText', 'function chkRunAutoChecks')
    const memory = new Map([['mt.hrv.h28.current_text','esej01'],['mt.hrv.h28.sum_esej01',JSON.stringify({text:'Spremljeno'})]])
    let editor = null
    const api = runInNewContext(code + '\n({summaryLengthStatus, sumState, chkGetEssayText, aiGetEssayText})', {
      localStorage: { getItem: key => memory.get(key) }, chkState: {},
      document: { getElementById: () => editor }
    })
    expect(api.sumState.timerDuration).toBe(4800)
    expect([179,180,199,200,250,251,275,276].map(n => api.summaryLengthStatus(n).split(' ')[0]))
      .toEqual(['Ispod','Ispod','Ispod','U','U','Iznad','Iznad','Iznad'])
    expect(api.summaryLengthStatus(179)).not.toBe(api.summaryLengthStatus(180))
    expect(api.summaryLengthStatus(275)).not.toBe(api.summaryLengthStatus(276))
    expect(api.chkGetEssayText()).toBe('Spremljeno')
    api.sumState.currentTextId = 'esej01'
    editor = {value:'Izmjena'}
    expect(api.aiGetEssayText().text).toBe('Izmjena')
    expect(api.chkGetEssayText()).toBe('Izmjena')
    editor.value = ''
    expect(api.aiGetEssayText()).toBeNull()
  })

  it.each([
    ['Pisanje eseja', esej, 'ws', 'currentTopicId', 'mt.hrv.h27.essay_'],
    ['Pisanje sažetka', sazetak, 'sum', 'currentTextId', 'mt.hrv.h28.sum_'],
  ])('%s odmah sprema svaku izmjenu, uključujući brisanje', (naziv, poglavlje, k, id, prefix) => {
    const { scriptsJs: js, bodyHtml } = poglavlje
    expect(dio(bodyHtml, 'id="tab4"', '</button>')).toContain(naziv)
    expect(dio(js, 'id="' + k + '-textarea"', '</textarea>')).toContain('oninput="' + k + 'OnInput()"')
    const funkcija = ime => dio(js, 'function ' + k + ime + '(', '\n}') + '\n}\n'
    const editor = { value: '' }
    const status = { style: {} }
    const memory = new Map()
    const localStorage = { setItem: (key, value) => memory.set(key, value) }
    const onInput = runInNewContext(
      dio(js, 'const ' + k.toUpperCase() + '_STORAGE_PREFIX', 'function ' + k + 'Init') +
      ['CountWords', 'OnInput', 'AutoSave'].map(funkcija).join('') +
      k + 'State.' + id + ' = "tema"; ' + k + 'OnInput', {
        ESSAY_TIMER_SECONDS: 9600, localStorage, wsUpdateCounter: vi.fn(), sumUpdateAll: vi.fn(),
        document: { getElementById: name => name === k + '-textarea' ? editor : status },
      })
    for (const text of ['Prvi unos', 'Čaj &amp; šećer\n', '']) {
      editor.value = text
      onInput()
      expect(JSON.parse(memory.get(prefix + 'tema')).text).toBe(text)
    }
    localStorage.setItem = () => { throw new Error('Nema mjesta') }
    editor.value = 'Još pišem'
    onInput()
    expect(status.textContent).toContain('Greška pri spremanju')
    expect(editor.value).toBe('Još pišem')
  })

  it('obje procjene koriste poslužitelj i spajaju dijelove odgovora', async () => {
    const event = text => 'data: ' + JSON.stringify({ type:'content_block_delta', delta:{text} }) + '\n\n'
    const fetch = vi.fn(async () => ({ok:true, text: async () => event('{"a":') + event('1}')}))
    const send = runInNewContext(feedbackScript + '\nprocijeniPisanje', {fetch})
    const input = 'ž'.repeat(4100)
    expect(await send('pravila', input)).toBe('{"a":1}')
    const [url, opts] = fetch.mock.calls[0]
    expect(url).toBe('/api/ai')
    const {messages} = JSON.parse(opts.body)
    expect(messages.map(m => m.content.length)).toEqual([4000,100])
    for (const chapter of [esej, sazetak]) expect(chapter.scriptsJs).toContain(feedbackScript)
  })
})

it('H27 i H28 nude provjeru kriterija i objašnjenje graničnih slučajeva', () => {
  for (const [html, pitanje, odgovor] of [
    [esej.bodyHtml, 'nejasno izrečena tvrdnja', 'cijela je razrada usmjerena na zadatak'],
    [sazetak.bodyHtml, '190 riječi', 'Sačuvani su uzrok'],
  ]) {
    const template = document.createElement('template')
    template.innerHTML = html
    const details = [...template.content.querySelectorAll('details')].find(el =>
      el.querySelector('summary')?.textContent.includes(pitanje))
    expect(details?.textContent).toContain(odgovor)
  }
  expect(esej.bodyHtml).toContain('HRV-2027.pdf#page=26')
  expect(esej.bodyHtml).not.toContain('Ogledni primjer · ocjena 5')
  expect(sazetak.bodyHtml).not.toContain('80% bodova')
})

it('čuva duljine polazišta i pisanih primjera te skriva objašnjenja do otvaranja', () => {
  for (const [html, naziv, min, max] of [
    ...['Hamlet','Stranac','Zlocin','Stanac','Matos','Simic'].map(k => [esej.bodyHtml, k, 440, Infinity]),
    [sazetak.bodyHtml, 'Knjiznica', 200, 250],
  ]) {
    const template = document.createElement('template')
    template.innerHTML = html
    const section = template.content.querySelector('[data-primjer="' + naziv + '"]')
    const parts = section.querySelectorAll('details')
    expect(parts).toHaveLength(6)
    expect(section.querySelector('details[open]')).toBeNull()
    const size = part => [...part.querySelectorAll('p')].map(p => p.textContent).join(' ').trim().split(/\s+/).length
    const n = size(parts[1])
    expect(n).toBeGreaterThanOrEqual(min)
    expect(n).toBeLessThanOrEqual(max)
    expect(parts[1].querySelector('summary').textContent).toContain(String(n))
    if (naziv === 'Knjiznica') {
      expect(size(parts[0])).toBeGreaterThanOrEqual(600)
      expect(size(parts[0])).toBeLessThanOrEqual(800)
    }
  }
})

it('razlikuje ovogodišnji esej od dodatnih vježbi u lekciji i kvizu', () => {
  expect(esej.bodyHtml).toContain('Raspravljački esej izvan formata mature 2026./2027.')
  expect(esej.bodyHtml).toContain('Format mature 2026./2027.')
  expect(esej.scriptsJs).toContain('Uključuje i usporedni esej.')
  expect(esej.scriptsJs).toContain('Među dodatne vježbe argumentacije')
  expect(esej.scriptsJs).not.toMatch(/najmoćnija stilska figura|najčešći tip na maturi|Koji esej zahtjeva/i)
})
