// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import PsihologijaViewer from '@/app/skripte/wiewers/psi/PsihologijaViewer'
import { SKRIPTE } from '@/app/skripte/data'
import { PSI_ISHODI, PSI_ISPIT } from '@/app/skripte/data/psi/katalog'
import { psychologyModules } from '@/app/skripte/data/psi/modules'

afterEach(cleanup)

const subject = SKRIPTE.find((s) => s.id === 'psi')
const chapters = psychologyModules.flatMap((m) => m._chapters)

describe('PsihologijaViewer', () => {
  it('prikazuje sve module i nijedan nije "uskoro"', () => {
    render(<PsihologijaViewer subject={subject} onBack={() => {}} />)
    for (const { title } of psychologyModules) {
      expect(screen.getAllByText(title).length).toBeGreaterThan(0)
    }
    expect(screen.queryAllByText(/uskoro/i)).toHaveLength(0)
  })

  it.each(psychologyModules.map((m) => [m.title, m]))('otvara prvo poglavlje modula %s', (_, m) => {
    render(<PsihologijaViewer subject={subject} onBack={() => {}} />)
    fireEvent.click(screen.getAllByText(m.title)[0])
    const [first] = m._chapters
    fireEvent.click(screen.getAllByText(first.title)[0])
    expect(document.body.textContent).toContain(first.quickConcept)
  })
})

describe('usklađenost s ispitnim katalogom', () => {
  it('svaki je ishod obrađen i nema nepoznatih oznaka', () => {
    const covered = new Set(chapters.flatMap((c) => c.katalog))
    expect(Object.keys(PSI_ISHODI).filter((id) => !covered.has(id))).toEqual([])
    expect([...covered].filter((id) => !(id in PSI_ISHODI))).toEqual([])
  })

  it('struktura ispita daje 44 zadatka i 54 boda', () => {
    const parts = Object.values(PSI_ISPIT.potpodrucja)
    expect(parts.flatMap((p) => p.zadatci).reduce((a, b) => a + b, 0)).toBe(PSI_ISPIT.zadataka)
    expect(parts.reduce((a, p) => a + p.bodovi, 0)).toBe(PSI_ISPIT.bodova)
  })

  it('kostur u data.js odgovara izrađenim modulima', () => {
    expect(subject.razine[0].poglavlja).toEqual(
      psychologyModules.map((m) => ({ naziv: m.title, teme: m._chapters.map((c) => c.title) })),
    )
  })
})

describe('sadržaj poglavlja', () => {
  const titles = new Set(chapters.map((c) => c.title))

  it('slugovi su jedinstveni', () => {
    for (const list of [psychologyModules, chapters]) {
      expect(new Set(list.map((x) => x.slug)).size).toBe(list.length)
    }
  })

  it('redoslijed poglavlja u modulu ide od 1', () => {
    for (const m of psychologyModules) {
      expect(m._chapters.map((c) => c.order)).toEqual(m._chapters.map((_, i) => i + 1))
    }
  })

  it.each(chapters.map((c) => [c.slug, c]))('%s ima potpun i ispravan oblik', (_, c) => {
    expect(['lako', 'srednje', 'teško']).toContain(c.difficulty)
    expect(['ključna', 'visoka', 'srednja', 'niska']).toContain(c.maturaRelevance)
    const ranges = {
      mustKnow: [4, 7], theory: [2, 4], taskPatterns: [2, 3], shortcuts: [2, 4],
      tasks: [2, 3], mistakes: [3, 5], quiz: [4, 5], ultraSummary: [5, 5],
    }
    for (const [key, [min, max]] of Object.entries(ranges)) {
      expect(c[key].length, key).toBeGreaterThanOrEqual(min)
      expect(c[key].length, key).toBeLessThanOrEqual(max)
    }
    for (const { table } of c.theory) {
      for (const row of table?.rows ?? []) expect(row).toHaveLength(table.headers.length)
    }
    for (const q of c.quiz) {
      expect(new Set(q.opts).size, q.q).toBe(4)
      expect(q.opts[q.answer], q.q).toBeTruthy()
      expect(q.exp, q.q).toBeTruthy()
    }
    for (const { topic } of c.connections) expect(titles, topic).toContain(topic)
  })

  it('točni odgovori u kvizu nisu nagomilani na istom slovu', () => {
    const counts = [0, 0, 0, 0]
    const answers = chapters.flatMap((c) => c.quiz.map((q) => q.answer))
    for (const a of answers) counts[a] += 1
    expect(Math.max(...counts) / answers.length).toBeLessThan(0.4)
  })
})

it('razlikuje omjerni IQ, dobne norme, prilagodbeno ponašanje i utjecaj jezika', () => {
  const c = chapters.find(x => x.slug === 'pojam-i-mjerenje-inteligencije')
  expect(c.theory[0].table.rows.find(([n]) => n === '135')[1]).toContain('darovitosti')
  expect(c.theory[1].content).toContain('prilagodbeno ponašanje')
  expect(c.tasks[0].answer).toContain('125')
  expect(c.tasks[1].answer).toContain('slikovnim analogijama')
  expect(JSON.stringify(c)).not.toMatch(/Ispod 70 teškoće|nadjačava razliku|Norma je prosjek/)
})
