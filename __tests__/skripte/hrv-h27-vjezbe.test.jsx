import { runInNewContext } from 'node:vm'
import { describe, expect, it, vi } from 'vitest'
import H27 from '@/app/skripte/data/hrv-components/poglavlje27'

vi.mock('@/app/skripte/data/hrv-components/ChapterWrapper', () => ({ default: () => null }))

const { bodyHtml, scriptsJs } = H27().props
const naslov = 'const INTERP_QS = ['
const od = scriptsJs.indexOf(naslov)
const doRetka = scriptsJs.indexOf('\n];', od)
const pitanja = runInNewContext(scriptsJs.slice(od, doRetka + 3) + '\nINTERP_QS')

describe('Vježbe uz školski esej', () => {
  it('čuva 40 pitanja u četirima skupinama i točan odgovor na prvom mjestu', () => {
    expect(pitanja).toHaveLength(40)
    expect(new Set(pitanja.map(pitanje => pitanje.q)).size).toBe(40)
    for (const cat of ['interp', 'rasp', 'usp', 'stil']) {
      expect(pitanja.filter(pitanje => pitanje.cat === cat)).toHaveLength(10)
    }
    for (const { q, opts, correct, e } of pitanja) {
      expect(q.trim().endsWith('?')).toBe(true)
      expect(opts).toHaveLength(2)
      expect(opts.every(opcija => opcija.trim().length > 0)).toBe(true)
      expect(opts[0]).not.toBe(opts[1])
      expect(correct).toBe(0)
      expect(e.trim().length).toBeGreaterThan(0)
    }
  })

  it('usmjerava odlomke prema zadatku i razlikuje jezičnu preporuku od bodovanja', () => {
    const razrada = pitanja.filter(pitanje => pitanje.cat === 'interp')[3]
    expect(razrada.opts[razrada.correct]).toContain('polazno pitanje i smjernice')
    expect(bodyHtml).toContain('Odlomke rasporedi prema polaznom pitanju i smjernicama.')

    const rjecnik = pitanja.filter(pitanje => pitanje.cat === 'stil')[8]
    expect(rjecnik.e).toContain('Raspon, primjerenost i točnost')
    expect(bodyHtml).toContain('Katalog vrednuje raspon, primjerenost i točnost izraza')
    expect(bodyHtml + scriptsJs).not.toMatch(/bez teze nema bodova|bodove za stil|5\+ puta/i)
  })
})
