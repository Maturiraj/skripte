import { Script, runInNewContext } from 'node:vm'
import { describe, expect, it, vi } from 'vitest'
import H23 from '../../app/skripte/data/hrv-components/poglavlje23'

vi.mock('../../app/skripte/data/hrv-components/ChapterWrapper', () => ({ default: () => null }))

const { bodyHtml, scriptsJs } = H23().props

function arrayFromChapter(name) {
  const declaration = scriptsJs.match(new RegExp(`const ${name}\\s*=\\s*\\[[\\s\\S]*?\\n\\];`))
  if (!declaration) throw new Error(`Nedostaju podatci ${name}`)
  return runInNewContext(`${declaration[0]}\n${name}`)
}

describe('H23 · povijest hrvatskoga jezika i pisma', () => {
  it('datira Povaljsku listinu prema sačuvanom prijepisu i navodi predložak prvoga dijela', () => {
    const row = bodyHtml.match(/<tr[^>]*><td[^>]*>1250\.<\/td><td[^>]*><strong>Povaljska listina[\s\S]*?<\/tr>/)
    expect(row?.[0]).toContain('1184.')
    const entry = arrayFromChapter('POJM_DATA2').find(item => item.term === 'Povaljska listina')
    expect(entry?.def).toContain('1. prosinca 1250.')
    expect(entry?.def).toContain('1184.')
    const listina = arrayFromChapter('KVIZ_Q').find(item => item.q.includes('Povaljske listine'))
    expect(listina?.o[listina.t]).toBe('1250.')
    expect(listina?.e).toContain('1184.')
    expect(arrayFromChapter('IP_SPOMENICI')).toContainEqual(
      expect.objectContaining({ name: 'Povaljska listina', year: '1250.', pismo: 'cirilica', context: expect.stringContaining('1184.') }),
    )
  })

  it('veže Bašćansku ploču uz Zvonimirovo darovanje i razlikuje godinu zakonika od rukopisa', () => {
    expect(() => new Script(scriptsJs)).not.toThrow()
    const quiz = arrayFromChapter('KVIZ_Q')
    const diagnostic = arrayFromChapter('DIAG0_Q')
    for (const questions of [quiz, diagnostic]) {
      const plaque = questions.find(item => item.q.includes('Zvonimira'))
      expect(plaque?.o[plaque.t]).toBe('Bašćanska ploča')
    }
    const law = quiz.find(item => item.q.includes('Vinodolski zakonik'))
    expect(law?.o[law.t]).toBe('1288.')
    expect(law?.e).toContain('druge polovice XVI. stoljeća')
    expect(arrayFromChapter('POJM_DATA2').find(item => item.term === 'Vinodolski zakonik')?.def)
      .toContain('druge polovice XVI. stoljeća')
    expect(bodyHtml + scriptsJs).not.toMatch(/1185|najstariji slav(?:enski|\.) pravni spomenik|najstariji(?: je)? očuvani spomenik na hrvatskom/i)
  })
})
