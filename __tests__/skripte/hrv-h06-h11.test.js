import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import { describe, expect, it } from 'vitest'

const root = new URL('../../app/skripte/data/hrv-components/', import.meta.url)
const source = name => readFileSync(new URL(name, root), 'utf8')

function readQuestions(chapter, name = 'QUIZ') {
  const pattern = new RegExp('^var ' + name + '\\s*=\\s*(\\[[\\s\\S]*?^\\]);', 'm')
  const declaration = source(`poglavlje${chapter}.jsx`).match(pattern)
  expect(declaration, `H${chapter} ${name}`).toBeTruthy()
  // The chapters embed the quiz JavaScript inside a template literal.
  const quizScript = runInNewContext('`' + declaration[1] + '`')
  return runInNewContext(quizScript)
}

const cases = [
  ['06', 'QUIZ', /objavljena prva dva pjevanja/, /1812/, /IV pjevanje 1818/],
  ['07', 'DIAG_QUESTIONS', /Na koje dvije skupine/, /obične i neobične/],
  ['07', 'QUIZ', /tvrdi o neobičnim ljudima/, /prijeći preko prepreke/, /svojoj savjesti/],
  ['07', 'QUIZ', /Što Sonja savjetuje/, /javno prizna zločin/, /ode na raskrižje/],
  ['07', 'QUIZ', /Što Porfirij propituje/, /vlastitu teoriju na sebe/, /osobno dopustio/],
  ['08', 'QUIZ', /Čime otac gađa Gregora/, /^Jabukama$/, /dugo mu otežava kretanje/],
  ['09', 'QUIZ', /S kim Camus prekida prijateljstvo/, /^Jean-Paulom Sartreom$/, /Francis Jeanson.*Sartre mu odgovara/],
  ['10', 'QUIZ', /roman Večernji akt/, /krivotvoritelj Mihovil/, /Mihovil.*autentičnost/],
  ['10', 'QUIZ', /je godine pokrenut književni časopis Quorum/, /^1985\.$/, /1984.*biblioteka/],
  ['10', 'QUIZ', /autor knjige Simulacres et simulation/, /^Jean Baudrillard$/, /razrađuje postojeći pojam/],
  ['11', 'QZ_DATA', /komedija izvedena 1551. u dubrovačkoj Vijećnici/, /^Dundo Maroje$/, /Pomet-družina.*Skup.*1555/],
  ['11', 'QZ_DATA', /Što su Njarnjas-družina i Pomet-družina/, /Dubrovačke amaterske/, /Pomet-družina.*Dunda Maroja 1551.*Njarnjasi.*Skupa/],
]

describe('Sadržaj pitanja H06–H11', () => {
  it.each(cases)('H%s %s %s', (chapter, group, prompt, solution, explanation) => {
    const matches = readQuestions(chapter, group).filter(({ q }) => prompt.test(q))
    expect(matches).toHaveLength(1)
    const question = matches[0]
    const options = question.opts ?? question.a
    const index = question.correct ?? question.c ?? question.ans
    expect(options).toHaveLength(4)
    expect(options[index]).toMatch(solution)
    expect(options.filter(option => solution.test(option))).toHaveLength(1)
    if (explanation) expect(question.exp ?? question.e).toMatch(explanation)
  })

  it('usklađuje bilješke o lektirama i kronologiji s kvizom', () => {
    const affected = [
      ['H07_ZlocinTab.jsx', /javno prizna zločin i prihvati patnju/, /Pati — to je put/],
      ['H08_PojmovnikTab.jsx', /ostaje zabijena u leđima i dugo mu otežava kretanje/, /umire od te upale/],
      ['H09_PojmovnikTab.jsx', /Francis Jeanson/, /Sartre objavljuje.*oštru kritiku/],
      ['H10_PojmovnikTab.jsx', /krivotvoritelju/, /Krsto Brodnjak|slika.?(?: akta)? koja stari/],
      ['H10_CitatnikTab.jsx', /Sažetak motiva.*Večernji akt/, /slika koja stari|O časopisu Quorum, 1984/],
      ['H11/tabs/Teorija.jsx', /Dundo Maroje · Pomet-družina/, /Dundo Maroje · Njarnjas-družina|Skup \(1556/],
    ]
    for (const [file, current, old] of affected) {
      const lesson = source(file)
      expect(lesson, file).toMatch(current)
      expect(lesson, file).not.toMatch(old)
    }
  })
})
