import { Script, runInNewContext } from 'node:vm'
import { describe, expect, it, vi } from 'vitest'
import H28 from '../../app/skripte/data/hrv-components/poglavlje28'

vi.mock('../../app/skripte/data/hrv-components/ChapterWrapper', () => ({ default: () => null }))

const { bodyHtml, scriptsJs } = H28().props
const match = scriptsJs.match(/const INTERP_QS = \[[\s\S]*?\n\];/)
if (!match) throw new Error('Nedostaju pitanja iz provjera razumijevanja')
const questions = runInNewContext(`${match[0]}\nINTERP_QS`)
const groups = Object.groupBy(questions, question => question.cat)

describe('H28 · priprema za maturalni sažetak', () => {
  it('zadržava 40 zasebnih pitanja, dva ponuđena odgovora i točan odgovor na prvom mjestu', () => {
    expect(() => new Script(scriptsJs)).not.toThrow()
    expect(questions).toHaveLength(40)
    expect(new Set(questions.map(({ q }) => q)).size).toBe(40)
    expect(Object.keys(groups)).toEqual(['koraci', 'tipovi', 'anti', 'parafraza'])
    for (const group of Object.values(groups)) expect(group).toHaveLength(10)
    for (const question of questions) {
      expect(question.correct).toBe(0)
      expect(question.opts).toHaveLength(2)
      expect(question.opts[0]).not.toBe(question.opts[1])
      expect(question.e.trim()).not.toBe('')
    }
  })

  it('usklađuje provjere razumijevanja s katalogom i predloženim planom lekcije', () => {
    expect(groups.koraci[0].opts[0]).toBe('10 minuta')
    expect(groups.koraci[0].e).toContain('predloženoj raspodjeli')
    expect(groups.koraci[2].opts[0]).toBe('80 minuta')
    expect(bodyHtml).toContain('Prijedlog vremenske podjele · 80 min')
    expect(groups.tipovi[3].opts[0]).toBe('Neknjiževni tekst od približno 600 do 800 riječi')
    expect(bodyHtml).toContain('polazni je tekst <strong>neknjiževni</strong>')
    expect(groups.tipovi[9].opts[0]).toBe('Uvod, razradu i zaključak')
    expect(groups.anti[3].opts[0]).toBe('200–250 riječi')
    expect(groups.anti[3].e).toContain('180–275')
    expect(groups.anti[7].opts[0]).toContain('čuva logičan slijed i smisao')
    expect(groups.anti[9].opts[0]).toContain('Autor izražava žaljenje')
  })
})
