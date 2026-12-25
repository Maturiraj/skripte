// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import InformatikaViewer from '@/app/skripte/wiewers/inf/InformatikaViewer'
import { SKRIPTE } from '@/app/skripte/data'
import { informaticsModules } from '@/app/skripte/data/inf/modules'

afterEach(cleanup)

// Obrazovni ishodi iz tablice 1. ispitnoga kataloga za 2026./2027.
const CATALOG_OUTCOMES = [
  'A.1.1.', 'A.1.2.', 'A.1.3.', 'A.1.4.', 'A.1.5.',
  'B.1.1.', 'B.1.2.', 'B.1.3.',
  'C.1.1.', 'C.1.2.', 'C.1.3.',
  'D.1.1.', 'D.1.2.',
]

const subject = SKRIPTE.find((s) => s.id === 'inf')
const chapters = informaticsModules.flatMap((m) => m._chapters)

describe('Informatika: sadržaj', () => {
  it('pokriva točno ishode iz kataloga', () => {
    expect([...new Set(chapters.flatMap((c) => c.catalogOutcomes))].sort()).toEqual(CATALOG_OUTCOMES)
  })

  it('kostur predmeta odgovara modulima', () => {
    const kostur = subject.razine.flatMap((r) => r.poglavlja)
    expect(kostur).toEqual(informaticsModules.map((m) => ({
      naziv: m.title,
      teme: m._chapters.map((c) => c.title),
    })))
  })

  it('slugovi su jedinstveni, a redoslijed neprekinut', () => {
    expect(new Set(chapters.map((c) => c.slug)).size).toBe(chapters.length)
    expect(informaticsModules.map((m) => m.order)).toEqual(informaticsModules.map((_, i) => i + 1))
    for (const m of informaticsModules) {
      expect(m._chapters.map((c) => c.order)).toEqual(m._chapters.map((_, i) => i + 1))
    }
  })

  it.each(chapters.map((c) => [c.slug, c]))('%s ima sve dijelove i ispravan kviz', (_, c) => {
    for (const key of ['mustKnow', 'theory', 'taskPatterns', 'shortcuts', 'tasks', 'mistakes', 'quiz', 'ultraSummary', 'connections']) {
      expect(c[key].length, key).toBeGreaterThan(0)
    }
    expect(c.quickConcept && c.maturaPattern).toBeTruthy()
    for (const q of c.quiz) {
      expect(new Set(q.opts).size).toBe(4)
      expect(q.opts[q.answer]).toBeDefined()
      expect(q.exp).toBeTruthy()
    }
    for (const { table } of c.theory) {
      for (const row of table?.rows ?? []) expect(row).toHaveLength(table.headers.length)
    }
    const titles = chapters.map((x) => x.title)
    for (const { topic } of c.connections) expect(titles).toContain(topic)
    // Program se uvijek daje u oba jezika, kao na ispitu.
    for (const { code, solutionCode } of [...c.theory, ...c.tasks, ...c.quiz]) {
      for (const block of [code, solutionCode].filter(Boolean)) {
        expect(Object.keys(block).sort()).toEqual(['cpp', 'python'])
      }
    }
  })
})

describe('InformatikaViewer', () => {
  it('otvara poglavlje i čuva retke i uvlake u kôdu', () => {
    const { container } = render(<InformatikaViewer subject={subject} onBack={() => {}} />)
    for (const { title } of informaticsModules) expect(screen.getAllByText(title).length).toBeGreaterThan(0)

    fireEvent.click(screen.getByText('Petlje i algoritmi'))
    fireEvent.click(screen.getByText('Znamenke broja'))

    const code = [...container.querySelectorAll('pre code')].map((el) => el.textContent)
    expect(code).toContain(chapters.find((c) => c.slug === 'znamenke-broja').theory[0].code.python)
    expect(code.some((text) => text.includes('\n    zn = n % 10\n'))).toBe(true)

    // Rješenje s programom vidi se tek nakon otvaranja zadatka.
    const before = container.querySelectorAll('pre').length
    fireEvent.click(screen.getByText(/umnožak njegovih neparnih znamenaka/))
    expect(container.querySelectorAll('pre').length).toBe(before + 2)
  })
})
