// @vitest-environment happy-dom
import { expect, it } from 'vitest'
import { render, within, cleanup } from '@testing-library/react'
import { ogledniEseji } from '@/app/skripte/data/hrv-components/primjerPisanja'
import chapters from '@/app/skripte/data/hrv-components/vjezbe2027.json'
import Vjezbe from '@/app/skripte/hrv/Vjezbe'

it('H29 i H27 povezuju iste tri novele, a učenik može najprije sam protumačiti prizor', () => {
  const view = render(<Vjezbe slug="h29" chapter={chapters.h29} />)
  try {
    const read = view.getByRole('region', {name:'Čitanje Matoševih novela'})
    const urls = within(read).getAllByRole('link').map(a=>a.href)
    expect(new Set(urls).size).toBe(3)
    expect(read.querySelectorAll('details:not([open])')).toHaveLength(3)
    const template=document.createElement('template')
    template.innerHTML=ogledniEseji()
    expect([...template.content.querySelectorAll('[data-primjer=Matos] nav a')].map(a=>a.href)).toEqual(urls)
    const answer=chapters.h29.tasks.find(t=>t.id==='H29-uvod').a
    expect(answer).toMatch(/Petar telegramom.*prevario.*Papiga/)
  } finally { cleanup() }
})
