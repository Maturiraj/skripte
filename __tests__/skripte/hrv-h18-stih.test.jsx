// @vitest-environment happy-dom
import { runInNewContext, Script } from 'node:vm'
import { describe, expect, it, vi } from 'vitest'
import H18 from '@/app/skripte/data/hrv-components/poglavlje18'

vi.mock('@/app/skripte/data/hrv-components/ChapterWrapper', () => ({ default: () => null }))

const { bodyHtml, scriptsJs } = H18().props

function scanner() {
  const panel = document.createElement('section')
  panel.innerHTML = bodyHtml
  const getElementById = id => panel.querySelector('#' + id)
  const code = scriptsJs.slice(scriptsJs.indexOf('function scannerCount()'), scriptsJs.indexOf('/* Scanner */'))
  const api = runInNewContext(code + '\n({ scannerGo, scannerDemo, scannerClear })', { document: { getElementById } })
  return { ...api, input: getElementById('scanner-in'), output: getElementById('scanner-out') }
}

describe('H18 versifikacija', () => {
  it('koristi provjerene primjere i razlikuje sonet, oktavu i osmeračke katrene', () => {
    expect(() => new Script(scriptsJs)).not.toThrow()
    expect(bodyHtml).toContain('O lijepa, o draga, | o slatka slobodo')
    expect(bodyHtml).toContain('hvaljen’ja — stvoren’ja')
    expect(bodyHtml).toContain('Juditi — govoriti')
    expect(bodyHtml).toContain('U <em>Osmanu</em> Gundulić ga okuplja u katrene')
    expect(bodyHtml).not.toContain('Gundulićev oktavac')
    expect(scriptsJs).toContain('Sve što više stereš krila / sve ćeš paka niže pasti!')
    expect(scriptsJs).not.toMatch(/Sluge zove Smail-aga Čengić|Svih svitljih kraljica|80% ispita/)
  })

  it('računa slogotvorno r i odvojene samoglasnike te označuje dvojbu uz ije', () => {
    const { input, output, scannerGo } = scanner()
    input.value = 'crvena\nradio\ncvijet'
    scannerGo()
    const rows = [...output.querySelectorAll('tbody tr')].map(tr => tr.lastElementChild.textContent)
    expect(rows).toEqual(['3', '3', '1–2'])
    expect(output.textContent).not.toContain('slobodni stih')
  })

  it('prikazuje cijeli uzorak završetaka te grupira retke prema praznome retku', () => {
    const { input, output, scannerGo } = scanner()
    input.value = 'grad\nmore\nmlad\ngore\nglad\nzore\ndan\nsan'
    scannerGo()
    expect(output.textContent).toContain('ABABABCC — ukrštena rima i završni rimovani distih')
    input.value = 'san\ndan\n\nmore\nzore'
    scannerGo()
    expect(output.textContent).toContain('distih, distih')
  })

  it('otvara i čisti demonstraciju iz Agovanja', () => {
    const { input, output, scannerDemo, scannerClear } = scanner()
    scannerDemo()
    expect(input.value).toContain('Smaknu Ture toliko junaka')
    expect([...output.querySelectorAll('tbody tr')].map(tr => tr.lastElementChild.textContent)).toEqual(['10', '10', '10'])
    scannerClear()
    expect(input.value).toBe('')
    expect(output.textContent).toBe('')
  })
})
