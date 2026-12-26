// @vitest-environment happy-dom
import { cleanup, render, screen, fireEvent, within } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import KemijaViewer from '@/app/skripte/wiewers/kem/KemijaViewer'
import { SKRIPTE } from '@/app/skripte/data'
import { chemistryModules } from '@/app/skripte/data/kem/modules'

afterEach(cleanup)

describe('KemijaViewer', () => {
  it('prikazuje izrađene module, a ne samo popis tema iz kataloga', () => {
    const subject = SKRIPTE.find((s) => s.id === 'kem')
    render(<KemijaViewer subject={subject} onBack={() => {}} />)

    expect(chemistryModules[0]._chapters.length).toBeGreaterThan(0)
    for (const { title } of chemistryModules) {
      expect(screen.getAllByText(title).length).toBeGreaterThan(0)
    }
  })
})

describe('Temelji kemije', () => {
  it.each([
    ['periodni-sustav', 'Za p-blok vrijedi skupina = 10 + broj valentnih elektrona', 'F u vezi, Cl pri prihvatu elektrona'],
    ['kemijske-veze', 'Približna ΔEN', 'Veza u N₂ je nepolarna, a u linearnom CO₂ dipoli veza se poništavaju'],
  ])('otvara %s i prikazuje obrazloženja kviza', (slug, anchor, correct) => {
    const subject = SKRIPTE.find(s => s.id === 'kem')
    const mod = chemistryModules[0]
    const chapter = mod._chapters.find(c => c.slug === slug)
    render(<KemijaViewer subject={subject} onBack={() => {}} />)
    fireEvent.click(screen.getByText(mod.title))
    fireEvent.click(screen.getByText(chapter.title))
    expect(screen.getByText(anchor)).toBeTruthy()
    expect(chapter.quiz.map(q => q.opts[q.answer])).toContain(correct)
    for (const q of chapter.quiz) {
      fireEvent.click(within(screen.getByText(q.q).parentElement).getByText(q.opts[q.answer], {selector: 'button'}))
    }
    fireEvent.click(screen.getByRole('button', {name: /Provjeri/i}))
    for (const q of chapter.quiz) expect(screen.getByText(q.exp, {exact:false})).toBeTruthy()
  })
})

it('razlikuje račun s izotopnim masama od procjene masenim brojevima', () => {
  const ch = chemistryModules[0]._chapters.find(c => c.slug === 'atomski-i-maseni-broj')
  const chlorine = ch.tasks.find(t => t.q.includes('³⁵Cl'))
  const mean = (a,b) => (0.7577 * a + 0.2423 * b).toFixed(2).replace('.', ',')
  expect(chlorine.answer).toContain(mean(34.969,36.966))
  expect(chlorine.answer).not.toContain(mean(35,37))
  expect(chlorine.steps.join(' ')).toContain('35,4846')
})
