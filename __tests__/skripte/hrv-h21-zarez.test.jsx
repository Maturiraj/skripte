import { runInNewContext, Script } from 'node:vm'
import { describe, expect, it, vi } from 'vitest'
import H21 from '@/app/skripte/data/hrv-components/poglavlje21'

vi.mock('@/app/skripte/data/hrv-components/ChapterWrapper', () => ({ default: () => null }))

const { bodyHtml, scriptsJs } = H21().props
const text = bodyHtml.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ')

function examples(name) {
  const declaration = scriptsJs.match(new RegExp(`const ${name}\\s*=\\s*\\[[\\s\\S]*?\\n\\];`))
  if (!declaration) throw new Error(`Nedostaju podatci ${name}`)
  return runInNewContext(declaration[0] + '\n' + name)
}

describe('H21 · zarez i surečenice', () => {
  it('u lekciji razlikuje poredak i interpretaciju atributne surečenice', () => {
    expect(() => new Script(scriptsJs)).not.toThrow()
    expect(text).toContain('Doći ću ako budeš tamo.')
    expect(text).toContain('Ako budeš tamo, doći ću.')
    expect(text).toContain('Jabuke koje su bile zelene nismo brali.')
    expect(text).toContain('Jabuke, koje su bile zelene, nismo brali.')
    expect(text).not.toMatch(/Vjerujem, da|uvijek (?:stavi |piši )?zarez pred „koji/i)
  })

  it('u kvizu boduje redoviti poredak, inverziju i dopunski podatak', () => {
    const quiz = examples('KVIZ_Q')
    const diagnostics = examples('DIAG0_Q')
    const correct = (items, prompt) => {
      const item = items.find(row => row.q === prompt)
      expect(item).toBeDefined()
      return item.o[item.t]
    }
    expect(correct(quiz, 'Koja je rečenica pravilno napisana?')).toBe('Učim jer želim položiti.')
    expect(correct(diagnostics, 'Koja je rečenica u inverziji pravilno napisana?'))
      .toBe('Ako budeš tamo, doći ću.')
    expect(correct(diagnostics, 'Koja rečenica znači da sve spomenute jabuke imaju istu osobinu?'))
      .toBe('Jabuke, koje su bile zelene, nismo brali.')
  })

  it('usklađuje pojmovnik, vježbu složenih rečenica i predloške parsera', () => {
    const definitions = examples('POJM_DATA2')
    const order = definitions.find(entry => entry.term === 'Redoslijed zavisne i glavne surečenice')
    expect(order.def).toContain('Doći ću ako stignem')
    expect(order.def).toContain('Ako stignem, doći ću')
    const sentences = examples('SS_SENTENCES').concat(examples('PARSER_RANDOM_SENTENCES')).map(entry => entry.text)
    expect(sentences).toContain('Učim jer želim položiti.')
    expect(sentences).toContain('Govorim ti to kako bi razumio što sam htio reći.')
    expect(sentences).not.toContain('Učim, jer želim položiti.')
    expect(sentences).not.toContain('Otišao sam u kino, pa sam večerao.')
  })
})
