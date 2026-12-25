/**
 * Skripte — Fizika
 * Popis modula. Raspored prati potpodručja iz NCVVO ispitnog kataloga za 2026./2027.
 */
import { module01IspitIAlati } from './modules/01-ispit-i-alati.js'
import { module02Mehanika } from './modules/02-mehanika.js'
import { module03Termodinamika } from './modules/03-termodinamika.js'
import { module04Elektromagnetizam } from './modules/04-elektromagnetizam.js'
import { module05TitranjeValoviOptika } from './modules/05-titranje-valovi-optika.js'
import { module06ModernaFizika } from './modules/06-moderna-fizika.js'

const toModule = ({ chapters, ...meta }) => ({
  ...meta,
  chapterMetas: chapters.map(({ slug, title, subtitle, duration, difficulty, maturaRelevance, order }) => ({
    slug, title, subtitle, duration, difficulty, maturaRelevance, order,
  })),
  _chapters: chapters,
})

export const physicsModules = [
  module01IspitIAlati,
  module02Mehanika,
  module03Termodinamika,
  module04Elektromagnetizam,
  module05TitranjeValoviOptika,
  module06ModernaFizika,
].map(toModule)
