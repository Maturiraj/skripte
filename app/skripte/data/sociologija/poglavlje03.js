// Izrađeno iz Maturiraj_Sociologija_S03_v19.html (scripts/skripta-prompts/sociologija-emit.mjs). Ne uređuj ručno.

export default `<!DOCTYPE html>
<html lang="hr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Maturiraj.hr — Sociologija · S03 · Razvoj društava</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Lora:ital,wght@0,400;0,500;0,600;0,700;1,400&family=JetBrains+Mono:wght@400;500;700&family=Outfit:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
<style>
@media print{body{background:#fff!important;color:#111!important}body::before,body::after,.sidebar,.sb-hamburger,.sb-overlay,.tabs-wrap,.tabs,.nav-row,.hero,.scroll-top,.confetti-piece{display:none!important}.shell{display:block!important}.main{width:100%!important}.content-wrap{padding:0!important;max-width:100%!important;animation:none!important}.layer{display:none!important}.layer.print-target{display:block!important;animation:none!important}.box-20{background:#f8f6f0!important;border:2px solid #DAA520!important;padding:20px!important;page-break-inside:avoid}.box-20 *{color:#111!important}.b20-lbl{color:#8B6914!important;font-size:14px!important}.b20-item{font-size:14px!important;color:#111!important}.b20-dot{background:#DAA520!important}.print-header{display:block!important;text-align:center;margin-bottom:20px;padding-bottom:14px;border-bottom:2px solid #DAA520}.print-header h1{font-family:'Outfit',sans-serif;font-size:22px;color:#8B6914;margin-bottom:4px}.print-header p{font-family:'Lora',serif;font-size:12px;color:#666}.no-print{display:none!important}}
:root{--bg:#0C0A04;--sur:#141008;--ele:#1C160A;--card:#221A0B;--hov:#2E2210;--inp:#141008;--bd:rgba(218,165,32,.10);--bdm:rgba(218,165,32,.18);--bdl:rgba(218,165,32,.32);--amber:#DAA520;--amber-l:#F0C040;--amber-d:#8B6914;--bd-am:rgba(218,165,32,.26);--dim-am:rgba(218,165,32,.09);--glow-am:rgba(218,165,32,.045);--honey:#E8B830;--bd-ho:rgba(232,184,48,.24);--dim-ho:rgba(232,184,48,.09);--cream:#D4C088;--bd-cr:rgba(212,192,136,.22);--dim-cr:rgba(212,192,136,.07);--violet:#7C5CBF;--bd-v:rgba(124,92,191,.22);--dim-v:rgba(124,92,191,.09);--red:#C0392B;--bd-r:rgba(192,57,43,.22);--dim-r:rgba(192,57,43,.10);--green:#27AE60;--bd-g:rgba(39,174,96,.22);--dim-g:rgba(39,174,96,.09);--blue:#2980B9;--bd-b:rgba(41,128,185,.22);--dim-b:rgba(41,128,185,.10);--t1:#F0E0B0;--t2:#A89860;--t3:#5A4828;--t4:#3A2810;--font:'Space Grotesk',system-ui,sans-serif;--serif:'Lora',Georgia,serif;--display:'Outfit',sans-serif;--mono:'JetBrains Mono',monospace;--r1:4px;--r2:8px;--r3:12px;--r4:16px;--r5:24px;--sb:258px}
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}html{font-size:16px;scroll-behavior:smooth}body{font-family:var(--font);background:var(--bg);color:var(--t1);min-height:100vh;-webkit-font-smoothing:antialiased;overflow-x:hidden}a{color:inherit;text-decoration:none}
body::before{content:'';position:fixed;inset:0;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80'%3E%3Ccircle cx='40' cy='40' r='30' fill='none' stroke='%23DAA520' stroke-width='.25' opacity='.04'/%3E%3Ccircle cx='40' cy='40' r='15' fill='none' stroke='%23DAA520' stroke-width='.2' opacity='.03'/%3E%3Cline x1='10' y1='40' x2='70' y2='40' stroke='%23DAA520' stroke-width='.15' opacity='.02'/%3E%3Cline x1='40' y1='10' x2='40' y2='70' stroke='%23DAA520' stroke-width='.15' opacity='.02'/%3E%3C/svg%3E");background-size:80px 80px;pointer-events:none;z-index:0}
body::after{content:'';position:fixed;inset:0;background:radial-gradient(ellipse 60% 50% at 50% 0%,rgba(218,165,32,.06) 0%,transparent 70%);pointer-events:none;z-index:0}
.shell,.sidebar,.main{position:relative;z-index:1}.shell{display:flex;min-height:100vh}
@keyframes fadeUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}@keyframes fadeIn{from{opacity:0}to{opacity:1}}@keyframes pulse{0%,100%{box-shadow:0 0 0 0 rgba(218,165,32,.3)}50%{box-shadow:0 0 0 8px rgba(218,165,32,.0)}}@keyframes shimmer{0%{background-position:-200% center}100%{background-position:200% center}}@keyframes orbA{0%,100%{transform:scale(1) translate(0,0)}50%{transform:scale(1.15) translate(20px,-10px)}}@keyframes orbB{0%,100%{transform:scale(1) translate(0,0)}50%{transform:scale(0.9) translate(-15px,12px)}}@keyframes shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}@keyframes confettiFall{0%{transform:translateY(-10px) rotate(0deg);opacity:1}100%{transform:translateY(100vh) rotate(720deg);opacity:0}}
.sidebar{width:var(--sb);flex-shrink:0;background:var(--sur);border-right:1px solid var(--bdm);position:sticky;top:0;height:100vh;overflow-y:auto;display:flex;flex-direction:column;scrollbar-width:thin;scrollbar-color:var(--bdm) transparent}.sidebar::-webkit-scrollbar{width:3px}.sidebar::-webkit-scrollbar-thumb{background:var(--bdm);border-radius:2px}.sb-brand{padding:16px 14px 14px;border-bottom:1px solid var(--bd);display:flex;align-items:center;gap:10px}.sb-logo{width:34px;height:34px;background:linear-gradient(135deg,var(--amber-d),var(--amber),var(--honey));border-radius:var(--r2);display:flex;align-items:center;justify-content:center;flex-shrink:0;box-shadow:0 0 20px rgba(218,165,32,.35);animation:pulse 3s ease-in-out infinite;font-size:18px}.sb-name{font-family:var(--display);font-size:12px;font-weight:700;color:var(--t1);letter-spacing:.5px}.sb-sub{font-size:9px;color:var(--t3);margin-top:2px;font-family:var(--mono);letter-spacing:1.5px;text-transform:uppercase}.sb-hamburger{display:none;position:fixed;top:12px;left:12px;z-index:200;width:38px;height:38px;background:var(--sur);border:1px solid var(--bdm);border-radius:var(--r2);align-items:center;justify-content:center;cursor:pointer;flex-direction:column;gap:4px}.sb-hamburger span{display:block;width:16px;height:1.5px;background:var(--t2);border-radius:1px}.sb-overlay{display:none;position:fixed;inset:0;background:rgba(0,0,0,.75);z-index:150;backdrop-filter:blur(3px)}.sb-overlay.show{display:block}.sidebar.mobile-open{transform:translateX(0)!important}.sb-prog-wrap{padding:10px 14px;border-bottom:1px solid var(--bd)}.sb-prog-label{font-family:var(--mono);font-size:9px;color:var(--t3);letter-spacing:1px;text-transform:uppercase;margin-bottom:6px;display:flex;justify-content:space-between}.sb-prog-track{height:4px;background:var(--bd);border-radius:2px;overflow:hidden}.sb-prog-bar{height:100%;background:linear-gradient(90deg,var(--amber-d),var(--amber),var(--honey));background-size:200% 100%;border-radius:2px;transition:width .6s;animation:shimmer 2.5s linear infinite}.sb-era{font-family:var(--display);font-size:8px;font-weight:600;letter-spacing:2.5px;color:var(--amber-d);text-transform:uppercase;padding:14px 14px 4px;border-top:1px solid var(--bd);margin-top:4px}.sb-era:first-of-type{border-top:none;margin-top:0}.sb-item{display:flex;align-items:center;gap:9px;padding:6px 14px;font-size:11.5px;color:var(--t2);cursor:pointer;border-left:2px solid transparent;transition:all .12s;line-height:1.35;font-family:var(--serif)}.sb-item:hover{color:var(--t1);background:var(--hov)}.sb-item.active{color:var(--amber-l);background:var(--glow-am);border-left-color:var(--amber);font-weight:600}.sb-dot{width:4px;height:4px;border-radius:50%;background:currentColor;flex-shrink:0;opacity:.35}.sb-item.active .sb-dot{opacity:1;box-shadow:0 0 4px currentColor}.sb-item.done-chapter{color:var(--green)!important;border-left-color:var(--green)!important}.sb-footer{margin-top:auto;padding:10px 14px;border-top:1px solid var(--bd);font-size:9px;color:var(--t3);line-height:1.75;font-family:var(--mono)}
.main{flex:1;min-width:0}.content-wrap{max-width:860px;width:100%;margin:0 auto;padding:32px 44px 120px;animation:fadeUp .4s ease both}.bc{display:flex;align-items:center;gap:8px;font-size:11px;color:var(--t3);margin-bottom:24px;font-family:var(--mono)}.bc-sep{opacity:.3}.bc-cur{color:var(--amber)}
.tabs-wrap{position:sticky;top:0;z-index:50;background:var(--bg);padding:8px 0 0;margin:0 -44px;padding-left:44px;padding-right:44px;border-bottom:1px solid var(--bd)}.tabs{display:flex;gap:0;background:var(--sur);border:1px solid var(--bdm);border-radius:var(--r2);padding:3px;width:100%;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}.tabs::-webkit-scrollbar{display:none}.tabs-wrap::after{content:'';position:absolute;right:44px;top:8px;bottom:1px;width:40px;background:linear-gradient(90deg,transparent,var(--bg));pointer-events:none;z-index:2;opacity:0;transition:opacity .2s}.tabs-wrap.can-scroll-right::after{opacity:1}.tabs-wrap::before{content:'';position:absolute;left:44px;top:8px;bottom:1px;width:40px;background:linear-gradient(270deg,transparent,var(--bg));pointer-events:none;z-index:2;opacity:0;transition:opacity .2s}.tabs-wrap.can-scroll-left::before{opacity:1}.tab{padding:7px 14px;font-size:10.5px;font-weight:600;color:var(--t2);cursor:pointer;border-radius:5px;transition:all .18s;white-space:nowrap;font-family:var(--mono);position:relative;z-index:1;flex-shrink:0}.tab:hover{color:var(--t1)}.tab.on{background:linear-gradient(135deg,var(--amber-d),var(--amber),var(--honey));color:#0C0A04;font-weight:700;box-shadow:0 2px 18px rgba(218,165,32,.32)}.layer{display:none;animation:fadeUp .25s ease both}.layer.on{display:block}.tabs-spacer{height:12px}
.hero{margin-bottom:28px;padding:36px 40px;background:var(--card);border:1px solid var(--bdm);border-radius:22px;position:relative;overflow:hidden}.hero::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,transparent,var(--amber-d),var(--amber),var(--honey),var(--cream),transparent)}.hero-orb-a{position:absolute;top:-80px;right:-60px;width:360px;height:360px;background:radial-gradient(circle,rgba(218,165,32,.07) 0%,transparent 65%);border-radius:50%;pointer-events:none;animation:orbA 8s ease-in-out infinite}.hero-orb-b{position:absolute;bottom:-60px;left:10%;width:260px;height:260px;background:radial-gradient(circle,rgba(232,184,48,.04) 0%,transparent 65%);border-radius:50%;pointer-events:none;animation:orbB 10s ease-in-out infinite}.hero-chapter{display:inline-flex;align-items:center;gap:8px;font-family:var(--mono);font-size:9px;color:var(--amber);letter-spacing:3px;margin-bottom:14px;text-transform:uppercase}.hero-chapter::before,.hero-chapter::after{content:'';display:inline-block;width:24px;height:1px;background:var(--amber);opacity:.5}.hero-title{font-family:var(--display);font-size:30px;font-weight:700;color:var(--t1);letter-spacing:.5px;line-height:1.12;margin-bottom:10px}.hero-title span{background:linear-gradient(135deg,var(--amber-l),var(--honey),var(--cream));background-size:200% 100%;-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;animation:shimmer 4s linear infinite}.hero-sub{font-family:var(--serif);font-size:15.5px;color:var(--t2);margin-bottom:20px;line-height:1.8;font-style:italic;max-width:580px}.hero-meta{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:22px}.hchip{font-family:var(--mono);font-size:9.5px;padding:4px 11px;border-radius:var(--r1);border:1px solid;letter-spacing:.5px;font-weight:600}.hchip.am{background:var(--dim-am);color:var(--amber-l);border-color:var(--bd-am)}.hchip.ho{background:var(--dim-ho);color:var(--honey);border-color:var(--bd-ho)}.hchip.vi{background:var(--dim-v);color:var(--violet);border-color:var(--bd-v)}.hero-progress-row{display:flex;align-items:center;gap:12px}.hero-ring{position:relative;width:52px;height:52px;flex-shrink:0}.hero-ring svg{transform:rotate(-90deg)}.hero-ring-text{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-family:var(--mono);font-size:11px;font-weight:700;color:var(--amber-l)}.pt{height:3px;background:var(--bd);border-radius:2px;overflow:visible;flex:1;max-width:400px;position:relative}.pb{height:100%;background:linear-gradient(90deg,var(--amber-d),var(--amber),var(--honey));background-size:200% 100%;border-radius:2px;transition:width .8s;animation:shimmer 2.5s linear infinite}
.tags{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:22px}.pill{display:inline-flex;align-items:center;padding:3px 10px;border-radius:var(--r1);font-size:10px;font-weight:700;font-family:var(--mono);border:1px solid;letter-spacing:.5px}.p-am{background:var(--dim-am);color:var(--amber-l);border-color:var(--bd-am)}.p-ho{background:var(--dim-ho);color:var(--honey);border-color:var(--bd-ho)}.p-v{background:var(--dim-v);color:var(--violet);border-color:var(--bd-v)}.p-r{background:var(--dim-r);color:var(--red);border-color:var(--bd-r)}.p-g{background:var(--dim-g);color:var(--green);border-color:var(--bd-g)}.p-b{background:var(--dim-b);color:var(--blue);border-color:var(--bd-b)}.p-cr{background:var(--dim-cr);color:var(--cream);border-color:var(--bd-cr)}
.slbl{font-family:var(--mono);font-size:9px;font-weight:700;letter-spacing:3px;color:var(--t3);text-transform:uppercase;margin-bottom:13px;padding-bottom:8px;border-bottom:1px solid var(--bd);display:flex;align-items:center;gap:8px}.slbl::before{content:'◉';color:var(--amber-d);font-size:7px}.divider{border:none;border-top:1px solid var(--bd);margin:28px 0}.prose{font-family:var(--serif);font-size:15.5px;line-height:1.95;color:rgba(240,224,176,.82);margin-bottom:14px}.prose b,.prose strong{color:var(--t1);font-weight:600}.prose em{color:var(--amber-l);font-style:italic}
.sec-hdr{display:flex;align-items:center;gap:14px;margin:32px 0 18px}.sec-line{flex:1;height:1px;background:linear-gradient(90deg,transparent,var(--bdm),transparent)}.sec-badge{font-family:var(--display);font-size:9px;font-weight:600;letter-spacing:2px;color:var(--amber);text-transform:uppercase;padding:5px 16px;border:1px solid var(--bd-am);border-radius:20px;background:var(--dim-am);white-space:nowrap}
.sg{display:grid;grid-template-columns:repeat(auto-fill,minmax(165px,1fr));gap:10px;margin-bottom:24px}.sc{background:var(--card);border:1px solid var(--bdm);border-radius:var(--r3);padding:15px 16px;transition:border-color .15s,transform .2s,box-shadow .2s}.sc:hover{border-color:var(--bd-am);transform:translateY(-3px);box-shadow:0 8px 24px rgba(218,165,32,.08)}.sc-ico{font-family:var(--mono);font-size:9.5px;font-weight:700;padding:3px 9px;border-radius:var(--r1);display:inline-flex;margin-bottom:11px}.si-am{background:var(--dim-am);color:var(--amber)}.si-ho{background:var(--dim-ho);color:var(--honey)}.si-v{background:var(--dim-v);color:var(--violet)}.si-g{background:var(--dim-g);color:var(--green)}.si-r{background:var(--dim-r);color:var(--red)}.si-b{background:var(--dim-b);color:var(--blue)}.sc-name{font-size:13px;font-weight:700;color:var(--t1);margin-bottom:5px;line-height:1.3;font-family:var(--serif)}.sc-desc{font-size:11px;color:var(--t2);line-height:1.55;font-family:var(--mono)}
.box-int{background:linear-gradient(135deg,rgba(218,165,32,.08),rgba(232,184,48,.03));border:1px solid var(--bd-am);border-radius:var(--r4);padding:18px 22px;margin:14px 0;position:relative;overflow:hidden}.box-int::before{content:'';position:absolute;left:0;top:0;bottom:0;width:3px;background:linear-gradient(180deg,var(--amber),var(--honey))}.box-int-lbl{font-family:var(--display);font-size:8.5px;font-weight:600;letter-spacing:2.5px;color:var(--amber);text-transform:uppercase;margin-bottom:9px}.box-int-txt{font-family:var(--serif);font-size:14.5px;color:var(--t1);line-height:1.9}.box-int-txt em{color:var(--amber-l);font-style:italic}.box-int-txt strong{color:var(--honey);font-weight:600}
.box-warn{background:rgba(192,57,43,.07);border:1px solid var(--bd-r);border-radius:var(--r3);padding:14px 18px;margin:13px 0;display:flex;gap:13px;position:relative;overflow:hidden}.box-warn::before{content:'';position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--red)}.bw-ico{font-size:17px;flex-shrink:0;margin-top:1px}.bw-body{flex:1}.bw-title{font-family:var(--display);font-size:8.5px;font-weight:600;letter-spacing:2px;text-transform:uppercase;color:var(--red);margin-bottom:5px}.bw-txt{font-family:var(--serif);font-size:13.5px;line-height:1.78;color:var(--t2)}.bw-txt strong{color:var(--red)}
.box-tip{background:rgba(124,92,191,.07);border:1px solid var(--bd-v);border-radius:var(--r3);padding:14px 18px;margin:13px 0;display:flex;gap:13px;position:relative;overflow:hidden}.box-tip::before{content:'';position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--violet)}.bt-ico{font-size:16px;flex-shrink:0;margin-top:1px}.bt-body{flex:1}.bt-title{font-family:var(--display);font-size:8.5px;font-weight:600;letter-spacing:2px;text-transform:uppercase;color:var(--violet);margin-bottom:5px}.bt-txt{font-family:var(--serif);font-size:13.5px;line-height:1.78;color:var(--t2)}.bt-txt strong{color:var(--violet)}
.box-20{background:linear-gradient(135deg,rgba(39,174,96,.08),rgba(41,128,185,.03));border:1px solid var(--bd-g);border-radius:var(--r4);padding:17px 22px;margin:16px 0;position:relative;overflow:hidden}.box-20::before{content:'';position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--green)}.b20-lbl{font-family:var(--display);font-size:8.5px;font-weight:600;letter-spacing:2.5px;color:var(--green);text-transform:uppercase;margin-bottom:11px}.b20-list{list-style:none;display:flex;flex-direction:column;gap:7px}.b20-item{display:flex;align-items:flex-start;gap:11px;font-family:var(--serif);font-size:14px;color:var(--t1);line-height:1.7}.b20-dot{width:6px;height:6px;background:var(--green);border-radius:1px;flex-shrink:0;margin-top:6px;transform:rotate(45deg)}
.con{border:1px solid var(--bdm);border-radius:var(--r3);overflow:hidden;margin:13px 0 22px}.cr{display:grid;grid-template-columns:minmax(160px,36%) 1fr;border-bottom:1px solid var(--bd);transition:background .1s}.cr:last-child{border-bottom:none}.cr:nth-child(even){background:rgba(218,165,32,.02)}.cr:hover{background:rgba(218,165,32,.05)}.ck{padding:10px 14px;font-family:var(--display);font-size:12.5px;font-weight:600;color:var(--amber-l);border-right:1px solid var(--bd);display:flex;align-items:center;gap:8px}.cv{padding:10px 14px;font-family:var(--serif);font-size:13.5px;color:var(--t2);line-height:1.65}.cv strong{color:var(--t1)}
.read-time{display:inline-flex;align-items:center;gap:5px;font-family:var(--mono);font-size:9px;color:var(--t3);padding:3px 8px;border:1px solid var(--bd);border-radius:10px;margin-left:8px;letter-spacing:.5px}.print-btn{padding:5px 14px;border:1px solid var(--bd-am);background:transparent;color:var(--amber-l);border-radius:var(--r2);font-family:var(--mono);font-size:9px;font-weight:600;cursor:pointer;transition:all .15s;letter-spacing:.5px;display:inline-flex;align-items:center;gap:5px}.print-btn:hover{background:var(--dim-am)}.print-header{display:none}
.qb{background:var(--card);border:1px solid var(--bdm);border-radius:var(--r3);padding:18px;margin-bottom:12px;animation:fadeUp .3s ease both;transition:border-color .15s}.qb:hover{border-color:var(--bd-am)}.qm{font-family:var(--mono);font-size:9px;color:var(--t3);margin-bottom:8px;text-transform:uppercase;letter-spacing:.5px}.qq{font-family:var(--serif);font-size:15.5px;font-weight:600;color:var(--t1);margin-bottom:13px;line-height:1.55}.qb-opts{display:flex;flex-direction:column;gap:6px}.qo{padding:9px 14px;border:1px solid var(--bdm);background:var(--inp);color:var(--t2);border-radius:var(--r2);font-family:var(--serif);font-size:13.5px;cursor:pointer;transition:all .13s;display:flex;align-items:center;gap:12px;text-align:left;width:100%}.qo-num{font-family:var(--mono);font-size:10px;font-weight:700;color:var(--t3);background:var(--sur);border:1px solid var(--bdm);border-radius:var(--r1);width:22px;height:22px;display:flex;align-items:center;justify-content:center;flex-shrink:0;transition:all .13s}.qo:hover:not(.dis) .qo-num{border-color:var(--bd-am);color:var(--amber-l);background:var(--dim-am)}.qo.ok .qo-num{background:var(--green);border-color:var(--green);color:#0C0A04}.qo.ng .qo-num{background:var(--red);border-color:var(--red);color:#fff}.qo:hover:not(.dis){border-color:var(--bd-am);color:var(--amber-l);background:var(--dim-am)}.qo.ok{background:var(--dim-g);border-color:var(--bd-g);color:var(--green)}.qo.ng{background:var(--dim-r);border-color:var(--bd-r);color:var(--red)}.qo.dis{cursor:default;pointer-events:none}.qe{display:none;margin-top:9px;font-family:var(--serif);font-size:13px;line-height:1.75}.qe.show{display:block;animation:fadeIn .2s ease}.qe-ok{color:var(--green)}.qe-no{color:var(--red)}.score-box{display:none;text-align:center;padding:40px 24px;background:var(--card);border:1px solid var(--bdm);border-radius:var(--r4);margin-top:16px}.score-box.show{display:block;animation:fadeUp .4s ease}.score-num{font-family:var(--display);font-size:60px;font-weight:900;background:linear-gradient(135deg,var(--amber-l),var(--honey),var(--cream));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}.score-lbl{font-family:var(--serif);font-size:15px;color:var(--t2);margin-top:10px}.score-btns{display:flex;gap:8px;justify-content:center;margin-top:16px;flex-wrap:wrap}.quiz-prog-bar{height:3px;background:var(--bd);border-radius:2px;overflow:hidden;margin-bottom:16px}.quiz-prog-fill{height:100%;background:linear-gradient(90deg,var(--amber-d),var(--amber),var(--honey));background-size:200% 100%;border-radius:2px;transition:width .4s;animation:shimmer 2s linear infinite}.quiz-prog-label{font-family:var(--mono);font-size:10px;color:var(--t3);margin-bottom:6px;display:flex;justify-content:space-between}
.scn-prog{height:3px;background:var(--bd);border-radius:2px;overflow:hidden;margin-bottom:10px}.scn-prog-fill{height:100%;background:linear-gradient(90deg,var(--amber-d),var(--honey));transition:width .4s;border-radius:2px}.drill-wrap{background:var(--card);border:1px solid var(--bdm);border-radius:var(--r4);overflow:hidden}.drill-hd{padding:13px 18px;border-bottom:1px solid var(--bd);display:flex;align-items:center;justify-content:space-between}.drill-lvl{font-family:var(--display);font-size:9px;font-weight:600;letter-spacing:2px;text-transform:uppercase;color:var(--amber)}.drill-body{padding:20px 18px}.drill-q{font-family:var(--serif);font-size:16px;font-weight:600;color:var(--t1);margin-bottom:18px;line-height:1.55;text-align:center}.drill-opts{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-bottom:14px}.drill-opt{padding:10px 22px;border:1.5px solid var(--bdm);background:var(--inp);color:var(--t2);border-radius:var(--r2);font-family:var(--serif);font-size:14px;cursor:pointer;transition:all .14s}.drill-opt:hover:not(.dis){border-color:var(--bd-am);color:var(--amber-l);background:var(--dim-am)}.drill-opt.ok{background:var(--dim-g);border-color:var(--bd-g);color:var(--green)}.drill-opt.ng{background:var(--dim-r);border-color:var(--bd-r);color:var(--red)}.drill-opt.dis{cursor:default;pointer-events:none}.drill-fb{text-align:center;font-family:var(--serif);font-size:13.5px;color:var(--t2);min-height:22px;margin-bottom:6px;line-height:1.6}.drill-fb.ok{color:var(--green)}.drill-fb.ng{color:var(--red)}.drill-next{padding:8px 20px;border:1px solid var(--bd-am);background:var(--dim-am);color:var(--amber-l);border-radius:var(--r2);font-family:var(--mono);font-size:11px;font-weight:700;cursor:pointer;display:none;margin:10px auto 0}.drill-next:hover{background:var(--amber);color:#0C0A04}.drill-bar{height:4px;background:var(--bd);border-radius:2px;margin:14px 0 0;overflow:hidden}.drill-bar-fill{height:100%;background:linear-gradient(90deg,var(--amber-d),var(--amber),var(--honey));background-size:200% 100%;border-radius:2px;transition:width .4s;animation:shimmer 2s linear infinite}.drill-timer{font-family:var(--mono);font-size:12px;color:var(--amber-l);font-weight:700}.drill-best{font-family:var(--mono);font-size:10px;color:var(--t3);text-align:center;margin-top:8px;display:none}.drill-best span{color:var(--amber-l);font-weight:700}.drill-wrong-badge{display:inline-flex;align-items:center;padding:2px 8px;background:var(--dim-r);border:1px solid var(--bd-r);color:var(--red);border-radius:3px;font-family:var(--mono);font-size:9px;font-weight:700}.match-timer{font-family:var(--mono);font-size:11px;color:var(--amber-l);font-weight:700;padding:2px 8px;background:var(--dim-am);border:1px solid var(--bd-am);border-radius:3px}.drill-retry-wrong{padding:6px 16px;border:1px solid var(--bd-r);background:transparent;color:var(--red);border-radius:var(--r2);font-family:var(--mono);font-size:10px;font-weight:700;cursor:pointer;transition:all .15s;display:none;margin:8px auto 0}.drill-retry-wrong:hover{background:var(--dim-r)}
.fc-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px;margin:16px 0}.fc{background:var(--card);border:1px solid var(--bdm);border-radius:var(--r3);min-height:180px;cursor:pointer;perspective:800px;transition:transform .2s}.fc:hover{transform:translateY(-4px);box-shadow:0 8px 24px rgba(218,165,32,.1)}.fc-inner{position:relative;width:100%;height:100%;min-height:180px;transition:transform .5s;transform-style:preserve-3d}.fc.flipped .fc-inner{transform:rotateY(180deg)}.fc-front,.fc-back{position:absolute;inset:0;backface-visibility:hidden;border-radius:var(--r3);padding:20px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center}.fc-front{background:linear-gradient(135deg,rgba(218,165,32,.1),rgba(218,165,32,.03))}.fc-back{background:linear-gradient(135deg,rgba(39,174,96,.1),rgba(39,174,96,.03));transform:rotateY(180deg)}.fc-emoji{font-size:28px;margin-bottom:10px}.fc-term{font-family:var(--display);font-size:15px;font-weight:700;color:var(--amber-l);margin-bottom:6px}.fc-hint{font-family:var(--mono);font-size:9px;color:var(--t3);letter-spacing:1px;text-transform:uppercase}.fc-def{font-family:var(--serif);font-size:13.5px;color:var(--t1);line-height:1.7}.fc-author{font-family:var(--mono);font-size:10px;color:var(--green);margin-top:8px;font-weight:600}
.fc-controls{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:14px}.fc-btn{padding:6px 14px;border:1px solid var(--bdm);background:transparent;color:var(--t2);border-radius:var(--r2);font-family:var(--mono);font-size:10px;font-weight:600;cursor:pointer;transition:all .15s}.fc-btn:hover{border-color:var(--bd-am);color:var(--amber-l);background:var(--dim-am)}.fc-stats{margin-left:auto;font-family:var(--mono);font-size:10px;color:var(--t3);display:flex;gap:12px}.fc-stats span{font-weight:700}.fc-stats .fc-knew{color:var(--green)}.fc-stats .fc-didnt{color:var(--red)}.fc-rate-row{display:flex;gap:8px;justify-content:center;margin-top:10px}.fc-rate{padding:6px 16px;border:1.5px solid var(--bdm);border-radius:var(--r2);font-family:var(--mono);font-size:10px;font-weight:700;cursor:pointer;transition:all .15s}.fc-rate.knew{color:var(--green);border-color:var(--bd-g)}.fc-rate.knew:hover{background:var(--dim-g)}.fc-rate.didnt{color:var(--red);border-color:var(--bd-r)}.fc-rate.didnt:hover{background:var(--dim-r)}.fc-rate.rated{opacity:.4;pointer-events:none}.fc-done{text-align:center;padding:28px;background:var(--card);border:1px solid var(--bdm);border-radius:var(--r4);margin-top:16px;display:none}.fc-done.show{display:block;animation:fadeUp .3s ease}.fc-done-num{font-family:var(--display);font-size:48px;font-weight:900;background:linear-gradient(135deg,var(--amber-l),var(--honey));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}.fc-done-txt{font-family:var(--serif);font-size:14px;color:var(--t2);margin-top:8px}
.cp-wrap{background:var(--card);border:1px solid var(--bdm);border-radius:var(--r4);overflow:hidden;margin:20px 0}.cp-hd{padding:13px 18px;border-bottom:1px solid var(--bd);display:flex;justify-content:space-between;align-items:center}.cp-title{font-family:var(--display);font-size:9px;font-weight:600;letter-spacing:2px;color:var(--amber);text-transform:uppercase}.cp-pct{font-family:var(--mono);font-size:11px;color:var(--amber-l);font-weight:700}.cp-body{padding:14px 18px}.cp-item{display:flex;align-items:center;gap:12px;padding:8px 12px;border-radius:var(--r2);cursor:pointer;transition:all .15s;margin-bottom:4px}.cp-item:hover{background:var(--hov)}.cp-check{width:20px;height:20px;border:2px solid var(--bdm);border-radius:50%;flex-shrink:0;display:flex;align-items:center;justify-content:center;transition:all .2s;font-size:11px;color:transparent}.cp-item.done .cp-check{background:var(--green);border-color:var(--green);color:#fff}.cp-label{font-family:var(--serif);font-size:13px;color:var(--t2);transition:color .15s}.cp-item.done .cp-label{color:var(--green);text-decoration:line-through;text-decoration-color:rgba(39,174,96,.3)}.cp-footer{padding:10px 18px;border-top:1px solid var(--bd);display:flex;justify-content:space-between;align-items:center}.cp-footer-txt{font-family:var(--mono);font-size:10px;color:var(--t3)}.cp-bar{height:4px;background:var(--bd);border-radius:2px;flex:1;margin-left:14px;overflow:hidden}.cp-bar-fill{height:100%;background:linear-gradient(90deg,var(--amber-d),var(--amber),var(--green));border-radius:2px;transition:width .4s}.cp-reset{font-family:var(--mono);font-size:9px;color:var(--t3);cursor:pointer;padding:2px 8px;border:1px solid var(--bd);border-radius:3px;background:transparent;transition:all .15s}.cp-reset:hover{color:var(--red);border-color:var(--bd-r)}
.nav-row{display:flex;justify-content:space-between;align-items:center;margin-top:32px;padding-top:20px;border-top:1px solid var(--bd)}.nb{display:inline-flex;align-items:center;gap:6px;font-family:var(--mono);font-size:11px;color:var(--t2);cursor:pointer;padding:9px 14px;border:1px solid var(--bdm);border-radius:var(--r2);background:transparent;transition:all .15s;text-decoration:none}.nb:hover{color:var(--t1);background:var(--card);border-color:var(--bdl)}.nb.primary{background:linear-gradient(135deg,var(--amber-d),var(--amber),var(--honey));color:#0C0A04;border-color:transparent;font-weight:700;box-shadow:0 3px 16px rgba(218,165,32,.24)}.nb.primary:hover{opacity:.88;transform:translateY(-1px)}.nb.off{opacity:.2;pointer-events:none}
.confetti-piece{position:fixed;top:-10px;z-index:9999;pointer-events:none;animation:confettiFall linear forwards}
.tab-badge{position:absolute;top:-3px;right:-3px;width:14px;height:14px;border-radius:50%;background:var(--green);border:2px solid var(--sur);display:none;align-items:center;justify-content:center;font-size:7px;color:#fff;font-weight:700}.tab.completed .tab-badge{display:flex}.tab{position:relative}
.scroll-top{position:fixed;bottom:24px;right:24px;width:42px;height:42px;border-radius:50%;background:linear-gradient(135deg,var(--amber-d),var(--amber));color:#0C0A04;border:none;font-size:16px;cursor:pointer;z-index:100;display:none;align-items:center;justify-content:center;box-shadow:0 4px 20px rgba(218,165,32,.35);transition:all .2s}.scroll-top:hover{transform:translateY(-3px)}.scroll-top.show{display:flex}
.av-canvas{background:var(--card);border:1px solid var(--bdm);border-radius:var(--r4);padding:18px;margin:16px 0;overflow:hidden}.av-title{font-family:var(--display);font-size:9px;font-weight:600;letter-spacing:2px;color:var(--amber);text-transform:uppercase;margin-bottom:14px;text-align:center}
.cmp{display:grid;gap:0;border:1px solid var(--bdm);border-radius:var(--r3);overflow:hidden;margin:14px 0}.cmp-cell{padding:12px 14px;border-right:1px solid var(--bd);border-bottom:1px solid var(--bd);font-family:var(--serif);font-size:13px;color:var(--t2);line-height:1.6}.cmp-cell:last-child{border-right:none}.cmp-hd{background:var(--dim-am);font-family:var(--display);font-size:10px;font-weight:700;color:var(--amber-l);letter-spacing:1px;text-transform:uppercase;text-align:center}.cmp-cell strong{color:var(--t1)}.cmp-cell em{color:var(--amber-l);font-style:normal;font-weight:600}
.mat-ex{background:var(--card);border:1px solid var(--bdm);border-radius:var(--r4);overflow:hidden;margin:16px 0;transition:border-color .15s}.mat-ex:hover{border-color:var(--bd-am)}.mat-ex-hd{padding:13px 18px;border-bottom:1px solid var(--bd);background:var(--dim-am);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px}.mat-ex-title{font-family:var(--display);font-size:9px;font-weight:600;letter-spacing:2px;color:var(--amber);text-transform:uppercase}.mat-ex-type{font-family:var(--mono);font-size:10px;color:var(--t3)}.mat-ex-body{padding:18px}.mat-ex-q{font-family:var(--serif);font-size:14.5px;font-weight:600;color:var(--t1);line-height:1.7;margin-bottom:14px}.mat-ex-opts{display:flex;flex-direction:column;gap:5px;margin-bottom:12px}.mat-ex-opt{padding:8px 14px;border-radius:var(--r2);font-family:var(--serif);font-size:13px;color:var(--t2);display:flex;align-items:center;gap:10px;background:var(--inp);border:1px solid var(--bd)}.mat-ex-opt.correct{background:var(--dim-g);border-color:var(--bd-g);color:var(--green);font-weight:600}.mat-ex-opt .opt-letter{font-family:var(--mono);font-size:10px;font-weight:700;min-width:18px;color:var(--t3)}.mat-ex-opt.correct .opt-letter{color:var(--green)}.mat-ex-reveal{padding:6px 16px;border:1px solid var(--bd-am);background:transparent;color:var(--amber-l);border-radius:var(--r2);font-family:var(--mono);font-size:10px;font-weight:700;cursor:pointer;transition:all .15s}.mat-ex-reveal:hover{background:var(--dim-am)}.mat-ex-analysis{display:none;margin-top:12px;padding:14px;background:rgba(39,174,96,.06);border:1px solid var(--bd-g);border-radius:var(--r2)}.mat-ex-analysis.show{display:block;animation:fadeIn .2s ease}.mat-ex-analysis-title{font-family:var(--display);font-size:8.5px;font-weight:600;letter-spacing:2px;color:var(--green);text-transform:uppercase;margin-bottom:6px}.mat-ex-analysis-txt{font-family:var(--serif);font-size:13px;color:var(--t2);line-height:1.75}.mat-ex-analysis-txt strong{color:var(--green)}
.sc-opts{display:flex;flex-direction:column;gap:6px}.sc-opt{padding:10px 16px;border:1.5px solid var(--bdm);background:var(--inp);color:var(--t2);border-radius:var(--r2);font-family:var(--serif);font-size:13.5px;cursor:pointer;transition:all .15s;text-align:left;width:100%;display:block}.sc-opt:hover:not(.dis){border-color:var(--bd-am);color:var(--amber-l);background:var(--dim-am)}.sc-opt.ok{background:var(--dim-g);border-color:var(--bd-g);color:var(--green)}.sc-opt.ng{background:var(--dim-r);border-color:var(--bd-r);color:var(--red)}.sc-opt.dis{cursor:default;pointer-events:none}.sc-fb{font-family:var(--serif);font-size:13px;line-height:1.75;margin-top:12px;padding:12px;border-radius:var(--r2);display:none}.sc-fb.ok{background:var(--dim-g);border:1px solid var(--bd-g);color:var(--green);display:block}.sc-fb.ng{background:var(--dim-r);border:1px solid var(--bd-r);color:var(--red);display:block}
.mg-cols{display:grid;grid-template-columns:1fr 1fr;gap:20px}.match-btn{padding:9px 14px;background:var(--inp);border:1.5px solid var(--bdm);border-radius:var(--r2);font-family:var(--serif);font-size:12.5px;color:var(--t2);cursor:pointer;transition:all .15s;text-align:left;width:100%;display:block;margin-bottom:6px;line-height:1.4}.match-btn:hover:not(.matched):not(.sel){border-color:var(--bd-am);color:var(--amber-l)}.match-btn.sel{border-color:var(--amber);background:var(--dim-am);color:var(--amber-l);box-shadow:0 0 12px rgba(218,165,32,.15)}.match-btn.matched{border-color:var(--bd-g);background:var(--dim-g);color:var(--green);cursor:default;pointer-events:none}.match-btn.wrong{border-color:var(--bd-r);background:var(--dim-r);color:var(--red);animation:shake .3s ease}
.discere-banner{background:linear-gradient(135deg,rgba(233,180,70,.08),rgba(233,180,70,.02));border:1.5px solid rgba(233,180,70,.22);border-radius:var(--r4);padding:18px 22px;margin:20px 0;display:flex;align-items:center;gap:16px;position:relative;overflow:hidden;transition:border-color .2s;text-decoration:none}.discere-banner:hover{border-color:rgba(233,180,70,.4)}.discere-banner::before{content:'';position:absolute;left:0;top:0;bottom:0;width:3px;background:linear-gradient(180deg,#DAA520,#f5d170)}.discere-logo{width:38px;height:38px;border-radius:10px;background:linear-gradient(135deg,#DAA520,#f5d170);display:flex;align-items:center;justify-content:center;font-family:var(--display);font-size:20px;font-weight:900;color:#120900;flex-shrink:0}.discere-body{flex:1;min-width:0}.discere-tag{display:inline-flex;align-items:center;gap:4px;font-family:var(--mono);font-size:8px;font-weight:700;letter-spacing:2px;color:#DAA520;text-transform:uppercase;margin-bottom:5px}.discere-title{font-family:var(--serif);font-size:14px;color:var(--t1);font-weight:600;line-height:1.5;margin-bottom:3px}.discere-sub{font-family:var(--mono);font-size:10px;color:var(--t3)}.discere-cta{padding:9px 20px;background:linear-gradient(135deg,#DAA520,#f5d170);color:#120900;border:none;border-radius:var(--r2);font-family:var(--display);font-size:10px;font-weight:700;letter-spacing:1px;cursor:pointer;white-space:nowrap;flex-shrink:0;display:inline-flex;align-items:center;text-transform:uppercase}.discere-mini{background:rgba(233,180,70,.06);border:1px solid rgba(233,180,70,.18);border-radius:var(--r3);padding:11px 14px;margin:12px 0;display:flex;align-items:center;gap:10px;font-family:var(--serif);font-size:12px;color:var(--t2)}.discere-mini strong{color:#DAA520}.discere-mini a{color:#f5d170;text-decoration:none;font-weight:700;margin-left:auto;font-family:var(--mono);font-size:10px;white-space:nowrap}
.from-banner{background:linear-gradient(135deg,rgba(39,174,96,.08),rgba(39,174,96,.02));border:1px solid var(--bd-g);border-radius:var(--r3);padding:10px 14px;margin-bottom:16px;display:flex;align-items:center;gap:10px;font-family:var(--serif);font-size:12px;color:var(--green)}.from-banner-ico{font-size:14px;flex-shrink:0}

/* ══ SCROLL HINT ══ */
.scroll-hint{position:relative;margin-bottom:20px}
.scroll-hint::after{content:'← scrollaj →';position:absolute;bottom:-16px;left:50%;transform:translateX(-50%);font-family:var(--mono);font-size:8px;color:var(--t3);letter-spacing:1px;display:none;white-space:nowrap}
@media(max-width:720px){.scroll-hint::after{display:block}}

/* ══ MATCH DIFFICULTY ══ */
.mg-diff{display:flex;gap:6px;margin-bottom:14px;align-items:center;flex-wrap:wrap}
.mg-diff-lbl{font-family:var(--mono);font-size:9px;color:var(--t3);letter-spacing:1px;text-transform:uppercase;margin-right:4px}
.mg-diff-btn{padding:4px 14px;border:1px solid var(--bdm);background:transparent;color:var(--t2);border-radius:var(--r1);font-family:var(--mono);font-size:10px;font-weight:600;cursor:pointer;transition:all .15s}
.mg-diff-btn:hover{border-color:var(--bd-am);color:var(--amber-l)}
.mg-diff-btn.active{background:var(--dim-am);border-color:var(--bd-am);color:var(--amber-l)}

/* ══ SVG HOTSPOT ══ */
.svg-hotspot{cursor:pointer;transition:opacity .15s}.svg-hotspot:hover{opacity:.85}
.svg-tooltip{display:none;position:fixed;z-index:300;background:var(--card);border:1px solid var(--bd-am);border-radius:var(--r3);padding:14px 18px;max-width:280px;box-shadow:0 8px 32px rgba(0,0,0,.5)}
.svg-tooltip.show{display:block;animation:fadeIn .15s ease}
.svg-tt-title{font-family:var(--display);font-size:10px;font-weight:700;color:var(--amber-l);letter-spacing:1px;text-transform:uppercase;margin-bottom:6px}
.svg-tt-body{font-family:var(--serif);font-size:13px;color:var(--t2);line-height:1.7}
.svg-tt-close{float:right;font-family:var(--mono);font-size:10px;color:var(--t3);cursor:pointer;margin-left:8px;margin-top:-2px}

/* ══ SCORE HISTORY ROWS ══ */
.qh-row{display:flex;align-items:center;gap:10px;margin-bottom:6px}
.qh-date{font-family:var(--mono);font-size:10px;color:var(--t3);min-width:80px}
.qh-bar-wrap{flex:1;height:6px;background:var(--bd);border-radius:3px;overflow:hidden}
.qh-bar{height:100%;border-radius:3px;transition:width .4s}
.qh-bar.great{background:var(--green)}.qh-bar.good{background:var(--amber)}.qh-bar.poor{background:var(--red)}
.qh-pct{font-family:var(--mono);font-size:10px;font-weight:700;min-width:40px;text-align:right}
.qh-pct.great{color:var(--green)}.qh-pct.good{color:var(--amber)}.qh-pct.poor{color:var(--red)}

/* ══ HERO PB DOT ══ */
.pb::after{content:'';position:absolute;right:-4px;top:-4px;width:10px;height:10px;background:var(--honey);border-radius:50%;box-shadow:0 0 12px var(--honey),0 0 4px #fff}

/* ══ READ TIME BADGE ══ */
.read-time{display:inline-flex;align-items:center;gap:5px;font-family:var(--mono);font-size:9px;color:var(--t3);padding:3px 8px;border:1px solid var(--bd);border-radius:10px;margin-left:8px;letter-spacing:.5px}

/* ══ TIMELINE ══ */
.tl{position:relative;padding:20px 0 20px 40px;margin:16px 0}
.tl::before{content:'';position:absolute;left:16px;top:0;bottom:0;width:2px;background:linear-gradient(180deg,var(--amber-d),var(--amber),var(--honey),var(--amber-d));border-radius:1px}
.tl-item{position:relative;margin-bottom:20px;animation:fadeUp .3s ease both}
.tl-dot{position:absolute;left:-32px;top:6px;width:14px;height:14px;border-radius:50%;border:2px solid var(--amber);background:var(--bg);transition:all .2s;z-index:1}
.tl-item:hover .tl-dot{background:var(--amber);box-shadow:0 0 12px rgba(218,165,32,.5)}
.tl-year{font-family:var(--mono);font-size:10px;color:var(--amber);font-weight:700;margin-bottom:4px;letter-spacing:1px}
.tl-name{font-family:var(--display);font-size:14px;font-weight:700;color:var(--t1);margin-bottom:4px}
.tl-desc{font-family:var(--serif);font-size:13px;color:var(--t2);line-height:1.65}
.tl-tag{font-family:var(--mono);font-size:9px;padding:2px 8px;border-radius:3px;display:inline-block;margin-top:6px;border:1px solid}

/* ══ RETRY BANNER ══ */
.retry-banner{display:none;background:var(--dim-am);border:1px solid var(--bd-am);border-radius:var(--r3);padding:12px 18px;margin-top:12px;text-align:center}
.retry-banner.show{display:block;animation:fadeIn .2s ease}
.retry-banner-txt{font-family:var(--serif);font-size:13px;color:var(--amber-l);margin-bottom:8px}
@media(max-width:900px){.content-wrap{padding:26px 22px 80px}}
@media(max-width:720px){.sidebar{display:none;position:fixed;z-index:160;height:100vh;transform:translateX(-100%);transition:transform .25s}.sidebar.mobile-open{display:flex;transform:translateX(0)}.sb-hamburger{display:flex}.content-wrap{padding:20px 16px 80px}.tabs-wrap{margin:0 -16px;padding-left:16px;padding-right:16px}.tabs-wrap::after{right:16px}.tabs-wrap::before{left:16px}.hero{padding:24px 20px}.hero-title{font-size:22px}.sg{grid-template-columns:1fr 1fr}.cr{grid-template-columns:1fr}.ck{border-right:none;border-bottom:1px solid var(--bd)}.tab{flex:0 0 auto;font-size:10px;padding:7px 11px}.fc-grid{grid-template-columns:1fr}.scroll-top{bottom:16px;right:16px;width:36px;height:36px;font-size:14px}.discere-banner{flex-direction:column;text-align:center;gap:12px}.discere-cta{width:100%;justify-content:center}.mg-cols{grid-template-columns:1fr;gap:12px}}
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
.drill-prog{font-family:var(--mono);font-size:10px;color:var(--t3)}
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
  <a class="sb-item" href="#" onclick="parent.postMessage({tip:'soc-poglavlje',id:'poglavlje-02'},'*');return false"><span class="sb-dot"></span>S02 · Metode istraživanja</a>
  <div class="sb-era">// 2. Pojedinac i društvo</div>
  <a class="sb-item active" href="#" onclick="parent.postMessage({tip:'soc-poglavlje',id:'poglavlje-03'},'*');return false"><span class="sb-dot"></span>S03 · Razvoj društava</a>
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
    <a href="/discere/sociologija" target="_blank" rel="noopener" style="display:flex;align-items:center;gap:8px;padding:10px 12px;background:rgba(233,180,70,.06);border:1px solid rgba(233,180,70,.18);border-radius:8px;text-decoration:none">
      <div style="width:22px;height:22px;border-radius:6px;background:linear-gradient(135deg,#DAA520,#f5d170);display:flex;align-items:center;justify-content:center;font-family:var(--display);font-size:11px;font-weight:900;color:#120900;flex-shrink:0">D</div>
      <div><div style="font-family:var(--display);font-size:9px;font-weight:700;color:#DAA520;letter-spacing:1px">DISCERE</div><div style="font-family:var(--mono);font-size:8px;color:var(--t3)">Zadaci s matura 2010.–2025.</div></div>
    </a>
  </div>
  <div class="sb-footer">03 / 18 · razvoj društava<br>maturiraj.hr · sociologija · v1</div>
</nav>

<main class="main">
<div class="content-wrap">
  <div class="bc"><span>maturiraj.hr</span><span class="bc-sep">/</span><span>sociologija</span><span class="bc-sep">/</span><span class="bc-cur">S03 · Razvoj društava</span></div>

  <div id="from-banner" class="from-banner" style="display:none">
    <span class="from-banner-ico">←</span>
    <span>Dolaziš iz <strong>S02 · Metode istraživanja</strong>. Nastavljaš s razvojem društava.</span>
  </div>

  <div class="hero">
    <div class="hero-orb-a"></div><div class="hero-orb-b"></div>
    <div class="hero-chapter">S03 &nbsp;·&nbsp; Područje 1 &nbsp;·&nbsp; Temelj</div>
    <div class="hero-title">Razvoj<br><span>društava</span></div>
    <div class="hero-sub">Od Gemeinschafta do globalnog grada. Tönnies, Bell, Castells, fordizam, demografska tranzicija, urbanizacija — sve što trebaš za maturu u jednom poglavlju.</div>
    <div class="hero-meta">
      <span class="hchip am">⏱ 30 min</span>
      
      <span class="hchip vi">📊 ~6 bodova</span>
    </div>
    <div class="hero-progress-row">
      <div class="hero-ring" id="hero-ring">
        <svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="22" fill="none" stroke="rgba(218,165,32,.12)" stroke-width="4"/><circle cx="26" cy="26" r="22" fill="none" stroke="url(#rg3)" stroke-width="4" stroke-linecap="round" stroke-dasharray="138.23" stroke-dashoffset="138.23" id="hero-ring-circle"/><defs><linearGradient id="rg3" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" style="stop-color:#8B6914"/><stop offset="100%" style="stop-color:#F0C040"/></linearGradient></defs></svg>
        <div class="hero-ring-text" id="hero-ring-text">0%</div>
      </div>
      <div>
        <div style="font-family:var(--mono);font-size:10px;color:var(--t3)" id="hero-prog-lbl">0 / 8 tabova završeno</div>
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
    <div class="tags"><span class="pill p-am">modernizacija</span><span class="pill p-ho">Tönnies</span><span class="pill p-v">Bell</span><span class="pill p-g">urbanizacija</span><span class="pill p-b">globalizacija</span><span class="pill p-cr">demografija</span></div>

    <div class="lens-box">
      <div class="lens-ico">🔬</div>
      <div class="lens-body">
        <div class="lens-title">Kako 3 perspektive gledaju razvoj društava?</div>
        <div class="lens-txt"><strong>Funkcionalizam</strong> · Evolucija · <strong>Konflikt</strong> · Razvoj = klasna borba · <strong>Interakcionizam</strong> · Značenja se mijenjaju</div>
      </div>
      <button class="lens-cta" onclick="sw(1)" aria-label="Otvori tab Perspektive">Puna analiza →</button>
    </div>


    <div class="slbl">01 · Modernizacija — četiri pogleda <span class="read-time">⏱ 3 min</span></div>
    <div class="box-int">
      <div class="box-int-lbl">⚙️ Definicija</div>
      <div class="box-int-txt"><strong>Modernizacija</strong> = proces epohalne promjene društva koji počinje u okviru dviju velikih revolucija: <em>industrijske</em> i <em>demokratske</em> (Francuska, Američka). Četiri velika sociologa daju različito tumačenje tog procesa:</div>
    </div>
    <div class="con">
      <div class="cr"><div class="ck">🏘 Tönnies</div><div class="cv">Modernizacija = prijelaz iz <strong>Gemeinschafta</strong> (zajednica, bliske veze, tradicija, selo) u <strong>Gesellschaft</strong> (društvo, formalni ugovori, anonimnost, grad)</div></div>
      <div class="cr"><div class="ck">⚙️ Durkheim</div><div class="cv">Modernizacija = prijelaz od <strong>mehaničke</strong> (sličnost, jaki moral, malo podjele rada) na <strong>organsku solidarnost</strong> (specijalizacija, međuovisnost, razvijen rad)</div></div>
      <div class="cr"><div class="ck">💰 Marx</div><div class="cv">Modernizacija = nastanak <strong>kapitalizma</strong>. Tržište i kapitalistička organizacija rada koja drži radnike pod kontrolom. Klasna borba kao pokretač promjene.</div></div>
      <div class="cr"><div class="ck">📐 Weber</div><div class="cv">Modernizacija = slabljenje tradicije i jačanje <strong>racionalnosti</strong>. Birokratizacija postaje opća značajka. Protestantska etika kao motor kapitalizma.</div></div>
    </div>

    <!-- SVG: Gemeinschaft vs Gesellschaft -->
    <div class="av-canvas">
      <div class="av-title">🏘 Gemeinschaft → Gesellschaft (Tönnies) — klikni za detalje</div>
      <svg viewBox="0 0 680 160" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto">
        <g class="svg-hotspot" onclick="showSvgTt(event,'Gemeinschaft','<strong>Predindustrijsko, seosko društvo.</strong> Bliske, osobne veze, tradicija i zajednički moral kao temelj integracije. Malobrojni, svi se poznaju. Obitelj i crkva su ključne institucije. Primjer: malo selo, pleme, vjerska zajednica.')">
          <rect x="20" y="15" width="290" height="130" rx="14" fill="rgba(218,165,32,.06)" stroke="rgba(218,165,32,.22)" stroke-width="1.5"/>
          <text x="165" y="42" text-anchor="middle" font-family="Outfit" font-size="13" fill="#F0C040" font-weight="700">GEMEINSCHAFT</text>
          <text x="165" y="60" text-anchor="middle" font-family="Lora" font-size="10" fill="#A89860">(zajednica) — tradicionalno, selo</text>
          <text x="165" y="80" text-anchor="middle" font-family="Lora" font-size="10" fill="#F0E0B0">Bliske, osobne veze</text>
          <text x="165" y="97" text-anchor="middle" font-family="Lora" font-size="10" fill="#F0E0B0">Tradicija i moral</text>
          <text x="165" y="114" text-anchor="middle" font-family="Lora" font-size="10" fill="#F0E0B0">Mala zajednica, obitelj</text>
          <text x="165" y="135" text-anchor="middle" font-family="JetBrains Mono" font-size="9" fill="#5A4828">↗ klikni za detalje</text>
        </g>
        <text x="335" y="88" text-anchor="middle" font-family="Outfit" font-size="22" fill="#5A4828">→</text>
        <g class="svg-hotspot" onclick="showSvgTt(event,'Gesellschaft','<strong>Moderno, urbano, industrijsko društvo.</strong> Formalni ugovori umjesto tradicije. Racionalni interesi. Anonimnost — ne poznaješ susjede. Birokratske organizacije. Prema Tönniesovim suvremenicima: zastrašujuće otuđenje. Primjer: moderni grad, korporacija, tržišna ekonomija.')">
          <rect x="370" y="15" width="290" height="130" rx="14" fill="rgba(124,92,191,.06)" stroke="rgba(124,92,191,.22)" stroke-width="1.5"/>
          <text x="515" y="42" text-anchor="middle" font-family="Outfit" font-size="13" fill="#9B59B6" font-weight="700">GESELLSCHAFT</text>
          <text x="515" y="60" text-anchor="middle" font-family="Lora" font-size="10" fill="#A89860">(društvo) — moderno, grad</text>
          <text x="515" y="80" text-anchor="middle" font-family="Lora" font-size="10" fill="#F0E0B0">Formalni ugovori, anonimnost</text>
          <text x="515" y="97" text-anchor="middle" font-family="Lora" font-size="10" fill="#F0E0B0">Racionalni interesi</text>
          <text x="515" y="114" text-anchor="middle" font-family="Lora" font-size="10" fill="#F0E0B0">Birokratske organizacije</text>
          <text x="515" y="135" text-anchor="middle" font-family="JetBrains Mono" font-size="9" fill="#5A4828">↗ klikni za detalje</text>
        </g>
      </svg>
    </div>
    <!-- SVG Tooltip -->
    <div class="svg-tooltip" id="svg-tooltip" onclick="hideSvgTt()">
      <span class="svg-tt-close" onclick="hideSvgTt()">✕</span>
      <div class="svg-tt-title" id="svg-tt-title"></div>
      <div class="svg-tt-body" id="svg-tt-body"></div>
    </div>

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">02 · Tipovi društava — evolucija</div><span class="read-time">⏱ 3 min</span><div class="sec-line"></div></div>
    <div class="prose">Svako društvo može se smjestiti u jedan od triju tipova po Danielu Bellu, a Castells dodaje četvrti:</div>
    <div style="overflow-x:auto;margin:14px 0" class="scroll-hint">
    <div class="cmp" style="grid-template-columns:minmax(110px,18%) 1fr 1fr 1fr 1fr;min-width:700px">
      <div class="cmp-cell cmp-hd">Aspekt</div><div class="cmp-cell cmp-hd">🌾 Predindustrijsko</div><div class="cmp-cell cmp-hd">⚙️ Industrijsko</div><div class="cmp-cell cmp-hd">💡 Postindustrijsko</div><div class="cmp-cell cmp-hd">🌐 Informacijsko</div>
      <div class="cmp-cell"><strong>Autor</strong></div><div class="cmp-cell">—</div><div class="cmp-cell">—</div><div class="cmp-cell"><em>Daniel Bell</em></div><div class="cmp-cell"><em>Manuel Castells</em></div>
      <div class="cmp-cell"><strong>Temelj</strong></div><div class="cmp-cell">Poljoprivreda</div><div class="cmp-cell">Strojevi, tvornice</div><div class="cmp-cell">Usluge, znanje</div><div class="cmp-cell">Informacije, mreže</div>
      <div class="cmp-cell"><strong>Sektor</strong></div><div class="cmp-cell">Primarni</div><div class="cmp-cell">Sekundarni</div><div class="cmp-cell">Tercijarni (usluge)</div><div class="cmp-cell">Kvartarni (info)</div>
      <div class="cmp-cell"><strong>Ključni rad.</strong></div><div class="cmp-cell">Seljak, obrtnik</div><div class="cmp-cell">Radnik u tvornici</div><div class="cmp-cell">Stručnjak, tehničar</div><div class="cmp-cell">Samoprogramirajući</div>
      <div class="cmp-cell"><strong>Solidarnost</strong></div><div class="cmp-cell">Mehanička</div><div class="cmp-cell">Organska</div><div class="cmp-cell">Organska+fleks.</div><div class="cmp-cell">Mrežna</div>
    </div>
    </div>

    <div class="box-tip"><div class="bt-ico">💡</div><div class="bt-body"><div class="bt-title">Castells — generički vs samoprogramirajući rad</div><div class="bt-txt">Castells razlikuje dvije vrste radnika: <strong>Generički rad</strong> — lako ga zamijeniti strojevima, radnik samo prihvaća smjernice → zamjenjiv. <strong>Samoprogramirajući rad</strong> — radnik je obrazovan i sposoban sam postizati višu razinu znanja, jer vještine stalno zastarijevaju. Informacijska društva trebaju sve više samoprogramirajućih.</div></div></div>

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">03 · Kapitalizam — tri faze</div><span class="read-time">⏱ 2 min</span><div class="sec-line"></div></div>
    <div class="prose"><strong>Kapitalizam</strong> = ekonomski poredak temeljen na slobodnom tržištu i privatnom vlasništvu. Javlja se u 16. st., zamah dobiva u 18.–19. st.</div>
    <div class="sg">
      <div class="sc"><div class="sc-ico si-am">OBITELJSKI</div><div class="sc-name">1. Obiteljski kapitalizam</div><div class="sc-desc">19. i poč. 20. st. Tvrtkama upravljaju obitelji (Rockefeller, Ford, Agnelli/FIAT). Paternalistički odnos prema radnicima.</div></div>
      <div class="sc"><div class="sc-ico si-ho">MENADŽ.</div><div class="sc-name">2. Menadžerski kapitalizam</div><div class="sc-desc">Menadžeri upravljaju i u odlučivanju potiskuju vlasnike. Interes tvrtke važniji od interesa obitelji.</div></div>
      <div class="sc"><div class="sc-ico si-v">INSTIT.</div><div class="sc-name">3. Institucionalni kapitalizam</div><div class="sc-desc">Korporacije (a ne pojedinci) vlasnici dionica u drugim tvrtkama. Sve učestalije danas.</div></div>
    </div>

    <!-- SVG: Modernizacija — 4 pogleda flowchart -->
    <div class="av-canvas">
      <div class="av-title">🔄 Modernizacija — 4 sociološka pogleda</div>
      <svg viewBox="0 0 680 170" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto">
        <!-- Center box: MODERNIZACIJA -->
        <rect x="265" y="60" width="150" height="50" rx="10" fill="rgba(218,165,32,.15)" stroke="rgba(218,165,32,.4)" stroke-width="2"/>
        <text x="340" y="81" text-anchor="middle" font-family="Outfit" font-size="11" fill="#F0C040" font-weight="700">MODERNIZACIJA</text>
        <text x="340" y="98" text-anchor="middle" font-family="Lora" font-size="9" fill="#A89860">epohalna promjena</text>
        <!-- 4 satellite boxes -->
        <rect x="15" y="10" width="148" height="58" rx="8" fill="rgba(218,165,32,.06)" stroke="rgba(218,165,32,.2)" stroke-width="1"/>
        <text x="89" y="30" text-anchor="middle" font-family="Outfit" font-size="10" fill="#F0C040" font-weight="700">TÖNNIES</text>
        <text x="89" y="46" text-anchor="middle" font-family="Lora" font-size="9" fill="#A89860">Gemeinschaft</text>
        <text x="89" y="60" text-anchor="middle" font-family="Lora" font-size="9" fill="#A89860">→ Gesellschaft</text>
        <line x1="163" y1="39" x2="265" y2="75" stroke="rgba(218,165,32,.2)" stroke-width="1" stroke-dasharray="4,3"/>

        <rect x="517" y="10" width="148" height="58" rx="8" fill="rgba(39,174,96,.06)" stroke="rgba(39,174,96,.2)" stroke-width="1"/>
        <text x="591" y="30" text-anchor="middle" font-family="Outfit" font-size="10" fill="#27AE60" font-weight="700">DURKHEIM</text>
        <text x="591" y="46" text-anchor="middle" font-family="Lora" font-size="9" fill="#A89860">Mehanička</text>
        <text x="591" y="60" text-anchor="middle" font-family="Lora" font-size="9" fill="#A89860">→ Organska solidar.</text>
        <line x1="517" y1="39" x2="415" y2="75" stroke="rgba(39,174,96,.2)" stroke-width="1" stroke-dasharray="4,3"/>

        <rect x="15" y="105" width="148" height="58" rx="8" fill="rgba(192,57,43,.06)" stroke="rgba(192,57,43,.2)" stroke-width="1"/>
        <text x="89" y="125" text-anchor="middle" font-family="Outfit" font-size="10" fill="#C0392B" font-weight="700">MARX</text>
        <text x="89" y="141" text-anchor="middle" font-family="Lora" font-size="9" fill="#A89860">Nastanak</text>
        <text x="89" y="155" text-anchor="middle" font-family="Lora" font-size="9" fill="#A89860">kapitalizma</text>
        <line x1="163" y1="134" x2="265" y2="95" stroke="rgba(192,57,43,.2)" stroke-width="1" stroke-dasharray="4,3"/>

        <rect x="517" y="105" width="148" height="58" rx="8" fill="rgba(41,128,185,.06)" stroke="rgba(41,128,185,.2)" stroke-width="1"/>
        <text x="591" y="125" text-anchor="middle" font-family="Outfit" font-size="10" fill="#2980B9" font-weight="700">WEBER</text>
        <text x="591" y="141" text-anchor="middle" font-family="Lora" font-size="9" fill="#A89860">Racionalizacija</text>
        <text x="591" y="155" text-anchor="middle" font-family="Lora" font-size="9" fill="#A89860">+ birokratizacija</text>
        <line x1="517" y1="134" x2="415" y2="95" stroke="rgba(41,128,185,.2)" stroke-width="1" stroke-dasharray="4,3"/>
      </svg>
    </div>
    <div class="pro-card">
      <div class="pro-header">
        <span class="pro-badge"><span class="pro-badge-dot"></span>Pro</span>
        <span class="pro-eyebrow">AI profesor</span>
      </div>
      <div class="pro-title">Miješaš <b>Gemeinschaft i Gesellschaft</b>?</div>
      <div class="pro-sub">AI profesor ti napiše primjer rečenice za esej i objasni Tönniesa kroz tvoj život (selo → grad, offline → online).</div>
      <div class="pro-cta-row">
        <a href="/ai-profesor?ctx=s03_tonnies" target="_blank" rel="noopener" class="pro-cta" onclick="track('upsell_click',{ctx:'pro_card_s03_tonnies',variant:'card',target:'ai_profesor'},'conversion')">Objasni mi → →</a>
        <span class="pro-cta-sec">3 min odgovor · <b>u Pro planu</b></span>
      </div>
    </div>



    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">04 · Organizacija rada</div><span class="read-time">⏱ 3 min</span><div class="sec-line"></div></div>
    <div class="con">
      <div class="cr"><div class="ck">⏱ Tejlorizam</div><div class="cv"><strong>Frederick Taylor</strong> — „Znanstveno upravljanje": detaljna podjela rada na minimalne zadatke, mjerenje izvedbe, selekcija radnika, motiviranje <em>isključivo plaćom</em>, individualizam.</div></div>
      <div class="cr"><div class="ck">🏭 Fordizam</div><div class="cv"><strong>Henry Ford</strong> — tekuća vrpca, masovna produkcija <em>standardiziranih</em> proizvoda za masovno tržište. Svaki radnik isti mali zadatak cijeli dan.</div></div>
      <div class="cr"><div class="ck">🔧 Postfordizam</div><div class="cv">Nova organizacija — naglasak na <strong>kvaliteti, raznolikosti i inovativnosti</strong>. Fleksibilnost, višestruke vještine, posvećenost. Suprotno fordizmu.</div></div>
      <div class="cr"><div class="ck">👥 Humani odnosi</div><div class="cv">Priznavanje radnika kao ljudskih bića s neekonomskim potrebama. <strong>Hawthorne učinak</strong> — sam čin istraživanja mijenja ponašanje radnika.</div></div>
    </div>
    <div class="av-canvas">
      <div class="av-title">⚙️ Fordizam vs Postfordizam</div>
      <svg viewBox="0 0 680 180" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto">
        <rect x="20" y="15" width="295" height="150" rx="12" fill="rgba(192,57,43,.06)" stroke="rgba(192,57,43,.2)" stroke-width="1.5"/>
        <text x="167" y="40" text-anchor="middle" font-family="Outfit" font-size="13" fill="#E74C3C" font-weight="700">🏭 FORDIZAM</text>
        <text x="167" y="62" text-anchor="middle" font-family="Lora" font-size="10" fill="#F0E0B0">Tekuća vrpca</text>
        <text x="167" y="80" text-anchor="middle" font-family="Lora" font-size="10" fill="#F0E0B0">Masovna standardizirana prod.</text>
        <text x="167" y="98" text-anchor="middle" font-family="Lora" font-size="10" fill="#F0E0B0">Jedan radnik — jedan zadatak</text>
        <text x="167" y="116" text-anchor="middle" font-family="Lora" font-size="10" fill="#F0E0B0">Rigidno, predvidljivo</text>
        <text x="167" y="136" text-anchor="middle" font-family="JetBrains Mono" font-size="9" fill="#5A4828">Henry Ford / masovno tržište</text>
        <text x="335" y="88" text-anchor="middle" font-family="Outfit" font-size="18" fill="#5A4828">↔</text>
        <rect x="365" y="15" width="295" height="150" rx="12" fill="rgba(39,174,96,.06)" stroke="rgba(39,174,96,.2)" stroke-width="1.5"/>
        <text x="512" y="40" text-anchor="middle" font-family="Outfit" font-size="13" fill="#27AE60" font-weight="700">🔧 POSTFORDIZAM</text>
        <text x="512" y="62" text-anchor="middle" font-family="Lora" font-size="10" fill="#F0E0B0">Fleksibilna produkcija</text>
        <text x="512" y="80" text-anchor="middle" font-family="Lora" font-size="10" fill="#F0E0B0">Kvaliteta, raznolikost, inovacija</text>
        <text x="512" y="98" text-anchor="middle" font-family="Lora" font-size="10" fill="#F0E0B0">Višestruke vještine radnika</text>
        <text x="512" y="116" text-anchor="middle" font-family="Lora" font-size="10" fill="#F0E0B0">Prilagodljivo, kreativno</text>
        <text x="512" y="136" text-anchor="middle" font-family="JetBrains Mono" font-size="9" fill="#5A4828">Globalna, informacijska era</text>
      </svg>
    </div>
    <div class="box-warn"><div class="bw-ico">⚠️</div><div class="bw-body"><div class="bw-title">Najčešća zabuna — fordizam vs tejlorizam</div><div class="bw-txt"><strong>Tejlorizam</strong> = Taylor, minimalni zadaci + mjerenje + isključivo plaća kao motivator. <strong>Fordizam</strong> = Ford, tekuća vrpca + masovna standardizirana produkcija. Tejlorizam je PRINCIP, fordizam je IMPLEMENTACIJA.</div></div></div>

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">05 · Spencer — tipovi društava</div>
<span class="read-time">⏱ 2 min</span><div class="sec-line"></div></div>
    <div class="pro-chip-wrap">
      <span class="pro-chip-pre">Treba ti <b>Spencerova evolucija</b> kroz primjer?</span>
      <a href="/ai-profesor?ctx=s03_spencer" target="_blank" rel="noopener" class="pro-chip" onclick="track('upsell_click',{ctx:'pro_chip_s03_spencer',variant:'chip',target:'ai_profesor'},'conversion')"><span class="pro-chip-ico">✦</span>Pitaj AI profesora</a>
    </div>

    <!-- SVG: Spencer vojno vs industrijsko -->
    <div class="av-canvas">
      <div class="av-title">&#9876;&#65039; Spencer — vojno vs industrijsko društvo (klikni za detalje)</div>
      <svg viewBox="0 0 680 130" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto">
        <g class="svg-hotspot" onclick="showSvgTt(event,&#x27;Vojno društvo (Spencer)&#x27;,&#x27;Karakteristike: PRISILNA suradnja, hijerarhija, centralizacija moći, status nasljedjuje se. Pojedinci podredjeni kolektivu. Karakteristicšno za predindustrijska društva. Spencer ga koristi kao IDEALNI TIP za usporedbu.&#x27;)">
          <rect x="20" y="15" width="305" height="100" rx="14" fill="rgba(192,57,43,.07)" stroke="rgba(192,57,43,.22)" stroke-width="1.5"/>
          <text x="172" y="40" text-anchor="middle" font-family="Outfit" font-size="11" fill="#C0392B" font-weight="700">VOJNO DRUSTVO</text>
          <text x="172" y="58" text-anchor="middle" font-family="Lora" font-size="9.5" fill="#F0E0B0">Prisilna suradnja</text>
          <text x="172" y="74" text-anchor="middle" font-family="Lora" font-size="9.5" fill="#F0E0B0">Hijerarhija, centralizacija</text>
          <text x="172" y="90" text-anchor="middle" font-family="Lora" font-size="9.5" fill="#F0E0B0">Pojedinac podredjen</text>
          <text x="172" y="108" text-anchor="middle" font-family="JetBrains Mono" font-size="8" fill="#5A4828">klikni &#8599;</text>
        </g>
        <text x="340" y="68" text-anchor="middle" font-family="Outfit" font-size="22" fill="#5A4828">VS</text>
        <g class="svg-hotspot" onclick="showSvgTt(event,&#x27;Industrijsko društvo (Spencer)&#x27;,&#x27;Karakteristike: DOBROVOLJNA suradnja, decentralizacija, ugovorni odnosi, status se postize, sloboda pojedinca. Razvija se kroz industrijalizaciju. Spencer smatra to PROGRESOM — sirenje slobode i racionalnosti.&#x27;)">
          <rect x="355" y="15" width="305" height="100" rx="14" fill="rgba(39,174,96,.07)" stroke="rgba(39,174,96,.22)" stroke-width="1.5"/>
          <text x="507" y="40" text-anchor="middle" font-family="Outfit" font-size="11" fill="#27AE60" font-weight="700">INDUSTRIJSKO DRUSTVO</text>
          <text x="507" y="58" text-anchor="middle" font-family="Lora" font-size="9.5" fill="#F0E0B0">Dobrovoljna suradnja</text>
          <text x="507" y="74" text-anchor="middle" font-family="Lora" font-size="9.5" fill="#F0E0B0">Decentralizacija, ugovori</text>
          <text x="507" y="90" text-anchor="middle" font-family="Lora" font-size="9.5" fill="#F0E0B0">Sloboda pojedinca</text>
          <text x="507" y="108" text-anchor="middle" font-family="JetBrains Mono" font-size="8" fill="#5A4828">klikni &#8599;</text>
        </g>
      </svg>
    </div>

    <div class="prose"><strong>Herbert Spencer</strong> razlikuje dva tipa po načinu unutarnje regulacije:</div>
    <div class="con">
      <div class="cr"><div class="ck">⚔️ Militarističko</div><div class="cv">Organizirano oko <strong>prisile i centralnog autoriteta</strong>. Podređivanje pojedinca kolektivu, zatvoreno prema van, izrazita hijerarhija.</div></div>
      <div class="cr"><div class="ck">🏭 Industrijsko</div><div class="cv">Organizirano oko <strong>dobrovoljne suradnje i decentralizacije</strong>. Slobodni ugovori, otvoreno prema van, ekonomska međuovisnost.</div></div>
    </div>
    <div class="box-tip"><div class="bt-ico">💡</div><div class="bt-body"><div class="bt-title">Spencer vs Tönnies — razlika</div><div class="bt-txt"><strong>Spencer</strong> = vojni vs industrijsko (tip <em>regulacije</em>): vojni = prisila i autoritet, industrijsko = dobrovoljna suradnja.<br><strong>Tönnies</strong> = Gemeinschaft vs Gesellschaft (tip <em>veza</em>): zajednica = tradicija i bliskost, društvo = formalni ugovori.<br><br><strong>Primjer razlikovanja:</strong> Seoska zadruga može biti organizirana vojnički (Spencer: militarističko) ili dobrovoljno (Spencer: industrijsko) — ali ostaje Tönniesov Gemeinschaft (bliske veze, tradicija). Dvije neovisne osi.<br><br>Na maturi: „prisila vs slobodna suradnja" → Spencer. „Tradicija vs ugovor" → Tönnies.</div></div></div>

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">06 · Globalizacija</div><span class="read-time">⏱ 2 min</span><div class="sec-line"></div></div>
    <div class="box-int"><div class="box-int-lbl">🌐 Definicija</div><div class="box-int-txt"><strong>Globalizacija</strong> = proces u kojem čitav svijet postaje jednim sustavom — <em>kompresija (sažimanje) svijeta</em>.</div></div>
    <div class="sg">
      <div class="sc"><div class="sc-ico si-am">EKON.</div><div class="sc-name">Ekonomske posljedice</div><div class="sc-desc">Širenje svjetske trgovine · rast TNK · međunarodna podjela rada · ekspanzija financijskog tržišta</div></div>
      <div class="sc"><div class="sc-ico si-r">TNK</div><div class="sc-name">Transnacionalne kompanije</div><div class="sc-desc">Djeluju u 2+ zemalja, iskorištavaju komparativne prednosti, geografski fleksibilne</div></div>
      <div class="sc"><div class="sc-ico si-v">KULTURNE</div><div class="sc-name">Kulturne posljedice</div><div class="sc-desc">Homogenizacija vs glokalizam. Engleski kao lingua franca</div></div>
    </div>
    <div class="box-warn"><div class="bw-ico">⚠️</div><div class="bw-body"><div class="bw-title">Nova međunarodna podjela rada</div><div class="bw-txt">U razvijenim zemljama <strong>kapital i stručno znanje</strong>, u siromašnima jeftina radna snaga. TNK su ipak i u Velikoj Britaniji (VB) zbog kvalificiranije radne snage.</div></div></div>

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">07 · Demografija i tranzicija</div><span class="read-time">⏱ 2 min</span><div class="sec-line"></div></div>
    <div class="prose"><strong>Demografija</strong> = proučava veličinu, sastav, raspored i promjene populacije. 3 faktora: <em>stopa nataliteta</em>, <em>stopa smrtnosti</em>, <em>migracijski saldo</em>.</div>
    <div class="av-canvas">
      <div class="av-title">📈 Klasični 3-fazni model (Thompson/Notestein) — klikni za detalje</div>
    <div class="pro-chip-wrap">
      <span class="pro-chip-pre">Zbunjuju te <b>faze demografske tranzicije</b>?</span>
      <a href="/ai-profesor?ctx=s03_demografija" target="_blank" rel="noopener" class="pro-chip" onclick="track('upsell_click',{ctx:'pro_chip_s03_demografija',variant:'chip',target:'ai_profesor'},'conversion')"><span class="pro-chip-ico">✦</span>Pitaj AI profesora</a>
    </div>


      <svg viewBox="0 0 680 155" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto">
        <g class="svg-hotspot" onclick="showSvgTt(event,&#39;Faza 1 — Visoki natalitet i mortalitet&#39;,&#39;&lt;strong&gt;Predindustrijska društva.&lt;/strong&gt; Visoka dječja smrtnost. Kratki životni vijek. Djeca = radna snaga. Populacija relativno stabilna ali oscilira. Karakteristično za nerazvijene zemlje.&#39;)">
          <rect x="15" y="15" width="195" height="115" rx="10" fill="rgba(192,57,43,.07)" stroke="rgba(192,57,43,.2)" stroke-width="1.5"/>
          <text x="112" y="38" text-anchor="middle" font-family="Outfit" font-size="10" fill="#C0392B" font-weight="700">1. FAZA</text>
          <text x="112" y="56" text-anchor="middle" font-family="Lora" font-size="10" fill="#F0E0B0">Visoki natalitet</text>
          <text x="112" y="73" text-anchor="middle" font-family="Lora" font-size="10" fill="#F0E0B0">Visoki mortalitet</text>
          <text x="112" y="91" text-anchor="middle" font-family="Lora" font-size="9" fill="#A89860">Stabilna populacija</text>
          <text x="112" y="120" text-anchor="middle" font-family="JetBrains Mono" font-size="8" fill="#5A4828">↗ klikni</text>
        </g>
        <text x="223" y="76" text-anchor="middle" font-family="Outfit" font-size="16" fill="#5A4828">→</text>
        <g class="svg-hotspot" onclick="showSvgTt(event,&#39;Faza 2 — Populacijska eksplozija&#39;,&#39;&lt;strong&gt;Visoki natalitet + nagli pad mortaliteta = eksplozija!&lt;/strong&gt; Razvoj medicine, higijena, bolji uvjeti. Djeca još uvijek potrebna. EU/SAD rano 19. st., neke afričke države danas.&#39;)">
          <rect x="242" y="15" width="195" height="115" rx="10" fill="rgba(232,184,48,.07)" stroke="rgba(232,184,48,.2)" stroke-width="1.5"/>
          <text x="339" y="38" text-anchor="middle" font-family="Outfit" font-size="10" fill="#E8B830" font-weight="700">2. FAZA</text>
          <text x="339" y="56" text-anchor="middle" font-family="Lora" font-size="10" fill="#F0E0B0">Visoki natalitet</text>
          <text x="339" y="73" text-anchor="middle" font-family="Lora" font-size="10" fill="#F0E0B0">Nagli pad mortaliteta</text>
          <text x="339" y="91" text-anchor="middle" font-family="Lora" font-size="9" fill="#A89860">Populacijska eksplozija!</text>
          <text x="339" y="120" text-anchor="middle" font-family="JetBrains Mono" font-size="8" fill="#5A4828">↗ klikni</text>
        </g>
        <text x="450" y="76" text-anchor="middle" font-family="Outfit" font-size="16" fill="#5A4828">→</text>
        <g class="svg-hotspot" onclick="showSvgTt(event,&#39;Faza 3 — Razvijene države danas&#39;,&#39;&lt;strong&gt;Niski natalitet + niski mortalitet.&lt;/strong&gt; Populacija stagnira ili stari. Udio starih raste, manje radno sposobnih — socijalni problem. HR, DE, JP, IT. Potrebna imigracija.&#39;)">
          <rect x="469" y="15" width="195" height="115" rx="10" fill="rgba(39,174,96,.07)" stroke="rgba(39,174,96,.2)" stroke-width="1.5"/>
          <text x="566" y="38" text-anchor="middle" font-family="Outfit" font-size="10" fill="#27AE60" font-weight="700">3. FAZA</text>
          <text x="566" y="56" text-anchor="middle" font-family="Lora" font-size="10" fill="#F0E0B0">Niski natalitet</text>
          <text x="566" y="73" text-anchor="middle" font-family="Lora" font-size="10" fill="#F0E0B0">Niski mortalitet</text>
          <text x="566" y="91" text-anchor="middle" font-family="Lora" font-size="9" fill="#A89860">Populacija stari</text>
          <text x="566" y="120" text-anchor="middle" font-family="JetBrains Mono" font-size="8" fill="#5A4828">↗ klikni</text>
        </g>
      </svg>
    </div>

    <div class="box-key">
      <div class="box-key-lbl">📊 Moderni 4-fazni model i Hrvatska</div>
      <div class="box-key-body">
        <p><strong>Klasični model (3 faze)</strong> završava "niskim i natalitetom i mortalitetom" — populacija stabilna. Na <strong>maturi</strong> se često pita <strong>4-fazni model</strong>, koji dodaje:</p>
        <p><strong>Faza 4 — Demografska implozija:</strong> natalitet pada <em>ispod</em> razine zamjene (2.1 djece po ženi), populacija se smanjuje i stari. Posljedica: manje radno sposobnih + više starijih → pritisak na mirovinski i zdravstveni sustav.</p>
        <p><strong>🇭🇷 Hrvatska = faza 4.</strong> Fertilitet ~1.5 (ispod razine zamjene), masovno iseljavanje od 2013. (ulazak u EU). Od 2011.-2021. Hrvatska izgubila ~400.000 stanovnika. Kombinacija niskog nataliteta + iseljavanja = <strong>dvostruka implozija</strong>.</p>
      </div>
    </div>


    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">08 · Urbanizacija — kronološki</div><span class="read-time">⏱ 3 min</span><div class="sec-line"></div></div>
    <div class="prose"><strong>Urbanizacija</strong> = proces porasta gradskog stanovništva i nastanka urbanog načina života.</div>
    <div class="tl">
      <div class="tl-item" style="animation-delay:.05s"><div class="tl-dot"></div><div class="tl-year">ANTIKA — SREDNJI VIJEK</div><div class="tl-name">Predindustrijski grad</div><div class="tl-desc">Počela na Kreti ~3500 g. pr. Kr. Weber: grad = <strong>„spoj tržnice i utvrde"</strong>. Buržoazija preuzima vlast od aristokracije. <em>„Gradski zrak oslobađa"</em> <span style="font-size:.85em;color:var(--t3)">(stari germanski pravni princip kojeg Weber citira u analizi preindustrijskog grada)</span></div><span class="tl-tag p-am">Weber · buržoazija · tržište</span></div>
      <div class="tl-item" style="animation-delay:.1s"><div class="tl-dot"></div><div class="tl-year">19. STOLJEĆE</div><div class="tl-name">Industrijski grad</div><div class="tl-desc">Kapitalistička produkcija + industrijalizacija. Zemlja ima tržišnu vrijednost. Castells: <strong>kolektivna potrošnja</strong> = država osigurava stanove, škole, zdravstvo.</div><span class="tl-tag p-v">Castells · kolektivna potrošnja</span></div>
      <div class="tl-item" style="animation-delay:.15s"><div class="tl-dot"></div><div class="tl-year">RANO 20. STOLJEĆE</div><div class="tl-name">Metropola + blasiranost</div><div class="tl-desc">Metropole gutaju okolna naselja. Simmel: <strong>blasiranost</strong> = presnažna nervna stimulacija → ravnodušnost. Wirth: <strong>anomija</strong> zbog slabe integracije.</div><span class="tl-tag p-ho">Simmel · Wirth · blasiranost</span></div>
      <div class="tl-item" style="animation-delay:.2s"><div class="tl-dot"></div><div class="tl-year">KASNI 20. ST.</div><div class="tl-name">Suburbanizacija + gentrifikacija</div><div class="tl-desc"><strong>Suburbanizacija</strong>: odlazak u predgradja. <strong>Megalopolis</strong> = neprekinuti niz naselja. <strong>Gentrifikacija</strong>: bogati se vraćaju u centar, istiskuju siromašne.</div><span class="tl-tag p-g">suburbanizacija · gentrifikacija</span></div>
      <div class="tl-item" style="animation-delay:.25s"><div class="tl-dot"></div><div class="tl-year">GLOBALNI GRAD</div><div class="tl-name">New York · London · Tokio</div><div class="tl-desc">Iznimno važna središta world economy, <strong>neovisna o nacionalnoj državi</strong>. Međusobno postaju sve sličniji. Ekstremno bogatstvo i siromaštvo supostoje.</div><span class="tl-tag p-b">globalni grad · world economy</span></div>
      <div class="tl-item" style="animation-delay:.3s"><div class="tl-dot"></div><div class="tl-year">POSTMODERNI GRAD</div><div class="tl-name">Simbolička ekonomija + dediferencijacija</div><div class="tl-desc">Nema podjele na industrijsku zonu i stanovanje. <strong>Simbolička ekonomija</strong> = imidž važniji od produkcije. Stil, estetika, raznolikost, fragmentacija.</div><span class="tl-tag p-cr">postmoderno · imidž · stil</span></div>
    </div>

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">09 · Wirth, Gans i Simmel o gradu</div><span class="read-time">⏱ 2 min</span><div class="sec-line"></div></div>
    <div class="sg">
      <div class="sc"><div class="sc-ico si-am">SIMMEL</div><div class="sc-name">Blasiranost (Simmel)</div><div class="sc-desc">Previše nervnih podražaja → ravnodušnost i selektivno primanje poticaja. Psihološki obrambeni mehanizam.</div></div>
      <div class="sc"><div class="sc-ico si-r">WIRTH</div><div class="sc-name">Anomija u gradu (Wirth)</div><div class="sc-desc">Površna poznanstva, ali tolerantniji. Slaba integracija i nestabilan poredak → anomija</div></div>
      <div class="sc"><div class="sc-ico si-g">GANS</div><div class="sc-name">Gans — 5 tipova stanara</div><div class="sc-desc">Kritizira Wirtha: kozmopoliti · neooženjeni/bez djece · etnički „seljaci" · deprivirani · uhvaćeni u zamku</div></div>
    </div>
    <div class="box-tip"><div class="bt-ico">💡</div><div class="bt-body"><div class="bt-title">Gans vs Wirth — ključna razlika</div><div class="bt-txt">Wirth: <strong>svi gradski stanovnici imaju anomiju</strong>. Gans: <strong>ne — ovisi tko si</strong>. Kozmopoliti i etnički „seljaci" nemaju anomiju. Wirthov pogled je pregeneraliziran — Gans nudi tipologiju.</div></div></div>

    
    <!-- SVG: Bell vs Castells -->
    <div class="av-canvas">
      <div class="av-title">&#128187; Bell (postindustrijsko) vs Castells (informacijsko) — klikni za detalje</div>
      <svg viewBox="0 0 680 130" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto">
        <g class="svg-hotspot" onclick="showSvgTt(event,&#x27;Bell — Postindustrijsko društvo&#x27;,&#x27;Daniel Bell (1973): nakon industrijskog dolazi POSTINDUSTRIJSKO drustvo. Karakteristike: dominacija USLUŽNE EKONOMIJE (uslge umjesto proizvodnje), TEORIJSKO ZNANJE kao glavni izvor inovacija, novi sloj profesionalaca i strucnjaka. Tipicno za SAD/Japan/EU od 1970-ih.&#x27;)">
          <rect x="20" y="15" width="305" height="100" rx="14" fill="rgba(124,92,191,.07)" stroke="rgba(124,92,191,.22)" stroke-width="1.5"/>
          <text x="172" y="40" text-anchor="middle" font-family="Outfit" font-size="11" fill="#9B59B6" font-weight="700">BELL — POSTINDUSTRIJSKO</text>
          <text x="172" y="58" text-anchor="middle" font-family="Lora" font-size="9.5" fill="#F0E0B0">Uslužna ekonomija</text>
          <text x="172" y="74" text-anchor="middle" font-family="Lora" font-size="9.5" fill="#F0E0B0">Teorijsko znanje = resurs</text>
          <text x="172" y="90" text-anchor="middle" font-family="Lora" font-size="9.5" fill="#F0E0B0">Strucnjaci dominiraju</text>
          <text x="172" y="108" text-anchor="middle" font-family="JetBrains Mono" font-size="8" fill="#5A4828">klikni &#8599;</text>
        </g>
        <text x="340" y="68" text-anchor="middle" font-family="Outfit" font-size="22" fill="#5A4828">VS</text>
        <g class="svg-hotspot" onclick="showSvgTt(event,&#x27;Castells — Informacijsko društvo&#x27;,&#x27;Manuel Castells (1996, &quot;The Network Society&quot;): predlaže da to nazovemo INFORMACIJSKIM drustvom. INFORMACIJA postaje glavni resurs (vrijednost ne dolazi iz materije, vec iz informacije). MREZE (network) postaju dominantna struktura organizacije — i ekonomske i drustvene. Internet ubrzava taj prelaz.&#x27;)">
          <rect x="355" y="15" width="305" height="100" rx="14" fill="rgba(41,128,185,.07)" stroke="rgba(41,128,185,.22)" stroke-width="1.5"/>
          <text x="507" y="40" text-anchor="middle" font-family="Outfit" font-size="11" fill="#2980B9" font-weight="700">CASTELLS — INFORMACIJSKO</text>
          <text x="507" y="58" text-anchor="middle" font-family="Lora" font-size="9.5" fill="#F0E0B0">Informacija = resurs</text>
          <text x="507" y="74" text-anchor="middle" font-family="Lora" font-size="9.5" fill="#F0E0B0">Mreže dominantna struktura</text>
          <text x="507" y="90" text-anchor="middle" font-family="Lora" font-size="9.5" fill="#F0E0B0">The Network Society</text>
          <text x="507" y="108" text-anchor="middle" font-family="JetBrains Mono" font-size="8" fill="#5A4828">klikni &#8599;</text>
        </g>
      </svg>
    </div>

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">10 · Sociologija prirode</div><span class="read-time">⏱ 1 min</span><div class="sec-line"></div></div>
    <div class="con">
      <div class="cr"><div class="ck">🌿 Predindustrijsko</div><div class="cv">Priroda = živa, brižna majka. Štuju je, ne iskorištavaju.</div></div>
      <div class="cr"><div class="ck">🏭 Modernost</div><div class="cv">Priroda = resurs za iskorištavanje. Industrija i ekspanzija.</div></div>
      <div class="cr"><div class="ck">🌍 Postmodernost</div><div class="cv">Briga za uništavanje, <strong>održivi razvoj</strong>. Duncan: ekosistem = fizičke + biološke + socijalne varijable.</div></div>
    </div>

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">11 · Kako ovo dolazi na maturi</div><span class="read-time">⏱ 3 min</span><div class="sec-line"></div></div>
    <div class="prose">Ova su pitanja iz <strong>NCVVO oglednog ispita</strong> i starih matura. Dolaze gotovo identično.</div>

    <div class="mat-ex">
      <div class="mat-ex-hd"><div class="mat-ex-title">📝 Primjer 1 — Višestruki izbor</div><div class="mat-ex-type">Tönnies · Gemeinschaft/Gesellschaft · 1 bod</div></div>
      <div class="mat-ex-body">
        <div class="mat-ex-q">Ferdinand Tönnies modernizaciju opisuje kao prijelaz iz Gemeinschafta u Gesellschaft. Koji je od navedenih pojmova karakteristika Gesellschafta?</div>
        <div class="mat-ex-opts">
          <div class="mat-ex-opt"><span class="opt-letter">A.</span> bliske osobne veze i tradicija</div>
          <div class="mat-ex-opt"><span class="opt-letter">B.</span> mehanička solidarnost</div>
          <div class="mat-ex-opt correct"><span class="opt-letter">C.</span> formalni ugovori i racionalni interesi ✓</div>
          <div class="mat-ex-opt"><span class="opt-letter">D.</span> visoki natalitet i mortalitet</div>
        </div>
        <button class="mat-ex-reveal" onclick="this.style.display='none';document.getElementById('mex1a').classList.add('show')">Prikaži analizu →</button>
        <div class="mat-ex-analysis" id="mex1a">
          <div class="mat-ex-analysis-title">Zašto je C točan?</div>
          <div class="mat-ex-analysis-txt"><strong>Gesellschaft</strong> = moderno, industrijsko: formalni ugovori, racionalni interesi, anonimnost, birokratske organizacije. A = Gemeinschaft. B = Durkheimov pojam. D = demografija, nema veze s Tönnies.</div>
        </div>
      </div>
    </div>

    <div class="mat-ex">
      <div class="mat-ex-hd"><div class="mat-ex-title">📝 Primjer 2 — Višestruki izbor</div><div class="mat-ex-type">Bell · Postindustrijsko · 1 bod</div></div>
      <div class="mat-ex-body">
        <div class="mat-ex-q">Daniel Bell u sedamdesetima uvodi pojam postindustrijskog društva. Što je njegova temeljna karakteristika?</div>
        <div class="mat-ex-opts">
          <div class="mat-ex-opt"><span class="opt-letter">A.</span> masovna industrijalizacija</div>
          <div class="mat-ex-opt"><span class="opt-letter">B.</span> visoki natalitet</div>
          <div class="mat-ex-opt correct"><span class="opt-letter">C.</span> dominacija uslužne ekonomije i znanja ✓</div>
          <div class="mat-ex-opt"><span class="opt-letter">D.</span> dominacija primarnog sektora</div>
        </div>
        <button class="mat-ex-reveal" onclick="this.style.display='none';document.getElementById('mex2a').classList.add('show')">Prikaži analizu →</button>
        <div class="mat-ex-analysis" id="mex2a">
          <div class="mat-ex-analysis-title">Zašto je C točan?</div>
          <div class="mat-ex-analysis-txt">Bellovo postindustrijsko: od <strong>produkcije dobara prema uslužnoj ekonomiji</strong>, teorijsko znanje kao izvor inovacija, stručnjaci i tehničari. A = industrijsko. D = predindustrijsko (primarni sektor = poljoprivreda).</div>
        </div>
      </div>
    </div>

    <div class="mat-ex">
      <div class="mat-ex-hd"><div class="mat-ex-title">📝 Primjer 3 — Kratki odgovor</div><div class="mat-ex-type">Urbanizacija · Gentrifikacija · 1 bod</div></div>
      <div class="mat-ex-body">
        <div class="mat-ex-q">Bogati stanovnici predgradja vraćaju se u središte grada, obnavljaju zgrade u kojima stanuju i mijenjaju izgled zapuštenih dijelova. Koji je to sociološki pojam?</div>
        <div style="font-family:var(--mono);font-size:11px;color:var(--amber-l);padding:8px 14px;background:var(--dim-am);border:1px solid var(--bd-am);border-radius:var(--r2);display:inline-block;margin-bottom:12px">Odgovor: gentrifikacija (urbano recikliranje)</div>
        <button class="mat-ex-reveal" onclick="this.style.display='none';document.getElementById('mex3a').classList.add('show')">Prikaži analizu →</button>
        <div class="mat-ex-analysis" id="mex3a">
          <div class="mat-ex-analysis-title">Kako prepoznati?</div>
          <div class="mat-ex-analysis-txt">Ključne riječi: <strong>„bogati se vraćaju"</strong>, <strong>„obnavljaju zapuštene"</strong>, <strong>„mijenjaju karakter"</strong> → uvijek gentrifikacija. Suprotno suburbanizaciji (bogati <em>odlaze</em> u predgradja). Problem: gentrifikacija istiskuje siromašne zbog rastućih stanarina.</div>
        </div>
      </div>
    </div>

    <div class="print-header"><h1>Maturiraj.hr — Sociologija S03</h1><p>Razvoj društava · Zapamti u 30 sekundi</p></div>
    <div class="box-20" id="zapamti-box">
      <div class="b20-lbl" style="display:flex;justify-content:space-between;align-items:center"><span>⚡ Zapamti u 30 sekundi</span><button class="print-btn no-print" onclick="printZapamti()">🖨 Isprintaj</button></div>
      <ul class="b20-list">
        <li class="b20-item"><span class="b20-dot"></span><strong>Gemeinschaft</strong> = zajednica (tradicija, bliske veze) · <strong>Gesellschaft</strong> = društvo (ugovori, anonimnost) → Tönnies</li>
        <li class="b20-item"><span class="b20-dot"></span><strong>Postindustrijsko</strong> = Daniel Bell (usluge + znanje) · <strong>Informacijsko</strong> = Castells (mreže)</li>
        <li class="b20-item"><span class="b20-dot"></span><strong>Fordizam</strong> = tekuća vrpca, masovna prod. · <strong>Tejlorizam</strong> = Taylor, mjerenje i individualizam</li>
        <li class="b20-item"><span class="b20-dot"></span><strong>Globalizacija</strong> = kompresija svijeta, TNK = djeluju u 2+ zemalja</li>
        <li class="b20-item"><span class="b20-dot"></span><strong>Demografska tranzicija</strong>: faza 1 (visoki oba) → 2 (visoki natalitet + pad mort.) → 3 (niski oba)</li>
        <li class="b20-item"><span class="b20-dot"></span><strong>Gentrifikacija</strong> = bogati se vraćaju u centar, obnavljaju zapuštene dijelove</li>
        <li class="b20-item"><span class="b20-dot"></span><strong>Suburbanizacija</strong> = odlazak u predgradja · <strong>Megalopolis</strong> = neprekinuti niz naselja</li>
        <li class="b20-item"><span class="b20-dot"></span><strong>Simmel</strong> = blasiranost u gradu · <strong>Wirth</strong> = anomija u gradu · <strong>Gans</strong> = 5 tipova</li>
              <li class="b20-item"><span class="b20-dot"></span><strong>Spencer</strong>: vojno drustvo (prisila, hijerarhija) vs industrijsko (dobrovoljna suradnja, decentralizacija)</li>
        <li class="b20-item"><span class="b20-dot"></span><strong>Demografska tranzicija</strong>: 4 faze — Hrvatska je u fazi 4 (implozija: pad populacije, starenje)</li>
      </ul>
    </div>

    <a href="/discere/sociologija" target="_blank" rel="noopener" class="discere-banner">
      <div class="discere-logo">D</div>
      <div class="discere-body"><div class="discere-tag">⭐ Discere</div><div class="discere-title">Maturalni zadaci o razvoju društava (2010.–2025.)</div><div class="discere-sub">Urbanizacija · globalizacija · modernizacija · demografija</div></div>
      <span class="discere-cta">Vježbaj →</span>
    </a>

    <div style="background:var(--card);border:1px solid var(--bd-am);border-radius:22px;padding:24px 28px;margin:26px 0;display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;position:relative;overflow:hidden">
      <div style="position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,var(--amber),var(--honey),transparent)"></div>
      <div><div style="font-family:var(--display);font-size:8px;color:var(--amber);letter-spacing:2.5px;text-transform:uppercase;margin-bottom:6px">→ Sljedeće poglavlje</div><div style="font-family:var(--serif);font-size:18px;font-weight:600;color:var(--t1);margin-bottom:4px">S04 · Kultura i devijantnost</div><div style="font-family:var(--serif);font-size:13px;color:var(--t2)">Kultura, subkultura, kontrakultura, devijantnost</div></div>
      <span style="padding:11px 24px;background:linear-gradient(135deg,var(--amber-d),var(--amber),var(--honey));color:#0C0A04;border-radius:var(--r2);font-family:var(--display);font-size:10px;font-weight:700;letter-spacing:1.5px;cursor:pointer;text-transform:uppercase">Nastavi →</span>
    </div>

    
    <div class="auth-box">
      <div class="auth-ico">🇭🇷</div>
      <div class="auth-body">
        <div class="auth-ttl">Usklađeno s NCVVO katalogom · Potpodručje 1.2: <em>Društvena struktura i promjena</em></div>
        <div class="auth-txt">Sadržaj ove skripte prati službeni <strong>Ispitni katalog za državnu maturu — Sociologija</strong> koji izdaje Nacionalni centar za vanjsko vrednovanje obrazovanja.</div>
        <div class="auth-links">
          <a href="https://www.ncvvo.hr/ispitni-katalozi-za-drzavnu-maturu-2026-2027/" target="_blank" rel="noopener noreferrer" class="auth-link" onclick="track('ext_link_click',{target:'ncvvo_katalozi'},'engagement')">Svi katalozi 2026/2027 →</a>
          <a href="https://www.ncvvo.hr/wp-content/uploads/2026/09/SOC-2027.pdf" target="_blank" rel="noopener noreferrer" class="auth-link" onclick="track('ext_link_click',{target:'ncvvo_soc_pdf'},'engagement')">Sociologija · PDF →</a>
        </div>
      </div>
    </div>
    <div class="nav-row"><a class="nb" href="#" onclick="history.back();return false">← S02</a><button class="nb primary" onclick="sw(1)">Perspektive →</button></div>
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

    

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">02 · Kako 3 perspektive gledaju razvoj društava</div><div class="sec-line"></div></div>
    <div class="prose">Sve 3 perspektive slažu se da se društva razvijaju, ali se <strong>radikalno razilaze</strong> u objašnjenju <em>zašto</em> i <em>kamo</em>.</div>

    <div style="overflow-x:auto;margin:14px 0" class="scroll-hint">
    <div class="cmp" style="grid-template-columns:minmax(100px,22%) 1fr 1fr 1fr;min-width:640px">
      <div class="cmp-cell cmp-hd">Aspekt</div>
      <div class="cmp-cell cmp-hd">⚙️ Funkcionalizam</div>
      <div class="cmp-cell cmp-hd">⚡ Konfliktna</div>
      <div class="cmp-cell cmp-hd">🎭 Interakcionizam</div>

      <div class="cmp-cell"><strong>Kako gledaju</strong></div>
      <div class="cmp-cell">Evolucija · strukturalna diferencijacija · prilagodba · sve više specijalizacije</div>
      <div class="cmp-cell">Razvoj = klasna borba · kapitalizam → socijalizam · dijalektika</div>
      <div class="cmp-cell">Značenja se mijenjaju · ljudi reinterpretiraju tradiciju · identiteti se restruktuiraju</div>

      <div class="cmp-cell"><strong>Ključni autori</strong></div>
      <div class="cmp-cell"><em>Parsons, Spencer, Durkheim (organska solidarnost)</em></div>
      <div class="cmp-cell"><em>Marx (dijalektički materijalizam), Engels</em></div>
      <div class="cmp-cell"><em>Weber (racionalizacija), Berger i Luckmann</em></div>
    </div>
    </div>

    <div class="box-tip"><div class="bt-ico">💡</div><div class="bt-body"><div class="bt-title">Maturski trick za prepoznavanje</div><div class="bt-txt"><strong>Funk:</strong> „evolucija", „diferencijacija", „prilagodba" → funkcionalizam.<br><strong>Konflikt:</strong> „dijalektika", „klasna borba", „revolucija" → Marxovski.<br><strong>Inter:</strong> „značenja se mijenjaju", „reinterpretacija" → interakcionizam.</div></div></div>

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">03 · Maturski primjer</div><div class="sec-line"></div></div>
    <div class="mat-ex">
      <div class="mat-ex-hd"><div class="mat-ex-title">📝 Primjer — prepoznaj perspektivu</div><div class="mat-ex-type">S03 perspektiva · 1 bod</div></div>
      <div class="mat-ex-body">
        <div class="mat-ex-q">„Društvo se razvija kroz podjelu rada koja postaje sve složenija — organska solidarnost zamjenjuje mehaničku." Koja perspektiva?</div>
        <button class="mat-ex-reveal" onclick="this.style.display='none';document.getElementById('persp-s03-mat').classList.add('show')">Prikaži odgovor →</button>
        <div class="mat-ex-analysis" id="persp-s03-mat"><div class="mat-ex-analysis-title">Odgovor:</div><div class="mat-ex-analysis-txt">Funkcionalizam (Durkheim). Strukturalna diferencijacija + mehanička→organska solidarnost su klasični funkcionalistički pojmovi.</div></div>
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
    <div class="scn-prog"><div class="scn-prog-fill" id="scn-prog-fill" style="width:0%"></div></div>
    <div class="prose">Na pravoj maturi dobiješ <strong>situaciju iz života</strong> i moraš prepoznati pojam. Evo 8 treninga:</div>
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
    <div class="discere-mini"><div style="width:24px;height:24px;border-radius:6px;background:linear-gradient(135deg,#DAA520,#f5d170);display:flex;align-items:center;justify-content:center;font-family:var(--display);font-size:12px;font-weight:900;color:#120900;flex-shrink:0">D</div><span><strong>Discere:</strong> Vježbaj s pravim maturalnim scenarijima</span><a href="/discere/sociologija" target="_blank" rel="noopener">Otvori →</a></div>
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
      <div class="drill-hd"><div class="drill-lvl">⚡ RAZVOJ DRUŠTAVA DRILL</div><div style="display:flex;gap:12px;align-items:center"><div class="drill-timer" id="drill-timer">0:00</div><span class="drill-wrong-badge" id="drill-wrong-badge" style="display:none">0 ✗</span><div class="drill-prog" id="drill-prog">1 / 14</div></div></div>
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
    <div class="mg-diff">
      <span class="mg-diff-lbl">Težina:</span>
      <button class="mg-diff-btn" id="md-4" onclick="setMatchDiff(4)">Lako (4)</button>
      <button class="mg-diff-btn active" id="md-6" onclick="setMatchDiff(6)">Srednje (6)</button>
      <button class="mg-diff-btn" id="md-8" onclick="setMatchDiff(8)">Teško (8)</button>
    </div>
    <div style="background:var(--card);border:1px solid var(--bdm);border-radius:var(--r4);overflow:hidden;margin:16px 0">
      <div style="padding:13px 18px;border-bottom:1px solid var(--bd);display:flex;align-items:center;justify-content:space-between"><div style="font-family:var(--display);font-size:9px;font-weight:600;letter-spacing:2px;color:var(--amber);text-transform:uppercase">🎯 Poveži — <span id="mg-count">6</span> parova</div><div style="display:flex;align-items:center;gap:8px"><span class="match-timer" id="match-timer">0:00</span><div style="font-family:var(--mono);font-size:10.5px;color:var(--amber-l);font-weight:700" id="mg-sc">0 / 6</div></div></div>
      <div style="padding:18px">
        <div class="mg-cols"><div><div style="font-family:var(--mono);font-size:9px;color:var(--t3);letter-spacing:1.5px;text-transform:uppercase;margin-bottom:8px;padding-bottom:6px;border-bottom:1px solid var(--bd)">Pojam</div><div id="mg-left"></div></div><div><div style="font-family:var(--mono);font-size:9px;color:var(--t3);letter-spacing:1.5px;text-transform:uppercase;margin-bottom:8px;padding-bottom:6px;border-bottom:1px solid var(--bd)">Definicija</div><div id="mg-right"></div></div></div>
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
      <button class="fc-btn" onclick="shuffleQuiz()">🔀 Promiješaj</button>
      <button class="fc-btn" onclick="restartQuiz()">🔄 Resetiraj</button>
    </div>
    <div style="background:var(--card);border:1px solid var(--bdm);border-radius:var(--r3);padding:14px 18px;margin-bottom:16px">
      <div style="font-family:var(--display);font-size:9px;font-weight:600;letter-spacing:2px;color:var(--amber);text-transform:uppercase;margin-bottom:10px;display:flex;justify-content:space-between;align-items:center"><span>📈 Povijest rezultata</span><span onclick="clearHistory()" style="font-family:var(--mono);font-size:9px;color:var(--t3);cursor:pointer;padding:2px 8px;border:1px solid var(--bd);border-radius:3px">Obriši</span></div>
      <div id="qh-body"><div style="font-family:var(--serif);font-size:12px;color:var(--t3);font-style:italic" id="qh-empty">Još nema rezultata — riješi kviz prvi put.</div></div>
    </div>
    <div class="quiz-prog-label"><span id="quiz-prog-txt">0 / 16 odgovoreno</span></div>
    <div class="quiz-prog-bar"><div class="quiz-prog-fill" id="quiz-prog-fill" style="width:0%"></div></div>
    <div id="quiz-container"></div>
    <div class="score-box" id="score"><div class="score-num" id="snum">0/0</div><div class="score-lbl" id="slbl2">Rezultat</div><div class="score-btns"><button class="nb primary" onclick="restartQuiz()">🔄 Ponovi</button><button class="nb" id="retry-btn" onclick="startRetry()" style="display:none">🎯 Ponovi pogrešne <span id="retry-count" style="font-size:9px;opacity:.7"></span></button></div></div>
    <div class="retry-banner" id="retry-banner"><div class="retry-banner-txt">Ponavljaš samo pogrešne odgovore (<span id="retry-count-banner">0</span>)</div></div>
    <div class="discere-mini"><div style="width:24px;height:24px;border-radius:6px;background:linear-gradient(135deg,#DAA520,#f5d170);display:flex;align-items:center;justify-content:center;font-family:var(--display);font-size:12px;font-weight:900;color:#120900;flex-shrink:0">D</div><span>Želiš više? <strong>Discere</strong> ima sve maturalne zadatke o razvoju društava.</span><a href="/discere/sociologija" target="_blank" rel="noopener">Otvori →</a></div>
    <div class="nav-row"><button class="nb" onclick="sw(5)">← Poveži</button><button class="nb primary" onclick="sw(7)">Checkpoint →</button></div>
  </div>

  <!-- ═══════ TAB 6 · CHECKPOINT ═══════ -->
  <div class="layer" id="l7">
    <div class="slbl">Checkpoint — označi što si svladao/la</div>
    <div class="cp-wrap">
      <div class="cp-hd"><div class="cp-title">✅ Kontrolna lista — S03</div><div style="display:flex;gap:8px;align-items:center"><button class="cp-reset" onclick="cpResetAll()">Resetiraj</button><div class="cp-pct" id="cp-pct">0%</div></div></div>
      <div class="cp-body">
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Znam razliku Gemeinschaft vs Gesellschaft (Tönnies)</div></div>
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Razumijem što je postindustrijsko društvo (Bell)</div></div>
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Znam razliku fordizma i tejlorizma</div></div>
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Razumijem globalizaciju i što su transnacionalne kompanije</div></div>
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Znam 4 faze demografske tranzicije</div></div>
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Razumijem gentrifikaciju, suburbanizaciju i megalopolis</div></div>
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Znam što Simmel, Wirth i Gans kažu o životu u gradu</div></div>
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Razumijem 4 pogleda na modernizaciju (Tönnies, Durkheim, Marx, Weber)</div></div>
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Znam 3 faze kapitalizma (obiteljski, menadžerski, institucionalni)</div></div>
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
      <div class="pojm" data-cat="promjene" data-ch="S12" data-search="demografska tranzicija 4 faze: (1) visoki oba (2) eksplozija — pad mortaliteta (3) pad nataliteta (4) niski oba + pad populacije (implozija). hrvatska = faza 4. natalitet mortalitet faze"><div class="pojm-head"><div class="pojm-word">Demografska tranzicija</div><span class="pojm-chip" title="Obrađeno u S12">S12</span></div><div class="pojm-def">4 faze: (1) visoki oba → (2) eksplozija (pad mortaliteta) → (3) pad nataliteta → (4) niski oba + pad populacije (implozija). <strong>Hrvatska = faza 4</strong>.</div></div>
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
        <div class="mat-ex-type">Područje 1 · Razvoj društava · 2+5 boda</div>
      </div>
      <div class="mat-ex-body">
        <div class="box-int" style="margin-bottom:14px">
          <div class="box-int-lbl">📄 Polazni tekst — pažljivo pročitaj</div>
          <div class="box-int-txt" style="font-style:italic">"Prema Danielu Bellu, postindustrijsko društvo temeljno se razlikuje od industrijskog. Dok industrija proizvodi dobra, postindustrijsko društvo proizvodi usluge i znanje. Teorijsko znanje postaje ključni resurs, a stručnjaci i tehničari nova vladajuća klasa. Istovremeno, Ferdinand Tönnies upozorava da modernizacija nosi i gubitak: tradicionale zajednice (Gemeinschaft) s bliskim osobnim vezama raspadaju se u formalno organizirana, anonimna društva (Gesellschaft). Sociolog može pitati: je li postindustrijsko društvo Tönniesov Gesellschaft u svom najrazvijenijim obliku?"</div>
        </div>
        <div class="box-tip" style="margin:10px 0"><div class="bt-ico">💡</div><div class="bt-body"><div class="bt-title">Kako riješiti skupni zadatak</div><div class="bt-txt">Čitaj tekst pažljivo — odgovori dolaze IZ TEKSTA ili kombinacijom teksta i znanja. Produženi odgovor (zadatak 5) = <strong>navedi + objasni</strong>. Sam naziv bez objašnjenja = 0 bodova za produženi.</div></div></div>
        <div class="mat-ex-q">Bell · Postindustrijsko + Tönnies · Pitanja uz polazni tekst:</div>
        <div style="margin:10px 0;font-family:var(--serif);font-size:13px;color:var(--t2)">
          <p style="margin:6px 0"><strong>1.</strong> Koji je ključni resurs postindustrijskog društva prema Bellu?</p>
          <p style="margin:6px 0"><strong>2.</strong> Koji pojam Tönnies koristi za tradicijsku zajednicu s bliskim osobnim vezama?</p>
          <p style="margin:6px 0"><strong>3.</strong> Kakva je razlika između Gesellschafta i Gemeinschafta u tipu međuljudskih veza?</p>
          <p style="margin:6px 0"><strong>4.</strong> Što razlikuje Bellovo postindustrijsko društvo od Castellsovog informacijskog društva?</p>
          <p style="margin:6px 0"><strong>5. (produženi — 2 boda)</strong> Na temelju teksta objasnite što autor misli pitanjem "je li postindustrijsko društvo Tönniesov Gesellschaft u najrazvijenijim obliku?" Navedite argument za i argument protiv. (2 boda)</p>
        </div>
        <button class="mat-ex-reveal" onclick="this.style.display='none';document.getElementById('skupni-s03-ans').classList.add('show')">Prikaži model odgovore →</button>
        <div class="mat-ex-analysis" id="skupni-s03-ans">
          <div class="mat-ex-analysis-title">Model odgovori:</div>
          <div class="mat-ex-analysis-txt">
            <p><strong>1.</strong> Teorijsko znanje (i usluge — ekonomija se temelji na uslugama i znanju, ne industrijskoj produkciji).</p>
            <p><strong>2.</strong> Gemeinschaft (zajednica).</p>
            <p><strong>3.</strong> Gemeinschaft = bliske, osobne, trajne veze temeljene na tradiciji, emocijama i zajedničkom identitetu. Gesellschaft = formalne, ugovorne, racionalne veze temeljene na interesu i anonimnosti.</p>
            <p><strong>4.</strong> Bell (1970-ih): fokus na uslužnoj ekonomiji i teorijskom znanju. Castells (1990-ih): fokus na mreži kao organizacijskoj formi i informaciji kao resursu — mrežno / informacijsko društvo. Castells predlaže "informacijsko" kao zamjenu za "postindustrijsko".</p>
            <p><strong>5 (produženi — 2 boda).</strong> Pitanje sugerira da postindustrijsko društvo maksimizira obilježja Gesellschafta: anonimnost, formalne ugovore, stručnu specijalizaciju, racionalne odnose. ZA: postindustrijsko jest formalizirano, profesionalizirano, anonimno (gradovi, uredi, mreže). PROTIV: postindustrijsko stvara i nove zajednice (online zajednice, hobbyisti, profesionalne mreže) — nije čisti Gesellschaft. Za 2 boda: (1) razumijevanje pitanja + (2) oba argumenta navedena.</p>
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
var LS_PREFIX='soc_s03_';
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

/* ══ SW — 7 tabs ══ */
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
  {text:'Marko dolazi iz malog sela gdje svi znaju jedni druge, pomažu si, a život se odvija prema tradiciji i nepisanim pravilima. Nakon studija seli u Zagreb gdje su odnosi formalni, anonimni i temeljeni na ugovorima.',q:'Koji sociološki pojam opisuje prijelaz koji je Marko doživio?',opts:['Demografska tranzicija','Gemeinschaft → Gesellschaft','Suburbanizacija','Gentrifikacija'],ok:1,fb:'Tönniesov prijelaz iz Gemeinschafta (zajednica, tradicija, bliske veze) u Gesellschaft (formalni ugovori, anonimnost). Ovo je jedna od najklasičnijih tema na maturi.'},
  {text:'Tvornica automobila zapošljava radnike na tekućoj vrpci. Svaki radnik cijeli dan obavlja jedan jedini zadatak — npr. samo stavlja vijke na određeno mjesto. Nema komunikacije s kolegama, nagrađuje ih se samo po količini rada.',q:'Koji model organizacije rada se opisuje?',opts:['Postfordizam','Humani odnosi','Fordizam + tejlorizam','Menadžerski kapitalizam'],ok:2,fb:'Fordizam (tekuća vrpca, masovna standardizirana produkcija) + tejlorizam (podjela na minimalne zadatke, nagrađivanje plaćom, individualizam, mjerenje). Obje karakteristike su prisutne.'},
  {text:'Gradska četvrt koja je nekada bila siromašna i zapuštena privukla je mlade bogataše. Renoviraju stare zgrade, otvaraju kafee i galerije. Stanarine su porasle toliko da su stari stanari prisiljeni iseliti.',q:'Koji sociološki pojam opisuje ovu pojavu?',opts:['Suburbanizacija','Urbanizacija','Gentrifikacija','Megalopolis'],ok:2,fb:'Gentrifikacija (urbano recikliranje) — bogati se vraćaju u centar, obnavljaju zapuštene dijelove, ali time istiskuju siromašne stanare koji ne mogu platiti nove visoke stanarine.'},
  {text:'Kompanija koja je počela kao obiteljski posao sad ima menadžere koji donose sve bitne odluke. Vlasnici — nasljednici osnivača — nemaju nikakav utjecaj na dnevno upravljanje.',q:'Koji se tip kapitalizma opisuje?',opts:['Obiteljski kapitalizam','Menadžerski kapitalizam','Institucionalni kapitalizam','Postfordizam'],ok:1,fb:'Menadžerski kapitalizam — menadžeri upravljaju i u odlučivanju potiskuju vlasnike. Interes tvrtke važniji je od interesa obitelji.'},
  {text:'Zemlja ima visoki natalitet i visoki mortalitet. Čak 40% djece ne doživi petu godinu. Populacija je relativno stabilna, ali životni vijek je kratak.',q:'U kojoj je fazi demografske tranzicije ta zemlja?',opts:['Faza 3 — niski natalitet i mortalitet','Faza 2 — visoki natalitet, pad mortaliteta','Faza 1 — visoki natalitet i mortalitet','Demografska eksplozija'],ok:2,fb:'Faza 1 demografske tranzicije — visoki natalitet i visoki mortalitet. Karakteristična za predindustrijska, nerazvijena društva. Populacija je relativno stabilna.'},
  {text:'Tvrtka koja proizvodi tenisice ima sjedište u Švicarskoj, design studio u Italiji, tvornice u Bangladešu (jeftina radna snaga) i marketing u New Yorku. Prihodi su veći od BDP-a nekih zemalja.',q:'Koji sociološki pojam ova tvrtka primjereno ilustrira?',opts:['Gentrifikacija','Metropolitanizacija','Transnacionalna korporacija','Postfordizam'],ok:2,fb:'Transnacionalna korporacija (TNK/multinacionalna kompanija) — djeluje u 2+ zemalja, maksimalno iskorištava komparativne prednosti (jeftinu radnu snagu u Bangladešu, dizajn u Italiji...).'},
  {text:'Daniel Bell tvrdi da se moderno društvo temeljito promijenilo od 1970-ih. Umjesto radnika u tvornicama, dominiraju stručnjaci, tehničari i intelektualci. Teorijsko znanje postaje glavni izvor inovacija.',q:'O kakvom tipu društva govori Bell?',opts:['Industrijskom','Gemeinschaft','Postindustrijskom','Informacijskom (Castells)'],ok:2,fb:'Postindustrijsko društvo (Daniel Bell) — dominacija uslužne ekonomije, teorijskog znanja i stručnjaka. Za razliku od toga, Castells predlaže da to nazovemo informacijskim društvom.'},
  {text:'Georg Simmel piše o životu u velegradu. Toliko je podražaja, buke i informacija svugdje da stanovnici moraju razviti poseban psihološki obrambeni mehanizam — postaju ravnodušni i indiferentni.',q:'Koji je Simmelov pojam za ovu pojavu?',opts:['Anomija','Gentrifikacija','Blasiranost','Suburbanizacija'],ok:2,fb:'Blasiranost (Georg Simmel) — grad donosi presnažnu nervnu stimulaciju, pa stanovnici moraju zauzeti stav ravnodušnosti, selektivno primati podražaje. Wirth je pak smatrao da blasiranost vodi anomiji.'},
  {text:'Profesor sociologije objasnjava razliku izmedju lovacko-skupljackih, agrarnih i industrijskih drustava. Spencer je analizirao slicnu evoluciju, ali on smatra da industrijsko drustvo ne pociva na prisilnoj nego DOBROVOLJNOJ suradnji slobodnih pojedinaca.',q:'Koji tip drustva, prema Spenceru, pociva na dobrovoljnoj suradnji?',opts:['Vojno drustvo','Industrijsko drustvo','Agrarno drustvo','Lovacko-skupljacko'],ok:1,fb:'Spencer: vojno drustvo (prisila, hijerarhija, centralizacija) vs INDUSTRIJSKO (dobrovoljna suradnja, decentralizacija, slobodni pojedinci, ugovori). Spencerova evolucijska teorija drustva.'},
  {text:'Hrvatska 2024.: nizak natalitet (1.4 djece po zeni), produzen zivotni vijek, demografsko starenje, masovna iseljavanja mladih u Njemacku i Irsku. Populacija pada svake godine.',q:'U kojoj je fazi demografske tranzicije Hrvatska?',opts:['Faza 1 — visoki natalitet i mortalitet','Faza 2 — visoki natalitet, pad mortaliteta','Faza 3 — niski natalitet i mortalitet','Faza 4 — demografska implozija'],ok:3,fb:'Hrvatska je u FAZI 4 demografske tranzicije — demografska implozija (jos manje radjanja od umiranja, populacija pada). Karakteristika razvijenih zemalja s niskim natalitetom i starenjem stanovnistva.'}
];
var scnIdx=0,scnInit=false,scnScore=0;
function initScenarios(){scnInit=true;scnIdx=0;scnScore=0;shuffle(SCENARIOS);showScenario();}
function showScenario(){
  if(scnIdx>=SCENARIOS.length){document.getElementById('scn-text').innerHTML='';document.getElementById('scn-q').textContent='';document.getElementById('scn-opts').innerHTML='';document.getElementById('scn-fb').className='sc-fb';document.getElementById('scn-fb').style.display='none';document.getElementById('scn-next').style.display='none';document.getElementById('scn-counter').textContent='Gotovo';var pct=Math.round(scnScore/SCENARIOS.length*100);var el=document.getElementById('scn-score');el.style.display='block';el.innerHTML='<div style="background:var(--dim-am);border:1px solid var(--bd-am);border-radius:var(--r3);padding:20px;text-align:center"><div style="font-family:var(--display);font-size:40px;font-weight:900;background:linear-gradient(135deg,var(--amber-l),var(--honey));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text">'+scnScore+'/'+SCENARIOS.length+'</div><div style="font-family:var(--serif);font-size:14px;color:var(--t2);margin-top:8px">'+(pct>=80?'Odlično! Pojmovi su ti jasni.':pct>=50?'Dobro — ponovi slabije teme.':'Vrati se na Gradivo.')+'</div><button class="fc-btn" onclick="scnScore=0;scnIdx=0;document.getElementById(\\'scn-score\\').style.display=\\'none\\';initScenarios()" style="margin-top:12px;padding:8px 20px">🔄 Ponovi</button></div>';if(pct===100)confetti();soundDone();markTab(2);return;}
  var s=SCENARIOS[scnIdx];document.getElementById('scn-text').textContent=s.text;document.getElementById('scn-q').textContent=s.q;var fb=document.getElementById('scn-fb');fb.className='sc-fb';fb.style.display='none';fb.textContent='';document.getElementById('scn-next').style.display='none';document.getElementById('scn-counter').textContent=(scnIdx+1)+' / '+SCENARIOS.length;updateScnProg(scnIdx,SCENARIOS.length);var el=document.getElementById('scn-score');if(el)el.style.display='none';
  var h='';s.opts.forEach(function(o,i){h+='<button class="sc-opt" onclick="scnAns('+i+','+s.ok+')">'+o+'</button>';});document.getElementById('scn-opts').innerHTML=h;
}
function scnAns(pick,ok){document.querySelectorAll('.sc-opt').forEach(function(b,i){b.classList.add('dis');if(i===ok)b.classList.add('ok');if(i===pick&&i!==ok)b.classList.add('ng');});var fb=document.getElementById('scn-fb');if(pick===ok){fb.className='sc-fb ok';fb.textContent='✓ Točno! '+SCENARIOS[scnIdx].fb;scnScore++;soundOk();}else{fb.className='sc-fb ng';fb.textContent='✗ '+SCENARIOS[scnIdx].fb;soundNg();}document.getElementById('scn-next').style.display='inline-block';}
function scnNext(){scnIdx++;showScenario();}

/* ══ FLASHCARDS ══ */
var FC_DATA=[
  {e:'🏘',term:'Gemeinschaft',def:'Zajednica — bliske osobne veze, tradicija, moralna solidarnost. Predindustrijsko, seosko društvo. (Tönnies)',author:'Ferdinand Tönnies'},
  {e:'🏙',term:'Gesellschaft',def:'Društvo — formalni ugovori, racionalni interesi, anonimnost, birokratske organizacije. Moderno, urbano. (Tönnies)',author:'Ferdinand Tönnies'},
  {e:'💡',term:'Postindustrijsko društvo',def:'Dominacija uslužne ekonomije i teorijskog znanja. Stručnjaci i tehničari zamjenjuju tvorničke radnike.',author:'Daniel Bell'},
  {e:'🌐',term:'Informacijsko društvo',def:'Castells: mreže i informacije kao temelj. Sva informacijska društva danas su kapitalistička — informacijski kapitalizam.',author:'Manuel Castells'},
  {e:'🔧',term:'Samoprogramirajući rad',def:'Radnik koji sam postiže višu razinu znanja jer vještine stalno zastarijevaju. Suprotno: generički rad (lako zamjenjiv).',author:'Manuel Castells'},
  {e:'🏭',term:'Fordizam',def:'Henry Ford: tekuća vrpca, masovna standardizirana produkcija, svaki radnik jedan mali zadatak stalno.',author:'Organizacija rada'},
  {e:'⏱',term:'Tejlorizam',def:'Taylor: znanstveno upravljanje — minimalni zadaci, mjerenje, selekcija, isključivo plaća kao motivator, individualizam.',author:'Organizacija rada'},
  {e:'🌍',term:'Globalizacija',def:'Proces u kojem čitav svijet postaje jednim sustavom — kompresija (sažimanje) svijeta.',author:'Sociologija promjene'},
  {e:'🏢',term:'Transnacionalna korporacija (TNK)',def:'Kompanija koja djeluje u 2+ zemalja, geografski fleksibilna, iskorištava komparativne prednosti.',author:'Globalizacija'},
  {e:'📉',term:'Demografska tranzicija',def:'4 faze: 1) visoki oba → 2) eksplozija (pad mort.) → 3) pad nataliteta → 4) niski oba + pad populacije (implozija). HR = faza 4.',author:'Demografija'},
  {e:'🏙',term:'Gentrifikacija',def:'Bogati se vraćaju u zapušteni centar, obnavljaju ga — ali istiskuju siromašne. Urbano recikliranje.',author:'Urbanizacija'},
  {e:'🏘',term:'Suburbanizacija',def:'Stanovništvo seli u predgradja zbog bolje kvalitete života. Suprotno: gentrifikacija.',author:'Urbanizacija'},
  {e:'😶',term:'Blasiranost (Simmel)',def:'Presnažna nervna stimulacija u gradu → stanovnici razvijaju ravnodušnost i selektivno primaju podražaje.',author:'Georg Simmel'},
  {e:'😵',term:'Anomija u gradu (Wirth)',def:'Slaba integracija i nestabilan poredak u gradu vode anomiji. Gans kritizira Wirtha: 5 tipova gradskih stanara.',author:'Louis Wirth / Herbert Gans'}
];
var fcKnew=0,fcDidnt=0,fcRated={},fcPool=[];
function fcRender(pool){var p=pool||FC_DATA;fcPool=p;fcRated={};fcKnew=0;fcDidnt=0;document.getElementById('fc-knew-n').textContent='0';document.getElementById('fc-didnt-n').textContent='0';document.getElementById('fc-remaining').textContent='/ '+p.length;document.getElementById('fc-done').classList.remove('show');var c=document.getElementById('fc-container');c.innerHTML='';p.forEach(function(f,i){c.innerHTML+='<div class="fc" id="fc-'+i+'" onclick="this.classList.toggle(\\'flipped\\')"><div class="fc-inner"><div class="fc-front"><div class="fc-emoji">'+f.e+'</div><div class="fc-term">'+f.term+'</div><div class="fc-hint">Klikni za odgovor</div></div><div class="fc-back"><div class="fc-def">'+f.def+'</div><div class="fc-author">'+f.author+'</div><div class="fc-rate-row"><button class="fc-rate knew" onclick="event.stopPropagation();fcRate('+i+',true)">✓ Znao/la</button><button class="fc-rate didnt" onclick="event.stopPropagation();fcRate('+i+',false)">✗ Ne znam</button></div></div></div></div>';});}
function fcRate(idx,knew){if(fcRated[idx]!==undefined)return;fcRated[idx]=knew;if(knew)fcKnew++;else fcDidnt++;document.getElementById('fc-knew-n').textContent=fcKnew;document.getElementById('fc-didnt-n').textContent=fcDidnt;var btns=document.querySelectorAll('#fc-'+idx+' .fc-rate');btns.forEach(function(b){b.classList.add('rated')});if(knew){document.getElementById('fc-'+idx).style.borderColor='rgba(39,174,96,.3)';soundOk();}else{document.getElementById('fc-'+idx).style.borderColor='rgba(192,57,43,.3)';soundNg();}if(fcKnew+fcDidnt>=fcPool.length){var pct=Math.round(fcKnew/fcPool.length*100);document.getElementById('fc-done-num').textContent=fcKnew+'/'+fcPool.length;document.getElementById('fc-done-txt').textContent=pct>=80?'Pojmovi su ti jasni!':pct>=50?'Ponovi neznane.':'Vrati se na gradivo.';document.getElementById('fc-done').classList.add('show');if(pct===100)confetti();soundDone();markTab(3);}}
function fcShuffle(){var p=FC_DATA.slice();shuffle(p);fcRender(p);}
function fcReset(){var u=[];fcPool.forEach(function(f,i){if(fcRated[i]===false)u.push(f)});if(u.length>0){shuffle(u);fcRender(u);}else fcRender(fcPool);}
function fcShowAll(){document.querySelectorAll('.fc').forEach(function(f){f.classList.add('flipped')});}
var fcInitDone=false;

/* ══ DRILL ══ */
var DRILL=[
  {q:"Gemeinschaft → Gesellschaft = prijelaz koji opisuje:",opts:["Durkheim","Marx","Tönnies","Weber"],ok:2,fb:"Tönnies: Gemeinschaft (zajednica/tradicija) → Gesellschaft (ugovori/anonimnost)."},
  {q:"Postindustrijsko društvo uvodi:",opts:["Marx","Weber","Tönnies","Daniel Bell"],ok:3,fb:"Daniel Bell (70-ih): uslužna ekonomija, znanje, stručnjaci."},
  {q:"Fordizam = ",opts:["Mjerenje rada","Tekuća vrpca, masovna produkcija","Postindustrijska org.","Humani odnosi"],ok:1,fb:"Ford: tekuća vrpca + masovna standardizirana produkcija."},
  {q:"Tejlorizam = ",opts:["Tekuća vrpca","Kolektivna potrošnja","Minimalni zadaci + plaća motivator","Gentrifikacija"],ok:2,fb:"Taylor: minimalni zadaci, mjerenje, individualizam, motivacija plaćom."},
  {q:"Globalizacija = ",opts:["Urbanizacija","Kompresija (sažimanje) svijeta","Gentrifikacija","Suburbanizacija"],ok:1,fb:"Čitav svijet postaje jednim sustavom — kompresija."},
  {q:"TNK = transnacionalna korporacija djeluje u:",opts:["Jednoj zemlji","2+ zemalja","Samo EU","Razvijenim zemljama"],ok:1,fb:"TNK djeluju u 2 ili više zemalja."},
  {q:"Demografska tranzicija — faza 2 znači:",opts:["Niski oba","Visoki natalitet + pad mortaliteta","Visoki oba","Populacijska implozija"],ok:1,fb:"Faza 2: visoki natalitet + nagli pad mortaliteta → populacijska eksplozija."},
  {q:"Gentrifikacija =",opts:["Odlazak u predgradja","Bogati se vraćaju u centar, obnavljaju","Globalni grad","Demografska tranzicija"],ok:1,fb:"Gentrifikacija = urbano recikliranje, ali istiskuje siromašne stanare."},
  {q:"Simmelova blasiranost =",opts:["Anomija","Ravnodušnost zbog previše podražaja","Gentrifikacija","Megalopolis"],ok:1,fb:"Presnažna nervna stimulacija → blasiranost (ravnodušnost)."},
  {q:"Castells predlaže da postindustrijsko preimenujem u:",opts:["Postmoderno","Globalno","Informacijsko","Menadžersko"],ok:2,fb:"Manuel Castells: informacijsko društvo (mreže, informacije)."},
  {q:"Menadžerski kapitalizam = ",opts:["Obitelji upravljaju","Korporacije su vlasnici dionica","Menadžeri upravljaju, gure vlasnike","Postfordizam"],ok:2,fb:"Menadžerski: menadžeri potiskuju vlasnike u odlučivanju."},
  {q:"Wirth smatra da je u gradu prisutna:",opts:["Blasiranost","Gentrifikacija","Anomija","Gemeinschaft"],ok:2,fb:"Louis Wirth: slaba integracija u gradu vodi anomiji."},
  {q:"Mehanička solidarnost (Durkheim) karakterizira:",opts:["Moderne, razvijene gradove","Postindustrijska društva","Predindustrijska, seoska društva","Globalnu ekonomiju"],ok:2,fb:"Mehanička solidarnost = sličnost, jak moral, malo podjele rada. Predindustrijska."},
  {q:"Kolektivna potrošnja (Castells) =",opts:["TNK praksa","Država osigurava stanove, škole, zdravstvo","Fordistička produkcija","Megalopolis"],ok:1,fb:"Castells: u industrijskim gradovima država kolektivno osigurava stanovanje i usluge."},
  {q:"Globalni grad je karakteriziran:",opts:["Jeftinom radnom snagom","Kontrolom nacionalne države","Važnošću u svjetskoj ekonomiji","Niskim životnim standardom"],ok:2,fb:"Globalni grad = središte world economy, uglavnom neovisno o nacionalnoj državi."}
,
  {q:"Spencer — industrijsko drustvo =",opts:["Prisila i hijerarhija","Dobrovoljna suradnja, decentralizacija","Tradicija","Robovlasnistvo"],ok:1,fb:"Spencer: industrijsko drustvo = dobrovoljna suradnja slobodnih pojedinaca, decentralizacija, ugovorni odnosi. Suprotno vojnom drustvu (prisila, hijerarhija)."},
  {q:"Castells — informacijsko drustvo =",opts:["Bell ga je tako nazvao","Drustvo gdje je informacija glavni resurs","Drustvo bez ekonomske aktivnosti","Postapokalipticno drustvo"],ok:1,fb:"Manuel Castells: INFORMACIJSKO drustvo — informacija postaje glavni resurs, mreze postaju dominantna struktura. Proširenje Bellove teorije postindustrijskog drustva."},
  {q:"Demografska tranzicija — faza 4 =",opts:["Visoki natalitet i mortalitet","Eksplozija stanovnistva","Niski natalitet, niski mortalitet, pad populacije","Stagnacija"],ok:2,fb:"Faza 4 (demografska implozija): niski natalitet (manje od 2.1 djece), niski mortalitet, starenje stanovnistva, pad populacije. Hrvatska, Italija, Njemacka, Japan."}
];
var DRILL_MASTER=DRILL.slice();var di=0,dScore=0,dTotal=DRILL.length,dTimerInt=null,dSeconds=0,drillWrongQ=[];
function drillInit(){di=0;dScore=0;dSeconds=0;drillWrongQ=[];DRILL=DRILL_MASTER.slice();dTotal=DRILL.length;document.getElementById('drill-retry-wrong').style.display='none';updateDrillWrongBadge();shuffle(DRILL);clearInterval(dTimerInt);dTimerInt=setInterval(function(){dSeconds++;var m=Math.floor(dSeconds/60);var s=dSeconds%60;document.getElementById('drill-timer').textContent=m+':'+(s<10?'0':'')+s},1000);loadDrillBest();drillShow();}
function drillShow(){if(di>=dTotal){clearInterval(dTimerInt);document.getElementById('drill-q').innerHTML='<span style="color:var(--amber-l)">Završeno! '+dScore+'/'+dTotal+' za '+document.getElementById('drill-timer').textContent+'</span>';document.getElementById('drill-opts').innerHTML='';document.getElementById('drill-fb').textContent='';document.getElementById('drill-next').style.display='none';saveDrillBest();markTab(4);if(drillWrongQ.length>0)document.getElementById('drill-retry-wrong').style.display='block';soundDone();return;}var d=DRILL[di];document.getElementById('drill-q').textContent=d.q;document.getElementById('drill-fb').textContent='';document.getElementById('drill-fb').className='drill-fb';document.getElementById('drill-next').style.display='none';document.getElementById('drill-prog').textContent=(di+1)+'/'+dTotal;document.getElementById('drill-fill').style.width=Math.round(di/dTotal*100)+'%';var h='';d.opts.forEach(function(o,i){h+='<button class="drill-opt" onclick="drillAns('+i+','+d.ok+')">'+o+'</button>';});document.getElementById('drill-opts').innerHTML=h;}
function drillAns(pick,ok){var btns=document.querySelectorAll('.drill-opt');btns.forEach(function(b,i){b.classList.add('dis');if(i===ok)b.classList.add('ok');if(i===pick&&i!==ok)b.classList.add('ng');});var fb=document.getElementById('drill-fb');if(pick===ok){dScore++;fb.textContent='✓ '+DRILL[di].fb;fb.className='drill-fb ok';soundOk();}else{fb.textContent='✗ '+DRILL[di].fb;fb.className='drill-fb ng';soundNg();drillWrongQ.push(DRILL[di]);updateDrillWrongBadge();}document.getElementById('drill-next').style.display='inline-block';}
function drillNext(){di++;drillShow();}

/* ══ MATCH GAME ══ */
var PAIRS=[
  {id:'m1',left:'Gemeinschaft',right:'Bliske veze, tradicija, zajednica'},
  {id:'m2',left:'Gesellschaft',right:'Formalni ugovori, anonimnost, grad'},
  {id:'m3',left:'Daniel Bell',right:'Postindustrijsko društvo (usluge + znanje)'},
  {id:'m4',left:'Manuel Castells',right:'Informacijsko društvo i samoprogramirajući rad'},
  {id:'m5',left:'Fordizam',right:'Tekuća vrpca, masovna standardizirana produkcija'},
  {id:'m6',left:'Gentrifikacija',right:'Bogati obnavljaju centar, istiskuju siromašne'},
  {id:'m7',left:'Demografska tranzicija 2. faza',right:'Visoki natalitet + nagli pad mortaliteta'},
  {id:'m8',left:'Blasiranost (Simmel)',right:'Ravnodušnost zbog previše gradskih podražaja'}
];
var mSel=null,mMatched=0,mTotal=6,matchDiff=6;
function matchInit(){mSel=null;mMatched=0;var usePairs=PAIRS.slice(0,matchDiff);mTotal=usePairs.length;document.getElementById('mg-sc').textContent='0 / '+mTotal;var cnt=document.getElementById('mg-count');if(cnt)cnt.textContent=mTotal;document.getElementById('mg-fb').textContent='Klikni pojam, pa definiciju.';document.getElementById('mg-reset').style.display='none';var left=usePairs.map(function(p){return{id:p.id,text:p.left}});var right=usePairs.map(function(p){return{id:p.id,text:p.right}});shuffle(left);shuffle(right);var lh='',rh='';left.forEach(function(l){lh+='<button class="match-btn" data-pair="'+l.id+'" data-side="L" onclick="matchClick(this)">'+l.text+'</button>';});right.forEach(function(r){rh+='<button class="match-btn" data-pair="'+r.id+'" data-side="R" onclick="matchClick(this)">'+r.text+'</button>';});document.getElementById('mg-left').innerHTML=lh;document.getElementById('mg-right').innerHTML=rh;matchTimerStart();}
function matchClick(el){if(el.classList.contains('matched'))return;if(!mSel){el.classList.add('sel');mSel=el;return;}if(el.dataset.side===mSel.dataset.side){mSel.classList.remove('sel');el.classList.add('sel');mSel=el;return;}if(el.dataset.pair===mSel.dataset.pair){el.classList.add('matched');mSel.classList.remove('sel');mSel.classList.add('matched');mMatched++;soundOk();document.getElementById('mg-sc').textContent=mMatched+' / '+mTotal;document.getElementById('mg-fb').textContent='✓ '+mMatched+'/'+mTotal;if(mMatched===mTotal){document.getElementById('mg-fb').textContent='🎉 Sve spojeno!';document.getElementById('mg-reset').style.display='block';matchTimerStop();markTab(5);soundDone();confetti();}mSel=null;}else{el.classList.add('wrong');mSel.classList.add('wrong');soundNg();document.getElementById('mg-fb').textContent='✗ Pokušaj ponovo';var a=el,b=mSel;setTimeout(function(){a.classList.remove('wrong');b.classList.remove('sel','wrong');},600);mSel=null;}}
function matchReset(){matchInit();}
function setMatchDiff(n){matchDiff=n;document.querySelectorAll('.mg-diff-btn').forEach(function(b){b.classList.remove('active')});var btn=document.getElementById('md-'+n);if(btn)btn.classList.add('active');matchInit();}

/* ══ QUIZ ══ */
var ALL_Q=[
  {id:'q1',meta:'Modernizacija · Tönnies',text:'Ferdinand Tönnies modernizaciju opisuje kao prijelaz iz Gemeinschafta u Gesellschaft. Što karakterizira Gesellschaft?',opts:[{t:'Bliske osobne veze i tradicija',ok:false},{t:'Mehanička solidarnost',ok:false},{t:'Formalni ugovori i racionalni interesi',ok:true},{t:'Visoki natalitet i mortalitet',ok:false}],c:'✓ Gesellschaft = moderno, urbano društvo: formalni ugovori, racionalni interesi, anonimnost, birokratske organizacije. Suprotno: Gemeinschaft = zajednica, tradicija, bliske veze.',w:'✗ Gesellschaft = formalni ugovori, racionalni interesi. Gemeinschaft je ono s bliskim vezama i tradicijom.'},
  {id:'q2',meta:'Bell · Postindustrijsko',text:'Koji je sociolog uveo pojam postindustrijskog društva?',opts:[{t:'Manuel Castells',ok:false},{t:'Daniel Bell',ok:true},{t:'Ferdinand Tönnies',ok:false},{t:'Frederick Taylor',ok:false}],c:'✓ Daniel Bell (70-ih): postindustrijsko društvo = dominacija uslužne ekonomije, teorijsko znanje kao izvor inovacija, sve veći značaj stručnjaka i tehničara. Castells ga preimenovuje u informacijsko.',w:'✗ Daniel Bell. Castells predlaže preime informacijsko, Taylor je fordizam/tejlorizam, Tönnies je Gemeinschaft/Gesellschaft.'},
  {id:'q3',meta:'Fordizam · Organizacija rada',text:'Henry Ford uvodi organizaciju rada na tekućoj vrpci. Što je temeljna karakteristika fordizma?',opts:[{t:'Mjerenje i minimalni zadaci (tejlorizam)',ok:false},{t:'Masovna produkcija standardiziranih proizvoda',ok:true},{t:'Kvaliteta i raznolikost (postfordizam)',ok:false},{t:'Humani odnosi i grupna dinamika',ok:false}],c:'✓ Fordizam = tekuća vrpca + masovna produkcija standardiziranih proizvoda za masovno tržište. Svaki radnik jedan mali zadatak neprestano.',w:'✗ Fordizam = tekuća vrpca, masovna standardizirana produkcija. Tejlorizam je minimalni zadaci i mjerenje (česta zabuna!).'},
  {id:'q4',meta:'Globalizacija · TNK',text:'Transnacionalna korporacija (TNK) djeluje u:',opts:[{t:'Samo jednoj zemlji',ok:false},{t:'Dvije ili više zemalja',ok:true},{t:'Isključivo razvijenim državama',ok:false},{t:'Globalnim gradovima',ok:false}],c:'✓ TNK = kompanija koja djeluje u 2 ili više zemalja, geografski fleksibilna, iskorištava komparativne prednosti (jeftina rad. snaga, porezni zakoni...).',w:'✗ TNK = 2 ili više zemalja. Ne mora biti samo u razvijenim — tvornice su upravo u nerazvijenim (niže plaće).'},
  {id:'q5',meta:'Demografija · Tranzicija',text:'Demografska tranzicija u 2. fazi označava:',opts:[{t:'Niski natalitet i mortalitet',ok:false},{t:'Visoki natalitet i visoki mortalitet',ok:false},{t:'Visoki natalitet i nagli pad mortaliteta',ok:true},{t:'Populacijska implozija',ok:false}],c:'✓ Faza 2: visoki natalitet ostaje (djeca su i dalje radna snaga) + nagli pad mortaliteta (medicina, higijena) → populacijska eksplozija! Karakteristična za rano 19. st. u Europi.',w:'✗ Faza 2 = visoki natalitet + nagli pad mortaliteta = populacijska eksplozija. Niski oba = faza 3 (razvijene zemlje danas).'},
  {id:'q6',meta:'Urbanizacija · Gentrifikacija',text:'Gentrifikacija označava:',opts:[{t:'Odlazak bogatih u predgradja',ok:false},{t:'Povratak bogatih u centar i obnovu zapuštenih dijelova',ok:true},{t:'Neprekinuti niz metropola',ok:false},{t:'Stanje blasiranosti u gradu',ok:false}],c:'✓ Gentrifikacija (urbano recikliranje) = bogati se vraćaju u zapušteni centar, renoviraju, ali time DIŽU stanarine i istiskuju siromašne stanare. Suprotno od suburbanizacije.',w:'✗ Gentrifikacija = bogati se vraćaju u centar i obnavljaju. Odlazak u predgradja = suburbanizacija.'},
  {id:'q7',meta:'Simmel · Urbanizacija',text:'Georg Simmel smatra da stanovnici velegrada razvijaju blasiranost. Što to znači?',opts:[{t:'Osjećaj zajedništva i solidarnosti',ok:false},{t:'Ravnodušnost zbog previše nervnih podražaja',ok:true},{t:'Anonymnost i anomija (Wirth)',ok:false},{t:'Gentrifikacijski proces',ok:false}],c:'✓ Blasiranost (Simmel) = presnažna nervna stimulacija u gradu → stanovnici MORAJU zauzeti stav ravnodušnosti i selektivno primati podražaje. Psihološki obrambeni mehanizam.',w:'✗ Blasiranost (Simmel) = ravnodušnost zbog previše podražaja. Anomija je Wirthov pojam za slabu integraciju u gradu.'},
  {id:'q8',meta:'Castells · Informacijsko',text:'Manuel Castells predlaže da umjesto postindustrijskog koristimo naziv:',opts:[{t:'Postmoderno',ok:false},{t:'Postkapitalističko',ok:false},{t:'Informacijsko društvo',ok:true},{t:'Gesellschaft',ok:false}],c:'✓ Castells smatra da je naziv postindustrijsko neprecizan. Predlaže informacijsko društvo — mreže i informacije su temelj. Razlikuje i dva tipa rada: generički (zamjenjiv) i samoprogramirajući.',w:'✗ Informacijsko društvo (Castells). Ne postmoderno (to je Baudrillard, Lyotard...) niti Gesellschaft (Tönnies).'},
  {id:'q9',meta:'Kapitalizam · Faze',text:'U menadžerskom kapitalizmu:',opts:[{t:'Obitelji upravljaju tvrtkama',ok:false},{t:'Korporacije posjeduju dionice',ok:false},{t:'Menadžeri potiskuju vlasnike u odlučivanju',ok:true},{t:'Radnici biraju upravu',ok:false}],c:'✓ Menadžerski kapitalizam = menadžeri upravljaju i u odlučivanju potiskuju vlasnike. Interes tvrtke postaje važniji od interesa obitelji vlasnika.',w:'✗ Menadžerski = menadžeri potiskuju vlasnike. Obiteljski = obitelji upravljaju. Institucionalni = korporacije posjeduju dionice.'},
  {id:'q10',meta:'Urbanizacija · Wirth',text:'Louis Wirth u djelu „Urbanizam kao način života" tvrdi da je u gradu prisutna:',opts:[{t:'Gemeinschaft i zajedništvo',ok:false},{t:'Blasiranost (Simmel)',ok:false},{t:'Anomija zbog slabe integracije',ok:true},{t:'Jaka organska solidarnost',ok:false}],c:'✓ Wirth: stanovnici su međusobno udaljeni, površna poznanstva, ali tolerantniji prema razlikama. Slaba integracija i nestabilan poredak → anomija. Gans kritizira ovaj generalizirajući pogled.',w:'✗ Wirth: anomija zbog slabe integracije. Blasiranost je Simmel, Gemeinschaft je Tönnies, jaka solidarnost je suprotno od onoga što Wirth opisuje.'},
  {id:'q11',meta:'Modernizacija · Weber',text:'Kako Max Weber opisuje modernizaciju?',opts:[{t:'Prijelaz iz Gemeinschafta u Gesellschaft',ok:false},{t:'Slabljenje tradicije i jačanje racionalnosti + birokratizacija',ok:true},{t:'Nastanak kapitalizma i klasne borbe',ok:false},{t:'Razvoj mehaničke solidarnosti',ok:false}],c:'✓ Weber: modernizacija = slabljenje tradicije, jačanje racionalnosti kao pogleda na svijet. Birokratizacija postaje opća značajka. Protestantska etika (duhovni motiv) + kapitalizam.',w:'✗ Weber = racionalnost + birokratizacija. Gemeinschaft→Gesellschaft je Tönnies. Kapitalizam + klasna borba je Marx. Mehanička solidarnost je Durkheim.'},
  {id:'q12',meta:'Gradovi · Globalni grad',text:'Koji od navedenih pojmova opisuje grad koji je važno središte svjetskog gospodarstva, neovisno o nacionalnoj državi?',opts:[{t:'Metropola',ok:false},{t:'Megalopolis',ok:false},{t:'Globalni grad',ok:true},{t:'Gentrifikacijska zona',ok:false}],c:'✓ Globalni grad = iznimno važna središta svjetskog gospodarstva, uglavnom nisu pod kontrolom svojih država (New York, London, Tokio). Unatoč različitim kulturama, medjusobno postaju sve sličniji.',w:'✗ Globalni grad. Metropola = grad koji guta okolna naselja. Megalopolis = neprekinuti niz naselja. Globalni grad = središte world economy.'}
,
  {id:'q13',meta:'Spencer · Tipovi društava',text:'Herbert Spencer razlikuje vojno i industrijsko društvo. Sto je glavna karakteristika INDUSTRIJSKOG društva?',opts:[{t:'Prisilna suradnja i hijerarhija',ok:false},{t:'Dobrovoljna suradnja, decentralizacija, ugovorni odnosi',ok:true},{t:'Robovlasnistvo i feudalizam',ok:false},{t:'Komunizam i centralno planiranje',ok:false}],c:'Spencer: vojno drustvo (prisilna suradnja, hijerarhija, centralizacija) vs INDUSTRIJSKO (dobrovoljna suradnja, decentralizacija, slobodni pojedinci, ugovorni odnosi). Spencerova evolucijska teorija drustva.',w:'Industrijsko (Spencer) = DOBROVOLJNA suradnja. Vojno = prisilna. Ne mijesati s Marxovim klasnim pristupom.'},
  {id:'q14',meta:'Bell vs Castells',text:'Daniel Bell je svoje teoretsko drustvo postindustrijskim. Manuel Castells predlozi alternativni naziv. Koji?',opts:[{t:'Postmoderno drustvo',ok:false},{t:'Globalno drustvo',ok:false},{t:'Informacijsko drustvo',ok:true},{t:'Drustvo rizika',ok:false}],c:'Castells: INFORMACIJSKO drustvo. Smatra da je informacija glavni resurs, a mreze (network society) dominantna struktura. Castells nadilazi Bellovu postindustrijsku teoriju.',w:'Castells = INFORMACIJSKO. Bell = postindustrijsko. Beck = drustvo rizika.'},
  {id:'q15',meta:'Demografska tranzicija',text:'Hrvatska ima nizak natalitet (1.4), produzen zivotni vijek i pad populacije. U kojoj je fazi demografske tranzicije?',opts:[{t:'Faza 1 — visoki natalitet i mortalitet',ok:false},{t:'Faza 2 — visoki natalitet, pad mortaliteta',ok:false},{t:'Faza 3 — niski natalitet i mortalitet',ok:false},{t:'Faza 4 — demografska implozija',ok:true}],c:'Faza 4 (demografska implozija): natalitet ispod razine reprodukcije (2.1), starenje stanovnistva, pad populacije. Karakteristika razvijenih zapadnih zemalja — Hrvatska, Njemacka, Italija, Japan.',w:'Pad populacije = faza 4 (implozija). Faza 3 = stabilizacija. Faza 2 = eksplozija (jos uvijek visok natalitet, ali pao mortalitet).'},
  {id:'q16',meta:'Wirth · Urbanizam',text:'Sto je prema Louisu Wirthu &quot;urbanizam kao nacin zivota&quot;?',opts:[{t:'Bogati gradski stil zivota',ok:false},{t:'Karakteristike grada — velika gustoća, anonimnost, površne veze',ok:true},{t:'Poljoprivredna tradicija u predgradju',ok:false},{t:'Preseljenje iz grada u selo',ok:false}],c:'Wirth: urbanizam kao način zivota — grad ima 3 obiljezja: VELIČINA (puno ljudi), GUSTOĆA (puno na malom prostoru), HETEROGENOST (raznolikost). Posljedice: anonimnost, površne veze, anomija.',w:'Wirth: urbanizam = NACIN ZIVOTA s anonimnoscu i povrsnim vezama. Nije bogatstvo ni stil.'}
];
var answered={},correct=0,total=ALL_Q.length,quizRendered=false,wrongIds=[],retryMode=false,retryPool=[];
function renderQuiz(pool){var qs=pool||ALL_Q;if(!pool){answered={};correct=0;wrongIds=[];}var c=document.getElementById('quiz-container');c.innerHTML='';qs.forEach(function(q){var oh=q.opts.map(function(o,oi){return '<button class="qo" onclick="qa(\\''+q.id+'\\','+oi+','+o.ok+',\\''+q.id+'e\\')"><span class="qo-num">'+['A','B','C','D'][oi]+'</span>'+o.t+'</button>';}).join('');c.innerHTML+='<div class="qb" id="qb-'+q.id+'"><div class="qm">'+q.meta+'</div><div class="qq">'+q.text+'</div><div class="qb-opts">'+oh+'</div><div class="qe" id="'+q.id+'e"></div></div>';});}
function qa(qid,idx,ok,eid){if(answered[qid]!==undefined)return;var pool=retryMode?retryPool:ALL_Q;answered[qid]=ok;if(ok){correct++;soundOk();}else{soundNg();wrongIds.push(qid);}var qd=pool.find(function(q){return q.id===qid});document.querySelectorAll('#qb-'+qid+' .qo').forEach(function(o,i){o.classList.add('dis');if(i===idx)o.classList.add(ok?'ok':'ng');if(!ok&&qd.opts[i].ok)o.classList.add('ok')});var e=document.getElementById(eid);e.innerHTML='<div class="'+(ok?'qe-ok':'qe-no')+'">'+(ok?qd.c:qd.w)+'</div>';e.classList.add('show');var done=Object.keys(answered).length;var curTotal=pool.length;var pct=Math.round(done/curTotal*100);document.getElementById('quiz-prog-fill').style.width=pct+'%';document.getElementById('quiz-prog-txt').textContent=done+' / '+curTotal+' odgovoreno';var next=pool.slice(pool.indexOf(qd)+1).find(function(q){return answered[q.id]===undefined});if(next)setTimeout(function(){document.getElementById('qb-'+next.id).scrollIntoView({behavior:'smooth',block:'center'})},300);if(done===curTotal){var p=Math.round(correct/curTotal*100);document.getElementById('snum').textContent=correct+'/'+curTotal;document.getElementById('slbl2').textContent=p>=80?'Odlično! Razvoj društava ti je jasan!':p>=60?'Dobro — ponovi slabije teme.':'Vrati se na Gradivo.';document.getElementById('score').classList.add('show');if(p===100)confetti();soundDone();markTab(6);saveHistory(correct,curTotal);loadHistory();if(!retryMode&&wrongIds.length>0)document.getElementById('retry-btn').style.display='inline-flex';if(retryMode)retryMode=false;}}
function restartQuiz(){answered={};correct=0;wrongIds=[];retryMode=false;retryPool=[];document.getElementById('score').classList.remove('show');document.getElementById('retry-btn').style.display='none';var rb=document.getElementById('retry-banner');if(rb)rb.classList.remove('show');document.getElementById('quiz-prog-fill').style.width='0%';document.getElementById('quiz-prog-txt').textContent='0 / '+total+' odgovoreno';renderQuiz();window.scrollTo({top:document.getElementById('quiz-container').offsetTop-80,behavior:'smooth'});}
function startRetry(){retryPool=ALL_Q.filter(function(q){return wrongIds.indexOf(q.id)>=0});if(!retryPool.length)return;retryMode=true;answered={};correct=0;wrongIds=[];document.getElementById('score').classList.remove('show');document.getElementById('retry-btn').style.display='none';var rb=document.getElementById('retry-banner');if(rb){rb.classList.add('show');var rct=document.getElementById('retry-count-banner');if(rct)rct.textContent=retryPool.length;}document.getElementById('quiz-prog-fill').style.width='0%';document.getElementById('quiz-prog-txt').textContent='0 / '+retryPool.length+' odgovoreno';renderQuiz(retryPool);window.scrollTo({top:document.getElementById('quiz-container').offsetTop-80,behavior:'smooth'});}
function shuffleQuiz(){shuffle(ALL_Q);restartQuiz();}

/* ══ SCORE HISTORY ══ */
function saveHistory(c,t){var h=lsLoad('soc_s03_history',[]);var now=new Date();h.unshift({date:now.getDate()+'.'+(now.getMonth()+1)+'. '+now.getHours()+':'+String(now.getMinutes()).padStart(2,'0'),score:c,total:t,pct:Math.round(c/t*100)});if(h.length>5)h=h.slice(0,5);lsSave('soc_s03_history',h);}
function loadHistory(){var h=lsLoad('soc_s03_history',[]);var body=document.getElementById('qh-body');var empty=document.getElementById('qh-empty');if(!h||!h.length){if(empty)empty.style.display='block';return;}if(empty)empty.style.display='none';var html='';h.forEach(function(r){var cls=r.pct>=80?'great':r.pct>=60?'good':'poor';html+='<div class="qh-row"><span class="qh-date">'+r.date+'</span><div class="qh-bar-wrap"><div class="qh-bar '+cls+'" style="width:'+r.pct+'%"></div></div><span class="qh-pct '+cls+'">'+r.score+'/'+r.total+'</span></div>';});body.innerHTML=html;}
function clearHistory(){try{localStorage.removeItem('soc_s03_history')}catch(e){}document.getElementById('qh-body').innerHTML='<div style="font-family:var(--serif);font-size:12px;color:var(--t3);font-style:italic" id="qh-empty">Još nema rezultata.</div>';}

/* ══ CHECKPOINT ══ */
function cpToggle(el){el.classList.toggle('done');saveCheckpoints();updateCpUI();}
function updateCpUI(){var done=document.querySelectorAll('.cp-item.done').length;var tot=document.querySelectorAll('.cp-item').length;var pct=Math.round(done/tot*100);document.getElementById('cp-pct').textContent=pct+'%';document.getElementById('cp-footer-txt').textContent=done+' / '+tot+' završeno';document.getElementById('cp-bar-fill').style.width=pct+'%';if(pct>=100)markTab(7);updateCombinedProgress();}
function saveCheckpoints(){var states=[];document.querySelectorAll('.cp-item').forEach(function(el){states.push(el.classList.contains('done'));});lsSave('soc_s03_cp',states);}
function loadCheckpoints(){var states=lsLoad('soc_s03_cp',[]);if(!states.length)return;document.querySelectorAll('.cp-item').forEach(function(el,i){if(states[i])el.classList.add('done');else el.classList.remove('done');});updateCpUI();}
function cpResetAll(){document.querySelectorAll('.cp-item').forEach(function(el){el.classList.remove('done')});saveCheckpoints();updateCpUI();}

/* ══ PRINT ══ */
function printZapamti(){document.getElementById('l0').classList.add('print-target');window.print();setTimeout(function(){document.getElementById('l0').classList.remove('print-target')},500);}

/* ══ PROGRESS ══ */
function updateCombinedProgress(){var completed=Object.keys(tabCompleted).filter(function(k){return tabCompleted[k]}).length;var t=7;var pct=Math.round(completed/t*100);var circle=document.getElementById('hero-ring-circle');if(circle){var circ=138.23;circle.setAttribute('stroke-dashoffset',String(circ-(pct/100*circ)));}var rt=document.getElementById('hero-ring-text');if(rt)rt.textContent=pct+'%';var hpb=document.getElementById('hero-pb');if(hpb)hpb.style.width=pct+'%';var hpl=document.getElementById('hero-prog-lbl');if(hpl)hpl.textContent=completed+' / '+t+' tabova završeno';var pp=document.getElementById('prog-pct');if(pp)pp.textContent=pct+'%';var pb=document.getElementById('prog-bar');if(pb)pb.style.width=pct+'%';if(pct>=100){var h01=document.querySelector('.sb-item.active');if(h01)h01.classList.add('done-chapter');}}

/* ══ DRILL BEST + RETRY ══ */
function loadDrillBest(){var best=lsLoad('soc_s03_drill_best',null);var el=document.getElementById('drill-best');if(best){el.innerHTML='Najbolje: <span>'+best.time+'</span> ('+best.score+'/'+best.total+')';el.style.display='block';}else{el.style.display='none';}}
function saveDrillBest(){var time=document.getElementById('drill-timer').textContent;var best=lsLoad('soc_s03_drill_best',null);if(!best||dScore>best.score||(dScore===best.score&&dSeconds<best.seconds)){lsSave('soc_s03_drill_best',{time:time,score:dScore,total:dTotal,seconds:dSeconds});}loadDrillBest();}
function drillRetryWrong(){if(!drillWrongQ.length)return;DRILL=drillWrongQ.slice();dTotal=DRILL.length;drillWrongQ=[];di=0;dScore=0;dSeconds=0;document.getElementById('drill-retry-wrong').style.display='none';clearInterval(dTimerInt);dTimerInt=setInterval(function(){dSeconds++;var m=Math.floor(dSeconds/60);var s=dSeconds%60;document.getElementById('drill-timer').textContent=m+':'+(s<10?'0':'')+s},1000);drillShow();}

/* ══ SCROLL / BADGES ══ */
window.addEventListener('scroll',function(){var btn=document.getElementById('scroll-top');if(window.scrollY>400)btn.classList.add('show');else btn.classList.remove('show');});
var tabCompleted=lsLoad('soc_s03_tabs',{});
function markTab(n){tabCompleted[n]=true;lsSave('soc_s03_tabs',tabCompleted);renderBadges();updateCombinedProgress();checkSessionComplete();}
function renderBadges(){Object.keys(tabCompleted).forEach(function(k){var t=document.getElementById('tab-'+k);if(t&&tabCompleted[k])t.classList.add('completed');});}

/* ══ TAB SCROLL ══ */
function updateTabScroll(){var tb=document.getElementById('tabbar');var wrap=document.getElementById('tabs-wrap');if(!tb||!wrap)return;var sl=tb.scrollLeft,sw2=tb.scrollWidth,cw=tb.clientWidth;wrap.classList.toggle('can-scroll-right',sl+cw<sw2-4);wrap.classList.toggle('can-scroll-left',sl>4);}
function scrollTabIntoView(n){var tab=document.getElementById('tab-'+n);var tb=document.getElementById('tabbar');if(!tab||!tb)return;var tl=tab.offsetLeft;var tw=tab.offsetWidth;var cl=tb.scrollLeft;var cw=tb.clientWidth;if(tl<cl)tb.scrollTo({left:tl-8,behavior:'smooth'});else if(tl+tw>cl+cw)tb.scrollTo({left:tl+tw-cw+8,behavior:'smooth'});setTimeout(updateTabScroll,350);}

/* ══ KEYBOARD ══ */
document.addEventListener('keydown',function(e){if(e.key==='Escape'){closeSidebar();return;}var map={'a':0,'b':1,'c':2,'d':3};var k=e.key.toLowerCase();if(!(k in map))return;var idx=map[k];var active=document.querySelector('.layer.on');if(active&&active.id==='l5'){var pool=retryMode?retryPool:ALL_Q;var uq=pool.find(function(q){return answered[q.id]===undefined});if(uq){var opts=document.querySelectorAll('#qb-'+uq.id+' .qo:not(.dis)');if(opts[idx])opts[idx].click();}}if(active&&active.id==='l3'){var dos=document.querySelectorAll('#drill-opts .drill-opt:not(.dis)');if(dos[idx])dos[idx].click();}});

/* ══ SVG TOOLTIPS ══ */
function showSvgTt(e,title,body){var tt=document.getElementById('svg-tooltip');if(!tt)return;document.getElementById('svg-tt-title').textContent=title;document.getElementById('svg-tt-body').innerHTML=body;tt.classList.add('show');var x=e.clientX+12,y=e.clientY+12;if(x+290>window.innerWidth)x=e.clientX-300;if(y+160>window.innerHeight)y=e.clientY-160;tt.style.left=x+'px';tt.style.top=y+'px';}
function hideSvgTt(){var tt=document.getElementById('svg-tooltip');if(tt)tt.classList.remove('show');}
document.addEventListener('keydown',function(e){if(e.key==='Escape'){hideSvgTt();closeSidebar();}});

/* ══ INIT ══ */
(function(){
  loadCheckpoints();renderBadges();updateCombinedProgress();loadHistory();
  try{var params=new URLSearchParams(window.location.search);if(params.get('from')==='S02'){var b=document.getElementById('from-banner');if(b)b.style.display='flex';}}catch(e){}
  var tb=document.getElementById('tabbar');if(tb){tb.addEventListener('scroll',updateTabScroll);setTimeout(updateTabScroll,100);}
  window.addEventListener('resize',updateTabScroll);
})();

// === STANDARD STD-2 PATCH ===

function fcFlipBack(){document.querySelectorAll('.fc').forEach(function(f){f.classList.remove('flipped')});}
function updateScnProg(idx,total){var el=document.getElementById('scn-prog-fill');if(el)el.style.width=Math.round((idx/total)*100)+'%';}
var matchTimerInt_std=null,matchSeconds_std=0;
function matchTimerStart(){clearInterval(matchTimerInt_std);matchSeconds_std=0;var el=document.getElementById('match-timer');if(el)el.textContent='0:00';matchTimerInt_std=setInterval(function(){matchSeconds_std++;var m=Math.floor(matchSeconds_std/60),s=matchSeconds_std%60;var el=document.getElementById('match-timer');if(el)el.textContent=m+':'+(s<10?'0':'')+s;},1000);}
function matchTimerStop(){clearInterval(matchTimerInt_std);}
function updateDrillWrongBadge(){var el=document.getElementById('drill-wrong-badge');if(!el||typeof drillWrongQ==='undefined')return;if(drillWrongQ.length>0){el.style.display='inline-flex';el.textContent=drillWrongQ.length+' \\u2717';}else el.style.display='none';}
function checkSessionComplete(){if(typeof tabCompleted==='undefined')return;var done=Object.keys(tabCompleted).filter(function(k){return tabCompleted[k];}).length;var tabs=document.querySelectorAll('.tab').length;if(done<tabs)return;var ss=document.getElementById('session-summary');if(!ss||ss.classList.contains('show'))return;var lsP=(typeof LS_PREFIX!=='undefined')?LS_PREFIX:'soc_';var quizH=lsLoad(lsP+'history',[]);var bestQuiz=quizH.length?quizH.reduce(function(a,b){return b.pct>a.pct?b:a},quizH[0]):null;var drillB=lsLoad(lsP+'drill_best',null);var cpDone=document.querySelectorAll('.cp-item.done').length,cpTotal=document.querySelectorAll('.cp-item').length;var grid=document.getElementById('ss-grid');if(grid)grid.innerHTML='<div class="ss-stat"><div class="ss-num">'+(bestQuiz?bestQuiz.score+'/'+bestQuiz.total:'--')+'</div><div class="ss-lbl">Kviz (best)</div></div><div class="ss-stat"><div class="ss-num">'+(drillB?drillB.time:'--')+'</div><div class="ss-lbl">Drill (best)</div></div><div class="ss-stat"><div class="ss-num">'+cpDone+'/'+cpTotal+'</div><div class="ss-lbl">Checkpoint</div></div>';ss.classList.add('show');if(typeof confetti==='function')confetti();if(typeof soundDone==='function')soundDone();}


// ══ TRACKING + FEEDBACK (v1) ══
var CURRENT_CHAPTER={subject:'sociologija',code:'s03'};
var TRACK_SESSION_ID=null,TRACK_ANON_ID=null;
function _uuid(){return'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,function(c){var r=Math.random()*16|0,v=c==='x'?r:(r&0x3|0x8);return v.toString(16);});}
function _initTracking(){TRACK_SESSION_ID=sessionStorage.getItem('mt.session_id');if(!TRACK_SESSION_ID){TRACK_SESSION_ID=_uuid();try{sessionStorage.setItem('mt.session_id',TRACK_SESSION_ID);}catch(e){}}TRACK_ANON_ID=lsLoad('mt.anon_id',null);if(!TRACK_ANON_ID){TRACK_ANON_ID=_uuid();lsSave('mt.anon_id',TRACK_ANON_ID);}}
function track(){}
function openFeedbackModal(){var bd=document.getElementById('fb-modal-backdrop');if(!bd)return;var form=document.getElementById('fb-form');if(form){form.reset();form.style.display='flex';}var def=document.querySelector('input[name="fb-type"][value="content_error"]');if(def)def.checked=true;var msg=document.getElementById('fb-msg');if(msg){msg.className='modal-msg';msg.textContent='';}var c=document.getElementById('fb-char-count');if(c)c.textContent='0';var btn=document.getElementById('fb-submit');if(btn){btn.disabled=false;btn.textContent='Pošalji →';}bd.classList.add('show');setTimeout(function(){var ta=document.getElementById('fb-message');if(ta)ta.focus();},100);track('feedback_modal_open',{},'engagement');}
function closeFeedbackModal(){var bd=document.getElementById('fb-modal-backdrop');if(bd)bd.classList.remove('show');}
function submitFeedback(ev){ev.preventDefault();var g=function(i){return document.getElementById(i)},m=g('fb-msg'),t=(g('fb-message')&&g('fb-message').value||'').trim(),e=(g('fb-email')&&g('fb-email').value||'').trim(),k=document.querySelector('input[name="fb-type"]:checked');function p(c,x){if(m){m.className='modal-msg show '+c;m.textContent=x;}}if(t.length<3){p('error','✗ Poruka mora imati barem 3 znaka.');return false;}if(t.length>1500){p('error','✗ Poruka ne smije biti dulja od 1500 znakova.');return false;}window.location.href='mailto:maturirajgreske@gmail.com?subject='+encodeURIComponent('Skripta SOC S03 ('+(k&&k.value||'general')+')')+'&body='+encodeURIComponent(t+(e?'\\r\\n\\r\\nE-mail za odgovor: '+e:''));p('success','Pošalji poruku iz programa za e-poštu. Ako se nije otvorio, piši na maturirajgreske@gmail.com.');return false;}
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
