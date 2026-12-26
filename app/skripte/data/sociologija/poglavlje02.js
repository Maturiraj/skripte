// Izrađeno iz Maturiraj_Sociologija_S02_v17.html (scripts/skripta-prompts/sociologija-emit.mjs). Ne uređuj ručno.

export default `<!DOCTYPE html>
<html lang="hr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Maturiraj.hr — Sociologija · S02 · Metode istraživanja</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Lora:ital,wght@0,400;0,500;0,600;0,700;1,400&family=JetBrains+Mono:wght@400;500;700&family=Outfit:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
<style>
/* ══ PRINT MODE ══ */
@media print{body{background:#fff!important;color:#111!important}body::before,body::after,.sidebar,.sb-hamburger,.sb-overlay,.tabs-wrap,.tabs,.nav-row,.hero,.scroll-top,.confetti-piece{display:none!important}.shell{display:block!important}.main{width:100%!important}.content-wrap{padding:0!important;max-width:100%!important;animation:none!important}.layer{display:none!important}.layer.print-target{display:block!important;animation:none!important}.box-20{background:#f8f6f0!important;border:2px solid #DAA520!important;padding:20px!important;page-break-inside:avoid}.box-20 *{color:#111!important}.b20-lbl{color:#8B6914!important;font-size:14px!important}.b20-item{font-size:14px!important;color:#111!important}.b20-dot{background:#DAA520!important}.print-header{display:block!important;text-align:center;margin-bottom:20px;padding-bottom:14px;border-bottom:2px solid #DAA520}.print-header h1{font-family:'Outfit',sans-serif;font-size:22px;color:#8B6914;margin-bottom:4px}.print-header p{font-family:'Lora',serif;font-size:12px;color:#666}.no-print{display:none!important}}

:root{--bg:#0C0A04;--sur:#141008;--ele:#1C160A;--card:#221A0B;--hov:#2E2210;--inp:#141008;--bd:rgba(218,165,32,.10);--bdm:rgba(218,165,32,.18);--bdl:rgba(218,165,32,.32);--amber:#DAA520;--amber-l:#F0C040;--amber-d:#8B6914;--bd-am:rgba(218,165,32,.26);--dim-am:rgba(218,165,32,.09);--glow-am:rgba(218,165,32,.045);--honey:#E8B830;--bd-ho:rgba(232,184,48,.24);--dim-ho:rgba(232,184,48,.09);--cream:#D4C088;--bd-cr:rgba(212,192,136,.22);--dim-cr:rgba(212,192,136,.07);--violet:#7C5CBF;--bd-v:rgba(124,92,191,.22);--dim-v:rgba(124,92,191,.09);--red:#C0392B;--bd-r:rgba(192,57,43,.22);--dim-r:rgba(192,57,43,.10);--green:#27AE60;--bd-g:rgba(39,174,96,.22);--dim-g:rgba(39,174,96,.09);--blue:#2980B9;--bd-b:rgba(41,128,185,.22);--dim-b:rgba(41,128,185,.10);--t1:#F0E0B0;--t2:#A89860;--t3:#5A4828;--t4:#3A2810;--font:'Space Grotesk',system-ui,sans-serif;--serif:'Lora',Georgia,serif;--display:'Outfit',sans-serif;--mono:'JetBrains Mono',monospace;--r1:4px;--r2:8px;--r3:12px;--r4:16px;--r5:24px;--sb:258px}
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}html{font-size:16px;scroll-behavior:smooth}body{font-family:var(--font);background:var(--bg);color:var(--t1);min-height:100vh;-webkit-font-smoothing:antialiased;overflow-x:hidden}a{color:inherit;text-decoration:none}
body::before{content:'';position:fixed;inset:0;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80'%3E%3Ccircle cx='40' cy='40' r='30' fill='none' stroke='%23DAA520' stroke-width='.25' opacity='.04'/%3E%3Ccircle cx='40' cy='40' r='15' fill='none' stroke='%23DAA520' stroke-width='.2' opacity='.03'/%3E%3Cline x1='10' y1='40' x2='70' y2='40' stroke='%23DAA520' stroke-width='.15' opacity='.02'/%3E%3Cline x1='40' y1='10' x2='40' y2='70' stroke='%23DAA520' stroke-width='.15' opacity='.02'/%3E%3C/svg%3E");background-size:80px 80px;pointer-events:none;z-index:0}
body::after{content:'';position:fixed;inset:0;background:radial-gradient(ellipse 60% 50% at 50% 0%,rgba(218,165,32,.06) 0%,transparent 70%);pointer-events:none;z-index:0}
.shell,.sidebar,.main{position:relative;z-index:1}.shell{display:flex;min-height:100vh}
@keyframes fadeUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}@keyframes fadeIn{from{opacity:0}to{opacity:1}}@keyframes pulse{0%,100%{box-shadow:0 0 0 0 rgba(218,165,32,.3)}50%{box-shadow:0 0 0 8px rgba(218,165,32,.0)}}@keyframes shimmer{0%{background-position:-200% center}100%{background-position:200% center}}@keyframes orbA{0%,100%{transform:scale(1) translate(0,0)}50%{transform:scale(1.15) translate(20px,-10px)}}@keyframes orbB{0%,100%{transform:scale(1) translate(0,0)}50%{transform:scale(0.9) translate(-15px,12px)}}@keyframes shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}@keyframes confettiFall{0%{transform:translateY(-10px) rotate(0deg);opacity:1}100%{transform:translateY(100vh) rotate(720deg);opacity:0}}

.sidebar{width:var(--sb);flex-shrink:0;background:var(--sur);border-right:1px solid var(--bdm);position:sticky;top:0;height:100vh;overflow-y:auto;display:flex;flex-direction:column;scrollbar-width:thin;scrollbar-color:var(--bdm) transparent}.sidebar::-webkit-scrollbar{width:3px}.sidebar::-webkit-scrollbar-thumb{background:var(--bdm);border-radius:2px}.sb-brand{padding:16px 14px 14px;border-bottom:1px solid var(--bd);display:flex;align-items:center;gap:10px}.sb-logo{width:34px;height:34px;background:linear-gradient(135deg,var(--amber-d),var(--amber),var(--honey));border-radius:var(--r2);display:flex;align-items:center;justify-content:center;flex-shrink:0;box-shadow:0 0 20px rgba(218,165,32,.35);animation:pulse 3s ease-in-out infinite;font-size:18px}.sb-name{font-family:var(--display);font-size:12px;font-weight:700;color:var(--t1);letter-spacing:.5px}.sb-sub{font-size:9px;color:var(--t3);margin-top:2px;font-family:var(--mono);letter-spacing:1.5px;text-transform:uppercase}.sb-hamburger{display:none;position:fixed;top:12px;left:12px;z-index:200;width:38px;height:38px;background:var(--sur);border:1px solid var(--bdm);border-radius:var(--r2);align-items:center;justify-content:center;cursor:pointer;flex-direction:column;gap:4px}.sb-hamburger span{display:block;width:16px;height:1.5px;background:var(--t2);border-radius:1px}.sb-overlay{display:none;position:fixed;inset:0;background:rgba(0,0,0,.75);z-index:150;backdrop-filter:blur(3px)}.sb-overlay.show{display:block}.sidebar.mobile-open{transform:translateX(0)!important}.sb-prog-wrap{padding:10px 14px;border-bottom:1px solid var(--bd)}.sb-prog-label{font-family:var(--mono);font-size:9px;color:var(--t3);letter-spacing:1px;text-transform:uppercase;margin-bottom:6px;display:flex;justify-content:space-between}.sb-prog-track{height:4px;background:var(--bd);border-radius:2px;overflow:hidden}.sb-prog-bar{height:100%;background:linear-gradient(90deg,var(--amber-d),var(--amber),var(--honey));background-size:200% 100%;border-radius:2px;transition:width .6s;animation:shimmer 2.5s linear infinite}.sb-era{font-family:var(--display);font-size:8px;font-weight:600;letter-spacing:2.5px;color:var(--amber-d);text-transform:uppercase;padding:14px 14px 4px;border-top:1px solid var(--bd);margin-top:4px}.sb-era:first-of-type{border-top:none;margin-top:0}.sb-item{display:flex;align-items:center;gap:9px;padding:6px 14px;font-size:11.5px;color:var(--t2);cursor:pointer;border-left:2px solid transparent;transition:all .12s;line-height:1.35;font-family:var(--serif)}.sb-item:hover{color:var(--t1);background:var(--hov)}.sb-item.active{color:var(--amber-l);background:var(--glow-am);border-left-color:var(--amber);font-weight:600}.sb-dot{width:4px;height:4px;border-radius:50%;background:currentColor;flex-shrink:0;opacity:.35}.sb-item.active .sb-dot{opacity:1;box-shadow:0 0 4px currentColor}.sb-item.done-chapter{color:var(--green)!important;border-left-color:var(--green)!important}.sb-item.done-chapter .sb-dot{background:var(--green);opacity:1}.sb-item.done-chapter::after{content:'✓';font-size:10px;margin-left:auto;color:var(--green);font-weight:700}.sb-footer{margin-top:auto;padding:10px 14px;border-top:1px solid var(--bd);font-size:9px;color:var(--t3);line-height:1.75;font-family:var(--mono)}

.main{flex:1;min-width:0}.content-wrap{max-width:860px;width:100%;margin:0 auto;padding:32px 44px 120px;animation:fadeUp .4s ease both}.bc{display:flex;align-items:center;gap:8px;font-size:11px;color:var(--t3);margin-bottom:24px;font-family:var(--mono)}.bc-sep{opacity:.3}.bc-cur{color:var(--amber)}
.tabs-wrap{position:sticky;top:0;z-index:50;background:var(--bg);padding:8px 0 0;margin:0 -44px;padding-left:44px;padding-right:44px;border-bottom:1px solid var(--bd)}.tabs{display:flex;gap:0;margin-bottom:0;background:var(--sur);border:1px solid var(--bdm);border-radius:var(--r2);padding:3px;position:relative;width:100%;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}.tabs::-webkit-scrollbar{display:none}.tabs-wrap::after{content:'';position:absolute;right:44px;top:8px;bottom:1px;width:40px;background:linear-gradient(90deg,transparent,var(--bg));pointer-events:none;z-index:2;border-radius:0 var(--r2) var(--r2) 0;opacity:0;transition:opacity .2s}.tabs-wrap.can-scroll-right::after{opacity:1}.tabs-wrap::before{content:'';position:absolute;left:44px;top:8px;bottom:1px;width:40px;background:linear-gradient(270deg,transparent,var(--bg));pointer-events:none;z-index:2;border-radius:var(--r2) 0 0 var(--r2);opacity:0;transition:opacity .2s}.tabs-wrap.can-scroll-left::before{opacity:1}.tab{padding:7px 14px;font-size:10.5px;font-weight:600;color:var(--t2);cursor:pointer;border-radius:5px;transition:all .18s;white-space:nowrap;font-family:var(--mono);position:relative;z-index:1;flex-shrink:0}.tab:hover{color:var(--t1)}.tab.on{background:linear-gradient(135deg,var(--amber-d),var(--amber),var(--honey));color:#0C0A04;font-weight:700;box-shadow:0 2px 18px rgba(218,165,32,.32)}.layer{display:none;animation:fadeUp .25s ease both}.layer.on{display:block}.tabs-spacer{height:12px}
.hero{margin-bottom:28px;padding:36px 40px;background:var(--card);border:1px solid var(--bdm);border-radius:22px;position:relative;overflow:hidden}.hero::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,transparent,var(--amber-d),var(--amber),var(--honey),var(--cream),transparent)}.hero-orb-a{position:absolute;top:-80px;right:-60px;width:360px;height:360px;background:radial-gradient(circle,rgba(218,165,32,.07) 0%,transparent 65%);border-radius:50%;pointer-events:none;animation:orbA 8s ease-in-out infinite}.hero-orb-b{position:absolute;bottom:-60px;left:10%;width:260px;height:260px;background:radial-gradient(circle,rgba(232,184,48,.04) 0%,transparent 65%);border-radius:50%;pointer-events:none;animation:orbB 10s ease-in-out infinite}.hero-chapter{display:inline-flex;align-items:center;gap:8px;font-family:var(--mono);font-size:9px;color:var(--amber);letter-spacing:3px;margin-bottom:14px;text-transform:uppercase}.hero-chapter::before,.hero-chapter::after{content:'';display:inline-block;width:24px;height:1px;background:var(--amber);opacity:.5}.hero-title{font-family:var(--display);font-size:30px;font-weight:700;color:var(--t1);letter-spacing:.5px;line-height:1.12;margin-bottom:10px}.hero-title span{background:linear-gradient(135deg,var(--amber-l),var(--honey),var(--cream));background-size:200% 100%;-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;animation:shimmer 4s linear infinite}.hero-sub{font-family:var(--serif);font-size:15.5px;color:var(--t2);margin-bottom:20px;line-height:1.8;font-style:italic;max-width:580px}.hero-meta{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:22px}.hchip{font-family:var(--mono);font-size:9.5px;padding:4px 11px;border-radius:var(--r1);border:1px solid;letter-spacing:.5px;font-weight:600}.hchip.am{background:var(--dim-am);color:var(--amber-l);border-color:var(--bd-am)}.hchip.ho{background:var(--dim-ho);color:var(--honey);border-color:var(--bd-ho)}.hchip.vi{background:var(--dim-v);color:var(--violet);border-color:var(--bd-v)}.hero-progress-row{display:flex;align-items:center;gap:12px}.hero-ring{position:relative;width:52px;height:52px;flex-shrink:0}.hero-ring svg{transform:rotate(-90deg)}.hero-ring-text{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-family:var(--mono);font-size:11px;font-weight:700;color:var(--amber-l)}.pt{height:3px;background:var(--bd);border-radius:2px;overflow:visible;flex:1;max-width:400px;position:relative}.pb{height:100%;background:linear-gradient(90deg,var(--amber-d),var(--amber),var(--honey));background-size:200% 100%;border-radius:2px;transition:width .8s;animation:shimmer 2.5s linear infinite;position:relative}.pb::after{content:'';position:absolute;right:-4px;top:-4px;width:10px;height:10px;background:var(--honey);border-radius:50%;box-shadow:0 0 12px var(--honey),0 0 4px #fff}
.tags{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:22px}.pill{display:inline-flex;align-items:center;padding:3px 10px;border-radius:var(--r1);font-size:10px;font-weight:700;font-family:var(--mono);border:1px solid;letter-spacing:.5px}.p-am{background:var(--dim-am);color:var(--amber-l);border-color:var(--bd-am)}.p-ho{background:var(--dim-ho);color:var(--honey);border-color:var(--bd-ho)}.p-v{background:var(--dim-v);color:var(--violet);border-color:var(--bd-v)}.p-r{background:var(--dim-r);color:var(--red);border-color:var(--bd-r)}.p-g{background:var(--dim-g);color:var(--green);border-color:var(--bd-g)}.p-b{background:var(--dim-b);color:var(--blue);border-color:var(--bd-b)}.p-cr{background:var(--dim-cr);color:var(--cream);border-color:var(--bd-cr)}
.slbl{font-family:var(--mono);font-size:9px;font-weight:700;letter-spacing:3px;color:var(--t3);text-transform:uppercase;margin-bottom:13px;padding-bottom:8px;border-bottom:1px solid var(--bd);display:flex;align-items:center;gap:8px}.slbl::before{content:'◉';color:var(--amber-d);font-size:7px}.divider{border:none;border-top:1px solid var(--bd);margin:28px 0}.prose{font-family:var(--serif);font-size:15.5px;line-height:1.95;color:rgba(240,224,176,.82);margin-bottom:14px}.prose b,.prose strong{color:var(--t1);font-weight:600}.prose em{color:var(--amber-l);font-style:italic}
.sec-hdr{display:flex;align-items:center;gap:14px;margin:32px 0 18px}.sec-line{flex:1;height:1px;background:linear-gradient(90deg,transparent,var(--bdm),transparent)}.sec-badge{font-family:var(--display);font-size:9px;font-weight:600;letter-spacing:2px;color:var(--amber);text-transform:uppercase;padding:5px 16px;border:1px solid var(--bd-am);border-radius:20px;background:var(--dim-am);white-space:nowrap}
.sg{display:grid;grid-template-columns:repeat(auto-fill,minmax(165px,1fr));gap:10px;margin-bottom:24px}.sc{background:var(--card);border:1px solid var(--bdm);border-radius:var(--r3);padding:15px 16px;transition:border-color .15s,transform .2s,box-shadow .2s;cursor:default}.sc:hover{border-color:var(--bd-am);transform:translateY(-3px);box-shadow:0 8px 24px rgba(218,165,32,.08)}.sc-ico{font-family:var(--mono);font-size:9.5px;font-weight:700;padding:3px 9px;border-radius:var(--r1);display:inline-flex;margin-bottom:11px}.si-am{background:var(--dim-am);color:var(--amber)}.si-ho{background:var(--dim-ho);color:var(--honey)}.si-v{background:var(--dim-v);color:var(--violet)}.si-g{background:var(--dim-g);color:var(--green)}.si-r{background:var(--dim-r);color:var(--red)}.si-b{background:var(--dim-b);color:var(--blue)}.sc-name{font-size:13px;font-weight:700;color:var(--t1);margin-bottom:5px;line-height:1.3;font-family:var(--serif)}.sc-desc{font-size:11px;color:var(--t2);line-height:1.55;font-family:var(--mono)}
.box-int{background:linear-gradient(135deg,rgba(218,165,32,.08),rgba(232,184,48,.03));border:1px solid var(--bd-am);border-radius:var(--r4);padding:18px 22px;margin:14px 0;position:relative;overflow:hidden}.box-int::before{content:'';position:absolute;left:0;top:0;bottom:0;width:3px;background:linear-gradient(180deg,var(--amber),var(--honey))}.box-int-lbl{font-family:var(--display);font-size:8.5px;font-weight:600;letter-spacing:2.5px;color:var(--amber);text-transform:uppercase;margin-bottom:9px}.box-int-txt{font-family:var(--serif);font-size:14.5px;color:var(--t1);line-height:1.9}.box-int-txt em{color:var(--amber-l);font-style:italic}.box-int-txt strong{color:var(--honey);font-weight:600}
.box-warn{background:rgba(192,57,43,.07);border:1px solid var(--bd-r);border-radius:var(--r3);padding:14px 18px;margin:13px 0;display:flex;gap:13px;position:relative;overflow:hidden}.box-warn::before{content:'';position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--red)}.bw-ico{font-size:17px;flex-shrink:0;margin-top:1px}.bw-body{flex:1}.bw-title{font-family:var(--display);font-size:8.5px;font-weight:600;letter-spacing:2px;text-transform:uppercase;color:var(--red);margin-bottom:5px}.bw-txt{font-family:var(--serif);font-size:13.5px;line-height:1.78;color:var(--t2)}.bw-txt strong{color:var(--red)}
.box-tip{background:rgba(124,92,191,.07);border:1px solid var(--bd-v);border-radius:var(--r3);padding:14px 18px;margin:13px 0;display:flex;gap:13px;position:relative;overflow:hidden}.box-tip::before{content:'';position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--violet)}.bt-ico{font-size:16px;flex-shrink:0;margin-top:1px}.bt-body{flex:1}.bt-title{font-family:var(--display);font-size:8.5px;font-weight:600;letter-spacing:2px;text-transform:uppercase;color:var(--violet);margin-bottom:5px}.bt-txt{font-family:var(--serif);font-size:13.5px;line-height:1.78;color:var(--t2)}.bt-txt strong{color:var(--violet)}
.box-20{background:linear-gradient(135deg,rgba(39,174,96,.08),rgba(41,128,185,.03));border:1px solid var(--bd-g);border-radius:var(--r4);padding:17px 22px;margin:16px 0;position:relative;overflow:hidden}.box-20::before{content:'';position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--green)}.b20-lbl{font-family:var(--display);font-size:8.5px;font-weight:600;letter-spacing:2.5px;color:var(--green);text-transform:uppercase;margin-bottom:11px}.b20-list{list-style:none;display:flex;flex-direction:column;gap:7px}.b20-item{display:flex;align-items:flex-start;gap:11px;font-family:var(--serif);font-size:14px;color:var(--t1);line-height:1.7}.b20-dot{width:6px;height:6px;background:var(--green);border-radius:1px;flex-shrink:0;margin-top:6px;transform:rotate(45deg)}
.con{border:1px solid var(--bdm);border-radius:var(--r3);overflow:hidden;margin:13px 0 22px}.cr{display:grid;grid-template-columns:minmax(160px,36%) 1fr;border-bottom:1px solid var(--bd);transition:background .1s}.cr:last-child{border-bottom:none}.cr:nth-child(even){background:rgba(218,165,32,.02)}.cr:hover{background:rgba(218,165,32,.05)}.ck{padding:10px 14px;font-family:var(--display);font-size:12.5px;font-weight:600;color:var(--amber-l);border-right:1px solid var(--bd);display:flex;align-items:center;gap:8px}.cv{padding:10px 14px;font-family:var(--serif);font-size:13.5px;color:var(--t2);line-height:1.65}.cv strong{color:var(--t1)}
.read-time{display:inline-flex;align-items:center;gap:5px;font-family:var(--mono);font-size:9px;color:var(--t3);padding:3px 8px;border:1px solid var(--bd);border-radius:10px;margin-left:8px;letter-spacing:.5px}.print-btn{padding:5px 14px;border:1px solid var(--bd-am);background:transparent;color:var(--amber-l);border-radius:var(--r2);font-family:var(--mono);font-size:9px;font-weight:600;cursor:pointer;transition:all .15s;letter-spacing:.5px;display:inline-flex;align-items:center;gap:5px}.print-btn:hover{background:var(--dim-am)}.print-header{display:none}
.qb{background:var(--card);border:1px solid var(--bdm);border-radius:var(--r3);padding:18px;margin-bottom:12px;animation:fadeUp .3s ease both;transition:border-color .15s}.qb:hover{border-color:var(--bd-am)}.qm{font-family:var(--mono);font-size:9px;color:var(--t3);margin-bottom:8px;text-transform:uppercase;letter-spacing:.5px}.qq{font-family:var(--serif);font-size:15.5px;font-weight:600;color:var(--t1);margin-bottom:13px;line-height:1.55}.qb-opts{display:flex;flex-direction:column;gap:6px;margin-bottom:6px}.qo{padding:9px 14px;border:1px solid var(--bdm);background:var(--inp);color:var(--t2);border-radius:var(--r2);font-family:var(--serif);font-size:13.5px;cursor:pointer;transition:all .13s;display:flex;align-items:center;gap:12px;text-align:left;width:100%}.qo-num{font-family:var(--mono);font-size:10px;font-weight:700;color:var(--t3);background:var(--sur);border:1px solid var(--bdm);border-radius:var(--r1);width:22px;height:22px;display:flex;align-items:center;justify-content:center;flex-shrink:0;transition:all .13s}.qo:hover:not(.dis) .qo-num{border-color:var(--bd-am);color:var(--amber-l);background:var(--dim-am)}.qo.ok .qo-num{background:var(--green);border-color:var(--green);color:#0C0A04}.qo.ng .qo-num{background:var(--red);border-color:var(--red);color:#fff}.qo:hover:not(.dis){border-color:var(--bd-am);color:var(--amber-l);background:var(--dim-am)}.qo.ok{background:var(--dim-g);border-color:var(--bd-g);color:var(--green)}.qo.ng{background:var(--dim-r);border-color:var(--bd-r);color:var(--red)}.qo.dis{cursor:default;pointer-events:none}.qe{display:none;margin-top:9px;font-family:var(--serif);font-size:13px;line-height:1.75}.qe.show{display:block;animation:fadeIn .2s ease}.qe-ok{color:var(--green)}.qe-no{color:var(--red)}.score-box{display:none;text-align:center;padding:40px 24px;background:var(--card);border:1px solid var(--bdm);border-radius:var(--r4);margin-top:16px}.score-box.show{display:block;animation:fadeUp .4s ease}.score-num{font-family:var(--display);font-size:60px;font-weight:900;background:linear-gradient(135deg,var(--amber-l),var(--honey),var(--cream));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}.score-lbl{font-family:var(--serif);font-size:15px;color:var(--t2);margin-top:10px}.score-btns{display:flex;gap:8px;justify-content:center;margin-top:16px;flex-wrap:wrap}.quiz-prog-bar{height:3px;background:var(--bd);border-radius:2px;overflow:hidden;margin-bottom:16px}.quiz-prog-fill{height:100%;background:linear-gradient(90deg,var(--amber-d),var(--amber),var(--honey));background-size:200% 100%;border-radius:2px;transition:width .4s;animation:shimmer 2s linear infinite}.quiz-prog-label{font-family:var(--mono);font-size:10px;color:var(--t3);margin-bottom:6px;display:flex;justify-content:space-between}
.scn-prog{height:3px;background:var(--bd);border-radius:2px;overflow:hidden;margin-bottom:10px}.scn-prog-fill{height:100%;background:linear-gradient(90deg,var(--amber-d),var(--honey));transition:width .4s;border-radius:2px}.drill-wrap{background:var(--card);border:1px solid var(--bdm);border-radius:var(--r4);overflow:hidden}.drill-hd{padding:13px 18px;border-bottom:1px solid var(--bd);display:flex;align-items:center;justify-content:space-between}.drill-lvl{font-family:var(--display);font-size:9px;font-weight:600;letter-spacing:2px;text-transform:uppercase;color:var(--amber)}.drill-prog{font-family:var(--mono);font-size:10px;color:var(--t3)}.drill-body{padding:20px 18px}.drill-q{font-family:var(--serif);font-size:16px;font-weight:600;color:var(--t1);margin-bottom:18px;line-height:1.55;text-align:center}.drill-opts{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-bottom:14px}.drill-opt{padding:10px 22px;border:1.5px solid var(--bdm);background:var(--inp);color:var(--t2);border-radius:var(--r2);font-family:var(--serif);font-size:14px;cursor:pointer;transition:all .14s}.drill-opt:hover:not(.dis){border-color:var(--bd-am);color:var(--amber-l);background:var(--dim-am)}.drill-opt.ok{background:var(--dim-g);border-color:var(--bd-g);color:var(--green)}.drill-opt.ng{background:var(--dim-r);border-color:var(--bd-r);color:var(--red)}.drill-opt.dis{cursor:default;pointer-events:none}.drill-fb{text-align:center;font-family:var(--serif);font-size:13.5px;color:var(--t2);min-height:22px;margin-bottom:6px;line-height:1.6}.drill-fb.ok{color:var(--green)}.drill-fb.ng{color:var(--red)}.drill-next{padding:8px 20px;border:1px solid var(--bd-am);background:var(--dim-am);color:var(--amber-l);border-radius:var(--r2);font-family:var(--mono);font-size:11px;font-weight:700;cursor:pointer;display:none;margin:10px auto 0}.drill-next:hover{background:var(--amber);color:#0C0A04}.drill-bar{height:4px;background:var(--bd);border-radius:2px;margin:14px 0 0;overflow:hidden}.drill-bar-fill{height:100%;background:linear-gradient(90deg,var(--amber-d),var(--amber),var(--honey));background-size:200% 100%;border-radius:2px;transition:width .4s;animation:shimmer 2s linear infinite}.drill-timer{font-family:var(--mono);font-size:12px;color:var(--amber-l);font-weight:700}.drill-best{font-family:var(--mono);font-size:10px;color:var(--t3);text-align:center;margin-top:8px}.drill-best span{color:var(--amber-l);font-weight:700}.drill-wrong-badge{display:inline-flex;align-items:center;padding:2px 8px;background:var(--dim-r);border:1px solid var(--bd-r);color:var(--red);border-radius:3px;font-family:var(--mono);font-size:9px;font-weight:700}.match-timer{font-family:var(--mono);font-size:11px;color:var(--amber-l);font-weight:700;padding:2px 8px;background:var(--dim-am);border:1px solid var(--bd-am);border-radius:3px}.drill-retry-wrong{padding:6px 16px;border:1px solid var(--bd-r);background:transparent;color:var(--red);border-radius:var(--r2);font-family:var(--mono);font-size:10px;font-weight:700;cursor:pointer;transition:all .15s;display:none;margin:8px auto 0}.drill-retry-wrong:hover{background:var(--dim-r)}
.fc-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px;margin:16px 0}.fc{background:var(--card);border:1px solid var(--bdm);border-radius:var(--r3);min-height:180px;cursor:pointer;perspective:800px;transition:transform .2s}.fc:hover{transform:translateY(-4px);box-shadow:0 8px 24px rgba(218,165,32,.1)}.fc-inner{position:relative;width:100%;height:100%;min-height:180px;transition:transform .5s;transform-style:preserve-3d}.fc.flipped .fc-inner{transform:rotateY(180deg)}.fc-front,.fc-back{position:absolute;inset:0;backface-visibility:hidden;border-radius:var(--r3);padding:20px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center}.fc-front{background:linear-gradient(135deg,rgba(218,165,32,.1),rgba(218,165,32,.03))}.fc-back{background:linear-gradient(135deg,rgba(39,174,96,.1),rgba(39,174,96,.03));transform:rotateY(180deg)}.fc-emoji{font-size:28px;margin-bottom:10px}.fc-term{font-family:var(--display);font-size:15px;font-weight:700;color:var(--amber-l);margin-bottom:6px}.fc-hint{font-family:var(--mono);font-size:9px;color:var(--t3);letter-spacing:1px;text-transform:uppercase}.fc-def{font-family:var(--serif);font-size:13.5px;color:var(--t1);line-height:1.7}.fc-author{font-family:var(--mono);font-size:10px;color:var(--green);margin-top:8px;font-weight:600}
.fc-controls{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:14px}.fc-btn{padding:6px 14px;border:1px solid var(--bdm);background:transparent;color:var(--t2);border-radius:var(--r2);font-family:var(--mono);font-size:10px;font-weight:600;cursor:pointer;transition:all .15s}.fc-btn:hover{border-color:var(--bd-am);color:var(--amber-l);background:var(--dim-am)}.fc-stats{margin-left:auto;font-family:var(--mono);font-size:10px;color:var(--t3);display:flex;gap:12px}.fc-stats span{font-weight:700}.fc-stats .fc-knew{color:var(--green)}.fc-stats .fc-didnt{color:var(--red)}.fc-rate-row{display:flex;gap:8px;justify-content:center;margin-top:10px}.fc-rate{padding:6px 16px;border:1.5px solid var(--bdm);border-radius:var(--r2);font-family:var(--mono);font-size:10px;font-weight:700;cursor:pointer;transition:all .15s}.fc-rate.knew{color:var(--green);border-color:var(--bd-g)}.fc-rate.knew:hover{background:var(--dim-g)}.fc-rate.didnt{color:var(--red);border-color:var(--bd-r)}.fc-rate.didnt:hover{background:var(--dim-r)}.fc-rate.rated{opacity:.4;pointer-events:none}.fc-done{text-align:center;padding:28px;background:var(--card);border:1px solid var(--bdm);border-radius:var(--r4);margin-top:16px;display:none}.fc-done.show{display:block;animation:fadeUp .3s ease}.fc-done-num{font-family:var(--display);font-size:48px;font-weight:900;background:linear-gradient(135deg,var(--amber-l),var(--honey));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}.fc-done-txt{font-family:var(--serif);font-size:14px;color:var(--t2);margin-top:8px}
.cp-wrap{background:var(--card);border:1px solid var(--bdm);border-radius:var(--r4);overflow:hidden;margin:20px 0}.cp-hd{padding:13px 18px;border-bottom:1px solid var(--bd);display:flex;justify-content:space-between;align-items:center}.cp-title{font-family:var(--display);font-size:9px;font-weight:600;letter-spacing:2px;color:var(--amber);text-transform:uppercase}.cp-pct{font-family:var(--mono);font-size:11px;color:var(--amber-l);font-weight:700}.cp-body{padding:14px 18px}.cp-item{display:flex;align-items:center;gap:12px;padding:8px 12px;border-radius:var(--r2);cursor:pointer;transition:all .15s;margin-bottom:4px}.cp-item:hover{background:var(--hov)}.cp-check{width:20px;height:20px;border:2px solid var(--bdm);border-radius:50%;flex-shrink:0;display:flex;align-items:center;justify-content:center;transition:all .2s;font-size:11px;color:transparent}.cp-item.done .cp-check{background:var(--green);border-color:var(--green);color:#fff}.cp-label{font-family:var(--serif);font-size:13px;color:var(--t2);transition:color .15s}.cp-item.done .cp-label{color:var(--green);text-decoration:line-through;text-decoration-color:rgba(39,174,96,.3)}.cp-footer{padding:10px 18px;border-top:1px solid var(--bd);display:flex;justify-content:space-between;align-items:center}.cp-footer-txt{font-family:var(--mono);font-size:10px;color:var(--t3)}.cp-bar{height:4px;background:var(--bd);border-radius:2px;flex:1;margin-left:14px;overflow:hidden}.cp-bar-fill{height:100%;background:linear-gradient(90deg,var(--amber-d),var(--amber),var(--green));border-radius:2px;transition:width .4s}.cp-reset{font-family:var(--mono);font-size:9px;color:var(--t3);cursor:pointer;padding:2px 8px;border:1px solid var(--bd);border-radius:3px;background:transparent;transition:all .15s}.cp-reset:hover{color:var(--red);border-color:var(--bd-r)}
.nav-row{display:flex;justify-content:space-between;align-items:center;margin-top:32px;padding-top:20px;border-top:1px solid var(--bd)}.nb{display:inline-flex;align-items:center;gap:6px;font-family:var(--mono);font-size:11px;color:var(--t2);cursor:pointer;padding:9px 14px;border:1px solid var(--bdm);border-radius:var(--r2);background:transparent;transition:all .15s}.nb:hover{color:var(--t1);background:var(--card);border-color:var(--bdl)}.nb.primary{background:linear-gradient(135deg,var(--amber-d),var(--amber),var(--honey));color:#0C0A04;border-color:transparent;font-weight:700;box-shadow:0 3px 16px rgba(218,165,32,.24)}.nb.primary:hover{opacity:.88;transform:translateY(-1px)}.nb.off{opacity:.2;pointer-events:none}
.confetti-piece{position:fixed;top:-10px;z-index:9999;pointer-events:none;animation:confettiFall linear forwards}
.tab-badge{position:absolute;top:-3px;right:-3px;width:14px;height:14px;border-radius:50%;background:var(--green);border:2px solid var(--sur);display:none;align-items:center;justify-content:center;font-size:7px;color:#fff;font-weight:700}.tab.completed .tab-badge{display:flex}.tab{position:relative}
.scroll-top{position:fixed;bottom:24px;right:24px;width:42px;height:42px;border-radius:50%;background:linear-gradient(135deg,var(--amber-d),var(--amber));color:#0C0A04;border:none;font-size:16px;cursor:pointer;z-index:100;display:none;align-items:center;justify-content:center;box-shadow:0 4px 20px rgba(218,165,32,.35);transition:all .2s}.scroll-top:hover{transform:translateY(-3px);box-shadow:0 8px 28px rgba(218,165,32,.45)}.scroll-top.show{display:flex}
.discere-banner{background:linear-gradient(135deg,rgba(233,180,70,.08),rgba(233,180,70,.02));border:1.5px solid rgba(233,180,70,.22);border-radius:var(--r4);padding:18px 22px;margin:20px 0;display:flex;align-items:center;gap:16px;position:relative;overflow:hidden;transition:border-color .2s}.discere-banner:hover{border-color:rgba(233,180,70,.4)}.discere-banner::before{content:'';position:absolute;left:0;top:0;bottom:0;width:3px;background:linear-gradient(180deg,#DAA520,#f5d170)}.discere-logo{width:38px;height:38px;border-radius:10px;background:linear-gradient(135deg,#DAA520,#f5d170);display:flex;align-items:center;justify-content:center;font-family:var(--display);font-size:20px;font-weight:900;color:#120900;flex-shrink:0;box-shadow:0 4px 16px rgba(233,180,70,.25)}.discere-body{flex:1;min-width:0}.discere-tag{display:inline-flex;align-items:center;gap:4px;font-family:var(--mono);font-size:8px;font-weight:700;letter-spacing:2px;color:#DAA520;text-transform:uppercase;margin-bottom:5px}.discere-title{font-family:var(--serif);font-size:14px;color:var(--t1);font-weight:600;line-height:1.5;margin-bottom:3px}.discere-sub{font-family:var(--mono);font-size:10px;color:var(--t3);line-height:1.5}.discere-cta{padding:9px 20px;background:linear-gradient(135deg,#DAA520,#f5d170);color:#120900;border:none;border-radius:var(--r2);font-family:var(--display);font-size:10px;font-weight:700;letter-spacing:1px;cursor:pointer;text-decoration:none;white-space:nowrap;box-shadow:0 3px 14px rgba(233,180,70,.25);transition:all .15s;text-transform:uppercase;flex-shrink:0;display:inline-flex;align-items:center;gap:5px}.discere-cta:hover{transform:translateY(-2px);box-shadow:0 6px 20px rgba(233,180,70,.35)}.discere-mini{background:rgba(233,180,70,.06);border:1px solid rgba(233,180,70,.18);border-radius:var(--r3);padding:11px 14px;margin:12px 0;display:flex;align-items:center;gap:10px;font-family:var(--serif);font-size:12px;color:var(--t2)}.discere-mini strong{color:#DAA520}.discere-mini a{color:#f5d170;text-decoration:none;font-weight:700;margin-left:auto;font-family:var(--mono);font-size:10px;white-space:nowrap}.discere-mini a:hover{text-decoration:underline}

/* ══ CANVAS / AV (SVG WRAPPER) ══ */
.av-canvas{background:var(--card);border:1px solid var(--bdm);border-radius:var(--r4);padding:18px;margin:16px 0;overflow:hidden}
.av-title{font-family:var(--display);font-size:9px;font-weight:600;letter-spacing:2px;color:var(--amber);text-transform:uppercase;margin-bottom:14px;text-align:center}
.svg-hotspot{cursor:pointer;transition:opacity .15s}.svg-hotspot:hover{opacity:.85}

/* ══ COMPARE TABLE ══ */
.cmp{display:grid;gap:0;border:1px solid var(--bdm);border-radius:var(--r3);overflow:hidden;margin:14px 0}
.cmp-cell{padding:12px 14px;border-right:1px solid var(--bd);border-bottom:1px solid var(--bd);font-family:var(--serif);font-size:13px;color:var(--t2);line-height:1.6}
.cmp-cell:last-child{border-right:none}
.cmp-hd{background:var(--dim-am);font-family:var(--display);font-size:10px;font-weight:700;color:var(--amber-l);letter-spacing:1px;text-transform:uppercase;text-align:center}
.cmp-cell strong{color:var(--t1)}.cmp-cell em{color:var(--amber-l);font-style:normal;font-weight:600}

/* ══ MATURSKI PRIMJERI ══ */
.mat-ex{background:var(--card);border:1px solid var(--bdm);border-radius:var(--r4);overflow:hidden;margin:16px 0;transition:border-color .15s}
.mat-ex:hover{border-color:var(--bd-am)}
.mat-ex-hd{padding:13px 18px;border-bottom:1px solid var(--bd);background:var(--dim-am);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px}
.mat-ex-title{font-family:var(--display);font-size:9px;font-weight:600;letter-spacing:2px;color:var(--amber);text-transform:uppercase}
.mat-ex-type{font-family:var(--mono);font-size:10px;color:var(--t3)}
.mat-ex-body{padding:18px}
.mat-ex-q{font-family:var(--serif);font-size:14.5px;font-weight:600;color:var(--t1);line-height:1.7;margin-bottom:14px}
.mat-ex-opts{display:flex;flex-direction:column;gap:5px;margin-bottom:12px}
.mat-ex-opt{padding:8px 14px;border-radius:var(--r2);font-family:var(--serif);font-size:13px;color:var(--t2);display:flex;align-items:center;gap:10px;background:var(--inp);border:1px solid var(--bd)}
.mat-ex-opt.correct{background:var(--dim-g);border-color:var(--bd-g);color:var(--green);font-weight:600}
.mat-ex-opt .opt-letter{font-family:var(--mono);font-size:10px;font-weight:700;min-width:18px;color:var(--t3)}
.mat-ex-opt.correct .opt-letter{color:var(--green)}
.mat-ex-reveal{padding:6px 16px;border:1px solid var(--bd-am);background:transparent;color:var(--amber-l);border-radius:var(--r2);font-family:var(--mono);font-size:10px;font-weight:700;cursor:pointer;transition:all .15s}
.mat-ex-reveal:hover{background:var(--dim-am)}
.mat-ex-analysis{display:none;margin-top:12px;padding:14px;background:rgba(39,174,96,.06);border:1px solid var(--bd-g);border-radius:var(--r2)}
.mat-ex-analysis.show{display:block;animation:fadeIn .2s ease}
.mat-ex-analysis-title{font-family:var(--display);font-size:8.5px;font-weight:600;letter-spacing:2px;color:var(--green);text-transform:uppercase;margin-bottom:6px}
.mat-ex-analysis-txt{font-family:var(--serif);font-size:13px;color:var(--t2);line-height:1.75}
.mat-ex-analysis-txt strong{color:var(--green)}

/* ══ SCENARIO OPTIONS ══ */
.sc-opts{display:flex;flex-direction:column;gap:6px}
.sc-opt{padding:10px 16px;border:1.5px solid var(--bdm);background:var(--inp);color:var(--t2);border-radius:var(--r2);font-family:var(--serif);font-size:13.5px;cursor:pointer;transition:all .15s;text-align:left;width:100%;display:block}
.sc-opt:hover:not(.dis){border-color:var(--bd-am);color:var(--amber-l);background:var(--dim-am)}
.sc-opt.ok{background:var(--dim-g);border-color:var(--bd-g);color:var(--green)}
.sc-opt.ng{background:var(--dim-r);border-color:var(--bd-r);color:var(--red)}
.sc-opt.dis{cursor:default;pointer-events:none}
.sc-fb{font-family:var(--serif);font-size:13px;line-height:1.75;margin-top:12px;padding:12px;border-radius:var(--r2);display:none}
.sc-fb.ok{background:var(--dim-g);border:1px solid var(--bd-g);color:var(--green);display:block}
.sc-fb.ng{background:var(--dim-r);border:1px solid var(--bd-r);color:var(--red);display:block}

/* ══ MATCH GAME BUTTONS ══ */
.mg-cols{display:grid;grid-template-columns:1fr 1fr;gap:20px}
.match-btn{padding:9px 14px;background:var(--inp);border:1.5px solid var(--bdm);border-radius:var(--r2);font-family:var(--serif);font-size:12.5px;color:var(--t2);cursor:pointer;transition:all .15s;text-align:left;width:100%;display:block;margin-bottom:6px;line-height:1.4}
.match-btn:hover:not(.matched):not(.sel){border-color:var(--bd-am);color:var(--amber-l)}
.match-btn.sel{border-color:var(--amber);background:var(--dim-am);color:var(--amber-l);box-shadow:0 0 12px rgba(218,165,32,.15)}
.match-btn.matched{border-color:var(--bd-g);background:var(--dim-g);color:var(--green);cursor:default;pointer-events:none}
.match-btn.wrong{border-color:var(--bd-r);background:var(--dim-r);color:var(--red);animation:shake .3s ease}

/* ══ FROM BANNER (context from prev chapter) ══ */
.from-banner{background:linear-gradient(135deg,rgba(39,174,96,.08),rgba(39,174,96,.02));border:1px solid var(--bd-g);border-radius:var(--r3);padding:10px 14px;margin-bottom:16px;display:flex;align-items:center;gap:10px;font-family:var(--serif);font-size:12px;color:var(--green);animation:fadeIn .4s ease}
.from-banner-ico{font-size:14px;flex-shrink:0}
@media(max-width:900px){.content-wrap{padding:26px 22px 80px}}
@media(max-width:720px){.sidebar{display:none;position:fixed;z-index:160;height:100vh;transform:translateX(-100%);transition:transform .25s}.sidebar.mobile-open{display:flex;transform:translateX(0)}.sb-hamburger{display:flex}.content-wrap{padding:20px 16px 80px}.tabs-wrap{margin:0 -16px;padding-left:16px;padding-right:16px}.tabs-wrap::after{right:16px}.tabs-wrap::before{left:16px}.hero{padding:24px 20px}.hero-title{font-size:22px}.sg{grid-template-columns:1fr 1fr}.cr{grid-template-columns:1fr}.ck{border-right:none;border-bottom:1px solid var(--bd)}.tabs{width:100%;max-width:100%}.tab{flex:0 0 auto;font-size:10px;padding:7px 11px}.fc-grid{grid-template-columns:1fr}.scroll-top{bottom:16px;right:16px;width:36px;height:36px;font-size:14px}.discere-banner{flex-direction:column;text-align:center;gap:12px}.discere-cta{width:100%;justify-content:center}}
@media(max-width:480px){.sg{grid-template-columns:1fr}}

/* ══ MODAL (feedback) v1 ══ */
.modal-backdrop{position:fixed;inset:0;background:rgba(15,10,4,.82);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);z-index:300;display:none;align-items:center;justify-content:center;padding:20px}
.modal-backdrop.show{display:flex;animation:fadeIn .2s ease}
.modal{max-width:460px;width:100%;background:var(--card);border:1px solid var(--bdm);border-radius:var(--r4);padding:32px 30px;position:relative;box-shadow:0 30px 80px rgba(0,0,0,.5);animation:fadeUp .3s ease;max-height:92vh;overflow-y:auto}
.modal::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,transparent,var(--amber-d),var(--amber),var(--honey),transparent);border-radius:var(--r4) var(--r4) 0 0}
.modal-close{position:absolute;top:14px;right:14px;width:30px;height:30px;border:none;background:transparent;color:var(--t3);cursor:pointer;font-size:18px;display:flex;align-items:center;justify-content:center;border-radius:50%;transition:all .15s}
.modal-close:hover{background:var(--hov);color:var(--t1)}
.modal-ico{width:52px;height:52px;border-radius:var(--r3);background:linear-gradient(135deg,var(--amber-d),var(--amber),var(--honey));display:flex;align-items:center;justify-content:center;font-size:26px;margin-bottom:16px;box-shadow:0 4px 18px rgba(218,165,32,.22)}
.modal-eye{font-family:var(--display);font-size:9.5px;letter-spacing:2.5px;text-transform:uppercase;color:var(--amber);margin-bottom:6px;font-weight:700}
.modal-title{font-family:var(--display);font-size:22px;font-weight:700;color:var(--t1);letter-spacing:.3px;line-height:1.2;margin-bottom:10px}
.modal-desc{font-family:var(--serif);font-size:14.5px;color:var(--t2);line-height:1.6;margin-bottom:20px}
.modal-msg{padding:10px 14px;border-radius:var(--r2);font-family:var(--serif);font-size:13.5px;text-align:center;margin-bottom:12px;display:none}
.modal-msg.show{display:block}
.modal-msg.success{background:var(--dim-g);color:var(--green);border:1px solid var(--bd-g)}
.modal-msg.error{background:var(--dim-r);color:var(--red);border:1px solid var(--bd-r)}
.modal-submit{padding:12px 20px;background:linear-gradient(135deg,var(--amber-d),var(--amber),var(--honey));color:#0C0A04;border:none;border-radius:var(--r2);font-family:var(--display);font-size:12px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;cursor:pointer;transition:all .15s}
.modal-submit:hover:not(:disabled){filter:brightness(1.08);transform:translateY(-1px)}
.modal-submit:disabled{opacity:.6;cursor:not-allowed;transform:none}
.modal-small{font-family:var(--mono);font-size:10px;color:var(--t3);letter-spacing:.3px;text-align:center}
.modal-input{width:100%;padding:12px 14px;background:var(--inp);border:1px solid var(--bdm);border-radius:var(--r2);color:var(--t1);font-family:var(--serif);font-size:14px;outline:none;transition:border-color .2s;box-sizing:border-box}
.modal-input:focus{border-color:var(--bd-am)}
.fb-form{display:flex;flex-direction:column;gap:0}
.fb-label{font-family:var(--mono);font-size:10px;letter-spacing:1.2px;color:var(--t3);text-transform:uppercase;margin-top:14px;margin-bottom:6px;font-weight:700}
.fb-req{color:var(--red)}
.fb-hint{font-family:var(--serif);font-size:11.5px;text-transform:none;letter-spacing:.3px;color:var(--t3);font-weight:400;font-style:italic;margin-left:4px}
.fb-types{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:2px}
.fb-type-opt{display:flex;align-items:center;gap:7px;padding:9px 11px;background:var(--inp);border:1px solid var(--bdm);border-radius:var(--r2);cursor:pointer;font-family:var(--serif);font-size:13px;color:var(--t2);transition:all .15s}
.fb-type-opt:hover{border-color:var(--bd-am);color:var(--t1)}
.fb-type-opt input{accent-color:var(--amber)}
.fb-type-opt:has(input:checked){background:var(--dim-am);border-color:var(--bd-am);color:var(--amber-l)}
.fb-textarea{width:100%;padding:11px 14px;background:var(--inp);border:1px solid var(--bdm);border-radius:var(--r2);color:var(--t1);font-family:var(--serif);font-size:14px;outline:none;transition:border-color .2s;resize:vertical;min-height:100px;line-height:1.5;box-sizing:border-box}
.fb-textarea:focus{border-color:var(--bd-am)}
.fb-counter{text-align:right;font-family:var(--mono);font-size:10px;color:var(--t3);margin-top:4px;letter-spacing:.3px}
@media(max-width:560px){.fb-types{grid-template-columns:1fr}.modal{padding:24px 20px}}
/* Floating feedback button (always-visible trigger) */
.fb-float{position:fixed;right:16px;bottom:76px;z-index:140;width:42px;height:42px;border-radius:50%;background:var(--card);border:1px solid var(--bd-am);color:var(--amber-l);font-size:18px;cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 18px rgba(0,0,0,.3);transition:all .15s}
.fb-float:hover{background:var(--dim-am);transform:translateY(-2px);box-shadow:0 8px 24px rgba(218,165,32,.25)}
@media print{.fb-float,.modal-backdrop{display:none!important}}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes fadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}

/* ══ COUNTDOWN BANNER (playbook P5.2) ══ */
.countdown{display:flex;align-items:center;gap:14px;padding:14px 18px;background:linear-gradient(135deg,rgba(192,57,43,.08),rgba(192,57,43,.02));border:1px solid var(--bd-r);border-radius:var(--r3);margin:18px 0;position:relative;overflow:hidden}
.countdown::before{content:'';position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--red)}
.cd-ico{font-size:24px;flex-shrink:0}
.cd-body{flex:1;min-width:0}
.cd-label{font-family:var(--mono);font-size:9.5px;letter-spacing:2px;color:var(--red);text-transform:uppercase;margin-bottom:2px;font-weight:700}
.cd-main{font-family:var(--display);font-size:18px;font-weight:700;color:var(--t1);letter-spacing:.3px}
.cd-main b{color:var(--red);font-size:24px;margin-right:4px}
.cd-sub{font-family:var(--serif);font-size:12.5px;color:var(--t2);margin-top:2px;line-height:1.4}
@media(max-width:560px){.countdown{padding:12px 14px}.cd-main{font-size:15px}.cd-main b{font-size:20px}.cd-sub{font-size:12px}}
/* ══ SOFT HINT — informativno ══ */
.soft-hint{display:flex;align-items:center;gap:10px;padding:10px 14px;background:rgba(218,165,32,.06);border:1px solid var(--bd-am);border-left:3px solid var(--amber);border-radius:var(--r2);margin:14px 0;font-family:var(--serif);font-size:13.5px;color:var(--t2);line-height:1.5}
.soft-hint-ico{font-size:16px;flex-shrink:0}
.soft-hint-body{flex:1}
.soft-hint b{color:var(--amber-l)}
/* ══ AUTHORITY BOX — NCVVO legitimizacija ══ */
.auth-box{display:flex;gap:14px;padding:16px 18px;background:linear-gradient(135deg,rgba(39,174,96,.04),rgba(41,128,185,.04));border:1px solid var(--bd-g);border-left:3px solid var(--green);border-radius:var(--r3);margin:22px 0}
.auth-ico{font-size:26px;flex-shrink:0}
.auth-body{flex:1;min-width:0}
.auth-ttl{font-family:var(--display);font-size:12px;font-weight:700;color:var(--green);letter-spacing:1.5px;text-transform:uppercase;margin-bottom:6px}
.auth-txt{font-family:var(--serif);font-size:13.5px;color:var(--t2);line-height:1.55;margin-bottom:10px}
.auth-txt strong{color:var(--t1)}
.auth-link{display:inline-block;font-family:var(--mono);font-size:10.5px;color:var(--green);text-decoration:none;padding:5px 11px;border:1px solid var(--bd-g);border-radius:var(--r1);letter-spacing:.5px;font-weight:600;transition:all .15s}
.auth-link:hover{background:var(--dim-g);transform:translateX(2px)}
.auth-links{display:flex;gap:8px;flex-wrap:wrap}
@media(max-width:560px){.auth-box{flex-direction:column;gap:8px}.auth-txt{font-size:13px}.auth-links{flex-direction:column}.auth-link{text-align:center}}

/* ══════════════════════════════════════════════════════════ */
/* ══ MONETIZATION LAYER — .pro-* scope                      ══ */
/* ══ Samostalan modul: ako promijenimo pitch, mijenjamo OVDJE ══ */
/* ══════════════════════════════════════════════════════════ */

/* Premium Card — glavni upsell touchpoint (1 po skripti) */
.pro-card{position:relative;background:linear-gradient(180deg,#1a1408 0%,#0F0C04 100%);border:1px solid rgba(218,165,32,.35);border-radius:14px;padding:20px 22px 22px;margin:22px 0;overflow:hidden;transition:transform .2s ease,box-shadow .2s ease}
.pro-card:hover{transform:translateY(-1px);box-shadow:0 12px 32px rgba(218,165,32,.12)}
.pro-card::before{content:'';position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent 15%,#DAA520 50%,transparent 85%)}
.pro-card::after{content:'';position:absolute;top:-40px;right:-40px;width:120px;height:120px;border-radius:50%;background:radial-gradient(circle,rgba(218,165,32,.08) 0%,transparent 70%);pointer-events:none}
.pro-header{display:flex;align-items:center;gap:10px;margin-bottom:12px;flex-wrap:wrap}
.pro-badge{display:inline-flex;align-items:center;gap:5px;padding:3px 9px;background:linear-gradient(135deg,#DAA520,#F0C040);color:#1a1408;font-family:var(--display);font-size:9.5px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;border-radius:4px;flex-shrink:0}
.pro-badge-dot{width:5px;height:5px;border-radius:50%;background:#1a1408}
.pro-eyebrow{font-family:var(--mono);font-size:10px;letter-spacing:1.5px;color:#DAA520;font-weight:700;text-transform:uppercase}
.pro-title{font-family:var(--serif);font-size:16px;color:#F5E6C8;font-weight:600;line-height:1.4;margin-bottom:5px;position:relative;z-index:1}
.pro-title b{color:#F0C040}
.pro-sub{font-family:var(--serif);font-size:13px;color:#A89860;line-height:1.6;margin-bottom:16px;position:relative;z-index:1}
.pro-cta-row{display:flex;align-items:center;gap:14px;flex-wrap:wrap;position:relative;z-index:1}
.pro-cta{display:inline-flex;align-items:center;gap:6px;padding:9px 18px;background:linear-gradient(135deg,#DAA520,#F0C040);color:#1a1408;border-radius:8px;font-family:var(--display);font-size:11.5px;font-weight:700;letter-spacing:.4px;text-decoration:none;border:none;cursor:pointer;transition:all .15s;text-transform:uppercase}
.pro-cta:hover{filter:brightness(1.08);box-shadow:0 6px 16px rgba(218,165,32,.35);transform:translateY(-1px)}
.pro-cta-sec{font-family:var(--mono);font-size:10.5px;letter-spacing:.3px;color:#A89860;line-height:1.4}
.pro-cta-sec b{color:#F0C040;font-weight:700}
@media(max-width:560px){.pro-card{padding:16px 16px 18px;margin:18px 0}.pro-title{font-size:15px}.pro-sub{font-size:12.5px}}

/* Subtle Chip — sekundarni upsell (2 po skripti, inline) */
.pro-chip-wrap{display:flex;flex-direction:column;align-items:flex-start;gap:8px;margin:14px 0 18px;padding:4px 0}
.pro-chip-pre{font-family:var(--serif);font-size:13px;color:var(--t2);font-style:italic;line-height:1.5}
.pro-chip{display:inline-flex;align-items:center;gap:6px;padding:5px 12px;background:linear-gradient(135deg,rgba(218,165,32,.1),rgba(240,192,64,.04));border:1px solid rgba(218,165,32,.35);color:var(--amber-l);font-family:var(--display);font-size:10.5px;font-weight:600;letter-spacing:.3px;border-radius:20px;text-decoration:none;transition:all .15s;cursor:pointer;white-space:nowrap}
.pro-chip:hover{background:linear-gradient(135deg,rgba(218,165,32,.18),rgba(240,192,64,.08));border-color:rgba(240,192,64,.55);transform:translateY(-1px);box-shadow:0 4px 10px rgba(218,165,32,.15)}
.pro-chip-ico{width:14px;height:14px;border-radius:50%;background:linear-gradient(135deg,#DAA520,#F0C040);color:#1a1408;display:inline-flex;align-items:center;justify-content:center;font-size:8px;font-weight:900;flex-shrink:0}
@media print{.pro-card,.pro-chip-wrap{display:none!important}}
/* ══════════════════════════════════════════════════════════ */
/* ══ END MONETIZATION LAYER                                 ══ */
/* ══════════════════════════════════════════════════════════ */

/* ══════════════════════════════════════════════════════════ */
/* ══ POJMOVNIK TAB 7 — sociologijski rječnik                ══ */
/* ══════════════════════════════════════════════════════════ */
.pojm-tools{background:var(--card);border:1px solid var(--bdm);border-radius:var(--r3);padding:14px 16px;margin:16px 0 18px}
.pojm-search-row{display:flex;gap:8px;align-items:center;margin-bottom:12px}
.pojm-search{flex:1;padding:11px 14px;background:var(--inp);border:1px solid var(--bdm);border-radius:var(--r2);color:var(--t1);font-family:var(--serif);font-size:14px;outline:none;transition:border-color .18s;box-sizing:border-box}
.pojm-search:focus{border-color:var(--bd-am)}
.pojm-search::placeholder{color:var(--t3);font-style:italic}
.pojm-clear{padding:10px 14px;background:transparent;border:1px solid var(--bdm);color:var(--t3);border-radius:var(--r2);font-family:var(--mono);font-size:11px;font-weight:700;cursor:pointer;transition:all .15s}
.pojm-clear:hover{background:var(--dim-am);color:var(--amber-l);border-color:var(--bd-am)}
.pojm-filters{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px}
.pojm-filter{padding:6px 12px;background:transparent;border:1px solid var(--bdm);color:var(--t2);border-radius:20px;font-family:var(--mono);font-size:10.5px;font-weight:600;letter-spacing:.4px;cursor:pointer;transition:all .15s;white-space:nowrap}
.pojm-filter:hover{border-color:var(--bd-am);color:var(--amber-l)}
.pojm-filter.on{background:linear-gradient(135deg,var(--amber-d),var(--amber));color:#0C0A04;border-color:var(--amber);font-weight:700}
.pojm-filter .n{margin-left:4px;opacity:.7;font-weight:500}
.pojm-filter.on .n{opacity:.85}
.pojm-stats{font-family:var(--mono);font-size:10.5px;color:var(--t3);letter-spacing:.3px}
.pojm-stats b{color:var(--amber-l);font-weight:700}
.pojm-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px;margin-top:12px}
.pojm{background:var(--card);border:1px solid var(--bdm);border-radius:var(--r3);padding:14px 16px;transition:all .2s ease;position:relative;min-height:98px;display:flex;flex-direction:column}
.pojm:hover{border-color:var(--bd-am);transform:translateY(-2px);box-shadow:0 6px 18px rgba(218,165,32,.12)}
.pojm.hidden{display:none}
.pojm-head{display:flex;justify-content:space-between;align-items:flex-start;gap:8px;margin-bottom:6px}
.pojm-word{font-family:var(--display);font-size:14.5px;font-weight:700;color:var(--amber-l);letter-spacing:.2px;line-height:1.25;flex:1;min-width:0}
.pojm-chip{flex-shrink:0;font-family:var(--mono);font-size:8.5px;color:var(--t3);padding:3px 8px;background:var(--ele);border:1px solid var(--bd);border-radius:var(--r1);text-decoration:none;letter-spacing:.5px;font-weight:700;transition:all .15s}
.pojm-chip:hover{background:var(--dim-am);color:var(--amber-l);border-color:var(--bd-am)}
.pojm-def{font-family:var(--serif);font-size:13px;color:var(--t2);line-height:1.55;flex:1}
.pojm-def b,.pojm-def strong{color:var(--t1);font-weight:600}
.pojm-empty{text-align:center;padding:36px 18px;font-family:var(--serif);color:var(--t3);font-style:italic;font-size:14px;background:var(--sur);border:1px dashed var(--bd);border-radius:var(--r3);margin-top:16px}
.pojm-highlight{background:rgba(218,165,32,.28);color:#F0E0B0;padding:0 2px;border-radius:2px}
@media(max-width:560px){.pojm-grid{grid-template-columns:1fr;gap:10px}.pojm-search-row{flex-direction:column;align-items:stretch}.pojm-clear{width:100%}}
/* ══ END POJMOVNIK ══ */

/* ══ LENS BOX — embedded perspektive reminder in Gradivo ══ */
.lens-box{display:flex;align-items:center;gap:14px;padding:14px 18px;background:linear-gradient(135deg,rgba(124,92,191,.08),rgba(124,92,191,.02));border:1px solid rgba(124,92,191,.25);border-left:3px solid #7C5CBF;border-radius:var(--r3);margin:18px 0}
.lens-ico{font-size:22px;flex-shrink:0}
.lens-body{flex:1;min-width:0}
.lens-title{font-family:var(--display);font-size:11px;font-weight:700;color:#C5B0E8;letter-spacing:1.5px;text-transform:uppercase;margin-bottom:4px}
.lens-txt{font-family:var(--serif);font-size:12.5px;color:var(--t2);line-height:1.55}
.lens-txt strong{color:#C5B0E8;font-weight:600}
.lens-cta{padding:7px 14px;background:transparent;border:1px solid rgba(124,92,191,.4);color:#C5B0E8;border-radius:var(--r1);font-family:var(--mono);font-size:10px;font-weight:700;letter-spacing:.5px;text-transform:uppercase;cursor:pointer;white-space:nowrap;transition:all .15s;flex-shrink:0}
.lens-cta:hover{background:rgba(124,92,191,.12);border-color:#7C5CBF;transform:translateY(-1px)}
@media(max-width:560px){.lens-box{flex-direction:column;align-items:stretch;gap:10px}.lens-cta{width:100%}}
/* ══ END LENS ══ */

/* ══ RESTORED CSS — missing class definitions ══ */
.session-summary{display:none;background:linear-gradient(135deg,rgba(218,165,32,.1),rgba(232,184,48,.03));border:1.5px solid var(--bd-am);border-radius:var(--r5);padding:28px 32px;margin:24px 0;text-align:center;position:relative;overflow:hidden}
.ss-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:20px}
.ss-title{font-family:var(--display);font-size:11px;font-weight:600;letter-spacing:3px;color:var(--amber);text-transform:uppercase;margin-bottom:18px}
.ss-num{font-family:var(--display);font-size:28px;font-weight:900;background:linear-gradient(135deg,var(--amber-l),var(--honey));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
.ss-lbl{font-family:var(--mono);font-size:9px;color:var(--t3);letter-spacing:1px;text-transform:uppercase;margin-top:4px}
.ss-stat{background:var(--card);border:1px solid var(--bdm);border-radius:var(--r3);padding:14px 10px}
.scroll-hint{position:relative;margin-bottom:20px}
.session-summary.show{display:block;animation:fadeUp .4s ease}
/* ══ END RESTORED ══ */
</style>
<style>@media(max-width:560px){.sec-badge,.read-time{white-space:normal;min-width:0;flex-shrink:1}}</style>
</head>
<body>
<div class="shell">
<div class="sb-hamburger" onclick="toggleSidebar()"><span></span><span></span><span></span></div>
<div class="sb-overlay" id="overlay" onclick="closeSidebar()"></div>
<nav class="sidebar" id="sidebar">
  <div class="sb-brand"><div class="sb-logo">🏛</div><div><div class="sb-name">Maturiraj.hr</div><div class="sb-sub">sociologija</div></div></div>
  <div class="sb-prog-wrap"><div class="sb-prog-label"><span>napredak</span><span id="prog-pct">0%</span></div><div class="sb-prog-track"><div class="sb-prog-bar" id="prog-bar" style="width:0%"></div></div></div>
  <div class="sb-era">// 1. Sociološka imaginacija</div>
  <a class="sb-item" href="#" onclick="parent.postMessage({tip:'soc-poglavlje',id:'poglavlje-01'},'*');return false"><span class="sb-dot"></span>S01 · Sociološki pogled</a>
  <a class="sb-item active" href="#" onclick="parent.postMessage({tip:'soc-poglavlje',id:'poglavlje-02'},'*');return false"><span class="sb-dot"></span>S02 · Metode istraživanja</a>
  <div class="sb-era">// 2. Pojedinac i društvo</div>
  <a class="sb-item" href="#" onclick="parent.postMessage({tip:'soc-poglavlje',id:'poglavlje-03'},'*');return false"><span class="sb-dot"></span>S03 · Razvoj društava</a>
  <a class="sb-item" href="#" onclick="parent.postMessage({tip:'soc-poglavlje',id:'poglavlje-04'},'*');return false"><span class="sb-dot"></span>S04 · Kultura i devijantnost</a>
  <a class="sb-item" href="#" onclick="parent.postMessage({tip:'soc-poglavlje',id:'poglavlje-05'},'*');return false"><span class="sb-dot"></span>S05 · Socijalizacija i identitet</a>
  <div class="sb-era">// 3. Stratifikacija</div>
  <a class="sb-item" href="#" onclick="parent.postMessage({tip:'soc-poglavlje',id:'poglavlje-06'},'*');return false"><span class="sb-dot"></span>S06 · Stratifikacija i pokretljivost</a>
  <a class="sb-item" href="#" onclick="parent.postMessage({tip:'soc-poglavlje',id:'poglavlje-07'},'*');return false"><span class="sb-dot"></span>S07 · Siromaštvo i isključenost</a>
  <div class="sb-era">// 4. Institucije</div>
  <a class="sb-item" href="#" onclick="parent.postMessage({tip:'soc-poglavlje',id:'poglavlje-08'},'*');return false"><span class="sb-dot"></span>S08 · Obitelj i brak</a>
  <a class="sb-item" href="#" onclick="parent.postMessage({tip:'soc-poglavlje',id:'poglavlje-09'},'*');return false"><span class="sb-dot"></span>S09 · Obrazovanje i školstvo</a>
  <a class="sb-item" href="#" onclick="parent.postMessage({tip:'soc-poglavlje',id:'poglavlje-10'},'*');return false"><span class="sb-dot"></span>S10 · Religija i ideologija</a>
  <div class="sb-era">// 5. Analiza društva</div>
  <a class="sb-item" href="#" onclick="parent.postMessage({tip:'soc-poglavlje',id:'poglavlje-11'},'*');return false"><span class="sb-dot"></span>S11 · Rad i ekonomija</a>
  <a class="sb-item" href="#" onclick="parent.postMessage({tip:'soc-poglavlje',id:'poglavlje-12'},'*');return false"><span class="sb-dot"></span>S12 · Društvene promjene</a>
  <div style="padding:10px 14px;margin-top:auto">
    <a href="/discere/sociologija" target="_blank" rel="noopener" style="display:flex;align-items:center;gap:8px;padding:10px 12px;background:rgba(233,180,70,.06);border:1px solid rgba(233,180,70,.18);border-radius:8px;text-decoration:none;transition:border-color .15s" onmouseover="this.style.borderColor='rgba(233,180,70,.4)'" onmouseout="this.style.borderColor='rgba(233,180,70,.18)'">
      <div style="width:22px;height:22px;border-radius:6px;background:linear-gradient(135deg,#DAA520,#f5d170);display:flex;align-items:center;justify-content:center;font-family:var(--display);font-size:11px;font-weight:900;color:#120900;flex-shrink:0">D</div>
      <div style="min-width:0"><div style="font-family:var(--display);font-size:9px;font-weight:700;color:#DAA520;letter-spacing:1px">DISCERE</div><div style="font-family:var(--mono);font-size:8px;color:var(--t3);line-height:1.4">Zadaci s matura 2010.–2025.</div></div>
    </a>
  </div>
  <div class="sb-footer">02 / 18 · metode istraživanja<br>maturiraj.hr · sociologija · v1</div>
</nav>

<main class="main">
<div class="content-wrap">
  <div class="bc"><span>maturiraj.hr</span><span class="bc-sep">/</span><span>sociologija</span><span class="bc-sep">/</span><span class="bc-cur">S02 · Metode istraživanja</span></div>

  <!-- Context banner (shows if ?from=S01) -->
  <div id="from-banner" class="from-banner" style="display:none">
    <span class="from-banner-ico">←</span>
    <span>Dolaziš iz <strong>S01 · Sociološka imaginacija</strong>. Nastavljaš s metodama istraživanja.</span>
  </div>

  <div class="hero">
    <div class="hero-orb-a"></div><div class="hero-orb-b"></div>
    <div class="hero-chapter">S02 &nbsp;·&nbsp; Područje 1 &nbsp;·&nbsp; Temelj</div>
    <div class="hero-title">Metode<br><span>istraživanja</span></div>
    <div class="hero-sub">Kako sociolozi prikupljaju podatke? Anketa, eksperiment, promatranje — i zašto je pouzdanost ≠ valjanost. Sve što trebaš za maturu.</div>
    <div class="hero-meta">
      <span class="hchip am">⏱ 25 min</span>
      
      <span class="hchip vi">📊 ~5 bodova</span>
    </div>
    <div class="hero-progress-row">
      <div class="hero-ring" id="hero-ring">
        <svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="22" fill="none" stroke="rgba(218,165,32,.12)" stroke-width="4"/><circle cx="26" cy="26" r="22" fill="none" stroke="url(#ring-grad)" stroke-width="4" stroke-linecap="round" stroke-dasharray="138.23" stroke-dashoffset="138.23" id="hero-ring-circle"/><defs><linearGradient id="ring-grad" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" style="stop-color:#8B6914"/><stop offset="100%" style="stop-color:#F0C040"/></linearGradient></defs></svg>
        <div class="hero-ring-text" id="hero-ring-text">0%</div>
      </div>
      <div>
        <div style="font-family:var(--mono);font-size:10px;color:var(--t3)" id="hero-prog-lbl">0 / 5 tabova završeno</div>
        <div class="pt" style="margin-top:4px"><div class="pb" id="hero-pb" style="width:0%"></div></div>
      </div>
    </div>
  </div>
  <div class="countdown" id="countdown" aria-label="Do mature" style="display:none"></div>


  <div class="tabs-wrap" id="tabs-wrap">
  <div class="tabs" id="tabbar">
    <div class="tab on" onclick="sw(0)" id="tab-0">📖 Gradivo<span class="tab-badge">✓</span></div>
    <div class="tab" onclick="sw(1)" id="tab-1">🔬 Perspektive<span class="tab-badge">✓</span></div>
    <div class="tab" onclick="sw(2)" id="tab-2">📍 Scenariji<span class="tab-badge">✓</span></div>
    <div class="tab" onclick="sw(3)" id="tab-3">🃏 Kartice<span class="tab-badge">✓</span></div>
    <div class="tab" onclick="sw(4)" id="tab-4">⚡ Drill<span class="tab-badge">✓</span></div>
    <div class="tab" onclick="sw(5)" id="tab-5">🎯 Poveži<span class="tab-badge">✓</span></div>
    <div class="tab" onclick="sw(6)" id="tab-6">🧠 Kviz<span class="tab-badge">✓</span></div>
    <div class="tab" onclick="sw(7)" id="tab-7">✅ Checkpoint<span class="tab-badge">✓</span></div>
    <div class="tab" onclick="sw(8)" id="tab-8">📚 Pojmovnik<span class="tab-badge">✓</span></div>

  </div>
  </div>
  <div class="tabs-spacer"></div>

  <!-- ═══════ TAB 0 · GRADIVO ═══════ -->
  <div class="layer on" id="l0">
    <div class="tags"><span class="pill p-am">varijable</span><span class="pill p-ho">metode</span><span class="pill p-v">mjerenje</span><span class="pill p-g">Kuhn</span><span class="pill p-b">Merton</span><span class="pill p-cr">kvant/kval</span></div>

    <div class="lens-box">
      <div class="lens-ico">🔬</div>
      <div class="lens-body">
        <div class="lens-title">Kako 3 perspektive gledaju metode istraživanja?</div>
        <div class="lens-txt"><strong>Funkcionalizam</strong> · Kvantitativne metode · <strong>Konflikt</strong> · Kvantitativne + kvalitativne · <strong>Interakcionizam</strong> · Kvalitativne</div>
      </div>
      <button class="lens-cta" onclick="sw(1)" aria-label="Otvori tab Perspektive">Puna analiza →</button>
    </div>


    <div class="slbl">01 · Što je znanost? <span class="read-time">⏱ 2 min</span></div>
    <div class="box-int">
      <div class="box-int-lbl">🔬 Definicija</div>
      <div class="box-int-txt"><strong>Znanost</strong> = poseban sustav znanja koji se temelji na sustavnoj upotrebi <em>metoda istraživanja</em>, teorijskom mišljenju i logičkom zaključivanju. Sociologija koristi iste principe kao i prirodne znanosti, ali predmet proučavanja su <strong>ljudi i društveni odnosi</strong>.<br><br>Dva duhovna pokreta oblikovala su modernu znanost: <strong>prosvjetiteljstvo</strong> (znanost kao progresivna sila, kritičko preispitivanje svega, sloboda mišljenja) i <strong>pozitivizam</strong> (znanost kao posao specijalista koji otkrivaju racionalne zakonitosti). Povijesni prijelaz s prosvjetiteljstva na pozitivizam poklapa se s <em>industrijskom revolucijom</em>.</div>
    </div>

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">02 · Mertonove norme znanosti</div>
<span class="read-time">⏱ 2 min</span><div class="sec-line"></div></div>
    <div class="pro-chip-wrap">
      <span class="pro-chip-pre">Treba ti <b>etos znanosti</b> objašnjen kroz primjer?</span>
      <a href="/ai-profesor?ctx=s02_merton" target="_blank" rel="noopener" class="pro-chip" onclick="track('upsell_click',{ctx:'pro_chip_s02_merton',variant:'chip',target:'ai_profesor'},'conversion')"><span class="pro-chip-ico">✦</span>Pitaj AI profesora</a>
    </div>
    <div class="prose"><strong>Robert Merton</strong> definira <em>etos znanosti</em> — skup vrijednosti i normi obvezujućih za svakog znanstvenika:</div>
    <div class="con">
      <div class="cr"><div class="ck">1️⃣ Univerzalizam</div><div class="cv">Znanstvene ideje se vrednuju po <strong>impersonalnim kriterijima</strong> — nije bitno tko si, bitno je koliko je tvoje otkriće dobro. Jednaka mjerila za sve.</div></div>
      <div class="cr"><div class="ck">2️⃣ Zajedništvo</div><div class="cv">Otkrića su <strong>javno dobro</strong> — „komunizam znanosti". Znanstvenik ne smije skrivati rezultate za vlastitu korist.</div></div>
      <div class="cr"><div class="ck">3️⃣ Bezinteresnost</div><div class="cv">Cilj je <strong>istina i spoznaja</strong>, a ne bogatstvo, moć ili slava. Znanstvenik ne smije iskrivljavati rezultate za profit.</div></div>
      <div class="cr"><div class="ck">4️⃣ Organ. skepticizam</div><div class="cv">Znanost <strong>ništa ne uzima zdravo za gotovo</strong> — u svemu traži greške i propuste. Nema svetih istina.</div></div>
    </div>

    <div class="box-tip"><div class="bt-ico">💡</div><div class="bt-body"><div class="bt-title">Thomas Kuhn — znanstvene revolucije</div>
<div class="bt-txt">Kuhn <strong>opovrgava</strong> ideju da znanost napreduje polaganom akumulacijom znanja. Umjesto toga uvodi pojam <em>paradigme</em> — karakteristični pogled na svijet neke znanosti. Kada se pojave anomalije koje paradigma ne može objasniti → <strong>kriza</strong> → <strong>znanstvena revolucija</strong> → nova paradigma. Primjer: geocentrični → heliocentrični sustav (Kopernik).</div></div></div>

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">03 · Osnovni pojmovi istraživanja</div><span class="read-time">⏱ 3 min</span><div class="sec-line"></div></div>
    <div class="sg">
      <div class="sc"><div class="sc-ico si-am">KONCEPT</div><div class="sc-name">Koncept</div><div class="sc-desc">Apstraktna ideja koja označava dio stvarnosti u idealiziranom obliku</div></div>
      <div class="sc"><div class="sc-ico si-ho">GENERAL.</div><div class="sc-name">Generalizacija</div><div class="sc-desc">Iskaz koji opisuje odnos između 2+ koncepata. Empirijska = temelji se na opažanju</div></div>
      <div class="sc"><div class="sc-ico si-v">HIPOTEZA</div><div class="sc-name">Hipoteza</div><div class="sc-desc">Generalizacija koja se temelji na pretpostavci — treba je empirijski dokazati ili odbaciti</div></div>
      <div class="sc"><div class="sc-ico si-g">VARIJABLA</div><div class="sc-name">Varijabla</div><div class="sc-desc">Koncept čije su vrijednosti promjenjive (npr. dob, dohodak, obrazovanje, spol)</div></div>
      <div class="sc"><div class="sc-ico si-r">NEZAVISNA</div><div class="sc-name">Nezavisna varijabla</div><div class="sc-desc">Ona koju smatramo UZROKOM promjene (npr. dohodak roditelja)</div></div>
      <div class="sc"><div class="sc-ico si-b">ZAVISNA</div><div class="sc-name">Zavisna varijabla</div><div class="sc-desc">Ona koju smatramo POSLJEDICOM — ovisi o nezavisnoj (npr. školski uspjeh)</div></div>
    </div>

    <div class="box-int">
      <div class="box-int-lbl">📏 Mjerenje, pouzdanost, valjanost i korelacija</div>
      <div class="box-int-txt"><strong>Mjerenje</strong> = proces određivanja vrijednosti varijable u nekom posebnom slučaju.<br><br><em>Pouzdanost</em> = mjerni instrument mjeri <strong>uvijek na isti način</strong> (konzistentnost). Primjer: vaga koja uvijek pokazuje istu težinu za isti predmet.<br><br><em>Valjanost</em> = mjerni instrument mjeri <strong>točno ono što smo htjeli izmjeriti</strong>. Primjer: IQ test koji zapravo mjeri inteligenciju, a ne samo sposobnost rješavanja testova.<br><br><strong>Operacionalizacija</strong> = proces pretvaranja apstraktnog koncepta u mjerljivu varijablu. Primjer: koncept „siromaštvo" → operacionaliziramo kao „mjesečni prihod ispod 3500 kn".<br><br><strong>Korelacija</strong> = odnos između varijabli koji se pravilno pojavljuje. ALI: <em>korelacija ≠ uzročnost!</em> Primjer: porast prodaje sladoleda korelira s porastom utapanja — ali sladoled ne uzrokuje utapanja (oboje uzrokuje ljeto).</div>
    </div>

    <div class="box-warn"><div class="bw-ico">⚠️</div><div class="bw-body"><div class="bw-title">Top 3 greške na maturi — metode</div><div class="bw-txt">1. Zamjena <strong>pouzdanosti</strong> (= konzistentno, uvijek isto) i <strong>valjanosti</strong> (= mjeri pravu stvar). 2. Miješanje <strong>korelacije</strong> i <strong>uzročnosti</strong> — samo zato što se dva fenomena pojavljuju zajedno ne znači da jedno uzrokuje drugo. 3. Ne prepoznati <strong>promatranje sa sudjelovanjem</strong> po ključnoj riječi „participira".</div></div></div>

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">04 · Metode istraživanja — usporedba</div><span class="read-time">⏱ 4 min</span><div class="sec-line"></div></div>

    <!-- SVG: 4 metode istraživanja -->
    <div class="av-canvas">
      <div class="av-title">&#128270; 4 glavne metode istraživanja (klikni za detalje)</div>
      <svg viewBox="0 0 680 130" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto">
        <g class="svg-hotspot" onclick="showSvgTt(event,&#x27;Anketa&#x27;,&#x27;KVANTITATIVNA metoda. Standardizirani upitnik, veliki uzorak (1000+), brza, omogucuje generalizaciju i statisticku analizu. Slabosti: površna (samo ono što pitaš), ne otkriva ZASTO. Primjer: izborna anketa s 1200 ispitanika.&#x27;)">
          <rect x="8" y="10" width="155" height="110" rx="12" fill="rgba(218,165,32,.07)" stroke="rgba(218,165,32,.22)" stroke-width="1.5"/>
          <text x="86" y="34" text-anchor="middle" font-family="Outfit" font-size="11" fill="#F0C040" font-weight="700">ANKETA</text>
          <text x="86" y="52" text-anchor="middle" font-family="Lora" font-size="8.5" fill="#A89860">Kvantitativna</text>
          <text x="86" y="70" text-anchor="middle" font-family="Lora" font-size="9" fill="#F0E0B0">Veliki uzorak</text>
          <text x="86" y="84" text-anchor="middle" font-family="Lora" font-size="9" fill="#F0E0B0">Standardizirani upitnik</text>
          <text x="86" y="98" text-anchor="middle" font-family="Lora" font-size="9" fill="#F0E0B0">Brza, plitka</text>
          <text x="86" y="116" text-anchor="middle" font-family="JetBrains Mono" font-size="7.5" fill="#5A4828">klikni &#8599;</text>
        </g>
        <g class="svg-hotspot" onclick="showSvgTt(event,&#x27;Intervju&#x27;,&#x27;KVALITATIVNA metoda. Dubinski razgovor, mali uzorak (10-50), otkriva ZASTO i ZNACENJE. Vrste: strukturirani (fiksna pitanja), polustrukturirani, dubinski (slobodno). Slabosti: spori, teško generalizirati, subjektivnost istraživaca.&#x27;)">
          <rect x="176" y="10" width="155" height="110" rx="12" fill="rgba(124,92,191,.07)" stroke="rgba(124,92,191,.22)" stroke-width="1.5"/>
          <text x="254" y="34" text-anchor="middle" font-family="Outfit" font-size="11" fill="#9B59B6" font-weight="700">INTERVJU</text>
          <text x="254" y="52" text-anchor="middle" font-family="Lora" font-size="8.5" fill="#A89860">Kvalitativna</text>
          <text x="254" y="70" text-anchor="middle" font-family="Lora" font-size="9" fill="#F0E0B0">Mali uzorak (10-50)</text>
          <text x="254" y="84" text-anchor="middle" font-family="Lora" font-size="9" fill="#F0E0B0">Dubinski razgovor</text>
          <text x="254" y="98" text-anchor="middle" font-family="Lora" font-size="9" fill="#F0E0B0">Otkriva ZASTO</text>
          <text x="254" y="116" text-anchor="middle" font-family="JetBrains Mono" font-size="7.5" fill="#5A4828">klikni &#8599;</text>
        </g>
        <g class="svg-hotspot" onclick="showSvgTt(event,&#x27;Promatranje&#x27;,&#x27;Može biti KVALITATIVNO ili KVANTITATIVNO. Vrste: PROMATRANJE SA SUDJELOVANJEM (etnografija, istraživač “živi” s grupom — Goffman u psih. bolnici), bez sudjelovanja (samo gleda). Slabosti: Hawthorne efekt (ljudi se mijenjaju kad znaju da su promatrani), eticka pitanja.&#x27;)">
          <rect x="344" y="10" width="155" height="110" rx="12" fill="rgba(39,174,96,.07)" stroke="rgba(39,174,96,.22)" stroke-width="1.5"/>
          <text x="422" y="34" text-anchor="middle" font-family="Outfit" font-size="11" fill="#27AE60" font-weight="700">PROMATRANJE</text>
          <text x="422" y="52" text-anchor="middle" font-family="Lora" font-size="8.5" fill="#A89860">Kval. ili kvant.</text>
          <text x="422" y="70" text-anchor="middle" font-family="Lora" font-size="9" fill="#F0E0B0">Sa/bez sudjelovanja</text>
          <text x="422" y="84" text-anchor="middle" font-family="Lora" font-size="9" fill="#F0E0B0">Etnografija</text>
          <text x="422" y="98" text-anchor="middle" font-family="Lora" font-size="9" fill="#F0E0B0">Hawthorne efekt</text>
          <text x="422" y="116" text-anchor="middle" font-family="JetBrains Mono" font-size="7.5" fill="#5A4828">klikni &#8599;</text>
        </g>
        <g class="svg-hotspot" onclick="showSvgTt(event,&#x27;Eksperiment&#x27;,&#x27;KVANTITATIVNA metoda. Kontrolirani uvjeti, dvije grupe (eksperimentalna + kontrolna), manipulacija nezavisnom varijablom da se izmjeri ucinak na zavisnu. Klasični primjer: Pigmalion efekt (Rosenthal & Jacobson). Slabosti: artificielni uvjeti, teško replikabilan u realnom drustvu.&#x27;)">
          <rect x="512" y="10" width="160" height="110" rx="12" fill="rgba(192,57,43,.07)" stroke="rgba(192,57,43,.22)" stroke-width="1.5"/>
          <text x="592" y="34" text-anchor="middle" font-family="Outfit" font-size="11" fill="#C0392B" font-weight="700">EKSPERIMENT</text>
          <text x="592" y="52" text-anchor="middle" font-family="Lora" font-size="8.5" fill="#A89860">Kvantitativna</text>
          <text x="592" y="70" text-anchor="middle" font-family="Lora" font-size="9" fill="#F0E0B0">Kontrolirani uvjeti</text>
          <text x="592" y="84" text-anchor="middle" font-family="Lora" font-size="9" fill="#F0E0B0">Dvije grupe</text>
          <text x="592" y="98" text-anchor="middle" font-family="Lora" font-size="9" fill="#F0E0B0">Nez. → zav. varijabla</text>
          <text x="592" y="116" text-anchor="middle" font-family="JetBrains Mono" font-size="7.5" fill="#5A4828">klikni &#8599;</text>
        </g>
      </svg>
    </div>

    <div class="prose">Sociolog bira metodu ovisno o istraživačkom pitanju. Moraš znati prepoznati metodu <strong>po opisu situacije</strong> — to dolazi na svakom roku.</div>

    <!-- COMPARE TABLE: 5 methods -->
    <div style="overflow-x:auto;margin:14px 0" class="scroll-hint">
    <div class="cmp" style="grid-template-columns:minmax(100px,20%) 1fr 1fr 1fr;min-width:640px">
      <div class="cmp-cell cmp-hd">Metoda</div><div class="cmp-cell cmp-hd">Opis</div><div class="cmp-cell cmp-hd">Prednost</div><div class="cmp-cell cmp-hd">Slabost</div>
      <div class="cmp-cell"><strong>📋 Anketa</strong></div><div class="cmp-cell">Upitnik, veliki uzorak, brzo. Glasačke preferencije, stavovi.</div><div class="cmp-cell"><em>Velik uzorak, kvantitativni podaci, ponovljivost</em></div><div class="cmp-cell">Površna — ne zahvaća dubinu, ovisi o iskrenosti</div>
      <div class="cmp-cell"><strong>👁 Promatranje</strong></div><div class="cmp-cell">Istraživač <em>participira</em> u životu grupe. Goffman: mentalne bolnice.</div><div class="cmp-cell"><em>Duboko razumijevanje, autentičnost, Verstehen</em></div><div class="cmp-cell">Subjektivno, mali uzorak, teško ponovljivo</div>
      <div class="cmp-cell"><strong>🔬 Eksperiment</strong></div><div class="cmp-cell">Kontrolirani uvjeti, eksperimentalna i kontrolna grupa.</div><div class="cmp-cell"><em>Precizno, kontrola varijabli, uzročnost</em></div><div class="cmp-cell">Umjetni uvjeti, etički problemi, Hawthorne efekt</div>
      <div class="cmp-cell"><strong>📊 Sek. analiza</strong></div><div class="cmp-cell">Već prikupljeni podaci — statistike, dokumenti. Durkheim: samoubojstva.</div><div class="cmp-cell"><em>Jeftino, brzo, veliki uzorci, longitudinalno</em></div><div class="cmp-cell">Nema kontrole kvalitete, podaci za drugi cilj</div>
      <div class="cmp-cell"><strong>📄 Analiza sadržaja</strong></div><div class="cmp-cell">Sustavno proučavanje tekstova, medija. Prikaz žena u reklamama.</div><div class="cmp-cell"><em>Objektivna, ponovljiva, nenametljiva</em></div><div class="cmp-cell">Ne zahvaća kontekst nastanka, interpretacija</div>
    </div>
    </div>

    <div class="box-tip"><div class="bt-ico">💡</div><div class="bt-body"><div class="bt-title">Maturski trick — prepoznaj metodu po ključnim riječima</div><div class="bt-txt"><strong>„Participira", „živi s grupom"</strong> → promatranje sa sudjelovanjem. <strong>„U kratkom vremenu, veliki uzorak, glasačke preferencije"</strong> → anketa. <strong>„Kontrolirani uvjeti", „eksperimentalna i kontrolna grupa"</strong> → eksperiment. <strong>„Koristi statistike, dokumente, već prikupljene podatke"</strong> → sekundarna analiza. <strong>„Sustavno proučava tekstove, medije"</strong> → analiza sadržaja.</div></div></div>

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">05 · Kvantitativno vs kvalitativno</div>

<span class="read-time">⏱ 2 min</span><div class="sec-line"></div></div>
    <div class="pro-card">
      <div class="pro-header">
        <span class="pro-badge"><span class="pro-badge-dot"></span>Pro</span>
        <span class="pro-eyebrow">AI profesor</span>
      </div>
      <div class="pro-title">Miješaju ti se <b>kvantitativne i kvalitativne metode</b>?</div>
      <div class="pro-sub">AI profesor kroz konkretna istraživanja pokaže kad koristiti anketu, a kad intervju — i što očekivati na maturi.</div>
      <div class="pro-cta-row">
        <a href="/ai-profesor?ctx=s02_metode" target="_blank" rel="noopener" class="pro-cta" onclick="track('upsell_click',{ctx:'pro_card_s02_metode',variant:'card',target:'ai_profesor'},'conversion')">Pokreni razgovor →</a>
        <span class="pro-cta-sec">3 min odgovor · <b>u Pro planu</b></span>
      </div>
    </div>

    <!-- SVG: Kvantitativno vs Kvalitativno -->
    <div class="av-canvas">
      <div class="av-title">📊 vs 🔍 Dva pristupa istraživanju</div>
      <svg viewBox="0 0 680 200" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto">
        <rect x="20" y="15" width="300" height="170" rx="14" fill="rgba(218,165,32,.06)" stroke="rgba(218,165,32,.22)" stroke-width="1.5"/>
        <text x="170" y="42" text-anchor="middle" font-family="Outfit" font-size="13" fill="#F0C040" font-weight="700">📊 KVANTITATIVNO</text>
        <text x="170" y="66" text-anchor="middle" font-family="Lora" font-size="11" fill="#A89860">Brojevi, statistika, mjerenje</text>
        <text x="170" y="90" text-anchor="middle" font-family="Lora" font-size="11" fill="#F0E0B0">Anketa · Eksperiment</text>
        <text x="170" y="110" text-anchor="middle" font-family="Lora" font-size="10" fill="#A89860">Velik uzorak · objektivno</text>
        <text x="170" y="130" text-anchor="middle" font-family="Lora" font-size="10" fill="#A89860">Generalizacija na populaciju</text>
        <text x="170" y="155" text-anchor="middle" font-family="JetBrains Mono" font-size="9" fill="#5A4828">„Koliko?" · „Koliko često?"</text>
        <text x="170" y="175" text-anchor="middle" font-family="JetBrains Mono" font-size="8" fill="#8B6914">Durkheim · pozitivizam</text>

        <text x="340" y="105" text-anchor="middle" font-family="Outfit" font-size="20" fill="#5A4828">vs</text>

        <rect x="360" y="15" width="300" height="170" rx="14" fill="rgba(124,92,191,.06)" stroke="rgba(124,92,191,.22)" stroke-width="1.5"/>
        <text x="510" y="42" text-anchor="middle" font-family="Outfit" font-size="13" fill="#9B59B6" font-weight="700">🔍 KVALITATIVNO</text>
        <text x="510" y="66" text-anchor="middle" font-family="Lora" font-size="11" fill="#A89860">Značenja, interpretacije, razumijevanje</text>
        <text x="510" y="90" text-anchor="middle" font-family="Lora" font-size="11" fill="#F0E0B0">Promatranje · Intervju · Studija slučaja</text>
        <text x="510" y="110" text-anchor="middle" font-family="Lora" font-size="10" fill="#A89860">Mali uzorak · dubinsko</text>
        <text x="510" y="130" text-anchor="middle" font-family="Lora" font-size="10" fill="#A89860">Razumijevanje konteksta</text>
        <text x="510" y="155" text-anchor="middle" font-family="JetBrains Mono" font-size="9" fill="#5A4828">„Zašto?" · „Kako?"</text>
        <text x="510" y="175" text-anchor="middle" font-family="JetBrains Mono" font-size="8" fill="#8B6914">Weber · Verstehen</text>
      </svg>
    </div>

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">06 · Uzorkovanje</div><span class="read-time">⏱ 1 min</span><div class="sec-line"></div></div>
    <div class="prose"><strong>Uzorak</strong> = dio populacije koji predstavlja cjelinu. Mora biti <em>reprezentativan</em> — da rezultati vrijede za cijelu populaciju.</div>
    <div class="sg">
      <div class="sc"><div class="sc-ico si-am">SLUČAJNI</div><div class="sc-name">Slučajni uzorak</div><div class="sc-desc">Svaki član populacije ima jednaku šansu biti odabran. Najpouzdaniji, ali teško izvediv</div></div>
      <div class="sc"><div class="sc-ico si-v">STRATIF.</div><div class="sc-name">Stratificirani uzorak</div><div class="sc-desc">Populacija se dijeli na podgrupe (strate) pa se iz svake bira proporcionalno</div></div>
      <div class="sc"><div class="sc-ico si-ho">PRIGODNI</div><div class="sc-name">Prigodni uzorak</div><div class="sc-desc">Tko je dostupan — najjednostavniji, ali najmanje reprezentativan</div></div>
    </div>

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">07 · Induktivno vs deduktivno</div><span class="read-time">⏱ 1 min</span><div class="sec-line"></div></div>
    <div class="con">
      <div class="cr"><div class="ck">🔼 Induktivno</div><div class="cv">Od <strong>pojedinačnog prema općem</strong>. Promatraš primjere → izvlačiš zaključak. Primjer: „Svi labudovi koje sam vidio su bijeli → svi su labudovi bijeli." <strong>Problem:</strong> jedan crni labud ruši generalizaciju.</div></div>
      <div class="cr"><div class="ck">🔽 Deduktivno</div><div class="cv">Od <strong>općeg prema pojedinačnom</strong>. Imaš teoriju → testiraš hipotezu. Primjer: „Svi sisavci dišu plućima. Kit je sisavac. → Kit diše plućima." Logički nužan zaključak.</div></div>
    </div>

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">08 · Goffman — totalne institucije</div><span class="read-time">⏱ 2 min</span><div class="sec-line"></div></div>
    <div class="prose"><strong>Erving Goffman</strong> u knjizi <em>Asylums</em> (koristio metodu <strong>promatranja sa sudjelovanjem</strong>!) istražuje zatvorene mentalne bolnice i uvodi pojam <strong>totalnih institucija</strong>.</div>
    <div class="sg">
      <div class="sc"><div class="sc-ico si-r">ZNAČAJKE</div><div class="sc-name">Totalne institucije</div><div class="sc-desc">Nepostojanje privatnog života · zajednički život · planirane aktivnosti · podjela na štićenike i osoblje</div></div>
      <div class="sc"><div class="sc-ico si-v">PRIMJERI</div><div class="sc-name">Bolnice, zatvori, vojarne</div><div class="sc-desc">Kontaminacija osobnosti · resocijalizacija · nestanak individualnosti</div></div>
      <div class="sc"><div class="sc-ico si-b">FOUCAULT</div><div class="sc-name">Karceralme organizacije</div><div class="sc-desc">Kontrola nad tijelom · stalni nadzor · kazneni sustav. Foucault govori o „karceralnom društvu"</div></div>
    </div>
    <div class="box-tip"><div class="bt-ico">💡</div><div class="bt-body"><div class="bt-title">Maturski trick — Goffman i metoda</div><div class="bt-txt">Kad pitanje kaže „sociolog koji je <strong>živio u mentalnoj bolnici</strong> da bi istražio instituciju" → to je <strong>Goffman</strong> + metoda je <strong>promatranje sa sudjelovanjem</strong>. Ovo spaja dva koncepta u jedno pitanje.</div></div></div>

    <!-- SVG: Kuhnov ciklus -->
    <div class="sec-hdr"><div class="sec-line"></div>
<div class="sec-badge">09 · Kuhnov ciklus — vizualno</div><span class="read-time">⏱ 1 min</span><div class="sec-line"></div></div>
    <div class="pro-chip-wrap">
      <span class="pro-chip-pre">Ne razumiješ <b>Kuhnovu paradigmu</b>?</span>
      <a href="/ai-profesor?ctx=s02_kuhn" target="_blank" rel="noopener" class="pro-chip" onclick="track('upsell_click',{ctx:'pro_chip_s02_kuhn',variant:'chip',target:'ai_profesor'},'conversion')"><span class="pro-chip-ico">✦</span>Pitaj AI profesora</a>
    </div>
    <div class="av-canvas">
      <div class="av-title">🔄 Kuhnov ciklus znanstvenih revolucija</div>
      <svg viewBox="0 0 680 180" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto">
        <!-- Step boxes in a circle-like flow -->
        <g class="svg-hotspot" onclick="showSvgTt(event,&#x27;Paradigma (Kuhn)&#x27;,&#x27;Pogled na svijet — skup teorija, metoda i pretpostavki koje znanstvena zajednica prihvaca kao OKŒU za istraživanje. Primjeri: njutnovska fizika, darwinisticka evolucija. Paradigma definira sto je “prava” znanost u dato vrijeme.&#x27;)"><rect x="20" y="20" width="120" height="55" rx="10" fill="rgba(218,165,32,.08)" stroke="rgba(218,165,32,.25)" stroke-width="1.5"/><text x="80" y="43" text-anchor="middle" font-family="Outfit" font-size="11" fill="#F0C040" font-weight="700">PARADIGMA</text><text x="80" y="60" text-anchor="middle" font-family="Lora" font-size="9" fill="#A89860">pogled na svijet</text></g>
        <text x="155" y="50" font-family="Outfit" font-size="14" fill="#5A4828">→</text>
        <g class="svg-hotspot" onclick="showSvgTt(event,&#x27;Normalna znanost&#x27;,&#x27;Faza u kojoj znanstvenici rješavaju “putkalice” unutar postojece paradigme. Sve istraživanje fokusirano je na potvrdjivanje, profinjavanje i proširivanje poznate teorije. Paradigma se NE preispituje. Vecina znanstvenog rada je normalna znanost.&#x27;)"><rect x="170" y="20" width="120" height="55" rx="10" fill="rgba(39,174,96,.08)" stroke="rgba(39,174,96,.25)" stroke-width="1.5"/><text x="230" y="43" text-anchor="middle" font-family="Outfit" font-size="10" fill="#27AE60" font-weight="700">NORMALNA</text><text x="230" y="60" text-anchor="middle" font-family="Lora" font-size="9" fill="#A89860">znanost</text></g>
        <text x="305" y="50" font-family="Outfit" font-size="14" fill="#5A4828">→</text>
        <g class="svg-hotspot" onclick="showSvgTt(event,&#x27;Anomalije&#x27;,&#x27;Pojave koje POSTOJEĆA paradigma ne može objasniti. U pocetku se zanemaruju ili pripisuju grešci. Ali kako se gomilaju, postaju ozbiljan izazov paradigmi. Primjer: anomalije u njutnovskoj fizici (Merkurova orbita) prije Einsteinove relativnosti.&#x27;)"><rect x="320" y="20" width="120" height="55" rx="10" fill="rgba(232,184,48,.08)" stroke="rgba(232,184,48,.25)" stroke-width="1.5"/><text x="380" y="43" text-anchor="middle" font-family="Outfit" font-size="11" fill="#E8B830" font-weight="700">ANOMALIJE</text><text x="380" y="60" text-anchor="middle" font-family="Lora" font-size="9" fill="#A89860">neobjašnjivo</text></g>
        <text x="455" y="50" font-family="Outfit" font-size="14" fill="#5A4828">→</text>
        <g class="svg-hotspot" onclick="showSvgTt(event,&#x27;Kriza&#x27;,&#x27;Anomalije postaju toliko brojne i ozbiljne da paradigma više ne može objašnjavati svijet. Znanstvena zajednica gubi povjerenje. Stari rješavaju problem zakrpama, mladi predlažu radikalne nove pristupe. Otvorena je vrata za revoluciju.&#x27;)"><rect x="470" y="20" width="100" height="55" rx="10" fill="rgba(192,57,43,.08)" stroke="rgba(192,57,43,.25)" stroke-width="1.5"/><text x="520" y="43" text-anchor="middle" font-family="Outfit" font-size="11" fill="#C0392B" font-weight="700">KRIZA</text><text x="520" y="60" text-anchor="middle" font-family="Lora" font-size="9" fill="#A89860">raspad</text></g>
        <text x="585" y="50" font-family="Outfit" font-size="14" fill="#5A4828">→</text>
        <g class="svg-hotspot" onclick="showSvgTt(event,&#x27;Znanstvena revolucija&#x27;,&#x27;Stara paradigma biva zamijenjena novom. Promjena nije kumulativna nego DISKONTINUITETNA — nova paradigma vidi svijet drugacije, koristi nove pojmove, postavlja nova pitanja. Ciklus pocinje ispocetka. Primjer: Newton → Einstein → kvantna mehanika.&#x27;)"><rect x="600" y="20" width="70" height="55" rx="10" fill="rgba(124,92,191,.08)" stroke="rgba(124,92,191,.25)" stroke-width="1.5"/><text x="635" y="43" text-anchor="middle" font-family="Outfit" font-size="9" fill="#9B59B6" font-weight="700">REVOLUC.</text><text x="635" y="60" text-anchor="middle" font-family="Lora" font-size="8" fill="#A89860">nova paradigma</text></g>
        <!-- Return arrow -->
        <path d="M635,80 C635,130 80,130 80,80" fill="none" stroke="rgba(218,165,32,.2)" stroke-width="1.5" stroke-dasharray="6,4"/>
        <text x="340" y="145" text-anchor="middle" font-family="JetBrains Mono" font-size="9" fill="#5A4828">↺ ciklus se ponavlja s novom paradigmom</text>
      </svg>
    </div>

    <!-- SVG: Varijable -->
    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">10 · Varijable — vizualno</div><span class="read-time">⏱ 1 min</span><div class="sec-line"></div></div>
    <div class="av-canvas">
      <div class="av-title">🔗 Nezavisna → Zavisna varijabla</div>
      <svg viewBox="0 0 680 120" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto">
        <rect x="40" y="15" width="240" height="90" rx="14" fill="rgba(218,165,32,.06)" stroke="rgba(218,165,32,.22)" stroke-width="1.5"/>
        <text x="160" y="40" text-anchor="middle" font-family="Outfit" font-size="12" fill="#F0C040" font-weight="700">NEZAVISNA VARIJABLA</text>
        <text x="160" y="60" text-anchor="middle" font-family="Lora" font-size="11" fill="#F0E0B0">= UZROK</text>
        <text x="160" y="80" text-anchor="middle" font-family="Lora" font-size="10" fill="#A89860">Primjer: dohodak roditelja</text>
        <text x="160" y="95" text-anchor="middle" font-family="JetBrains Mono" font-size="8" fill="#5A4828">ono što MANIPULIRAMO ili promatramo</text>
        <text x="310" y="60" font-family="Outfit" font-size="20" fill="#DAA520">→</text>
        <text x="340" y="60" font-family="Outfit" font-size="10" fill="#5A4828">uzrokuje</text>
        <rect x="400" y="15" width="240" height="90" rx="14" fill="rgba(39,174,96,.06)" stroke="rgba(39,174,96,.22)" stroke-width="1.5"/>
        <text x="520" y="40" text-anchor="middle" font-family="Outfit" font-size="12" fill="#27AE60" font-weight="700">ZAVISNA VARIJABLA</text>
        <text x="520" y="60" text-anchor="middle" font-family="Lora" font-size="11" fill="#F0E0B0">= POSLJEDICA</text>
        <text x="520" y="80" text-anchor="middle" font-family="Lora" font-size="10" fill="#A89860">Primjer: školski uspjeh djece</text>
        <text x="520" y="95" text-anchor="middle" font-family="JetBrains Mono" font-size="8" fill="#5A4828">ono što se MIJENJA kao rezultat</text>
      </svg>
    </div>

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">11 · Etape istraživanja</div><span class="read-time">⏱ 2 min</span><div class="sec-line"></div></div>
    <div class="prose">Svako sociološko istraživanje prolazi kroz <strong>logičan slijed koraka</strong>:</div>

    <!-- SVG: Research Flow -->
    <div class="av-canvas">
      <div class="av-title">🔄 Etape sociološkog istraživanja</div>
      <svg viewBox="0 0 680 120" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto">
        <rect x="10" y="30" width="95" height="60" rx="10" fill="rgba(218,165,32,.08)" stroke="rgba(218,165,32,.25)" stroke-width="1"/><text x="57" y="55" text-anchor="middle" font-family="Outfit" font-size="10" fill="#F0C040" font-weight="700">1. Problem</text><text x="57" y="72" text-anchor="middle" font-family="Lora" font-size="8" fill="#A89860">pitanje</text>
        <text x="118" y="65" text-anchor="middle" font-family="Outfit" font-size="14" fill="#5A4828">→</text>
        <rect x="125" y="30" width="95" height="60" rx="10" fill="rgba(124,92,191,.08)" stroke="rgba(124,92,191,.25)" stroke-width="1"/><text x="172" y="55" text-anchor="middle" font-family="Outfit" font-size="10" fill="#9B59B6" font-weight="700">2. Hipoteza</text><text x="172" y="72" text-anchor="middle" font-family="Lora" font-size="8" fill="#A89860">pretpostavka</text>
        <text x="233" y="65" text-anchor="middle" font-family="Outfit" font-size="14" fill="#5A4828">→</text>
        <rect x="240" y="30" width="95" height="60" rx="10" fill="rgba(39,174,96,.08)" stroke="rgba(39,174,96,.25)" stroke-width="1"/><text x="287" y="55" text-anchor="middle" font-family="Outfit" font-size="10" fill="#27AE60" font-weight="700">3. Metoda</text><text x="287" y="72" text-anchor="middle" font-family="Lora" font-size="8" fill="#A89860">odabir</text>
        <text x="348" y="65" text-anchor="middle" font-family="Outfit" font-size="14" fill="#5A4828">→</text>
        <rect x="355" y="30" width="95" height="60" rx="10" fill="rgba(41,128,185,.08)" stroke="rgba(41,128,185,.25)" stroke-width="1"/><text x="402" y="55" text-anchor="middle" font-family="Outfit" font-size="10" fill="#2980B9" font-weight="700">4. Podaci</text><text x="402" y="72" text-anchor="middle" font-family="Lora" font-size="8" fill="#A89860">prikupljanje</text>
        <text x="463" y="65" text-anchor="middle" font-family="Outfit" font-size="14" fill="#5A4828">→</text>
        <rect x="470" y="30" width="95" height="60" rx="10" fill="rgba(232,184,48,.08)" stroke="rgba(232,184,48,.25)" stroke-width="1"/><text x="517" y="55" text-anchor="middle" font-family="Outfit" font-size="10" fill="#E8B830" font-weight="700">5. Analiza</text><text x="517" y="72" text-anchor="middle" font-family="Lora" font-size="8" fill="#A89860">obrada</text>
        <text x="578" y="65" text-anchor="middle" font-family="Outfit" font-size="14" fill="#5A4828">→</text>
        <rect x="585" y="30" width="85" height="60" rx="10" fill="rgba(192,57,43,.08)" stroke="rgba(192,57,43,.25)" stroke-width="1"/><text x="627" y="55" text-anchor="middle" font-family="Outfit" font-size="10" fill="#C0392B" font-weight="700">6. Zaključak</text><text x="627" y="72" text-anchor="middle" font-family="Lora" font-size="8" fill="#A89860">hipoteza?</text>
      </svg>
    </div>

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">12 · Kako ovo dolazi na maturi</div><span class="read-time">⏱ 3 min</span><div class="sec-line"></div></div>
    <div class="prose">Ovo su <strong>pitanja iz oglednog ispita NCVVO</strong>. Na pravoj maturi dolaze gotovo identična.</div>

    <!-- Maturski primjer 1 -->
    <div class="mat-ex">
      <div class="mat-ex-hd"><div class="mat-ex-title">📝 Primjer 1 — Višestruki izbor</div><div class="mat-ex-type">Metode · Promatranje · 1 bod</div></div>
      <div class="mat-ex-body">
        <div class="mat-ex-q">Koju metodu primjenjuje sociolog u istraživanju svakodnevice beskućnika tijekom kojega participira u svim njihovim aktivnostima i načinu života?</div>
        <div class="mat-ex-opts">
          <div class="mat-ex-opt"><span class="opt-letter">A.</span> anketu</div>
          <div class="mat-ex-opt"><span class="opt-letter">B.</span> analizu sadržaja</div>
          <div class="mat-ex-opt correct"><span class="opt-letter">C.</span> promatranje sa sudjelovanjem ✓</div>
          <div class="mat-ex-opt"><span class="opt-letter">D.</span> sekundarnu analizu</div>
        </div>
        <button class="mat-ex-reveal" onclick="this.style.display='none';document.getElementById('mex1-a').classList.add('show')">Prikaži analizu →</button>
        <div class="mat-ex-analysis" id="mex1-a">
          <div class="mat-ex-analysis-title">Zašto je C točan?</div>
          <div class="mat-ex-analysis-txt">Ključna riječ je <strong>„participira"</strong> = sudjeluje. Sociolog NE samo promatra, nego ŽIVI s grupom i dijeli njihova iskustva. Erving Goffman je upravo ovu metodu koristio za istraživanje zatvorenih mentalnih bolnica (knjiga Asylums). Na maturi: kad god vidiš „participira" ili „živi s grupom" → odgovor je C.</div>
        </div>
      </div>
    </div>

    <!-- Maturski primjer 2 -->
    <div class="mat-ex">
      <div class="mat-ex-hd"><div class="mat-ex-title">📝 Primjer 2 — Višestruki izbor</div><div class="mat-ex-type">Metode · Anketa · 1 bod</div></div>
      <div class="mat-ex-body">
        <div class="mat-ex-q">Kojom se od navedenih metoda u kratkome vremenu istražuju glasačke preferencije birača u svrhu predviđanja izbornih rezultata na predsjedničkim izborima?</div>
        <div class="mat-ex-opts">
          <div class="mat-ex-opt correct"><span class="opt-letter">A.</span> anketom ✓</div>
          <div class="mat-ex-opt"><span class="opt-letter">B.</span> eksperimentom</div>
          <div class="mat-ex-opt"><span class="opt-letter">C.</span> promatranjem sa sudjelovanjem</div>
          <div class="mat-ex-opt"><span class="opt-letter">D.</span> analizom povijesnih dokumenata</div>
        </div>
        <button class="mat-ex-reveal" onclick="this.style.display='none';document.getElementById('mex2-a').classList.add('show')">Prikaži analizu →</button>
        <div class="mat-ex-analysis" id="mex2-a">
          <div class="mat-ex-analysis-title">Zašto je A točan?</div>
          <div class="mat-ex-analysis-txt">Ključne riječi: <strong>„u kratkome vremenu"</strong> + <strong>„glasačke preferencije"</strong> + <strong>„predviđanje rezultata"</strong>. Samo anketa omogućuje brzo ispitivanje velikog broja ljudi standardiziranim upitnikom. Eksperiment je prespor, promatranje ne može obuhvatiti toliko ljudi, a analiza dokumenata ne daje aktualne podatke.</div>
        </div>
      </div>
    </div>

    <!-- Maturski primjer 3 -->
    <div class="mat-ex">
      <div class="mat-ex-hd"><div class="mat-ex-title">📝 Primjer 3 — Kratki odgovor</div><div class="mat-ex-type">Mjerenje · Varijable · 1 bod</div></div>
      <div class="mat-ex-body">
        <div class="mat-ex-q">U istraživanju se ispituje hipoteza: „Viši stupanj obrazovanja roditelja uzrokuje bolji školski uspjeh djece." Koja je u ovoj hipotezi zavisna varijabla?</div>
        <div style="font-family:var(--mono);font-size:11px;color:var(--amber-l);padding:8px 14px;background:var(--dim-am);border:1px solid var(--bd-am);border-radius:var(--r2);display:inline-block;margin-bottom:12px">Odgovor: školski uspjeh djece</div>
        <button class="mat-ex-reveal" onclick="this.style.display='none';document.getElementById('mex3-a').classList.add('show')">Prikaži analizu →</button>
        <div class="mat-ex-analysis" id="mex3-a">
          <div class="mat-ex-analysis-title">Kako riješiti?</div>
          <div class="mat-ex-analysis-txt">Pravilo: zavisna varijabla = <strong>POSLJEDICA</strong>, nezavisna = <strong>UZROK</strong>. U hipotezi „X uzrokuje Y" → X je nezavisna (obrazovanje roditelja), Y je zavisna (školski uspjeh djece). Zavisna varijabla je ona koja <strong>OVISI</strong> o drugoj. Trick: pitaj se „Što se mijenja KAO REZULTAT?" → to je zavisna.</div>
        </div>
      </div>
    </div>

    <div class="print-header"><h1>Maturiraj.hr — Sociologija S02</h1><p>Metode istraživanja · Zapamti u 30 sekundi</p></div>
    <div class="box-20" id="zapamti-box">
      <div class="b20-lbl" style="display:flex;justify-content:space-between;align-items:center"><span>⚡ Zapamti u 30 sekundi</span><button class="print-btn no-print" onclick="printZapamti()">🖨 Isprintaj</button></div>
      <ul class="b20-list">
        <li class="b20-item"><span class="b20-dot"></span><strong>Pouzdanost</strong> = konzistentnost (uvijek isto) · <strong>Valjanost</strong> = točnost (mjeri pravu stvar)</li>
        <li class="b20-item"><span class="b20-dot"></span><strong>Nezavisna varijabla</strong> = uzrok · <strong>Zavisna</strong> = posljedica</li>
        <li class="b20-item"><span class="b20-dot"></span><strong>Korelacija ≠ uzročnost</strong> (pojavljuju se zajedno, ali jedno ne uzrokuje drugo)</li>
        <li class="b20-item"><span class="b20-dot"></span><strong>„Participira"</strong> → promatranje sa sudj. · <strong>„Veliki uzorak, brzo"</strong> → anketa</li>
        <li class="b20-item"><span class="b20-dot"></span><strong>Kvantitativno</strong> = brojevi, koliko? · <strong>Kvalitativno</strong> = značenja, zašto?</li>
        <li class="b20-item"><span class="b20-dot"></span><strong>Merton</strong> = 4 norme (univerzalizam, zajedništvo, bezinteresnost, skepticizam)</li>
        <li class="b20-item"><span class="b20-dot"></span><strong>Kuhn</strong> = paradigma → anomalije → kriza → revolucija → nova paradigma</li>
        <li class="b20-item"><span class="b20-dot"></span><strong>Operacionalizacija</strong> = apstraktni koncept → mjerljiva varijabla</li>
        <li class="b20-item"><span class="b20-dot"></span><strong>Hawthorne efekt</strong> = samo promatranje mijenja ponašanje ispitanika</li>
              <li class="b20-item"><span class="b20-dot"></span><strong>Mertonove norme znanosti (CUDOS)</strong>: Komunizam • Univerzalizam • Dezinteresiranost • Organizirani Skepticizam</li>
      </ul>
    </div>

    <a href="/discere/sociologija" target="_blank" rel="noopener" class="discere-banner" style="text-decoration:none">
      <div class="discere-logo">D</div>
      <div class="discere-body"><div class="discere-tag">⭐ Discere</div><div class="discere-title">Maturalni zadaci o metodama istraživanja (2010.–2025.)</div><div class="discere-sub">Quiz engine · detaljni odgovori · statistike po temama</div></div>
      <span class="discere-cta">Vježbaj zadatke →</span>
    </a>

    <!-- CTA S03 -->
    <div style="background:var(--card);border:1px solid var(--bd-am);border-radius:22px;padding:24px 28px;margin:26px 0;display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;position:relative;overflow:hidden">
      <div style="position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,var(--amber),var(--honey),transparent)"></div>
      <div>
        <div style="font-family:var(--display);font-size:8px;color:var(--amber);letter-spacing:2.5px;text-transform:uppercase;margin-bottom:6px">→ Sljedeće poglavlje</div>
        <div style="font-family:var(--serif);font-size:18px;font-weight:600;color:var(--t1);margin-bottom:4px">S03 · Razvoj društava</div>
        <div style="font-family:var(--serif);font-size:13px;color:var(--t2)">Tradicionalna i moderna društva, urbanizacija, globalizacija</div>
      </div>
      <span style="padding:11px 24px;background:linear-gradient(135deg,var(--amber-d),var(--amber),var(--honey));color:#0C0A04;border-radius:var(--r2);font-family:var(--display);font-size:10px;font-weight:700;letter-spacing:1.5px;box-shadow:0 4px 20px rgba(218,165,32,.28);cursor:pointer;text-transform:uppercase">Nastavi →</span>
    </div>

    
    <div class="auth-box">
      <div class="auth-ico">🇭🇷</div>
      <div class="auth-body">
        <div class="auth-ttl">Usklađeno s NCVVO katalogom · Potpodručje 1.1: <em>Sociološki pogled — metode istraživanja</em></div>
        <div class="auth-txt">Sadržaj ove skripte prati službeni <strong>Ispitni katalog za državnu maturu — Sociologija</strong> koji izdaje Nacionalni centar za vanjsko vrednovanje obrazovanja.</div>
        <div class="auth-links">
          <a href="https://www.ncvvo.hr/ispitni-katalozi-za-drzavnu-maturu-2026-2027/" target="_blank" rel="noopener noreferrer" class="auth-link" onclick="track('ext_link_click',{target:'ncvvo_katalozi'},'engagement')">Svi katalozi 2026/2027 →</a>
          <a href="https://www.ncvvo.hr/wp-content/uploads/2026/09/SOC-2027.pdf" target="_blank" rel="noopener noreferrer" class="auth-link" onclick="track('ext_link_click',{target:'ncvvo_soc_pdf'},'engagement')">Sociologija · PDF →</a>
        </div>
      </div>
    </div>
    <div class="nav-row"><a class="nb" href="#" onclick="history.back();return false">← S01</a><button class="nb primary" onclick="sw(1)">Perspektive →</button></div>
  </div>

  <!-- ═══════ TAB 1 · SCENARIJI ═══════ -->
  
  <!-- TAB 1 · PERSPEKTIVE -->
  <div class="layer" id="l1">
        <div class="slbl">01 · Tri perspektive — dolazi gotovo SVAKI put na maturi</div>
    <div class="prose">Ovo je <strong>najvažnija tablica u cijeloj sociologiji</strong>. Tri perspektive se provlače kroz SVAKU temu — obrazovanje, obitelj, religiju, stratifikaciju. Moraš ih znati napamet.</div>

    <!-- FULL 4-COLUMN TABLE -->
    <div style="overflow-x:auto;margin:14px 0" class="scroll-hint">
    <div class="cmp" style="grid-template-columns:minmax(100px,22%) 1fr 1fr 1fr;min-width:640px">
      <div class="cmp-cell cmp-hd">Aspekt</div><div class="cmp-cell cmp-hd">⚙️ Funkcionalizam</div><div class="cmp-cell cmp-hd">⚡ Konfliktna</div><div class="cmp-cell cmp-hd">🎭 Interakcionizam</div>
      <div class="cmp-cell"><strong>Ključno pitanje</strong></div><div class="cmp-cell">Kako društvo <em>funkcionira</em> kao cjelina?</div><div class="cmp-cell">Tko ima <em>moć</em> i tko je potlačen?</div><div class="cmp-cell">Kako ljudi <em>stvaraju značenja</em> u interakciji?</div>
      <div class="cmp-cell"><strong>Razina</strong></div><div class="cmp-cell"><em>Makro</em></div><div class="cmp-cell"><em>Makro</em></div><div class="cmp-cell"><em>Mikro</em></div>
      <div class="cmp-cell"><strong>Metafora</strong></div><div class="cmp-cell">Društvo = <em>organizam</em></div><div class="cmp-cell">Društvo = <em>arena borbe</em></div><div class="cmp-cell">Društvo = <em>pozornica</em></div>
      <div class="cmp-cell"><strong>Autori</strong></div><div class="cmp-cell"><em>Spencer, Durkheim, Parsons, Merton, Gans</em></div><div class="cmp-cell"><em>Marx, Coser</em></div><div class="cmp-cell"><em>Weber, Goffman, Mead, Cooley, Garfinkel</em></div>
      <div class="cmp-cell"><strong>O školi</strong></div><div class="cmp-cell">Selekcija najsposobnijih, prenosi vrijednosti</div><div class="cmp-cell">Ideološki aparat države, reproducira nejednakost</div><div class="cmp-cell">Tipiziranje i etiketiranje učenika, samoispunjujuće proročanstvo</div>
      <div class="cmp-cell"><strong>O religiji</strong></div><div class="cmp-cell">Integracija društva, socijalna kontrola</div><div class="cmp-cell">„Opijum za mase" — opravdava nejednakost</div><div class="cmp-cell">Kako vjernici pridaju značenje ritualima</div>
      <div class="cmp-cell"><strong>O obitelji</strong></div><div class="cmp-cell">Socijalizacija, emocionalna potpora, stabilizacija ličnosti</div><div class="cmp-cell">Mjesto dominacije muškaraca, klasna borba u malom</div><div class="cmp-cell">Svakodnevna pregovaranja uloga unutar obitelji</div>
      <div class="cmp-cell"><strong>Promjena</strong></div><div class="cmp-cell">Spora, evolucijska, za stabilnost</div><div class="cmp-cell">Sukob je motor promjene</div><div class="cmp-cell">Promjene nastaju iz interakcija</div>
      <div class="cmp-cell"><strong>Slabost</strong></div><div class="cmp-cell">Ignorira nejednakost i sukobe</div><div class="cmp-cell">Pretjerano naglašava sukobe</div><div class="cmp-cell">Ignorira šire strukturalne sile</div>
    </div>
    </div>

    <div class="box-tip"><div class="bt-ico">💡</div><div class="bt-body"><div class="bt-title">Maturski trick — prepoznaj po ključnim riječima</div><div class="bt-txt"><strong>Funkcionalizam:</strong> „sustav", „funkcija", „stabilnost", „konsenzus", „integracija" → odgovor je funkcionalizam.<br><strong>Konfliktna:</strong> „moć", „nejednakost", „sukob", „eksploatacija", „klasa" → konfliktna perspektiva.<br><strong>Interakcionizam:</strong> „značenje", „interakcija", „svakodnevica", „interpretacija", „simboli" → interakcionistička.</div></div></div>

    

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">02 · Kako 3 perspektive gledaju metode istraživanja</div><div class="sec-line"></div></div>
    <div class="prose">Svaka od 3 perspektiva preferira <strong>drugačije metode</strong> istraživanja. Ovo se često pita na maturi kao "koja metoda odgovara kojoj paradigmi".</div>

    <div style="overflow-x:auto;margin:14px 0" class="scroll-hint">
    <div class="cmp" style="grid-template-columns:minmax(100px,22%) 1fr 1fr 1fr;min-width:640px">
      <div class="cmp-cell cmp-hd">Aspekt</div>
      <div class="cmp-cell cmp-hd">⚙️ Funkcionalizam</div>
      <div class="cmp-cell cmp-hd">⚡ Konfliktna</div>
      <div class="cmp-cell cmp-hd">🎭 Interakcionizam</div>

      <div class="cmp-cell"><strong>Kako gledaju</strong></div>
      <div class="cmp-cell">Kvantitativne metode · ankete · statistika · pozitivizam · "društvene činjenice"</div>
      <div class="cmp-cell">Kvantitativne + kvalitativne · kritička analiza · ideološka demaskacija</div>
      <div class="cmp-cell">Kvalitativne · etnografija · participativno promatranje · dubinski intervju</div>

      <div class="cmp-cell"><strong>Ključni autori</strong></div>
      <div class="cmp-cell"><em>Durkheim (statistika samoubojstava), Parsons</em></div>
      <div class="cmp-cell"><em>Marx, Willis ("Learning to Labour")</em></div>
      <div class="cmp-cell"><em>Goffman, Garfinkel, Chicago škola</em></div>
    </div>
    </div>

    <div class="box-tip"><div class="bt-ico">💡</div><div class="bt-body"><div class="bt-title">Maturski trick za prepoznavanje</div><div class="bt-txt"><strong>Funkcionalizam:</strong> „koliko", „kolika je stopa", „prosjek" → anketa, statistika.<br><strong>Konflikt:</strong> „tko profitira", „kako ideologija" → kritička analiza + kvantitativni dokazi.<br><strong>Interakcionizam:</strong> „kako doživljavaju", „što znači za njih" → intervju, etnografija.</div></div></div>

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">03 · Maturski primjer</div><div class="sec-line"></div></div>
    <div class="mat-ex">
      <div class="mat-ex-hd"><div class="mat-ex-title">📝 Primjer — prepoznaj perspektivu</div><div class="mat-ex-type">S02 perspektiva · 1 bod</div></div>
      <div class="mat-ex-body">
        <div class="mat-ex-q">Istraživač provodi 6 mjeseci živeći s beskućnicima, snima razgovore, prati rutine. Koja je perspektiva?</div>
        <button class="mat-ex-reveal" onclick="this.style.display='none';document.getElementById('persp-s02-mat').classList.add('show')">Prikaži odgovor →</button>
        <div class="mat-ex-analysis" id="persp-s02-mat"><div class="mat-ex-analysis-title">Odgovor:</div><div class="mat-ex-analysis-txt">Interakcionizam — etnografija, razumijevanje značenja iz perspektive sudionika.</div></div>
      </div>
    </div>


    <!-- Discere CTA -->
    <div class="discere-mini">
      <div style="width:24px;height:24px;border-radius:6px;background:linear-gradient(135deg,#DAA520,#f5d170);display:flex;align-items:center;justify-content:center;font-family:var(--display);font-size:12px;font-weight:900;color:#120900;flex-shrink:0">D</div>
      <span><strong>Discere:</strong> Vježbaj prepoznavanje perspektiva na pravim maturskim zadacima</span>
      <a href="/discere/sociologija" target="_blank" rel="noopener">Otvori →</a>
    </div>

    <div class="nav-row"><button class="nb" onclick="sw(0)">← Gradivo</button><button class="nb primary" onclick="sw(2)">Scenariji →</button></div>
  </div>

  <div class="layer" id="l2">
    <div class="slbl">Primijeni na primjer — maturski format</div>
    <div class="prose">Na pravoj maturi dobiješ <strong>situaciju iz života</strong> i moraš prepoznati metodu, varijablu ili pojam. Evo 10 treninga:</div>
    <div class="scn-prog"><div class="scn-prog-fill" id="scn-prog-fill" style="width:0%"></div></div>
    <div class="mat-ex">
      <div class="mat-ex-hd"><div class="mat-ex-title">🔍 Scenarij — primijeni znanje</div><div class="mat-ex-type" id="scn-counter">1 / 8</div></div>
      <div class="mat-ex-body">
        <div id="scn-text" style="font-family:var(--serif);font-size:14.5px;color:var(--t1);line-height:1.8;margin-bottom:16px;padding:14px;background:rgba(218,165,32,.04);border-radius:var(--r2);border-left:3px solid var(--amber)"></div>
        <div id="scn-q" class="mat-ex-q"></div>
        <div id="scn-opts" class="sc-opts"></div>
        <div id="scn-fb" class="sc-fb"></div>
        <div style="text-align:center;margin-top:14px"><button id="scn-next" onclick="scnNext()" class="mat-ex-reveal" style="display:none">Sljedeći scenarij →</button></div>
        <div id="scn-score" style="display:none"></div>
      </div>
    </div>
    <div class="discere-mini"><div style="width:24px;height:24px;border-radius:6px;background:linear-gradient(135deg,#DAA520,#f5d170);display:flex;align-items:center;justify-content:center;font-family:var(--display);font-size:12px;font-weight:900;color:#120900;flex-shrink:0">D</div><span><strong>Discere:</strong> Vježbaj s pravim maturalnim scenarijima o metodama</span><a href="/discere/sociologija" target="_blank" rel="noopener">Otvori →</a></div>
    <div class="nav-row"><button class="nb" onclick="sw(1)">← Perspektive</button><button class="nb primary" onclick="sw(3)">Kartice →</button></div>
  </div>

  <!-- ═══════ TAB 2 · FLASHCARDS ═══════ -->
  <div class="layer" id="l3">
    <div class="slbl">Flip kartice — s praćenjem znanja</div>
    <div class="fc-controls">
      <button class="fc-btn" onclick="fcShuffle()">🔀 Promiješaj</button>
      <button class="fc-btn" onclick="fcReset()">🔄 Resetiraj</button>
      <button class="fc-btn" onclick="fcShowAll()">👁 Pokaži sve</button>
      <div class="fc-stats"><span class="fc-knew" id="fc-knew-n">0</span> znao <span class="fc-didnt" id="fc-didnt-n">0</span> ne znam <span style="color:var(--t3)" id="fc-remaining">/ 14</span></div>
    </div>
    <div class="fc-grid" id="fc-container"></div>
    <div class="fc-done" id="fc-done"><div class="fc-done-num" id="fc-done-num">0/0</div><div class="fc-done-txt" id="fc-done-txt">Rezultat</div><div style="margin-top:12px"><button class="fc-btn" onclick="fcReset()" style="padding:8px 20px">🔄 Ponovi neznane</button></div></div>
    <div class="nav-row"><button class="nb" onclick="sw(2)">← Scenariji</button><button class="nb primary" onclick="sw(4)">Drill →</button></div>
  </div>

  <!-- ═══════ TAB 3 · DRILL ═══════ -->
  <div class="layer" id="l4">
    <div class="slbl">Speed drill — odgovori brzo</div>
    <div class="drill-wrap">
      <div class="drill-hd"><div class="drill-lvl">⚡ METODE DRILL</div><div style="display:flex;gap:12px;align-items:center"><div class="drill-timer" id="drill-timer">0:00</div><span class="drill-wrong-badge" id="drill-wrong-badge" style="display:none">0 ✗</span><div class="drill-prog" id="drill-prog">1 / 18</div></div></div>
      <div class="drill-body"><div class="drill-q" id="drill-q">Učitavanje...</div><div id="drill-fb" class="drill-fb"></div><div class="drill-opts" id="drill-opts"></div><button class="drill-next" id="drill-next" onclick="drillNext()">Sljedeće →</button></div>
      <div class="drill-bar"><div class="drill-bar-fill" id="drill-fill" style="width:0%"></div></div>
      <div class="drill-best" id="drill-best"></div>
      <div style="text-align:center"><button class="drill-retry-wrong" id="drill-retry-wrong" onclick="drillRetryWrong()">🎯 Ponovi pogrešne</button></div>
    </div>
    <div class="nav-row"><button class="nb" onclick="sw(3)">← Kartice</button><button class="nb primary" onclick="sw(5)">Poveži →</button></div>
  </div>

  <!-- ═══════ TAB 4 · POVEŽI ═══════ -->
  <div class="layer" id="l5">
    <div class="slbl">Poveži pojam s definicijom</div>
    <div style="display:flex;gap:6px;margin-bottom:14px;align-items:center;flex-wrap:wrap">
      <span style="font-family:var(--mono);font-size:9px;color:var(--t3);letter-spacing:1px;text-transform:uppercase;margin-right:4px">Težina:</span>
      <button class="fc-btn" onclick="setMatchDiff(4)" id="md-4">Lako (4)</button>
      <button class="fc-btn active" onclick="setMatchDiff(6)" id="md-6" style="background:var(--dim-am);border-color:var(--bd-am);color:var(--amber-l)">Srednje (6)</button>
      <button class="fc-btn" onclick="setMatchDiff(8)" id="md-8">Teško (8)</button>
    </div>
    <div style="background:var(--card);border:1px solid var(--bdm);border-radius:var(--r4);overflow:hidden;margin:16px 0">
      <div style="padding:13px 18px;border-bottom:1px solid var(--bd);display:flex;align-items:center;justify-content:space-between" id="mg-head"><div style="font-family:var(--display);font-size:9px;font-weight:600;letter-spacing:2px;color:var(--amber);text-transform:uppercase">🎯 Poveži — <span id="mg-count">6</span> parova</div><div style="display:flex;align-items:center;gap:8px"><span class="match-timer" id="match-timer">0:00</span><div style="font-family:var(--mono);font-size:10.5px;color:var(--amber-l);font-weight:700" id="mg-sc">0 / 6</div></div></div>
      <div style="padding:18px">
        <div class="mg-cols">
          <div><div style="font-family:var(--mono);font-size:9px;color:var(--t3);letter-spacing:1.5px;text-transform:uppercase;margin-bottom:8px;padding-bottom:6px;border-bottom:1px solid var(--bd)">Pojam</div><div id="mg-left"></div></div>
          <div><div style="font-family:var(--mono);font-size:9px;color:var(--t3);letter-spacing:1.5px;text-transform:uppercase;margin-bottom:8px;padding-bottom:6px;border-bottom:1px solid var(--bd)">Definicija</div><div id="mg-right"></div></div>
        </div>
        <div style="text-align:center;font-family:var(--serif);font-size:13px;color:var(--t2);margin-top:14px;min-height:22px" id="mg-fb">Klikni pojam, pa definiciju.</div>
        <div style="text-align:center"><button id="mg-reset" onclick="matchReset()" style="display:none;margin:10px auto 0;padding:7px 18px;border:1px solid var(--bd-am);background:var(--dim-am);color:var(--amber-l);border-radius:var(--r2);font-family:var(--mono);font-size:10.5px;cursor:pointer">🔄 Igraj ponovo</button></div>
      </div>
    </div>
    <div class="nav-row"><button class="nb" onclick="sw(4)">← Drill</button><button class="nb primary" onclick="sw(6)">Kviz →</button></div>
  </div>

  <!-- ═══════ TAB 5 · KVIZ ═══════ -->
  <div class="layer" id="l6">
    <div class="slbl">Provjera znanja — 16 pitanja</div>
    <div style="display:flex;gap:8px;margin-bottom:14px;flex-wrap:wrap">
      <button class="fc-btn" onclick="shuffleQuiz()" style="font-size:10px">🔀 Promiješaj</button>
      <button class="fc-btn" onclick="restartQuiz()" style="font-size:10px">🔄 Resetiraj</button>
    </div>
    <!-- Score history -->
    <div style="background:var(--card);border:1px solid var(--bdm);border-radius:var(--r3);padding:14px 18px;margin-bottom:16px" id="qh-wrap">
      <div style="font-family:var(--display);font-size:9px;font-weight:600;letter-spacing:2px;color:var(--amber);text-transform:uppercase;margin-bottom:10px;display:flex;justify-content:space-between;align-items:center"><span>📈 Povijest rezultata</span><span onclick="clearHistory()" style="font-family:var(--mono);font-size:9px;color:var(--t3);cursor:pointer;padding:2px 8px;border:1px solid var(--bd);border-radius:3px">Obriši</span></div>
      <div id="qh-body"><div style="font-family:var(--serif);font-size:12px;color:var(--t3);font-style:italic" id="qh-empty">Još nema rezultata — riješi kviz prvi put.</div></div>
    </div>
    <div class="quiz-prog-label"><span id="quiz-prog-txt">0 / 10 odgovoreno</span></div>
    <div class="quiz-prog-bar"><div class="quiz-prog-fill" id="quiz-prog-fill" style="width:0%"></div></div>
    <div id="quiz-container"></div>
    <div class="score-box" id="score"><div class="score-num" id="snum">0/0</div><div class="score-lbl" id="slbl2">Rezultat</div><div class="score-btns"><button class="nb primary" onclick="restartQuiz()">🔄 Ponovi</button><button class="nb" id="retry-btn" onclick="startRetry()" style="display:none">🎯 Ponovi pogrešne</button></div></div>
    <div class="discere-mini"><div style="width:24px;height:24px;border-radius:6px;background:linear-gradient(135deg,#DAA520,#f5d170);display:flex;align-items:center;justify-content:center;font-family:var(--display);font-size:12px;font-weight:900;color:#120900;flex-shrink:0">D</div><span>Želiš više? <strong>Discere</strong> ima sve maturalne zadatke o metodama.</span><a href="/discere/sociologija" target="_blank" rel="noopener">Otvori →</a></div>
    <div class="nav-row"><button class="nb" onclick="sw(5)">← Poveži</button><button class="nb primary" onclick="sw(7)">Checkpoint →</button></div>
  </div>

  <!-- ═══════ TAB 6 · CHECKPOINT ═══════ -->
  <div class="layer" id="l7">
    <div class="slbl">Checkpoint — označi što si svladao/la</div>
    <div class="cp-wrap">
      <div class="cp-hd"><div class="cp-title">✅ Kontrolna lista — S02</div><div style="display:flex;gap:8px;align-items:center"><button class="cp-reset" onclick="cpResetAll()">Resetiraj</button><div class="cp-pct" id="cp-pct">0%</div></div></div>
      <div class="cp-body">
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Znam razliku pouzdanost vs valjanost</div></div>
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Znam što je nezavisna i zavisna varijabla</div></div>
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Mogu prepoznati svih 5 metoda po opisu</div></div>
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Znam Mertonove 4 norme znanosti</div></div>
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Razumijem Kuhnovu paradigmu i znanstvenu revoluciju</div></div>
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Znam razliku kvantitativno vs kvalitativno</div></div>
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Znam etape sociološkog istraživanja (6 koraka)</div></div>
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Razumijem da korelacija ≠ uzročnost</div></div>
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Znam što je operacionalizacija</div></div>
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Riješio/la kviz s 80%+ točnosti</div></div>
      </div>
      <div class="cp-footer"><span class="cp-footer-txt" id="cp-footer-txt">0 / 10 završeno</span><div class="cp-bar"><div class="cp-bar-fill" id="cp-bar-fill" style="width:0%"></div></div></div>
    </div>
    <div class="nav-row"><button class="nb" onclick="sw(6)">← Kviz</button><button class="nb primary" onclick="sw(8)">Pojmovnik →</button></div>
  </div>

  <!-- TAB 7 · POJMOVNIK -->
  <div class="layer" id="l8">
    <div class="slbl">Pojmovnik — 70 ključnih sociologijskih pojmova</div>
    <div class="tags"><span class="pill p-am">70 pojmova</span><span class="pill p-ho">12 kategorija</span><span class="pill p-v">maturski vokabular</span></div>

    <div class="box-int">
      <div class="box-int-lbl">📚 Kako koristiti</div>
      <div class="box-int-txt">Svaki maturski ispit traži poznavanje definicija. Koristi <strong>pretragu</strong> (pojam, prezime sociologa, ključna riječ) ili <strong>filtere po kategoriji</strong>. Svaki pojam ima oznaku skripte (S01–S12) gdje je detaljno obrađen.</div>
    </div>

    <div class="pojm-tools">
      <div class="pojm-search-row">
        <input type="text" id="pojm-search" class="pojm-search" placeholder="🔍 Pretraži pojmove (npr. otudjenost, Bourdieu, anomija, gentrifikacija...)" aria-label="Pretraži pojmove" autocomplete="off">
        <button type="button" class="pojm-clear" onclick="pojmClear()" aria-label="Očisti pretragu">✕ Očisti</button>
      </div>
      <div class="pojm-filters" role="group" aria-label="Filtriraj po kategoriji">
        <button class="pojm-filter on" data-cat="all" onclick="pojmFilter('all')">Sve<span class="n">· 70</span></button>
        <button class="pojm-filter" data-cat="paradigma" onclick="pojmFilter('paradigma')">Paradigme<span class="n">· 5</span></button>
        <button class="pojm-filter" data-cat="klasici" onclick="pojmFilter('klasici')">Klasici (Marx/Weber/Durkheim)<span class="n">· 13</span></button>
        <button class="pojm-filter" data-cat="stratifikacija" onclick="pojmFilter('stratifikacija')">Stratifikacija<span class="n">· 7</span></button>
        <button class="pojm-filter" data-cat="devijantnost" onclick="pojmFilter('devijantnost')">Kultura + devijantnost<span class="n">· 6</span></button>
        <button class="pojm-filter" data-cat="socijalizacija" onclick="pojmFilter('socijalizacija')">Socijalizacija<span class="n">· 6</span></button>
        <button class="pojm-filter" data-cat="obitelj" onclick="pojmFilter('obitelj')">Obitelj i brak<span class="n">· 6</span></button>
        <button class="pojm-filter" data-cat="obrazovanje" onclick="pojmFilter('obrazovanje')">Obrazovanje<span class="n">· 4</span></button>
        <button class="pojm-filter" data-cat="religija" onclick="pojmFilter('religija')">Religija<span class="n">· 3</span></button>
        <button class="pojm-filter" data-cat="rad" onclick="pojmFilter('rad')">Rad i ekonomija<span class="n">· 5</span></button>
        <button class="pojm-filter" data-cat="urbanizam" onclick="pojmFilter('urbanizam')">Urbanizam<span class="n">· 6</span></button>
        <button class="pojm-filter" data-cat="promjene" onclick="pojmFilter('promjene')">Društvene promjene<span class="n">· 3</span></button>
        <button class="pojm-filter" data-cat="metode" onclick="pojmFilter('metode')">Metodologija<span class="n">· 6</span></button>
      </div>
      <div class="pojm-stats" id="pojm-stats">Prikazano <b>70</b> od <b>70</b> pojmova</div>
    </div>

    <div class="pojm-grid" id="pojm-grid">
      <div class="pojm" data-cat="paradigma" data-ch="S01" data-search="sociološka imaginacija millsov pojam — sposobnost povezivanja osobnih problema s širim društvenim strukturama i povijesnim procesima. mills imaginacija osobno drustveno"><div class="pojm-head"><div class="pojm-word">Sociološka imaginacija</div><span class="pojm-chip" title="Obrađeno u S01">S01</span></div><div class="pojm-def">Millsov pojam — sposobnost povezivanja osobnih problema s širim društvenim strukturama i povijesnim procesima.</div></div>
      <div class="pojm" data-cat="paradigma" data-ch="S01" data-search="funkcionalizam paradigma koja promatra društvo kao sustav međusobno povezanih dijelova, gdje svaki dio ima svoju funkciju. durkheim, parsons. durkheim parsons sustav ravnoteza"><div class="pojm-head"><div class="pojm-word">Funkcionalizam</div><span class="pojm-chip" title="Obrađeno u S01">S01</span></div><div class="pojm-def">Paradigma koja promatra društvo kao sustav međusobno povezanih dijelova, gdje svaki dio ima svoju funkciju. Durkheim, Parsons.</div></div>
      <div class="pojm" data-cat="paradigma" data-ch="S01" data-search="konfliktna perspektiva paradigma koja naglašava sukobe interesa između društvenih skupina kao motor promjene. marx, dahrendorf. marx klasna borba sukob"><div class="pojm-head"><div class="pojm-word">Konfliktna perspektiva</div><span class="pojm-chip" title="Obrađeno u S01">S01</span></div><div class="pojm-def">Paradigma koja naglašava sukobe interesa između društvenih skupina kao motor promjene. Marx, Dahrendorf.</div></div>
      <div class="pojm" data-cat="paradigma" data-ch="S01" data-search="simbolički interakcionizam mikro paradigma — ljudi djeluju na osnovu značenja koje pridaju stvarima. mead, blumer, goffman. mead blumer goffman znacenja"><div class="pojm-head"><div class="pojm-word">Simbolički interakcionizam</div><span class="pojm-chip" title="Obrađeno u S01">S01</span></div><div class="pojm-def">Mikro paradigma — ljudi djeluju na osnovu značenja koje pridaju stvarima. Mead, Blumer, Goffman.</div></div>
      <div class="pojm" data-cat="paradigma" data-ch="S01" data-search="anomija durkheimov pojam — stanje bezakonja ili slabih normi u društvu. merton kasnije primjenjuje na devijantnost. durkheim merton bezakonje norme"><div class="pojm-head"><div class="pojm-word">Anomija</div><span class="pojm-chip" title="Obrađeno u S01">S01</span></div><div class="pojm-def">Durkheimov pojam — stanje bezakonja ili slabih normi u društvu. Merton kasnije primjenjuje na devijantnost.</div></div>
      <div class="pojm" data-cat="klasici" data-ch="S01" data-search="baza i nadgradnja marxov koncept — ekonomska baza (odnosi proizvodnje) određuje nadgradnju (pravo, politiku, kulturu, religiju). marx ekonomija ideologija"><div class="pojm-head"><div class="pojm-word">Baza i nadgradnja</div><span class="pojm-chip" title="Obrađeno u S01">S01</span></div><div class="pojm-def">Marxov koncept — ekonomska baza (odnosi proizvodnje) određuje nadgradnju (pravo, politiku, kulturu, religiju).</div></div>
      <div class="pojm" data-cat="klasici" data-ch="S11" data-search="otuđenost marxov pojam — radnik u kapitalizmu otuđen od 4 stvari: procesa rada, proizvoda, drugih radnika, samog sebe. marx rad alienacija"><div class="pojm-head"><div class="pojm-word">Otuđenost</div><span class="pojm-chip" title="Obrađeno u S11">S11</span></div><div class="pojm-def">Marxov pojam — radnik u kapitalizmu otuđen od 4 stvari: procesa rada, proizvoda, drugih radnika, samog sebe.</div></div>
      <div class="pojm" data-cat="klasici" data-ch="S06" data-search="klasa po sebi / za sebe marx: „klasa po sebi" = objektivno postoji; „klasa za sebe" = svjesna svojih interesa i djeluje politički. marx klasna svijest"><div class="pojm-head"><div class="pojm-word">Klasa po sebi / za sebe</div><span class="pojm-chip" title="Obrađeno u S06">S06</span></div><div class="pojm-def">Marx: „klasa po sebi" = objektivno postoji; „klasa za sebe" = svjesna svojih interesa i djeluje politički.</div></div>
      <div class="pojm" data-cat="klasici" data-ch="S10" data-search="opijum za narod marx — religija kao sredstvo kojim vladajuća klasa umiruje eksploatirane, preusmjeravajući ih na zagrobni život. marx religija klasa"><div class="pojm-head"><div class="pojm-word">Opijum za narod</div><span class="pojm-chip" title="Obrađeno u S10">S10</span></div><div class="pojm-def">Marx — religija kao sredstvo kojim vladajuća klasa umiruje eksploatirane, preusmjeravajući ih na zagrobni život.</div></div>
      <div class="pojm" data-cat="klasici" data-ch="S06" data-search="tripartitna stratifikacija weber: društvena nejednakost ima 3 dimenzije — klasa (ekonomska), status (prestiž), moć (politika). protiv marxove jednodimenzionalne klasne analize. weber klasa status moc"><div class="pojm-head"><div class="pojm-word">Tripartitna stratifikacija</div><span class="pojm-chip" title="Obrađeno u S06">S06</span></div><div class="pojm-def">Weber: društvena nejednakost ima 3 dimenzije — klasa (ekonomska), status (prestiž), moć (politika). Protiv Marxove jednodimenzionalne klasne analize.</div></div>
      <div class="pojm" data-cat="klasici" data-ch="S03" data-search="racionalizacija weberov pojam — proces u kojem racionalnost i kalkulacija zamjenjuju tradiciju i magiju u modernom društvu. weber birokracija modernost"><div class="pojm-head"><div class="pojm-word">Racionalizacija</div><span class="pojm-chip" title="Obrađeno u S03">S03</span></div><div class="pojm-def">Weberov pojam — proces u kojem racionalnost i kalkulacija zamjenjuju tradiciju i magiju u modernom društvu.</div></div>
      <div class="pojm" data-cat="klasici" data-ch="S10" data-search="protestantska etika weber: kalvinistička etika (poziv, štednja, rad) nehotično stvorila kapitalizam. iz „protestantska etika i duh kapitalizma" (1905). weber kalvin kapitalizam"><div class="pojm-head"><div class="pojm-word">Protestantska etika</div><span class="pojm-chip" title="Obrađeno u S10">S10</span></div><div class="pojm-def">Weber: kalvinistička etika (poziv, štednja, rad) nehotično stvorila kapitalizam. Iz „Protestantska etika i duh kapitalizma" (1905).</div></div>
      <div class="pojm" data-cat="klasici" data-ch="S03" data-search="birokracija weber: idealno-tipska organizacija modernog društva — hijerarhija, pravila, specijalizacija, impersonalnost. weber organizacija modernost"><div class="pojm-head"><div class="pojm-word">Birokracija</div><span class="pojm-chip" title="Obrađeno u S03">S03</span></div><div class="pojm-def">Weber: idealno-tipska organizacija modernog društva — hijerarhija, pravila, specijalizacija, impersonalnost.</div></div>
      <div class="pojm" data-cat="klasici" data-ch="S01" data-search="idealni tip weberov metodološki alat — apstraktni model stvarnosti za usporedbu, ne realan opis. „čista" birokracija, „čisti" kapitalizam. weber metoda model"><div class="pojm-head"><div class="pojm-word">Idealni tip</div><span class="pojm-chip" title="Obrađeno u S01">S01</span></div><div class="pojm-def">Weberov metodološki alat — apstraktni model stvarnosti za usporedbu, ne realan opis. „Čista" birokracija, „čisti" kapitalizam.</div></div>
      <div class="pojm" data-cat="klasici" data-ch="S03" data-search="mehanička solidarnost durkheim: integracija tradicionalnog društva — jaka kolektivna svijest, slična iskustva, malo podjele rada. durkheim tradicionalno selo"><div class="pojm-head"><div class="pojm-word">Mehanička solidarnost</div><span class="pojm-chip" title="Obrađeno u S03">S03</span></div><div class="pojm-def">Durkheim: integracija tradicionalnog društva — jaka kolektivna svijest, slična iskustva, malo podjele rada.</div></div>
      <div class="pojm" data-cat="klasici" data-ch="S03" data-search="organska solidarnost durkheim: integracija modernog društva — razvijena podjela rada, međuovisnost specijaliziranih pojedinaca. durkheim moderno podjela rada"><div class="pojm-head"><div class="pojm-word">Organska solidarnost</div><span class="pojm-chip" title="Obrađeno u S03">S03</span></div><div class="pojm-def">Durkheim: integracija modernog društva — razvijena podjela rada, međuovisnost specijaliziranih pojedinaca.</div></div>
      <div class="pojm" data-cat="klasici" data-ch="S01" data-search="društvena činjenica durkheim: stvari koje postoje izvan pojedinca i prisiljavaju ga (zakon, moral, jezik). proučavaju se „kao stvari". durkheim metoda objektivno"><div class="pojm-head"><div class="pojm-word">Društvena činjenica</div><span class="pojm-chip" title="Obrađeno u S01">S01</span></div><div class="pojm-def">Durkheim: stvari koje postoje izvan pojedinca i prisiljavaju ga (zakon, moral, jezik). Proučavaju se „kao stvari".</div></div>
      <div class="pojm" data-cat="klasici" data-ch="S01" data-search="kolektivna svijest durkheim: zajednička vjerovanja i osjećaji članova društva. jaka u tradicionalnom, slaba u modernom. durkheim kolektivno"><div class="pojm-head"><div class="pojm-word">Kolektivna svijest</div><span class="pojm-chip" title="Obrađeno u S01">S01</span></div><div class="pojm-def">Durkheim: zajednička vjerovanja i osjećaji članova društva. Jaka u tradicionalnom, slaba u modernom.</div></div>
      <div class="pojm" data-cat="stratifikacija" data-ch="S06" data-search="stratifikacija sustavna nejednakost — raspored ljudi u hijerarhijske slojeve prema bogatstvu, statusu, moći. slojevi nejednakost hijerarhija"><div class="pojm-head"><div class="pojm-word">Stratifikacija</div><span class="pojm-chip" title="Obrađeno u S06">S06</span></div><div class="pojm-def">Sustavna nejednakost — raspored ljudi u hijerarhijske slojeve prema bogatstvu, statusu, moći.</div></div>
      <div class="pojm" data-cat="stratifikacija" data-ch="S06" data-search="socijalna pokretljivost kretanje pojedinaca i skupina između društvenih slojeva. vertikalna (gore/dolje), horizontalna (isti sloj, nova pozicija). vertikalna horizontalna mobilnost"><div class="pojm-head"><div class="pojm-word">Socijalna pokretljivost</div><span class="pojm-chip" title="Obrađeno u S06">S06</span></div><div class="pojm-def">Kretanje pojedinaca i skupina između društvenih slojeva. Vertikalna (gore/dolje), horizontalna (isti sloj, nova pozicija).</div></div>
      <div class="pojm" data-cat="stratifikacija" data-ch="S06" data-search="davis-moore teza funkcionalistička teza — nejednakost je funkcionalna jer privlači talentirane u važna, zahtjevna zanimanja (liječnike, znanstvenike). funkcionalizam nejednakost zanimanje"><div class="pojm-head"><div class="pojm-word">Davis-Moore teza</div><span class="pojm-chip" title="Obrađeno u S06">S06</span></div><div class="pojm-def">Funkcionalistička teza — nejednakost je funkcionalna jer privlači talentirane u važna, zahtjevna zanimanja (liječnike, znanstvenike).</div></div>
      <div class="pojm" data-cat="stratifikacija" data-ch="S07" data-search="apsolutno siromaštvo nedostatak osnovnih sredstava za preživljavanje — hrana, voda, smještaj. mjeri se fiksnom linijom. siromastvo prezivljavanje"><div class="pojm-head"><div class="pojm-word">Apsolutno siromaštvo</div><span class="pojm-chip" title="Obrađeno u S07">S07</span></div><div class="pojm-def">Nedostatak osnovnih sredstava za preživljavanje — hrana, voda, smještaj. Mjeri se fiksnom linijom.</div></div>
      <div class="pojm" data-cat="stratifikacija" data-ch="S07" data-search="relativno siromaštvo životni standard ispod prosjeka društva — ne nužno gladovanje, ali isključenost iz uobičajenih obrazaca. siromastvo prosjek iskljucenost"><div class="pojm-head"><div class="pojm-word">Relativno siromaštvo</div><span class="pojm-chip" title="Obrađeno u S07">S07</span></div><div class="pojm-def">Životni standard ispod prosjeka društva — ne nužno gladovanje, ali isključenost iz uobičajenih obrazaca.</div></div>
      <div class="pojm" data-cat="stratifikacija" data-ch="S07" data-search="socijalna isključenost šira od siromaštva — onemogućenost sudjelovanja u ekonomskom, političkom i društvenom životu (romi, beskućnici, invalidi). iskljucenost marginalizacija"><div class="pojm-head"><div class="pojm-word">Socijalna isključenost</div><span class="pojm-chip" title="Obrađeno u S07">S07</span></div><div class="pojm-def">Šira od siromaštva — onemogućenost sudjelovanja u ekonomskom, političkom i društvenom životu (Romi, beskućnici, invalidi).</div></div>
      <div class="pojm" data-cat="stratifikacija" data-ch="S04" data-search="kulturni kapital bourdieuov pojam — znanje, ukusi, načini ponašanja koje baština djeca srednje klase, a koji im otvaraju vrata u obrazovanju i karijeri. bourdieu obrazovanje ukus"><div class="pojm-head"><div class="pojm-word">Kulturni kapital</div><span class="pojm-chip" title="Obrađeno u S04">S04</span></div><div class="pojm-def">Bourdieuov pojam — znanje, ukusi, načini ponašanja koje baština djeca srednje klase, a koji im otvaraju vrata u obrazovanju i karijeri.</div></div>
      <div class="pojm" data-cat="devijantnost" data-ch="S04" data-search="kultura način života neke zajednice — jezik, vjerovanja, norme, vrijednosti, rituali, materijalni predmeti. vrijednosti norme jezik"><div class="pojm-head"><div class="pojm-word">Kultura</div><span class="pojm-chip" title="Obrađeno u S04">S04</span></div><div class="pojm-def">Način života neke zajednice — jezik, vjerovanja, norme, vrijednosti, rituali, materijalni predmeti.</div></div>
      <div class="pojm" data-cat="devijantnost" data-ch="S04" data-search="etnocentrizam procjena drugih kultura iz perspektive vlastite (koja se smatra „normalnom"). suprotno: kulturni relativizam. kultura procjena"><div class="pojm-head"><div class="pojm-word">Etnocentrizam</div><span class="pojm-chip" title="Obrađeno u S04">S04</span></div><div class="pojm-def">Procjena drugih kultura iz perspektive vlastite (koja se smatra „normalnom"). Suprotno: kulturni relativizam.</div></div>
      <div class="pojm" data-cat="devijantnost" data-ch="S04" data-search="subkultura skupina unutar šire kulture s vlastitim normama, stilom, vrijednostima (hipsteri, gameri, gotharska subkultura). potkultura stilovi"><div class="pojm-head"><div class="pojm-word">Subkultura</div><span class="pojm-chip" title="Obrađeno u S04">S04</span></div><div class="pojm-def">Skupina unutar šire kulture s vlastitim normama, stilom, vrijednostima (hipsteri, gameri, gotharska subkultura).</div></div>
      <div class="pojm" data-cat="devijantnost" data-ch="S04" data-search="devijantnost ponašanje koje krši društvene norme. relativno — što je devijantno u jednom društvu može biti normalno u drugom. norme krsenje"><div class="pojm-head"><div class="pojm-word">Devijantnost</div><span class="pojm-chip" title="Obrađeno u S04">S04</span></div><div class="pojm-def">Ponašanje koje krši društvene norme. Relativno — što je devijantno u jednom društvu može biti normalno u drugom.</div></div>
      <div class="pojm" data-cat="devijantnost" data-ch="S04" data-search="mertonova tipologija 5 načina adaptacije na jaz između kulturnih ciljeva i legalnih sredstava: konformist, inovator, ritualist, povlačeni, buntovnik. merton anomija adaptacija"><div class="pojm-head"><div class="pojm-word">Mertonova tipologija</div><span class="pojm-chip" title="Obrađeno u S04">S04</span></div><div class="pojm-def">5 načina adaptacije na jaz između kulturnih ciljeva i legalnih sredstava: konformist, inovator, ritualist, povlačeni, buntovnik.</div></div>
      <div class="pojm" data-cat="devijantnost" data-ch="S04" data-search="labeling teorija becker: devijantnost nastaje kad moćniji etiketiraju (označe) ponašanje kao takvo. „outsajderi" postaju devijantni kroz etiketu. becker etikete outsideri"><div class="pojm-head"><div class="pojm-word">Labeling teorija</div><span class="pojm-chip" title="Obrađeno u S04">S04</span></div><div class="pojm-def">Becker: devijantnost nastaje kad moćniji etiketiraju (označe) ponašanje kao takvo. „Outsajderi" postaju devijantni kroz etiketu.</div></div>
      <div class="pojm" data-cat="socijalizacija" data-ch="S05" data-search="socijalizacija proces učenja kulture vlastitog društva — vrijednosti, norme, uloge. traje cijeli život. ucenje kultura uloge"><div class="pojm-head"><div class="pojm-word">Socijalizacija</div><span class="pojm-chip" title="Obrađeno u S05">S05</span></div><div class="pojm-def">Proces učenja kulture vlastitog društva — vrijednosti, norme, uloge. Traje cijeli život.</div></div>
      <div class="pojm" data-cat="socijalizacija" data-ch="S05" data-search="primarna socijalizacija najranija faza — u obitelji, u djetinjstvu. temeljna — oblikuje osobnost. obitelj djetinjstvo"><div class="pojm-head"><div class="pojm-word">Primarna socijalizacija</div><span class="pojm-chip" title="Obrađeno u S05">S05</span></div><div class="pojm-def">Najranija faza — u obitelji, u djetinjstvu. Temeljna — oblikuje osobnost.</div></div>
      <div class="pojm" data-cat="socijalizacija" data-ch="S05" data-search="sekundarna socijalizacija kasnija faza — u školi, s vršnjacima, na poslu, kroz medije. nadogradnja primarne. skola vrsnjaci mediji"><div class="pojm-head"><div class="pojm-word">Sekundarna socijalizacija</div><span class="pojm-chip" title="Obrađeno u S05">S05</span></div><div class="pojm-def">Kasnija faza — u školi, s vršnjacima, na poslu, kroz medije. Nadogradnja primarne.</div></div>
      <div class="pojm" data-cat="socijalizacija" data-ch="S05" data-search="i i me (mead) mead: „i" = spontano, kreativno ja. „me" = socijalizirano ja, unutarnji glas društva. self = interakcija i i me. mead self identitet"><div class="pojm-head"><div class="pojm-word">I i Me (Mead)</div><span class="pojm-chip" title="Obrađeno u S05">S05</span></div><div class="pojm-def">Mead: „I" = spontano, kreativno ja. „Me" = socijalizirano ja, unutarnji glas društva. Self = interakcija I i Me.</div></div>
      <div class="pojm" data-cat="socijalizacija" data-ch="S05" data-search="goffmanova dramaturgija život kao predstava — „prednja pozornica" (javni performans) i „stražnja" (privatno ja). instagram je prednja pozornica. goffman predstava instagram"><div class="pojm-head"><div class="pojm-word">Goffmanova dramaturgija</div><span class="pojm-chip" title="Obrađeno u S05">S05</span></div><div class="pojm-def">Život kao predstava — „prednja pozornica" (javni performans) i „stražnja" (privatno ja). Instagram je prednja pozornica.</div></div>
      <div class="pojm" data-cat="socijalizacija" data-ch="S05" data-search="značajni drugi osobe važne za izgradnju identiteta — roditelji, prijatelji, učitelji. mead: preko njih učimo „generaliziranog drugog". mead roditelji identitet"><div class="pojm-head"><div class="pojm-word">Značajni drugi</div><span class="pojm-chip" title="Obrađeno u S05">S05</span></div><div class="pojm-def">Osobe važne za izgradnju identiteta — roditelji, prijatelji, učitelji. Mead: preko njih učimo „generaliziranog drugog".</div></div>
      <div class="pojm" data-cat="obitelj" data-ch="S08" data-search="nuklearna obitelj roditelji + djeca pod istim krovom. tipična za industrijska društva (parsons: funkcionalna za kapitalizam — mobilna). parsons industrijsko mala"><div class="pojm-head"><div class="pojm-word">Nuklearna obitelj</div><span class="pojm-chip" title="Obrađeno u S08">S08</span></div><div class="pojm-def">Roditelji + djeca pod istim krovom. Tipična za industrijska društva (Parsons: funkcionalna za kapitalizam — mobilna).</div></div>
      <div class="pojm" data-cat="obitelj" data-ch="S08" data-search="proširena obitelj tri ili više generacija zajedno — djedovi, roditelji, djeca, stričevi. tipična za tradicionalna društva. tradicionalno tri generacije"><div class="pojm-head"><div class="pojm-word">Proširena obitelj</div><span class="pojm-chip" title="Obrađeno u S08">S08</span></div><div class="pojm-def">Tri ili više generacija zajedno — djedovi, roditelji, djeca, stričevi. Tipična za tradicionalna društva.</div></div>
      <div class="pojm" data-cat="obitelj" data-ch="S08" data-search="monoparentalna jedan roditelj + djeca. posljedica razvoda, smrti partnera, izbora. rastući tip u modernom društvu. samohrana razvod"><div class="pojm-head"><div class="pojm-word">Monoparentalna</div><span class="pojm-chip" title="Obrađeno u S08">S08</span></div><div class="pojm-def">Jedan roditelj + djeca. Posljedica razvoda, smrti partnera, izbora. Rastući tip u modernom društvu.</div></div>
      <div class="pojm" data-cat="obitelj" data-ch="S08" data-search="parsonsove funkcije parsons: 2 ključne funkcije obitelji u modernom društvu: (1) primarna socijalizacija djece, (2) stabilizacija odraslih osobnosti. parsons funkcionalizam"><div class="pojm-head"><div class="pojm-word">Parsonsove funkcije</div><span class="pojm-chip" title="Obrađeno u S08">S08</span></div><div class="pojm-def">Parsons: 2 ključne funkcije obitelji u modernom društvu: (1) primarna socijalizacija djece, (2) stabilizacija odraslih osobnosti.</div></div>
      <div class="pojm" data-cat="obitelj" data-ch="S08" data-search="čisti odnos (giddens) moderna veza temeljena na emocionalnom zadovoljstvu — traje dok oboje uživaju. suprotno tradicionalnom braku „dok smrt nas ne rastavi". giddens moderna veza"><div class="pojm-head"><div class="pojm-word">Čisti odnos (Giddens)</div><span class="pojm-chip" title="Obrađeno u S08">S08</span></div><div class="pojm-def">Moderna veza temeljena na emocionalnom zadovoljstvu — traje dok oboje uživaju. Suprotno tradicionalnom braku „dok smrt nas ne rastavi".</div></div>
      <div class="pojm" data-cat="obitelj" data-ch="S08" data-search="incest tabu univerzalna zabrana seksualnih odnosa između bliskih srodnika. lévi-strauss: temelj za razmjenu i savezništvo između grupa. levi-strauss zabrana"><div class="pojm-head"><div class="pojm-word">Incest tabu</div><span class="pojm-chip" title="Obrađeno u S08">S08</span></div><div class="pojm-def">Univerzalna zabrana seksualnih odnosa između bliskih srodnika. Lévi-Strauss: temelj za razmjenu i savezništvo između grupa.</div></div>
      <div class="pojm" data-cat="obrazovanje" data-ch="S09" data-search="skriveni kurikulum implicitne lekcije koje škola uči osim eksplicitnog gradiva — poslušnost, hijerarhija, natjecanje, točnost. bowles/gintis. bowles gintis poslusnost"><div class="pojm-head"><div class="pojm-word">Skriveni kurikulum</div><span class="pojm-chip" title="Obrađeno u S09">S09</span></div><div class="pojm-def">Implicitne lekcije koje škola uči osim eksplicitnog gradiva — poslušnost, hijerarhija, natjecanje, točnost. Bowles/Gintis.</div></div>
      <div class="pojm" data-cat="obrazovanje" data-ch="S09" data-search="teorija podudaranja bowles/gintis: škola odgovara potrebama kapitalizma — uči discipline, hijerarhiju, prihvaćanje autoriteta. reproducira klasne nejednakosti. bowles gintis reprodukcija"><div class="pojm-head"><div class="pojm-word">Teorija podudaranja</div><span class="pojm-chip" title="Obrađeno u S09">S09</span></div><div class="pojm-def">Bowles/Gintis: škola odgovara potrebama kapitalizma — uči discipline, hijerarhiju, prihvaćanje autoriteta. Reproducira klasne nejednakosti.</div></div>
      <div class="pojm" data-cat="obrazovanje" data-ch="S09" data-search="meritokracija ideal društva gdje uspjeh ovisi o zaslugama (talent + trud), ne porijeklu. kritičari: mit koji legitimira nejednakost. zasluge talent"><div class="pojm-head"><div class="pojm-word">Meritokracija</div><span class="pojm-chip" title="Obrađeno u S09">S09</span></div><div class="pojm-def">Ideal društva gdje uspjeh ovisi o zaslugama (talent + trud), ne porijeklu. Kritičari: mit koji legitimira nejednakost.</div></div>
      <div class="pojm" data-cat="obrazovanje" data-ch="S09" data-search="deschooling (illich) illich: radikalna kritika — škole zatvaraju pamet i stvaraju ovisnost o „stručnjacima". predlaže „učeće mreže" umjesto institucija. illich kritika škole"><div class="pojm-head"><div class="pojm-word">Deschooling (Illich)</div><span class="pojm-chip" title="Obrađeno u S09">S09</span></div><div class="pojm-def">Illich: radikalna kritika — škole zatvaraju pamet i stvaraju ovisnost o „stručnjacima". Predlaže „učeće mreže" umjesto institucija.</div></div>
      <div class="pojm" data-cat="religija" data-ch="S10" data-search="sekularizacija opadanje utjecaja religije u društvu — manja vjera, manje prakse, manja uloga religije u javnom životu. zapadna europa, hrvatska. opadanje vjera"><div class="pojm-head"><div class="pojm-word">Sekularizacija</div><span class="pojm-chip" title="Obrađeno u S10">S10</span></div><div class="pojm-def">Opadanje utjecaja religije u društvu — manja vjera, manje prakse, manja uloga religije u javnom životu. Zapadna Europa, Hrvatska.</div></div>
      <div class="pojm" data-cat="religija" data-ch="S10" data-search="civilna religija bellah: „religija nacije" — zajednički simboli, rituali, mitovi (zastava, himna, predsjednici kao figure). primjer: sad. bellah nacija simboli"><div class="pojm-head"><div class="pojm-word">Civilna religija</div><span class="pojm-chip" title="Obrađeno u S10">S10</span></div><div class="pojm-def">Bellah: „religija nacije" — zajednički simboli, rituali, mitovi (zastava, himna, predsjednici kao figure). Primjer: SAD.</div></div>
      <div class="pojm" data-cat="religija" data-ch="S10" data-search="denominacija veća religijska skupina u pluralističkom društvu, tolerantna prema drugima. nije dominantna crkva, nije sekta. crkva sekta"><div class="pojm-head"><div class="pojm-word">Denominacija</div><span class="pojm-chip" title="Obrađeno u S10">S10</span></div><div class="pojm-def">Veća religijska skupina u pluralističkom društvu, tolerantna prema drugima. Nije dominantna crkva, nije sekta.</div></div>
      <div class="pojm" data-cat="rad" data-ch="S11" data-search="tayloristički menadžment taylor: „znanstveni menadžment" — raščlaniti zadatak na najmanje dijelove, mjeriti vrijeme, kontrolirati radnika. tekuća vrpca. taylor vrpca kontrola"><div class="pojm-head"><div class="pojm-word">Tayloristički menadžment</div><span class="pojm-chip" title="Obrađeno u S11">S11</span></div><div class="pojm-def">Taylor: „znanstveni menadžment" — raščlaniti zadatak na najmanje dijelove, mjeriti vrijeme, kontrolirati radnika. Tekuća vrpca.</div></div>
      <div class="pojm" data-cat="rad" data-ch="S11" data-search="fordizam proizvodni sustav henryja forda — tekuća vrpca, masovna proizvodnja, visoke plaće radnicima da kupuju vlastite proizvode. ford masovna vrpca"><div class="pojm-head"><div class="pojm-word">Fordizam</div><span class="pojm-chip" title="Obrađeno u S11">S11</span></div><div class="pojm-def">Proizvodni sustav Henryja Forda — tekuća vrpca, masovna proizvodnja, visoke plaće radnicima da kupuju vlastite proizvode.</div></div>
      <div class="pojm" data-cat="rad" data-ch="S11" data-search="postfordizam fleksibilna proizvodnja — mali šarže, personalizacija, outsourcing, prekarni rad. apple, zara, uber. fleksibilna prekarni uber"><div class="pojm-head"><div class="pojm-word">Postfordizam</div><span class="pojm-chip" title="Obrađeno u S11">S11</span></div><div class="pojm-def">Fleksibilna proizvodnja — mali šarže, personalizacija, outsourcing, prekarni rad. Apple, Zara, Uber.</div></div>
      <div class="pojm" data-cat="rad" data-ch="S11" data-search="informacijski kapitalizam castells: nova faza kapitalizma — informacija je ključni resurs, mreža ključna organizacija, digitalna podjela rada. castells informacija mreza"><div class="pojm-head"><div class="pojm-word">Informacijski kapitalizam</div><span class="pojm-chip" title="Obrađeno u S11">S11</span></div><div class="pojm-def">Castells: nova faza kapitalizma — informacija je ključni resurs, mreža ključna organizacija, digitalna podjela rada.</div></div>
      <div class="pojm" data-cat="rad" data-ch="S11" data-search="društvo rizika beck: moderno društvo proizvodi nove rizike (klima, nuklearna, genetika) koje ne možemo kontrolirati ni izračunati. beck klima rizik"><div class="pojm-head"><div class="pojm-word">Društvo rizika</div><span class="pojm-chip" title="Obrađeno u S11">S11</span></div><div class="pojm-def">Beck: moderno društvo proizvodi nove rizike (klima, nuklearna, genetika) koje ne možemo kontrolirati ni izračunati.</div></div>
      <div class="pojm" data-cat="urbanizam" data-ch="S12" data-search="urbanizacija proces porasta gradskog stanovništva i nastanka urbanog načina života. mjeri se postotkom stanovništva u gradovima. grad stanovnistvo"><div class="pojm-head"><div class="pojm-word">Urbanizacija</div><span class="pojm-chip" title="Obrađeno u S12">S12</span></div><div class="pojm-def">Proces porasta gradskog stanovništva i nastanka urbanog načina života. Mjeri se postotkom stanovništva u gradovima.</div></div>
      <div class="pojm" data-cat="urbanizam" data-ch="S12" data-search="gemeinschaft tönnies: „zajednica" — tradicionalne, bliske veze, povjerenje, mala sela. temelj ljudske interakcije u predmodernim društvima. tonnies zajednica selo"><div class="pojm-head"><div class="pojm-word">Gemeinschaft</div><span class="pojm-chip" title="Obrađeno u S12">S12</span></div><div class="pojm-def">Tönnies: „zajednica" — tradicionalne, bliske veze, povjerenje, mala sela. Temelj ljudske interakcije u predmodernim društvima.</div></div>
      <div class="pojm" data-cat="urbanizam" data-ch="S12" data-search="gesellschaft tönnies: „društvo" — formalni ugovori, anonimnost, racionalnost. moderni grad. prijelaz g→g = modernizacija. tonnies drustvo grad"><div class="pojm-head"><div class="pojm-word">Gesellschaft</div><span class="pojm-chip" title="Obrađeno u S12">S12</span></div><div class="pojm-def">Tönnies: „društvo" — formalni ugovori, anonimnost, racionalnost. Moderni grad. Prijelaz G→G = modernizacija.</div></div>
      <div class="pojm" data-cat="urbanizam" data-ch="S12" data-search="gentrifikacija „urbano recikliranje" — bogati se vraćaju u zapuštene dijelove grada, obnavljaju zgrade, istiskuju siromašne stanovnike. bogati centar istiskivanje"><div class="pojm-head"><div class="pojm-word">Gentrifikacija</div><span class="pojm-chip" title="Obrađeno u S12">S12</span></div><div class="pojm-def">„Urbano recikliranje" — bogati se vraćaju u zapuštene dijelove grada, obnavljaju zgrade, istiskuju siromašne stanovnike.</div></div>
      <div class="pojm" data-cat="urbanizam" data-ch="S12" data-search="megalopolis neprekinuti niz povezanih gradova i naselja. tokyo-yokohama-kawasaki (38 mil), boswash (boston-washington). povezani gradovi tokyo"><div class="pojm-head"><div class="pojm-word">Megalopolis</div><span class="pojm-chip" title="Obrađeno u S12">S12</span></div><div class="pojm-def">Neprekinuti niz povezanih gradova i naselja. Tokyo-Yokohama-Kawasaki (38 mil), BosWash (Boston-Washington).</div></div>
      <div class="pojm" data-cat="urbanizam" data-ch="S12" data-search="wirthov urbanizam wirth: grad = velicina + gustoca + heterogenost → površna poznanstva, anomija, tolerancija prema različitostima. wirth anomija velicina"><div class="pojm-head"><div class="pojm-word">Wirthov urbanizam</div><span class="pojm-chip" title="Obrađeno u S12">S12</span></div><div class="pojm-def">Wirth: grad = velicina + gustoca + heterogenost → površna poznanstva, anomija, tolerancija prema različitostima.</div></div>
      <div class="pojm" data-cat="promjene" data-ch="S12" data-search="modernizacija proces epohalne promjene — prijelaz iz tradicionalnog u moderno društvo. pokrenut industrijskom i demokratskom revolucijom. moderno industrijska revolucija"><div class="pojm-head"><div class="pojm-word">Modernizacija</div><span class="pojm-chip" title="Obrađeno u S12">S12</span></div><div class="pojm-def">Proces epohalne promjene — prijelaz iz tradicionalnog u moderno društvo. Pokrenut industrijskom i demokratskom revolucijom.</div></div>
      <div class="pojm" data-cat="promjene" data-ch="S12" data-search="ogburnovo kulturno zaostajanje materijalna kultura (tehnologija) napreduje brže od nematerijalne (vrijednosti, zakoni). npr. društvene mreže prije normi. ogburn tehnologija zakoni"><div class="pojm-head"><div class="pojm-word">Ogburnovo kulturno zaostajanje</div><span class="pojm-chip" title="Obrađeno u S12">S12</span></div><div class="pojm-def">Materijalna kultura (tehnologija) napreduje brže od nematerijalne (vrijednosti, zakoni). Npr. društvene mreže prije normi.</div></div>
      <div class="pojm" data-cat="promjene" data-ch="S12" data-search="demografska tranzicija 3 faze: (1) visoki natalitet/mortalitet, (2) pad mortaliteta (eksplozija), (3) niski oba (stagnacija). hrvatska = faza 3. natalitet mortalitet faze"><div class="pojm-head"><div class="pojm-word">Demografska tranzicija</div><span class="pojm-chip" title="Obrađeno u S12">S12</span></div><div class="pojm-def">3 faze: (1) visoki natalitet/mortalitet, (2) pad mortaliteta (eksplozija), (3) niski oba (stagnacija). Hrvatska = faza 3.</div></div>
      <div class="pojm" data-cat="metode" data-ch="S02" data-search="kvantitativne metode mjere i brojevi — ankete, statistike, eksperiment. velik uzorak, generalizacija, objektivnost. anketa brojevi uzorak"><div class="pojm-head"><div class="pojm-word">Kvantitativne metode</div><span class="pojm-chip" title="Obrađeno u S02">S02</span></div><div class="pojm-def">Mjere i brojevi — ankete, statistike, eksperiment. Velik uzorak, generalizacija, objektivnost.</div></div>
      <div class="pojm" data-cat="metode" data-ch="S02" data-search="kvalitativne metode dubinsko razumijevanje — intervju, etnografija, promatranje, analiza sadržaja. mali uzorak, značenja, kontekst. intervju etnografija"><div class="pojm-head"><div class="pojm-word">Kvalitativne metode</div><span class="pojm-chip" title="Obrađeno u S02">S02</span></div><div class="pojm-def">Dubinsko razumijevanje — intervju, etnografija, promatranje, analiza sadržaja. Mali uzorak, značenja, kontekst.</div></div>
      <div class="pojm" data-cat="metode" data-ch="S02" data-search="uzorkovanje odabir dijela populacije za istraživanje. slučajni, sistematski, stratificirani. reprezentativnost = ključ generalizacije. uzorak reprezentativnost"><div class="pojm-head"><div class="pojm-word">Uzorkovanje</div><span class="pojm-chip" title="Obrađeno u S02">S02</span></div><div class="pojm-def">Odabir dijela populacije za istraživanje. Slučajni, sistematski, stratificirani. Reprezentativnost = ključ generalizacije.</div></div>
      <div class="pojm" data-cat="metode" data-ch="S02" data-search="kuhnova paradigma kuhn: znanost ne napreduje linearno nego kroz revolucije — stari okvir zamjenjuje se novim (kopernik, einstein). „paradigmatski pomak". kuhn revolucija"><div class="pojm-head"><div class="pojm-word">Kuhnova paradigma</div><span class="pojm-chip" title="Obrađeno u S02">S02</span></div><div class="pojm-def">Kuhn: znanost ne napreduje linearno nego kroz revolucije — stari okvir zamjenjuje se novim (Kopernik, Einstein). „Paradigmatski pomak".</div></div>
      <div class="pojm" data-cat="metode" data-ch="S02" data-search="mertonov etos znanosti 4 norme: cudos — komunalizam, univerzalizam, dezinteresiranost, organizirani skepticizam. ideal znanstvene zajednice. merton cudos norme"><div class="pojm-head"><div class="pojm-word">Mertonov etos znanosti</div><span class="pojm-chip" title="Obrađeno u S02">S02</span></div><div class="pojm-def">4 norme: CUDOS — komunalizam, univerzalizam, dezinteresiranost, organizirani skepticizam. Ideal znanstvene zajednice.</div></div>
      <div class="pojm" data-cat="metode" data-ch="S02" data-search="totalna institucija (goffman) goffman: zatvor, bolnica, samostan — odsječeno mjesto gdje se život „resetira". uniforma, rutina, pokoravanje, gubitak identiteta. goffman zatvor bolnica"><div class="pojm-head"><div class="pojm-word">Totalna institucija (Goffman)</div><span class="pojm-chip" title="Obrađeno u S02">S02</span></div><div class="pojm-def">Goffman: zatvor, bolnica, samostan — odsječeno mjesto gdje se život „resetira". Uniforma, rutina, pokoravanje, gubitak identiteta.</div></div>
    </div>

    <div class="pojm-empty" id="pojm-empty" style="display:none">Nema rezultata za tvoju pretragu. Probaj drugačije ključne riječi ili resetiraj filter.</div>

    
    <div class="mat-ex">
      <div class="mat-ex-hd">
        <div class="mat-ex-title">📝 Primjer 4 — Skupni zadatak</div>
        <div class="mat-ex-type">Područje 1 · Metode istraživanja · 2+5 boda</div>
      </div>
      <div class="mat-ex-body">
        <div class="box-int" style="margin-bottom:14px">
          <div class="box-int-lbl">📄 Polazni tekst — pažljivo pročitaj</div>
          <div class="box-int-txt" style="font-style:italic">"Sociologinja Harriet Martineau odlučila je istražiti životne uvjete beskućnika u Zagrebu. Umjesto da im pošalje anketni upitnik, provela je tri tjedna živeći zajedno s njima — spavala u prihvatilištu, jela isti obrok, pratila ih na centru za socijalnu skrb. Bilježila je vlastite dojmove i razgovore. Rezultat: detaljno razumijevanje njihove svakodnevice, strategija preživljavanja i odnosa s institucijama — koje anketom nikad ne bi dobila. No suočila se i s problemom: opisivala je vlastito iskustvo, ne nužno iskustvo svih beskućnika."</div>
        </div>
        <div class="box-tip" style="margin:10px 0"><div class="bt-ico">💡</div><div class="bt-body"><div class="bt-title">Kako riješiti skupni zadatak</div><div class="bt-txt">Čitaj tekst pažljivo — odgovori dolaze IZ TEKSTA ili kombinacijom teksta i znanja. Produženi odgovor (zadatak 5) = <strong>navedi + objasni</strong>. Sam naziv bez objašnjenja = 0 bodova za produženi.</div></div></div>
        <div class="mat-ex-q">Promatranje sa sudjelovanjem · Pitanja uz polazni tekst:</div>
        <div style="margin:10px 0;font-family:var(--serif);font-size:13px;color:var(--t2)">
          <p style="margin:6px 0"><strong>1.</strong> Koja istraživačka metoda se opisuje u tekstu?</p>
          <p style="margin:6px 0"><strong>2.</strong> Je li ova metoda kvantitativna ili kvalitativna? Objasnite.</p>
          <p style="margin:6px 0"><strong>3.</strong> Navedite jedan problem istraživanja opisan u zadnjem dijelu teksta.</p>
          <p style="margin:6px 0"><strong>4.</strong> Koja je metodološka prednost ove metode u usporedbi s anketom?</p>
          <p style="margin:6px 0"><strong>5. (produženi — 2 boda)</strong> Objasnite razliku između pojmova pouzdanost i valjanost istraživanja. Koji od ova dva problema više karakterizira promatranje sa sudjelovanjem? (2 boda)</p>
        </div>
        <button class="mat-ex-reveal" onclick="this.style.display='none';document.getElementById('skupni-s02-ans').classList.add('show')">Prikaži model odgovore →</button>
        <div class="mat-ex-analysis" id="skupni-s02-ans">
          <div class="mat-ex-analysis-title">Model odgovori:</div>
          <div class="mat-ex-analysis-txt">
            <p><strong>1.</strong> Promatranje sa sudjelovanjem (participativno promatranje / ethnography).</p>
            <p><strong>2.</strong> Kvalitativna — fokus na dubinskom razumijevanju iskustva, ne na mjerenju i statistici. Prikuplja se pripovijedni, a ne numerički podatak.</p>
            <p><strong>3.</strong> Subjektivnost / problem reprezentativnosti: istraživačica opisuje vlastito iskustvo, ne nužno iskustvo svih beskućnika → rezultati možda nisu generalizabilni.</p>
            <p><strong>4.</strong> Omogućuje uvid u stvarno ponašanje i iskustvo sudionika "iznutra", bez filtriranja kroz anketna pitanja. Otkriva što people stvarno rade, ne samo što kažu da rade.</p>
            <p><strong>5 (produženi — 2 boda).</strong> Pouzdanost = konzistentnost rezultata pri ponavljanju istraživanja. Valjanost = mjeri li instrument zaista ono što tvrdi da mjeri. Promatranje sa sudjelovanjem ima problem POUZDANOSTI — drugi istraživač bi u istim uvjetima mogao dobiti drugačije rezultate (subjektivnost). Valjanost je visoka jer istraživač neposredno promatra ono što želi razumjeti. Za 2 boda: (1) definicija obaju pojmova + (2) točna identifikacija koji problem prevladava.</p>
          </div>
        </div>
      </div>
    </div>

    <div class="discere-mini"><div style="width:24px;height:24px;border-radius:6px;background:linear-gradient(135deg,#DAA520,#f5d170);display:flex;align-items:center;justify-content:center;font-family:var(--display);font-size:12px;font-weight:900;color:#120900;flex-shrink:0">D</div><span><strong>Discere:</strong> Vježbaj prepoznavanje pojmova na pravim maturskim zadacima</span><a href="/discere/sociologija" target="_blank" rel="noopener">Otvori →</a></div>

    <div class="nav-row"><button class="nb" onclick="sw(7)">← Checkpoint</button><button class="nb off">Kraj ✓</button></div>
  </div>


</div></main></div>

<button class="scroll-top" id="scroll-top" onclick="window.scrollTo({top:0,behavior:'smooth'})">↑</button>

<script>
var LS_PREFIX='soc_s02_';
/* ══ UTILS ══ */
function lsSave(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function lsLoad(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}}
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}}
function beep(f,d,v,t){try{var c=new(window.AudioContext||window.webkitAudioContext)(),o=c.createOscillator(),g=c.createGain();o.connect(g);g.connect(c.destination);o.frequency.value=f;o.type=t||'sine';g.gain.setValueAtTime(v||0.08,c.currentTime);g.gain.exponentialRampToValueAtTime(0.001,c.currentTime+d);o.start(c.currentTime);o.stop(c.currentTime+d)}catch(e){}}
function soundOk(){beep(660,.1,.08);setTimeout(function(){beep(880,.14,.07)},110)}
function soundNg(){beep(200,.18,.08,'sawtooth')}
function soundDone(){[440,550,660,880].forEach(function(f,i){setTimeout(function(){beep(f,.18,.07)},i*90)})}
function toggleSidebar(){document.getElementById('sidebar').classList.toggle('mobile-open');document.getElementById('overlay').classList.toggle('show')}
function closeSidebar(){document.getElementById('sidebar').classList.remove('mobile-open');document.getElementById('overlay').classList.remove('show')}
function confetti(){for(var i=0;i<40;i++){var el=document.createElement('div');el.className='confetti-piece';el.style.left=Math.random()*100+'vw';el.style.background=['#DAA520','#F0C040','#E8B830','#27AE60','#9B59B6','#E74C3C','#2980B9'][Math.floor(Math.random()*7)];el.style.width=el.style.height=Math.random()*8+4+'px';el.style.borderRadius=Math.random()>.5?'50%':'2px';el.style.animationDuration=Math.random()*2+2+'s';el.style.animationDelay=Math.random()*.5+'s';document.body.appendChild(el);setTimeout(function(){el.remove()},4500)}}

/* ══ TAB SWITCH — 7 tabs ══ */
function sw(n){
  document.querySelectorAll('.tab').forEach(function(t,i){t.classList.toggle('on',i===n)});
  document.querySelectorAll('.layer').forEach(function(l,i){l.classList.toggle('on',i===n)});
  window.scrollTo({top:0,behavior:'smooth'});scrollTabIntoView(n);
  if(n===1&&!scnInit)initScenarios();
  if(n===2&&!fcInitDone){fcRender();fcInitDone=true;}
  if(n===3)drillInit();
  if(n===4)matchInit();
  if(n===5&&!quizRendered){renderQuiz();quizRendered=true;loadHistory();}
  if(n===6)loadCheckpoints();
}

/* ══ SCENARIOS ══ */
var SCENARIOS=[
  {text:'Sociolog želi istražiti kako beskućnici doživljavaju svoju svakodnevicu. Pridružuje se grupi beskućnika na 6 mjeseci, spava u skloništu, jede u pučkoj kuhinji i bilježi svoja zapažanja u dnevnik.',q:'Koja metoda istraživanja se opisuje?',opts:['Anketa','Eksperiment','Promatranje sa sudjelovanjem','Sekundarna analiza'],ok:2,fb:'Promatranje sa sudjelovanjem — „pridružuje se", „participira" u aktivnostima grupe. Goffman je koristio istu metodu u mentalnim bolnicama.'},
  {text:'Politička stranka želi predvidjeti rezultate nadolazećih izbora. Angažira agenciju koja telefonski ispituje 1200 nasumično odabranih građana koristeći standardizirani upitnik s 15 pitanja.',q:'Koja metoda istraživanja se koristi?',opts:['Promatranje','Anketa','Analiza sadržaja','Eksperiment'],ok:1,fb:'Anketa — veliki uzorak (1200), standardizirani upitnik, brzo, kvantitativno. Ključne riječi: „ispituje", „upitnik", „nasumično odabranih".'},
  {text:'Istraživač postavlja hipotezu: „Djeca koja jedu doručak imaju bolje ocjene od djece koja ne doručkuju." U ovoj hipotezi „ocjene" su:',q:'Koja vrsta varijable su „ocjene" u ovoj hipotezi?',opts:['Nezavisna varijabla','Zavisna varijabla','Operacionalizacija','Korelacija'],ok:1,fb:'Zavisna varijabla = POSLJEDICA. Doručak (nezavisna = uzrok) → ocjene (zavisna = posljedica). Pitaj se: „Što se mijenja kao rezultat?" → to je zavisna.'},
  {text:'Studija pokazuje da gradovi s više kina imaju i više kriminala. Novinar zaključuje: „Kina uzrokuju kriminal!"',q:'Koja je logička pogreška u novinarovom zaključku?',opts:['Nepouzdano mjerenje','Pogrešna operacionalizacija','Miješanje korelacije i uzročnosti','Nevaljani uzorak'],ok:2,fb:'Korelacija ≠ uzročnost! I kina i kriminal su posljedica treće varijable — veličine grada. Veći grad = više svega. Ovo je klasični primjer lažne uzročnosti.'},
  {text:'Profesorica sociologije želi analizirati kako su žene prikazane u hrvatskim televizijskim reklamama. Snima 200 reklama i sustavno kategorizira uloge žena (domaćica, profesionalka, objekt...).',q:'Koja metoda istraživanja se koristi?',opts:['Anketa','Promatranje','Analiza sadržaja','Eksperiment'],ok:2,fb:'Analiza sadržaja — sustavno proučavanje medijskih tekstova. Ključne riječi: „kategorizira", „analizira sadržaj", „mediji".'},
  {text:'Psiholog dijeli 60 učenika u dvije grupe. Jednoj grupi govori da su „daroviti" (eksperimentalna grupa), drugoj ne govori ništa (kontrolna grupa). Nakon 3 mjeseca uspoređuje njihove ocjene.',q:'Koja metoda i koji efekt se ovdje istražuju?',opts:['Anketa + Hawthorne efekt','Eksperiment + samoispunjujuće proročanstvo','Promatranje + Verstehen','Sekundarna analiza + korelacija'],ok:1,fb:'Eksperiment (kontrolirani uvjeti, dvije grupe) koji istražuje samoispunjujuće proročanstvo — očekivanja istraživača utječu na rezultat.'},
  {text:'Sociolog želi istražiti stavove studenata o plaćanju školarina. Šalje online anketu na 5000 email adresa studenata s Filozofskog fakulteta. Odgovori mu samo 120 studenata.',q:'Koji je glavni problem ovog istraživanja?',opts:['Nepouzdano mjerenje','Nereprezentativni uzorak','Loša operacionalizacija','Hawthorne efekt'],ok:1,fb:'Nereprezentativni uzorak — od 5000 odgovorilo samo 120 (2.4%). Oni koji su odgovorili vjerojatno imaju jači stav o školarinama od onih koji nisu — to je pristranost uzorka (self-selection bias).'},
  {text:'Istraživač proučava udžbenike povijesti iz 1950-ih i 2020-ih i uspoređuje kako je prikazan Drugi svjetski rat — koliko stranica, koji događaji su naglašeni, koji su izostavljeni.',q:'Koja metoda istraživanja se koristi?',opts:['Anketa','Eksperiment','Analiza sadržaja','Promatranje sa sudjelovanjem'],ok:2,fb:'Analiza sadržaja — sustavno proučavanje tekstova i dokumenata. Ključne riječi: „proučava udžbenike", „uspoređuje prikaz", „kategorizira".'},
  {text:'Sociolog ima hipotezu: „Što više sati student uči, to je njegova prosječna ocjena viša." Provodi istraživanje na 200 studenata i potvrđuje hipotezu.',q:'Koji je tip istraživačkog pristupa primijenjen?',opts:['Induktivni — od podataka prema teoriji','Deduktivni — od hipoteze prema podacima','Etnografski','Kvalitativni'],ok:1,fb:'Deduktivni pristup: počinje s HIPOTEZOM (teorija), pa se prikupljaju podaci da se TESTIRA. Induktivni je obrnuto — prvo podaci, pa iz njih izvodiš teoriju.'},
  {text:'Istraživač na početku istraživanja smatra: „Mladi koriste TikTok zato što su površni." Tijekom 50 dubinskih intervjua otkriva da mladi koriste TikTok zbog osjećaja zajednice i kreativnog izražaja. Mijenja svoju početnu pretpostavku.',q:'Koje je etiko-istraživačko načelo istraživač primjenio?',opts:['Mertonova norma organiziranog skepticizma','Hawthorneov efekt','Operacionalizacija','Reprezentativnost uzorka'],ok:0,fb:'Mertonova norma ORGANIZIRANI SKEPTICIZAM — spremnost da se preispitaju vlastite pretpostavke pred dokazima. Jedna od 4 normi znanstvene zajednice (CUDOS).'}
];
var scnIdx=0,scnInit=false,scnScore=0;
function initScenarios(){scnInit=true;scnIdx=0;scnScore=0;shuffle(SCENARIOS);showScenario();}
function showScenario(){
  if(scnIdx>=SCENARIOS.length){document.getElementById('scn-text').innerHTML='';document.getElementById('scn-q').textContent='';document.getElementById('scn-opts').innerHTML='';document.getElementById('scn-fb').className='sc-fb';document.getElementById('scn-fb').style.display='none';document.getElementById('scn-next').style.display='none';document.getElementById('scn-counter').textContent='Gotovo';var pct=Math.round(scnScore/SCENARIOS.length*100);var el=document.getElementById('scn-score');el.style.display='block';el.innerHTML='<div style="background:var(--dim-am);border:1px solid var(--bd-am);border-radius:var(--r3);padding:20px;text-align:center"><div style="font-family:var(--display);font-size:40px;font-weight:900;background:linear-gradient(135deg,var(--amber-l),var(--honey));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text">'+scnScore+'/'+SCENARIOS.length+'</div><div style="font-family:var(--serif);font-size:14px;color:var(--t2);margin-top:8px">'+(pct>=80?'Odlično! Primjeri su ti jasni.':pct>=50?'Dobro — ponovi slabije teme.':'Vrati se na Gradivo.')+'</div><button class="fc-btn" onclick="scnScore=0;scnIdx=0;document.getElementById(\\'scn-score\\').style.display=\\'none\\';initScenarios()" style="margin-top:12px;padding:8px 20px">🔄 Ponovi</button></div>';if(pct===100)confetti();soundDone();markTab(2);return;}
  var s=SCENARIOS[scnIdx];document.getElementById('scn-text').textContent=s.text;document.getElementById('scn-q').textContent=s.q;var fb=document.getElementById('scn-fb');fb.className='sc-fb';fb.style.display='none';fb.textContent='';document.getElementById('scn-next').style.display='none';document.getElementById('scn-counter').textContent=(scnIdx+1)+' / '+SCENARIOS.length;updateScnProg(scnIdx,SCENARIOS.length);var el=document.getElementById('scn-score');if(el)el.style.display='none';
  var h='';s.opts.forEach(function(o,i){h+='<button class="sc-opt" onclick="scnAns('+i+','+s.ok+')">'+o+'</button>';});document.getElementById('scn-opts').innerHTML=h;
}
function scnAns(pick,ok){document.querySelectorAll('.sc-opt').forEach(function(b,i){b.classList.add('dis');if(i===ok)b.classList.add('ok');if(i===pick&&i!==ok)b.classList.add('ng');});var fb=document.getElementById('scn-fb');if(pick===ok){fb.className='sc-fb ok';fb.textContent='✓ Točno! '+SCENARIOS[scnIdx].fb;scnScore++;soundOk();}else{fb.className='sc-fb ng';fb.textContent='✗ '+SCENARIOS[scnIdx].fb;soundNg();}document.getElementById('scn-next').style.display='inline-block';}
function scnNext(){scnIdx++;showScenario();}

/* ══ FLASHCARD SYSTEM ══ */
var FC_DATA=[
  {e:'📏',term:'Pouzdanost',def:'Mjerni instrument mjeri uvijek na isti način — konzistentnost.',author:'Metodologija'},
  {e:'🎯',term:'Valjanost',def:'Mjerni instrument mjeri točno ono što smo htjeli izmjeriti.',author:'Metodologija'},
  {e:'🔄',term:'Nezavisna varijabla',def:'Varijabla koju smatramo UZROKOM promjene.',author:'Metodologija'},
  {e:'📊',term:'Zavisna varijabla',def:'Varijabla koju smatramo POSLJEDICOM — ovisi o nezavisnoj.',author:'Metodologija'},
  {e:'🔗',term:'Korelacija',def:'Pravilni odnos između varijabli. ALI: korelacija ≠ uzročnost!',author:'Metodologija'},
  {e:'📋',term:'Anketa',def:'Upitnik, veliki uzorak, brzo. Glasačke preferencije, stavovi.',author:'Metoda'},
  {e:'👁',term:'Promatranje sa sudj.',def:'Istraživač živi s grupom i participira. Goffman: mentalne bolnice.',author:'Metoda'},
  {e:'🔬',term:'Eksperiment',def:'Kontrolirani uvjeti. Hawthorne efekt = promatranje mijenja ponašanje.',author:'Metoda'},
  {e:'🧪',term:'Paradigma (Kuhn)',def:'Pogled na svijet znanosti. Paradigma → kriza → revolucija → nova paradigma.',author:'Thomas Kuhn'},
  {e:'📐',term:'Etos znanosti (Merton)',def:'4 norme: univerzalizam, zajedništvo, bezinteresnost, org. skepticizam.',author:'Robert Merton'},
  {e:'🔧',term:'Operacionalizacija',def:'Pretvaranje apstraktnog koncepta u mjerljivu varijablu. Siromaštvo → prihod < X.',author:'Metodologija'},
  {e:'📈',term:'Hawthorne efekt',def:'Samo činjenica da su ispitanici promatrani mijenja njihovo ponašanje.',author:'Eksperiment'},
  {e:'🏥',term:'Totalne institucije',def:'Institucije gdje štićenici žive, rade i spavaju pod stalnim nadzorom. Bolnice, zatvori, vojarne.',author:'Erving Goffman'},
  {e:'🔼',term:'Induktivno zaključivanje',def:'Od pojedinačnog prema općem. Promatraš primjere → izvlačiš zaključak. Problem: jedan protuprimjer ruši generalizaciju.',author:'Metodologija'}
];
var fcKnew=0,fcDidnt=0,fcRated={},fcPool=[];
function fcRender(pool){var p=pool||FC_DATA;fcPool=p;fcRated={};fcKnew=0;fcDidnt=0;document.getElementById('fc-knew-n').textContent='0';document.getElementById('fc-didnt-n').textContent='0';document.getElementById('fc-remaining').textContent='/ '+p.length;document.getElementById('fc-done').classList.remove('show');var c=document.getElementById('fc-container');c.innerHTML='';p.forEach(function(f,i){c.innerHTML+='<div class="fc" id="fc-'+i+'" onclick="this.classList.toggle(\\'flipped\\')"><div class="fc-inner"><div class="fc-front"><div class="fc-emoji">'+f.e+'</div><div class="fc-term">'+f.term+'</div><div class="fc-hint">Klikni za odgovor</div></div><div class="fc-back"><div class="fc-def">'+f.def+'</div><div class="fc-author">'+f.author+'</div><div class="fc-rate-row"><button class="fc-rate knew" onclick="event.stopPropagation();fcRate('+i+',true)">✓ Znao/la</button><button class="fc-rate didnt" onclick="event.stopPropagation();fcRate('+i+',false)">✗ Ne znam</button></div></div></div></div>';});}
function fcRate(idx,knew){if(fcRated[idx]!==undefined)return;fcRated[idx]=knew;if(knew)fcKnew++;else fcDidnt++;document.getElementById('fc-knew-n').textContent=fcKnew;document.getElementById('fc-didnt-n').textContent=fcDidnt;var btns=document.querySelectorAll('#fc-'+idx+' .fc-rate');btns.forEach(function(b){b.classList.add('rated')});if(knew){document.getElementById('fc-'+idx).style.borderColor='rgba(39,174,96,.3)';soundOk();}else{document.getElementById('fc-'+idx).style.borderColor='rgba(192,57,43,.3)';soundNg();}if(fcKnew+fcDidnt>=fcPool.length){var pct=Math.round(fcKnew/fcPool.length*100);document.getElementById('fc-done-num').textContent=fcKnew+'/'+fcPool.length;document.getElementById('fc-done-txt').textContent=pct>=80?'Pojmovi su ti jasni!':pct>=50?'Ponovi neznane.':'Vrati se na gradivo.';document.getElementById('fc-done').classList.add('show');if(pct===100)confetti();soundDone();markTab(3);}}
function fcShuffle(){var p=FC_DATA.slice();shuffle(p);fcRender(p);}
function fcReset(){var unknowns=[];fcPool.forEach(function(f,i){if(fcRated[i]===false)unknowns.push(f)});if(unknowns.length>0){shuffle(unknowns);fcRender(unknowns);}else{fcRender(fcPool);}}
function fcShowAll(){document.querySelectorAll('.fc').forEach(function(f){f.classList.add('flipped')});}
var fcInitDone=false;

/* ══ DRILL ══ */
var DRILL=[
  {q:"Pouzdanost znači:",opts:["Mjeri pravu stvar","Uvijek mjeri isto","Mjeri uzrok","Mjeri posljedicu"],ok:1,fb:"Pouzdanost = konzistentnost."},
  {q:"Valjanost znači:",opts:["Uvijek isto","Mjeri točno ono što želimo","Veliki uzorak","Brzo"],ok:1,fb:"Valjanost = točnost."},
  {q:"Nezavisna varijabla =",opts:["Posljedica","Uzrok","Korelacija","Uzorak"],ok:1,fb:"Nezavisna = uzrok."},
  {q:"'Participira u aktivnostima grupe' →",opts:["Anketa","Eksperiment","Promatranje sa sudj.","Sek. analiza"],ok:2,fb:"Participira = promatranje sa sudjelovanjem."},
  {q:"Veliki uzorak, glasačke preferencije →",opts:["Eksperiment","Promatranje","Anketa","Analiza sadržaja"],ok:2,fb:"Anketa — brzo, veliki uzorak."},
  {q:"Hawthorne efekt =",opts:["Korelacija","Promatranje mijenja ponašanje","Paradigma","Bezinteresnost"],ok:1,fb:"Samo promatranje mijenja ponašanje."},
  {q:"Kuhn: paradigma → kriza →",opts:["Akumulacija","Revolucija","Pozitivizam","Univerzalizam"],ok:1,fb:"Paradigma → kriza → revolucija."},
  {q:"Mertonove 4 norme NE uključuju:",opts:["Univerzalizam","Zajedništvo","Profitabilnost","Skepticizam"],ok:2,fb:"Profitabilnost — Merton traži bezinteresnost."},
  {q:"Korelacija znači:",opts:["Uzročnost","Pravilni odnos varijabli","Pouzdanost","Valjanost"],ok:1,fb:"Korelacija ≠ uzročnost!"},
  {q:"Durkheim + statistike samoubojstava →",opts:["Anketa","Promatranje","Eksperiment","Sekundarna analiza"],ok:3,fb:"Sekundarna analiza — koristi tuđe podatke."},
  {q:"Operacionalizacija =",opts:["Mjerenje uzročnosti","Koncept → mjerljiva varijabla","Paradigma","Uzorak"],ok:1,fb:"Apstraktni koncept → mjerljiva varijabla."},
  {q:"Kvantitativno istraživanje odgovara na:",opts:["Zašto?","Kako?","Koliko?","Tko?"],ok:2,fb:"Kvantitativno = koliko, koliko često. Kvalitativno = zašto, kako."},
  {q:"Goffman: totalne institucije =",opts:["Demokratske organizacije","Institucije stalnog nadzora","Normativne org.","Paradigme"],ok:1,fb:"Totalne institucije — stalni nadzor, gubitak privatnosti."},
  {q:"Induktivno zaključivanje =",opts:["Opće → pojedinačno","Pojedinačno → opće","Uzročnost","Korelacija"],ok:1,fb:"Induktivno = pojedinačno → opće. Deduktivno = opće → pojedinačno."}
,
  {q:"Mertonove norme znanosti (CUDOS) =",opts:["Komunizam, univerzalizam, dezinteresiranost, organizirani skepticizam","Korelacija, uzročnost, dosljednost, originalnost","Komunikacija, ujedinjenje, dokaz, statistika","Kultura, umjetnost, država, obrazovanje"],ok:0,fb:"Merton CUDOS: Komunizam (znanje je javno), Univerzalizam (kriteriji isti za sve), Dezinteresiranost (znanstveni interes prije osobnog), Organizirani Skepticizam (sve treba preispitati)."},
  {q:"Kvantitativno istraživanje =",opts:["Dubinski intervjui, mali uzorak","Brojevi, veliki uzorak, statistička analiza","Promatranje sa sudjelovanjem","Etnografija"],ok:1,fb:"Kvantitativno: BROJEVI, veliki uzorak, statistika, generalizacija. Anketa, eksperiment. Suprotno kvalitativnom (dubina, znacenje, mali uzorak)."},
  {q:"Reprezentativni uzorak =",opts:["Prijatelji istraživača","Volonteri","Slučajno odabrani — odražava strukturu populacije","Prvih 100 koji odgovore"],ok:2,fb:"Reprezentativni uzorak: slučajno odabran iz populacije, odražava njezinu strukturu. Omogućuje generalizaciju rezultata na cijelu populaciju."},
  {q:"Hawthorne efekt =",opts:["Pogreška u uzorku","Promjena ponašanja zbog svijesti o promatranju","Statisticška anomalija","Korelacija bez uzročnosti"],ok:1,fb:"Hawthorne efekt: ljudi se ponašaju drukčije kad znaju da ih netko promatra. Važno upozorenje u sociološkim istraživanjima — prisutnost istraživača MIJENJA fenomen koji se istražuje."}
];
var DRILL_MASTER=DRILL.slice();var di=0,dScore=0,dTotal=DRILL.length,dTimerInt=null,dSeconds=0,drillWrongQ=[];
function drillInit(){di=0;dScore=0;dSeconds=0;drillWrongQ=[];DRILL=DRILL_MASTER.slice();dTotal=DRILL.length;document.getElementById('drill-retry-wrong').style.display='none';updateDrillWrongBadge();shuffle(DRILL);clearInterval(dTimerInt);dTimerInt=setInterval(function(){dSeconds++;var m=Math.floor(dSeconds/60);var s=dSeconds%60;document.getElementById('drill-timer').textContent=m+':'+(s<10?'0':'')+s},1000);loadDrillBest();drillShow();}
function drillShow(){if(di>=dTotal){clearInterval(dTimerInt);document.getElementById('drill-q').innerHTML='<span style="color:var(--amber-l)">Završeno! '+dScore+'/'+dTotal+' za '+document.getElementById('drill-timer').textContent+'</span>';document.getElementById('drill-opts').innerHTML='';document.getElementById('drill-fb').textContent='';document.getElementById('drill-next').style.display='none';saveDrillBest();markTab(4);if(drillWrongQ.length>0)document.getElementById('drill-retry-wrong').style.display='block';soundDone();return;}var d=DRILL[di];document.getElementById('drill-q').textContent=d.q;document.getElementById('drill-fb').textContent='';document.getElementById('drill-fb').className='drill-fb';document.getElementById('drill-next').style.display='none';document.getElementById('drill-prog').textContent=(di+1)+'/'+dTotal;document.getElementById('drill-fill').style.width=Math.round(di/dTotal*100)+'%';var h='';d.opts.forEach(function(o,i){h+='<button class="drill-opt" onclick="drillAns('+i+','+d.ok+')">'+o+'</button>';});document.getElementById('drill-opts').innerHTML=h;}
function drillAns(pick,ok){var btns=document.querySelectorAll('.drill-opt');btns.forEach(function(b,i){b.classList.add('dis');if(i===ok)b.classList.add('ok');if(i===pick&&i!==ok)b.classList.add('ng');});var fb=document.getElementById('drill-fb');if(pick===ok){dScore++;fb.textContent='✓ '+DRILL[di].fb;fb.className='drill-fb ok';soundOk();}else{fb.textContent='✗ '+DRILL[di].fb;fb.className='drill-fb ng';soundNg();drillWrongQ.push(DRILL[di]);updateDrillWrongBadge();}document.getElementById('drill-next').style.display='inline-block';}
function drillNext(){di++;drillShow();}

/* ══ MATCH GAME ══ */
var PAIRS=[
  {id:'m1',left:'Pouzdanost',right:'Uvijek mjeri isto (konzistentnost)'},
  {id:'m2',left:'Valjanost',right:'Mjeri točno ono što želimo'},
  {id:'m3',left:'Nezavisna varijabla',right:'Uzrok promjene'},
  {id:'m4',left:'Zavisna varijabla',right:'Posljedica (ovisi o uzroku)'},
  {id:'m5',left:'Korelacija',right:'Pravilni odnos, ali ≠ uzročnost'},
  {id:'m6',left:'Paradigma (Kuhn)',right:'Pogled na svijet → kriza → revolucija'},
  {id:'m7',left:'Hawthorne efekt',right:'Promatranje mijenja ponašanje'},
  {id:'m8',left:'Operacionalizacija',right:'Apstraktni koncept → mjerljiva varijabla'}
];
var mSel=null,mMatched=0,mTotal=PAIRS.length;
function matchInit(){mSel=null;mMatched=0;var usePairs=PAIRS.slice(0,matchDiff);mTotal=usePairs.length;document.getElementById('mg-sc').textContent='0 / '+mTotal;var cnt=document.getElementById('mg-count');if(cnt)cnt.textContent=mTotal;document.getElementById('mg-fb').textContent='Klikni pojam, pa definiciju.';document.getElementById('mg-reset').style.display='none';var left=usePairs.map(function(p){return{id:p.id,text:p.left}});var right=usePairs.map(function(p){return{id:p.id,text:p.right}});shuffle(left);shuffle(right);var lh='',rh='';left.forEach(function(l){lh+='<button class="match-btn" data-pair="'+l.id+'" data-side="L" onclick="matchClick(this)">'+l.text+'</button>';});right.forEach(function(r){rh+='<button class="match-btn" data-pair="'+r.id+'" data-side="R" onclick="matchClick(this)">'+r.text+'</button>';});document.getElementById('mg-left').innerHTML=lh;document.getElementById('mg-right').innerHTML=rh;matchTimerStart();}
function matchClick(el){if(el.classList.contains('matched'))return;if(!mSel){el.classList.add('sel');mSel=el;return;}if(el.dataset.side===mSel.dataset.side){mSel.classList.remove('sel');el.classList.add('sel');mSel=el;return;}if(el.dataset.pair===mSel.dataset.pair){el.classList.add('matched');mSel.classList.remove('sel');mSel.classList.add('matched');mMatched++;soundOk();document.getElementById('mg-sc').textContent=mMatched+' / '+mTotal;document.getElementById('mg-fb').textContent='✓ '+mMatched+'/'+mTotal;if(mMatched===mTotal){document.getElementById('mg-fb').textContent='🎉 Sve spojeno!';document.getElementById('mg-reset').style.display='block';matchTimerStop();markTab(5);soundDone();confetti();}mSel=null;}else{el.classList.add('wrong');mSel.classList.add('wrong');soundNg();document.getElementById('mg-fb').textContent='✗ Pokušaj ponovo';var a=el,b=mSel;setTimeout(function(){a.classList.remove('wrong');b.classList.remove('sel','wrong');},600);mSel=null;}}
function matchReset(){matchInit();}

/* ══ QUIZ ══ */
var ALL_Q=[
  {id:'q1',meta:'Metode · Promatranje',text:'Koju metodu primjenjuje sociolog koji participira u svim aktivnostima i načinu života beskućnika?',opts:[{t:'Anketu',ok:false},{t:'Analizu sadržaja',ok:false},{t:'Promatranje sa sudjelovanjem',ok:true},{t:'Sekundarnu analizu',ok:false}],c:'✓ Ključna riječ „participira" = sudjeluje → promatranje sa sudjelovanjem. Goffman je tako istraživao mentalne bolnice (knjiga Asylums). Na maturi: kad god vidiš „participira" → ovaj odgovor.',w:'✗ Promatranje sa sudjelovanjem. „Participira" je ključna riječ koja se ponavlja na gotovo svakom roku.'},
  {id:'q2',meta:'Metode · Anketa',text:'Kojom se metodom u kratkom vremenu istražuju glasačke preferencije birača?',opts:[{t:'Anketom',ok:true},{t:'Eksperimentom',ok:false},{t:'Promatranjem sa sudjelovanjem',ok:false},{t:'Analizom dokumenata',ok:false}],c:'✓ Anketa — brzo, veliki uzorak, standardizirani upitnik. Idealna za kvantitativno ispitivanje stavova velike populacije u kratkom roku.',w:'✗ Anketa. Ključne riječi: „u kratkom vremenu" + „glasačke preferencije" + „predviđanje" = anketa.'},
  {id:'q3',meta:'Mjerenje · Pouzdanost',text:'Pouzdanost mjernog instrumenta znači da:',opts:[{t:'Mjeri točno ono što želimo',ok:false},{t:'Uvijek mjeri na isti način',ok:true},{t:'Ima veliki uzorak',ok:false},{t:'Koristi kontrolnu grupu',ok:false}],c:'✓ Pouzdanost = konzistentnost. Vaga uvijek pokazuje istu težinu. Instrument koji danas kaže 5 kg, a sutra 7 kg za isti predmet — NIJE pouzdan.',w:'✗ Pouzdanost = uvijek isto (konzistentnost). Valjanost = mjeri pravu stvar (točnost). Ne zamjenjuj ih!'},
  {id:'q4',meta:'Mjerenje · Valjanost',text:'Valjanost mjernog instrumenta znači da:',opts:[{t:'Uvijek daje iste rezultate',ok:false},{t:'Mjeri točno ono što smo htjeli izmjeriti',ok:true},{t:'Koristimo eksperiment',ok:false},{t:'Imamo velik uzorak',ok:false}],c:'✓ Valjanost = točnost. IQ test koji zapravo mjeri inteligenciju, a ne samo sposobnost rješavanja specifičnog tipa zadataka. Može biti pouzdano ali nevaljano — vaga koja konzistentno pokazuje krivu težinu.',w:'✗ Valjanost = mjeri pravu stvar. Pouzdanost = konzistentno. Mnogi učenici ovo zamjenjuju na maturi.'},
  {id:'q5',meta:'Varijable',text:'U hipotezi „viši dohodak roditelja uzrokuje bolji školski uspjeh djece" zavisna varijabla je:',opts:[{t:'Dohodak roditelja',ok:false},{t:'Školski uspjeh djece',ok:true},{t:'Obrazovanje roditelja',ok:false},{t:'Dob djece',ok:false}],c:'✓ Zavisna = posljedica. Školski uspjeh OVISI o dohotku roditelja. Nezavisna (uzrok) = dohodak. Zavisna (posljedica) = uspjeh. Pitaj se: „Što se mijenja kao rezultat?"',w:'✗ Zavisna varijabla = posljedica = školski uspjeh djece. Dohodak je nezavisna (uzrok).'},
  {id:'q6',meta:'Znanost · Merton',text:'Robert Merton smatra da je znanost organizirana oko 4 normi. Koja NIJE jedna od njih?',opts:[{t:'Univerzalizam',ok:false},{t:'Zajedništvo',ok:false},{t:'Profitabilnost',ok:true},{t:'Organizirani skepticizam',ok:false}],c:'✓ Profitabilnost je SUPROTNO od Mertonove 3. norme (bezinteresnost). Merton traži da se znanošću bavi radi istine, ne zarade. 4 norme: univerzalizam, zajedništvo, bezinteresnost, org. skepticizam.',w:'✗ Profitabilnost. Mertonova 3. norma je BEZINTERESNOST — suprotno od profita. Učenici padaju na ovo jer zvuči logično da bi znanost trebala biti profitabilna.'},
  {id:'q7',meta:'Znanost · Kuhn',text:'Thomas Kuhn opisuje napredak znanosti kao:',opts:[{t:'Polaganu akumulaciju znanja',ok:false},{t:'Smjenu paradigmi kroz znanstvene revolucije',ok:true},{t:'Rezultat bezinteresnosti',ok:false},{t:'Primjenu eksperimentalne metode',ok:false}],c:'✓ Kuhn OPOVRGAVA polaganu akumulaciju. Paradigma → normalna znanost → anomalije → kriza → REVOLUCIJA → nova paradigma. Primjer: geocentrični → heliocentrični sustav.',w:'✗ Kuhn: paradigma → anomalije → kriza → znanstvena revolucija → nova paradigma. NE polaga akumulacija.'},
  {id:'q8',meta:'Metode · Eksperiment',text:'Hawthorne efekt u sociologiji označava:',opts:[{t:'Korelaciju između varijabli',ok:false},{t:'Znanstvenu revoluciju',ok:false},{t:'Da promatranje ispitanika mijenja njihovo ponašanje',ok:true},{t:'Pouzdanost mjerenja',ok:false}],c:'✓ Hawthorne efekt — radnici u tvornici Western Electric bili su produktivniji SAMO jer su znali da ih netko promatra, bez obzira na promjene uvjeta rada. Ovo je problem eksperimentalne metode.',w:'✗ Hawthorne efekt = samo promatranje mijenja ponašanje ispitanika. Problem za sve eksperimentalne metode.'},
  {id:'q9',meta:'Metode · Sek. analiza',text:'Durkheim je koristio statistike samoubojstava različitih zemalja. Koja metoda?',opts:[{t:'Anketa',ok:false},{t:'Promatranje',ok:false},{t:'Eksperiment',ok:false},{t:'Sekundarna analiza',ok:true}],c:'✓ Sekundarna analiza — korištenje VEĆ PRIKUPLJENIH podataka (tuđih statistika, dokumenata). Durkheim NIJE sam anketirao ljude — koristio je postojeće državne statistike.',w:'✗ Sekundarna analiza. Durkheim nije prikupljao vlastite podatke, koristio je postojeće statistike = sekundarna analiza.'},
  {id:'q10',meta:'Mjerenje · Korelacija',text:'Korelacija između dvije varijable znači da:',opts:[{t:'Jedna uzrokuje drugu',ok:false},{t:'Promjena jedne je povezana s promjenom druge',ok:true},{t:'Obje su nezavisne',ok:false},{t:'Mjerenje je pouzdano',ok:false}],c:'✓ Korelacija = pravilni odnos. Porast prodaje sladoleda korelira s utapanjima — ali sladoled NE uzrokuje utapanja (oboje uzrokuje ljeto). Korelacija ≠ uzročnost!',w:'✗ Korelacija = povezanost promjena, ali NE nužno uzročnost. Klasična zamka na maturi.'},
  {id:'q11',meta:'Goffman · Totalne institucije',text:'Erving Goffman u knjizi Asylums istražuje mentalne bolnice. Kako naziva institucije u kojima štićenici žive pod stalnim nadzorom?',opts:[{t:'Karceralme organizacije',ok:false},{t:'Formalne organizacije',ok:false},{t:'Totalne institucije',ok:true},{t:'Birokracije',ok:false}],c:'✓ Totalne institucije — nepostojanje privatnog života, zajednički život, planirane aktivnosti, podjela na štićenike i osoblje, kontaminacija osobnosti, resocijalizacija. Goffman je koristio promatranje sa sudjelovanjem!',w:'✗ Totalne institucije (Goffman). Karceralme organizacije su Foucaultov pojam (srodan, ali drugačiji). Birokracija je Weberov pojam.'},
  {id:'q12',meta:'Metodologija · Zaključivanje',text:'Sociolog promatra 200 obitelji i zaključuje: „Obitelji s višim dohotkom imaju manje djece." Koji je to tip zaključivanja?',opts:[{t:'Deduktivno',ok:false},{t:'Induktivno',ok:true},{t:'Operacionalizacija',ok:false},{t:'Paradigma',ok:false}],c:'✓ Induktivno = od pojedinačnog (200 obitelji) prema općem (generalizacija). Promatraš primjere → izvlačiš zaključak. Problem: jedan protuprimjer može srušiti generalizaciju.',w:'✗ Induktivno zaključivanje. Od pojedinačnih opažanja prema općoj generalizaciji. Deduktivno bi bilo: „Svi siromašni imaju više djece. Ova obitelj je siromašna. → Ova obitelj ima više djece."'}
,
  {id:'q13',meta:'Mertonove norme znanosti',text:'Sto je &quot;organizirani skepticizam&quot; kao Mertonova norma znanosti?',opts:[{t:'Slijepa vjera u znanstvene autoritete',ok:false},{t:'Spremnost preispitati sve tvrdnje, uključujući vlastite',ok:true},{t:'Kritika religije',ok:false},{t:'Politička neutralnost',ok:false}],c:'Organizirani skepticizam: jedna od 4 Mertonove norme (CUDOS). Znanstvenik MORA preispitati sve tvrdnje, biti spreman promijeniti mišljenje pred novim dokazima. Suprotno dogmatizmu.',w:'Organizirani skepticizam = preispitivanje, ne slijepo prihvaćanje. Nije politicki nego epistemoloski.'},
  {id:'q14',meta:'Kvantitativno vs kvalitativno',text:'Koja od sljedecih metoda je tipicno KVALITATIVNA?',opts:[{t:'Anketa s 1000 ispitanika',ok:false},{t:'Eksperiment s kontrolnom grupom',ok:false},{t:'Dubinski intervju s 15 ispitanika',ok:true},{t:'Statistička analiza popisa stanovništva',ok:false}],c:'Kvalitativne metode: dubina razumijevanja, mali uzorak, fokus na značenje. Dubinski intervju, etnografija, fokus grupa, analiza diskursa. Suprotno kvantitativnim (brojevi, generalizacija).',w:'Kvalitativno = dubina, znacenje, mali uzorak. Anketa i eksperiment su kvantitativni.'},
  {id:'q15',meta:'Korelacija vs uzročnost',text:'Studija pokazuje pozitivnu korelaciju izmedju potrošnje sladoleda i broja utapanja. Sto je najbolji zaključak?',opts:[{t:'Sladoled uzrokuje utapanja',ok:false},{t:'Utapanja uzrokuju potrebu za sladoledom',ok:false},{t:'Treća varijabla (ljeto/vrućina) uzrokuje obje pojave',ok:true},{t:'Slučajna povezanost bez znacenja',ok:false}],c:'Klasični primjer: korelacija ne implicira uzrokovanje. Treća varijabla (ljetna vrućina) uzrokuje i veću potrošnju sladoleda i više plivanja, pa time i više utapanja. Važno: uvijek pita se ima li skrivena varijabla.',w:'Korelacija ≠ uzročnost. Traži treću varijablu — cesto je to vrijeme, godišnje doba, ekonomski faktori.'},
  {id:'q16',meta:'Etika istraživanja',text:'Koji etiko-istraživački princip nalaže da ispitanik mora znati svrhu istraživanja prije sudjelovanja?',opts:[{t:'Anonimnost',ok:false},{t:'Informirani pristanak',ok:true},{t:'Reprezentativnost',ok:false},{t:'Operacionalizacija',ok:false}],c:'Informirani pristanak (informed consent): ispitanik mora razumjeti svrhu, metode, rizike i pravo na odustajanje PRIJE sudjelovanja. Ključni princip etike istraživanja u sociologiji.',w:'Informirani pristanak ≠ anonimnost. Anonimnost = zaštita identiteta. Informirani pristanak = znati i pristati na sudjelovanje.'}
];
var answered={},correct=0,total=ALL_Q.length,quizRendered=false,wrongIds=[],retryMode=false,retryPool=[];
function renderQuiz(pool){var qs=pool||ALL_Q;if(!pool){answered={};correct=0;wrongIds=[];}var c=document.getElementById('quiz-container');c.innerHTML='';qs.forEach(function(q){var oh=q.opts.map(function(o,oi){return '<button class="qo" onclick="qa(\\''+q.id+'\\','+oi+','+o.ok+',\\''+q.id+'e\\')"><span class="qo-num">'+['A','B','C','D'][oi]+'</span>'+o.t+'</button>';}).join('');c.innerHTML+='<div class="qb" id="qb-'+q.id+'"><div class="qm">'+q.meta+'</div><div class="qq">'+q.text+'</div><div class="qb-opts">'+oh+'</div><div class="qe" id="'+q.id+'e"></div></div>';});}
function qa(qid,idx,ok,eid){if(answered[qid]!==undefined)return;var pool=retryMode?retryPool:ALL_Q;answered[qid]=ok;if(ok){correct++;soundOk();}else{soundNg();wrongIds.push(qid);}var qd=pool.find(function(q){return q.id===qid});document.querySelectorAll('#qb-'+qid+' .qo').forEach(function(o,i){o.classList.add('dis');if(i===idx)o.classList.add(ok?'ok':'ng');if(!ok&&qd.opts[i].ok)o.classList.add('ok')});var e=document.getElementById(eid);e.innerHTML='<div class="'+(ok?'qe-ok':'qe-no')+'">'+(ok?qd.c:qd.w)+'</div>';e.classList.add('show');var done=Object.keys(answered).length;var curTotal=pool.length;var pct=Math.round(done/curTotal*100);document.getElementById('quiz-prog-fill').style.width=pct+'%';document.getElementById('quiz-prog-txt').textContent=done+' / '+curTotal+' odgovoreno';var next=pool.slice(pool.indexOf(qd)+1).find(function(q){return answered[q.id]===undefined});if(next)setTimeout(function(){document.getElementById('qb-'+next.id).scrollIntoView({behavior:'smooth',block:'center'})},300);if(done===curTotal){var p=Math.round(correct/curTotal*100);document.getElementById('snum').textContent=correct+'/'+curTotal;document.getElementById('slbl2').textContent=p>=80?'Odlično! Metode su ti jasne!':p>=60?'Ponovi slabije teme.':'Vrati se na Gradivo.';document.getElementById('score').classList.add('show');if(p===100)confetti();soundDone();markTab(6);if(!retryMode){saveHistory(correct,curTotal);loadHistory();if(wrongIds.length>0)document.getElementById('retry-btn').style.display='inline-flex';}if(retryMode)retryMode=false;}}
function restartQuiz(){answered={};correct=0;wrongIds=[];retryMode=false;retryPool=[];document.getElementById('score').classList.remove('show');document.getElementById('retry-btn').style.display='none';document.getElementById('quiz-prog-fill').style.width='0%';document.getElementById('quiz-prog-txt').textContent='0 / '+total+' odgovoreno';renderQuiz();window.scrollTo({top:document.getElementById('quiz-container').offsetTop-80,behavior:'smooth'});}
function startRetry(){retryPool=ALL_Q.filter(function(q){return wrongIds.indexOf(q.id)>=0});if(!retryPool.length)return;retryMode=true;answered={};correct=0;wrongIds=[];document.getElementById('score').classList.remove('show');document.getElementById('retry-btn').style.display='none';document.getElementById('quiz-prog-fill').style.width='0%';document.getElementById('quiz-prog-txt').textContent='0 / '+retryPool.length+' odgovoreno';renderQuiz(retryPool);window.scrollTo({top:document.getElementById('quiz-container').offsetTop-80,behavior:'smooth'});}
function shuffleQuiz(){shuffle(ALL_Q);restartQuiz();}

/* ══ CHECKPOINT ══ */
function cpToggle(el){el.classList.toggle('done');saveCheckpoints();updateCpUI();}
function updateCpUI(){var done=document.querySelectorAll('.cp-item.done').length;var tot=document.querySelectorAll('.cp-item').length;var pct=Math.round(done/tot*100);document.getElementById('cp-pct').textContent=pct+'%';document.getElementById('cp-footer-txt').textContent=done+' / '+tot+' završeno';document.getElementById('cp-bar-fill').style.width=pct+'%';if(pct>=100)markTab(7);updateCombinedProgress();}
function saveCheckpoints(){var states=[];document.querySelectorAll('.cp-item').forEach(function(el){states.push(el.classList.contains('done'));});lsSave('soc_s02_cp',states);}
function loadCheckpoints(){var states=lsLoad('soc_s02_cp',[]);if(!states.length)return;document.querySelectorAll('.cp-item').forEach(function(el,i){if(states[i])el.classList.add('done');else el.classList.remove('done');});updateCpUI();}
function cpResetAll(){document.querySelectorAll('.cp-item').forEach(function(el){el.classList.remove('done')});saveCheckpoints();updateCpUI();}

/* ══ PRINT ══ */
function printZapamti(){document.getElementById('l0').classList.add('print-target');window.print();setTimeout(function(){document.getElementById('l0').classList.remove('print-target')},500);}

/* ══ COMBINED PROGRESS — 7 tabs (indices 0-6, but 0=Gradivo not tracked) ══ */
function updateCombinedProgress(){var completed=Object.keys(tabCompleted).filter(function(k){return tabCompleted[k]}).length;var t=7;var pct=Math.round(completed/t*100);var circle=document.getElementById('hero-ring-circle');if(circle){var circ=138.23;circle.setAttribute('stroke-dashoffset',String(circ-(pct/100*circ)));}var rt=document.getElementById('hero-ring-text');if(rt)rt.textContent=pct+'%';var hpb=document.getElementById('hero-pb');if(hpb)hpb.style.width=pct+'%';var hpl=document.getElementById('hero-prog-lbl');if(hpl)hpl.textContent=completed+' / '+t+' tabova završeno';var pp=document.getElementById('prog-pct');if(pp)pp.textContent=pct+'%';var pb=document.getElementById('prog-bar');if(pb)pb.style.width=pct+'%';if(pct>=100){var h01=document.querySelector('.sb-item.active');if(h01)h01.classList.add('done-chapter');}}

/* ══ SCROLL / BADGES / DRILL BEST ══ */
window.addEventListener('scroll',function(){var btn=document.getElementById('scroll-top');if(window.scrollY>400)btn.classList.add('show');else btn.classList.remove('show');});
var tabCompleted=lsLoad('soc_s02_tabs',{});
function markTab(n){tabCompleted[n]=true;lsSave('soc_s02_tabs',tabCompleted);renderBadges();updateCombinedProgress();checkSessionComplete();}
function renderBadges(){Object.keys(tabCompleted).forEach(function(k){var t=document.getElementById('tab-'+k);if(t&&tabCompleted[k])t.classList.add('completed');});}
function loadDrillBest(){var best=lsLoad('soc_s02_drill_best',null);var el=document.getElementById('drill-best');if(best){el.innerHTML='Najbolje: <span>'+best.time+'</span> ('+best.score+'/'+best.total+')';el.style.display='block';}else{el.style.display='none';}}
function saveDrillBest(){var time=document.getElementById('drill-timer').textContent;var best=lsLoad('soc_s02_drill_best',null);if(!best||dScore>best.score||(dScore===best.score&&dSeconds<best.seconds)){lsSave('soc_s02_drill_best',{time:time,score:dScore,total:dTotal,seconds:dSeconds});}loadDrillBest();}
function drillRetryWrong(){if(!drillWrongQ.length)return;DRILL=drillWrongQ.slice();dTotal=DRILL.length;drillWrongQ=[];di=0;dScore=0;dSeconds=0;document.getElementById('drill-retry-wrong').style.display='none';clearInterval(dTimerInt);dTimerInt=setInterval(function(){dSeconds++;var m=Math.floor(dSeconds/60);var s=dSeconds%60;document.getElementById('drill-timer').textContent=m+':'+(s<10?'0':'')+s},1000);drillShow();}

/* ══ TAB SCROLL ══ */
function updateTabScroll(){var tb=document.getElementById('tabbar');var wrap=document.getElementById('tabs-wrap');if(!tb||!wrap)return;var sl=tb.scrollLeft,sw2=tb.scrollWidth,cw=tb.clientWidth;wrap.classList.toggle('can-scroll-right',sl+cw<sw2-4);wrap.classList.toggle('can-scroll-left',sl>4);}
function scrollTabIntoView(n){var tab=document.getElementById('tab-'+n);var tb=document.getElementById('tabbar');if(!tab||!tb)return;var tl=tab.offsetLeft;var tw=tab.offsetWidth;var cl=tb.scrollLeft;var cw=tb.clientWidth;if(tl<cl)tb.scrollTo({left:tl-8,behavior:'smooth'});else if(tl+tw>cl+cw)tb.scrollTo({left:tl+tw-cw+8,behavior:'smooth'});setTimeout(updateTabScroll,350);}

/* ══ KEYBOARD ══ */
document.addEventListener('keydown',function(e){if(e.key==='Escape'){closeSidebar();return;}var map={'a':0,'b':1,'c':2,'d':3};var k=e.key.toLowerCase();if(!(k in map))return;var idx=map[k];var active=document.querySelector('.layer.on');if(active&&active.id==='l5'){var pool=retryMode?retryPool:ALL_Q;var uq=pool.find(function(q){return answered[q.id]===undefined});if(uq){var opts=document.querySelectorAll('#qb-'+uq.id+' .qo:not(.dis)');if(opts[idx])opts[idx].click();}}if(active&&active.id==='l3'){var dos=document.querySelectorAll('#drill-opts .drill-opt:not(.dis)');if(dos[idx])dos[idx].click();}});

/* ══ SCORE HISTORY ══ */
function saveHistory(c,t){var h=lsLoad('soc_s02_history',[]);var now=new Date();h.unshift({date:now.getDate()+'.'+(now.getMonth()+1)+'. '+now.getHours()+':'+String(now.getMinutes()).padStart(2,'0'),score:c,total:t,pct:Math.round(c/t*100)});if(h.length>5)h=h.slice(0,5);lsSave('soc_s02_history',h);}
function loadHistory(){var h=lsLoad('soc_s02_history',[]);var body=document.getElementById('qh-body');var empty=document.getElementById('qh-empty');if(!h||!h.length){if(empty)empty.style.display='block';return;}if(empty)empty.style.display='none';var html='';h.forEach(function(r){var cls=r.pct>=80?'great':r.pct>=60?'good':'poor';var clr=cls==='great'?'var(--green)':cls==='good'?'var(--amber)':'var(--red)';html+='<div style="display:flex;align-items:center;gap:10px;margin-bottom:6px"><span style="font-family:var(--mono);font-size:10px;color:var(--t3);min-width:80px">'+r.date+'</span><div style="flex:1;height:6px;background:var(--bd);border-radius:3px;overflow:hidden"><div style="height:100%;width:'+r.pct+'%;background:'+clr+';border-radius:3px"></div></div><span style="font-family:var(--mono);font-size:10px;font-weight:700;min-width:40px;text-align:right;color:'+clr+'">'+r.score+'/'+r.total+'</span></div>';});body.innerHTML=html;}
function clearHistory(){try{localStorage.removeItem('soc_s02_history')}catch(e){}document.getElementById('qh-body').innerHTML='<div style="font-family:var(--serif);font-size:12px;color:var(--t3);font-style:italic" id="qh-empty">Još nema rezultata.</div>';}

/* ══ MATCH DIFFICULTY ══ */
var matchDiff=6;
function setMatchDiff(n){matchDiff=n;document.querySelectorAll('#l4 .fc-btn').forEach(function(b){b.style.background='transparent';b.style.borderColor='var(--bdm)';b.style.color='var(--t2)'});var btn=document.getElementById('md-'+n);if(btn){btn.style.background='var(--dim-am)';btn.style.borderColor='var(--bd-am)';btn.style.color='var(--amber-l)';}matchInit();}

/* ══ INIT ══ */
(function(){
  loadCheckpoints();renderBadges();updateCombinedProgress();loadHistory();
  // Context banner from ?from=S01
  try{var params=new URLSearchParams(window.location.search);if(params.get('from')==='S01'){var b=document.getElementById('from-banner');if(b)b.style.display='flex';}}catch(e){}
  var tb=document.getElementById('tabbar');if(tb){tb.addEventListener('scroll',updateTabScroll);setTimeout(updateTabScroll,100);}
  window.addEventListener('resize',updateTabScroll);
})();


// === STANDARD STD-2 PATCH ===
function hideSvgTt(){var tt=document.getElementById('svg-tt')||document.getElementById('svg-tooltip');if(tt)tt.classList.remove('show');}
function fcFlipBack(){document.querySelectorAll('.fc').forEach(function(f){f.classList.remove('flipped')});}
function updateScnProg(idx,total){var el=document.getElementById('scn-prog-fill');if(el)el.style.width=Math.round((idx/total)*100)+'%';}
var matchTimerInt_std=null,matchSeconds_std=0;
function matchTimerStart(){clearInterval(matchTimerInt_std);matchSeconds_std=0;var el=document.getElementById('match-timer');if(el)el.textContent='0:00';matchTimerInt_std=setInterval(function(){matchSeconds_std++;var m=Math.floor(matchSeconds_std/60),s=matchSeconds_std%60;var el=document.getElementById('match-timer');if(el)el.textContent=m+':'+(s<10?'0':'')+s;},1000);}
function matchTimerStop(){clearInterval(matchTimerInt_std);}
function updateDrillWrongBadge(){var el=document.getElementById('drill-wrong-badge');if(!el||typeof drillWrongQ==='undefined')return;if(drillWrongQ.length>0){el.style.display='inline-flex';el.textContent=drillWrongQ.length+' \\u2717';}else el.style.display='none';}
function checkSessionComplete(){if(typeof tabCompleted==='undefined')return;var done=Object.keys(tabCompleted).filter(function(k){return tabCompleted[k];}).length;var tabs=document.querySelectorAll('.tab').length;if(done<tabs)return;var ss=document.getElementById('session-summary');if(!ss||ss.classList.contains('show'))return;var lsP=(typeof LS_PREFIX!=='undefined')?LS_PREFIX:'soc_';var quizH=lsLoad(lsP+'history',[]);var bestQuiz=quizH.length?quizH.reduce(function(a,b){return b.pct>a.pct?b:a},quizH[0]):null;var drillB=lsLoad(lsP+'drill_best',null);var cpDone=document.querySelectorAll('.cp-item.done').length,cpTotal=document.querySelectorAll('.cp-item').length;var grid=document.getElementById('ss-grid');if(grid)grid.innerHTML='<div class="ss-stat"><div class="ss-num">'+(bestQuiz?bestQuiz.score+'/'+bestQuiz.total:'--')+'</div><div class="ss-lbl">Kviz (best)</div></div><div class="ss-stat"><div class="ss-num">'+(drillB?drillB.time:'--')+'</div><div class="ss-lbl">Drill (best)</div></div><div class="ss-stat"><div class="ss-num">'+cpDone+'/'+cpTotal+'</div><div class="ss-lbl">Checkpoint</div></div>';ss.classList.add('show');if(typeof confetti==='function')confetti();if(typeof soundDone==='function')soundDone();}


// ══ TRACKING + FEEDBACK (v1) ══
var CURRENT_CHAPTER={subject:'sociologija',code:'s02'};
var TRACK_SESSION_ID=null,TRACK_ANON_ID=null;
function _uuid(){return'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,function(c){var r=Math.random()*16|0,v=c==='x'?r:(r&0x3|0x8);return v.toString(16);});}
function _initTracking(){TRACK_SESSION_ID=sessionStorage.getItem('mt.session_id');if(!TRACK_SESSION_ID){TRACK_SESSION_ID=_uuid();try{sessionStorage.setItem('mt.session_id',TRACK_SESSION_ID);}catch(e){}}TRACK_ANON_ID=lsLoad('mt.anon_id',null);if(!TRACK_ANON_ID){TRACK_ANON_ID=_uuid();lsSave('mt.anon_id',TRACK_ANON_ID);}}
function track(){}
function openFeedbackModal(){var bd=document.getElementById('fb-modal-backdrop');if(!bd)return;var form=document.getElementById('fb-form');if(form){form.reset();form.style.display='flex';}var def=document.querySelector('input[name="fb-type"][value="content_error"]');if(def)def.checked=true;var msg=document.getElementById('fb-msg');if(msg){msg.className='modal-msg';msg.textContent='';}var c=document.getElementById('fb-char-count');if(c)c.textContent='0';var btn=document.getElementById('fb-submit');if(btn){btn.disabled=false;btn.textContent='Pošalji →';}bd.classList.add('show');setTimeout(function(){var ta=document.getElementById('fb-message');if(ta)ta.focus();},100);track('feedback_modal_open',{},'engagement');}
function closeFeedbackModal(){var bd=document.getElementById('fb-modal-backdrop');if(bd)bd.classList.remove('show');}
function submitFeedback(ev){ev.preventDefault();var g=function(i){return document.getElementById(i)},m=g('fb-msg'),t=(g('fb-message')&&g('fb-message').value||'').trim(),e=(g('fb-email')&&g('fb-email').value||'').trim(),k=document.querySelector('input[name="fb-type"]:checked');function p(c,x){if(m){m.className='modal-msg show '+c;m.textContent=x;}}if(t.length<3){p('error','✗ Poruka mora imati barem 3 znaka.');return false;}if(t.length>1500){p('error','✗ Poruka ne smije biti dulja od 1500 znakova.');return false;}window.location.href='mailto:maturirajgreske@gmail.com?subject='+encodeURIComponent('Skripta SOC S02 ('+(k&&k.value||'general')+')')+'&body='+encodeURIComponent(t+(e?'\\r\\n\\r\\nE-mail za odgovor: '+e:''));p('success','Pošalji poruku iz programa za e-poštu. Ako se nije otvorio, piši na maturirajgreske@gmail.com.');return false;}
// Bind char counter + ESC close + auto-init
document.addEventListener('DOMContentLoaded',function(){var ta=document.getElementById('fb-message'),cnt=document.getElementById('fb-char-count');if(ta&&cnt)ta.addEventListener('input',function(){cnt.textContent=ta.value.length;});document.addEventListener('keydown',function(e){if(e.key==='Escape'){var bd=document.getElementById('fb-modal-backdrop');if(bd&&bd.classList.contains('show'))closeFeedbackModal();}});_initTracking();track('page_view',{},'navigation');});

var MATURA_NEXT=new Date('2027-06-04T14:00:00+02:00');
var MATURA_LABEL='Ljetni rok · 4. lipnja 2027.';
function daysToMatura(){var now=new Date(),ms=MATURA_NEXT-now;return Math.max(0,Math.ceil(ms/(1000*60*60*24)));}
function renderCountdown(targetId){var el=document.getElementById(targetId);if(!el)return;var d=daysToMatura(),urg=d<=60;var noun=d===1?'dan':(d<5?'dana':'dana');el.innerHTML='<div class="cd-ico">'+(urg?'⏰':'🎯')+'</div><div class="cd-body"><div class="cd-label">'+(urg?'Zavr\\u0161ni sprint':'Do sociologije')+'</div><div class="cd-main"><b>'+d+'</b> '+noun+'</div><div class="cd-sub">'+MATURA_LABEL+' · '+(urg?'svaki dan bez vje\\u017ebe = izgubljeni bodovi':'jo\\u0161 ima vremena \\u2014 pametno u\\u010di')+'</div></div>';}
(function(){var d=daysToMatura();if(d>0&&d<=120){var cd=document.getElementById('countdown');if(cd){cd.style.display='flex';renderCountdown('countdown');}}})();

// ══ POJMOVNIK ══
var POJM_STATE={q:'',cat:'all'};
function pojmFilter(cat){POJM_STATE.cat=cat;document.querySelectorAll('.pojm-filter').forEach(function(b){b.classList.toggle('on',b.dataset.cat===cat);});pojmApply();track('pojm_filter',{cat:cat},'engagement');}
function pojmClear(){POJM_STATE.q='';document.getElementById('pojm-search').value='';pojmApply();}
function pojmApply(){var q=POJM_STATE.q.toLowerCase().trim(),cat=POJM_STATE.cat,cards=document.querySelectorAll('.pojm'),visible=0,total=cards.length;cards.forEach(function(c){var matchCat=(cat==='all'||c.dataset.cat===cat);var matchQ=(!q||c.dataset.search.indexOf(q)>=0);if(matchCat&&matchQ){c.classList.remove('hidden');visible++;}else c.classList.add('hidden');});var stats=document.getElementById('pojm-stats');if(stats)stats.innerHTML='Prikazano <b>'+visible+'</b> od <b>'+total+'</b> pojmova';var empty=document.getElementById('pojm-empty'),grid=document.getElementById('pojm-grid');if(visible===0){if(empty)empty.style.display='block';if(grid)grid.style.display='none';}else{if(empty)empty.style.display='none';if(grid)grid.style.display='';}}
document.addEventListener('DOMContentLoaded',function(){var s=document.getElementById('pojm-search');if(s){s.addEventListener('input',function(){POJM_STATE.q=s.value;pojmApply();if(s.value.length>2)track('pojm_search',{q_length:s.value.length},'engagement');});}});
// ══ END TRACKING + FEEDBACK ══

</script>

<div class="session-summary" id="session-summary"><div class="ss-title">🎉 Poglavlje završeno!</div><div class="ss-grid" id="ss-grid"></div><button class="nb primary" onclick="document.getElementById('session-summary').classList.remove('show')">Nastavi →</button></div>


<!-- Feedback modal (v1) -->
<div class="modal-backdrop" id="fb-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="fb-modal-title" onclick="if(event.target===this)closeFeedbackModal()">
  <div class="modal" role="document">
    <button class="modal-close" onclick="closeFeedbackModal()" aria-label="Zatvori">✕</button>
    <div class="modal-ico">📝</div>
    <div class="modal-eye">PRIJAVA · PRIJEDLOG</div>
    <div class="modal-title" id="fb-modal-title">Javi nam što ne valja</div>
    <div class="modal-desc">Uočio/la si grešku u sadržaju, bug ili imaš prijedlog? <strong>Opiši ovdje</strong> — čitamo svaku poruku.</div>
    <div class="modal-msg" id="fb-msg"></div>
    <form class="fb-form" id="fb-form" onsubmit="return submitFeedback(event)">
      <label class="fb-label">Vrsta poruke</label>
      <div class="fb-types" role="radiogroup" aria-label="Vrsta poruke">
        <label class="fb-type-opt"><input type="radio" name="fb-type" value="content_error" checked><span>📖 Greška u sadržaju</span></label>
        <label class="fb-type-opt"><input type="radio" name="fb-type" value="bug"><span>🐛 Bug u aplikaciji</span></label>
        <label class="fb-type-opt"><input type="radio" name="fb-type" value="suggestion"><span>💡 Prijedlog</span></label>
        <label class="fb-type-opt"><input type="radio" name="fb-type" value="praise"><span>💚 Pohvala</span></label>
      </div>
      <label class="fb-label" for="fb-message">Poruka <span class="fb-req">*</span></label>
      <textarea id="fb-message" class="fb-textarea" required minlength="3" maxlength="5000" rows="5" placeholder="Opiši što si uočio/la — što detaljnije, lakše ćemo popraviti. Npr. 'U kvizu pitanje 3 ima grešku: točan odgovor je X, a ne Y.'"></textarea>
      <div class="fb-counter"><span id="fb-char-count">0</span> / 5000</div>
      <label class="fb-label" for="fb-email">Tvoj e-mail <span class="fb-hint">(neobavezno — samo ako želiš odgovor)</span></label>
      <input type="email" id="fb-email" class="modal-input" placeholder="tvoj@email.hr" autocomplete="email">
      <button type="submit" class="modal-submit" id="fb-submit" style="width:100%;margin-top:14px">Pošalji →</button>
      <div class="modal-small" style="margin-top:10px">Tvoj e-mail čuvamo samo za odgovor. Ništa drugo ne šaljemo.</div>
    </form>
  </div>
</div>
<button type="button" class="fb-float" onclick="openFeedbackModal()" aria-label="Javi grešku ili prijedlog" title="Prijavi grešku / prijedlog">📝</button>

</body>
</html>
`
