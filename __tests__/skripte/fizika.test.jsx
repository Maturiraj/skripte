// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import FizikaViewer from '@/app/skripte/wiewers/fiz/FizikaViewer'
import { SKRIPTE } from '@/app/skripte/data'
import { physicsModules } from '@/app/skripte/data/fiz/modules'

afterEach(cleanup)

const subject = SKRIPTE.find((s) => s.id === 'fiz')
const chapters = physicsModules.flatMap((m) => m._chapters)

// Ishodi iz NCVVO ispitnog kataloga za 2026./2027., poglavlje 2.
const CATALOG_OUTCOMES = [
  'C.1.1.', 'B.1.2.', 'B.1.3.', 'B.1.4.', 'D.1.5.', 'C.1.6.', 'C.1.7.', 'B.2.1.', 'C.2.2.',
  'C.2.3.', 'D.2.4.', 'D.2.5.',
  'B.2.6.', 'B.2.7.', 'C.2.8.', 'B.3.1.', 'B.3.2.', 'B.3.3.',
  'C.3.4.', 'D.3.4.', 'C.3.5.', 'D.3.5.', 'C.3.6.', 'D.3.6.', 'C.3.7.', 'D.3.7.',
  'C.4.1.', 'D.4.1.', 'C.4.2.', 'D.4.2.',
  'A.4.3.', 'D.4.3.', 'A.4.4.', 'D.4.4.', 'A.4.5.', 'D.4.5.', 'B.4.6.', 'D.4.6.',
  'C.4.7.', 'D.4.7.', 'B.4.8.', 'D.4.8.',
]

describe('Skripta iz fizike', () => {
  it('pokriva svaki ishod iz ispitnog kataloga', () => {
    const covered = new Set(chapters.flatMap((c) => c.catalogOutcomes))
    expect(CATALOG_OUTCOMES.filter((code) => !covered.has(`FIZ SŠ ${code}`))).toEqual([])
  })

  it('popis poglavlja u katalogu predmeta odgovara sadržaju', () => {
    expect(subject.razine).toHaveLength(1)
    expect(subject.razine[0].poglavlja.map(({ id, naziv }) => [id, naziv])).toEqual(
      chapters.map(({ slug, title }) => [slug, title]),
    )
    expect(new Set(chapters.map((c) => c.slug)).size).toBe(chapters.length)
  })

  it.each(chapters.map((c) => [c.slug, c]))('%s ima potpun i ispravan sadržaj', (_slug, c) => {
    for (const key of ['mustKnow', 'theory', 'taskPatterns', 'shortcuts', 'tasks', 'mistakes', 'quiz', 'ultraSummary', 'connections']) {
      expect(c[key].length, key).toBeGreaterThan(1)
    }
    expect(c.quickConcept && c.maturaPattern).toBeTruthy()
    expect(['lako', 'srednje', 'teško']).toContain(c.difficulty)
    expect(['osnova', 'visoka', 'ključna']).toContain(c.maturaRelevance)
    for (const block of c.theory) {
      expect(block.content).toBeTruthy()
      for (const row of block.table?.rows ?? []) expect(row).toHaveLength(block.table.headers.length)
      if (block.figure) expect(block.figure.alt && block.figure.svg.startsWith('<svg')).toBeTruthy()
    }
    for (const t of c.tasks) expect(t.steps.length && t.answer).toBeTruthy()
    for (const q of c.quiz) {
      expect(new Set(q.opts).size).toBe(4)
      expect(q.opts[q.answer]).toBeTruthy()
      expect(q.exp).toBeTruthy()
    }
  })

  it('otvara poglavlje sa skicom', () => {
    render(<FizikaViewer subject={subject} onBack={() => {}} />)
    fireEvent.click(screen.getByText('Mehanika'))
    fireEvent.click(screen.getByText('Newtonovi zakoni i sile'))
    expect(screen.getByRole('img', { name: /klizi niz kosinu/ }).querySelector('svg')).toBeTruthy()
    expect(screen.getByText('Najčešće greške na maturi')).toBeTruthy()
  })

  it('sljedeće poglavlje počinje s praznim kvizom', () => {
    render(<FizikaViewer subject={subject} onBack={() => {}} />)
    fireEvent.click(screen.getByText('Mehanika'))
    fireEvent.click(screen.getByText('Pravocrtno gibanje'))
    const { quiz } = chapters.find((c) => c.title === 'Pravocrtno gibanje')
    fireEvent.click(screen.getByText(quiz[0].opts[0]))
    expect(screen.getByText(/1\/4 odgovoreno/)).toBeTruthy()
    fireEvent.click(screen.getByText('Sljedeće →'))
    expect(screen.getByText(/0\/4 odgovoreno/)).toBeTruthy()
  })
})
