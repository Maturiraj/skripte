// @vitest-environment happy-dom
import { readFileSync } from 'node:fs'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { SKRIPTE } from '@/app/skripte/data'
import { ETIKA_POGLAVLJA, ETIKA_PRVI_ROK } from '@/app/skripte/data/etika/meta'
import { ETIKA_UCITAJ } from '@/app/skripte/data/etika/index'
import EtikaViewer from '@/app/skripte/wiewers/etika/EtikaViewer'

afterEach(cleanup)

const izvor = (ime) => readFileSync(`${process.cwd()}/app/skripte/data/etika/${ime}`, 'utf8')

describe('Etika: poglavlja', () => {
  it('popis ima vodič i 17 poglavlja, svako sa svojim učitavanjem', () => {
    expect(ETIKA_POGLAVLJA.map((p) => p.broj)).toEqual([...Array(18).keys()])
    expect(Object.keys(ETIKA_UCITAJ)).toEqual(ETIKA_POGLAVLJA.map((p) => p.id))
    expect(SKRIPTE.find((s) => s.id === 'eti').razine[0].poglavlja).toHaveLength(18)
  })

  it('popis ne uvozi tekst poglavlja', () => {
    expect(izvor('meta.js')).not.toMatch(/\bimport\b[^\n]*from|import\(/)
    expect(izvor('index.js')).not.toMatch(/^import /m)
  })

  it.each(ETIKA_POGLAVLJA.map((p) => p.id))('%s: učitava se, bez zabranjenog sadržaja, skripte su ispravne', async (id) => {
    const { html } = await ETIKA_UCITAJ[id]()
    expect(html).toMatch(/^<!DOCTYPE html>/)
    expect(html.trimEnd().endsWith('</html>')).toBe(true)
    expect(html).not.toMatch(/€|discere|maturiraj|supabase|fetch\(|api\.anthropic|AI [Pp]rofesor|dolazi uskoro|uskoro dostupno/i)
    expect(html).not.toMatch(/location\.href|href=["'](?!#|https:\/\/www\.ncvvo\.hr)[^"']/)
    const skripte = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1])
    expect(skripte.length).toBeGreaterThan(0)
    for (const kod of skripte) expect(() => new Function(kod)).not.toThrow()
  })
})

describe('pojmovi iz kataloga za 2027.', () => {
  it.each([
    ['poglavlje-01', ['izvanmoralno', 'moralni sud', 'moralni razvoj', 'upućenost na druge']],
    ['poglavlje-10', ['dehumanizacija', 'dopustivost', 'budućih generacija']],
    ['poglavlje-11', ['bioraznolikost', 'ekološki holizam', 'bioetički senzibilitet', 'ekološki aktivizam']],
    ['poglavlje-12', ['odanost', 'međugeneracijska solidarnost']],
    ['poglavlje-15', ['represija', 'samovolja', 'racionalni autoritet']],
    ['poglavlje-17', ['perfekcionizam', 'amoralizam', 'etički skepticizam', 'moralni konflikt']],
  ])('%s ih objašnjava uz vježbu i rješenje', async (id, pojmovi) => {
    const { html } = await ETIKA_UCITAJ[id]()
    const dio = html.slice(html.indexOf('id="pojmovi-kataloga"'), html.indexOf('Pojmovnik ·')).toLowerCase()
    for (const pojam of pojmovi) expect(dio).toContain(pojam)
    expect(dio).toContain('prikaži obrazloženo rješenje')
  })
})

describe('EtikaViewer', () => {
  it('prikazuje popis s prvim rokom i otvara poglavlje u zatvorenom iframeu', async () => {
    render(<EtikaViewer subject={SKRIPTE.find((s) => s.id === 'eti')} onBack={() => {}} />)
    expect(screen.getByText(ETIKA_PRVI_ROK)).toBeTruthy()
    fireEvent.click(screen.getByText('Mitovi i religije'))
    const okvir = await screen.findByTitle('Etika · Mitovi i religije', {}, { timeout: 10000 })
    expect(okvir.getAttribute('sandbox')).toBe('allow-scripts allow-forms allow-modals')
    expect(okvir.getAttribute('srcdoc')).toContain('Mitovi i religije')
    fireEvent.click(screen.getByText('← lista poglavlja'))
    expect(screen.getByText('Moral, etika i temeljni pojmovi')).toBeTruthy()
  })
})
