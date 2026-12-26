import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { runInNewContext } from 'node:vm'
import { describe, expect, it } from 'vitest'

const sourceDirectory = process.env.HRV_TEST_CHAPTERS ?? fileURLToPath(
  new URL('../../app/skripte/data/hrv-components/', import.meta.url),
)

function questionsFor(chapter, name) {
  const jsx = readFileSync(resolve(sourceDirectory, `poglavlje${chapter}.jsx`), 'utf8')
  const array = jsx.match(new RegExp(`^const ${name}\\s*=\\s*(\\[[\\s\\S]*?^\\])`, 'm'))
  const js = runInNewContext('`' + array[1] + '`')
  return runInNewContext(js)
}

function checkAnswer(chapter, name, questionFragment, answer, explanation) {
  const item = questionsFor(chapter, name).find(row => row.q.includes(questionFragment))
  expect(item, questionFragment).toBeDefined()
  expect(item.o[item.t]).toBe(answer)
  if (explanation) expect(item.e).toContain(explanation)
}

describe('H21–H24 · ključevi i objašnjenja kviza', () => {
  it.each([21, 22, 23, 24])('H%i zadržava 30 pitanja kviza i 10 dijagnostike', chapter => {
    for (const [name, length] of [['KVIZ_Q', 30], ['DIAG0_Q', 10]]) {
      const questions = questionsFor(chapter, name)
      expect(questions).toHaveLength(length)
      for (const { q, t, o, e } of questions) {
        expect(Number.isInteger(t), q).toBe(true)
        expect(o[t], q).toBeTruthy()
        expect(e, q).toBeTruthy()
      }
    }
  })

  it('H21 razlikuje imenski subjekt, objekt i funkciju surečenice s „da”', () => {
    checkAnswer(21, 'KVIZ_Q', 'imenica „Mara”', 'nominativu', 'infinitivom')
    checkAnswer(21, 'KVIZ_Q', 'Hoću čokoladu', 'jednostavna', 'imenica u akuzativu')
    checkAnswer(21, 'KVIZ_Q', 'Slažemo se s odlukom', 'imenicu „odlukom”', 'u službi je atributa')
    checkAnswer(21, 'DIAG0_Q', 'Marljivi su završili zadatak', 'marljivi')
  })

  it('H22 daje jednoznačne primjere leksičkih odnosa i razlikuje oblik računalnih naziva', () => {
    checkAnswer(22, 'KVIZ_Q', '„papagaj”', 'životinja')
    checkAnswer(22, 'KVIZ_Q', 'u užoj podjeli', 'sinegdoha', 'vrsta metonimije')
    checkAnswer(22, 'KVIZ_Q', 'stranoga izraza', 'prevedenica')
    checkAnswer(22, 'KVIZ_Q', 'grafijski prilagođen', 'kompjuter')
    checkAnswer(22, 'KVIZ_Q', 'nepovezana značenja', 'luk kao povrće i luk za odapinjanje strijela')
    checkAnswer(22, 'KVIZ_Q', 'povijesnom vojnom ustrojstvu', 'legionar kao vojnik rimske legije')
    checkAnswer(22, 'DIAG0_Q', 'obradu podataka', 'računalo')
    checkAnswer(22, 'DIAG0_Q', '„ovca”', 'sisavac')
  })

  it('H23 razlikuje povijesnu uporabu latinice, Gajev prijedlog i Bečki dogovor', () => {
    checkAnswer(23, 'KVIZ_Q', 'Gajeva „Kratka osnova”', 'hrvatske latinice', '1835.')
    checkAnswer(23, 'KVIZ_Q', 'sklopljen Bečki književni dogovor', '1850.', 'Franc Miklošič')
    checkAnswer(23, 'DIAG0_Q', 'najraniju uporabu latinice', 'Njome su se pisali latinski natpisi i isprave u doba hrvatskih narodnih vladara.')
    checkAnswer(23, 'DIAG0_Q', 'potpisao Bečki književni dogovor', 'Franc Miklošič')
    checkAnswer(23, 'DIAG0_Q', 'hrvatske redakcije', 'hrvatski crkvenoslavenski jezik')
  })

  it('H24 razlikuje dijalekte, reflekse jata i kajkavski književni jezik', () => {
    checkAnswer(24, 'KVIZ_Q', 'oznaka „kjv”', 'na kajkavski književni jezik')
    checkAnswer(24, 'KVIZ_Q', 'slovenski filolog', 'Franc Miklošič')
    checkAnswer(24, 'KVIZ_Q', 'većina čakavskih govora Brača i Hvara', 'južnočakavskom')
    checkAnswer(24, 'KVIZ_Q', '„pena”', 'ekavski', 'Drugi govori')
    checkAnswer(24, 'KVIZ_Q', 'jata u slavonskom', 'zabilježeno je više različitih refleksa', 'ikavski')
    checkAnswer(24, 'KVIZ_Q', 'dijalektna osnovica', 'novoštokavski (i)jekavski govori')
    checkAnswer(24, 'DIAG0_Q', '„Juditu”', 'čakavskim', 'renesansni ep')
    checkAnswer(24, 'DIAG0_Q', 'učvršćuje upotreba štokavske osnovice', 'u hrvatskome narodnom preporodu')
  })
})
