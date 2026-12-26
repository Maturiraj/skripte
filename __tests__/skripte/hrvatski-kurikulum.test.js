import { describe, expect, it } from 'vitest'
import chapters from '@/app/skripte/data/hrv-components/vjezbe2027.json'

const tasks = Object.values(chapters).flatMap(({tasks, texts}) =>
  tasks.map(t => ({...t, passage: texts[t.text]})))
const find = code => tasks.find(t => t.id === 'HRV-'+code)

describe('Kurikulumski ishodi Hrvatskoga', () => {
  it('čuva identifikatore i daje upute za svih 40 ishoda', () => {
    expect(new Set(tasks.map(t=>t.id)).size).toBe(206)
    for (const [page,count] of [[13,27],[14,13]]) {
      for (let n=1;n<=count;n++) {
        const t=find('D'+page+'-'+String(n).padStart(3,'0'))
        expect(t.kind).toBe('Kurikulumski ishod')
        for (const key of ['q','hint','a']) expect(t[key].trim().length).toBeGreaterThan(10)
      }
    }
  })
  it('uz usporedbu prikazuje oba polazišta', () => {
    expect(find('D13-019').passage).toMatch(/pošaljite vijeću[\s\S]+Tablica T[\s\S]+Listopad \| 80 \| 40 \| 120/)
    expect(find('D13-026').passage).toMatch(/Tekst L[\s\S]+kovčeg[\s\S]+Tekst R[\s\S]+stanarine/)
    expect(find('D14-010').passage).toMatch(/#ProvjeriIzvor[\s\S]+Horacija/)
    expect(find('D13-011').passage).toContain('pismom')
  })
})

it('odvaja čitanje teksta, vježbu argumentacije i godišnji izbor', () => {
  const withHints = tasks.filter(t=>t.hint)
  expect(withHints).toHaveLength(206)
  for(const [kind,count] of [['Književni tekst',21],['Širi popis za esej',21],['Esej 2026./27.',6]]){
    const group=withHints.filter(t=>t.kind===kind)
    expect(group).toHaveLength(count)
    for (const t of group) {
      expect(t.a.trim().length,t.id).toBeGreaterThan(60)
      expect(t.hint.trim().length,t.id).toBeGreaterThan(40)
      expect(t.passage,t.id).toBeTruthy()
    }
  }
})

it('nudi zaseban postupak za svaku uvodnu vježbu, usporedbu i prizor', () => {
  const extra = tasks.filter(t=>/^H\d{2}-(uvod|[EB]\d+)$/.test(t.id))
  expect(extra).toHaveLength(53)
  expect(new Set(extra.map(t=>t.hint)).size).toBe(53)
  for(const t of extra) {
    expect(t.hint.trim().length,t.id).toBeGreaterThanOrEqual(60)
    expect(t.hint,t.id).not.toContain(t.a)
  }
  const both = extra.find(t=>t.id==='H32-B6')
  for(const title of ['Rezervni ključ','Na peronu']) {
    expect(both.q).toContain(title)
    expect(both.passage).toContain(title)
    expect(both.a).toContain(title)
  }
})
