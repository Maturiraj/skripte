import s from './lekcija.module.css'

// Dopušteno je samo **podebljano**. Tekst se ne umeće kao HTML.
export function T({ children }) {
  return String(children).split('**').map((d, i) => i % 2 ? <strong key={i}>{d}</strong> : d)
}

// Jedino mjesto na kojem se prikazuju objašnjenja, pa se ovdje priključuje provjera plana.
export function Objasnjenje({ tocno, children }) {
  return (
    <div className={s.objasnjenje} data-ishod={tocno === undefined ? undefined : tocno ? 'tocno' : 'netocno'} role="status">
      {tocno !== undefined && <b className={s.ishod}>{tocno ? 'Točno.' : 'Nije točno.'}</b>}
      {children}
    </div>
  )
}

export function Koraci({ koraci, odgovor }) {
  return <>
    <ol className={s.koraci}>{koraci.map(k => <li key={k}><T>{k}</T></li>)}</ol>
    {odgovor && <p className={s.odgovor}><b>Odgovor:</b> <T>{odgovor}</T></p>}
  </>
}
