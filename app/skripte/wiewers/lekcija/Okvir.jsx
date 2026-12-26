import { temaPredmeta } from './tema'
import s from './lekcija.module.css'

/** Boje, fontovi i pozadina predmeta. Sve unutar okvira čita ih kao CSS varijable. */
export default function Okvir({ predmet, children }) {
  const { stil, fontovi = [] } = temaPredmeta(predmet)
  return <div className={s.tema} style={stil} data-predmet={predmet.id}>
    {fontovi.map(f => <link key={f} rel="stylesheet" href={f} precedence="default" />)}
    {children}
  </div>
}
