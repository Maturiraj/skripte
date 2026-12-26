// @vitest-environment happy-dom
import { describe, expect, it } from 'vitest'
import visa from '@/app/skripte/data/mat/visa/p00b'
import niza from '@/app/skripte/data/mat/niza/p00b'

const parse = html => new DOMParser().parseFromString(html.replace(/<head>[\s\S]*?<\/head>/i, ""), "text/html")

describe('Matematika · katalog 2026./2027.', () => {
  it.each([
    [visa.html, 180, 45, 60],
    [niza, 150, 35, 40],
  ])('Provjerava trajanje, zadatke i bodove za razinu %#', (html, minute, pitanja, bodovi) => {
    const doc = parse(html)
    doc.querySelectorAll('script,style').forEach(el => el.remove())
    const text = doc.body.textContent.replace(/\s+/g,' ')
    expect(text).toContain(minute+' minuta')
    expect(text).toContain(pitanja+' zadataka')
    expect(text).toContain(bodovi+' bodova')
    expect(text).not.toMatch(/80 bodova|bez kalkulatora|2 × 90/)
  })
  it('Zbraja bodove triju cjelina više razine', () => {
    const doc = parse(visa.html)
    new Function('document',doc.querySelector('script').textContent)(doc)
    const inputs = [...doc.querySelectorAll('#mat-score input')]
    expect(inputs.map(el => Number(el.max))).toEqual([20,24,16])
    inputs.forEach(el => {
      el.value = el.max
      el.dispatchEvent(new Event('input',{bubbles:true}))
    })
    expect(doc.querySelector('#mat-total').textContent).toBe('60/60 · 100 %')
  })
})

import { MAT_NIZA_RAZINA } from '@/app/skripte/data/mat/niza'
import { MAT_VISA_RAZINA } from '@/app/skripte/data/mat/visa'

describe('Matematika · izvori i opseg', () => {
  it('odvaja primjere od službenih zadataka i učestalosti', () => {
    const b = Object.values(MAT_NIZA_RAZINA.chapters).join('\n')
    const a = Object.values(MAT_VISA_RAZINA.chapters).join('\n')
    expect(b.match(/Vježba za samoprovjeru<\/div>/g)).toHaveLength(72)
    expect(b).not.toMatch(/MAT B 20\d\d (LJETO|JESEN) · Zadatak|bodova svake mature|70\+ stvarnih/)
    expect(a).not.toMatch(/% netočnih|NCVVO ne da kalkulator|~50 bodova|90 sek po pitanju · kao NCVVO/)
    expect(MAT_VISA_RAZINA.chapters.p18).toContain('Integrali nisu navedeni kao ishod')
  })
  it('prikazuje primjere iz odgovarajućega poglavlja', () => {
    const b = MAT_NIZA_RAZINA.chapters
    expect(b.p02).toContain('tri četvrtine početne cijene')
    expect(b.p06).toContain('36 − 36 = 0')
    expect(b.p16).toContain('medijan je 4')
  })
})

it('može prevesti ugrađene skripte u svih 44 poglavlja', () => {
  let total = 0
  for (const level of [MAT_VISA_RAZINA, MAT_NIZA_RAZINA]) {
    for (const [id, html] of Object.entries(level.chapters)) {
      const blocks = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)]
      expect(blocks.length, id).toBeGreaterThan(0)
      for (const [, js] of blocks) expect(() => new Function(js), id).not.toThrow()
      total++
    }
  }
  expect(total).toBe(44)
})
