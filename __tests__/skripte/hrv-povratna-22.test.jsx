// @vitest-environment happy-dom
import { runInNewContext, Script } from 'node:vm'
import { expect, it, vi } from 'vitest'
import H22 from '@/app/skripte/data/hrv-components/poglavlje22'
import H23 from '@/app/skripte/data/hrv-components/poglavlje23'
import H24 from '@/app/skripte/data/hrv-components/poglavlje24'

vi.mock('@/app/skripte/data/hrv-components/ChapterWrapper', () => ({ default: () => null }))

it.each([['H22', H22], ['H23', H23], ['H24', H24]])(
  '%s prikazuje postojeće obrazloženje i čeka ručni prijelaz do idućeg pitanja ili rezultata',
  (_, Poglavlje) => {
    const { chapterId, bodyHtml, scriptsJs } = Poglavlje().props
    new Script(scriptsJs)
    const template = document.createElement('template')
    template.innerHTML = bodyHtml
    const diag = template.content.querySelector('#diag0')
    document.body.append(diag)

    try {
      const definicija = scriptsJs.match(/^const DIAG0_Q\s*=\s*\[.*?^\];/ms)?.[0]
      const prikaz = scriptsJs.match(/^let d0idx=0,d0score=0;\n.*?function diag0Reset\(\)[^\n]*$/ms)?.[0]
      expect(definicija, chapterId).toBeTruthy()
      expect(prikaz, chapterId).toBeTruthy()

      const setTimeout = vi.fn()
      const { diag0Start, diag0Reset, pitanja } = runInNewContext(
        definicija + '\n' + prikaz + '\n({diag0Start,diag0Reset,pitanja:DIAG0_Q})',
        { document, setTimeout },
      )
      const opcije = () => [...diag.querySelectorAll('#d0opts .diag-opt')]
      const povratna = () => diag.querySelector('#d0opts [role=status]')
      const dalje = () => diag.querySelector('#d0opts button.primary')
      const naslov = diag.querySelector('#d0text')
      diag0Start()
      expect(document.activeElement).toBe(naslov)
      expect(povratna()).toBeNull()

      for (const [i, pitanje] of pitanja.entries()) {
        const tocan = i !== 0
        const izabrani = tocan ? pitanje.t : (pitanje.t + 1) % pitanje.o.length
        opcije()[izabrani].click()

        expect(diag.dataset.state).toBe('quiz')
        expect(naslov.textContent).toBe(pitanje.q)
        const uvod = tocan ? 'Točno! ' : 'Točan odgovor je „' + pitanje.o[pitanje.t] + '”. '
        expect(povratna().textContent).toBe(uvod + pitanje.e)
        expect(opcije().every(opcija => opcija.disabled)).toBe(true)
        expect(opcije()[pitanje.t].classList.contains('correct')).toBe(true)
        if (!tocan) expect(opcije()[izabrani].classList.contains('wrong')).toBe(true)
        expect(setTimeout).not.toHaveBeenCalled()

        const sljedece = dalje()
        expect(sljedece.textContent).toBe(i < pitanja.length - 1 ? 'Sljedeće pitanje' : 'Prikaži rezultat')
        expect(document.activeElement).toBe(sljedece)
        sljedece.click()
        if (i < pitanja.length - 1) expect(povratna()).toBeNull()
      }

      expect(diag.dataset.state).toBe('result')
      const rezultat = diag.querySelector('#d0rtitle')
      const bodovi = pitanja.length - 1
      expect(rezultat.textContent).toBe(bodovi + ' / ' + pitanja.length + ' — ' + Math.round(bodovi / pitanja.length * 100) + '%')
      expect(document.activeElement).toBe(rezultat)
      diag0Reset()
      diag0Start()
      expect(naslov.textContent).toBe(pitanja[0].q)
      expect(diag.querySelector('#d0correct').textContent).toBe('0 točno')
      expect(povratna()).toBeNull()
    } finally {
      diag.remove()
    }
  },
)
