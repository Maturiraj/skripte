import { runInNewContext, Script } from 'node:vm'
import { Children } from 'react'
import { describe, expect, it, vi } from 'vitest'
import H01 from '@/app/skripte/data/hrv-components/poglavlje01'
import H02 from '@/app/skripte/data/hrv-components/poglavlje02'
import H03 from '@/app/skripte/data/hrv-components/poglavlje03'
import H04 from '@/app/skripte/data/hrv-components/poglavlje04'
import H05 from '@/app/skripte/data/hrv-components/poglavlje05'

vi.mock('@/app/skripte/data/hrv-components/ChapterWrapper', () => ({ default: () => null }))

const poglavlja = [H01, H02, H03, H04, H05].map(
  Poglavlje => Children.toArray(Poglavlje().props.children)[0].props,
)

function pitanja(skripta, naziv) {
  const definicija = skripta.match(new RegExp('^var ' + naziv + '\\s*=\\s*\\[.*?^\\];', 'ms'))?.[0]
  if (!definicija) throw new Error('Nedostaje niz ' + naziv)
  return runInNewContext(definicija + '\n' + naziv)
}

describe('Dijagnostika i kviz H01–H05', () => {
  it.each(poglavlja.map(p => [p.chapterId, p.scriptsJs]))(
    '%s učitava pet dijagnostičkih i dvadeset završnih pitanja s valjanim ključevima',
    (_, skripta) => {
      new Script(skripta)
      const dijagnostika = pitanja(skripta, 'DIAG_QUESTIONS')
      const kviz = pitanja(skripta, 'QUIZ')
      expect(dijagnostika).toHaveLength(5)
      expect(kviz).toHaveLength(20)
      for (const { q, opts, correct } of [...dijagnostika, ...kviz]) {
        expect(q).toBeTruthy()
        expect(opts).toHaveLength(4)
        expect(new Set(opts).size).toBe(4)
        expect(opts[correct]).toBeTruthy()
      }
    },
  )

  it.each([
    [0, 'DIAG_QUESTIONS', 'čitanje književnoga', 'Antigona'],
    [0, 'QUIZ', 'stih standard antičke epike', 'Heksametar', 'dvostruko srokovanim dvanaestercem'],
    [0, 'QUIZ', 'razmatra tragediju i katarzu', 'Poetika', 'kasnijim tumačenjima'],
    [1, 'DIAG_QUESTIONS', 'viteški roman', 'Lancelot'],
    [1, 'QUIZ', 'sastavljanje glagoljice', 'Konstantinu Filozofu'],
    [1, 'QUIZ', 'drugome krugu Pakla', 'Paola i Francescu', 'V. pjevanju'],
    [2, 'QUIZ', 'najbolji prijatelj', 'Horacije', 'živ je i Fortinbras'],
    [3, 'DIAG_QUESTIONS', 'stoljeću nastala drama', '17. stoljeću'],
    [3, 'QUIZ', 'Zaragozi tiskano izdanje', '1636.'],
    [3, 'QUIZ', 'autor Izgubljenog raja', 'John Milton', '1667. imalo je deset, a drugo iz 1674. dvanaest'],
    [4, 'QUIZ', 'Wertherov učinak', 'određenih medijskih prikaza'],
  ])('poglavlje %i, %s, pitanje „%s”', (indeks, niz, upit, odgovor, obrazloženje) => {
    const pitanje = pitanja(poglavlja[indeks].scriptsJs, niz).find(p => p.q.includes(upit))
    expect(pitanje).toBeDefined()
    expect(pitanje.opts[pitanje.correct]).toContain(odgovor)
    if (obrazloženje) expect(pitanje.exp).toContain(obrazloženje)
  })
})
