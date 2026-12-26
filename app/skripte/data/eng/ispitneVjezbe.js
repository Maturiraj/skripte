// Vježbe u formatu ispita: izbor iz padajućeg izbornika ili upis oblika riječi.
// Vraća čisti HTML pa radi i u nižoj razini (innerHTML) i u višoj (iframe).
// Kod za provjeru (VJEZBE_JS) svako poglavlje dodaje u svoju skriptu.
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const gumb = 'font-family:var(--mono);font-size:12.5px;font-weight:700;padding:9px 18px;border-radius:8px;border:1px solid var(--bd-light);background:var(--bg-hover);color:var(--t1);cursor:pointer'
const polje = 'font-family:var(--mono);font-size:13px;padding:5px 8px;border-radius:6px;border:1px solid var(--bd-light);background:var(--bg-input);color:var(--t1);max-width:100%'

// stavke: { t: 'tekst s ___ na mjestu odgovora', k: 'točan odgovor', e: 'objašnjenje', o: [opcije] }
export function vjezba({ naslov, uputa, tekst = '', ponudeno = [], opcije, stavke }) {
  const izbor = (o, i) => `<select aria-label="Odgovor ${i + 1}" style="${polje}"><option value="">odaberi</option>${o.map((x) => `<option value="${esc(x)}">${esc(x)}</option>`).join('')}</select>`
  const unos = (i) => `<input type="text" aria-label="Odgovor ${i + 1}" placeholder="tvoj odgovor" autocomplete="off" autocapitalize="off" spellcheck="false" style="${polje};width:150px">`
  const redovi = stavke.map(({ t, k, e, o = opcije }, i) => {
    const kontrola = o ? izbor(o, i) : unos(i)
    const [prije, poslije] = t.includes('___') ? t.split('___') : [t + ' ', '']
    return `<li data-k="${esc(k)}" style="margin-bottom:12px;line-height:2">${prije}${kontrola}${poslije}<div class="iv-fb" aria-live="polite" data-e="${esc(e)}" style="font-size:12.5px;line-height:1.6"></div></li>`
  }).join('')
  const lista = ponudeno.length
    ? `<ul style="list-style:none;padding:0;margin:0 0 16px;font-size:13.5px;line-height:1.75;color:var(--t1)">${ponudeno.map(([s, x]) => `<li style="margin-bottom:8px"><b>${s}</b>  ${x}</li>`).join('')}</ul>`
    : ''
  return `<section class="iv" style="background:var(--bg-card);border:1px solid var(--bd-mid);border-radius:12px;padding:18px 20px;margin:14px 0 28px">
    <h3 style="font-size:15px;color:var(--t1);margin:0 0 6px">${naslov}</h3>
    <p style="font-size:13px;color:var(--t2);line-height:1.6;margin:0 0 14px">${uputa}</p>
    ${tekst ? `<div style="font-size:14px;line-height:1.85;color:var(--t1);margin-bottom:16px">${tekst}</div>` : ''}${lista}
    <ol style="padding-left:22px;margin:0 0 14px;font-size:13.5px;color:var(--t1)">${redovi}</ol>
    <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">
      <button type="button" style="${gumb}" onclick="ivProvjeri(this)">Provjeri</button>
      <button type="button" style="${gumb}" onclick="ivPonovi(this)">Ponovi</button>
      <span class="iv-r" aria-live="polite" style="font-family:var(--mono);font-size:13px;color:var(--t2)"></span>
    </div>
  </section>`
}

export const VJEZBE_JS = `
function ivProvjeri(btn){
  var s=btn.closest('.iv'),n=0,li=s.querySelectorAll('li[data-k]');
  var prazno=Array.prototype.filter.call(li,function(x){return !x.querySelector('select,input').value.trim();}).length;
  if(prazno){s.querySelector('.iv-r').textContent='Odgovori na sve zadatke (još '+prazno+').';return;}
  li.forEach(function(x){
    var p=x.querySelector('select,input'),fb=x.querySelector('.iv-fb'),ok=p.value.trim().toLowerCase()===x.dataset.k.toLowerCase();
    if(ok)n++;
    p.disabled=true;p.style.borderColor=ok?'var(--green)':'var(--red)';
    fb.style.color=ok?'var(--green)':'var(--red)';
    fb.textContent=(ok?'✓ ':'✗ Točno: '+x.dataset.k+'. ')+fb.dataset.e;
  });
  s.querySelector('.iv-r').textContent=n+' / '+li.length;
}
function ivPonovi(btn){
  var s=btn.closest('.iv');
  s.querySelectorAll('li[data-k]').forEach(function(x){var p=x.querySelector('select,input');p.disabled=false;p.value='';p.style.borderColor='';x.querySelector('.iv-fb').textContent='';});
  s.querySelector('.iv-r').textContent='';
}
`

const S = (...x) => x.map(([t, k, e, o]) => ({ t, k, e, ...(o && { o }) }))
const ABC = (n) => 'ABCDEFGH'.slice(0, n).split('')

// ─── Viša razina ─────────────────────────────────────────────────────────────
export const V_POVEZIVANJE = vjezba({
  naslov: 'Povezivanje — kao u prvoj skupini čitanja',
  uputa: 'Četvero mladih govori o volontiranju u inozemstvu. Za svako pitanje odaberi osobu (A–D). Svako slovo možeš upotrijebiti više puta. Na ispitu ova skupina ima 12 pitanja.',
  ponudeno: [
    ['A Maja', 'I signed up for a turtle protection project in Greece mostly because my older sister wouldn’t stop talking about her own time there. The work was physically demanding: we walked along the beach for hours before sunrise. What I remember best, though, is the evenings, when the whole team cooked together. I had never prepared a meal for twenty people before, and now nothing in a kitchen scares me.'],
    ['B Daniel', 'My plan was to teach English in a village school in Nepal for three months. After a week I realised I had been far too optimistic: the pupils were polite, but my lessons were a mess. Fortunately, a local teacher let me observe her classes, and things slowly got better. In the end, I stayed twice as long as I had intended.'],
    ['C Petra', 'I spent two weeks helping to restore an old stone bridge in Wales. To be honest, I had expected more time to explore the area, and the constant rain didn’t help. Still, a retired craftsman taught me traditional building techniques, and that convinced me to apply for a degree in architecture.'],
    ['D Tom', 'Everyone assumes volunteering is free, but after paying for flights, insurance and the programme fee, I had spent all my savings. I don’t regret it: working at an animal shelter in Costa Rica taught me to make quick decisions when something went wrong. I just wish the organisers had been more open about the costs beforehand.'],
  ],
  opcije: ABC(4),
  stavke: S(
    ['Which person chose what to study as a result of the experience?', 'C', '“that convinced me to apply for a degree in architecture”'],
    ['Which person stayed longer than planned?', 'B', '“twice as long as I had intended”'],
    ['Which person was influenced by a family member?', 'A', '“because my older sister wouldn’t stop talking about her own time there”'],
    ['Which person feels that important information was missing?', 'D', '“I just wish the organisers had been more open about the costs beforehand”'],
    ['Which person was not very good at the job at first?', 'B', '“my lessons were a mess”'],
    ['Which person had less free time than expected?', 'C', '“I had expected more time to explore the area”'],
    ['Which person became more confident about an everyday skill?', 'A', '“now nothing in a kitchen scares me”'],
    ['Which person learned to react fast to problems?', 'D', '“make quick decisions when something went wrong”'],
  ),
})

export const V_UMETANJE = vjezba({
  naslov: 'Umetanje rečenica — kao u trećoj skupini čitanja',
  uputa: 'Iz teksta je izvađeno šest rečenica. Za svaku prazninu odaberi rečenicu (A–H). Dvije su rečenice viška.',
  tekst: `<p>On the first Saturday of every month, the community hall in our town fills with broken lamps, silent radios and jeans with holes in them. Nobody here is throwing anything away. <b>(1)</b> The idea is simple: visitors bring a faulty item, and volunteers show them how to mend it.</p>
<p>Retired electrician Paul Webb has been helping since the beginning. At first, he expected to do all the work himself. <b>(2)</b> “They sit next to me, hold the screwdriver and ask questions,” he says. “That’s the whole point.”</p>
<p>Not every repair is successful. <b>(3)</b> In such cases, volunteers remove any useful parts and keep them for future repairs.</p>
<p>The organisers keep a careful record of everything that comes through the door. <b>(4)</b> These figures help them to persuade the local council to continue its support.</p>
<p>There are social benefits, too. Many older visitors live alone, and the event gives them a reason to leave the house. <b>(5)</b> Some of these friendships have lasted for years.</p>
<p>Critics point out that a few hundred mended toasters will not save the planet, and the volunteers do not disagree. <b>(6)</b> If people learn that things can be fixed, they may think twice before buying something new.</p>`,
  ponudeno: [
    ['A', 'Last year alone, they repaired more than six hundred objects.'],
    ['B', 'This is why the hall had to be closed for several months.'],
    ['C', 'Their aim, they explain, is to change habits rather than statistics.'],
    ['D', 'However, he soon discovered that most visitors wanted to learn.'],
    ['E', 'While they wait for their turn, strangers start talking over coffee and cake.'],
    ['F', 'Instead, people queue patiently, hoping to give their belongings a second life.'],
    ['G', 'Unfortunately, new tools are becoming more expensive every year.'],
    ['H', 'About a third of the items turn out to be beyond saving.'],
  ],
  opcije: ABC(8),
  stavke: S(
    ['Praznina 1:', 'F', '“Instead” se nastavlja na “Nobody here is throwing anything away”.'],
    ['Praznina 2:', 'D', '“However” uvodi suprotnost s “he expected to do all the work himself”, a “They sit next to me” odnosi se na “visitors”.'],
    ['Praznina 3:', 'H', '“beyond saving” parafrazira neuspješne popravke, a “In such cases” upućuje na njih.'],
    ['Praznina 4:', 'A', '“These figures” traži brojku u prethodnoj rečenici: “more than six hundred objects”.'],
    ['Praznina 5:', 'E', '“these friendships” nastavlja se na “strangers start talking”.'],
    ['Praznina 6:', 'C', '“Their aim” odnosi se na “the volunteers”, a iduća rečenica objašnjava promjenu navika.'],
  ),
})

export const V_ODNOSNE = `<div id="sec-relative" class="sec-label" style="margin-top:36px">// relative clauses — who, which, whose, where</div>
<p class="prose">Odnosnom rečenicom opisuješ imenicu bez nove rečenice. U dopunjavanju teksta često biraš upravo između ovih riječi, a u eseju njima pokazuješ složenije strukture.</p>
<div class="callout callout-info"><div class="callout-icon">📌</div><div class="callout-body"><div class="callout-title">Pravila</div><div class="callout-text">
<b>who</b> = osoba · <b>which</b> = stvar ili životinja · <b>whose</b> + imenica = čiji · <b>where</b> = mjesto (+ puna rečenica)<br>
<b>Definirajuća</b> (bez zareza, nužna za značenje): The student <b>who/that</b> won the prize is my cousin.<br>
<b>Nedefinirajuća</b> (sa zarezima, dodatna informacija): My cousin, <b>who</b> won the prize, is seventeen. Ovdje nikad ne ide <b>that</b>.<br>
Zamjenicu možeš ispustiti kad je objekt: The book (<b>that</b>) I bought is great.<br>
<b>which</b> iza zareza može se odnositi na cijelu rečenicu: He passed, <b>which</b> surprised us all.</div></div></div>` + vjezba({
  naslov: 'Vježba: odnosne zamjenice',
  uputa: 'Odaberi riječ koja nedostaje.',
  opcije: ['who', 'which', 'whose', 'where'],
  stavke: S(
    ['The woman ___ lives next door is a surgeon.', 'who', 'Osoba kao subjekt.'],
    ['This is the café ___ we first met.', 'where', 'Mjesto + puna rečenica (we first met).'],
    ['My brother, ___ car broke down, arrived two hours late.', 'whose', 'Čiji auto: whose + imenica.'],
    ['The film, ___ won three awards, was shot in Zagreb.', 'which', 'Stvar, iza zareza. That ovdje nije moguće.'],
    ['The students ___ projects were chosen will present them tomorrow.', 'whose', 'Čiji projekti: whose + imenica.'],
    ['I have lost the book ___ you lent me.', 'which', 'Stvar kao objekt. Moguće je i that ili bez zamjenice.'],
    ['He failed his driving test, ___ surprised everyone.', 'which', 'Odnosi se na cijelu prethodnu rečenicu.'],
    ['My aunt, ___ has lived in Canada for years, is visiting us.', 'who', 'Osoba, nedefinirajuća rečenica.'],
  ),
})

const rijeciZaKnjiznicu = [
  ['A', 'across'], ['B', 'access'], ['C', 'although'], ['D', 'borrow'], ['E', 'chance'], ['F', 'despite'],
  ['G', 'instead'], ['H', 'lends'], ['I', 'lend'], ['J', 'notice'], ['K', 'rather'], ['L', 'unless'], ['M', 'waiting'],
]

export const V_PONUDENE_RIJECI = vjezba({
  naslov: 'Dopunjavanje ponuđenim riječima — skupina 5',
  uputa: 'Za svaku od osam praznina odaberi slovo A–M. Pet riječi je viška.',
  tekst: `<p>Not everyone has <b>(1)</b> to the tools they need for small repairs. That is why a community centre has opened a library that <b>(2)</b> equipment rather than books. Residents can <b>(3)</b> a drill or a sewing machine from the centre for up to a week. <b>(4)</b> paying for tools they might use only once, they pay a small annual fee.</p>
<p>The centre also offers workshops <b>(5)</b> many users already know how to do basic repairs. Classes give new members a <b>(6)</b> to learn safely. Organisers have put up posters <b>(7)</b> the neighbourhood to reach more people. Members can reserve a tool online <b>(8)</b> it is already booked for the dates they need.</p>`,
  ponudeno: rijeciZaKnjiznicu,
  opcije: rijeciZaKnjiznicu.map(([slovo]) => slovo),
  stavke: S(
    ['Praznina 1:', 'B', 'Have access to je ustaljeni izraz za imati pristup.'],
    ['Praznina 2:', 'H', 'Library je u jednini, a lends znači posuđuje drugima.'],
    ['Praznina 3:', 'D', 'Stanovnici uzimaju opremu na posudbu, pa treba borrow.'],
    ['Praznina 4:', 'G', 'Instead of paying znači umjesto da plate.'],
    ['Praznina 5:', 'C', 'Although uvodi punu rečenicu s kontrastom.'],
    ['Praznina 6:', 'E', 'A chance to learn znači prilika za učenje.'],
    ['Praznina 7:', 'A', 'Across the neighbourhood znači diljem susjedstva.'],
    ['Praznina 8:', 'L', 'Unless znači osim ako i uvodi uvjet za rezervaciju.'],
  ),
})

// ─── Niža razina ─────────────────────────────────────────────────────────────
export const N_ISPITNI_FORMAT = `<div class="sec-label">// vježbe u formatu ispita</div>
<p class="prose">Čitanje na osnovnoj razini ima 6 skupina po 5 zadataka. Ovdje vježbaš tri tipa kojih nema u ostatku poglavlja: povezivanje, umetanje dijelova rečenica i dopunjavanje ponuđenim riječima.</p>` + vjezba({
  naslov: 'Povezivanje — skupina 1',
  uputa: 'Za svaku osobu odaberi obavijest (A–G) koja joj odgovara. Dvije su obavijesti viška.',
  ponudeno: [
    ['A', 'CITY POOL. Swimming lessons for teenagers and adults, Monday to Friday, 6–8 p.m.'],
    ['B', 'SPORTS CENTRE. Swimming courses on Saturday and Sunday mornings. All levels.'],
    ['C', 'BOOK CORNER. Bring three old books and take one home for free.'],
    ['D', 'CAFÉ LUNA. Part-time staff needed for July and August. No experience necessary.'],
    ['E', 'RESTAURANT RIVA is looking for an experienced chef. Full-time job.'],
    ['F', 'LOST: small black dog with a red collar. Please call 555 0123. Reward!'],
    ['G', 'ANIMAL SHELTER. We need volunteers to walk our dogs after school.'],
  ],
  opcije: ABC(7),
  stavke: S(
    ['Ivan wants to improve his swimming, but he is only free at weekends.', 'B', 'Weekends = Saturday and Sunday. A je samo radnim danom.'],
    ['Sara is a student and she is looking for her first summer job.', 'D', 'First job = no experience necessary. E traži iskusnog kuhara.'],
    ['Luka loves animals and would like to help in his free time.', 'G', 'Help in his free time = volunteers.'],
    ['Ana has read all her novels and doesn’t want to spend money on new ones.', 'C', 'Doesn’t want to spend money = for free.'],
    ['Petra has just found a dog in the park and wants to find its owner.', 'F', 'Vlasnik traži izgubljenog psa.'],
  ),
}) + vjezba({
  naslov: 'Umetanje dijelova rečenica — skupina 4',
  uputa: 'Za svaku prazninu odaberi dio rečenice (A–G). Dva su dijela viška.',
  tekst: `<p>Last summer I worked in a small bakery. On my first day I had to get up at three in the morning, <b>(1)</b>. My boss, Mr Horvat, was friendly, <b>(2)</b>. He showed me how to make bread rolls, <b>(3)</b>. By Friday I was so tired <b>(4)</b>. At the end of the summer I bought a bike with the money <b>(5)</b>.</p>`,
  ponudeno: [
    ['A', 'although mine looked more like stones at first'],
    ['B', 'I had earned'],
    ['C', 'because the bakery was closed'],
    ['D', 'which was hard because I usually sleep until nine'],
    ['E', 'who wanted to buy it'],
    ['F', 'that I fell asleep on the bus home'],
    ['G', 'but he was very strict about cleaning'],
  ],
  opcije: ABC(7),
  stavke: S(
    ['Praznina 1:', 'D', '“which” se odnosi na ustajanje u tri ujutro.'],
    ['Praznina 2:', 'G', '“but” uvodi suprotnost: friendly – strict.'],
    ['Praznina 3:', 'A', '“mine” = my bread rolls.'],
    ['Praznina 4:', 'F', 'so tired that... = toliko umoran da...'],
    ['Praznina 5:', 'B', 'the money (that) I had earned = novac koji sam zaradio.'],
  ),
}) + vjezba({
  naslov: 'Dopunjavanje ponuđenim riječima — skupina 6',
  uputa: 'Za svaku prazninu odaberi jednu riječ. Tri su riječi viška.',
  tekst: `<p>Our school has started a recycling project. <b>(1)</b> Monday, two students collect paper from all the classrooms. They put it in a large box <b>(2)</b> stands next to the entrance. So far, we have <b>(3)</b> more than 200 kilos. We use the money to pay <b>(4)</b> new books for the library. If everyone helps, we <b>(5)</b> reach our goal by June.</p>`,
  opcije: ['collect', 'collected', 'every', 'for', 'since', 'which', 'who', 'will'],
  stavke: S(
    ['Praznina 1:', 'every', 'Every Monday = svakog ponedjeljka.'],
    ['Praznina 2:', 'which', 'Odnosna zamjenica za stvar (box).'],
    ['Praznina 3:', 'collected', 'have + past participle; “so far” traži Present Perfect.'],
    ['Praznina 4:', 'for', 'pay for something = platiti nešto.'],
    ['Praznina 5:', 'will', 'Conditional 1: if + Present Simple → will.'],
  ),
})

export const N_TVORBA = `<div class="sec-label">// tvorba riječi — prefiksi i sufiksi</div>
<p class="prose">Tvorba riječi je u popisu struktura za osnovnu razinu. Pomaže ti pogoditi značenje nepoznate riječi i odabrati pravi oblik u tekstu.</p>
<div class="callout callout-tip"><div class="callout-body"><div class="callout-text" style="font-size:13.5px;line-height:1.9">
<b>Imenice:</b> -er/-or/-ist (teacher, actor, artist) · -ness (kindness) · -ment (improvement) · -ion (discussion)<br>
<b>Pridjevi:</b> -ful / -less (helpful, careless) · -y (rainy) · -ous (dangerous) · -able (comfortable)<br>
<b>Prilozi:</b> pridjev + -ly (slowly, carefully) · iznimke: good → well, fast → fast, hard → hard<br>
<b>Suprotno značenje:</b> un- (unhappy) · im- (impossible) · in- (incorrect) · dis- (dislike)<br>
<b>Složenice:</b> toothbrush, homework, bus stop</div></div></div>` + vjezba({
  naslov: 'Vježba: upiši pravi oblik',
  uputa: 'Upiši oblik riječi iz zagrade koji odgovara rečenici.',
  stavke: S(
    ['She is loved by everyone for her ___ . (KIND)', 'kindness', 'Iza her treba imenica: kind + -ness.'],
    ['The museum is closed on Mondays, ___ , so we have to come back tomorrow. (FORTUNATE)', 'unfortunately', 'Prilog negativnog značenja: un- + fortunate + -ly.'],
    ['He drives very ___ when his children are in the car. (CAREFUL)', 'carefully', 'Uz glagol treba prilog: careful + -ly.'],
    ['It’s ___ to finish this in five minutes! We need an hour. (POSSIBLE)', 'impossible', 'Suprotno značenje ispred p: im-.'],
    ['My uncle is an ___ . He paints portraits. (ART)', 'artist', 'Osoba: art + -ist.'],
    ['Thank you for your ___ advice. It solved my problem. (HELP)', 'helpful', 'Ispred imenice treba pridjev: help + -ful.'],
    ['We had a long ___ about the school trip. (DISCUSS)', 'discussion', 'Iza pridjeva long treba imenica: discuss + -ion.'],
    ['I was ___ with my mark, so I decided to study more. (HAPPY)', 'unhappy', 'Smisao je negativan: un- + happy.'],
  ),
})

export const N_PAST_PERFECT = `<div class="sec-label">// past perfect — had + past participle</div>
<p class="prose">Past Perfect koristiš za radnju koja se dogodila <b>prije</b> druge prošle radnje: When we arrived, the film <b>had started</b>. (Film je počeo prije našeg dolaska.) Isti oblik dobivaš i u neupravnom govoru: “I have finished.” → He said he <b>had finished</b>.</p>` + vjezba({
  naslov: 'Vježba: Past Perfect ili drugo vrijeme?',
  uputa: 'Odaberi točan oblik.',
  stavke: S(
    ['She was sad because she ___ her phone the day before.', 'had lost', 'Gubitak se dogodio prije nego što je bila tužna.', ['has lost', 'had lost', 'loses']],
    ['When we got to the cinema, the film ___ , so we missed the beginning.', 'had already started', 'Film je počeo prije dolaska.', ['has already started', 'had already started', 'already starts']],
    ['When the bell rang, everyone ___ up and left.', 'stood', 'Radnje slijede jedna za drugom → Past Simple.', ['stood', 'had stood', 'has stood']],
    ['I ___ sushi before I went to Japan.', 'had never eaten', 'Iskustvo prije prošlog događaja.', ['have never eaten', 'had never eaten', 'never eat']],
    ['He told me he ___ the book twice.', 'had read', 'Neupravni govor: have read → had read.', ['has read', 'had read', 'reads']],
  ),
})

export const N_PRIDJEVI = `<div class="sec-label">// pridjevi i odnosne rečenice</div>
<div class="callout callout-tip"><div class="callout-body"><div class="callout-text" style="font-size:13.5px;line-height:1.9">
<b>-ed / -ing:</b> I am bor<b>ed</b> (kako se osjećam) · The film is bor<b>ing</b> (kakav je film)<br>
<b>Red pridjeva:</b> mišljenje → veličina → starost → boja → podrijetlo → materijal: a <b>beautiful small old brown Italian leather</b> bag<br>
<b>Posvojni pridjevi i zamjenice:</b> my/your/his/her/our/their + imenica · mine/yours/his/hers/ours/theirs bez imenice<br>
<b>Odnosne rečenice:</b> <b>who</b> (osoba) · <b>which</b> (stvar) · <b>where</b> (mjesto) · <b>whose</b> (čiji). Who i which bez zareza možeš zamijeniti s <b>that</b>.</div></div></div>` + vjezba({
  naslov: 'Vježba: pridjevi i odnosne zamjenice',
  uputa: 'Odaberi točan odgovor.',
  stavke: S(
    ['The lesson was so ___ that I almost fell asleep.', 'boring', 'Opisuje lekciju → -ing.', ['bored', 'boring']],
    ['We were really ___ when we heard the news.', 'surprised', 'Opisuje osjećaj → -ed.', ['surprised', 'surprising']],
    ['She has got a ___ bag.', 'beautiful small black', 'Mišljenje → veličina → boja.', ['black small beautiful', 'beautiful small black', 'small beautiful black']],
    ['They live in a ___ house near the sea.', 'lovely old stone', 'Mišljenje → starost → materijal.', ['stone old lovely', 'old lovely stone', 'lovely old stone']],
    ['This isn’t my jacket. It’s ___ .', 'hers', 'Bez imenice iza → posvojna zamjenica.', ['her', 'hers']],
    ['The boy ___ sits next to me is from Split.', 'who', 'Osoba.', ['who', 'which', 'where']],
    ['This is the school ___ I learned to read.', 'where', 'Mjesto + puna rečenica.', ['who', 'which', 'where']],
    ['The phone ___ I bought last week doesn’t work.', 'which', 'Stvar. Moguće je i that.', ['who', 'which', 'where']],
  ),
})
