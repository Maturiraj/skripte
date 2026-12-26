// @vitest-environment happy-dom
// Pokrivenost i zadatke provjerava predmeti.test.js; ovdje je samo ono što jezici imaju dodatno.
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { SKRIPTE } from '@/app/skripte/data'
import { PREDMET as NJE } from '@/app/skripte/data/nje/meta'
import { UCITAJ as NJE_UCITAJ } from '@/app/skripte/data/nje/poglavlja'
import NjemackiViewer from '@/app/skripte/wiewers/nje/NjemackiViewer'

const PREDMETI = [
  { id: 'nje', predmet: NJE, ucitaj: NJE_UCITAJ, Viewer: NjemackiViewer },
]

afterEach(cleanup)

describe.each(PREDMETI)('$id', async ({ id, predmet, ucitaj, Viewer }) => {
  const gotova = predmet.poglavlja.filter(m => m.implemented)
  const poglavlja = await Promise.all(gotova.map(async m => [m.id, await ucitaj[m.id]()]))

  it('popis skripti i učitavanje slažu se s gotovim poglavljima', () => {
    expect(Object.keys(ucitaj)).toEqual(gotova.map(m => m.id))
    const naPopisu = SKRIPTE.find(s => s.id === id).razine.flatMap(r => r.poglavlja.map(p => p.id))
    expect(naPopisu.sort()).toEqual(gotova.map(m => m.id).sort())
  })

  it('otvara svako gotovo poglavlje', async () => {
    const subject = SKRIPTE.find(s => s.id === id)
    for (const [poglavlje, p] of poglavlja) {
      render(<Viewer subject={subject} chapter={poglavlje} onBack={() => {}} />)
      expect(await screen.findByRole('heading', { level: 1, name: p.naslov })).toBeTruthy()
      for (const tab of ['Vježbe', 'Kviz', 'Kartice', 'Sažetak']) fireEvent.click(screen.getByRole('tab', { name: new RegExp('^' + tab) }))
      cleanup()
    }
  })
})
