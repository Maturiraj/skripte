// @vitest-environment happy-dom
import { runInNewContext, Script } from 'node:vm'
import { describe, expect, it, vi } from 'vitest'
import H17 from '@/app/skripte/data/hrv-components/poglavlje17'
import H18 from '@/app/skripte/data/hrv-components/poglavlje18'
import H19 from '@/app/skripte/data/hrv-components/poglavlje19'

vi.mock('@/app/skripte/data/hrv-components/ChapterWrapper', () => ({ default: () => null }))

function dijagnostika(skripta) {
  const definicija = skripta.match(/^const DIAG0_Q=\[.*?^\];/ms)?.[0]
  if (!definicija) throw new Error('Dijagnostička pitanja nisu pronađena.')
  return definicija
}

describe('Obrazloženja dijagnostike H17–H19', () => {
  it.each([['H17', H17], ['H18', H18], ['H19', H19]])(
    '%s dodaje obrazloženje i valjan ključ svakom pitanju',
    (_, Poglavlje) => {
      const { scriptsJs } = Poglavlje().props
      new Script(scriptsJs)
      const pitanja = runInNewContext(dijagnostika(scriptsJs) + '\nDIAG0_Q')
      expect(pitanja).toHaveLength(5)
      expect(new Set(pitanja.map(pitanje => pitanje.e)).size).toBe(5)
      for (const { e, o, t } of pitanja) {
        expect(e.length).toBeGreaterThan(30)
        expect(o[t]).toBeTruthy()
      }
    },
  )

  it('H19 zadržava povratnu informaciju do ručnoga prelaska i obračunava rezultat', () => {
    const { bodyHtml, scriptsJs } = H19().props
    const template = document.createElement('template')
    template.innerHTML = bodyHtml
    const diag = template.content.querySelector('#diag0')
    document.body.append(diag)

    try {
      const prikaz = scriptsJs.match(/^let d0idx=0,d0score=0;\n.*?^function diag0Reset\(\)[^\n]*$/ms)?.[0]
      expect(prikaz).toBeTruthy()
      const setTimeout = vi.fn()
      const { diag0Start, diag0Reset, pitanja } = runInNewContext(
        dijagnostika(scriptsJs) + '\n' + prikaz + '\n({diag0Start,diag0Reset,pitanja:DIAG0_Q})',
        { document, setTimeout },
      )
      const opcije = () => [...diag.querySelectorAll('#d0opts .diag-opt')]
      const status = () => diag.querySelector('#d0opts [role=status]')
      const dalje = () => diag.querySelector('#d0opts .primary')
      const naslov = diag.querySelector('#d0text')
      diag0Start()
      expect(document.activeElement).toBe(naslov)
      expect(status()).toBeNull()

      opcije()[0].click()
      expect(naslov.textContent).toBe(pitanja[0].q)
      expect(status().textContent).toContain(pitanja[0].e)
      expect(status().textContent).toContain('Točan odgovor je „Fonologija”')
      expect(opcije().every(opcija => opcija.disabled)).toBe(true)
      expect(opcije()[0].classList.contains('wrong')).toBe(true)
      expect(opcije()[pitanja[0].t].classList.contains('correct')).toBe(true)
      expect(document.activeElement).toBe(dalje())
      expect(setTimeout).not.toHaveBeenCalled()

      dalje().click()
      expect(status()).toBeNull()
      expect(naslov.textContent).toBe(pitanja[1].q)
      for (const pitanje of pitanja.slice(1)) {
        opcije()[pitanje.t].click()
        expect(status().textContent).toBe('Točno! ' + pitanje.e)
        expect(diag.dataset.state).toBe('quiz')
        if (pitanje === pitanja.at(-1)) expect(dalje().textContent).toBe('Prikaži rezultat')
        dalje().click()
      }

      expect(diag.dataset.state).toBe('result')
      const rezultat = diag.querySelector('#d0rtitle')
      expect(rezultat.textContent).toBe('4 / 5 — 80%')
      expect(document.activeElement).toBe(rezultat)
      diag0Reset()
      diag0Start()
      expect(naslov.textContent).toBe(pitanja[0].q)
      expect(diag.querySelector('#d0correct').textContent).toBe('0 točno')
      expect(status()).toBeNull()
    } finally {
      diag.remove()
    }
  })
})
