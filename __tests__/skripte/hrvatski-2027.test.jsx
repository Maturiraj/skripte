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

describe('H27 procjena ulomka', () => {
  function pripremiProcjenu(topicId, sourceText) {
    const js = esej.scriptsJs
    const code = dio(js, 'const ESSAY_TARGET_WORDS', '/* ══ SUPABASE') +
      dio(js, 'const ESSAY_TOPICS', 'function wsInit') +
      dio(js, 'function wsCountWords', 'function wsOnInput') +
      dio(js, 'function aiGetEssayText', '// AUTO-INIT') +
      '\n({ESSAY_TOPICS, aiRunFeedback})'
    const text = 'riječ '.repeat(440).trim()
    const previousFeedback = Object.fromEntries(
      ['tvrdnja', 'argumentacija', 'povezanost', 'rjecnik', 'tocnost']
        .map(key => [key, {score: 3, preporuka: 'Razradi primjer.'}]),
    )
    const historyKey = 'mt.hrv.h27.ai_feedback_history'
    const draftKey = 'mt.hrv.h27.essay_' + topicId
    const draft = JSON.stringify({text})
    const memory = new Map([
      ['mt.hrv.h27.current_essay', topicId],
      [draftKey, draft],
      [historyKey, JSON.stringify([{topicId, wordCount: 440, feedback: previousFeedback}])],
    ])
    const first = document.createElement('div')
    const second = document.createElement('div')
    let result = first
    const timers = []
    const send = vi.fn(async () => JSON.stringify(previousFeedback))
    const api = runInNewContext(code, {
      document: { getElementById: name => name === 'ai-feedback-result' ? result : null },
      localStorage: { getItem: key => memory.get(key), setItem: (key, value) => memory.set(key, value) },
      AI_FEEDBACK_STORAGE_KEY: historyKey,
      aiGetTier: () => 'pro',
      aiIncrementUsage: vi.fn(),
      aiRenderPanel: () => { result = second },
      setTimeout: fn => timers.push(fn),
      pojmEscapeHtml: String,
      procijeniPisanje: send,
    })
    if (sourceText !== undefined) api.ESSAY_TOPICS.find(topic => topic.id === topicId).sourceText = sourceText
    return {api, first, second, timers, send, text, memory, draftKey, draft, historyKey, previousFeedback}
  }

  it.each([
    ['m27-stranac', undefined, 'AI nema polazni tekst'],
    ['m27-zlocin', undefined, 'AI nema polazni tekst'],
    ['m27-stanac', undefined, 'AI nema polazni tekst'],
    ['m27-matoš', undefined, 'AI nema polazni tekst'],
    ['m27-hamlet', '  ', 'AI nema polazni tekst'],
    ['m27-simic', undefined, 'AI nema polazni tekst'],
    ['int01', undefined, 'Povratna informacija za vježbu'],
    ['stara-tema', undefined, 'Povratna informacija za vježbu'],
  ])('ne prikazuje bodove za %s iz brojčanog odgovora bez polaznog teksta', async (id, sourceText, message) => {
    const run = pripremiProcjenu(id, sourceText)
    await run.api.aiRunFeedback()
    expect(run.send).toHaveBeenCalledOnce()
    expect(run.send.mock.calls[0][1]).toContain('Brojčana procjena omogućena: ne')
    expect(run.send.mock.calls[0][1]).toContain('Polazni tekst za procjenu: nije dostavljen')
    expect(run.send.mock.calls[0][1]).toContain(run.text)
    expect(run.timers).toHaveLength(1)
    run.timers[0]()
    for (const result of [run.first, run.second]) {
      expect(result.textContent).toContain(message)
      expect(result.textContent).toContain('Razradi primjer.')
      expect(result.querySelector('.ai-result-score')).toBeNull()
      expect(result.querySelector('.ai-cat-score')).toBeNull()
    }
    expect(run.memory.get(run.draftKey)).toBe(run.draft)
    expect(JSON.parse(run.memory.get(run.historyKey))[1].feedback).toEqual(run.previousFeedback)
  })

  it('osigurava da stvarni polazni tekst u zahtjevu omogućuje oba prikaza bodova', async () => {
    const text = 'Izvorni ogledni tekst za provjeru.'
    const run = pripremiProcjenu('m27-stranac', text)
    await run.api.aiRunFeedback()
    expect(run.send.mock.calls[0][1]).toContain('Brojčana procjena omogućena: da')
    expect(run.send.mock.calls[0][1]).toContain('Polazni tekst za procjenu: ' + text)
    expect(run.timers).toHaveLength(1)
    run.timers[0]()
    for (const result of [run.first, run.second]) {
      expect(result.querySelector('.ai-result-score').textContent).toBe('30')
      expect(result.querySelectorAll('.ai-cat-score')).toHaveLength(5)
    }
  })

  it('upute za aktualne teme opisuje kao put do polaznog teksta', () => {
    expect(esej.scriptsJs).toContain('Gdje pronaći polazni tekst')
    expect(esej.scriptsJs).not.toContain('Ulomak za čitanje')
  })
})
