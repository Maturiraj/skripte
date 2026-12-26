// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import GeografijaViewer from '@/app/skripte/wiewers/geo/GeografijaViewer'
import { SKRIPTE } from '@/app/skripte/data'
import { GEO_PODACI, GEO_POGLAVLJA_META, geoPoglavljeHtml } from '@/app/skripte/data/geo'
import { MOTOR } from '@/app/skripte/data/geo/predlozak/motor'

afterEach(cleanup)

// Potpodručja iz ispitnoga kataloga NCVVO-a za 2026./2027.
const KATALOG = ['1.1', '1.2', '2.1', '2.2', '2.3', '2.4', '2.5', '2.6', '2.7', '2.8', '3.1', '3.2', '3.3']

describe('skripta iz geografije', () => {
  it('pokriva sva potpodručja kataloga', () => {
    const pokriveno = new Set(GEO_PODACI.map((p) => p.katalog.split(' ')[0]))
    expect([...pokriveno].sort()).toEqual(KATALOG)
  })

  it('kartica predmeta ima isti popis poglavlja kao skripta', () => {
    const geo = SKRIPTE.find((s) => s.id === 'geo')
    expect(geo.razine[0].poglavlja.map((p) => [p.id, p.naziv])).toEqual(GEO_POGLAVLJA_META.map((p) => [p.id, p.naslov]))
  })

  it.each(GEO_PODACI.map((p) => [p.id, p]))('%s ima potpune i ispravne zadatke', (id, p) => {
    for (const [, , opts] of [...p.scenariji, ...p.kviz]) expect(new Set(opts).size).toBe(4)
    for (const [, opts] of p.drill) expect(new Set(opts).size).toBe(4)
    for (const x of p.primjeri) if (x.opts) expect(new Set(x.opts).size).toBe(4)
    for (const [, k] of p.razvrstaj.primjeri) expect(p.razvrstaj.kategorije[k]).toBeTruthy()
    expect(new Set(p.parovi.flat()).size).toBe(16)
    expect(p.kviz.length).toBeGreaterThanOrEqual(8)
    expect(p.primjeri.map((x) => x.tip)).toEqual(['Višestruki izbor', 'Kratki odgovor', 'Produženi odgovor'])

    const html = geoPoglavljeHtml(id)
    expect(html).toContain(MOTOR)
    // Kod lekcije smije sadržavati riječ undefined, tekst ne smije.
    expect(html.replace(MOTOR, () => '')).not.toMatch(/undefined|NaN|\*\*|\[object/)
    expect(html.match(/class="layer/g)).toHaveLength(8)
  })

  it('otvara poglavlje i prelazi na drugo samo na poruku iz lekcije', () => {
    render(<GeografijaViewer onBack={() => {}} />)
    fireEvent.click(screen.getByText('Reljef na Zemlji'))
    const okvir = screen.getByTitle('Geografija · Reljef na Zemlji')

    const poruka = (source) => fireEvent(window, Object.assign(new Event('message'), { data: { tip: 'geo-poglavlje', id: 'g06' }, source }))
    poruka({})
    expect(screen.getByTitle('Geografija · Reljef na Zemlji')).toBeTruthy()
    poruka(okvir.contentWindow)
    expect(screen.getByTitle('Geografija · Vode na Zemlji')).toBeTruthy()
  })
})
