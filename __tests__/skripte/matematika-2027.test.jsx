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

import { napredakKviza } from '@/app/skripte/data/mat/visa/napredak'

describe('Matematika A · svladana pitanja', () => {
  function quiz(storage) {
    const doc = parse('<div id="prog-bar"></div><span id="prog-pct"></span>')
    const solve = new Function('document', 'localStorage', 'ALL_QUESTIONS',
      napredakKviza('p19') + '\nreturn svladanoUKvizu;'
    )(doc, storage, [{ id: 'a' }, { id: 'b' }])
    return { solve, label: doc.getElementById('prog-pct'), bar: doc.getElementById('prog-bar') }
  }
  it('ne prihvaća stare postotke, nepoznate oznake i dvostruko bodovanje', () => {
    const data = new Map([['maturiraj_p19_prog', '99'], ['maturiraj_p19_prog_ids_v1', '["staro"]']])
    const store = {getItem:k=>data.get(k), setItem:(k,v)=>data.set(k,v)}
    const first = quiz(store)
    expect(first.label.textContent).toBe('0/2 · 0%')
    first.solve('staro')
    first.solve('b')
    first.solve('b')
    expect(first.bar.style.width).toBe('50%')
    const second = quiz(store)
    expect(second.label.textContent).toBe('1/2 · 50%')
    second.solve('a')
    expect(second.label.textContent).toBe('2/2 · 100%')
    expect(data.get('maturiraj_p19_prog')).toBe('99')
  })
  it('računa napredak i kada pohrana nije dostupna', () => {
    const denied = () => { throw new Error('Zabranjena pohrana') }
    const {solve,label} = quiz({getItem:denied,setItem:denied})
    solve('b')
    expect(label.textContent).toBe('1/2 · 50%')
  })
  it('u 21 poglavlju koristi oznaku pitanja i zanemaruje samo otvaranje kartice', () => {
    const pages = Object.entries(MAT_VISA_RAZINA.chapters).filter(([id])=>/^p\d\d$/.test(id))
    expect(pages).toHaveLength(21)
    for (const [id,html] of pages) {
      expect(html,id).not.toContain('tabProgress')
      expect(html,id).toContain('if(ok)svladanoUKvizu(qid)')
      expect(html,id).toContain('maturiraj_'+id+'_prog')
    }
  })
})
