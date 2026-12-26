import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import { describe, expect, it, vi } from 'vitest'

vi.mock('@/app/skripte/data/hrv-components/ChapterWrapper', () => ({ default: () => null }))

const izvor = n => readFileSync(`app/skripte/data/hrv-components/poglavlje${String(n).padStart(2, '0')}.jsx`, 'utf8')
const poglavlja = Array.from({ length: 28 }, (_, i) => i + 1)

async function pitaj(n, odgovor) {
  const { default: Poglavlje } = await import(`../../app/skripte/data/hrv-components/poglavlje${n}.jsx`)
  const js = Poglavlje().props.scriptsJs
  const od = js.search(/(let aiAsking = false;|async function aiAsk\()/)
  const dio = js.slice(od, js.indexOf('function aiAskExample', od))
  const elementi = {}
  const document = { getElementById: id => (elementi[id] ??= { style: {}, value: 'Što je to?', innerHTML: '', focus() {}, scrollIntoView() {}, classList: { add() {}, remove() {} } }) }
  const fetch = vi.fn(async () => odgovor)
  const localStorage = { getItem: () => null, setItem() {} }
  const slanje = js.slice(js.indexOf('async function procijeniPisanje'), js.indexOf('/* ══ SUPABASE'))
  await runInNewContext(`${slanje}\n${dio}\naiAsk()`, { document, fetch, localStorage, console: { error() {} }, setTimeout() {} })
  return { fetch, prikaz: Object.values(elementi).map(e => e.innerHTML).join('\n') }
}

describe('AI profesor u poglavljima H20–H26', () => {
  const tijek = text => ({ ok: true, text: async () => 'data: ' + JSON.stringify({ type: 'content_block_delta', delta: { text } }) + '\n\n' })

  it.each([20, 21, 22, 23, 24, 25, 26])('H%i šalje pitanje poslužitelju i prikazuje samo dopušteno oblikovanje', async n => {
    const { fetch, prikaz } = await pitaj(n, tijek('<strong>Pravilo</strong> <img src=x onerror=alert(1)>'))
    expect(fetch).toHaveBeenCalledTimes(1)
    const [url, zahtjev] = fetch.mock.calls[0]
    expect(url).toBe('/api/ai')
    const tijelo = JSON.parse(zahtjev.body)
    expect(tijelo.mode).toBe('profesor')
    expect(tijelo.system).toMatch(/^Ti si AI profesor hrvatskog/)
    expect(tijelo.messages).toEqual([{ role: 'user', content: 'Što je to?' }])
    expect(prikaz).toContain('<strong>Pravilo</strong>')
    expect(prikaz).not.toContain('<img')
  })

  it('H20 i H21 prikazuju poruku kad poslužitelj odbije zahtjev', async () => {
    for (const n of [20, 21]) {
      const { prikaz } = await pitaj(n, { ok: false, json: async () => ({ error: 'x' }) })
      expect(prikaz).toContain('nije dostupan')
    }
  })

  it('nijedno poglavlje ne zove vanjski AI izravno', () => {
    for (const n of poglavlja) expect(izvor(n), `H${n}`).not.toContain('api.anthropic.com')
  })
})

it('podatci o romanima u H15 i H16 slažu se s djelom', () => {
  const novak = izvor(15)
  expect(novak).toContain('György Istvánffy')
  expect(novak).toContain('Martina Tintora')
  expect(novak).not.toMatch(/Amadeo|alkoholičar/)
  const kiklop = izvor(16)
  expect(kiklop).toContain('kazališni kritičar')
  expect(kiklop).toContain('Zoopolisu')
  expect(kiklop).not.toMatch(/Strah je jedina istina|· Šibenik|glumac u zagrebačkom/)
})

it('ne navodi udjele ni učestalost ispitnih pitanja bez izvora', () => {
  for (const n of poglavlja) {
    expect(izvor(n), `H${n}`).not.toMatch(/\d ?% (ispitnih pitanja|ispita<|maturaln|maturnih|sintaktičkih pitanja|pitanja iz)|na gotovo svakoj maturi|gotovo svake mature/)
  }
})

it('AI profesor vidi se samo u planu Pro', async () => {
  const { postaviPlan } = await import('@/app/skripte/data/hrv-components/racun')
  for (const n of [20, 21]) {
    const s = izvor(n)
    expect(s.indexOf('<div data-samo-pro hidden>'), `H${n}`).toBeGreaterThan(0)
    expect(s.indexOf('<div data-samo-pro hidden>'), `H${n}`).toBeLessThan(s.indexOf('id="ai-input"'))
  }
  const blok = { hidden: true }
  vi.stubGlobal('window', {})
  vi.stubGlobal('localStorage', { removeItem() {} })
  vi.stubGlobal('document', { getElementById: () => null, querySelectorAll: sel => sel === '[data-samo-pro]' ? [blok] : [] })
  for (const [plan, skriveno] of [['pro', false], ['starter', true], ['free', true], [undefined, true]]) {
    postaviPlan(plan)
    expect(blok.hidden, String(plan)).toBe(skriveno)
  }
  vi.unstubAllGlobals()
})

it('gumbi u H17 pozivaju zasebne funkcije za uzorak i brisanje', () => {
  const s = izvor(17)
  const brisanje = s.slice(s.indexOf('function scannerClear(){'), s.indexOf('function scannerDemo(){'))
  expect(brisanje).toContain("out.innerHTML = ''")
  expect(brisanje.trim().endsWith('}')).toBe(true)
})
