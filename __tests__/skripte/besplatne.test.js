import { readFileSync, readdirSync } from 'node:fs'
import { expect, it } from 'vitest'

const files = ['data/eng/visa', 'data/eng/niza', 'data/mat/visa', 'data/mat/niza']
  .flatMap(dir => readdirSync('app/skripte/' + dir).filter(name => /\.jsx?$/.test(name)).map(name => dir + '/' + name))
const read = file => readFileSync('app/skripte/' + file, 'utf8')

it.each(files)('%s nema zaključanih vježbi, starih cijena ni AI-ja u Standardu', file => {
  expect(read(file)).not.toMatch(/pro-gate|setTier\(|Free trial|7 dana besplatno|(?:30|200) (?:poruka|msg)\/dan|(?:9|19),99|Dostupno uz Standard plan|openPaywall|openDiscereModal|setShowPaywall/i)
})

// Službeni ispiti u Discereu besplatni su uz račun, pa gumb ne smije voditi na ponudu planova.
it.each(files)('%s: gumbi za simulator otvaraju Discere', file => {
  const buttons = read(file).split('\n').filter(line => /(Pokreni simulator|Otvori Discere|Pogledaj simulatore|Vježbaj na Discere)[^<]*<\/button>/.test(line))
  for (const line of buttons) expect(line).toMatch(/url:'\/discere'|onClick=\{openDiscere\}/)
})
