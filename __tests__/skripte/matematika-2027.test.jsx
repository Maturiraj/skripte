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
