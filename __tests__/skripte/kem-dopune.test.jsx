// @vitest-environment happy-dom
// Sadržaj poglavlja provjerava predmeti.test.js; ovdje se provjerava ulaz iz osnovne skripte.
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import { SKRIPTE } from '@/app/skripte/data'
import { PREDMET } from '@/app/skripte/data/kem-dopune/meta'
import KemijaPredmet from '@/app/skripte/wiewers/kem/KemijaPredmet'

afterEach(cleanup)

it('Kemija: iz osnovne skripte otvara dopunsko poglavlje', async () => {
  render(<KemijaPredmet subject={SKRIPTE.find(x => x.id === 'kem')} onBack={() => {}} />)
  fireEvent.click(await screen.findByRole('button', { name: /Dopunska poglavlja/ }))
  fireEvent.click(screen.getByRole('button', { name: new RegExp(PREDMET.poglavlja[0].naslov) }))
  expect((await screen.findByRole('tab', { name: /Gradivo/ })).getAttribute('aria-selected')).toBe('true')
})
