// @vitest-environment happy-dom
import { afterEach, describe, expect, it } from 'vitest'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import chapters from '@/app/skripte/data/hrv-components/vjezbe2027.json'
import Vjezbe from '@/app/skripte/hrv/Vjezbe'

afterEach(() => { cleanup(); localStorage.clear(); history.replaceState(null, '', '/') })

const DJELA = { h33: ['BAU', 'KRA', 'NAZ', 'UJE'], h34: ['NOV', 'MAR'] }

describe('Obvezatna djela iz tablice 4', () => {
  it.each(Object.entries(DJELA))('%s ima lekciju, primjer i vježbe za svako djelo', (slug, oznake) => {
    const { lekcije, tasks, texts } = chapters[slug]
    expect(lekcije).toHaveLength(oznake.length)
    for (const l of lekcije) {
      expect(l.odlomci.length).toBeGreaterThan(1)
      expect(l.primjer).toMatch(/^Tvrdnja: .+ Dokaz: .+ Objašnjenje: /)
      expect(l.izvori.length).toBeGreaterThan(1)
      for (const [, url] of l.izvori) expect(url).toMatch(/^https:\/\//)
    }
    for (const o of oznake) expect(tasks.filter(t => t.id.startsWith(`${slug.toUpperCase()}-${o}`)).length, o).toBeGreaterThan(1)
    for (const t of tasks) {
      expect(t.a.length, t.id).toBeGreaterThan(200)
      expect(t.hint.length, t.id).toBeGreaterThan(60)
      if (t.text != null) expect(texts[t.text], t.id).toBeTruthy()
    }
    const korišteni = new Set(tasks.map(t => t.text).filter(n => n != null))
    expect(korišteni.size).toBe(texts.length)
  })

  it('uz Kiklopa ne donosi navode iz zaštićenoga teksta', () => {
    expect(chapters.h34.texts.join('\n')).not.toMatch(/Marinković|Kiklop/)
  })

  it('prikazuje lekciju, otvara zadatak s poveznice i otkriva odgovor tek na zahtjev', () => {
    history.replaceState(null, '', '#H33-KRA2')
    render(<Vjezbe slug="h33" chapter={chapters.h33} />)
    const lekcija = screen.getByRole('region', { name: /Kranjčević/ })
    expect(within(lekcija).getByRole('link', { name: /Mojsije/ }).getAttribute('href')).toContain('mojsije')
    const zadatak = chapters.h33.tasks.find(t => t.id === 'H33-KRA2')
    expect(screen.getByLabelText(zadatak.q)).toBeTruthy()
    expect(screen.queryByText(zadatak.a)).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: 'Provjeri odgovor' }))
    expect(screen.getByText(zadatak.a)).toBeTruthy()
  })
})
