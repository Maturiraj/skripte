import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

const data = join(__dirname, '../../app/skripte/data')
const read = (file) => readFileSync(join(data, file), 'utf8')

describe('kvarovi koji skrivaju ili ruše kviz', () => {
  it.each(['eng/visa/poglavlje09.js', 'mat/visa/p08.js'])('%s: kartica Vježbaj nije unutar druge kartice', (file) => {
    const src = read(file)
    const part = src.slice(src.indexOf('id="l1"'), src.indexOf('id="l2"'))
    const open = (part.match(/<div[\s>]/g) || []).length
    const close = (part.match(/<\/div>/g) || []).length
    // Dio počinje unutar oznake #l1 i završava unutar oznake #l2.
    expect(close).toBe(open)
  })

  it('kviz grešaka ne traži blok po zapisu stila', () => {
    expect(read('eng/visa/poglavlje14.js')).not.toContain('closest(\'div[style*=')
  })

  it.each(['08', '09'])('h%s: igra spajanja čita polja koja podaci imaju', (n) => {
    const src = read(`hrv-components/poglavlje${n}.jsx`)
    const [, first, second] = src.match(/MG_PAIRS\s*=\s*\[\s*\{\s*(\w+):[^\n]*?,\s*(\w+):/)
    const used = [...src.matchAll(/MG_PAIRS\.map\(function\(p,i\)\{return \{text:p\.(\w+)/g)].map((m) => m[1])
    expect(used).toEqual([first, second])
  })

  it.each(Array.from({ length: 28 }, (_, i) => String(i + 1).padStart(2, '0')))('h%s: praćenje se ne zove ako ne postoji', (n) => {
    const src = read(`hrv-components/poglavlje${n}.jsx`)
    if (/function track\(/.test(src)) return
    const pozivi = [...src.matchAll(/track\('paywall_impression'/g)]
    for (const m of pozivi) {
      // zaštita stoji u istom retku ili u retku prije poziva
      const prije = src.slice(0, m.index).split('\n').slice(-2).join('\n')
      expect(prije).toMatch(/typeof track\s*===\s*'function'/)
    }
  })
})
