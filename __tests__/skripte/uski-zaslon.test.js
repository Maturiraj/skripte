import { readFileSync } from 'node:fs'
import { describe, it, expect } from 'vitest'
import { STIL_USKOG_ZASLONA, dodajStilUskogZaslona } from '../../components/skripte/uskiZaslon'

const citaj = f => readFileSync(new URL(`../../${f}`, import.meta.url), 'utf8')

describe('uski zaslon', () => {
  it('stil se dodaje ispred zadnjeg </head>, a bez njega na kraj', () => {
    const html = "<head><script>const s='</head>'</script></head><body>x</body>"
    expect(dodajStilUskogZaslona(html)).toBe(`<head><script>const s='</head>'</script>${STIL_USKOG_ZASLONA}</head><body>x</body>`)
    expect(dodajStilUskogZaslona('<p>x</p>')).toBe(`<p>x</p>${STIL_USKOG_ZASLONA}`)
  })

  it('sva tri okvira s poglavljima dobivaju stil', () => {
    for (const f of ['components/MatChapterViewer.jsx', 'app/skripte/wiewers/geo/GeografijaViewer.jsx', 'app/skripte/GuestChapter.jsx'])
      expect(citaj(f)).toMatch(/srcDoc=\{dodajStilUskogZaslona\(/)
  })

  it('stranica učitava zajednički stil, a široka tablica kliže u svom okviru', () => {
    expect(citaj('app/skripte/layout.js')).toContain("import './uski-zaslon.css'")
    expect(citaj('app/skripte/uski-zaslon.css')).toMatch(/table\.tbl[^{]*\{[^}]*overflow-x: ?auto/)
  })

  it('pravilo za bočni izbornik u p00a je zatvoreno prije .main', () => {
    expect(citaj('app/skripte/data/mat/niza/p00a.js')).toMatch(/\.sidebar\{[^{}]*\}\s*\.main\{margin-left:0\}/)
  })

  it('kartice u eng-visa 05 prelamaju se na uskom zaslonu', () => {
    expect(citaj('app/skripte/data/eng/visa/poglavlje05.js')).toMatch(/max-width:520px\)\{\.tabs-wrap\{flex-wrap:wrap/)
  })
})
