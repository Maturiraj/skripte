import { readFileSync } from 'node:fs'
import { runInNewContext, Script } from 'node:vm'
import { describe, expect, it } from 'vitest'
import { esejIspit, prviIspit } from '../../app/skripte/data/hrv-components/hrvKatalog.js'

const source = readFileSync(new URL('../../app/skripte/data/hrv-components/poglavlje26.jsx', import.meta.url), 'utf8')
const scriptStart = source.indexOf('const SCRIPTS_JS = ')
const scriptEnd = source.lastIndexOf('`;', source.indexOf('export default function H26Chapter'))
const script = runInNewContext(source.slice(scriptStart, scriptEnd + 2) + '\nSCRIPTS_JS', { esejIspit, prviIspit })

function readArray(name) {
  const start = script.indexOf(`const ${name} = [`)
  const end = script.indexOf('\n];', start)
  return runInNewContext(script.slice(start, end + 3) + '\n' + name)
}

const questions = readArray('INTERP_QS')
const proofSentences = readArray('PROOF_SENTENCES')

describe('H26 · interpunkcija', () => {
  it('čuva 95 upotrebljivih pitanja u pet kategorija', () => {
    expect(() => new Script(script)).not.toThrow()
    expect(questions).toHaveLength(95)
    expect(new Set(questions.map(item => item.q)).size).toBe(95)
    expect(Object.fromEntries(
      ['zarez', 'cs', 'nav', 'zz', 'td'].map(category => [
        category, questions.filter(item => item.cat === category).length,
      ]),
    )).toEqual({ zarez: 25, cs: 20, nav: 20, zz: 15, td: 15 })
    for (const { q, opts, correct, e } of questions) {
      expect(opts, q).toHaveLength(2)
      expect(new Set(opts).size, q).toBe(2)
      expect(opts[correct]?.trim(), q).toBeTruthy()
      expect(e.trim(), q).toBeTruthy()
    }
  })

  it('primjenjuje pravila o navodnicima, rasponu, uskličnicima i dvotočki', () => {
    const correctFor = fragment => {
      const row = questions.find(item => item.q.includes(fragment))
      return row?.opts[row.correct]
    }

    expect(correctFor('nakon izjavne replike')).toBe('„Idem kući”, reče Marko.')
    expect(correctFor('raspon stranica')).toBe('str. 10–15')
    expect(correctFor('brojčani raspon u trajanju')).toBe('2 – 3 dana')
    expect(correctFor('uporaba triju uskličnika')).toBe('posebno isticanje, čuđenje ili upozorenje')
    expect(correctFor('Posjetio sam ___ Zagreb')).toBe('bez znaka')
  })

  it('boduje iste zareze koje korisnik vidi u objašnjenju lektorske vježbe', () => {
    for (const { correct, sentence_with_commas: solution, text } of proofSentences) {
      const punctuation = solution.split(' ').flatMap((word, i) => word.endsWith(',') ? [i + 1] : [])
      expect(punctuation, text).toEqual(correct)
    }
  })
})
