import s from './lekcija.module.css'

// Znak je SVG tekst iz meta.js. Kao slika ne može pokrenuti skriptu ni utjecati na stil stranice.
export default function Znak({ svg }) {
  // eslint-disable-next-line @next/next/no-img-element
  return svg ? <div className={s.znak}><img src={'data:image/svg+xml,' + encodeURIComponent(svg)} alt="" /></div> : null
}
