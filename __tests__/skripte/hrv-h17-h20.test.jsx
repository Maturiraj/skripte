import { runInNewContext, Script } from 'node:vm'
import { describe, expect, it, vi } from 'vitest'
import H17 from '@/app/skripte/data/hrv-components/poglavlje17'
import H18 from '@/app/skripte/data/hrv-components/poglavlje18'
import H19 from '@/app/skripte/data/hrv-components/poglavlje19'
import H20 from '@/app/skripte/data/hrv-components/poglavlje20'

vi.mock('@/app/skripte/data/hrv-components/ChapterWrapper', () => ({ default: () => null }))

const poglavlja = { H17, H18, H19, H20 }

function pitanja(poglavlje, niz) {
  const { scriptsJs } = poglavlja[poglavlje]().props
  const definicija = scriptsJs.match(new RegExp('^const ' + niz + '\\s*=\\s*\\[.*?^\\];', 'ms'))?.[0]
  if (!definicija) throw new Error('Nedostaje ' + niz + ' u ' + poglavlje)
  return runInNewContext(definicija + '\n' + niz)
}

describe('Kvizovi H17–H20', () => {
  it.each([['H17', 5], ['H18', 5], ['H19', 5], ['H20', 10]])(
    '%s učitava 25 završnih i %i dijagnostičkih pitanja',
    (poglavlje, brojDijagnostickih) => {
      new Script(poglavlja[poglavlje]().props.scriptsJs)
      const kviz = pitanja(poglavlje, 'KVIZ_Q')
      const dijagnostika = pitanja(poglavlje, 'DIAG0_Q')
      expect(kviz).toHaveLength(25)
      expect(dijagnostika).toHaveLength(brojDijagnostickih)
      for (const { q, o, t } of [...kviz, ...dijagnostika]) {
        expect(q).toBeTruthy()
        expect(o).toHaveLength(4)
        expect(new Set(o).size).toBe(4)
        expect(o[t]).toBeTruthy()
      }
    },
  )

  it.each([
    ['H17', 'KVIZ_Q', 'Što više učim', 'Paradoks', 'svjesniji'],
    ['H17', 'DIAG0_Q', 'Što više učim', 'Paradoks'],
    ['H17', 'KVIZ_Q', 'O lijepa, o draga, o slatka slobodo', 'Apostrofa', 'izravno obraća slobodi'],
    ['H18', 'KVIZ_Q', 'daktilskome heksametru', 'Daktil', 'posljednja ima dva sloga'],
    ['H18', 'KVIZ_Q', 'obgrljenom rimom u obama katrenima', 'ABBA ABBA CDC DCD', 'može imati i ukrštenu'],
    ['H18', 'KVIZ_Q', 'početna trostihovna strofa Šimićeve Opomene', 'Slobodni tercet'],
    ['H18', 'KVIZ_Q', 'stalan broj slogova u stihu', 'Silabički', 'Hrvatski razlikuje duge i kratke slogove'],
    ['H19', 'KVIZ_Q', 'nastanak oblika lišće', 'Jotacija pa jednačenje po mjestu tvorbe', 's ispred ć mijenja u š'],
    ['H19', 'KVIZ_Q', 'Koliko fonema ima riječ „njuška', '5 (nj, u, š, k, a)', 'pet abecednih slova i pet fonema'],
    ['H19', 'DIAG0_Q', 'abecedna slova zapisana dvama znakovima', 'nj, lj, dž'],
    ['H19', 'KVIZ_Q', 'kratkosilazni naglasak', 'dvostruki gravis', 'pȉvo, kȕća'],
    ['H20', 'KVIZ_Q', 'Oblik „Ivane!', 'V jd.', 'nepromijenjenoj osnovi Ivan-'],
    ['H20', 'KVIZ_Q', 'postaje „nozi', 'sibilarizacija', 'g prelazi u z'],
    ['H20', 'KVIZ_Q', 'imenice „žena', 'žena', 'osnova žen- i nastavak -a'],
    ['H20', 'KVIZ_Q', 'Kako je nastala pokrata HAZU', 'uzimanjem početnih slova'],
    ['H20', 'DIAG0_Q', 'glagolski oblik „pročitat ću', 'futur I', 'od svršenih i nesvršenih'],
  ])('%s · %s · %s', (poglavlje, niz, upit, odgovor, obrazlozenje) => {
    const pitanje = pitanja(poglavlje, niz).find(p => p.q.includes(upit))
    expect(pitanje).toBeDefined()
    expect(pitanje.o[pitanje.t]).toContain(odgovor)
    if (obrazlozenje) expect(pitanje.e).toContain(obrazlozenje)
  })
})
