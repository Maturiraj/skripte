import { readFileSync, readdirSync } from 'node:fs'
import { Script } from 'node:vm'
import { expect, it } from 'vitest'

const dir = 'app/skripte/data/hrv-components/'
const read = file => readFileSync(file, 'utf8')
const poglavlja = readdirSync(dir).filter(name => /^poglavlje\d\d\.jsx$/.test(name)).sort()
const naplata = /pro-gate|tab-lock|setTier\(|Free trial|7 dana besplatno|(?:30|200) (?:poruka|msg)\/dan|\d+,99\s*€|Dostupno uz Standard|FREE_LIMIT|aiToggleProMode|PaywallModal|_maybeShowQuizPaywall|Otključaj (?:sv|kviz|puni|Flash)/i

it('hrvatske skripte nemaju stare naplate, ograničenja ni upisanih cijena', () => {
  expect(poglavlja).toHaveLength(28)
  const files = [...poglavlja.map(name => dir + name), dir + 'ChapterWrapper.jsx',
    'app/skripte/hrv/page.jsx', 'app/skripte/wiewers/hrv/HrvatskiViewer.jsx']
  for (const file of files) expect(read(file).match(naplata)?.[0], file).toBeUndefined()
})

it('skripte svih poglavlja su ispravan JavaScript', () => {
  // Umetnute vrijednosti predloška ovdje nisu važne, provjerava se samo sintaksa.
  const vrijednosti = new Proxy({}, {
    has: (_, key) => typeof key === 'string',
    get: (_, key) => key === Symbol.unscopables ? undefined : key in globalThis ? globalThis[key] : key === 'feedbackScript' ? '' : '0',
  })
  for (const name of poglavlja) {
    const source = read(dir + name)
    const start = source.indexOf('const SCRIPTS_JS = `') + 'const SCRIPTS_JS = '.length
    let end = start + 1
    while (source[end] !== '`') end += source[end] === '\\' ? 2 : 1
    const script = new Function('v', 'with (v) { return ' + source.slice(start, end + 1) + ' }')(vrijednosti)
    expect(script.length, name).toBeGreaterThan(1000)
    expect(() => new Script(script), name).not.toThrow()
  }
})

it('H01 bez prijave ima uparivanje i kviz do posljednjeg pitanja', () => {
  const source = read(dir + 'poglavlje01.jsx')
  expect(source).toContain('id="mg-board"')
  const next = source.match(/function qzNext\(\)\{[\s\S]*?\n\}/)[0]
  const state = { idx: 4 }
  new Script(next + ';qzNext()').runInNewContext({ qzState: state, QUIZ: Array(10), qzRender() {} })
  expect(state.idx).toBe(5)
})

it('kartice i sparivanje u H01–H10 čitaju polja koja podaci stvarno imaju', () => {
  for (const name of poglavlja.slice(0, 10)) {
    const source = read(dir + name)
    const podaci = ime => new Script('(' + source.match(new RegExp(`var ${ime}\\s*=\\s*(\\[[\\s\\S]*?\\n\\])`))[1].replaceAll('\\`', '`').replaceAll('\\\\', '\\') + ')').runInNewContext()
    const [, lijevo] = source.match(/text:p\.(\w+),key:i,side:'l'/)
    const [, desno] = source.match(/text:p\.(\w+),key:i,side:'r'/)
    for (const par of podaci('MG_PAIRS')) expect(Boolean(par[lijevo] && par[desno]), `${name} ${JSON.stringify(par)}`).toBe(true)
    const [, pojam] = source.match(/getElementById\('fc-term'\)\.textContent=c\.(\w+)/)
    for (const kartica of podaci('FC_CARDS')) expect(Boolean(kartica[pojam]), `${name} ${JSON.stringify(kartica)}`).toBe(true)
  }
})

it('H03 umeće pojmovnik u svoju karticu', () => {
  expect(read(dir + 'poglavlje03.jsx')).toContain('createPortal(<H03PojmovnikTab />, anchors.pojmovnik)')
})
