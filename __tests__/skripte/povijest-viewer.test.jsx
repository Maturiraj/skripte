// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import PovijestViewer from '@/app/skripte/wiewers/pov/PovijestViewer'
import { chronologyOptions } from '@/app/skripte/wiewers/shared/StructuredExtras'
import { SKRIPTE } from '@/app/skripte/data'
import { historyModules } from '@/app/skripte/data/pov/modules'

afterEach(cleanup)

const subject = SKRIPTE.find((s) => s.id === 'pov')
const chapters = historyModules.flatMap((m) => m._chapters)
const open = (module_, chapter) => {
  render(<PovijestViewer subject={subject} onBack={() => {}} />)
  fireEvent.click(screen.getByText(module_.title))
  fireEvent.click(screen.getByText(chapter.title))
}

describe('skripta iz Povijesti', () => {
  it('katalog u data.js odgovara izrađenim poglavljima', () => {
    const listed = subject.razine.flatMap((r) => r.poglavlja).map(({ id, naziv }) => [id, naziv])
    expect(listed).toEqual(chapters.map((c) => [c.slug, c.title]))
    expect(new Set(chapters.map((c) => c.slug)).size).toBe(chapters.length)
  })

  it('svako pitanje ima četiri različita odgovora i valjan indeks točnoga', () => {
    for (const c of chapters) {
      const questions = [...c.quiz, ...(c.sources || []).flatMap((s) => s.questions)]
      for (const { q, opts, answer, exp } of questions) {
        expect(new Set(opts).size, q).toBe(4)
        expect(opts[answer], q).toBeTruthy()
        expect(exp, q).toBeTruthy()
      }
    }
  })

  it('kronologija nudi četiri različita niza, a točan prati zadani redoslijed', () => {
    for (const { q, items } of chapters.flatMap((c) => c.chronology || [])) {
      const { opts, answer } = chronologyOptions(items)
      expect(new Set(opts).size, q).toBe(4)
      expect(opts[answer]).toBe(items.map((i) => i.event).join(' → '))
    }
  })

  it('zadatak produženoga odgovora ima raspodjelu 6 + 3 + 3', () => {
    const tasks = chapters.flatMap((c) => c.extended || [])
    expect(tasks.length).toBeGreaterThan(0)
    for (const t of tasks) expect(t.parts.map((p) => p.criteria.length), t.title).toEqual([6, 3, 3])
  })

  it('prikazuje svako poglavlje', () => {
    for (const m of historyModules) {
      for (const c of m._chapters) {
        open(m, c)
        expect(screen.getByText(c.mustKnow[0])).toBeTruthy()
        cleanup()
      }
    }
  })

  it('odgovor uz izvor pokaže obrazloženje, a novo poglavlje počinje bez njega', () => {
    const [m] = historyModules
    const [first, second] = m._chapters
    const [question] = first.sources[0].questions
    open(m, first)
    fireEvent.click(screen.getByText(question.opts[question.answer], { exact: false, selector: 'button' }))
    expect(screen.getByRole('status').textContent).toContain(question.exp)
    fireEvent.click(screen.getByText(second.title, { selector: 'button span' }))
    expect(screen.queryByRole('status')).toBeNull()
  })
})
