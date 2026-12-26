/**
 * Sheme po poglavljima (slug → popis). Preuzete su i provjerene sheme iz starih
 * skripti: ustroji vlasti, odnosi, uzroci i posljedice te usporedbe. Vremenske
 * osi nisu prenesene jer ih poglavlja već imaju, a skice karata jer nisu točne.
 */
export const SHEME = {
  'stara-grcka': [
    { title: 'Atenska demokracija (5. st. pr. Kr.)', columns: [
      ['Skupština (eklezija)', ['svi punoljetni muški građani', 'glasa o zakonima, ratu i miru']],
      ['Vijeće petstotine (bule)', ['članovi izabrani ždrijebom', 'priprema prijedloge za skupštinu']],
      ['Narodni sud (helieja)', ['porotnici izabrani ždrijebom', 'sudi građanima']],
      ['Stratezi i arhonti', ['10 stratega bira skupština; vode vojsku', '9 arhonata obavlja upravne i vjerske dužnosti']],
    ], note: 'Žene, robovi i stranci (meteci) nisu imali politička prava.' },
    { title: 'Ustroj Sparte', columns: [
      ['Dva kralja', ['nasljedna čast', 'zapovijedaju vojskom']],
      ['Vijeće staraca (geruzija)', ['28 staraca i oba kralja', 'priprema zakone i sudi']],
      ['Skupština (apela)', ['punopravni Spartanci', 'prihvaća ili odbija prijedloge']],
      ['Pet efora', ['biraju se na godinu dana', 'nadziru kraljeve i provedbu zakona']],
    ], note: 'Heloti (porobljeno stanovništvo) i perijeci (slobodni, bez političkih prava) nisu sudjelovali u vlasti.' },
  ],
  'stari-rim': [
    { title: 'Vlast u Rimskoj Republici', columns: [
      ['Konzuli', ['dvojica, na godinu dana', 'vode državu i vojsku', 'svaki može spriječiti odluku drugoga']],
      ['Senat', ['bivši visoki dužnosnici', 'savjetuje, nadzire financije i vanjsku politiku']],
      ['Narodne skupštine', ['biraju dužnosnike', 'glasaju o zakonima']],
      ['Pučki tribuni', ['štite plebejce', 'imaju pravo veta']],
    ] },
  ],
  'rani-srednji-vijek': [
    { title: 'Feudalno društvo (pojednostavnjeno)', levels: [
      ['Kralj', 'dodjeljuje posjede najvišim velikašima'],
      ['Velikaši i visoko svećenstvo', 'upravljaju velikim posjedima i daju dio dalje'],
      ['Vitezovi', 'vojna služba za posjed (leno)'],
      ['Seljaci i kmetovi', 'obrađuju zemlju, daju rad i dio uroda'],
    ] },
    { title: 'Odnos seniora i vazala', columns: [
      ['Senior daje', ['posjed (leno)', 'zaštitu']],
      ['Vazal duguje', ['vjernost', 'vojnu službu', 'savjet i pomoć']],
    ], note: 'Odnos se sklapao prisegom na vjernost i obvezivao je obje strane.' },
  ],
  'razvijeni-i-kasni-srednji-vijek': [
    { title: 'Crna smrt: od uzroka do posljedica', steps: [
      ['Okolnosti', 'trgovački putovi povezuju Aziju i Europu; gradovi su napučeni, a stanovništvo oslabljeno gladima početkom 14. st.'],
      ['Pandemija 1347. – 1351.', 'kuga (bakterija Yersinia pestis) usmrtila je približno trećinu stanovništva Europe ili više'],
      ['Gospodarske posljedice', 'manjak radne snage, rast nadnica i slabljenje kmetstva; bune seljaka'],
      ['Društvene i vjerske posljedice', 'progoni Židova, pokreti bičevalaca i kritika Crkve'],
    ] },
  ],
  'revolucije-i-napoleon': [
    { title: 'Staleško društvo u Francuskoj 1789.', columns: [
      ['Prvi stalež: svećenstvo', ['malen dio stanovništva', 'porezne povlastice']],
      ['Drugi stalež: plemstvo', ['malen dio stanovništva', 'porezne povlastice i visoke službe']],
      ['Treći stalež: svi ostali', ['golema većina: seljaci, građani, radnici', 'nose glavninu poreza', 'traži glasanje po glavama']],
    ] },
  ],
  'prvi-svjetski-rat': [
    { title: 'Dugoročni uzroci rata', columns: [
      ['Militarizam', ['utrka u naoružanju, osobito mornaričkom']],
      ['Savezi', ['Trojni savez i Trojna antanta podijelili su sile u dva tabora']],
      ['Imperijalizam', ['suparništvo oko kolonija i tržišta']],
      ['Nacionalizam', ['napetosti na Balkanu i u višenacionalnim carstvima']],
    ], note: 'Neposredni povod bio je atentat u Sarajevu 28. lipnja 1914.' },
    { title: 'Mirovna konferencija u Parizu 1919.: dva pogleda', columns: [
      ['Wilson (SAD)', ['14 točaka', 'samoodređenje naroda', 'Liga naroda']],
      ['Clemenceau (Francuska)', ['sigurnost Francuske', 'oslabiti Njemačku', 'visoke ratne odštete']],
    ], note: 'Versailleski ugovor s Njemačkom potpisan je 28. lipnja 1919.' },
  ],
  'meduratno-razdoblje': [
    { title: 'Od Versaillesa do Hitlerove diktature', steps: [
      ['1919. Versailleski ugovor', 'gubitak područja, ograničena vojska i odštete'],
      ['1923. Kriza Weimarske Republike', 'hiperinflacija i neuspjeli nacistički puč u Münchenu'],
      ['1929. Velika gospodarska kriza', 'masovna nezaposlenost jača krajnje stranke'],
      ['1932. Nacisti najjača stranka', 'na izborima za Reichstag'],
      ['1933. Hitler kancelar', 'imenovan 30. siječnja; Zakonom o punomoćima od ožujka vlada bez parlamenta'],
    ] },
    { title: 'Usporedba triju totalitarnih poredaka', columns: [
      ['Fašizam (Italija)', ['Mussolini na vlasti od 1922.', 'kult države i vođe', 'korporativno gospodarstvo']],
      ['Nacizam (Njemačka)', ['Hitler na vlasti od 1933.', 'rasizam i antisemitizam', 'težnja za „životnim prostorom”']],
      ['Staljinizam (SSSR)', ['Staljin od kraja 1920-ih', 'kolektivizacija i petogodišnji planovi', 'čistke i logori']],
    ], note: 'Zajedničko: jedna stranka, kult vođe, propaganda, cenzura i teror nad protivnicima.' },
  ],
  'hrvatska-u-drugom-svjetskom-ratu': [
    { title: 'NDH i partizanski pokret', columns: [
      ['Nezavisna Država Hrvatska', ['proglašena 10. travnja 1941.', 'ustaški režim Ante Pavelića uz potporu Njemačke i Italije', 'rasni zakoni, logori i genocidna politika prema Srbima, Židovima i Romima']],
      ['Narodnooslobodilački pokret', ['vodi ga KPJ s Josipom Brozom Titom', 'oružani otpor od 1941.', 'ZAVNOH od 1943.: federalna Hrvatska u novoj Jugoslaviji']],
    ] },
  ],
  'izvori-karte-karikature': [
    { title: 'Četiri pitanja za svaki izvor', steps: [
      ['Tko?', 'autor i kome se obraća'],
      ['Kada?', 'vrijeme nastanka i povijesni kontekst'],
      ['Zašto?', 'svrha: obavijestiti, uvjeriti, opravdati ili ismijati'],
      ['Što?', 'poruka i podatci koje možeš izravno pročitati'],
    ] },
  ],
}
