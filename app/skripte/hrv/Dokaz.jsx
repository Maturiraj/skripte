import { useEffect, useState } from 'react'
import styles from './Vjezbe.module.css'

export const primjeriDokaza = {
  'HRV-17-001': [
    ['podatak', 'Podatak i zaključak',
      'Na prvoj su radionici bila 23 učenika, a na drugoj 31. Susreti se održavaju u školskoj knjižnici.',
      'Koliko je učenika bilo na drugoj radionici? Možeš li iz teksta utvrditi zašto ih je bilo više?',
      'Na drugoj je radionici bio 31 učenik. Razlog porasta nije naveden. Podatak o knjižnici govori gdje su se susreli, a ne zašto su došli.'],
  ],
  'HRV-17-004': [
    ['usporedba', 'Što se uspoređuje?',
      'Dok u tiskanom izdanju kartu možeš pregledati odjednom, u mrežnom izdanju na istom zaslonu vidiš samo odabrani dio. Mrežna karta ima i tražilicu.',
      'Izdvoji usporedbu i imenuj zajedničko mjerilo.',
      'Uspoređuje se koliki je dio karte odjednom vidljiv u dvama izdanjima. Riječ „dok” suprotstavlja cjelinu i dio. Podatak o tražilici ne govori o vidljivom području.'],
  ],
  'HRV-17-005': [
    ['namjena', 'Od teme do namjene',
      'Prije trideset godina rijeka je tekla iza tvornice. Izgradnjom nasipa pomaknuto je korito. Na starim fotografijama zato most stoji usred današnjeg parka.',
      'Što autor želi da čitatelj razumije? Navedi dva podatka koja povezuje.',
      'Autor objašnjava zašto se na mjestu nekadašnjega mosta danas nalazi park. Povezuje nekadašnji tok rijeke s premještanjem korita. „Povijest rijeke” imenuje temu, ali ne objašnjava svrhu teksta.'],
  ],
  'HRV-17-014': [
    ['stav', 'Provjerljiv podatak ili stav?',
      'Naša je redakcija u svibnju primila 38 priča. Smatramo da je ovogodišnja zbirka najzrelija dosad.',
      'Razdvoji provjerljiv podatak od vrednovanja. Dokazuje li riječ „naša” da je prva rečenica stav?',
      'Broj priča može se provjeriti u evidenciji. „Naša” samo otkriva tko govori. „Smatramo” i „najzrelija” pokazuju da urednici iznose vlastitu ocjenu.'],
  ],
  'HRV-17-016': [
    ['uputa', 'Glagoli koji vode čitatelja',
      'Presavij list po sredini. Otvori ga. Privuci oba gornja kuta do pregiba.',
      'Kako glagolski način pomaže čitatelju koji prvi put izrađuje papirnati avion?',
      'Imperativi „presavij”, „otvori” i „privuci” izravno upućuju čitatelja na sljedeću radnju. Tako može slijediti postupak korak po korak. Sam naziv glagolskog načina ne objašnjava taj učinak.'],
    ['naziv', 'Kako približiti stručan pojam?',
      'Isparavanje vode kroz biljne organe zove se transpiracija. Zamisli proziran omot na lisnatoj grančici. Nakon nekog vremena na omotu ćeš vidjeti kapljice.',
      'Zašto se autor nakon stručnog naziva obraća čitatelju i opisuje pokus?',
      'Naziv precizno označuje proces. Poziv „zamisli” i opis kapljica nude čitatelju poznat prizor uz koji može povezati nevidljivu vodenu paru. Tako objašnjenje postaje razumljivo i početniku.'],
    ['ton', 'Kada se mijenja ton?',
      'Na ovoj dionici treba savladati 600 metara visinske razlike. A ja sam, junak, već na prvom zavoju pitao gdje je klupa.',
      'Usporedi ton rečenica. Zašto vodič uz brojku donosi i osobnu zgodu?',
      'Prva rečenica daje neutralan podatak. Pripovjedač se naziva junakom, a odmah traži odmor. Samoironija približava vodič čitatelju kojemu je uspon zahtjevan i ohrabruje ga da prizna umor.'],
    ['slika', 'Kada zvuk postane slika',
      'Na početku skladbe flauta povlači tanku srebrnu nit. Ulaskom gudača nit se širi u blistavo platno.',
      'Što slika niti i platna pomaže zamisliti slušatelju prije koncerta?',
      'Jedna nit dočarava izdvojenu melodiju flaute. Platno sastavljeno od više niti predočuje puniji zajednički zvuk. Autor tako slušatelju bez stručnog predznanja najavljuje promjenu u skladbi.'],
  ],
  'HRV-17-017': [
    ['zavrsetak', 'Čemu služi završetak?',
      'U prvom dijelu članka novinarka iznosi rezultate mjerenja buke. Slijedi karta najbučnijih ulica. Tekst završava pismom stanara gradskom vijeću kojim traže sporiji promet.',
      'Zašto je pismo smješteno nakon mjerenja i karte? Što bi se promijenilo da je na početku?',
      'Prije zahtjeva čitatelj dobiva podatke o razini i mjestu buke pa lakše razumije razloge stanara. Na početku bi pismo najprije iznijelo zahtjev, a čitatelj bi tek naknadno upoznao dokaze.'],
  ],
  'HRV-18-001': [
    ['razdoblje', 'Autor, djelo i razdoblje',
      'Učenik za vremensku crtu priprema kartice „Judita” i „Osman”. Uz svaku mora dopisati književnika i razdoblje.',
      'Dopuni obje kartice i poredaj ih od starije prema novijoj.',
      'Prva je Judita Marka Marulića iz razdoblja renesanse, a zatim Osman Ivana Gundulića iz razdoblja baroka. Oba su djela epovi, pa samo poznavanje vrste ne određuje mjesto na vremenskoj crti.'],
  ],
}

function Pokusaj({ primjer: [oznaka, naslov, tekst, pitanje, kriterij] }) {
  const key = 'maturiraj:hrv:dokaz:1:' + oznaka
  const [otvoreno, otvori] = useState(false)
  const [unos, postavi] = useState('')
  const [greska, upozori] = useState(false)
  const [spremno, omoguci] = useState(false)
  const [vidljivo, prikazi] = useState(false)
  useEffect(() => {
    try { postavi(localStorage.getItem(key) || '') }
    catch { upozori(true) }
    omoguci(true)
  }, [key])

  function unesi(e) {
    const value = e.target.value
    postavi(value)
    prikazi(false)
    try {
      if (value) localStorage.setItem(key, value)
      else localStorage.removeItem(key)
      upozori(false)
    } catch { upozori(true) }
  }

  return <details className={styles.hint} onToggle={e => otvori(e.currentTarget.open)}>
    <summary>{naslov}</summary>
    {otvoreno && <>
    <p>{tekst}</p>
    <label htmlFor={'dokaz-' + oznaka}>{pitanje}</label>
    <textarea id={'dokaz-' + oznaka} rows={3} value={unos} disabled={!spremno} onChange={unesi} />
    <div className={styles.status} role="status">{greska ? 'Spremanje nije dostupno. Kopiraj odgovor prije izlaska.' :
      unos ? 'Spremljeno u ovom pregledniku' : 'Odgovor se sprema u ovom pregledniku'}</div>
    <button type="button" aria-expanded={vidljivo} onClick={() => prikazi(!vidljivo)}>
      {vidljivo ? 'Sakrij ogledni odgovor' : 'Usporedi s oglednim odgovorom'}
    </button>
    {vidljivo && <div className={styles.solution}><p>{kriterij}</p></div>}
    </>}
  </details>
}

export default function Dokaz({ id }) {
  const pitanja = primjeriDokaza[id]
  if (!pitanja) return null
  return <section className={styles.exercise} aria-label="Dodatna primjena">
    <small>DODATNA PRIMJENA</small>
    <h2>Obrazloži odgovor</h2>
    <p>Odaberi primjer. Napiši odgovor pa provjeri jesu li tvoji razlozi jasni.</p>
    {pitanja.map(p => <Pokusaj key={p[0]} primjer={p} />)}
  </section>
}
