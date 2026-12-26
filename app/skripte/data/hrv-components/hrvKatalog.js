// NCVVO, HRV-2027, tablice na stranicama 15, 16 i 22.
// Šifre ostaju stabilne radi postojećih poveznica i napretka učenika.
export const katalogUrl = 'https://www.ncvvo.hr/wp-content/uploads/2026/09/HRV-2027.pdf'
export const prviIspit = '2027-06-16T09:00:00+02:00'
export const esejIspit = '2027-06-17T09:00:00+02:00'
export const izborEseja = ['d09', 'd07', 'd11', 'd18', 'd03', 'd20']

export const lektira = {
  d01:{djelo:'Antigona',autor:'Sofoklo'},
  d02:{djelo:'Izbor iz poezije (Kanconijer)',autor:'Francesco Petrarca'},
  d03:{djelo:'Hamlet',autor:'William Shakespeare'},
  d04:{djelo:'Život je san',autor:'Pedro Calderón de la Barca'},
  d06:{djelo:'Patnje mladoga Werthera',autor:'J. W. Goethe'},
  d07:{djelo:'Zločin i kazna',autor:'Fjodor Dostojevski'},
  d08:{djelo:'Preobražaj',autor:'Franz Kafka'},
  d09:{djelo:'Stranac',autor:'Albert Camus'},
  d10:{djelo:'Izbor iz poezije (Cvjetovi zla)',autor:'Charles Baudelaire'},
  d11:{djelo:'Novela od Stanca',autor:'Marin Držić'},
  d13:{djelo:'Dubravka',autor:'Ivan Gundulić'},
  d14:{djelo:'Smrt Smail-age Čengića',autor:'Ivan Mažuranić'},
  d15:{djelo:'Prijan Lovro',autor:'August Šenoa'},
  d16:{djelo:'Posljednji Stipančići',autor:'Vjenceslav Novak'},
  d17:{djelo:'Izbor iz poezije',autor:'Silvije Strahimir Kranjčević'},
  d18:{djelo:'Camao, Cvijet sa raskršća, Kip domovine leta 188*',autor:'Antun Gustav Matoš'},
  d19:{djelo:'Izbor iz poezije',autor:'Vladimir Nazor'},
  d20:{djelo:'Izbor iz poezije',autor:'Antun Branko Šimić'},
  d21:{djelo:'Gospoda Glembajevi',autor:'Miroslav Krleža'},
  d22:{djelo:'Kiklop',autor:'Ranko Marinković'},
  d23:{djelo:'Izbor iz poezije',autor:'Tin Ujević'},
};

export function simulatorUrl({djelo, autor}) {
  return '/discere/hrvatski/simulator?lektira=' + encodeURIComponent(djelo) + '&autor=' + encodeURIComponent(autor)
}

const nazivi = {
  d02: 'Petrarca · izbor', d06: 'Goethe · Werther', d10: 'Baudelaire · izbor',
  d17: 'Kranjčević · poezija', d18: 'Matoš · novele', d19: 'Nazor · poezija',
  d20: 'Šimić · poezija', d23: 'Ujević · poezija',
}

// Statički HTML za predloške poglavlja. Nema korisničkog unosa.
export const lektiraHtml = Object.entries(lektira).map(([code, work]) => {
  const star = izborEseja.includes(code) ? ' data-star="2027" aria-description="Djelo za esej 2026./2027."' : ''
  const label = nazivi[code] || work.autor.split(' ').pop() + ' · ' + work.djelo
  return '<a class="sb-item sb-d" data-code="' + code + '"' + star +
    ' href="' + simulatorUrl(work).replaceAll('&', '&amp;') + '" target="_blank" rel="noopener noreferrer">' +
    '<span class="sb-dot"></span>' + code.toUpperCase() + ' · ' + label + '</a>'
}).join('\n')
