// @vitest-environment happy-dom
// Sadržaj poglavlja provjerava predmeti.test.js; ovdje se provjerava ulaz iz osnovne skripte.
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import { SKRIPTE } from '@/app/skripte/data'
import { PREDMET } from '@/app/skripte/data/soc-dopune/meta'
import SociologijaPredmet from '@/app/skripte/wiewers/soc/SociologijaPredmet'

afterEach(cleanup)

it('Sociologija: iz osnovne skripte otvara dopunsko poglavlje', async () => {
  render(<SociologijaPredmet subject={SKRIPTE.find(x => x.id === 'soc')} onBack={() => {}} />)
  fireEvent.click(await screen.findByRole('button', { name: /Dopunska poglavlja/ }))
  fireEvent.click(screen.getByRole('button', { name: new RegExp(PREDMET.poglavlja[0].naslov) }))
  expect((await screen.findByRole('tab', { name: /Gradivo/ })).getAttribute('aria-selected')).toBe('true')
})
