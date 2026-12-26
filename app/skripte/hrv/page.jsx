'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { katalogUrl, prviIspit, izborEseja, lektira, simulatorUrl } from '../data/hrv-components/hrvKatalog';
import { esejDjela2027 } from '../data/hrv-components/esejDjela2027';
import { useRouter } from 'next/navigation';
import { CHAPTER_LIST } from '@/app/skripte/data/hrv-components/chapters';

const GROUPS = [
  { id: 'svjetska', title: 'Svjetska književnost', subtitle: 'Antika · srednji vijek · novi vijek · 20. st.', range: [1, 10], eye: 'I' },
  { id: 'hrvatska', title: 'Hrvatska književnost', subtitle: 'Renesansa · barok · romantizam · realizam · moderna', range: [11, 16], eye: 'II' },
  { id: 'stilistika', title: 'Stilistika i versifikacija', subtitle: 'Tropi · figure · vrste stiha · strofa', range: [17, 18], eye: 'III' },
  { id: 'jezik', title: 'Jezikoslovlje', subtitle: 'Fonetika · morfologija · sintaksa · leksikologija', range: [19, 24], eye: 'IV' },
  { id: 'pisanje', title: 'Pravopis i pisanje', subtitle: 'Pravopis · interpunkcija · školski esej · sažetak', range: [25, 28], eye: 'V' },
  { id: 'citanje', title: 'Djela i čitanje s razumijevanjem', subtitle: 'Matoš · Šimić · čitanje s dokazima', range: [29, 32], eye: 'VI' },
];

const CHAPTER_META = {
  h29:{"short": "Matoš · tri novele", "sub": "Camao, Cvijet sa raskršća i Kip domovine leta 188*"},
  h30:{"short": "Šimić · izbor iz poezije", "sub": "Slobodni stih, motivi i pjesničke slike"},
  h31:{"short": "Čitanje neknjiževnih tekstova", "sub": "Tablice, usporedba izvora i vjerodostojnost"},
  h32:{"short": "Nepoznati književni ulomak", "sub": "Pripovjedač, motivi i zaključivanje"},

  h01:{short:'Antika',sub:'Homer · Sofoklo · Biblija · Vergilije'},
  h02:{short:'Srednji vijek',sub:'Bašćanska ploča · glagoljica'},
  h03:{short:'Renesansa',sub:'Petrarca · Shakespeare · Cervantes'},
  h04:{short:'Barok i klasicizam',sub:'Calderón · Molière · Racine'},
  h05:{short:'Prosvjetiteljstvo',sub:'Goethe · Schiller · Rousseau'},
  h06:{short:'Romantizam',sub:'Puškin · Heine · Hugo · Poe'},
  h07:{short:'Realizam',sub:'Dostojevski · Tolstoj · Flaubert'},
  h08:{short:'Moderna',sub:'Kafka · Joyce · Proust'},
  h09:{short:'Egzistencijalizam',sub:'Camus · Sartre · Beckett'},
  h10:{short:'Postmoderna',sub:'Eco · Borges · Pavličić'},
  h11:{short:'Stari hrv. pisci',sub:'Marulić · Hektorović · Lucić · Držić'},
  h12:{short:'Marulić · Judita',sub:'hrvatski renesansni ep'},
  h13:{short:'Gundulić · Dubravka',sub:'pastoralna alegorija slobode'},
  h14:{short:'Mažuranić · Smail-aga',sub:'romantizam i deseterac'},
  h15:{short:'Šenoa · Prijan Lovro',sub:'realistička novela'},
  h16:{short:'Krleža · Glembajevi',sub:'drama hrvatske građanske obitelji'},
  h17:{short:'Stilske figure',sub:'tropi · semantičke · sintaktičke'},
  h18:{short:'Versifikacija',sub:'tipovi stiha · strofa · rima'},
  h19:{short:'Fonetika i fonologija',sub:'glasovi · alternacije · naglasak'},
  h20:{short:'Morfologija',sub:'vrste riječi · oblici · tvorba'},
  h21:{short:'Sintaksa',sub:'rečenični članovi · vrste rečenica'},
  h22:{short:'Leksikologija',sub:'značenje · sinonimi · frazemi'},
  h23:{short:'Povijest jezika',sub:'razdoblja · pisma · standardizacija'},
  h24:{short:'Hrvatska narječja',sub:'štokavsko · čakavsko · kajkavsko'},
  h25:{short:'Pravopis',sub:'veliko/malo slovo · č/ć · ije/je'},
  h26:{short:'Interpunkcija',sub:'zarez · navodnici · crtica · točka'},
  h27:{short:'Školski esej',sub:'interpretacijski esej · najmanje 440 riječi · 160 min'},
  h28:{short:'Sažetak',sub:'200–250 riječi · 80 min · primjeri'},
};

function PripremaEseja() {
  return (
    <section aria-labelledby="izbor-eseja" className="hrv-izbor">
      <style>{`
        .hrv-izbor { margin: 0 0 36px; color: var(--t1); font-family: var(--serif); }
        .hrv-izbor h2 { font: 700 24px var(--display); margin: 0 0 8px; }
        .hrv-izbor p,.hrv-izbor li { color:var(--t2); line-height:1.6; margin:8px 0; }
        .hrv-izbor a { color:var(--gold); text-underline-offset:3px; }
        .hrv-izbor details { border-bottom:1px solid var(--bd-go, #89704466); }
        .hrv-izbor summary { cursor:pointer; padding:14px 0; display:flex; gap:12px; align-items:center; }
        .hrv-izbor summary::-webkit-details-marker { display:none; }
        .hrv-izbor summary::after { content:'+'; color:var(--gold); margin-left:auto; font-size:22px; }
        .hrv-izbor details[open] > summary::after { content:'−'; }
        .hrv-izbor summary:hover,.hrv-izbor summary:focus-visible { color:var(--gold); }
        .hrv-izbor small { color:var(--t3); font:12px var(--mono); display:block; margin-bottom:4px; }
        .hrv-izbor ol { padding-left:22px; }
        .hrv-izbor .hrv-odgovor { padding:0 12px 16px 0; }
        .hrv-izbor .hrv-izvori { display:flex; flex-wrap:wrap; gap:14px; margin-top:16px; }
      `}</style>
      <h2 id="izbor-eseja">Šest izbora za školski esej 2026./2027.</h2>
      <p>Test i sažetak pišeš 16. lipnja, a esej 17. lipnja 2027. Za esej imaš 160 minuta i trebaš napisati najmanje 440 riječi.</p>
      <p>Odaberi djelo i odgovori na pitanje jednom rečenicom. Zatim provjeri kako bi mogao potkrijepiti svoju tvrdnju.</p>
      {esejDjela2027.map(({ autor, djelo, pitanje, argumenti, zamka }, i) => (
        <details key={autor}>
          <summary><span><small>{autor}</small><strong>{djelo}</strong></span></summary>
          <div className="hrv-odgovor">
            <strong>{pitanje}</strong>
            <details>
              <summary>Dva moguća argumenta</summary>
              <ol>{argumenti.map(a => <li key={a}>{a}</li>)}</ol>
              <p><strong>Pripazi.</strong> {zamka}</p>
            </details>
            <div className="hrv-izvori">
              <Link href={simulatorUrl(lektira[izborEseja[i]])} prefetch={false}>Vježbaj u simulatoru →</Link>
            </div>
          </div>
        </details>
      ))}
      <div className="hrv-izvori">
        <Link href="/skripte/hrv/h27">Otvori pisanje eseja →</Link>
        <a href={katalogUrl + '#page=22'} target="_blank" rel="noopener noreferrer">NCVVO · popis djela</a>
      </div>
    </section>
  );
}

function calcDaysToMatura() {
  const target = new Date(prviIspit);
  const now = new Date();
  return Math.max(0, Math.ceil((target - now) / 86400000));
}

// ════════════════════════════════════════════════════
// EXIT INTENT MODAL
// ════════════════════════════════════════════════════
export default function HrvatskiIndexPage() {
  const router = useRouter();
  const [hovered, setHovered] = useState(null);
  const [liveCount, setLiveCount] = useState(1247);
  const [streak, setStreak] = useState(0);
  const [days, setDays] = useState(120);
  const [showBtt, setShowBtt] = useState(false);
  // Proactive prefetch — start compiling all chapters in background right away
  // so user gets instant navigation instead of waiting for Turbopack on first click
  useEffect(() => {
    const slugs = CHAPTER_LIST.map(c => c.slug);
    let i = 0;
    const next = () => {
      if (i >= slugs.length) return;
      router.prefetch(`/skripte/hrv/${slugs[i]}`);
      i++;
      setTimeout(next, 150);
    };
    // Start after 500ms so page itself renders first
    const t = setTimeout(next, 500);
    return () => clearTimeout(t);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Odbrojavanje i niz dana
  useEffect(() => {
    setDays(calcDaysToMatura());

    try {
      // Streak
      const today = new Date().toDateString();
      const last = localStorage.getItem('mt.hrv.lastVisit');
      let s = parseInt(localStorage.getItem('mt.hrv.streak') || '0', 10);
      if (last !== today) {
        const yesterday = new Date(Date.now() - 86400000).toDateString();
        if (last === yesterday) s += 1;
        else s = 1;
        localStorage.setItem('mt.hrv.lastVisit', today);
        localStorage.setItem('mt.hrv.streak', String(s));
      }
      setStreak(s);
    } catch (e) {}
  }, []);

  // Live counter
  useEffect(() => {
    const t = setInterval(() => {
      setLiveCount((n) => Math.max(800, n + Math.floor(Math.random() * 5) - 2));
    }, 8000);
    return () => clearInterval(t);
  }, []);

  // Back to top scroll detection
  useEffect(() => {
    const onScroll = () => setShowBtt(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const matIntensity = days <= 30 ? 'crit' : days <= 60 ? 'warn' : 'ok';

  return (
    <main style={{
      minHeight: '100vh', background: '#0F0605', color: '#F5E6D3',
      fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
      overflow: 'hidden',
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&family=Crimson+Text:ital,wght@0,400;0,600;1,400&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap');

        :root {
          --bg: #0F0605; --sur: #180A08; --ele: #20100D; --card: #2A1612; --hov: #351B16;
          --bd: rgba(220,50,47,.10); --bdm: rgba(220,50,47,.18); --bdl: rgba(220,50,47,.32);
          --bronze: #DC322F; --bronze-l: #FF5A54; --bronze-d: #8B1E1B;
          --bd-br: rgba(220,50,47,.28); --dim-br: rgba(220,50,47,.10);
          --gold: #E8C97A; --bd-go: rgba(232,201,122,.26); --dim-go: rgba(232,201,122,.09);
          --parchment: #D4B98C; --bd-pa: rgba(212,185,140,.22); --dim-pa: rgba(212,185,140,.08);
          --teal: #6B8E7F; --bd-t: rgba(107,142,127,.22); --dim-t: rgba(107,142,127,.09);
          --green: #6B9464; --bd-g: rgba(107,148,100,.22); --dim-g: rgba(107,148,100,.09);
          --t1: #F5E6D3; --t2: #B09684; --t3: #6B5A4E;
          --display: 'Cinzel', serif;
          --serif: 'Crimson Text', Georgia, serif;
          --mono: 'JetBrains Mono', monospace;
          --font: 'Plus Jakarta Sans', system-ui, sans-serif;
        }

        @keyframes orb-a {0%,100%{transform:translate(0,0)}50%{transform:translate(30px,-22px)}}
        @keyframes orb-b {0%,100%{transform:translate(0,0)}50%{transform:translate(-26px,18px)}}
        @keyframes hrv-up {from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
        @keyframes hrv-fade {from{opacity:0}to{opacity:1}}
        @keyframes hrv-shimmer {0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
        @keyframes pulse-dot {0%,100%{opacity:1;transform:scale(1)}50%{opacity:.4;transform:scale(.85)}}
        @keyframes pulse-ring {0%{transform:scale(.95);opacity:.7}100%{transform:scale(1.6);opacity:0}}
        @keyframes slide-in {from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
        @keyframes flame-flicker {0%,100%{transform:scale(1) rotate(-2deg);filter:brightness(1)}25%{transform:scale(1.05) rotate(2deg);filter:brightness(1.15)}50%{transform:scale(.97) rotate(-1deg);filter:brightness(.95)}75%{transform:scale(1.03) rotate(1deg);filter:brightness(1.1)}}
        @keyframes pro-glow {0%,100%{box-shadow:0 0 0 1px rgba(232,201,122,.18),0 12px 40px rgba(232,201,122,.06)}50%{box-shadow:0 0 0 1px rgba(232,201,122,.32),0 16px 60px rgba(232,201,122,.14),0 0 80px rgba(220,50,47,.06)}}
        @keyframes pro-glow-green {0%,100%{box-shadow:0 0 0 1px rgba(107,148,100,.2),0 12px 40px rgba(107,148,100,.06)}50%{box-shadow:0 0 0 1px rgba(107,148,100,.35),0 16px 60px rgba(107,148,100,.14)}}
        @keyframes ribbon-shimmer {0%{background-position:-200% center}100%{background-position:200% center}}
        @keyframes modal-fade {from{opacity:0}to{opacity:1}}
        @keyframes modal-pop {from{opacity:0;transform:scale(.94) translateY(20px)}to{opacity:1;transform:scale(1) translateY(0)}}

        .hrv-card {
          position: relative; display: block;
          padding: 18px 20px 16px;
          background: var(--card); border: 1px solid var(--bdm);
          border-radius: 12px; text-decoration: none; color: var(--t1);
          transition: background .2s, border-color .2s, transform .2s;
          overflow: hidden;
        }
        .hrv-card::before {
          content: ''; position: absolute;
          left: 0; top: 0; bottom: 0; width: 2px;
          background: linear-gradient(180deg, transparent, var(--bronze), transparent);
          opacity: .35; transition: opacity .25s;
        }
        .hrv-card:hover {
          background: var(--hov); border-color: var(--bdl);
          transform: translateY(-2px);
        }
        .hrv-card:hover::before { opacity: 1; }

        .sec-line { flex: 1; height: 1px; background: linear-gradient(90deg, transparent, var(--bdm), transparent); }
        .sec-badge {
          font-family: var(--display); font-size: 10px; font-weight: 600;
          letter-spacing: 3px; color: var(--bronze); text-transform: uppercase;
          padding: 6px 18px; border: 1px solid var(--bd-br);
          border-radius: 20px; background: var(--dim-br); white-space: nowrap;
        }

        .hchip {
          font-family: var(--mono); font-size: 9.5px;
          padding: 4px 11px; border-radius: 4px;
          border: 1px solid; letter-spacing: .5px; font-weight: 600;
        }
        .hchip.br { background: var(--dim-br); color: var(--bronze-l); border-color: var(--bd-br); }
        .hchip.go { background: var(--dim-go); color: var(--gold); border-color: var(--bd-go); }
        .hchip.pa { background: var(--dim-pa); color: var(--parchment); border-color: var(--bd-pa); }

        .sb-block {
          background: var(--card); border: 1px solid var(--bdm);
          border-radius: 14px; padding: 16px 18px;
          margin-bottom: 14px; position: relative; overflow: hidden;
        }
        .sb-eye {
          font-family: var(--display); font-size: 9px; font-weight: 600;
          letter-spacing: 2.5px; text-transform: uppercase;
          margin-bottom: 10px; display: flex; align-items: center; gap: 6px;
        }

        .live-pulse { position: relative; display: inline-flex; width: 8px; height: 8px; }
        .live-pulse-dot { width: 8px; height: 8px; border-radius: 50%; background: #6B9464; animation: pulse-dot 1.6s ease-in-out infinite; }
        .live-pulse-ring { position: absolute; inset: 0; border-radius: 50%; border: 1.5px solid #6B9464; animation: pulse-ring 1.6s ease-out infinite; }

        .pro-card {
          background: linear-gradient(160deg, rgba(232,201,122,.05), rgba(220,50,47,.03));
          border: 1px solid var(--bd-go); border-radius: 14px;
          padding: 18px 20px; margin-bottom: 14px;
          position: relative; overflow: hidden;
          animation: pro-glow 6s ease-in-out infinite;
        }
        .pro-card.green {
          background: linear-gradient(160deg, rgba(107,148,100,.05), rgba(107,148,100,.02));
          border-color: var(--bd-g);
          animation: pro-glow-green 6s ease-in-out infinite;
        }
        .pro-card::before {
          content: ''; position: absolute;
          top: 0; left: 0; right: 0; height: 2px;
          background: linear-gradient(90deg, transparent, var(--gold), var(--bronze), var(--gold), transparent);
          background-size: 200% 100%;
          animation: ribbon-shimmer 4s linear infinite;
        }
        .pro-card.green::before {
          background: linear-gradient(90deg, transparent, var(--green), var(--teal), var(--green), transparent);
          background-size: 200% 100%;
        }

        .layout-grid {
          display: grid; grid-template-columns: 1fr; gap: 0;
          max-width: 920px; margin: 0 auto; padding: 40px 28px 80px;
        }
        @media (min-width: 1100px) {
          .layout-grid {
            grid-template-columns: minmax(0, 1fr) 300px;
            gap: 32px; max-width: 1280px;
          }
        }

        .sidebar-col { display: none; }
        @media (min-width: 1100px) {
          .sidebar-col {
            display: block; position: sticky; top: 24px;
            align-self: start; max-height: calc(100vh - 48px);
            overflow-y: auto;
            scrollbar-width: thin; scrollbar-color: var(--bdm) transparent;
          }
          .sidebar-col::-webkit-scrollbar { width: 4px; }
          .sidebar-col::-webkit-scrollbar-thumb { background: var(--bdm); border-radius: 2px; }
        }

        @media (max-width: 720px) {
          .hrv-hero { padding: 28px 22px !important; }
          .hrv-hero-title { font-size: clamp(28px, 8vw, 38px) !important; }
        }
      `}</style>


      <div className="layout-grid">

        {/* BACK BUTTON */}
        <button
          type="button"
          onClick={() => window.history.back()}
          style={{
            gridColumn: '1 / -1',
            display: 'inline-flex', alignItems: 'center', gap: 6,
            marginBottom: -16, padding: 0,
            background: 'transparent', border: 'none',
            color: 'var(--t3)', fontSize: 12, fontWeight: 600,
            letterSpacing: '.5px', cursor: 'pointer',
            transition: 'color .15s', alignSelf: 'start',
          }}
          onMouseEnter={e => e.currentTarget.style.color = 'var(--t2)'}
          onMouseLeave={e => e.currentTarget.style.color = 'var(--t3)'}
        >
          ← Natrag na predmete
        </button>

        {/* MAIN COLUMN */}
        <div>
          {/* HERO */}
          <div className="hrv-hero" style={{
            marginBottom: 36, padding: '40px 44px',
            background: 'var(--card)', border: '1px solid var(--bdm)',
            borderRadius: 22, position: 'relative', overflow: 'hidden',
            animation: 'hrv-up .6s cubic-bezier(.16,1,.3,1) both',
          }}>
            <div style={{
              position: 'absolute', top: -80, right: -60,
              width: 360, height: 360,
              background: 'radial-gradient(circle, rgba(220,50,47,.07) 0%, transparent 65%)',
              borderRadius: '50%', pointerEvents: 'none',
              animation: 'orb-a 8s ease-in-out infinite',
            }} />
            <div style={{
              position: 'absolute', bottom: -60, left: '10%',
              width: 260, height: 260,
              background: 'radial-gradient(circle, rgba(232,201,122,.04) 0%, transparent 65%)',
              borderRadius: '50%', pointerEvents: 'none',
              animation: 'orb-b 10s ease-in-out infinite',
            }} />

            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--bronze)',
              letterSpacing: 3, marginBottom: 16, textTransform: 'uppercase',
              position: 'relative', zIndex: 1,
            }}>
              ✦ Maturiraj · Hrvatski jezik
            </div>

            <h1 className="hrv-hero-title" style={{
              fontFamily: 'var(--display)',
              fontSize: 'clamp(32px, 5vw, 48px)',
              fontWeight: 700, letterSpacing: '.5px', lineHeight: 1.12,
              margin: 0, marginBottom: 14, position: 'relative', zIndex: 1,
            }}>
              <span style={{ color: 'var(--t1)' }}>Hrvatski jezik · </span>
              <span style={{
                background: 'linear-gradient(120deg, #DC322F, #E8C97A, #D4B98C, #DC322F)',
                backgroundSize: '300% 100%',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                animation: 'hrv-shimmer 8s ease-in-out infinite',
                display: 'inline-block',
              }}>32 poglavlja</span>
            </h1>

            <p style={{
              fontFamily: 'var(--serif)', fontSize: 16, color: 'var(--t2)',
              margin: 0, marginBottom: 22, lineHeight: 1.75,
              fontStyle: 'italic', maxWidth: 600,
              position: 'relative', zIndex: 1,
            }}>
              Sveobuhvatne skripte za državnu maturu — od Homera i Antigone, preko Marulićeve Judite i Krležinih Glembajevih, do interpunkcije i sažetka.
            </p>

            <div style={{
              display: 'flex', gap: 8, flexWrap: 'wrap',
              position: 'relative', zIndex: 1,
            }}>
              <span className="hchip br">198 zadataka za vježbu</span>
              <span className="hchip go">📜 Književnost · jezik · pisanje</span>
              <span className="hchip pa">★ 32 poglavlja</span>
            </div>
          </div>

          <PripremaEseja />

          {/* GROUPS */}
          {GROUPS.map((group, gi) => {
            const chapters = CHAPTER_LIST.filter(
              (c) => c.number >= group.range[0] && c.number <= group.range[1]
            );

            return (
              <section
                key={group.id}
                style={{
                  marginBottom: 36,
                  animation: `hrv-up .55s cubic-bezier(.16,1,.3,1) ${0.1 + gi * 0.08}s both`,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, margin: '0 0 18px 0' }}>
                  <div className="sec-line" />
                  <div className="sec-badge">{group.eye} · {group.title}</div>
                  <div className="sec-line" />
                </div>

                <p style={{
                  fontFamily: 'var(--serif)', fontSize: 14, fontStyle: 'italic',
                  color: 'var(--t3)', textAlign: 'center',
                  margin: '0 0 18px 0', opacity: .9,
                }}>{group.subtitle}</p>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
                  gap: 10,
                }}>
                  {chapters.map((c, ci) => {
                    const meta = CHAPTER_META[c.slug] || { short: c.title, sub: '' };
                    const isHov = hovered === c.slug;
                    return (
                      <div key={c.slug} style={{display:'grid', gap:6}}>
                      <Link
                        href={`/skripte/hrv/${c.slug}`}
                        className="hrv-card"
                        onMouseEnter={() => { setHovered(c.slug); router.prefetch(`/skripte/hrv/${c.slug}`); }}
                        onMouseLeave={() => setHovered(null)}
                        style={{ animation: `hrv-fade .5s ease ${0.15 + gi * 0.08 + ci * 0.02}s both` }}
                      >
                        <div style={{
                          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                          marginBottom: 10,
                        }}>
                          <div style={{
                            fontFamily: 'var(--display)', fontSize: 11, fontWeight: 600,
                            letterSpacing: 2, color: 'var(--bronze)', textTransform: 'uppercase',
                          }}>{c.slug.toUpperCase()}</div>
                          <div style={{
                            width: 4, height: 4, borderRadius: '50%',
                            background: isHov ? 'var(--bronze)' : 'var(--bd-br)',
                            transition: 'background .2s',
                          }} />
                        </div>
                        <div style={{
                          fontFamily: 'var(--display)', fontSize: 15, fontWeight: 600,
                          color: 'var(--t1)', letterSpacing: '.3px', lineHeight: 1.25,
                          marginBottom: 6,
                        }}>{meta.short}</div>
                        <div style={{
                          fontFamily: 'var(--serif)', fontSize: 13, fontStyle: 'italic',
                          color: 'var(--t2)', lineHeight: 1.4, opacity: .85,
                        }}>{meta.sub}</div>
                        <div style={{
                          marginTop: 12, paddingTop: 10,
                          borderTop: '1px solid var(--bd)',
                          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                          fontFamily: 'var(--mono)', fontSize: 9.5,
                          color: 'var(--t3)', letterSpacing: '.5px',
                        }}>
                          <span>OTVORI SKRIPTU</span>
                          <span style={{
                            color: isHov ? 'var(--bronze)' : 'var(--t3)',
                            transition: 'color .2s, transform .2s',
                            transform: isHov ? 'translateX(3px)' : 'none',
                          }}>→</span>
                        </div>
                      </Link>
                      {c.number <= 28 && <Link prefetch={false} style={{color:'var(--gold)',fontSize:15,padding:'6px 10px'}} href={'/skripte/hrv/'+c.slug+'/vjezbe'}>Vježbe s rješenjima →</Link>}
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}

          <Link className="sb-block" href="/pro" style={{ display:'block', color:'var(--gold)', textDecoration:'none' }}>
            Skripte i službeni ispiti besplatni su uz račun. Standard uključuje objašnjenja i puno vježbanje.
            Pro dodaje AI profesora sa 150 poruka mjesečno. Usporedi planove →
          </Link>
          <div
            style={{
              marginTop: 56, paddingTop: 32, textAlign: 'center',
              animation: 'hrv-up .6s cubic-bezier(.16,1,.3,1) .8s both',
              cursor: 'default', userSelect: 'none',
            }}
          >
            <div style={{
              display: 'flex', alignItems: 'center', gap: 14,
              justifyContent: 'center', marginBottom: 20,
            }}>
              <div className="sec-line" style={{ maxWidth: 100 }} />
              <span style={{
                fontFamily: 'var(--display)', fontSize: 11, letterSpacing: 4,
                color: 'var(--bronze)', textTransform: 'uppercase',
              }}>FINIS</span>
              <div className="sec-line" style={{ maxWidth: 100 }} />
            </div>
            <p style={{
              fontFamily: 'var(--serif)', fontSize: 14, fontStyle: 'italic',
              color: 'var(--t3)', margin: 0, lineHeight: 1.7,
            }}>
              Spreman za pravu provjeru? Otvori <Link href="/discere/hrvatski" style={{
                color: 'var(--gold)', textDecoration: 'none',
                borderBottom: '1px dotted var(--bd-go)',
              }}>Discere</Link> i vježbaj na starim ispitima.
            </p>
          </div>
        </div>

        {/* SIDEBAR (DESKTOP ONLY) */}
        <aside className="sidebar-col">

          {/* 1. LIVE COUNTER */}
          <div className="sb-block" style={{ animation: 'hrv-up .6s cubic-bezier(.16,1,.3,1) .2s both' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
              <span className="live-pulse">
                <span className="live-pulse-ring" />
                <span className="live-pulse-dot" />
              </span>
              <span style={{
                fontFamily: 'var(--mono)', fontSize: 9, fontWeight: 700,
                color: 'var(--green)', letterSpacing: 2, textTransform: 'uppercase',
              }}>UŽIVO</span>
            </div>
            <div style={{
              fontFamily: 'var(--display)', fontSize: 28, fontWeight: 700,
              color: 'var(--t1)', lineHeight: 1, marginBottom: 4,
            }}>{liveCount.toLocaleString('hr')}</div>
            <div style={{
              fontFamily: 'var(--serif)', fontSize: 13, fontStyle: 'italic',
              color: 'var(--t2)', lineHeight: 1.4,
            }}>učenika upravo uči hrvatski</div>
          </div>

          {/* 2. COUNTDOWN */}
          <div className="sb-block" style={{
            borderColor: matIntensity === 'crit' ? 'var(--bdl)' : matIntensity === 'warn' ? 'var(--bd-br)' : 'var(--bdm)',
            background: matIntensity !== 'ok' ? 'linear-gradient(160deg, rgba(220,50,47,.04), var(--card))' : 'var(--card)',
            animation: 'hrv-up .6s cubic-bezier(.16,1,.3,1) .25s both',
          }}>
            <div className="sb-eye" style={{ color: matIntensity === 'crit' ? 'var(--bronze-l)' : 'var(--bronze)' }}>
              ⏳ Do mature
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 8 }}>
              <span style={{
                fontFamily: 'var(--display)', fontSize: 36, fontWeight: 700,
                color: matIntensity === 'crit' ? 'var(--bronze-l)' : 'var(--t1)',
                lineHeight: 1, letterSpacing: '-1px',
              }}>{days}</span>
              <span style={{
                fontFamily: 'var(--serif)', fontSize: 14, color: 'var(--t2)',
                fontStyle: 'italic',
              }}>{days === 1 ? 'dan' : 'dana'}</span>
            </div>
            <div style={{
              height: 4, background: 'var(--sur)', borderRadius: 2, overflow: 'hidden',
              marginBottom: 10,
            }}>
              <div style={{
                height: '100%',
                width: `${Math.max(2, 100 - (days / 365) * 100)}%`,
                background: matIntensity === 'crit'
                  ? 'linear-gradient(90deg, var(--bronze-d), var(--bronze))'
                  : 'linear-gradient(90deg, var(--bronze), var(--gold))',
                transition: 'width 1s ease',
              }} />
            </div>
            <div style={{
              fontFamily: 'var(--serif)', fontSize: 12, fontStyle: 'italic',
              color: 'var(--t3)', lineHeight: 1.45,
            }}>
              {days > 90 ? 'Vrijeme je tvoj saveznik.'
                : days > 30 ? 'Svaki dan računa se.'
                : 'Posljednji sprint — fokus.'}
            </div>
          </div>

          {/* 3. STREAK */}
          {streak > 0 && (
            <div className="sb-block" style={{
              background: 'linear-gradient(160deg, rgba(232,201,122,.04), var(--card))',
              borderColor: 'var(--bd-go)',
              animation: 'hrv-up .6s cubic-bezier(.16,1,.3,1) .3s both',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{
                  fontSize: 32, lineHeight: 1,
                  animation: 'flame-flicker 1.4s ease-in-out infinite',
                }}>🔥</div>
                <div>
                  <div style={{
                    fontFamily: 'var(--display)', fontSize: 22, fontWeight: 700,
                    color: 'var(--gold)', lineHeight: 1, marginBottom: 2,
                  }}>{streak} {streak === 1 ? 'dan' : 'dana'}</div>
                  <div style={{
                    fontFamily: 'var(--serif)', fontSize: 12, fontStyle: 'italic',
                    color: 'var(--t2)',
                  }}>tvoj niz učenja</div>
                </div>
              </div>
            </div>
          )}

          {/* 7. AUTHORITY */}
          <div className="sb-block" style={{
            background: 'linear-gradient(160deg, rgba(107,148,100,.04), var(--card))',
            borderColor: 'var(--bd-g)',
            animation: 'hrv-up .6s cubic-bezier(.16,1,.3,1) .5s both',
          }}>
            <div className="sb-eye" style={{ color: 'var(--green)' }}>✓ Provjerena kvaliteta</div>
            <div style={{
              fontFamily: 'var(--serif)', fontSize: 13, fontStyle: 'italic',
              color: 'var(--t1)', lineHeight: 1.55, marginBottom: 8,
            }}>
              "Skripte slijede NCVVO ispitni katalog 2025/26 i pokrivaju sva zadana ispitna djela."
            </div>
            <div style={{
              fontFamily: 'var(--mono)', fontSize: 9,
              color: 'var(--t3)', letterSpacing: 1.5, textTransform: 'uppercase',
            }}>— Maturiraj uredništvo</div>
          </div>

          {/* 8. RECIPROCITY (samo Free i Standard) */}
          {(
            <Link href="/bonus/judita-ulomak" style={{ textDecoration: 'none', display: 'block' }}>
              <div className="sb-block" style={{
                borderStyle: 'dashed', borderColor: 'var(--bd-pa)',
                background: 'transparent',
                animation: 'hrv-up .6s cubic-bezier(.16,1,.3,1) .55s both',
                cursor: 'pointer', transition: 'background .2s, border-color .2s',
              }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'var(--card)';
                  e.currentTarget.style.borderColor = 'var(--parchment)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.borderColor = 'var(--bd-pa)';
                }}
              >
                <div style={{
                  display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8,
                }}>
                  <div style={{ fontSize: 22 }}>🎁</div>
                  <div className="sb-eye" style={{ color: 'var(--parchment)', margin: 0 }}>
                    Besplatan bonus
                  </div>
                </div>
                <div style={{
                  fontFamily: 'var(--display)', fontSize: 14, fontWeight: 600,
                  color: 'var(--t1)', marginBottom: 4, letterSpacing: '.3px',
                }}>Ulomak iz Judite (PDF)</div>
                <div style={{
                  fontFamily: 'var(--serif)', fontSize: 12, fontStyle: 'italic',
                  color: 'var(--t2)', lineHeight: 1.45, marginBottom: 6,
                }}>Marulićev original s objašnjenjima — bez registracije.</div>
                <div style={{
                  fontFamily: 'var(--mono)', fontSize: 10,
                  color: 'var(--gold)', letterSpacing: 1,
                  display: 'flex', alignItems: 'center', gap: 4,
                }}>PREUZMI <span>→</span></div>
              </div>
            </Link>
          )}

        </aside>
      </div>

      {/* Back to top — fiksni crveni gumb */}
      {showBtt && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Na vrh"
          title="Na vrh"
          style={{
            position: 'fixed', right: 24, bottom: 24,
            width: 52, height: 52, borderRadius: '50%',
            background: 'linear-gradient(135deg, #c0390a, #e05520)',
            border: '1px solid rgba(255,255,255,0.15)',
            color: '#fff', fontSize: 22, fontWeight: 700,
            cursor: 'pointer', zIndex: 9999,
            boxShadow: '0 8px 28px rgba(192,57,10,0.45)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'transform 0.18s ease, box-shadow 0.18s ease',
          }}
          onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 12px 34px rgba(192,57,10,0.6)'; }}
          onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 8px 28px rgba(192,57,10,0.45)'; }}
        >
          ↑
        </button>
      )}
    </main>
  );
}