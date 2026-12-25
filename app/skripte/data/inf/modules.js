/**
 * Skripte — Informatika
 * Sedam modula prema ispitnom katalogu NCVVO-a za 2026./2027. (vidi ./KATALOG.md).
 * Naslovi modula i poglavlja moraju odgovarati kosturu predmeta u ../../data.js;
 * to provjerava __tests__/skripte/informatika.test.jsx.
 */
import { module01RacunaloIDatoteke } from './modules/01-racunalo-i-datoteke.js'
import { module02ZapisPodataka } from './modules/02-zapis-podataka.js'
import { module03Logika } from './modules/03-logika.js'
import { module04OsnoveProgramiranja } from './modules/04-osnove-programiranja.js'
import { module05PetljeIAlgoritmi } from './modules/05-petlje-i-algoritmi.js'
import { module06PisanjePrograma } from './modules/06-pisanje-programa.js'
import { module07DigitalnaPismenost } from './modules/07-digitalna-pismenost.js'

export const informaticsModules = [
  module01RacunaloIDatoteke,
  module02ZapisPodataka,
  module03Logika,
  module04OsnoveProgramiranja,
  module05PetljeIAlgoritmi,
  module06PisanjePrograma,
  module07DigitalnaPismenost,
].map(({ chapters, ...meta }) => ({
  ...meta,
  chapterMetas: chapters.map(({ slug, title, subtitle, duration, difficulty, maturaRelevance, order }) => ({
    slug, title, subtitle, duration, difficulty, maturaRelevance, order,
  })),
  _chapters: chapters,
}))
