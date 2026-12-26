// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import Dokaz, { primjeriDokaza } from '@/app/skripte/hrv/Dokaz'
import chapters from '@/app/skripte/data/hrv-components/vjezbe2027.json'

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  localStorage.clear()
})

it('veže deset različitih primjera uz sedam stvarnih zadataka', () => {
  const ids = Object.values(chapters).flatMap(c => c.tasks.map(t => t.id))
  const codes = Object.keys(primjeriDokaza)
  expect(codes).toHaveLength(7)
  const names = new Set()
  for (const id of codes) {
    expect(ids).toContain(id)
    for (const [key, ...fields] of primjeriDokaza[id]) {
      names.add(key)
      expect(fields.every(Boolean)).toBe(true)
    }
  }
  expect(names.size).toBe(10)
})

it('čuva vlastiti tekst odvojeno od ostalih primjera, uključujući brisanje', () => {
  const open = () => {
    render(<Dokaz id="HRV-17-016" />)
    for (const card of document.querySelectorAll('details')) {
      card.open = true
      fireEvent(card,new Event('toggle'))
    }
    return screen.getAllByLabelText(/Kako glagolski način/)[0]
  }
  const input = open()
  fireEvent.change(input, { target:{value:'Isprobaj'} })
  cleanup()
  const restored = open()
  expect(restored.value).toBe('Isprobaj')
  expect(screen.getByLabelText(/Zašto se autor/).value).toBe('')
  fireEvent.change(restored, { target:{value:''} })
  cleanup()
  expect(open().value).toBe('')
})

it('zadržava unos i upozorava kada spremanje ne uspije', () => {
  vi.stubGlobal('localStorage',{getItem:()=>null,setItem:()=>{throw new Error('quota')}})
  render(<Dokaz id="HRV-17-014" />)
  const card = document.querySelector('details')
  card.open = true
  fireEvent(card,new Event('toggle'))
  const input = screen.getByLabelText(/Razdvoji/)
  fireEvent.change(input,{target:{value:'Probni odgovor'}})
  expect(input.value).toBe('Probni odgovor')
  expect(screen.getByText(/Spremanje nije dostupno/)).toBeTruthy()
})
