import styles from './Vjezbe.module.css'

const primjeri = {
  'HRV-17-018': {
    uvod: 'Na plakatu za dobrovoljnu akciju čišćenja obale piše „Zar ćeš i ti ostaviti smeće za sobom?” Organizatori žele privući učenike koji još nisu sudjelovali.',
    pitanje: 'Koja procjena najbolje pomaže pri uređivanju plakata?',
    izbori: [
      ['Pitanje je retoričko jer organizatori ne očekuju pisani odgovor.', 'Prepoznao si postupak. Još treba procijeniti kako će ga doživjeti učenik koji razmišlja o prvom dolasku.'],
      ['Pitanje privlači pozornost, ali „i ti” može zvučati kao optužba. Poziv „Hoćeš li s nama očistiti obalu?” bolje uključuje nove sudionike.', 'Povezao si izraz s mogućom reakcijom publike i predložio izmjenu koja odgovara cilju akcije.'],
      ['Plakat će privući više učenika jer svako pitanje djeluje snažnije od izjavne rečenice.', 'Iz oblika rečenice ne možemo predvidjeti odaziv. Procijeni baš riječi kojima se plakat obraća učenicima.'],
    ], najbolji: 1,
  },
  'HRV-17-019': {
    uvod: 'Škola šalje hitnu obavijest o promjeni mjesta polaska na izlet. Prva dva odlomka opisuju radove na cesti. Tek u posljednjoj rečenici piše da autobus sutra u 7 sati polazi ispred dvorane.',
    pitanje: 'Koja bi izmjena najviše pomogla učeniku koji obavijest čita na putu do škole?',
    izbori: [
      ['Na početak premjestiti vrijeme i novo mjesto polaska, a zatim ukratko objasniti razlog.', 'Najvažnija uputa odmah je vidljiva i čitatelju koji stigne pročitati samo prvu rečenicu. Razlog ostaje dostupan.'],
      ['Zadržati redoslijed jer uzrok uvijek treba prethoditi posljedici.', 'Kronološki slijed može dobro objasniti događaj, ali ovdje odgađa uputu prema kojoj učenik mora odmah postupiti.'],
      ['Na početak dodati povijest izleta da bi obavijest bila zanimljivija.', 'Dodatni podatci još bi više udaljili čitatelja od informacije zbog koje otvara obavijest.'],
    ], najbolji: 0,
  },
  'HRV-17-020': {
    uvod: 'Proizvođač školskih torbi objavljuje naslov „Naša torba uklanja bol u leđima!” Na grafikonu je istaknuto 90 %. Ispod njega piše da je 18 od 20 kupaca koji su se sami javili torbu ocijenilo udobnom.',
    pitanje: 'Što se može zaključiti provjerom brojke i izvora?',
    izbori: [
      ['Postotak je točan pa potvrđuje i naslov.', 'Račun je točan, ali ispitivala se udobnost. Nije mjereno smanjenje boli.'],
      ['Budući da proizvod prodaje autor oglasa, brojka je sigurno izmišljena.', 'Prodajni interes traži oprez. Sam po sebi ne dokazuje da je broj izmišljen.'],
      ['Postotak vrijedi za ispitanike. Za tvrdnju o boli trebalo bi neovisno istraživanje koje mjeri bol i uključuje usporednu skupinu.', 'Razlikuješ točnost izračuna od opravdanosti tvrdnje. Uzorak dobrovoljaca i pitanje o udobnosti ne daju dokaz o učinku na bol.'],
    ], najbolji: 2,
  },
  'HRV-20-006': {
    uvod: '„Školski vrt” izvještava o štednji vode. U lipnju je vrt potrošio 30 % manje vode nego u svibnju. Uvedeno je navodnjavanje kap po kap, ali u lipnju je bilo i više kiše. Na ulazu je postavljena nova drvena ploča.',
    pitanje: 'Koji sažeti iskaz čuva podatke potrebne za tumačenje uštede?',
    izbori: [
      ['Vrt je dobio novu ploču i sustav za navodnjavanje.', 'Ploča nije važna za potrošnju vode, a izostali su rezultat i podatak o kiši.'],
      ['Potrošnja vode pala je za 30 % nakon uvođenja novog sustava, a smanjenju je mogla pridonijeti i obilnija kiša.', 'Zadržani su rezultat i oba moguća objašnjenja. Izostavljanjem podatka o ploči smisao se ne mijenja.'],
      ['Novi sustav navodnjavanja sam je smanjio potrošnju za 30 %.', 'Izostavljanjem kiše pretvaraš moguće objašnjenje u dokazani jedini uzrok.'],
    ], najbolji: 1,
  },
  'HRV-21-007': {
    uvod: 'Učenica je u nacrtu napisala „Antigona ne ferma Kreontovu naredbu jer joj je brat jako bitan.” Želi zadržati smisao i jasno imenovati sukob obveza.',
    pitanje: 'Koja rečenica najbolje odgovara stilu školskoga eseja?',
    izbori: [
      ['Antigona krši Kreontovu zabranu jer dužnost prema bratu smatra važnijom od poslušnosti vladaru.', 'Glagol „krši” precizno opisuje postupak, a odnos dužnosti i poslušnosti objašnjava motiv. U cijelom radu provjeri i raznolikost izraza.'],
      ['Antigona ne šljivi naredbu jer joj je brat na prvome mjestu.', 'Zadržavaš motiv, ali razgovorni glagol i dalje odudara od stila eseja.'],
      ['Antigona realizira kompleksnu situaciju u vezi s bratom.', 'Izraz zvuči formalno, ali čitatelj više ne zna što je Antigona učinila ni zašto.'],
    ], najbolji: 0,
  },
  'HRV-21-008': {
    uvod: 'U Držićevoj Noveli od Stanca mladići se prerušavaju i izvode prijevaru. Publika zna za njihovu igru, a Stanac vjeruje da se može pomladiti.',
    pitanje: 'Koja tvrdnja pravilno povezuje književnopovijesni pojam, dramski postupak i učinak?',
    izbori: [
      ['U renesansnoj drami pojavljuju se likovi, dijalog i zaplet.', 'Pojmovi su preopćeniti. Objasni kako razlika između onoga što znaju gledatelji i onoga što zna Stanac stvara komiku.'],
      ['Sveznajući pripovjedač u renesansnom romanu otkriva čitatelju plan mladića.', 'Riječ je o dramskom djelu. Publika upoznaje plan iz govora i postupaka likova.'],
      ['U renesansnoj komediji dramska ironija pojačava komiku jer gledatelji prepoznaju prijevaru dok se Stanac nada pomlađivanju.', 'Razdoblje i vrstu djela povezuješ s postupkom. Razlika u znanju publike i lika objašnjava učinak prizora.'],
    ], najbolji: 2,
  },
}

export default function Primjena({ id, odabir, odaberi }) {
  const primjer = primjeri[id]
  if (!primjer) return null
  const { uvod, pitanje, izbori, najbolji } = primjer
  const odgovor = Number.isInteger(odabir) && izbori[odabir]
  return <section className={styles.primjena} aria-labelledby="hrv-primjena">
    <small>PRIMIJENI NA NOVOM PRIMJERU</small>
    <p>{uvod}</p>
    <h3 id="hrv-primjena">{pitanje}</h3>
    {izbori.map(([tekst], i) => <button key={i} type="button" aria-pressed={odabir === i}
      onClick={() => odaberi(i)}>{tekst}</button>)}
    <div aria-live="polite" aria-atomic="true">
      {odgovor && <p><strong>{odabir === najbolji ? 'Točno. ' : 'Pokušaj ponovno. '}</strong>{odgovor[1]}</p>}
    </div>
  </section>
}
