// Izrađeno iz Maturiraj_Sociologija_S09_v18.html (scripts/skripta-prompts/sociologija-emit.mjs). Ne uređuj ručno.

export default `<!DOCTYPE html>
<html lang="hr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Maturiraj.hr — Sociologija · S09 · Obrazovanje i školstvo</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Lora:ital,wght@0,400;0,500;0,600;0,700;1,400&family=JetBrains+Mono:wght@400;500;700&family=Outfit:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
<style>
@media print{body{background:#fff!important;color:#111!important}body::before,body::after,.sidebar,.sb-hamburger,.sb-overlay,.tabs-wrap,.nav-row,.hero,.scroll-top,.confetti-piece{display:none!important}.shell{display:block!important}.main{width:100%!important}.content-wrap{padding:0!important;animation:none!important}.layer{display:none!important}.layer.print-target{display:block!important}.box-20{background:#f8f6f0!important;border:2px solid #DAA520!important;padding:20px!important}.print-header{display:block!important;text-align:center;margin-bottom:20px;padding-bottom:14px;border-bottom:2px solid #DAA520}.print-header h1{font-family:'Outfit',sans-serif;font-size:22px;color:#8B6914}.print-header p{font-family:'Lora',serif;font-size:12px;color:#666}.no-print{display:none!important}}
:root{--bg:#0C0A04;--sur:#141008;--ele:#1C160A;--card:#221A0B;--hov:#2E2210;--inp:#141008;--bd:rgba(218,165,32,.10);--bdm:rgba(218,165,32,.18);--bdl:rgba(218,165,32,.32);--amber:#DAA520;--amber-l:#F0C040;--amber-d:#8B6914;--bd-am:rgba(218,165,32,.26);--dim-am:rgba(218,165,32,.09);--glow-am:rgba(218,165,32,.045);--honey:#E8B830;--bd-ho:rgba(232,184,48,.24);--dim-ho:rgba(232,184,48,.09);--cream:#D4C088;--bd-cr:rgba(212,192,136,.22);--dim-cr:rgba(212,192,136,.07);--violet:#7C5CBF;--bd-v:rgba(124,92,191,.22);--dim-v:rgba(124,92,191,.09);--red:#C0392B;--bd-r:rgba(192,57,43,.22);--dim-r:rgba(192,57,43,.10);--green:#27AE60;--bd-g:rgba(39,174,96,.22);--dim-g:rgba(39,174,96,.09);--blue:#2980B9;--bd-b:rgba(41,128,185,.22);--dim-b:rgba(41,128,185,.10);--t1:#F0E0B0;--t2:#A89860;--t3:#5A4828;--t4:#3A2810;--font:'Space Grotesk',system-ui,sans-serif;--serif:'Lora',Georgia,serif;--display:'Outfit',sans-serif;--mono:'JetBrains Mono',monospace;--r1:4px;--r2:8px;--r3:12px;--r4:16px;--r5:24px;--sb:258px}
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}html{font-size:16px;scroll-behavior:smooth}body{font-family:var(--font);background:var(--bg);color:var(--t1);min-height:100vh;-webkit-font-smoothing:antialiased;overflow-x:hidden}a{color:inherit;text-decoration:none}
body::before{content:'';position:fixed;inset:0;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80'%3E%3Ccircle cx='40' cy='40' r='30' fill='none' stroke='%23DAA520' stroke-width='.25' opacity='.04'/%3E%3C/svg%3E");background-size:80px 80px;pointer-events:none;z-index:0}
body::after{content:'';position:fixed;inset:0;background:radial-gradient(ellipse 60% 50% at 50% 0%,rgba(218,165,32,.06) 0%,transparent 70%);pointer-events:none;z-index:0}
.shell,.sidebar,.main{position:relative;z-index:1}.shell{display:flex;min-height:100vh}
@keyframes fadeUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}@keyframes fadeIn{from{opacity:0}to{opacity:1}}@keyframes pulse{0%,100%{box-shadow:0 0 0 0 rgba(218,165,32,.3)}50%{box-shadow:0 0 0 8px rgba(218,165,32,.0)}}@keyframes shimmer{0%{background-position:-200% center}100%{background-position:200% center}}@keyframes orbA{0%,100%{transform:scale(1) translate(0,0)}50%{transform:scale(1.15) translate(20px,-10px)}}@keyframes orbB{0%,100%{transform:scale(1) translate(0,0)}50%{transform:scale(0.9) translate(-15px,12px)}}@keyframes shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}@keyframes confettiFall{0%{transform:translateY(-10px) rotate(0deg);opacity:1}100%{transform:translateY(100vh) rotate(720deg);opacity:0}}
.sidebar{width:var(--sb);flex-shrink:0;background:var(--sur);border-right:1px solid var(--bdm);position:sticky;top:0;height:100vh;overflow-y:auto;display:flex;flex-direction:column;scrollbar-width:thin;scrollbar-color:var(--bdm) transparent}.sidebar::-webkit-scrollbar{width:3px}.sidebar::-webkit-scrollbar-thumb{background:var(--bdm);border-radius:2px}.sb-brand{padding:16px 14px 14px;border-bottom:1px solid var(--bd);display:flex;align-items:center;gap:10px}.sb-logo{width:34px;height:34px;background:linear-gradient(135deg,var(--amber-d),var(--amber),var(--honey));border-radius:var(--r2);display:flex;align-items:center;justify-content:center;flex-shrink:0;box-shadow:0 0 20px rgba(218,165,32,.35);animation:pulse 3s ease-in-out infinite;font-size:18px}.sb-name{font-family:var(--display);font-size:12px;font-weight:700;color:var(--t1)}.sb-sub{font-size:9px;color:var(--t3);margin-top:2px;font-family:var(--mono);letter-spacing:1.5px;text-transform:uppercase}.sb-hamburger{display:none;position:fixed;top:12px;left:12px;z-index:200;width:38px;height:38px;background:var(--sur);border:1px solid var(--bdm);border-radius:var(--r2);align-items:center;justify-content:center;cursor:pointer;flex-direction:column;gap:4px}.sb-hamburger span{display:block;width:16px;height:1.5px;background:var(--t2);border-radius:1px}.sb-overlay{display:none;position:fixed;inset:0;background:rgba(0,0,0,.75);z-index:150}.sb-overlay.show{display:block}.sb-prog-wrap{padding:10px 14px;border-bottom:1px solid var(--bd)}.sb-prog-label{font-family:var(--mono);font-size:9px;color:var(--t3);letter-spacing:1px;text-transform:uppercase;margin-bottom:6px;display:flex;justify-content:space-between}.sb-prog-track{height:4px;background:var(--bd);border-radius:2px;overflow:hidden}.sb-prog-bar{height:100%;background:linear-gradient(90deg,var(--amber-d),var(--amber),var(--honey));background-size:200% 100%;border-radius:2px;transition:width .6s;animation:shimmer 2.5s linear infinite}.sb-era{font-family:var(--display);font-size:8px;font-weight:600;letter-spacing:2.5px;color:var(--amber-d);text-transform:uppercase;padding:14px 14px 4px;border-top:1px solid var(--bd);margin-top:4px}.sb-item{display:flex;align-items:center;gap:9px;padding:6px 14px;font-size:11.5px;color:var(--t2);cursor:pointer;border-left:2px solid transparent;transition:all .12s;line-height:1.35;font-family:var(--serif)}.sb-item:hover{color:var(--t1);background:var(--hov)}.sb-item.active{color:var(--amber-l);background:var(--glow-am);border-left-color:var(--amber);font-weight:600}.sb-dot{width:4px;height:4px;border-radius:50%;background:currentColor;flex-shrink:0;opacity:.35}.sb-item.active .sb-dot{opacity:1}.sb-item.done-chapter{color:var(--green)!important;border-left-color:var(--green)!important}.sb-footer{margin-top:auto;padding:10px 14px;border-top:1px solid var(--bd);font-size:9px;color:var(--t3);line-height:1.75;font-family:var(--mono)}
.main{flex:1;min-width:0}.content-wrap{max-width:860px;width:100%;margin:0 auto;padding:32px 44px 120px;animation:fadeUp .4s ease both}.bc{display:flex;align-items:center;gap:8px;font-size:11px;color:var(--t3);margin-bottom:24px;font-family:var(--mono)}.bc-sep{opacity:.3}.bc-cur{color:var(--amber)}
.tabs-wrap{position:sticky;top:0;z-index:50;background:var(--bg);padding:8px 0 0;margin:0 -44px;padding-left:44px;padding-right:44px;border-bottom:1px solid var(--bd)}.tabs{display:flex;gap:0;background:var(--sur);border:1px solid var(--bdm);border-radius:var(--r2);padding:3px;width:100%;overflow-x:auto;scrollbar-width:none}.tabs::-webkit-scrollbar{display:none}.tabs-wrap::after{content:'';position:absolute;right:44px;top:8px;bottom:1px;width:40px;background:linear-gradient(90deg,transparent,var(--bg));pointer-events:none;z-index:2;opacity:0;transition:opacity .2s}.tabs-wrap.can-scroll-right::after{opacity:1}.tabs-wrap::before{content:'';position:absolute;left:44px;top:8px;bottom:1px;width:40px;background:linear-gradient(270deg,transparent,var(--bg));pointer-events:none;z-index:2;opacity:0;transition:opacity .2s}.tabs-wrap.can-scroll-left::before{opacity:1}.tab{padding:7px 14px;font-size:10.5px;font-weight:600;color:var(--t2);cursor:pointer;border-radius:5px;transition:all .18s;white-space:nowrap;font-family:var(--mono);position:relative;z-index:1;flex-shrink:0}.tab:hover{color:var(--t1)}.tab.on{background:linear-gradient(135deg,var(--amber-d),var(--amber),var(--honey));color:#0C0A04;font-weight:700;box-shadow:0 2px 18px rgba(218,165,32,.32)}.layer{display:none;animation:fadeUp .25s ease both}.layer.on{display:block}.tabs-spacer{height:12px}
.hero{margin-bottom:28px;padding:36px 40px;background:var(--card);border:1px solid var(--bdm);border-radius:22px;position:relative;overflow:hidden}.hero::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,transparent,var(--amber-d),var(--amber),var(--honey),var(--cream),transparent)}.hero-orb-a{position:absolute;top:-80px;right:-60px;width:360px;height:360px;background:radial-gradient(circle,rgba(218,165,32,.07) 0%,transparent 65%);border-radius:50%;pointer-events:none;animation:orbA 8s ease-in-out infinite}.hero-orb-b{position:absolute;bottom:-60px;left:10%;width:260px;height:260px;background:radial-gradient(circle,rgba(232,184,48,.04) 0%,transparent 65%);border-radius:50%;pointer-events:none;animation:orbB 10s ease-in-out infinite}.hero-chapter{display:inline-flex;align-items:center;gap:8px;font-family:var(--mono);font-size:9px;color:var(--amber);letter-spacing:3px;margin-bottom:14px;text-transform:uppercase}.hero-chapter::before,.hero-chapter::after{content:'';display:inline-block;width:24px;height:1px;background:var(--amber);opacity:.5}.hero-title{font-family:var(--display);font-size:30px;font-weight:700;color:var(--t1);line-height:1.12;margin-bottom:10px}.hero-title span{background:linear-gradient(135deg,var(--amber-l),var(--honey),var(--cream));background-size:200% 100%;-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;animation:shimmer 4s linear infinite}.hero-sub{font-family:var(--serif);font-size:15.5px;color:var(--t2);margin-bottom:20px;line-height:1.8;font-style:italic;max-width:580px}.hero-meta{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:22px}.hchip{font-family:var(--mono);font-size:9.5px;padding:4px 11px;border-radius:var(--r1);border:1px solid;letter-spacing:.5px;font-weight:600}.hchip.am{background:var(--dim-am);color:var(--amber-l);border-color:var(--bd-am)}.hchip.ho{background:var(--dim-ho);color:var(--honey);border-color:var(--bd-ho)}.hchip.vi{background:var(--dim-v);color:var(--violet);border-color:var(--bd-v)}.hero-progress-row{display:flex;align-items:center;gap:12px}.hero-ring{position:relative;width:52px;height:52px;flex-shrink:0}.hero-ring svg{transform:rotate(-90deg)}.hero-ring-text{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-family:var(--mono);font-size:11px;font-weight:700;color:var(--amber-l)}.pt{height:3px;background:var(--bd);border-radius:2px;overflow:visible;flex:1;max-width:400px;position:relative}.pb{height:100%;background:linear-gradient(90deg,var(--amber-d),var(--amber),var(--honey));background-size:200% 100%;border-radius:2px;transition:width .8s;animation:shimmer 2.5s linear infinite}.pb::after{content:'';position:absolute;right:-4px;top:-4px;width:10px;height:10px;background:var(--honey);border-radius:50%;box-shadow:0 0 12px var(--honey)}
.tags{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:22px}.pill{display:inline-flex;align-items:center;padding:3px 10px;border-radius:var(--r1);font-size:10px;font-weight:700;font-family:var(--mono);border:1px solid}.p-am{background:var(--dim-am);color:var(--amber-l);border-color:var(--bd-am)}.p-ho{background:var(--dim-ho);color:var(--honey);border-color:var(--bd-ho)}.p-v{background:var(--dim-v);color:var(--violet);border-color:var(--bd-v)}.p-r{background:var(--dim-r);color:var(--red);border-color:var(--bd-r)}.p-g{background:var(--dim-g);color:var(--green);border-color:var(--bd-g)}.p-b{background:var(--dim-b);color:var(--blue);border-color:var(--bd-b)}
.slbl{font-family:var(--mono);font-size:9px;font-weight:700;letter-spacing:3px;color:var(--t3);text-transform:uppercase;margin-bottom:13px;padding-bottom:8px;border-bottom:1px solid var(--bd);display:flex;align-items:center;gap:8px}.slbl::before{content:'◉';color:var(--amber-d);font-size:7px}.prose{font-family:var(--serif);font-size:15.5px;line-height:1.95;color:rgba(240,224,176,.82);margin-bottom:14px}.prose strong{color:var(--t1)}.prose em{color:var(--amber-l);font-style:italic}
.sec-hdr{display:flex;align-items:center;gap:14px;margin:32px 0 18px}.sec-line{flex:1;height:1px;background:linear-gradient(90deg,transparent,var(--bdm),transparent)}.sec-badge{font-family:var(--display);font-size:9px;font-weight:600;letter-spacing:2px;color:var(--amber);text-transform:uppercase;padding:5px 16px;border:1px solid var(--bd-am);border-radius:20px;background:var(--dim-am);white-space:nowrap}
.sg{display:grid;grid-template-columns:repeat(auto-fill,minmax(165px,1fr));gap:10px;margin-bottom:24px}.sc{background:var(--card);border:1px solid var(--bdm);border-radius:var(--r3);padding:15px 16px;transition:border-color .15s,transform .2s}.sc:hover{border-color:var(--bd-am);transform:translateY(-3px)}.sc-ico{font-family:var(--mono);font-size:9.5px;font-weight:700;padding:3px 9px;border-radius:var(--r1);display:inline-flex;margin-bottom:11px}.si-am{background:var(--dim-am);color:var(--amber)}.si-ho{background:var(--dim-ho);color:var(--honey)}.si-v{background:var(--dim-v);color:var(--violet)}.si-g{background:var(--dim-g);color:var(--green)}.si-r{background:var(--dim-r);color:var(--red)}.si-b{background:var(--dim-b);color:var(--blue)}.sc-name{font-size:13px;font-weight:700;color:var(--t1);margin-bottom:5px;line-height:1.3;font-family:var(--serif)}.sc-desc{font-size:11px;color:var(--t2);line-height:1.55;font-family:var(--mono)}
.box-int{background:linear-gradient(135deg,rgba(218,165,32,.08),rgba(232,184,48,.03));border:1px solid var(--bd-am);border-radius:var(--r4);padding:18px 22px;margin:14px 0;position:relative;overflow:hidden}.box-int::before{content:'';position:absolute;left:0;top:0;bottom:0;width:3px;background:linear-gradient(180deg,var(--amber),var(--honey))}.box-int-lbl{font-family:var(--display);font-size:8.5px;font-weight:600;letter-spacing:2.5px;color:var(--amber);text-transform:uppercase;margin-bottom:9px}.box-int-txt{font-family:var(--serif);font-size:14.5px;color:var(--t1);line-height:1.9}.box-int-txt em{color:var(--amber-l);font-style:italic}.box-int-txt strong{color:var(--honey)}
.box-warn{background:rgba(192,57,43,.07);border:1px solid var(--bd-r);border-radius:var(--r3);padding:14px 18px;margin:13px 0;display:flex;gap:13px;position:relative;overflow:hidden}.box-warn::before{content:'';position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--red)}.bw-ico{font-size:17px;flex-shrink:0;margin-top:1px}.bw-body{flex:1}.bw-title{font-family:var(--display);font-size:8.5px;font-weight:600;letter-spacing:2px;text-transform:uppercase;color:var(--red);margin-bottom:5px}.bw-txt{font-family:var(--serif);font-size:13.5px;line-height:1.78;color:var(--t2)}.bw-txt strong{color:var(--red)}
.box-tip{background:rgba(124,92,191,.07);border:1px solid var(--bd-v);border-radius:var(--r3);padding:14px 18px;margin:13px 0;display:flex;gap:13px;position:relative;overflow:hidden}.box-tip::before{content:'';position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--violet)}.bt-ico{font-size:16px;flex-shrink:0;margin-top:1px}.bt-body{flex:1}.bt-title{font-family:var(--display);font-size:8.5px;font-weight:600;letter-spacing:2px;text-transform:uppercase;color:var(--violet);margin-bottom:5px}.bt-txt{font-family:var(--serif);font-size:13.5px;line-height:1.78;color:var(--t2)}.bt-txt strong{color:var(--violet)}
.box-20{background:linear-gradient(135deg,rgba(39,174,96,.08),rgba(41,128,185,.03));border:1px solid var(--bd-g);border-radius:var(--r4);padding:17px 22px;margin:16px 0;position:relative;overflow:hidden}.box-20::before{content:'';position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--green)}.b20-lbl{font-family:var(--display);font-size:8.5px;font-weight:600;letter-spacing:2.5px;color:var(--green);text-transform:uppercase;margin-bottom:11px}.b20-list{list-style:none;display:flex;flex-direction:column;gap:7px}.b20-item{display:flex;align-items:flex-start;gap:11px;font-family:var(--serif);font-size:14px;color:var(--t1);line-height:1.7}.b20-dot{width:6px;height:6px;background:var(--green);border-radius:1px;flex-shrink:0;margin-top:6px;transform:rotate(45deg)}
.con{border:1px solid var(--bdm);border-radius:var(--r3);overflow:hidden;margin:13px 0 22px}.cr{display:grid;grid-template-columns:minmax(155px,34%) 1fr;border-bottom:1px solid var(--bd);transition:background .1s}.cr:last-child{border-bottom:none}.cr:nth-child(even){background:rgba(218,165,32,.02)}.cr:hover{background:rgba(218,165,32,.05)}.ck{padding:10px 14px;font-family:var(--display);font-size:12.5px;font-weight:600;color:var(--amber-l);border-right:1px solid var(--bd);display:flex;align-items:center;gap:8px}.cv{padding:10px 14px;font-family:var(--serif);font-size:13.5px;color:var(--t2);line-height:1.65}.cv strong{color:var(--t1)}
.read-time{display:inline-flex;align-items:center;gap:5px;font-family:var(--mono);font-size:9px;color:var(--t3);padding:3px 8px;border:1px solid var(--bd);border-radius:10px;margin-left:8px}.print-btn{padding:5px 14px;border:1px solid var(--bd-am);background:transparent;color:var(--amber-l);border-radius:var(--r2);font-family:var(--mono);font-size:9px;font-weight:600;cursor:pointer;transition:all .15s;display:inline-flex;align-items:center;gap:5px}.print-btn:hover{background:var(--dim-am)}.print-header{display:none}
.av-canvas{background:var(--card);border:1px solid var(--bdm);border-radius:var(--r4);padding:18px;margin:16px 0;overflow:hidden}.av-title{font-family:var(--display);font-size:9px;font-weight:600;letter-spacing:2px;color:var(--amber);text-transform:uppercase;margin-bottom:14px;text-align:center}
.svg-hotspot{cursor:pointer;transition:opacity .15s}.svg-hotspot:hover{opacity:.85}
.svg-tooltip{display:none;position:fixed;z-index:300;background:var(--card);border:1px solid var(--bd-am);border-radius:var(--r3);padding:14px 18px;max-width:280px;box-shadow:0 8px 32px rgba(0,0,0,.5)}.svg-tooltip.show{display:block;animation:fadeIn .15s ease}.svg-tt-title{font-family:var(--display);font-size:10px;font-weight:700;color:var(--amber-l);letter-spacing:1px;text-transform:uppercase;margin-bottom:6px}.svg-tt-body{font-family:var(--serif);font-size:13px;color:var(--t2);line-height:1.7}.svg-tt-close{float:right;font-family:var(--mono);font-size:10px;color:var(--t3);cursor:pointer;margin-left:8px}
.mat-ex{background:var(--card);border:1px solid var(--bdm);border-radius:var(--r4);overflow:hidden;margin:16px 0;transition:border-color .15s}.mat-ex:hover{border-color:var(--bd-am)}.mat-ex-hd{padding:13px 18px;border-bottom:1px solid var(--bd);background:var(--dim-am);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px}.mat-ex-title{font-family:var(--display);font-size:9px;font-weight:600;letter-spacing:2px;color:var(--amber);text-transform:uppercase}.mat-ex-type{font-family:var(--mono);font-size:10px;color:var(--t3)}.mat-ex-body{padding:18px}.mat-ex-q{font-family:var(--serif);font-size:14.5px;font-weight:600;color:var(--t1);line-height:1.7;margin-bottom:14px}.mat-ex-opts{display:flex;flex-direction:column;gap:5px;margin-bottom:12px}.mat-ex-opt{padding:8px 14px;border-radius:var(--r2);font-family:var(--serif);font-size:13px;color:var(--t2);display:flex;align-items:center;gap:10px;background:var(--inp);border:1px solid var(--bd)}.mat-ex-opt.correct{background:var(--dim-g);border-color:var(--bd-g);color:var(--green);font-weight:600}.mat-ex-opt .opt-letter{font-family:var(--mono);font-size:10px;font-weight:700;min-width:18px;color:var(--t3)}.mat-ex-opt.correct .opt-letter{color:var(--green)}.mat-ex-reveal{padding:6px 16px;border:1px solid var(--bd-am);background:transparent;color:var(--amber-l);border-radius:var(--r2);font-family:var(--mono);font-size:10px;font-weight:700;cursor:pointer;transition:all .15s}.mat-ex-reveal:hover{background:var(--dim-am)}.mat-ex-analysis{display:none;margin-top:12px;padding:14px;background:rgba(39,174,96,.06);border:1px solid var(--bd-g);border-radius:var(--r2)}.mat-ex-analysis.show{display:block;animation:fadeIn .2s ease}.mat-ex-analysis-title{font-family:var(--display);font-size:8.5px;font-weight:600;letter-spacing:2px;color:var(--green);text-transform:uppercase;margin-bottom:6px}.mat-ex-analysis-txt{font-family:var(--serif);font-size:13px;color:var(--t2);line-height:1.75}.mat-ex-analysis-txt strong{color:var(--green)}
.sc-opts{display:flex;flex-direction:column;gap:6px}.sc-opt{padding:10px 16px;border:1.5px solid var(--bdm);background:var(--inp);color:var(--t2);border-radius:var(--r2);font-family:var(--serif);font-size:13.5px;cursor:pointer;transition:all .15s;text-align:left;width:100%;display:block}.sc-opt:hover:not(.dis){border-color:var(--bd-am);color:var(--amber-l);background:var(--dim-am)}.sc-opt.ok{background:var(--dim-g);border-color:var(--bd-g);color:var(--green)}.sc-opt.ng{background:var(--dim-r);border-color:var(--bd-r);color:var(--red)}.sc-opt.dis{cursor:default;pointer-events:none}.sc-fb{font-family:var(--serif);font-size:13px;line-height:1.75;margin-top:12px;padding:12px;border-radius:var(--r2);display:none}.sc-fb.ok{background:var(--dim-g);border:1px solid var(--bd-g);color:var(--green);display:block}.sc-fb.ng{background:var(--dim-r);border:1px solid var(--bd-r);color:var(--red);display:block}
.mg-cols{display:grid;grid-template-columns:1fr 1fr;gap:20px}.match-btn{padding:9px 14px;background:var(--inp);border:1.5px solid var(--bdm);border-radius:var(--r2);font-family:var(--serif);font-size:12.5px;color:var(--t2);cursor:pointer;transition:all .15s;text-align:left;width:100%;display:block;margin-bottom:6px;line-height:1.4}.match-btn:hover:not(.matched):not(.sel){border-color:var(--bd-am);color:var(--amber-l)}.match-btn.sel{border-color:var(--amber);background:var(--dim-am);color:var(--amber-l);box-shadow:0 0 12px rgba(218,165,32,.15)}.match-btn.matched{border-color:var(--bd-g);background:var(--dim-g);color:var(--green);cursor:default;pointer-events:none}.match-btn.wrong{border-color:var(--bd-r);background:var(--dim-r);color:var(--red);animation:shake .3s ease}
.mg-diff{display:flex;gap:6px;margin-bottom:14px;align-items:center;flex-wrap:wrap}.mg-diff-lbl{font-family:var(--mono);font-size:9px;color:var(--t3);letter-spacing:1px;text-transform:uppercase;margin-right:4px}.mg-diff-btn{padding:4px 14px;border:1px solid var(--bdm);background:transparent;color:var(--t2);border-radius:var(--r1);font-family:var(--mono);font-size:10px;font-weight:600;cursor:pointer;transition:all .15s}.mg-diff-btn:hover{border-color:var(--bd-am);color:var(--amber-l)}.mg-diff-btn.active{background:var(--dim-am);border-color:var(--bd-am);color:var(--amber-l)}
.qb{background:var(--card);border:1px solid var(--bdm);border-radius:var(--r3);padding:18px;margin-bottom:12px;animation:fadeUp .3s ease both;transition:border-color .15s}.qb:hover{border-color:var(--bd-am)}.qm{font-family:var(--mono);font-size:9px;color:var(--t3);margin-bottom:8px;text-transform:uppercase;letter-spacing:.5px}.qq{font-family:var(--serif);font-size:15.5px;font-weight:600;color:var(--t1);margin-bottom:13px;line-height:1.55}.qb-opts{display:flex;flex-direction:column;gap:6px}.qo{padding:9px 14px;border:1px solid var(--bdm);background:var(--inp);color:var(--t2);border-radius:var(--r2);font-family:var(--serif);font-size:13.5px;cursor:pointer;transition:all .13s;display:flex;align-items:center;gap:12px;text-align:left;width:100%}.qo-num{font-family:var(--mono);font-size:10px;font-weight:700;color:var(--t3);background:var(--sur);border:1px solid var(--bdm);border-radius:var(--r1);width:22px;height:22px;display:flex;align-items:center;justify-content:center;flex-shrink:0;transition:all .13s}.qo:hover:not(.dis) .qo-num{border-color:var(--bd-am);color:var(--amber-l);background:var(--dim-am)}.qo.ok .qo-num{background:var(--green);border-color:var(--green);color:#0C0A04}.qo.ng .qo-num{background:var(--red);border-color:var(--red);color:#fff}.qo:hover:not(.dis){border-color:var(--bd-am);color:var(--amber-l);background:var(--dim-am)}.qo.ok{background:var(--dim-g);border-color:var(--bd-g);color:var(--green)}.qo.ng{background:var(--dim-r);border-color:var(--bd-r);color:var(--red)}.qo.dis{cursor:default;pointer-events:none}.qe{display:none;margin-top:9px;font-family:var(--serif);font-size:13px;line-height:1.75}.qe.show{display:block;animation:fadeIn .2s ease}.qe-ok{color:var(--green)}.qe-no{color:var(--red)}.score-box{display:none;text-align:center;padding:40px 24px;background:var(--card);border:1px solid var(--bdm);border-radius:var(--r4);margin-top:16px}.score-box.show{display:block;animation:fadeUp .4s ease}.score-num{font-family:var(--display);font-size:60px;font-weight:900;background:linear-gradient(135deg,var(--amber-l),var(--honey),var(--cream));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}.score-lbl{font-family:var(--serif);font-size:15px;color:var(--t2);margin-top:10px}.score-btns{display:flex;gap:8px;justify-content:center;margin-top:16px;flex-wrap:wrap}.quiz-prog-bar{height:3px;background:var(--bd);border-radius:2px;overflow:hidden;margin-bottom:16px}.quiz-prog-fill{height:100%;background:linear-gradient(90deg,var(--amber-d),var(--amber),var(--honey));background-size:200% 100%;border-radius:2px;transition:width .4s;animation:shimmer 2s linear infinite}.quiz-prog-label{font-family:var(--mono);font-size:10px;color:var(--t3);margin-bottom:6px;display:flex;justify-content:space-between}
.drill-wrap{background:var(--card);border:1px solid var(--bdm);border-radius:var(--r4);overflow:hidden}.drill-hd{padding:13px 18px;border-bottom:1px solid var(--bd);display:flex;align-items:center;justify-content:space-between}.drill-lvl{font-family:var(--display);font-size:9px;font-weight:600;letter-spacing:2px;text-transform:uppercase;color:var(--amber)}.drill-body{padding:20px 18px}.drill-q{font-family:var(--serif);font-size:16px;font-weight:600;color:var(--t1);margin-bottom:18px;line-height:1.55;text-align:center}.drill-opts{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-bottom:14px}.drill-opt{padding:10px 22px;border:1.5px solid var(--bdm);background:var(--inp);color:var(--t2);border-radius:var(--r2);font-family:var(--serif);font-size:14px;cursor:pointer;transition:all .14s}.drill-opt:hover:not(.dis){border-color:var(--bd-am);color:var(--amber-l);background:var(--dim-am)}.drill-opt.ok{background:var(--dim-g);border-color:var(--bd-g);color:var(--green)}.drill-opt.ng{background:var(--dim-r);border-color:var(--bd-r);color:var(--red)}.drill-opt.dis{cursor:default;pointer-events:none}.drill-fb{text-align:center;font-family:var(--serif);font-size:13.5px;color:var(--t2);min-height:22px;margin-bottom:6px;line-height:1.6}.drill-fb.ok{color:var(--green)}.drill-fb.ng{color:var(--red)}.drill-next{padding:8px 20px;border:1px solid var(--bd-am);background:var(--dim-am);color:var(--amber-l);border-radius:var(--r2);font-family:var(--mono);font-size:11px;font-weight:700;cursor:pointer;display:none;margin:10px auto 0}.drill-next:hover{background:var(--amber);color:#0C0A04}.drill-bar{height:4px;background:var(--bd);border-radius:2px;margin:14px 0 0;overflow:hidden}.drill-bar-fill{height:100%;background:linear-gradient(90deg,var(--amber-d),var(--amber),var(--honey));background-size:200% 100%;border-radius:2px;transition:width .4s;animation:shimmer 2s linear infinite}.drill-timer{font-family:var(--mono);font-size:12px;color:var(--amber-l);font-weight:700}.drill-best{font-family:var(--mono);font-size:10px;color:var(--t3);text-align:center;margin-top:8px;display:none}.drill-best span{color:var(--amber-l);font-weight:700}.drill-retry-wrong{padding:6px 16px;border:1px solid var(--bd-r);background:transparent;color:var(--red);border-radius:var(--r2);font-family:var(--mono);font-size:10px;font-weight:700;cursor:pointer;transition:all .15s;display:none;margin:8px auto 0}.drill-retry-wrong:hover{background:var(--dim-r)}
.fc-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px;margin:16px 0}.fc{background:var(--card);border:1px solid var(--bdm);border-radius:var(--r3);min-height:180px;cursor:pointer;perspective:800px;transition:transform .2s}.fc:hover{transform:translateY(-4px);box-shadow:0 8px 24px rgba(218,165,32,.1)}.fc-inner{position:relative;width:100%;height:100%;min-height:180px;transition:transform .5s;transform-style:preserve-3d}.fc.flipped .fc-inner{transform:rotateY(180deg)}.fc-front,.fc-back{position:absolute;inset:0;backface-visibility:hidden;border-radius:var(--r3);padding:20px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center}.fc-front{background:linear-gradient(135deg,rgba(218,165,32,.1),rgba(218,165,32,.03))}.fc-back{background:linear-gradient(135deg,rgba(39,174,96,.1),rgba(39,174,96,.03));transform:rotateY(180deg)}.fc-emoji{font-size:28px;margin-bottom:10px}.fc-term{font-family:var(--display);font-size:15px;font-weight:700;color:var(--amber-l);margin-bottom:6px}.fc-hint{font-family:var(--mono);font-size:9px;color:var(--t3);letter-spacing:1px;text-transform:uppercase}.fc-def{font-family:var(--serif);font-size:13.5px;color:var(--t1);line-height:1.7}.fc-author{font-family:var(--mono);font-size:10px;color:var(--green);margin-top:8px;font-weight:600}
.fc-controls{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:14px}.fc-btn{padding:6px 14px;border:1px solid var(--bdm);background:transparent;color:var(--t2);border-radius:var(--r2);font-family:var(--mono);font-size:10px;font-weight:600;cursor:pointer;transition:all .15s}.fc-btn:hover{border-color:var(--bd-am);color:var(--amber-l);background:var(--dim-am)}.fc-stats{margin-left:auto;font-family:var(--mono);font-size:10px;color:var(--t3);display:flex;gap:12px}.fc-knew{color:var(--green)!important;font-weight:700}.fc-didnt{color:var(--red)!important;font-weight:700}.fc-rate-row{display:flex;gap:8px;justify-content:center;margin-top:10px}.fc-rate{padding:6px 16px;border:1.5px solid var(--bdm);border-radius:var(--r2);font-family:var(--mono);font-size:10px;font-weight:700;cursor:pointer;transition:all .15s}.fc-rate.knew{color:var(--green);border-color:var(--bd-g)}.fc-rate.knew:hover{background:var(--dim-g)}.fc-rate.didnt{color:var(--red);border-color:var(--bd-r)}.fc-rate.didnt:hover{background:var(--dim-r)}.fc-rate.rated{opacity:.4;pointer-events:none}.fc-done{text-align:center;padding:28px;background:var(--card);border:1px solid var(--bdm);border-radius:var(--r4);margin-top:16px;display:none}.fc-done.show{display:block;animation:fadeUp .3s ease}.fc-done-num{font-family:var(--display);font-size:48px;font-weight:900;background:linear-gradient(135deg,var(--amber-l),var(--honey));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}.fc-done-txt{font-family:var(--serif);font-size:14px;color:var(--t2);margin-top:8px}
.cp-wrap{background:var(--card);border:1px solid var(--bdm);border-radius:var(--r4);overflow:hidden;margin:20px 0}.cp-hd{padding:13px 18px;border-bottom:1px solid var(--bd);display:flex;justify-content:space-between;align-items:center}.cp-title{font-family:var(--display);font-size:9px;font-weight:600;letter-spacing:2px;color:var(--amber);text-transform:uppercase}.cp-pct{font-family:var(--mono);font-size:11px;color:var(--amber-l);font-weight:700}.cp-body{padding:14px 18px}.cp-item{display:flex;align-items:center;gap:12px;padding:8px 12px;border-radius:var(--r2);cursor:pointer;transition:all .15s;margin-bottom:4px}.cp-item:hover{background:var(--hov)}.cp-check{width:20px;height:20px;border:2px solid var(--bdm);border-radius:50%;flex-shrink:0;display:flex;align-items:center;justify-content:center;transition:all .2s;font-size:11px;color:transparent}.cp-item.done .cp-check{background:var(--green);border-color:var(--green);color:#fff}.cp-label{font-family:var(--serif);font-size:13px;color:var(--t2);transition:color .15s}.cp-item.done .cp-label{color:var(--green);text-decoration:line-through;text-decoration-color:rgba(39,174,96,.3)}.cp-footer{padding:10px 18px;border-top:1px solid var(--bd);display:flex;justify-content:space-between;align-items:center}.cp-footer-txt{font-family:var(--mono);font-size:10px;color:var(--t3)}.cp-bar{height:4px;background:var(--bd);border-radius:2px;flex:1;margin-left:14px;overflow:hidden}.cp-bar-fill{height:100%;background:linear-gradient(90deg,var(--amber-d),var(--amber),var(--green));border-radius:2px;transition:width .4s}.cp-reset{font-family:var(--mono);font-size:9px;color:var(--t3);cursor:pointer;padding:2px 8px;border:1px solid var(--bd);border-radius:3px;background:transparent;transition:all .15s}.cp-reset:hover{color:var(--red);border-color:var(--bd-r)}
.nav-row{display:flex;justify-content:space-between;align-items:center;margin-top:32px;padding-top:20px;border-top:1px solid var(--bd)}.nb{display:inline-flex;align-items:center;gap:6px;font-family:var(--mono);font-size:11px;color:var(--t2);cursor:pointer;padding:9px 14px;border:1px solid var(--bdm);border-radius:var(--r2);background:transparent;transition:all .15s;text-decoration:none}.nb:hover{color:var(--t1);background:var(--card);border-color:var(--bdl)}.nb.primary{background:linear-gradient(135deg,var(--amber-d),var(--amber),var(--honey));color:#0C0A04;border-color:transparent;font-weight:700;box-shadow:0 3px 16px rgba(218,165,32,.24)}.nb.primary:hover{opacity:.88;transform:translateY(-1px)}.nb.off{opacity:.2;pointer-events:none}
.confetti-piece{position:fixed;top:-10px;z-index:9999;pointer-events:none;animation:confettiFall linear forwards}
.tab-badge{position:absolute;top:-3px;right:-3px;width:14px;height:14px;border-radius:50%;background:var(--green);border:2px solid var(--sur);display:none;align-items:center;justify-content:center;font-size:7px;color:#fff;font-weight:700}.tab.completed .tab-badge{display:flex}.tab{position:relative}
.scroll-top{position:fixed;bottom:24px;right:24px;width:42px;height:42px;border-radius:50%;background:linear-gradient(135deg,var(--amber-d),var(--amber));color:#0C0A04;border:none;font-size:16px;cursor:pointer;z-index:100;display:none;align-items:center;justify-content:center;box-shadow:0 4px 20px rgba(218,165,32,.35);transition:all .2s}.scroll-top:hover{transform:translateY(-3px)}.scroll-top.show{display:flex}
.qh-row{display:flex;align-items:center;gap:10px;margin-bottom:6px}.qh-date{font-family:var(--mono);font-size:10px;color:var(--t3);min-width:80px}.qh-bar-wrap{flex:1;height:6px;background:var(--bd);border-radius:3px;overflow:hidden}.qh-bar{height:100%;border-radius:3px}.qh-bar.great{background:var(--green)}.qh-bar.good{background:var(--amber)}.qh-bar.poor{background:var(--red)}.qh-pct{font-family:var(--mono);font-size:10px;font-weight:700;min-width:40px;text-align:right}.qh-pct.great{color:var(--green)}.qh-pct.good{color:var(--amber)}.qh-pct.poor{color:var(--red)}
.discere-banner{background:linear-gradient(135deg,rgba(233,180,70,.08),rgba(233,180,70,.02));border:1.5px solid rgba(233,180,70,.22);border-radius:var(--r4);padding:18px 22px;margin:20px 0;display:flex;align-items:center;gap:16px;position:relative;overflow:hidden;transition:border-color .2s;text-decoration:none}.discere-banner:hover{border-color:rgba(233,180,70,.4)}.discere-banner::before{content:'';position:absolute;left:0;top:0;bottom:0;width:3px;background:linear-gradient(180deg,#DAA520,#f5d170)}.discere-logo{width:38px;height:38px;border-radius:10px;background:linear-gradient(135deg,#DAA520,#f5d170);display:flex;align-items:center;justify-content:center;font-family:var(--display);font-size:20px;font-weight:900;color:#120900;flex-shrink:0}.discere-body{flex:1;min-width:0}.discere-tag{display:inline-flex;align-items:center;gap:4px;font-family:var(--mono);font-size:8px;font-weight:700;letter-spacing:2px;color:#DAA520;text-transform:uppercase;margin-bottom:5px}.discere-title{font-family:var(--serif);font-size:14px;color:var(--t1);font-weight:600;line-height:1.5;margin-bottom:3px}.discere-sub{font-family:var(--mono);font-size:10px;color:var(--t3)}.discere-cta{padding:9px 20px;background:linear-gradient(135deg,#DAA520,#f5d170);color:#120900;border:none;border-radius:var(--r2);font-family:var(--display);font-size:10px;font-weight:700;letter-spacing:1px;cursor:pointer;white-space:nowrap;flex-shrink:0;display:inline-flex;align-items:center;text-transform:uppercase}.discere-mini{background:rgba(233,180,70,.06);border:1px solid rgba(233,180,70,.18);border-radius:var(--r3);padding:11px 14px;margin:12px 0;display:flex;align-items:center;gap:10px;font-family:var(--serif);font-size:12px;color:var(--t2)}.discere-mini strong{color:#DAA520}.discere-mini a{color:#f5d170;text-decoration:none;font-weight:700;margin-left:auto;font-family:var(--mono);font-size:10px;white-space:nowrap}
.from-banner{background:linear-gradient(135deg,rgba(39,174,96,.08),rgba(39,174,96,.02));border:1px solid var(--bd-g);border-radius:var(--r3);padding:10px 14px;margin-bottom:16px;display:flex;align-items:center;gap:10px;font-family:var(--serif);font-size:12px;color:var(--green)}.from-banner-ico{font-size:14px;flex-shrink:0}
.scroll-hint{position:relative;margin-bottom:20px}.scroll-hint::after{content:'← scrollaj →';position:absolute;bottom:-16px;left:50%;transform:translateX(-50%);font-family:var(--mono);font-size:8px;color:var(--t3);letter-spacing:1px;display:none;white-space:nowrap}

/* ══ DRILL WRONG COUNTER ══ */
.drill-wrong-badge{display:inline-flex;align-items:center;gap:4px;font-family:var(--mono);font-size:10px;color:var(--red);background:var(--dim-r);border:1px solid var(--bd-r);border-radius:var(--r1);padding:2px 8px;margin-left:8px}

/* ══ SCN PROGRESS BAR ══ */
.scn-prog{height:3px;background:var(--bd);border-radius:2px;overflow:hidden;margin-bottom:14px}
.scn-prog-fill{height:100%;background:linear-gradient(90deg,var(--amber-d),var(--amber),var(--honey));background-size:200% 100%;border-radius:2px;transition:width .4s;animation:shimmer 2s linear infinite}

/* ══ SESSION SUMMARY ══ */
.session-summary{display:none;background:linear-gradient(135deg,rgba(218,165,32,.1),rgba(232,184,48,.03));border:1.5px solid var(--bd-am);border-radius:var(--r5);padding:28px 32px;margin:24px 0;text-align:center;position:relative;overflow:hidden}
.session-summary::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,transparent,var(--amber),var(--honey),transparent)}
.session-summary.show{display:block;animation:fadeUp .4s ease}
.ss-title{font-family:var(--display);font-size:11px;font-weight:600;letter-spacing:3px;color:var(--amber);text-transform:uppercase;margin-bottom:18px}
.ss-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:20px}
.ss-stat{background:var(--card);border:1px solid var(--bdm);border-radius:var(--r3);padding:14px 10px}
.ss-num{font-family:var(--display);font-size:28px;font-weight:900;background:linear-gradient(135deg,var(--amber-l),var(--honey));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
.ss-lbl{font-family:var(--mono);font-size:9px;color:var(--t3);letter-spacing:1px;text-transform:uppercase;margin-top:4px}

/* ══ MATCH TIMER ══ */
.match-timer{font-family:var(--mono);font-size:11px;color:var(--amber-l);font-weight:700;padding:3px 10px;background:var(--dim-am);border:1px solid var(--bd-am);border-radius:var(--r1)}
@media(max-width:720px){.sidebar{display:none;position:fixed;z-index:160;height:100vh;transform:translateX(-100%);transition:transform .25s}.sidebar.mobile-open{display:flex;transform:translateX(0)}.sb-hamburger{display:flex}.content-wrap{padding:20px 16px 80px}.tabs-wrap{margin:0 -16px;padding-left:16px;padding-right:16px}.tabs-wrap::after{right:16px}.tabs-wrap::before{left:16px}.hero{padding:24px 20px}.hero-title{font-size:22px}.sg{grid-template-columns:1fr 1fr}.cr{grid-template-columns:1fr}.ck{border-right:none;border-bottom:1px solid var(--bd)}.tab{flex:0 0 auto;font-size:10px;padding:7px 11px}.fc-grid{grid-template-columns:1fr}.scroll-top{bottom:16px;right:16px;width:36px;height:36px;font-size:14px}.discere-banner{flex-direction:column;text-align:center;gap:12px}.discere-cta{width:100%;justify-content:center}.mg-cols{grid-template-columns:1fr;gap:12px}.scroll-hint::after{display:block}}
@media(max-width:900px){.content-wrap{padding:26px 22px 80px}}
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


/* ══ COMPARISON TABLE — .cmp (used in Perspektive Tab 1) ══ */
.cmp{display:grid;grid-template-columns:1fr 1fr 1fr;gap:0;border:1px solid var(--bdm);border-radius:var(--r3);overflow:hidden;margin:14px 0}
.cmp-cell{padding:12px 14px;border-right:1px solid var(--bd);border-bottom:1px solid var(--bd);font-family:var(--serif);font-size:13px;color:var(--t2);line-height:1.6}
.cmp-cell:nth-child(3n){border-right:none}
.cmp-cell:nth-last-child(-n+3){border-bottom:none}
.cmp-hd{background:var(--dim-am);font-family:var(--display);font-size:10px;font-weight:700;color:var(--amber-l);letter-spacing:1px;text-transform:uppercase;text-align:center}
.cmp-cell strong{color:var(--t1)}
.cmp-cell em{color:var(--amber-l);font-style:normal;font-weight:600}
@media(max-width:720px){.cmp{grid-template-columns:1fr}.cmp-cell:nth-child(3n){border-right:1px solid var(--bd)}.cmp-cell:nth-last-child(-n+3){border-bottom:1px solid var(--bd)}.cmp-cell:last-child{border-bottom:none}}
/* ══ END .cmp ══ */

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
.drill-prog{font-family:var(--mono);font-size:10px;color:var(--t3)}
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
  <a class="sb-item" href="#" onclick="parent.postMessage({tip:'soc-poglavlje',id:'poglavlje-03'},'*');return false"><span class="sb-dot"></span>S03 · Razvoj društava</a>
  <a class="sb-item" href="#" onclick="parent.postMessage({tip:'soc-poglavlje',id:'poglavlje-04'},'*');return false"><span class="sb-dot"></span>S04 · Kultura i devijantnost</a>
  <a class="sb-item" href="#" onclick="parent.postMessage({tip:'soc-poglavlje',id:'poglavlje-05'},'*');return false"><span class="sb-dot"></span>S05 · Socijalizacija i identitet</a>
  <div class="sb-era">// 3. Stratifikacija</div>
  <a class="sb-item" href="#" onclick="parent.postMessage({tip:'soc-poglavlje',id:'poglavlje-06'},'*');return false"><span class="sb-dot"></span>S06 · Stratifikacija i pokretljivost</a>
  <a class="sb-item" href="#" onclick="parent.postMessage({tip:'soc-poglavlje',id:'poglavlje-07'},'*');return false"><span class="sb-dot"></span>S07 · Siromaštvo i isključenost</a>
  <div class="sb-era">// 4. Institucije</div>
  <a class="sb-item" href="#" onclick="parent.postMessage({tip:'soc-poglavlje',id:'poglavlje-08'},'*');return false"><span class="sb-dot"></span>S08 · Obitelj i brak</a>
  <a class="sb-item active" href="#" onclick="parent.postMessage({tip:'soc-poglavlje',id:'poglavlje-09'},'*');return false"><span class="sb-dot"></span>S09 · Obrazovanje i školstvo</a>
  <a class="sb-item" href="#" onclick="parent.postMessage({tip:'soc-poglavlje',id:'poglavlje-10'},'*');return false"><span class="sb-dot"></span>S10 · Religija i ideologija</a>
  <div class="sb-era">// 5. Analiza društva</div>
  <a class="sb-item" href="#" onclick="parent.postMessage({tip:'soc-poglavlje',id:'poglavlje-11'},'*');return false"><span class="sb-dot"></span>S11 · Rad i ekonomija</a>
  <a class="sb-item" href="#" onclick="parent.postMessage({tip:'soc-poglavlje',id:'poglavlje-12'},'*');return false"><span class="sb-dot"></span>S12 · Društvene promjene</a>
  <div style="padding:10px 14px;margin-top:auto"><a href="/discere/sociologija" target="_blank" rel="noopener" style="display:flex;align-items:center;gap:8px;padding:10px 12px;background:rgba(233,180,70,.06);border:1px solid rgba(233,180,70,.18);border-radius:8px;text-decoration:none"><div style="width:22px;height:22px;border-radius:6px;background:linear-gradient(135deg,#DAA520,#f5d170);display:flex;align-items:center;justify-content:center;font-family:var(--display);font-size:11px;font-weight:900;color:#120900;flex-shrink:0">D</div><div><div style="font-family:var(--display);font-size:9px;font-weight:700;color:#DAA520;letter-spacing:1px">DISCERE</div><div style="font-family:var(--mono);font-size:8px;color:var(--t3)">Zadaci s matura 2010.–2025.</div></div></a></div>
  <div class="sb-footer">09 / 12 · obrazovanje i školstvo<br>maturiraj.hr · sociologija · v1</div>
</nav>
<main class="main">
<div class="content-wrap">
  <div class="bc"><span>maturiraj.hr</span><span class="bc-sep">/</span><span>sociologija</span><span class="bc-sep">/</span><span class="bc-cur">S09 · Obrazovanje i školstvo</span></div>
  <div id="from-banner" class="from-banner" style="display:none"><span class="from-banner-ico">←</span><span>Dolaziš iz <strong>S08 · Obitelj i brak</strong>. Nastavljaš s obrazovanjem.</span></div>

  <div class="hero">
    <div class="hero-orb-a"></div><div class="hero-orb-b"></div>
    <div class="hero-chapter">S09 &nbsp;·&nbsp; Područje 3.2 &nbsp;·&nbsp; Institucije</div>
    <div class="hero-title">Obrazovanje<br><span>i školstvo</span></div>
    <div class="hero-sub">Durkheim, Parsons, Althusser, Bowles &amp; Gintis. Skriveni kurikulum. Etiketiranje i samoispunjavajuće proroštvo. Bernstein — jezični kodovi. Bourdieu — kulturni kapital.</div>
    <div class="hero-meta"><span class="hchip am">⏱ 28 min</span><span class="hchip vi">📊 ~6 bodova</span></div>
    <div class="hero-progress-row">
      <div class="hero-ring"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="22" fill="none" stroke="rgba(218,165,32,.12)" stroke-width="4"/><circle cx="26" cy="26" r="22" fill="none" stroke="url(#rg9)" stroke-width="4" stroke-linecap="round" stroke-dasharray="138.23" stroke-dashoffset="138.23" id="hero-ring-circle"/><defs><linearGradient id="rg9" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" style="stop-color:#8B6914"/><stop offset="100%" style="stop-color:#F0C040"/></linearGradient></defs></svg><div class="hero-ring-text" id="hero-ring-text">0%</div></div>
      <div><div style="font-family:var(--mono);font-size:10px;color:var(--t3)" id="hero-prog-lbl">0 / 8 tabova završeno</div><div class="pt" style="margin-top:4px"><div class="pb" id="hero-pb" style="width:0%"></div></div></div>
    </div>
  </div>
  <div class="countdown" id="countdown" aria-label="Do mature" style="display:none"></div>


  <div class="tabs-wrap" id="tabs-wrap"><div class="tabs" id="tabbar">
    <div class="tab on" onclick="sw(0)" id="tab-0">📖 Gradivo<span class="tab-badge">✓</span></div>
    <div class="tab" onclick="sw(1)" id="tab-1">🔬 Perspektive<span class="tab-badge">✓</span></div>
    <div class="tab" onclick="sw(2)" id="tab-2">📍 Scenariji<span class="tab-badge">✓</span></div>
    <div class="tab" onclick="sw(3)" id="tab-3">🃏 Kartice<span class="tab-badge">✓</span></div>
    <div class="tab" onclick="sw(4)" id="tab-4">⚡ Drill<span class="tab-badge">✓</span></div>
    <div class="tab" onclick="sw(5)" id="tab-5">🎯 Poveži<span class="tab-badge">✓</span></div>
    <div class="tab" onclick="sw(6)" id="tab-6">🧠 Kviz<span class="tab-badge">✓</span></div>
    <div class="tab" onclick="sw(7)" id="tab-7">✅ Checkpoint<span class="tab-badge">✓</span></div>
    <div class="tab" onclick="sw(8)" id="tab-8">📚 Pojmovnik<span class="tab-badge">✓</span></div>

  </div></div>
  <div class="tabs-spacer"></div>

  <!-- TAB 0 · GRADIVO -->
  <div class="layer on" id="l0">
    <div class="tags"><span class="pill p-am">obrazovanje</span><span class="pill p-ho">Durkheim</span><span class="pill p-v">Althusser</span><span class="pill p-g">Bernstein</span><span class="pill p-r">etiketiranje</span><span class="pill p-b">Bourdieu</span></div>
    <div class="box-warn">
      <div class="bw-ico">🇭🇷</div>
      <div class="bw-body">
        <div class="bw-title">Obrazovanje u HR — PISA i reprodukcija</div>
        <div class="bw-txt">Hrvatska na <strong>PISA testovima</strong> (2022.): ispod EU prosjeka u čitanju i matematici. Ključan nalaz: <strong>socioekonomski status roditelja</strong> snažno predviđa školski uspjeh — potvrda Bourdieuovog kulturnog kapitala. <strong>Privatne instrukcije</strong> kao klasna prednost: učenici koji si mogu priuštiti instruktore imaju strukturnu prednost.</div>
      </div>
    </div>


    <div class="lens-box">
      <div class="lens-ico">🔬</div>
      <div class="lens-body">
        <div class="lens-title">Kako 3 perspektive gledaju obrazovanje i školstvo?</div>
        <div class="lens-txt"><strong>Funkcionalizam</strong> · Škola = <em>selekcija talenata</em> + prijenos vrijednosti. Meritokracija: najbolji rastu, neuspješni ostaju. · <strong>Konflikt</strong> · Škola = <em>reprodukcija klasne nejednakosti</em>. Bowles/Gintis: skriveni kurikulum uči poslušnost za kapitalistički rad. · <strong>Interakcionizam</strong> · Škola = <em>arena tipiziranja</em>. Učitelji etiketiraju djecu („pametni", „ne-akademski") → samoispunjujuće proročanstvo.</div>
      </div>
      <button class="lens-cta" onclick="sw(1)" aria-label="Otvori tab Perspektive">Puna analiza →</button>
    </div>


    <div class="slbl">01 · Što je obrazovanje? <span class="read-time">⏱ 2 min</span></div>
    <div class="box-int"><div class="box-int-lbl">📚 Definicija</div><div class="box-int-txt"><strong>Obrazovanje</strong> = sustavno i formalizirano prenošenje znanja, vještina i vrijednosti.<br><br><strong>Randall Collins</strong> razlikuje 3 tipa obrazovanja:<br>1. Obrazovanje za <em>praktične vještine</em> (u procesu rada, neformalno)<br>2. Obrazovanje za <em>statusnu grupu</em> (potvrđuje klasni identitet)<br>3. Obrazovanje pod <em>kontrolom birokracije</em> (formalni sustav, diplome)</div></div>

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">02 · Funkcionalistička perspektiva</div><span class="read-time">⏱ 3 min</span><div class="sec-line"></div></div>

    <!-- SVG: Manifestne i latentne funkcije -->
    <div class="av-canvas">
      <div class="av-title">⚙️ Manifestne vs latentne funkcije obrazovanja (klikni za detalje)</div>
      <svg viewBox="0 0 680 140" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto">
        <!-- Manifestne -->
        <rect x="8" y="8" width="322" height="124" rx="14" fill="rgba(39,174,96,.06)" stroke="rgba(39,174,96,.22)" stroke-width="1.5"/>
        <text x="169" y="30" text-anchor="middle" font-family="Outfit" font-size="10" fill="#27AE60" font-weight="700">MANIFESTNE FUNKCIJE</text>
        <text x="169" y="44" text-anchor="middle" font-family="Lora" font-size="8.5" fill="#A89860">Namjerne i otvorene</text>
        <g class="svg-hotspot" onclick="showSvgTt(event,'Prenošenje znanja i vrijednosti','Škola formalno prenosi znanje, vještine i kulturnu tradiciju. Durkheim: obrazovanje je most između pojedinca i heterogenog društva — unosi homogenost. Parsons: škola prenosi i opće vrijednosti (univerzalistička mjerila).')">
          <rect x="18" y="50" width="144" height="72" rx="8" fill="rgba(39,174,96,.06)" stroke="rgba(39,174,96,.15)" stroke-width="1"/>
          <text x="90" y="70" text-anchor="middle" font-family="Outfit" font-size="8.5" fill="#27AE60" font-weight="700">PRENOŠENJE</text>
          <text x="90" y="84" text-anchor="middle" font-family="Lora" font-size="8" fill="#F0E0B0">Znanje, vještine,</text>
          <text x="90" y="97" text-anchor="middle" font-family="Lora" font-size="8" fill="#F0E0B0">kulturna tradicija</text>
          <text x="90" y="116" text-anchor="middle" font-family="JetBrains Mono" font-size="7" fill="#5A4828">Durkheim · ↗</text>
        </g>
        <g class="svg-hotspot" onclick="showSvgTt(event,'Alokacijska funkcija','Škola je mehanizam selekcije — identificira najsposobnije i usmjerava ih na najvažnije pozicije u društvu (Parsons, Davis-Moore). Diploma = signal sposobnosti tržištu rada. Kritika: je li škola zaista neutralna ili favorizira djecu s više kulturnog kapitala?')">
          <rect x="172" y="50" width="148" height="72" rx="8" fill="rgba(39,174,96,.06)" stroke="rgba(39,174,96,.15)" stroke-width="1"/>
          <text x="246" y="70" text-anchor="middle" font-family="Outfit" font-size="8.5" fill="#27AE60" font-weight="700">ALOKACIJA</text>
          <text x="246" y="84" text-anchor="middle" font-family="Lora" font-size="8" fill="#F0E0B0">Selekcija sposobnih</text>
          <text x="246" y="97" text-anchor="middle" font-family="Lora" font-size="8" fill="#F0E0B0">za važne pozicije</text>
          <text x="246" y="116" text-anchor="middle" font-family="JetBrains Mono" font-size="7" fill="#5A4828">Parsons · ↗</text>
        </g>
        <!-- Latentne -->
        <rect x="350" y="8" width="322" height="124" rx="14" fill="rgba(124,92,191,.06)" stroke="rgba(124,92,191,.22)" stroke-width="1.5"/>
        <text x="511" y="30" text-anchor="middle" font-family="Outfit" font-size="10" fill="#9B59B6" font-weight="700">LATENTNE FUNKCIJE</text>
        <text x="511" y="44" text-anchor="middle" font-family="Lora" font-size="8.5" fill="#A89860">Nenamjerne i skrivene</text>
        <g class="svg-hotspot" onclick="showSvgTt(event,'Institucije za čuvanje djece','Latentna funkcija: škola drži djecu pod nadzorom dok roditelji rade. Nije to cilj obrazovnog sustava, ali je stvarna funkcija. Nema je u službenoj misiji škole, ali bez nje mnogi roditelji ne bi mogli raditi.')">
          <rect x="360" y="50" width="144" height="72" rx="8" fill="rgba(124,92,191,.06)" stroke="rgba(124,92,191,.15)" stroke-width="1"/>
          <text x="432" y="68" text-anchor="middle" font-family="Outfit" font-size="8.5" fill="#9B59B6" font-weight="700">ČUVANJE DJECE</text>
          <text x="432" y="84" text-anchor="middle" font-family="Lora" font-size="8" fill="#F0E0B0">Nadzor dok roditelji</text>
          <text x="432" y="97" text-anchor="middle" font-family="Lora" font-size="8" fill="#F0E0B0">rade</text>
          <text x="432" y="116" text-anchor="middle" font-family="JetBrains Mono" font-size="7" fill="#5A4828">Latentno · ↗</text>
        </g>
        <g class="svg-hotspot" onclick="showSvgTt(event,'Socijalne vještine i smanjenje nezaposlenosti','Latentna: škola uči socijalne vještine — sklapanje prijateljstava, komunikaciju, timski rad. Latentna: drži mlade van tržišta rada → smanjuje stopu nezaposlenosti. Nitko te vještine nije stavio u nastavni plan, ali se razvijaju sporednim putem.')">
          <rect x="514" y="50" width="148" height="72" rx="8" fill="rgba(124,92,191,.06)" stroke="rgba(124,92,191,.15)" stroke-width="1"/>
          <text x="588" y="68" text-anchor="middle" font-family="Outfit" font-size="8.5" fill="#9B59B6" font-weight="700">SOCIJALNE</text>
          <text x="588" y="80" text-anchor="middle" font-family="Outfit" font-size="8.5" fill="#9B59B6" font-weight="700">VJEŠTINE</text>
          <text x="588" y="97" text-anchor="middle" font-family="Lora" font-size="8" fill="#F0E0B0">Prijatelji, komunikacija</text>
          <text x="588" y="116" text-anchor="middle" font-family="JetBrains Mono" font-size="7" fill="#5A4828">Latentno · ↗</text>
        </g>
      </svg>
    </div>
    <div class="svg-tooltip" id="svg-tooltip" onclick="hideSvgTt()"><span class="svg-tt-close" onclick="hideSvgTt()">✕</span><div class="svg-tt-title" id="svg-tt-title"></div><div class="svg-tt-body" id="svg-tt-body"></div></div>

    <div class="box-tip"><div class="bt-ico">💡</div><div class="bt-body"><div class="bt-title">Durkheim vs Parsons — funkcionalisti</div><div class="bt-txt"><strong>Durkheim</strong>: škola je most između pojedinca i društva — unosi homogenost u heterogeno društvo. <strong>Parsons</strong>: škola je priprema za život — uči da postoje i <em>univerzalistička</em> mjerila (prema sposobnosti), ne samo partikularistička (prema poznanstvima). Plus: alokacijska funkcija = selektira talente za važne pozicije.</div></div></div>

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">03 · Konfliktna perspektiva</div>
<span class="read-time">⏱ 3 min</span><div class="sec-line"></div></div>
    <div class="pro-chip-wrap">
      <span class="pro-chip-pre">Treba ti <b>Illicheva kritika škole</b> (deschooling) kroz primjer?</span>
      <a href="/ai-profesor?ctx=s09_illich" target="_blank" rel="noopener" class="pro-chip" onclick="track('upsell_click',{ctx:'pro_chip_s09_illich',variant:'chip',target:'ai_profesor'},'conversion')"><span class="pro-chip-ico">✦</span>Pitaj AI profesora</a>
    </div>
    <div class="con scroll-hint">
      <div class="cr"><div class="ck">⚡ Althusser</div><div class="cv">Škola je <strong>najvažniji ideološki aparat države</strong> u kapitalizmu. Uvjerava radnike da je njihov položaj prirodan, nepromjenjiv i opravdan. Reproducira kapitalizam legitimirajući nejednakost.</div></div>
      <div class="cr"><div class="ck">🔗 Princip korespondencije</div><div class="cv"><strong>Bowles i Gintis</strong>: odnosi u školi su <em>korespondentni</em> onima na poslu. Djecu se uči da budu poslušna, marljiva, disciplinirana i podložna autoritetu — baš kao što će biti radnici. Škola = tvornica radnika.</div>
    <div class="pro-card">
      <div class="pro-header">
        <span class="pro-badge"><span class="pro-badge-dot"></span>Pro</span>
        <span class="pro-eyebrow">AI profesor</span>
      </div>
      <div class="pro-title">Ne razumiješ <b>Bowles/Gintis teoriju podudaranja</b>?</div>
      <div class="pro-sub">AI profesor ti pokaže kako škola "trenira" učenike za radna mjesta — poslušnost, točnost, hijerarhija.</div>
      <div class="pro-cta-row">
        <a href="/ai-profesor?ctx=s09_bowles" target="_blank" rel="noopener" class="pro-cta" onclick="track('upsell_click',{ctx:'pro_card_s09_bowles',variant:'card',target:'ai_profesor'},'conversion')">Pokreni razgovor →</a>
        <span class="pro-cta-sec">3 min odgovor · <b>u Pro planu</b></span>
      </div>
    </div>

</div>
      <div class="cr"><div class="ck">📋 Skriveni kurikulum</div>
    <div class="pro-chip-wrap">
      <span class="pro-chip-pre">Zbunjuje te <b>skriveni kurikulum</b>?</span>
      <a href="/ai-profesor?ctx=s09_kurikulum" target="_blank" rel="noopener" class="pro-chip" onclick="track('upsell_click',{ctx:'pro_chip_s09_kurikulum',variant:'chip',target:'ai_profesor'},'conversion')"><span class="pro-chip-ico">✦</span>Pitaj AI profesora</a>
    </div>

<div class="cv"><strong>Latentni nastavni program</strong> — ono što škola uči pored formalnog sadržaja: seksizam, rasizam, rodne uloge ("žene su kućanice"), poslušnost i prihvaćanje hijerarhije.</div></div>
      <div class="cr"><div class="ck">🎓 Kredencijalizam</div><div class="cv"><strong>Randall Collins</strong>: diplome su postale neophodne čak i za poslove koji ih zapravo ne zahtijevaju. Diplome signaliziraju statusnu grupu, a ne stvarne kompetencije. Inflacija diploma.</div></div>
    </div>
    <div class="box-warn"><div class="bw-ico">⚠️</div><div class="bw-body"><div class="bw-title">Maturska zamka — Althusser vs Bowles/Gintis</div><div class="bw-txt"><strong>Althusser</strong>: škola = ideološki aparat države (uvjerava radnike da je nejednakost prirodna). <strong>Bowles i Gintis</strong>: škola = korespondencija s tržištem rada (uči poslušnost). Oboje su <em>marksisti i konfliktni teoretičari</em>, ali s različitim naglaskom. Pitanje: "Tko govori o korespondenciji?" → Bowles/Gintis. "Tko govori o ideološkom aparatu?" → Althusser.</div></div></div>

    <div class="box-tip"><div class="bt-ico">&#128161;</div><div class="bt-body"><div class="bt-title">Maturski trick &mdash; Etiketiranje vs Samoispunjavajuce prorostvo</div><div class="bt-txt"><strong>Etiketiranje</strong> = nastavnik donosi zakljucak i mijenja ponasanje prema uceniku. <strong>Samoispunjavajuce prorostvo</strong> = ucenik internalizira etiketu i pocne se ponasati u skladu s njom &mdash; prorostvo se ispunjava. Oboje su INTERAKCIONISTICKI pojmovi, ali etiketiranje je uzrok, prorostvo je posljedica. Pygmalion efekt = pozitivna varijanta (ocekivanje uspjeha).</div></div></div>
    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">04 · Interakcionistička perspektiva</div><span class="read-time">⏱ 3 min</span><div class="sec-line"></div></div>
    <div class="con scroll-hint">
      <div class="cr"><div class="ck">🏷 Etiketiranje</div><div class="cv">Učitelji etiketiraju učenike kao "sposobne" ili "nesposobne" — na temelju klase, rase, spola, izgleda. Etiketa se lijepi i mijenja samokoncepciju učenika i očekivanja nastavnika.</div></div>
      <div class="cr"><div class="ck">🔮 Samoispunjavajuće proroštvo</div><div class="cv">Ako učitelj vjeruje da je učenik slab, ponašat će se prema njemu kao prema slabijem → učenik postaje slabiji. Rosenthal i Jacobson (1968.): <em>Pygmalion efekt</em> — lažno reći učiteljima da su određeni učenici "briljantni" → ti učenici zaista postignu bolji uspjeh.</div></div>
      <div class="cr"><div class="ck">🔬 Tipiziranje</div><div class="cv"><strong>Spekulacija, elaboracija i stabilizacija</strong> — učitelj formira sliku o učeniku, razvija je i ona postaje stabilna. Jednom tipiziran kao "problematičan" — teško se promijeniti.</div></div>
    </div>

    <!-- SVG: Peter Woods — učeničke strategije -->
    <div class="av-canvas">
      <div class="av-title">🎭 Peter Woods — 8 strategija prilagodbe učenika (klikni za detalje)</div>
      <svg viewBox="0 0 680 120" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto">
        <g class="svg-hotspot" onclick="showSvgTt(event,'1. Ulagivanje','Učenik se laska nastavniku — hvali ga, smije se njegovim šalama, sjedi u prvom redu. Cilj: dobiti naklonost i bolju ocjenu. Negativna konotacija kod vršnjaka — može biti socijalno marginaliziran.')">
          <rect x="4" y="8" width="78" height="104" rx="8" fill="rgba(218,165,32,.07)" stroke="rgba(218,165,32,.2)" stroke-width="1"/>
          <text x="43" y="32" text-anchor="middle" font-family="Outfit" font-size="7.5" fill="#F0C040" font-weight="700">ULAGIVANJE</text>
          <text x="43" y="50" text-anchor="middle" font-family="Lora" font-size="7" fill="#F0E0B0">Laska</text>
          <text x="43" y="64" text-anchor="middle" font-family="Lora" font-size="7" fill="#F0E0B0">nastavniku</text>
          <text x="43" y="104" text-anchor="middle" font-family="JetBrains Mono" font-size="6" fill="#5A4828">↗</text>
        </g>
        <g class="svg-hotspot" onclick="showSvgTt(event,'2. Poslušnost','Pasivno prihvaćanje školskih pravila bez propitivanja. Dolazi na nastavu, radi zadatke, ne stvara probleme. Najčešća strategija — tiha konformnost.')">
          <rect x="88" y="8" width="78" height="104" rx="8" fill="rgba(41,128,185,.07)" stroke="rgba(41,128,185,.2)" stroke-width="1"/>
          <text x="127" y="32" text-anchor="middle" font-family="Outfit" font-size="7.5" fill="#2980B9" font-weight="700">POSLUŠNOST</text>
          <text x="127" y="50" text-anchor="middle" font-family="Lora" font-size="7" fill="#F0E0B0">Pasivno</text>
          <text x="127" y="64" text-anchor="middle" font-family="Lora" font-size="7" fill="#F0E0B0">prihvaćanje</text>
          <text x="127" y="104" text-anchor="middle" font-family="JetBrains Mono" font-size="6" fill="#5A4828">↗</text>
        </g>
        <g class="svg-hotspot" onclick="showSvgTt(event,'3. Oportunizam','Pametno balansiranje između prihvaćanja školskih normi i popularnosti među vršnjacima. Prilagođava se situaciji — kad treba, radi; kad ne treba, odmara. Pragmatičan pristup.')">
          <rect x="172" y="8" width="78" height="104" rx="8" fill="rgba(39,174,96,.07)" stroke="rgba(39,174,96,.2)" stroke-width="1"/>
          <text x="211" y="32" text-anchor="middle" font-family="Outfit" font-size="7.5" fill="#27AE60" font-weight="700">OPORTUNIZAM</text>
          <text x="211" y="50" text-anchor="middle" font-family="Lora" font-size="7" fill="#F0E0B0">Balansira</text>
          <text x="211" y="64" text-anchor="middle" font-family="Lora" font-size="7" fill="#F0E0B0">norme/popularnost</text>
          <text x="211" y="104" text-anchor="middle" font-family="JetBrains Mono" font-size="6" fill="#5A4828">↗</text>
        </g>
        <g class="svg-hotspot" onclick="showSvgTt(event,'4. Ritualizam','Poštuje forme i rutine (dolazi, sjedi, piše) ali bez pravog angažmana ili razumijevanja. Prolazi kroz školu na autopilotu. Diploma kao cilj, ne znanje.')">
          <rect x="256" y="8" width="78" height="104" rx="8" fill="rgba(232,184,48,.07)" stroke="rgba(232,184,48,.2)" stroke-width="1"/>
          <text x="295" y="32" text-anchor="middle" font-family="Outfit" font-size="7.5" fill="#E8B830" font-weight="700">RITUALIZAM</text>
          <text x="295" y="50" text-anchor="middle" font-family="Lora" font-size="7" fill="#F0E0B0">Forme bez</text>
          <text x="295" y="64" text-anchor="middle" font-family="Lora" font-size="7" fill="#F0E0B0">angažmana</text>
          <text x="295" y="104" text-anchor="middle" font-family="JetBrains Mono" font-size="6" fill="#5A4828">↗</text>
        </g>
        <g class="svg-hotspot" onclick="showSvgTt(event,'5. Uzmicanje/povlačenje','Mentalno isključivanje iz školskog života — sanjari, zanima ga nešto drugo, nije prisutan duhom. Nije buntovnik, samo ga nije briga. Može vesti u dropout.')">
          <rect x="340" y="8" width="78" height="104" rx="8" fill="rgba(124,92,191,.07)" stroke="rgba(124,92,191,.2)" stroke-width="1"/>
          <text x="379" y="28" text-anchor="middle" font-family="Outfit" font-size="7" fill="#9B59B6" font-weight="700">UZMICANJE</text>
          <text x="379" y="42" text-anchor="middle" font-family="Outfit" font-size="7" fill="#9B59B6" font-weight="700">POVLAČENJE</text>
          <text x="379" y="60" text-anchor="middle" font-family="Lora" font-size="7" fill="#F0E0B0">Mentalno</text>
          <text x="379" y="73" text-anchor="middle" font-family="Lora" font-size="7" fill="#F0E0B0">isključivanje</text>
          <text x="379" y="104" text-anchor="middle" font-family="JetBrains Mono" font-size="6" fill="#5A4828">↗</text>
        </g>
        <g class="svg-hotspot" onclick="showSvgTt(event,'6. Kolonizacija','Prihvaća školu kao neizbježno zlo i pokušava izvući maksimum uz minimalan napor. Smišlja načine kako "preživjeti" — varanje, pametno izbjegavanje, minimalni rad za prolaznu ocjenu.')">
          <rect x="424" y="8" width="78" height="104" rx="8" fill="rgba(192,57,43,.07)" stroke="rgba(192,57,43,.2)" stroke-width="1"/>
          <text x="463" y="32" text-anchor="middle" font-family="Outfit" font-size="7.5" fill="#C0392B" font-weight="700">KOLONIZACIJA</text>
          <text x="463" y="50" text-anchor="middle" font-family="Lora" font-size="7" fill="#F0E0B0">Maksimum uz</text>
          <text x="463" y="64" text-anchor="middle" font-family="Lora" font-size="7" fill="#F0E0B0">min. napor</text>
          <text x="463" y="104" text-anchor="middle" font-family="JetBrains Mono" font-size="6" fill="#5A4828">↗</text>
        </g>
        <g class="svg-hotspot" onclick="showSvgTt(event,'7. Nepopustljivost','Pasivni otpor — ne sluša, ne radi, ali ne provocira otvoreno. Tihi štrajk. Razlikuje se od pobune jer nema aktivnog sukoba — samo ignoriranje i ignorancija.')">
          <rect x="508" y="8" width="80" height="104" rx="8" fill="rgba(218,165,32,.07)" stroke="rgba(218,165,32,.2)" stroke-width="1"/>
          <text x="548" y="32" text-anchor="middle" font-family="Outfit" font-size="7" fill="#DAA520" font-weight="700">NEPOPUSTLJIVOST</text>
          <text x="548" y="50" text-anchor="middle" font-family="Lora" font-size="7" fill="#F0E0B0">Pasivni</text>
          <text x="548" y="64" text-anchor="middle" font-family="Lora" font-size="7" fill="#F0E0B0">otpor</text>
          <text x="548" y="104" text-anchor="middle" font-family="JetBrains Mono" font-size="6" fill="#5A4828">↗</text>
        </g>
        <g class="svg-hotspot" onclick="showSvgTt(event,'8. Pobuna','Aktivni otpor školskom sustavu — ometanje nastave, sukob s nastavnicima, kršenje pravila. Može biti individualna ili grupna. Paul Willis: radnički dječaci koji se bune protiv škole zapravo sami sebe isključuju iz mobilnosti — ironija.')">
          <rect x="594" y="8" width="82" height="104" rx="8" fill="rgba(192,57,43,.1)" stroke="rgba(192,57,43,.3)" stroke-width="1.5"/>
          <text x="635" y="32" text-anchor="middle" font-family="Outfit" font-size="7.5" fill="#C0392B" font-weight="700">POBUNA</text>
          <text x="635" y="50" text-anchor="middle" font-family="Lora" font-size="7" fill="#F0E0B0">Aktivni</text>
          <text x="635" y="64" text-anchor="middle" font-family="Lora" font-size="7" fill="#F0E0B0">otpor</text>
          <text x="635" y="104" text-anchor="middle" font-family="JetBrains Mono" font-size="6" fill="#5A4828">↗ Willis</text>
        </g>
      </svg>
    </div>

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">05 · Obrazovanje i nejednakost</div><span class="read-time">⏱ 3 min</span><div class="sec-line"></div></div>
    <div class="prose">Obrazovni sustav reproducira društvenu nejednakost kroz nekoliko mehanizama:</div>
    <div class="con scroll-hint">
      <div class="cr"><div class="ck">🏛 Klasne subkulture</div><div class="cv">Srednja i viša klasa smatra obrazovanje bitnim i potiče djecu na ambicije. Djeca radničke klase često odustaju od višeg obrazovanja — vjeruju da im neće pomoći. Usmjerena su na <strong>sadašnjost</strong>, a ne budućnost.</div></div>
      <div class="cr"><div class="ck">🗣 Bernstein — jezični kodovi</div><div class="cv">Viša i srednja klasa: <strong>razrađeni jezični kod</strong> (eksplicitno izražavanje, jasnoća, neovisno od konteksta). Niža klasa: <strong>ograničeni jezični kod</strong> (kontekstualno, pretpostavlja zajedničko znanje). Škola potiče razrađeni kod → djeca iz niže klase su u neravnopravnom položaju.</div></div>

    <div class="av-canvas">
      <div class="av-title">&#128483; Bernstein &mdash; Razra&#273;eni vs Ograni&#269;eni jezicni kod (klikni)</div>
      <svg viewBox="0 0 680 120" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto">
        <g class="svg-hotspot" onclick="showSvgTt(event,&#x27;Razra&#273;eni jezicni kod (srednja/vi&#353;a klasa)&#x27;,&#x27;Eksplicitno izrazavanje neovisno od konteksta. Jasno i precizno &mdash; sugovornik ne mora dijeliti isto iskustvo da bi razumio. Akademski stil. Primjer: &quot;Molim te da zatvori&#353; vrata jer je hladno.&quot; Skola nagraduje ovaj kod &rarr; djeca srednje klase imaju prednost.&#x27;)">
          <rect x="8" y="10" width="318" height="100" rx="14" fill="rgba(39,174,96,.07)" stroke="rgba(39,174,96,.22)" stroke-width="1.5"/>
          <text x="167" y="35" text-anchor="middle" font-family="Outfit" font-size="10.5" fill="#27AE60" font-weight="700">RAZRA&#272;ENI KOD</text>
          <text x="167" y="53" text-anchor="middle" font-family="Lora" font-size="9" fill="#A89860">Srednja / vi&#353;a klasa</text>
          <text x="167" y="72" text-anchor="middle" font-family="Lora" font-size="9.5" fill="#F0E0B0">Eksplicitno, jasno, neovisno</text>
          <text x="167" y="88" text-anchor="middle" font-family="Lora" font-size="9.5" fill="#F0E0B0">od zajednickog konteksta</text>
          <text x="167" y="104" text-anchor="middle" font-family="JetBrains Mono" font-size="8" fill="#27AE60">Skola nagraduje ovaj kod &#8599; klikni</text>
        </g>
        <text x="340" y="62" text-anchor="middle" font-family="Outfit" font-size="18" fill="#5A4828">&#8800;</text>
        <g class="svg-hotspot" onclick="showSvgTt(event,&#x27;Ograni&#269;eni jezicni kod (ni&#382;a klasa)&#x27;,&#x27;Kontekstualni &mdash; pretpostavlja zajednicko iskustvo i znanje. Implicitno, krace recenice, vise referenci na zajednicku situaciju. Primjer: &quot;Zatvori.&quot; (podrazumijevajuci vrata). Nije manje vrijedan &mdash; ali skola ga ne nagraduje. Strukturalni, ne individualni problem.&#x27;)">
          <rect x="354" y="10" width="318" height="100" rx="14" fill="rgba(192,57,43,.07)" stroke="rgba(192,57,43,.22)" stroke-width="1.5"/>
          <text x="513" y="35" text-anchor="middle" font-family="Outfit" font-size="10.5" fill="#C0392B" font-weight="700">OGRANI&#268;ENI KOD</text>
          <text x="513" y="53" text-anchor="middle" font-family="Lora" font-size="9" fill="#A89860">Ni&#382;a klasa</text>
          <text x="513" y="72" text-anchor="middle" font-family="Lora" font-size="9.5" fill="#F0E0B0">Kontekstualni, implicitan,</text>
          <text x="513" y="88" text-anchor="middle" font-family="Lora" font-size="9.5" fill="#F0E0B0">pretpostavlja dijeljeni kontekst</text>
          <text x="513" y="104" text-anchor="middle" font-family="JetBrains Mono" font-size="8" fill="#C0392B">Skola ga ne nagraduje &#8599; klikni</text>
        </g>
      </svg>
    </div>

      <div class="cr"><div class="ck">📚 Kulturni kapital (Bourdieu)</div><div class="cv">Djeca iz viših klasa imaju kulturni kapital (znanje, navike, stil) <strong>sličan učiteljima</strong> → bolji uspjeh. Sustav reproducira nejednakost jer nagrađuje kulturni kapital koji djeca niže klase nemaju.</div></div>
      <div class="cr"><div class="ck">📍 Pozicijska teorija</div><div class="cv">Djeca su sklona postići istu razinu obrazovanja kao roditelji — "vagu" prednosti i mane. Djete niže klase koje bi postalo liječnik moralo bi se preseliti, izgubiti veze s obitelji i prijateljima. Racionalna kalkulacija ostanka na nižoj razini.</div></div>
    </div>

    <div class="box-tip"><div class="bt-ico">&#128161;</div><div class="bt-body"><div class="bt-title">Maturski trick &mdash; Bernstein, Bourdieu i klasna nejednakost</div><div class="bt-txt"><strong>Bernstein</strong> = LINGVISTICKI mehanizam nejednakosti (jezik). <strong>Bourdieu</strong> = KULTURNI mehanizam (kapital, navike, stil). Oba govore o tome zasto djeca nize klase postizu slabije rezultate &mdash; ali kroz razlicite mehanizme. <strong>Pozicijska teorija</strong>: racionalna kalkulacija, ne nesposobnost. Pitanje: &quot;Tko govori o jezicnim kodovima?&quot; &rarr; uvijek Bernstein. &quot;Tko govori o kulturnom kapitalu?&quot; &rarr; uvijek Bourdieu.</div></div></div>
    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">06 · Jednakost u obrazovanju</div><span class="read-time">⏱ 2 min</span><div class="sec-line"></div></div>
    <div class="prose"><strong>Julia Evetts</strong> razlikuje tri koncepcije jednakosti u obrazovanju:</div>
    <div class="sg">
      <div class="sc"><div class="sc-ico si-am">ŠANSE</div><div class="sc-name">Jednakost šansi</div><div class="sc-desc">Jednaka utrka, ali ne i jednaki start. Svi imaju pravo ući u sustav, ali ne polaze s iste pozicije. Formalna jednakost bez materijalne.</div></div>
      <div class="sc"><div class="sc-ico si-ho">REZULTATI</div><div class="sc-name">Jednakost rezultata</div><div class="sc-desc">Napredniji moraju više napraviti da bi svi postigli jednak rezultat. Kompenzacijska logika: dati više onima koji imaju manje.</div></div>
      <div class="sc"><div class="sc-ico si-v">DISKRIMINACIJA</div><div class="sc-name">Pozitivna diskriminacija</div><div class="sc-desc">Kompenzacijsko obrazovanje — dodatna sredstva i podrška za deprivirane učenike i škole kako bi se izravnale startne nejednakosti.</div></div>
      <div class="sc"><div class="sc-ico si-r">KREDENCIJALIZAM</div><div class="sc-name">Kredencijalizam (Collins)</div><div class="sc-desc">Zahtjev da se za određeni posao ima diploma — čak i kad posao to ne zahtijeva. Inflacija diploma — sve je više diplomiranih, ali vrijednost opada.</div></div>
      <div class="sc"><div class="sc-ico si-am">WILLIS</div><div class="sc-name">Willis &mdash; Learning to Labour</div><div class="sc-desc">Paul Willis: radnički dječaci koji se bune protiv skole zapravo sami sebe iskljucuju iz mobilnosti. Ironija: otpor sustavu reproducira nejednakost.</div></div>
      <div class="sc"><div class="sc-ico si-ho">BERNSTEIN</div><div class="sc-name">Bernstein &mdash; 2 koda</div><div class="sc-desc">Razrađeni kod (srednja klasa: eksplicitno, jasno) vs ograničeni (niza klasa: kontekstualni). Skola nagraduje razrađeni &rarr; djeca nize klase u neravnopravnom polozaju.</div></div>
      <div class="sc"><div class="sc-ico si-v">POZ. DISKR.</div><div class="sc-name">Pozitivna diskriminacija</div><div class="sc-desc">Kompenzacijsko obrazovanje &mdash; dodatna sredstva za deprivirane ucenike i skole. Evetts: jednakost rezultata zahtijeva nejednaki input. Kontroverzno.</div></div>
      <div class="sc"><div class="sc-ico si-b">NEFORMALNO</div><div class="sc-name">Neformalno obrazovanje</div><div class="sc-desc">Van formalnih institucija &mdash; ucenje na poslu, samoobrazovanje, online tecajevi. Collins tip 1: obrazovanje za prakticne vjestine. Sve vaznije u digitalnom dobu.</div></div>
    </div>

    <div class="av-canvas">
      <div class="av-title">&#9878;&#65039; Tri perspektive na obrazovanje &mdash; klikni za usporedbu</div>
      <svg viewBox="0 0 680 130" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto">
        <g class="svg-hotspot" onclick="showSvgTt(event,&#x27;Funkcionalizam &mdash; obrazovanje je nuzno&#x27;,&#x27;Durkheim: most izmedju pojedinca i drustva. Parsons: priprema za zivot, alokacija talenata, universalisticka mjerila. Obrazovanje je FUNKCIONALNO i korisno za cijelo drustvo. Kritika: zanemaruje kako sustav reproducira nejednakost.&#x27;)">
          <rect x="8" y="10" width="206" height="110" rx="14" fill="rgba(39,174,96,.07)" stroke="rgba(39,174,96,.22)" stroke-width="1.5"/>
          <text x="111" y="34" text-anchor="middle" font-family="Outfit" font-size="10" fill="#27AE60" font-weight="700">FUNKCIONALIZAM</text>
          <text x="111" y="52" text-anchor="middle" font-family="Lora" font-size="8.5" fill="#A89860">Durkheim · Parsons</text>
          <text x="111" y="70" text-anchor="middle" font-family="Lora" font-size="9" fill="#F0E0B0">Obrazovanje je nuzno</text>
          <text x="111" y="86" text-anchor="middle" font-family="Lora" font-size="9" fill="#F0E0B0">Prenosi vrijednosti</text>
          <text x="111" y="102" text-anchor="middle" font-family="Lora" font-size="9" fill="#F0E0B0">Selektira talente</text>
          <text x="111" y="118" text-anchor="middle" font-family="JetBrains Mono" font-size="7.5" fill="#5A4828">Skola = meritokracija &#8599;</text>
        </g>
        <g class="svg-hotspot" onclick="showSvgTt(event,&#x27;Konfliktna perspektiva &mdash; reprodukcija nejednakosti&#x27;,&#x27;Althusser: ideoloski aparat drzave. Bowles/Gintis: korespondencija s radom. Skriveni kurikulum: poslušnost, rodne uloge. Kredencijalizam: inflacija diploma. Obrazovanje REPRODUCIRA nejednakost i kapitalizam. Kritika: ignorira stvarne uspjehe mobilnosti.&#x27;)">
          <rect x="237" y="10" width="206" height="110" rx="14" fill="rgba(192,57,43,.07)" stroke="rgba(192,57,43,.22)" stroke-width="1.5"/>
          <text x="340" y="34" text-anchor="middle" font-family="Outfit" font-size="10" fill="#C0392B" font-weight="700">KONFLIKTNA</text>
          <text x="340" y="52" text-anchor="middle" font-family="Lora" font-size="8.5" fill="#A89860">Althusser · Bowles/Gintis</text>
          <text x="340" y="70" text-anchor="middle" font-family="Lora" font-size="9" fill="#F0E0B0">Reproducira nejednakost</text>
          <text x="340" y="86" text-anchor="middle" font-family="Lora" font-size="9" fill="#F0E0B0">Ideoloski aparat</text>
          <text x="340" y="102" text-anchor="middle" font-family="Lora" font-size="9" fill="#F0E0B0">Skriveni kurikulum</text>
          <text x="340" y="118" text-anchor="middle" font-family="JetBrains Mono" font-size="7.5" fill="#5A4828">Skola = kapitalizam &#8599;</text>
        </g>
        <g class="svg-hotspot" onclick="showSvgTt(event,&#x27;Interakcionizam &mdash; mikro razina&#x27;,&#x27;Etiketiranje, tipiziranje, samoispunjavajuce prorostvo. Woods: 8 strategija prilagodbe. Fokus na SVAKODNEVNE INTERAKCIJE u ucionici. Sto se zaista dogadja izmedju nastavnika i ucenika? Kritika: previse mikrorazina, ignorira strukturu.&#x27;)">
          <rect x="466" y="10" width="206" height="110" rx="14" fill="rgba(124,92,191,.07)" stroke="rgba(124,92,191,.22)" stroke-width="1.5"/>
          <text x="569" y="34" text-anchor="middle" font-family="Outfit" font-size="10" fill="#9B59B6" font-weight="700">INTERAKCIONIZAM</text>
          <text x="569" y="52" text-anchor="middle" font-family="Lora" font-size="8.5" fill="#A89860">Becker · Woods · Rosenthal</text>
          <text x="569" y="70" text-anchor="middle" font-family="Lora" font-size="9" fill="#F0E0B0">Mikro razina</text>
          <text x="569" y="86" text-anchor="middle" font-family="Lora" font-size="9" fill="#F0E0B0">Etiketiranje</text>
          <text x="569" y="102" text-anchor="middle" font-family="Lora" font-size="9" fill="#F0E0B0">Samoispunjavajuce prorostvo</text>
          <text x="569" y="118" text-anchor="middle" font-family="JetBrains Mono" font-size="7.5" fill="#5A4828">Skola = interakcije &#8599;</text>
        </g>
      </svg>
    </div>

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">07 · Perspektive — usporedba</div><span class="read-time">⏱ 2 min</span><div class="sec-line"></div></div>
    <div class="con scroll-hint">
      <div class="cr"><div class="ck">⚙️ Funkcionalizam</div><div class="cv">Obrazovanje je <strong>nužno i korisno</strong>: prenosi vrijednosti, selektira talente, integrira društvo. Škola = meritokracija.</div></div>
      <div class="cr"><div class="ck">⚡ Konfliktna</div><div class="cv">Obrazovanje <strong>reproducira nejednakost</strong>: ideološki aparat, korespondencija s radom, skriveni kurikulum. Škola = reprodukcija kapitalizma.</div></div>
      <div class="cr"><div class="ck">🔬 Interakcionizam</div><div class="cv">Fokus na <strong>mikro razinu</strong>: etiketiranje, tipiziranje, samoispunjavajuće proroštvo. Škola = prostor svakodnevnih interakcija s posljedicama.</div></div>
    </div>

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">08 · Medunarodni kontekst i reprodukcija</div><span class="read-time">&#9201; 2 min</span><div class="sec-line"></div></div>
    <div class="con scroll-hint">
      <div class="cr"><div class="ck">&#127758; PISA / TIMSS</div><div class="cv"><strong>PISA</strong> (Programme for International Student Assessment) = OECD-ov test pismenosti 15-godisnjaka u matematici, jeziku i znanosti. Mjeri nejednakosti u ishodima obrazovanja medju drzavama. <strong>TIMSS</strong> = slican test za 4. i 8. razred. Pokazuju da nordijske drzave i Azija konzistentno postizu visoke rezultate.</div></div>
      <div class="cr"><div class="ck">&#128218; Privatno vs javno</div><div class="cv">Privatne skole imaju vise resursa, manje razreda, bolje opremljene nastavnike &rarr; bolja postignuca. Kritika: reproduciraju klasnu nejednakost. U UK-u: Eton i Oxford <em>pipeline</em> &rarr; elita se reproducira.</div></div>
      <div class="cr"><div class="ck">&#128260; Willis &mdash; ironija otpora</div><div class="cv">Paul Willis (<em>Learning to Labour</em>, 1977.): radnicki djecaci svjesno odbijaju skolski sustav kao alijeniran i beskoristan. No, upravo tim otporom sami sebe iskljucuju iz mobilnosti i reproduciraju svoju klasnu poziciju. Ironija: subverzija potvrduje nejednakost.</div></div>
    </div>

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">09 · Maturski primjeri</div><span class="read-time">⏱ 3 min</span><div class="sec-line"></div></div>
    <div class="mat-ex">
      <div class="mat-ex-hd"><div class="mat-ex-title">📝 Primjer 1 — Višestruki izbor</div><div class="mat-ex-type">Bowles/Gintis · Korespondencija · 1 bod</div></div>
      <div class="mat-ex-body">
        <div class="mat-ex-q">Bowles i Gintis tvrde da škola priprema djecu za tržište rada kroz "princip korespondencije". Što to znači?</div>
        <div class="mat-ex-opts">
          <div class="mat-ex-opt"><span class="opt-letter">A.</span> Škola selektira najsposobnije za važne pozicije</div>
          <div class="mat-ex-opt correct"><span class="opt-letter">B.</span> Odnosi u školi odgovaraju odnosima na radnom mjestu ✓</div>
          <div class="mat-ex-opt"><span class="opt-letter">C.</span> Škola je most između pojedinca i društva</div>
          <div class="mat-ex-opt"><span class="opt-letter">D.</span> Diplome signaliziraju statusnu grupu</div>
        </div>
        <button class="mat-ex-reveal" onclick="this.style.display='none';document.getElementById('mx1').classList.add('show')">Prikaži analizu →</button>
        <div class="mat-ex-analysis" id="mx1"><div class="mat-ex-analysis-title">Zašto B?</div><div class="mat-ex-analysis-txt">Princip korespondencije (Bowles/Gintis): odnosi u školi KORESPONDIRAJU onima na poslu. U školi: učitel ima autoritet, učenici su podređeni, rade za ocjene. Na poslu: šef ima autoritet, radnici su podređeni, rade za novac. Škola uči poslušnost i prihvaćanje hijerarhije.</div></div>
      </div>
    </div>
    <div class="mat-ex">
      <div class="mat-ex-hd"><div class="mat-ex-title">📝 Primjer 2 — Višestruki izbor</div><div class="mat-ex-type">Samoispunjavajuće proroštvo · 1 bod</div></div>
      <div class="mat-ex-body">
        <div class="mat-ex-q">Rosenthal i Jacobson (1968.) lažno su rekli učiteljima da su određeni nasumično odabrani učenici "briljantni". Koji je fenomen opisan?</div>
        <div class="mat-ex-opts">
          <div class="mat-ex-opt"><span class="opt-letter">A.</span> Kredencijalizam</div>
          <div class="mat-ex-opt"><span class="opt-letter">B.</span> Skriveni kurikulum</div>
          <div class="mat-ex-opt correct"><span class="opt-letter">C.</span> Samoispunjavajuće proroštvo (Pygmalion efekt) ✓</div>
          <div class="mat-ex-opt"><span class="opt-letter">D.</span> Princip korespondencije</div>
        </div>
        <button class="mat-ex-reveal" onclick="this.style.display='none';document.getElementById('mx2').classList.add('show')">Prikaži analizu →</button>
        <div class="mat-ex-analysis" id="mx2"><div class="mat-ex-analysis-title">Pygmalion efekt:</div><div class="mat-ex-analysis-txt">Samoispunjavajuće proroštvo (Thomas teorem): ako učitelj vjeruje da je učenik briljant, ponašat će se prema njemu drugačije → učenik zaista postigne bolji uspjeh. Rosenthal i Jacobson su eksperimentalno potvrdili da očekivanja nastavnika utječu na postignuća učenika.</div></div>
      </div>
    </div>
    <div class="mat-ex">
      <div class="mat-ex-hd"><div class="mat-ex-title">📝 Primjer 3 — Kratki odgovor</div><div class="mat-ex-type">Bernstein · Jezični kodovi · 1 bod</div></div>
      <div class="mat-ex-body">
        <div class="mat-ex-q">Bernstein razlikuje "razrađeni" i "ograničeni" jezični kod. Objasni razliku i kako to utječe na nejednakost u obrazovanju.</div>
        <div style="font-family:var(--mono);font-size:11px;color:var(--amber-l);padding:8px 14px;background:var(--dim-am);border:1px solid var(--bd-am);border-radius:var(--r2);display:inline-block;margin-bottom:12px">Razrađeni = eksplicitno, kontekstualno neovisno (srednja klasa). Ograničeni = implicitno, kontekstualno (niža klasa). Škola potiče razrađeni → neravnopravnost.</div>
        <button class="mat-ex-reveal" onclick="this.style.display='none';document.getElementById('mx3').classList.add('show')">Prikaži analizu →</button>
        <div class="mat-ex-analysis" id="mx3"><div class="mat-ex-analysis-title">Detalji:</div><div class="mat-ex-analysis-txt"><strong>Razrađeni</strong> (srednja/viša klasa): eksplicitno izražavanje, jasno objašnjava bez pretpostavljanja konteksta, akademski. <strong>Ograničeni</strong> (niža klasa): podrazumijeva zajedničko iskustvo, kontekstualan, konkretan. Škola nagrađuje razrađeni → djeca niže klase su strukturno u lošijem položaju.</div></div>
      </div>
    </div>

    <div class="print-header"><h1>Maturiraj.hr — Sociologija S09</h1><p>Obrazovanje i školstvo · Zapamti u 30 sekundi</p></div>
    <div class="box-20" id="zapamti-box">
      <div class="b20-lbl" style="display:flex;justify-content:space-between;align-items:center"><span>⚡ Zapamti u 30 sekundi</span><button class="print-btn no-print" onclick="printZapamti()">🖨 Isprintaj</button></div>
      <ul class="b20-list">
        <li class="b20-item"><span class="b20-dot"></span><strong>Durkheim</strong>: škola je most između pojedinca i društva — unosi homogenost</li>
        <li class="b20-item"><span class="b20-dot"></span><strong>Parsons</strong>: škola = priprema za život, univerzalistička mjerila, alokacijska funkcija</li>
        <li class="b20-item"><span class="b20-dot"></span><strong>Manifest. fje</strong>: prenošenje znanja, alokacija | <strong>Latentne</strong>: čuvanje djece, socijalne vještine, smanjenje nezaposlenosti</li>
        <li class="b20-item"><span class="b20-dot"></span><strong>Althusser</strong>: škola = ideološki aparat države (uvjerava da je nejednakost prirodna)</li>
        <li class="b20-item"><span class="b20-dot"></span><strong>Bowles/Gintis</strong>: princip korespondencije — škola uči poslušnost i hijerarhiju za radno mjesto</li>
        <li class="b20-item"><span class="b20-dot"></span><strong>Skriveni kurikulum</strong>: ono što škola uči pored formalnog — seksizam, rasizam, poslušnost</li>
        <li class="b20-item"><span class="b20-dot"></span><strong>Samoispunjavajuće proroštvo</strong>: učiteljeva očekivanja utječu na postignuća (Rosenthal/Jacobson, Pygmalion efekt)</li>
        <li class="b20-item"><span class="b20-dot"></span><strong>Bernstein</strong>: razrađeni kod (srednja klasa, eksplicitno) vs ograničeni (niža klasa, kontekstualni)</li>
        <li class="b20-item"><span class="b20-dot"></span><strong>Bourdieu</strong>: kulturni kapital djece viših klasa sličniji učiteljima → reprodukcija nejednakosti</li>
        <li class="b20-item"><span class="b20-dot"></span><strong>Kredencijalizam</strong> (Collins): diplome neophodne i kad posao to ne zahtijeva — inflacija diploma</li>
        <li class="b20-item"><span class="b20-dot"></span><strong>Willis</strong> (Learning to Labour): radnički dječaci odbijaju skolu → reproduciraju klasni položaj — ironija otpora</li>
        <li class="b20-item"><span class="b20-dot"></span><strong>Evetts</strong>: jednakost šansi (jednaka utrka) · jednakost rezultata (kompenzacija) · pozitivna diskriminacija</li>
        <li class="b20-item"><span class="b20-dot"></span><strong>PISA</strong> (OECD): međunarodni test pismenosti 15-godišnjaka — mjeri nejednakosti među državama</li>
      </ul>
    </div>

    <a href="/discere/sociologija" target="_blank" rel="noopener" class="discere-banner">
      <div class="discere-logo">D</div>
      <div class="discere-body"><div class="discere-tag">⭐ Discere</div><div class="discere-title">Maturalni zadaci o obrazovanju (2010.–2025.)</div><div class="discere-sub">Durkheim · Bowles/Gintis · Bernstein · Bourdieu · etiketiranje</div></div>
      <span class="discere-cta">Vježbaj →</span>
    </a>
    <div style="background:var(--card);border:1px solid var(--bd-am);border-radius:22px;padding:24px 28px;margin:26px 0;display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;position:relative;overflow:hidden"><div style="position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,var(--amber),var(--honey),transparent)"></div><div><div style="font-family:var(--display);font-size:8px;color:var(--amber);letter-spacing:2.5px;text-transform:uppercase;margin-bottom:6px">→ Sljedeće poglavlje</div><div style="font-family:var(--serif);font-size:18px;font-weight:600;color:var(--t1);margin-bottom:4px">S10 · Religija i ideologija</div><div style="font-family:var(--serif);font-size:13px;color:var(--t2)">Durkheim, Marx, Weber · sveto/profano · sekularizacija</div></div><span style="padding:11px 24px;background:linear-gradient(135deg,var(--amber-d),var(--amber),var(--honey));color:#0C0A04;border-radius:var(--r2);font-family:var(--display);font-size:10px;font-weight:700;letter-spacing:1.5px;cursor:pointer;text-transform:uppercase">Nastavi →</span></div>
    
    <div class="auth-box">
      <div class="auth-ico">🇭🇷</div>
      <div class="auth-body">
        <div class="auth-ttl">Usklađeno s NCVVO katalogom · Potpodručje 3.3: <em>Obrazovanje kao društvena institucija</em></div>
        <div class="auth-txt">Sadržaj ove skripte prati službeni <strong>Ispitni katalog za državnu maturu — Sociologija</strong> koji izdaje Nacionalni centar za vanjsko vrednovanje obrazovanja.</div>
        <div class="auth-links">
          <a href="https://www.ncvvo.hr/ispitni-katalozi-za-drzavnu-maturu-2026-2027/" target="_blank" rel="noopener noreferrer" class="auth-link" onclick="track('ext_link_click',{target:'ncvvo_katalozi'},'engagement')">Svi katalozi 2026/2027 →</a>
          <a href="https://www.ncvvo.hr/wp-content/uploads/2026/09/SOC-2027.pdf" target="_blank" rel="noopener noreferrer" class="auth-link" onclick="track('ext_link_click',{target:'ncvvo_soc_pdf'},'engagement')">Sociologija · PDF →</a>
        </div>
      </div>
    </div>
    <div class="nav-row"><a class="nb" href="#" onclick="history.back();return false">← S08</a><button class="nb primary" onclick="sw(1)">Perspektive →</button></div>
  </div>

  <!-- TAB 1 · SCENARIJI -->
  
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

    

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">02 · Kako 3 perspektive gledaju obrazovanje i školstvo</div><div class="sec-line"></div></div>
    <div class="prose">Obrazovanje je <strong>idealno polje</strong> za demonstraciju 3 perspektive — možeš ga iskoristiti u esejima bilo koje teme.</div>

    <div style="overflow-x:auto;margin:14px 0" class="scroll-hint">
    <div class="cmp" style="grid-template-columns:minmax(100px,22%) 1fr 1fr 1fr;min-width:640px">
      <div class="cmp-cell cmp-hd">Aspekt</div>
      <div class="cmp-cell cmp-hd">⚙️ Funkcionalizam</div>
      <div class="cmp-cell cmp-hd">⚡ Konfliktna</div>
      <div class="cmp-cell cmp-hd">🎭 Interakcionizam</div>

      <div class="cmp-cell"><strong>Kako gledaju</strong></div>
      <div class="cmp-cell">Škola = <em>selekcija talenata</em> + prijenos vrijednosti. Meritokracija: najbolji rastu, neuspješni ostaju.</div>
      <div class="cmp-cell">Škola = <em>reprodukcija klasne nejednakosti</em>. Bowles/Gintis: skriveni kurikulum uči poslušnost za kapitalistički rad.</div>
      <div class="cmp-cell">Škola = <em>arena tipiziranja</em>. Učitelji etiketiraju djecu („pametni", „ne-akademski") → samoispunjujuće proročanstvo.</div>

      <div class="cmp-cell"><strong>Ključni autori</strong></div>
      <div class="cmp-cell"><em>Durkheim (moralno obrazovanje), Parsons, Davis-Moore</em></div>
      <div class="cmp-cell"><em>Bowles i Gintis (teorija podudaranja), Bourdieu (kulturni kapital), Willis</em></div>
      <div class="cmp-cell"><em>Rosenthal i Jacobson (Pygmalion effect), Keddie</em></div>
    </div>
    </div>

    <div class="box-tip"><div class="bt-ico">💡</div><div class="bt-body"><div class="bt-title">Maturski trick za prepoznavanje</div><div class="bt-txt"><strong>Funk:</strong> „selekcija talenata", „meritokracija" → Durkheim/Parsons.<br><strong>Konflikt:</strong> „skriveni kurikulum", „kulturni kapital" → Bowles-Gintis/Bourdieu.<br><strong>Inter:</strong> „tipiziranje", „samoispunjujuće proročanstvo" → Rosenthal-Jacobson.</div></div></div>

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">03 · Maturski primjer</div><div class="sec-line"></div></div>
    <div class="mat-ex">
      <div class="mat-ex-hd"><div class="mat-ex-title">📝 Primjer — prepoznaj perspektivu</div><div class="mat-ex-type">S09 perspektiva · 1 bod</div></div>
      <div class="mat-ex-body">
        <div class="mat-ex-q">„Učitelji nesvjesno favoriziraju učenike koji govore jezikom srednje klase — njih etiketiraju kao ‚inteligentnije‘, što utječe na ocjene." Koja perspektiva?</div>
        <button class="mat-ex-reveal" onclick="this.style.display='none';document.getElementById('persp-s09-mat').classList.add('show')">Prikaži odgovor →</button>
        <div class="mat-ex-analysis" id="persp-s09-mat"><div class="mat-ex-analysis-title">Odgovor:</div><div class="mat-ex-analysis-txt">Interakcionizam (tipiziranje) + Bourdieu (kulturni kapital). Djeca radničke klase manjkaju „školski jezik" → etiketirana kao manje sposobna.</div></div>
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
    <div class="prose">Na pravoj maturi dobiješ <strong>situaciju iz života</strong> i moraš prepoznati pojam. Evo 10 treninga:</div>
    <div class="scn-prog"><div class="scn-prog-fill" id="scn-prog-fill" style="width:0%"></div></div>
    <div class="mat-ex"><div class="mat-ex-hd"><div class="mat-ex-title">🔍 Scenarij</div><div class="mat-ex-type" id="scn-counter">1 / 10</div></div><div class="mat-ex-body"><div id="scn-text" style="font-family:var(--serif);font-size:14.5px;color:var(--t1);line-height:1.8;margin-bottom:16px;padding:14px;background:rgba(218,165,32,.04);border-radius:var(--r2);border-left:3px solid var(--amber)"></div><div id="scn-q" class="mat-ex-q"></div><div id="scn-opts" class="sc-opts"></div><div id="scn-fb" class="sc-fb"></div><div style="text-align:center;margin-top:14px"><button id="scn-next" onclick="scnNext()" class="mat-ex-reveal" style="display:none">Sljedeći scenarij →</button></div><div id="scn-score" style="display:none"></div></div></div>
    <div class="discere-mini"><div style="width:24px;height:24px;border-radius:6px;background:linear-gradient(135deg,#DAA520,#f5d170);display:flex;align-items:center;justify-content:center;font-family:var(--display);font-size:12px;font-weight:900;color:#120900;flex-shrink:0">D</div><span><strong>Discere:</strong> Vježbaj s pravim maturalnim scenarijima</span><a href="/discere/sociologija" target="_blank" rel="noopener">Otvori →</a></div>
    <div class="nav-row"><button class="nb" onclick="sw(1)">← Perspektive</button><button class="nb primary" onclick="sw(3)">Kartice →</button></div>
  </div>

  <!-- TAB 2 · FLASHCARDS -->
  <div class="layer" id="l3">
    <div class="slbl">Flip kartice — s praćenjem znanja</div>
    <div class="fc-controls"><button class="fc-btn" onclick="fcShuffle()">🔀 Promiješaj</button><button class="fc-btn" onclick="fcReset()">🔄 Resetiraj</button><button class="fc-btn" onclick="fcShowAll()">👁 Pokaži sve</button><button class="fc-btn" onclick="fcFlipBack()">🔄 Zatvori sve</button><div class="fc-stats"><span class="fc-knew" id="fc-knew-n">0</span> znao <span class="fc-didnt" id="fc-didnt-n">0</span> ne znam <span style="color:var(--t3)" id="fc-remaining">/ 18</span></div></div>
    <div class="fc-grid" id="fc-container"></div>
    <div class="fc-done" id="fc-done"><div class="fc-done-num" id="fc-done-num">0/0</div><div class="fc-done-txt" id="fc-done-txt">Rezultat</div><div style="margin-top:12px"><button class="fc-btn" onclick="fcReset()" style="padding:8px 20px">🔄 Ponovi neznane</button></div></div>
    <div class="nav-row"><button class="nb" onclick="sw(2)">← Scenariji</button><button class="nb primary" onclick="sw(4)">Drill →</button></div>
  </div>

  <!-- TAB 3 · DRILL -->
  <div class="layer" id="l4">
    <div class="slbl">Speed drill — odgovori brzo</div>
    <div class="drill-wrap">
      <div class="drill-hd"><div class="drill-lvl">⚡ OBRAZOVANJE DRILL</div><div style="display:flex;gap:8px;align-items:center"><div class="drill-timer" id="drill-timer">0:00</div><span class="drill-wrong-badge" id="drill-wrong-badge" style="display:none">0 ✗</span><div id="drill-prog">1 / 20</div></div></div>
      <div class="drill-body"><div class="drill-q" id="drill-q">Učitavanje...</div><div id="drill-fb" class="drill-fb"></div><div class="drill-opts" id="drill-opts"></div><button class="drill-next" id="drill-next" onclick="drillNext()">Sljedeće →</button></div>
      <div class="drill-bar"><div class="drill-bar-fill" id="drill-fill" style="width:0%"></div></div>
      <div class="drill-best" id="drill-best"></div>
      <div style="text-align:center"><button class="drill-retry-wrong" id="drill-retry-wrong" onclick="drillRetryWrong()">🎯 Ponovi pogrešne</button></div>
    </div>
    <div class="nav-row"><button class="nb" onclick="sw(3)">← Kartice</button><button class="nb primary" onclick="sw(5)">Poveži →</button></div>
  </div>

  <!-- TAB 4 · POVEŽI -->
  <div class="layer" id="l5">
    <div class="slbl">Poveži pojam s definicijom</div>
    <div class="mg-diff"><span class="mg-diff-lbl">Težina:</span><button class="mg-diff-btn" id="md-4" onclick="setMatchDiff(4)">Lako (4)</button><button class="mg-diff-btn active" id="md-6" onclick="setMatchDiff(6)">Srednje (6)</button><button class="mg-diff-btn" id="md-8" onclick="setMatchDiff(8)">Teško (8)</button></div>
    <div style="background:var(--card);border:1px solid var(--bdm);border-radius:var(--r4);overflow:hidden;margin:16px 0"><div style="padding:13px 18px;border-bottom:1px solid var(--bd);display:flex;align-items:center;justify-content:space-between"><div style="font-family:var(--display);font-size:9px;font-weight:600;letter-spacing:2px;color:var(--amber);text-transform:uppercase">🎯 Poveži — <span id="mg-count">6</span> parova</div><div style="display:flex;align-items:center;gap:8px"><span class="match-timer" id="match-timer">0:00</span><div style="font-family:var(--mono);font-size:10.5px;color:var(--amber-l);font-weight:700" id="mg-sc">0 / 6</div></div></div><div style="padding:18px"><div class="mg-cols"><div><div style="font-family:var(--mono);font-size:9px;color:var(--t3);letter-spacing:1.5px;text-transform:uppercase;margin-bottom:8px;padding-bottom:6px;border-bottom:1px solid var(--bd)">Pojam</div><div id="mg-left"></div></div><div><div style="font-family:var(--mono);font-size:9px;color:var(--t3);letter-spacing:1.5px;text-transform:uppercase;margin-bottom:8px;padding-bottom:6px;border-bottom:1px solid var(--bd)">Definicija</div><div id="mg-right"></div></div></div><div style="text-align:center;font-family:var(--serif);font-size:13px;color:var(--t2);margin-top:14px;min-height:22px" id="mg-fb">Klikni pojam, pa definiciju.</div><div style="text-align:center"><button id="mg-reset" onclick="matchReset()" style="display:none;margin:10px auto 0;padding:7px 18px;border:1px solid var(--bd-am);background:var(--dim-am);color:var(--amber-l);border-radius:var(--r2);font-family:var(--mono);font-size:10.5px;cursor:pointer">🔄 Igraj ponovo</button></div></div></div>
    <div class="nav-row"><button class="nb" onclick="sw(4)">← Drill</button><button class="nb primary" onclick="sw(6)">Kviz →</button></div>
  </div>

  <!-- TAB 5 · KVIZ -->
  <div class="layer" id="l6">
    <div class="slbl">Provjera znanja — 18 pitanja</div>
    <div style="display:flex;gap:8px;margin-bottom:14px;flex-wrap:wrap"><button class="fc-btn" onclick="shuffleQuiz()">🔀 Promiješaj</button><button class="fc-btn" onclick="restartQuiz()">🔄 Resetiraj</button></div>
    <div style="background:var(--card);border:1px solid var(--bdm);border-radius:var(--r3);padding:14px 18px;margin-bottom:16px"><div style="font-family:var(--display);font-size:9px;font-weight:600;letter-spacing:2px;color:var(--amber);text-transform:uppercase;margin-bottom:10px;display:flex;justify-content:space-between;align-items:center"><span>📈 Povijest rezultata</span><span onclick="clearHistory()" style="font-family:var(--mono);font-size:9px;color:var(--t3);cursor:pointer;padding:2px 8px;border:1px solid var(--bd);border-radius:3px">Obriši</span></div><div id="qh-body"><div style="font-family:var(--serif);font-size:12px;color:var(--t3);font-style:italic" id="qh-empty">Još nema rezultata — riješi kviz prvi put.</div></div></div>
    <div class="quiz-prog-label"><span id="quiz-prog-txt">0 / 18 odgovoreno</span></div>
    <div class="quiz-prog-bar"><div class="quiz-prog-fill" id="quiz-prog-fill" style="width:0%"></div></div>
    <div id="quiz-container"></div>
    <div class="score-box" id="score"><div class="score-num" id="snum">0/0</div><div class="score-lbl" id="slbl2">Rezultat</div><div class="score-btns"><button class="nb primary" onclick="restartQuiz()">🔄 Ponovi</button><button class="nb" id="retry-btn" onclick="startRetry()" style="display:none">🎯 Ponovi pogrešne</button></div></div>
    <div class="discere-mini"><div style="width:24px;height:24px;border-radius:6px;background:linear-gradient(135deg,#DAA520,#f5d170);display:flex;align-items:center;justify-content:center;font-family:var(--display);font-size:12px;font-weight:900;color:#120900;flex-shrink:0">D</div><span>Više zadataka? <strong>Discere</strong> ima sve o obrazovanju.</span><a href="/discere/sociologija" target="_blank" rel="noopener">Otvori →</a></div>
    <div class="nav-row"><button class="nb" onclick="sw(5)">← Poveži</button><button class="nb primary" onclick="sw(7)">Checkpoint →</button></div>
  </div>

  <!-- TAB 6 · CHECKPOINT -->
  <div class="layer" id="l7">
    <div class="slbl">Checkpoint — označi što si svladao/la</div>
    <div class="cp-wrap">
      <div class="cp-hd"><div class="cp-title">✅ Kontrolna lista — S09</div><div style="display:flex;gap:8px;align-items:center"><button class="cp-reset" onclick="cpResetAll()">Resetiraj</button><div class="cp-pct" id="cp-pct">0%</div></div></div>
      <div class="cp-body">
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Razumijem manifestne i latentne funkcije obrazovanja</div></div>
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Znam Durkheimovo i Parsonsovo objašnjenje obrazovanja</div></div>
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Razumijem Althusserov ideološki aparat države</div></div>
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Razumijem princip korespondencije (Bowles i Gintis)</div></div>
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Znam što je skriveni kurikulum</div></div>
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Razumijem etiketiranje i samoispunjavajuće proroštvo (Pygmalion)</div></div>
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Znam Bernsteinove jezične kodove (razrađeni vs ograničeni)</div></div>
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Razumijem kulturni kapital (Bourdieu) i reprodukciju nejednakosti</div></div>
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Znam Woodsovih 8 strategija prilagodbe učenika</div></div>
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Razumijem kredencijalizam i inflaciju diploma (Collins)</div></div>
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Razumijem Willisov paradoks otpora (Learning to Labour)</div></div>
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Znam Evettine 3 koncepcije jednakosti u obrazovanju</div></div>
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Riješio/la kviz s 80%+ točnosti</div></div>
      </div>
      <div class="cp-footer"><span class="cp-footer-txt" id="cp-footer-txt">0 / 11 završeno</span><div class="cp-bar"><div class="cp-bar-fill" id="cp-bar-fill" style="width:0%"></div></div></div>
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
        <div class="mat-ex-type">Područje 3 · Obrazovanje · 2+5 boda</div>
      </div>
      <div class="mat-ex-body">
        <div class="box-int" style="margin-bottom:14px">
          <div class="box-int-lbl">📄 Polazni tekst — pažljivo pročitaj</div>
          <div class="box-int-txt" style="font-style:italic">"Paul Willis proveo je istraživanje u britanskoj radničkoj školi 1970-ih. Pratio je grupu učenika koje je nazvao "the lads" — dječake koji su aktivno odbijali školske vrijednosti: ismijavali su "ear'oles" (učenike koji slušaju), bježali s nastave i glorificirali fizički rad svojih očeva. Willis je zaključio da ovi učenici, paradoksalno, sami sebe reproduciraju u radničku klasu — otporom školi osiguravaju da završe u tvornici poput roditelja. Skriveni kurikulum ne funkcionira samo kroz poslušnost, nego i kroz otpor."</div>
        </div>
        <div class="box-tip" style="margin:10px 0"><div class="bt-ico">💡</div><div class="bt-body"><div class="bt-title">Kako riješiti skupni zadatak</div><div class="bt-txt">Čitaj tekst pažljivo — odgovori dolaze IZ TEKSTA ili kombinacijom teksta i znanja. Produženi odgovor (zadatak 5) = <strong>navedi + objasni</strong>. Sam naziv bez objašnjenja = 0 bodova za produženi.</div></div></div>
        <div class="mat-ex-q">Skriveni kurikulum · Bowles/Gintis · Pitanja uz polazni tekst:</div>
        <div style="margin:10px 0;font-family:var(--serif);font-size:13px;color:var(--t2)">
          <p style="margin:6px 0"><strong>1.</strong> Koji sociolog je proveo istraživanje opisano u tekstu?</p>
          <p style="margin:6px 0"><strong>2.</strong> Što Willis naziva "skrivenim kurikulumom" — koji pojam definira ovaj fenomen?</p>
          <p style="margin:6px 0"><strong>3.</strong> Objasnite Willisov paradoks: kako otpor školi reproducira klasnu nejednakost?</p>
          <p style="margin:6px 0"><strong>4.</strong> Iz koje sociološke perspektive (funkcionalizam/konfliktna/interakcionizam) Willis analizira obrazovanje? Objasnite.</p>
          <p style="margin:6px 0"><strong>5. (produženi — 2 boda)</strong> Usporedite Willisov i Bowles/Gintisov pristup reprodukciji klasnih nejednakosti kroz obrazovanje. U čemu se slažu, a u čemu se razlikuju? (2 boda)</p>
        </div>
        <button class="mat-ex-reveal" onclick="this.style.display='none';document.getElementById('skupni-s09-ans').classList.add('show')">Prikaži model odgovore →</button>
        <div class="mat-ex-analysis" id="skupni-s09-ans">
          <div class="mat-ex-analysis-title">Model odgovori:</div>
          <div class="mat-ex-analysis-txt">
            <p><strong>1.</strong> Paul Willis.</p>
            <p><strong>2.</strong> Skriveni kurikulum = implicitne lekcije koje škola uči osim eksplicitnog gradiva — poslušnost, hijerarhija, natjecanje, prihvaćanje autoriteta. Bowles/Gintis: škola uči vrijednosti koje odgovaraju kapitalističkom radnom mjestu.</p>
            <p><strong>3.</strong> Paradoks: "the lads" misle da se odupiru sustavu — ali time što odbijaju školovanje, sami sebe isključuju iz obrazovnih credentials i završavaju u fizičkim, slabije plaćenim zanimanjima. Otpor postaje mehanizam reprodukcije, ne oslobađanja.</p>
            <p><strong>4.</strong> Konfliktna perspektiva — Willis pokazuje kako obrazovni sustav reproducira klasne nejednakosti i služi interesima kapitalizma. Naslanja se i na interakcionizam (promatranje svakodnevnih interakcija u školi).</p>
            <p><strong>5 (produženi — 2 boda).</strong> Slažu se: obrazovanje reproducira klasne nejednakosti; škola služi interesu kapitalizma; skriveni kurikulum uči poslušnost i hijerarhiju. Razlikuju se: Bowles/Gintis = strukturalni pristup — reprodukcija se odvija automatski kroz korespondenciju škola-posao. Willis = kulturalni pristup — pokazuje da i OTPOR može biti mehanizam reprodukcije; učenici nisu pasivni. Willis uvodi agenciju (slobodnu volju) koje kod Bowles/Gintisa nema. Za 2 boda: (1) sličnosti jasno navedene + (2) ključna razlika (strukturalni vs agencijski) objašnjena.</p>
          </div>
        </div>
      </div>
    </div>

    <div class="discere-mini"><div style="width:24px;height:24px;border-radius:6px;background:linear-gradient(135deg,#DAA520,#f5d170);display:flex;align-items:center;justify-content:center;font-family:var(--display);font-size:12px;font-weight:900;color:#120900;flex-shrink:0">D</div><span><strong>Discere:</strong> Vježbaj prepoznavanje pojmova na pravim maturskim zadacima</span><a href="/discere/sociologija" target="_blank" rel="noopener">Otvori →</a></div>

    <div class="nav-row"><button class="nb" onclick="sw(7)">← Checkpoint</button><button class="nb off">Kraj ✓</button></div>
  </div>


</div></main></div>
<div class="session-summary" id="session-summary"><div class="ss-title">🎉 Poglavlje završeno!</div><div class="ss-grid" id="ss-grid"></div><button class="nb primary" onclick="document.getElementById('session-summary').classList.remove('show')">Nastavi →</button></div>
<button class="scroll-top" id="scroll-top" onclick="window.scrollTo({top:0,behavior:'smooth'})">↑</button>
<script>
var LS_PREFIX='soc_s09_';
function lsSave(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function lsLoad(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}}
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}}
function beep(f,d,v,t){try{var c=new(window.AudioContext||window.webkitAudioContext)(),o=c.createOscillator(),g=c.createGain();o.connect(g);g.connect(c.destination);o.frequency.value=f;o.type=t||'sine';g.gain.setValueAtTime(v||0.08,c.currentTime);g.gain.exponentialRampToValueAtTime(0.001,c.currentTime+d);o.start(c.currentTime);o.stop(c.currentTime+d)}catch(e){}}
function soundOk(){beep(660,.1,.08);setTimeout(function(){beep(880,.14,.07)},110)}
function soundNg(){beep(200,.18,.08,'sawtooth')}
function soundDone(){[440,550,660,880].forEach(function(f,i){setTimeout(function(){beep(f,.18,.07)},i*90)})}
function toggleSidebar(){document.getElementById('sidebar').classList.toggle('mobile-open');document.getElementById('overlay').classList.toggle('show')}
function closeSidebar(){document.getElementById('sidebar').classList.remove('mobile-open');document.getElementById('overlay').classList.remove('show')}
function confetti(){for(var i=0;i<40;i++){var el=document.createElement('div');el.className='confetti-piece';el.style.left=Math.random()*100+'vw';el.style.background=['#DAA520','#F0C040','#27AE60','#9B59B6','#E74C3C','#2980B9'][Math.floor(Math.random()*6)];el.style.width=el.style.height=Math.random()*8+4+'px';el.style.borderRadius=Math.random()>.5?'50%':'2px';el.style.animationDuration=Math.random()*2+2+'s';el.style.animationDelay=Math.random()*.5+'s';document.body.appendChild(el);setTimeout(function(){el.remove()},4500)}}
function sw(n){document.querySelectorAll('.tab').forEach(function(t,i){t.classList.toggle('on',i===n)});document.querySelectorAll('.layer').forEach(function(l,i){l.classList.toggle('on',i===n)});window.scrollTo({top:0,behavior:'smooth'});scrollTabIntoView(n);if(n===1&&!scnInit)initScenarios();if(n===2&&!fcInitDone){fcRender();fcInitDone=true;}if(n===3)drillInit();if(n===4)matchInit();if(n===5&&!quizRendered){renderQuiz();quizRendered=true;loadHistory();}if(n===6)loadCheckpoints();}
function showSvgTt(e,title,body){var tt=document.getElementById('svg-tooltip');if(!tt)return;document.getElementById('svg-tt-title').textContent=title;document.getElementById('svg-tt-body').innerHTML=body;tt.classList.add('show');var x=e.clientX+12,y=e.clientY+12;if(x+290>window.innerWidth)x=e.clientX-300;if(y+160>window.innerHeight)y=e.clientY-160;tt.style.left=x+'px';tt.style.top=y+'px';}
function hideSvgTt(){var tt=document.getElementById('svg-tooltip');if(tt)tt.classList.remove('show');}
function fcFlipBack(){document.querySelectorAll('.fc').forEach(function(f){f.classList.remove('flipped')});}
function updateScnProg(idx,total){var el=document.getElementById('scn-prog-fill');if(el)el.style.width=Math.round((idx/total)*100)+'%';}
var matchTimerInt=null,matchSeconds=0;
function matchTimerStart(){clearInterval(matchTimerInt);matchSeconds=0;var el=document.getElementById('match-timer');if(el)el.textContent='0:00';matchTimerInt=setInterval(function(){matchSeconds++;var m=Math.floor(matchSeconds/60),s=matchSeconds%60;var el=document.getElementById('match-timer');if(el)el.textContent=m+':'+(s<10?'0':'')+s;},1000);}
function matchTimerStop(){clearInterval(matchTimerInt);}
function updateDrillWrongBadge(){var el=document.getElementById('drill-wrong-badge');if(!el)return;if(drillWrongQ.length>0){el.style.display='inline-flex';el.textContent=drillWrongQ.length+' ✗';}else el.style.display='none';}
function checkSessionComplete(){var done=Object.keys(tabCompleted).filter(function(k){return tabCompleted[k];}).length;if(done<6)return;var ss=document.getElementById('session-summary');if(!ss||ss.classList.contains('show'))return;var quizH=lsLoad(LS_PREFIX+'history',[]);var bestQuiz=quizH.length?quizH.reduce(function(a,b){return b.pct>a.pct?b:a},quizH[0]):null;var drillB=lsLoad(LS_PREFIX+'drill_best',null);var cpDone=document.querySelectorAll('.cp-item.done').length,cpTotal=document.querySelectorAll('.cp-item').length;var grid=document.getElementById('ss-grid');if(grid)grid.innerHTML='<div class="ss-stat"><div class="ss-num">'+(bestQuiz?bestQuiz.score+'/'+bestQuiz.total:'—')+'</div><div class="ss-lbl">Kviz (best)</div></div><div class="ss-stat"><div class="ss-num">'+(drillB?drillB.time:'—')+'</div><div class="ss-lbl">Drill (best)</div></div><div class="ss-stat"><div class="ss-num">'+cpDone+'/'+cpTotal+'</div><div class="ss-lbl">Checkpoint</div></div>';ss.classList.add('show');confetti();soundDone();}

var SCENARIOS=[
  {text:'Djeca u školi ne uče samo matematiku i povijest. Uče i tome da sjede mirno, čekaju na red, slušaju autoritet i ne propituju nastavnikove odluke. Nitko to nije stavio u nastavni plan.',q:'Koji je pojam za ovaj nevidljivi dio obrazovanja?',opts:['Alokacijska funkcija','Skriveni kurikulum','Princip korespondencije','Kredencijalizam'],ok:1,fb:'Skriveni kurikulum = ono sto skola uci pored formalnog sadrzaja. Poslušnost, prihvacanje hijerarhije, rodne uloge. Nije u sluzbenoj misiji skole, ali je stvarna i vazna funkcija.'},
  {text:'Profesor biologije pretpostavi da je Tomislav lijen jer dolazi iz radnicke cetvrti i nosi stare tenisice. Posvecuje mu manje paznje, zove ga rjede na odgovaranje i daje mu nize ocjene.',q:'Koji interakcionisticki pojam opisuje sto profesor radi?',opts:['Kredencijalizam','Alokacijska funkcija','Etiketiranje','Pozicijska teorija'],ok:2,fb:'Etiketiranje = nastavnik na temelju klase, izgleda ili rase donosi zakljucak o uceniku i ponasa se u skladu s njim. Etiketa utjece na samokoncepciju i na ocjene.'},
  {text:'Istrazivaci su nekim nastavnicima rekli da su odredeni ucenici "intelektualno briljantni" — ali to je bila laz, ucenici su odabrani slucajno. Na kraju godine ti su ucenici zaista postigli bolji uspjeh.',q:'Koji fenomen objasnjava ovaj rezultat?',opts:['Skriveni kurikulum','Samoispunjavajuce prorostvo','Etiketiranje','Kredencijalizam'],ok:1,fb:'Samoispunjavajuce prorostvo (Pygmalion efekt, Rosenthal/Jacobson 1968): nastavnikova ocekivanja utjecu na postignuca ucenika. Ako nastavnik ocekuje uspjeh — ponasa se drugacije i ucenik uspjeva.'},
  {text:'U skolama u bogatim cetvrtima djeca govore jasno i eksplicitno, razraduju misli, ne pretpostavljaju zajednicko iskustvo. U siromasnim cetvrtima djeca koriste vise implicitnih referenci i kracih recenica koje zahtijevaju dijeljeni kontekst.',q:'Ciji je pojam koji opisuje ovu razliku?',opts:['Althusser','Bourdieu','Bernstein','Collins'],ok:2,fb:'Bernstein: razradeni jezicni kod (srednja/visa klasa) vs ograniceni jezicni kod (niza klasa). Skola nagraduje razradeni kod pa su djeca nize klase u strukturno losijoj poziciji.'},
  {text:'Althusser tvrdi da skola nije neutralna institucija. Ona ne samo da prenosi znanje, nego i uvjerava ucenike da je drustvena nejednakost prirodna, zasluzena i nepromjenjiva.',q:'Kako Althusser naziva tu ulogu skole?',opts:['Alokacijska funkcija','Skriveni kurikulum','Najvazniji ideoloski aparat drzave','Princip korespondencije'],ok:2,fb:'Althusser: skola = najvazniji ideoloski aparat drzave. Uvjerava radnike da je njihov polozaj prirodan i opravdan. Reproducira kapitalizam kroz ideologiju.'},
  {text:'Bowles i Gintis isticu da u skoli ucenci uce radi ocjena, a ne radi ucenja. Moraju slusati nastavnika cak i kad nije u pravu, ne smiju prekidati, moraju raditi po zadanom rasporedu. Bas kao i na poslu.',q:'Koji je pojam za ovaj odnos skole i trzista rada?',opts:['Skriveni kurikulum','Kredencijalizam','Princip korespondencije','Etiketiranje'],ok:2,fb:'Princip korespondencije (Bowles/Gintis): skola uci iste obrasce kao i radno mjesto — poslušnost autoritetu, rad za nagradu (ocjene/placa), hijerarhiju.'},
  {text:'Maja je zavrsila filozofiju i sada trazi posao u HR-u. Svuda joj kazu da treba magistrij iz upravljanja ljudskim resursima, cak i za posao koji ne zahtijeva ta znanja. Njene prave vjestine nisu bitne — diploma jest.',q:'Koji je pojam za ovaj fenomen?',opts:['Alokacijska funkcija','Samoispunjavajuce prorostvo','Skriveni kurikulum','Kredencijalizam'],ok:3,fb:'Kredencijalizam (Collins): diplome su postale neophodne i kad posao to ne zahtijeva. Signaliziraju statusnu grupu, a ne kompetencije. Inflacija diploma.'},
  {text:'Djeca iz nize klase cesto ne nastavljaju skolovanje na fakultetu. Istrazivaci otkrivaju da nisu nesposobni, nego da "vazaju" troskove: trebali bi se preseliti, izgubiti vezu s obitelji i prijateljima, promijeniti cijeli nacin zivota.',q:'Koji teorijski okvir objasnjava ovu racionalizaciju?',opts:['Bernsteinovi jezicni kodovi','Pozicijska teorija','Skriveni kurikulum','Samoispunjavajuce prorostvo'],ok:1,fb:'Pozicijska teorija: djeca procjenjuju prednosti i mane drugacije razine obrazovanja u kontekstu svog polozaja. Racionalna odluka ostanka na istoj razini, ne nedostatak sposobnosti.'},
  {text:'Skola drzi djecu pod nadzorom od 8 do 14 sati. Roditelji mogu raditi jer znaju da su im djeca na sigurnom i u nadziranom okruzenju. Nitko nije to stavio u nastavni plan, ali bez toga sustav ne bi radio.',q:'Kako se ova funkcija skole naziva u sociologiji?',opts:['Manifestna funkcija — alokacija','Latentna funkcija — cuvanje djece','Skriveni kurikulum','Kredencijalizam'],ok:1,fb:'Latentna funkcija = nenamjerna, neslubena, ali stvarna. Cuvanje djece dok roditelji rade je latentna funkcija skole — nikad nije bila cilj, ali postoji i bitna je.'},
  {text:'Ucenik koji je etiketan kao "buntovnik" pocne sam sebe dozivljavati kao buntovnika, odabire druzenje s buntovnicima i ponasa se u skladu s etiketom. Nakon godinu dana zaista jest buntovnik.',q:'Koji je pojam za ovaj proces?',opts:['Etiketiranje → samoispunjavajuce prorostvo','Princip korespondencije','Kredencijalizam','Pozicijska teorija'],ok:0,fb:'Etiketiranje (Interakcionizam) + samoispunjavajuce prorostvo: etiketa mijenja samokoncepciju i ponasanje. Ucenik internalizira etiketu i pocne se ponasati u skladu s njom.'},
  {text:'Paul Willis pratio je radnicke djecake koji su svjesno odbacivali skolu. Na kraju su svi radili tvornicke poslove kao i ocevi.',q:'Koji paradoks Willis opisuje?',opts:['Skriveni kurikulum','Etiketiranje','Otpor reproducira klasnu nejednakost','Pozitivna diskriminacija'],ok:2,fb:'Willis: radnicki djecaci odbijaju skolu i time sami sebe iskljucuju iz mobilnosti. Ironija: bunt potvrduje nejednakost klase, ne mijenja je.'},
  {text:'PISA testiranje pokazuje da djeca iz nize klase konzistentno postizu slabije rezultate od djece iz vise klase u gotovo svim drzavama, cak i uz jednako financiranje skola.',q:'Koji pojam to strukturalno objasnjava?',opts:['Kredencijalizam','Kulturni kapital i klasne subkulture','Alokacijska funkcija','Latentne funkcije'],ok:1,fb:'Kulturni kapital (Bourdieu) + klasne subkulture: djeca vise klase imaju kapital slican nastavnicima, a klasna kultura oblikuje odnos prema obrazovanju. Strukturalni problem koji ne nestaje novim financiranjem.'}
];
var scnIdx=0,scnInit=false,scnScore=0;
function initScenarios(){scnInit=true;scnIdx=0;scnScore=0;shuffle(SCENARIOS);showScenario();}
function showScenario(){if(scnIdx>=SCENARIOS.length){document.getElementById('scn-text').innerHTML='';document.getElementById('scn-q').textContent='';document.getElementById('scn-opts').innerHTML='';var fb=document.getElementById('scn-fb');fb.className='sc-fb';fb.style.display='none';document.getElementById('scn-next').style.display='none';document.getElementById('scn-counter').textContent='Gotovo';var pct=Math.round(scnScore/SCENARIOS.length*100);var el=document.getElementById('scn-score');el.style.display='block';el.innerHTML='<div style="background:var(--dim-am);border:1px solid var(--bd-am);border-radius:var(--r3);padding:20px;text-align:center"><div style="font-family:var(--display);font-size:40px;font-weight:900;background:linear-gradient(135deg,var(--amber-l),var(--honey));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text">'+scnScore+'/'+SCENARIOS.length+'</div><div style="font-family:var(--serif);font-size:14px;color:var(--t2);margin-top:8px">'+(pct>=80?'Odlicno!':pct>=50?'Dobro — ponovi slabije.':'Vrati se na Gradivo.')+'</div><button class="fc-btn" onclick="scnScore=0;scnIdx=0;document.getElementById(\\'scn-score\\').style.display=\\'none\\';initScenarios()" style="margin-top:12px;padding:8px 20px">Ponovi</button></div>';if(pct===100)confetti();soundDone();markTab(2);return;}
var s=SCENARIOS[scnIdx];document.getElementById('scn-text').textContent=s.text;document.getElementById('scn-q').textContent=s.q;var fb=document.getElementById('scn-fb');fb.className='sc-fb';fb.style.display='none';fb.textContent='';document.getElementById('scn-next').style.display='none';document.getElementById('scn-counter').textContent=(scnIdx+1)+' / '+SCENARIOS.length;updateScnProg(scnIdx,SCENARIOS.length);var el=document.getElementById('scn-score');if(el)el.style.display='none';var h='';s.opts.forEach(function(o,i){h+='<button class="sc-opt" onclick="scnAns('+i+','+s.ok+')">'+o+'</button>';});document.getElementById('scn-opts').innerHTML=h;}
function scnAns(pick,ok){document.querySelectorAll('.sc-opt').forEach(function(b,i){b.classList.add('dis');if(i===ok)b.classList.add('ok');if(i===pick&&i!==ok)b.classList.add('ng');});var fb=document.getElementById('scn-fb');if(pick===ok){fb.className='sc-fb ok';fb.textContent='Tocno! '+SCENARIOS[scnIdx].fb;scnScore++;soundOk();}else{fb.className='sc-fb ng';fb.textContent='Netocno. '+SCENARIOS[scnIdx].fb;soundNg();}document.getElementById('scn-next').style.display='inline-block';}
function scnNext(){scnIdx++;showScenario();}

var FC_DATA=[
  {e:'📚',term:'Obrazovanje (def.)',def:'Sustavno i formalizirano prenošenje znanja, vještina i vrijednosti.',author:'Sociologija'},
  {e:'🌉',term:'Durkheim — obrazovanje',def:'Skola je most između pojedinca i heterogenog društva. Unosi homogenost — zajednické vrijednosti.',author:'Emile Durkheim'},
  {e:'🎯',term:'Parsons — alokacijska funkcija',def:'Skola selektira najsposobnije za najvaznije pozicije. Priprema za zivot — unosi univerzalisticka mjerila.',author:'Talcott Parsons'},
  {e:'✅',term:'Manifestne funkcije',def:'Namjerne i otvorene: prenošenje znanja, alokacija talenata, integracija društva.',author:'Funkcionalizam'},
  {e:'🌑',term:'Latentne funkcije',def:'Nenamjerne i skrivene: cuvanje djece, socijalne vještine, smanjenje nezaposlenosti.',author:'Funkcionalizam'},
  {e:'⚡',term:'Althusser — ideol. aparat',def:'Skola je najvazniji ideoloski aparat drzave. Uvjerava radnike da je nejednakost prirodna i opravdana.',author:'Louis Althusser'},
  {e:'🔗',term:'Princip korespondencije',def:'Bowles/Gintis: odnosi u skoli korespondiraju onima na poslu. Uci poslušnost, hijerarhiju, rad za nagradu.',author:'Bowles i Gintis'},
  {e:'📋',term:'Skriveni kurikulum',def:'Ono što skola uci pored formalnog: seksizam, rasizam, rodne uloge, poslušnost, prihvacanje hijerarhije.',author:'Konfliktna teorija'},
  {e:'🎓',term:'Kredencijalizam (Collins)',def:'Diplome neophodne cak i kad posao ne zahtijeva ta znanja. Inflacija diploma — signaliziraju statusnu grupu.',author:'Randall Collins'},
  {e:'🏷',term:'Etiketiranje',def:'Ucitelji etiketiraju ucenike na temelju klase, rase, spola. Etiketa utjece na samokoncepciju i ocjene.',author:'Interakcionizam'},
  {e:'🔮',term:'Samoispunjavajuce prorostvo',def:'Nastavnikova ocekivanja utjecu na ucenike. Pygmalion efekt: Rosenthal/Jacobson 1968.',author:'Interakcionizam'},
  {e:'🔬',term:'Tipiziranje (Interakcionizam)',def:'Spekulacija, elaboracija, stabilizacija — ucitelj formira stabilnu sliku o uceniku koja se tesko mijenja.',author:'Interakcionizam'},
  {e:'🗣',term:'Bernstein — jezicni kodovi',def:'Razradeni (srednja klasa, eksplicitno) vs ograniceni (niza klasa, kontekstualni). Skola nagraduje razradeni.',author:'Basil Bernstein'},
  {e:'📚',term:'Kulturni kapital (Bourdieu)',def:'Djeca vise klase imaju kapital slican uciteljima — bolje ocjene i vece sanse. Reprodukcija nejednakosti.',author:'Pierre Bourdieu'},
  {e:'📍',term:'Pozicijska teorija',def:'Djeca procjenjuju prednosti/mane razine obrazovanja. Racionalno ostajanje na istoj razini — ne nesposobnost.',author:'Sociologija obrazovanja'},
  {e:'⚖',term:'Evetts — jednakost u obraz.',def:'3 koncepcije: šanse (jednaka utrka) + rezultati (kompenzacija) + pozitivna diskriminacija (višak za manje).',author:'Julia Evetts'},
  {e:'🎭',term:'Woods — 8 strategija',def:'Ulagivanje, poslušnost, oportunizam, ritualizam, uzmicanje, kolonizacija, nepopustljivost, pobuna.',author:'Peter Woods'},
  {e:'🏛',term:'Klasne subkulture i obraz.',def:'Srednja/visa klasa: obrazovanje je vazno. Radnicka klasa: odustaje jer vjeruje da nece pomoci. Usmjerenost na sadasnjost.',author:'Sociologija obrazovanja'}
];
var fcKnew=0,fcDidnt=0,fcRated={},fcPool=[];
function fcRender(pool){var p=pool||FC_DATA;fcPool=p;fcRated={};fcKnew=0;fcDidnt=0;document.getElementById('fc-knew-n').textContent='0';document.getElementById('fc-didnt-n').textContent='0';document.getElementById('fc-remaining').textContent='/ '+p.length;document.getElementById('fc-done').classList.remove('show');var c=document.getElementById('fc-container');c.innerHTML='';p.forEach(function(f,i){c.innerHTML+='<div class="fc" id="fc-'+i+'" onclick="this.classList.toggle(\\'flipped\\')"><div class="fc-inner"><div class="fc-front"><div class="fc-emoji">'+f.e+'</div><div class="fc-term">'+f.term+'</div><div class="fc-hint">Klikni za odgovor</div></div><div class="fc-back"><div class="fc-def">'+f.def+'</div><div class="fc-author">'+f.author+'</div><div class="fc-rate-row"><button class="fc-rate knew" onclick="event.stopPropagation();fcRate('+i+',true)">Znao/la</button><button class="fc-rate didnt" onclick="event.stopPropagation();fcRate('+i+',false)">Ne znam</button></div></div></div></div>';});}
function fcRate(idx,knew){if(fcRated[idx]!==undefined)return;fcRated[idx]=knew;if(knew)fcKnew++;else fcDidnt++;document.getElementById('fc-knew-n').textContent=fcKnew;document.getElementById('fc-didnt-n').textContent=fcDidnt;document.querySelectorAll('#fc-'+idx+' .fc-rate').forEach(function(b){b.classList.add('rated')});if(knew){document.getElementById('fc-'+idx).style.borderColor='rgba(39,174,96,.3)';soundOk();}else{document.getElementById('fc-'+idx).style.borderColor='rgba(192,57,43,.3)';soundNg();}if(fcKnew+fcDidnt>=fcPool.length){var pct=Math.round(fcKnew/fcPool.length*100);document.getElementById('fc-done-num').textContent=fcKnew+'/'+fcPool.length;document.getElementById('fc-done-txt').textContent=pct>=80?'Odlicno!':pct>=50?'Ponovi neznane.':'Vrati se na gradivo.';document.getElementById('fc-done').classList.add('show');if(pct===100)confetti();soundDone();markTab(3);}}
function fcShuffle(){var p=FC_DATA.slice();shuffle(p);fcRender(p);}
function fcReset(){var u=[];fcPool.forEach(function(f,i){if(fcRated[i]===false)u.push(f)});if(u.length>0){shuffle(u);fcRender(u);}else fcRender(fcPool);}
function fcShowAll(){document.querySelectorAll('.fc').forEach(function(f){f.classList.add('flipped')});}
var fcInitDone=false;

var DRILL=[
  {q:"Durkheim — uloga skole?",opts:["Ideoloski aparat","Most izmedju pojedinca i drustva","Selekcija talenta","Korespondencija s radom"],ok:1,fb:"Durkheim: skola je most izmedju pojedinca i drustva — unosi homogenost u heterogeno drustvo."},
  {q:"Parsons — alokacijska funkcija =",opts:["Skriveni kurikulum","Cuvanje djece","Selekcija najsposobnijih za vazne pozicije","Korespondencija"],ok:2,fb:"Alokacijska funkcija (Parsons) = skola identificira i usmjerava najsposobnije na najvaznije drustvene polozaje."},
  {q:"Manifestna funkcija obrazovanja =",opts:["Cuvanje djece","Smanjenje nezaposlenosti","Prenošenje znanja i alokacija","Socijalne vještine"],ok:2,fb:"Manifestne = namjerne: prenošenje znanja, vrijednosti, kulturne tradicije; alokacijska funkcija."},
  {q:"Latentna funkcija obrazovanja =",opts:["Prenošenje znanja","Alokacija talenata","Integracija drustva","Cuvanje djece dok roditelji rade"],ok:3,fb:"Latentne = nenamjerne: cuvanje djece, socijalne vjestine, smanjenje nezaposlenosti (mladi su van trzista rada)."},
  {q:"Althusser — skola =",opts:["Most izmedju pojedinca i drustva","Najvazniji ideoloski aparat drzave","Tvornica radnika","Meritokracija"],ok:1,fb:"Althusser: skola = najvazniji ideoloski aparat drzave. Uvjerava da je nejednakost prirodna i opravdana."},
  {q:"Princip korespondencije (Bowles/Gintis) =",opts:["Diplome bez kompetencija","Odnosi u skoli odgovaraju onima na poslu","Skriveni kurikulum","Tipiziranje"],ok:1,fb:"Princip korespondencije: skola/posao imaju iste obrasce vlasti i poslušnosti. Skola uci radnicku poslušnost."},
  {q:"Skriveni kurikulum =",opts:["Slubeni nastavni plan","Alokacijska funkcija","Ono sto skola uci pored formalnog","Samoispunjavajuce prorostvo"],ok:2,fb:"Skriveni kurikulum = ono sto se uci pored formalnog sadrzaja: poslušnost, rodne uloge, rasizam, seksizam."},
  {q:"Kredencijalizam (Collins) =",opts:["Selekcija talenata","Diplome kao signal kompetencija","Zahtjev za diplomom cak kad nije potrebna","Etiketiranje"],ok:2,fb:"Kredencijalizam: diplome postale neophodne i za poslove koji ih ne zahtijevaju. Inflacija diploma."},
  {q:"Etiketiranje (Interakcionizam) =",opts:["Formalna ocjena","Etiketa na temelju klase/rase utjece na ucenika","Samoispunjavajuce prorostvo","Skriveni kurikulum"],ok:1,fb:"Etiketiranje: nastavnik etiketira ucenika (sposoban/nesposoban) i to utjece na ponasanje i postignuca."},
  {q:"Samoispunjavajuce prorostvo =",opts:["Etiketiranje","Ocekivanja utjecu na stvarnost","Skriveni kurikulum","Pozicijska teorija"],ok:1,fb:"Samoispunjavajuce prorostvo: ako nastavnik ocekuje uspjeh, ucenik uspjeva. Pygmalion efekt (Rosenthal/Jacobson)."},
  {q:"Bernstein — razradeni jezicni kod koristi:",opts:["Niza klasa","Srednja/visa klasa","Svi jednako","Samo akademici"],ok:1,fb:"Razradeni kod (srednja/visa klasa): eksplicitno izrazavanje, jasno, neovisno od konteksta. Skola nagraduje ovaj kod."},
  {q:"Pozicijska teorija =",opts:["Djeca postizu isti uspjeh kao roditelji","Djeca procjenjuju prednosti/mane razine obrazovanja","Klasni kapital","Etiketiranje"],ok:1,fb:"Pozicijska teorija: djeca iz nize klase racunaju da bi visi studij znacio preseljenje, gubitak veza — racionalana odluka ostanka."},
  {q:"Peter Woods — koliko strategija prilagodbe?",opts:["4","6","8","10"],ok:2,fb:"Peter Woods identificirao je 8 strategija prilagodbe ucenika: ulagivanje, poslušnost, oportunizam, ritualizam, uzmicanje, kolonizacija, nepopustljivost, pobuna."},
  {q:"Kulturni kapital (Bourdieu) u obrazovanju =",opts:["Novac za skolu","Znanje i navike slicne uciteljima","Jezicni kod","Alokacija"],ok:1,fb:"Kulturni kapital: djeca vise klase imaju kapital (navike, znanje, stil) slican uciteljima pa postizu bolje rezultate."},
  {q:"Julia Evetts — jednakost sanski =",opts:["Svi postizu jednaki rezultat","Jednaka utrka ali ne i jednaki start","Kompenzacijski program","Pozitivna diskriminacija"],ok:1,fb:"Jednakost sanski: formalno svi mogu uci u sustav, ali ne polaze s iste startne pozicije. Nema materijalne jednakosti."},
  {q:"Collins — tipovi obrazovanja?",opts:["2 (formalni/neformalni)","3 (prakticne vještine, statusna grupa, birokracija)","4 (primarna do doktorata)","5 tipova"],ok:1,fb:"Collins: 3 tipa — obrazovanje za prakticne vjestine, za statusnu grupu i pod kontrolom birokracije."},
  {q:"Kolonizacija (Woods strategija) =",opts:["Aktivna pobuna","Prihvaca skolu kao zlo, izvlaci max uz min napor","Ulagivanje","Mentalno isklj."],ok:1,fb:"Kolonizacija: ucenik prihvaca skolu kao neizbjezan zlo i smislja nacine kako preziivjeti uz minimalan napor."},
  {q:"Pobuna (Woods strategija) =",opts:["Passivni otpor","Aktivni otpor — ometanje, sukob, krsenje pravila","Kolonizacija","Ritualizam"],ok:1,fb:"Pobuna: aktivni otpor skolskom sustavu. Paul Willis: radnicki djecaci koji se bune zapravo sami sebe iskljucuju iz mobilnosti."},
  {q:"Willis — ironija otpora =",opts:["Otpor poveAcava mobilnost","Otpor reproducira klasnu nejednakost","Otpor = skriveni kurikulum","Otpor = etiketiranje"],ok:1,fb:"Willis: radnicki djecaci odbijaju skolu i time se sami iskljucuju iz mobilnosti. Ironija: bunt potvrduje nejednakost."},
  {q:"PISA mjeri:",opts:["Nastavnicku kompetenciju","Drzavni BDP","Pismenost 15-godisnjaka u matematici, jeziku i znanosti","Stopu diplomiranja"],ok:2,fb:"PISA (OECD): test pismenosti 15-godisnjaka. Mjeri nejednakosti u ishodima medu drzavama. Nordijske drzave i Azija konzistentno visoki rezultati."}
];
var DRILL_MASTER=DRILL.slice();var di=0,dScore=0,dTotal=DRILL.length,dTimerInt=null,dSeconds=0,drillWrongQ=[];
function drillInit(){di=0;dScore=0;dSeconds=0;drillWrongQ=[];DRILL=DRILL_MASTER.slice();dTotal=DRILL.length;document.getElementById('drill-retry-wrong').style.display='none';updateDrillWrongBadge();shuffle(DRILL);clearInterval(dTimerInt);dTimerInt=setInterval(function(){dSeconds++;var m=Math.floor(dSeconds/60),s=dSeconds%60;document.getElementById('drill-timer').textContent=m+':'+(s<10?'0':'')+s},1000);loadDrillBest();drillShow();}
function drillShow(){if(di>=dTotal){clearInterval(dTimerInt);document.getElementById('drill-q').innerHTML='<span style="color:var(--amber-l)">Zavrseno! '+dScore+'/'+dTotal+' za '+document.getElementById('drill-timer').textContent+'</span>';document.getElementById('drill-opts').innerHTML='';document.getElementById('drill-fb').textContent='';document.getElementById('drill-next').style.display='none';saveDrillBest();markTab(4);if(drillWrongQ.length>0)document.getElementById('drill-retry-wrong').style.display='block';soundDone();return;}var d=DRILL[di];document.getElementById('drill-q').textContent=d.q;document.getElementById('drill-fb').textContent='';document.getElementById('drill-fb').className='drill-fb';document.getElementById('drill-next').style.display='none';document.getElementById('drill-prog').textContent=(di+1)+'/'+dTotal;document.getElementById('drill-fill').style.width=Math.round(di/dTotal*100)+'%';var h='';d.opts.forEach(function(o,i){h+='<button class="drill-opt" onclick="drillAns('+i+','+d.ok+')">'+o+'</button>';});document.getElementById('drill-opts').innerHTML=h;}
function drillAns(pick,ok){document.querySelectorAll('.drill-opt').forEach(function(b,i){b.classList.add('dis');if(i===ok)b.classList.add('ok');if(i===pick&&i!==ok)b.classList.add('ng');});var fb=document.getElementById('drill-fb');if(pick===ok){dScore++;fb.textContent=DRILL[di].fb;fb.className='drill-fb ok';soundOk();}else{fb.textContent=DRILL[di].fb;fb.className='drill-fb ng';soundNg();drillWrongQ.push(DRILL[di]);updateDrillWrongBadge();}document.getElementById('drill-next').style.display='inline-block';}
function drillNext(){di++;drillShow();}

var PAIRS=[
  {id:'m1',left:'Durkheim',right:'Skola = most izmedju pojedinca i drustva'},
  {id:'m2',left:'Althusser',right:'Skola = najvazniji ideoloski aparat drzave'},
  {id:'m3',left:'Bowles i Gintis',right:'Princip korespondencije — skola uci poslušnost'},
  {id:'m4',left:'Skriveni kurikulum',right:'Neformalni sadrzaj: poslušnost, rodne uloge, rasizam'},
  {id:'m5',left:'Kredencijalizam',right:'Diplome neophodne cak i kad posao ne zahtijeva'},
  {id:'m6',left:'Samoispunjavajuce prorostvo',right:'Nastavnikova ocekivanja utjecu na postignuca ucenika'},
  {id:'m7',left:'Bernstein — razradeni kod',right:'Srednja klasa: eksplicitno, jasno, neovisno od konteksta'},
  {id:'m8',left:'Kulturni kapital (Bourdieu)',right:'Djeca vise klase imaju kapital slican uciteljima'},
  {id:'m9',left:'Pozicijska teorija',right:'Djeca procjenjuju prednosti i mane promjene razine'},
  {id:'m10',left:'Parsons — alokacija',right:'Skola selektira najsposobnije za najvaznije pozicije'}
];
var mSel=null,mMatched=0,mTotal=6,matchDiff=6;
function matchInit(){mSel=null;mMatched=0;var usePairs=PAIRS.slice(0,matchDiff);mTotal=usePairs.length;document.getElementById('mg-sc').textContent='0 / '+mTotal;var cnt=document.getElementById('mg-count');if(cnt)cnt.textContent=mTotal;document.getElementById('mg-fb').textContent='Klikni pojam, pa definiciju.';document.getElementById('mg-reset').style.display='none';var left=usePairs.map(function(p){return{id:p.id,text:p.left}});var right=usePairs.map(function(p){return{id:p.id,text:p.right}});shuffle(left);shuffle(right);var lh='',rh='';left.forEach(function(l){lh+='<button class="match-btn" data-pair="'+l.id+'" data-side="L" onclick="matchClick(this)">'+l.text+'</button>';});right.forEach(function(r){rh+='<button class="match-btn" data-pair="'+r.id+'" data-side="R" onclick="matchClick(this)">'+r.text+'</button>';});document.getElementById('mg-left').innerHTML=lh;document.getElementById('mg-right').innerHTML=rh;matchTimerStart();}
function matchClick(el){if(el.classList.contains('matched'))return;if(!mSel){el.classList.add('sel');mSel=el;return;}if(el.dataset.side===mSel.dataset.side){mSel.classList.remove('sel');el.classList.add('sel');mSel=el;return;}if(el.dataset.pair===mSel.dataset.pair){el.classList.add('matched');mSel.classList.remove('sel');mSel.classList.add('matched');mMatched++;soundOk();document.getElementById('mg-sc').textContent=mMatched+' / '+mTotal;document.getElementById('mg-fb').textContent=mMatched+'/'+mTotal;if(mMatched===mTotal){document.getElementById('mg-fb').textContent='Sve spojeno!';document.getElementById('mg-reset').style.display='block';matchTimerStop();markTab(5);soundDone();confetti();}mSel=null;}else{el.classList.add('wrong');mSel.classList.add('wrong');soundNg();document.getElementById('mg-fb').textContent='Pokusaj ponovo';var a=el,b=mSel;setTimeout(function(){a.classList.remove('wrong');b.classList.remove('sel','wrong');},600);mSel=null;}}
function matchReset(){matchInit();}
function setMatchDiff(n){matchDiff=n;document.querySelectorAll('.mg-diff-btn').forEach(function(b){b.classList.remove('active')});var btn=document.getElementById('md-'+n);if(btn)btn.classList.add('active');matchInit();}

var ALL_Q=[
  {id:'q1',meta:'Obrazovanje · Funkcionalizam',text:'Emile Durkheim tvrdi da škola mora biti "most između pojedinca i društva". Sto to znaci?',opts:[{t:'Skola selektira talente',ok:false},{t:'Skola unosi homogenost u heterogeno drustvo',ok:true},{t:'Skola je ideoloski aparat',ok:false},{t:'Skola uci korespondenciju s radom',ok:false}],c:'Durkheim: drustvo je heterogeno (svaki radi nesto drugo), a skola unosi zajednicke vrijednosti i norme — homogenost. Most = veza izmedju individualnog iskustva i zajednickih drustvenih normi.',w:'Durkheim = homogenost i most. Selekcija = Parsons. Ideoloski aparat = Althusser.'},
  {id:'q2',meta:'Obrazovanje · Latentne fje',text:'Koja od navedenih je LATENTNA funkcija obrazovanja?',opts:[{t:'Prenošenje znanja',ok:false},{t:'Alokacija talenata',ok:false},{t:'Integracija drustva',ok:false},{t:'Cuvanje djece dok roditelji rade',ok:true}],c:'Latentne funkcije = nenamjerne, neslubene, ali stvarne. Cuvanje djece je latentna — nije u misiji skole, ali je stvarna i vazna. Prenošenje znanja i alokacija su manifestne (namjerne).',w:'Latentna = nenamjerna. Cuvanje djece nitko nije planirao — ali se dogadja.'},
  {id:'q3',meta:'Konfliktna · Althusser',text:'Sto Althusser tvrdi o ulozi obrazovanja u kapitalizmu?',opts:[{t:'Skola selektira najsposobnije',ok:false},{t:'Skola je most izmedju pojedinca i drustva',ok:false},{t:'Skola je najvazniji ideoloski aparat drzave',ok:true},{t:'Skola koristi princip korespondencije',ok:false}],c:'Althusser (marksist): skola = ideoloski aparat drzave. Uvjerava radnike da je nejednakost prirodna i zasluzena. Reproducira kapitalizam kroz ideologiju, ne samo prinudu. Za razliku od Bowlesa/Gintisa koji naglasavaju korespondenciju s radom.',w:'Althusser = ideoloski aparat. Most = Durkheim. Selekcija = Parsons. Korespondencija = Bowles/Gintis.'},
  {id:'q4',meta:'Konfliktna · Bowles/Gintis',text:'Sto je "princip korespondencije" prema Bowlesu i Gintisu?',opts:[{t:'Diplome odgovaraju kompetencijama',ok:false},{t:'Odnosi u skoli odgovaraju onima na radnom mjestu',ok:true},{t:'Skola i drzava su u korespondenciji',ok:false},{t:'Uciteljeva ocekivanja odgovaraju ucenikovim sposobnostima',ok:false}],c:'Princip korespondencije: skola i radno mjesto imaju iste strukture vlasti. U skoli: nastavnik ima autoritet, ucenici su podredeni, rade za ocjene. Na poslu: sef, radnici, placa. Skola priprema lojalnu radnu snagu.',w:'Korespondencija = skola/posao imaju isti obrazac autoriteta i poslušnosti.'},
  {id:'q5',meta:'Interakcionizam · Etiketiranje',text:'Koji fenomen opisuje situaciju kada nastavnik etiketira ucenika kao "sporog" na temelju njegova izgleda ili podrijetla, sto zatim utjece na ucenikovim postignuca?',opts:[{t:'Kredencijalizam',ok:false},{t:'Princip korespondencije',ok:false},{t:'Etiketiranje',ok:true},{t:'Pozicijska teorija',ok:false}],c:'Etiketiranje (Interakcionizam): nastavnik formira etiketu na temelju neakademskih faktora (klasa, rasa, izgled). Etiketa utjece na ponasanje nastavnika prema uceniku i na ucenikovoj samokoncepciji.',w:'Etiketiranje = nastavnik donosi zakljucak o uceniku koji nije nuzno utemeljen na akademskim sposobnostima.'},
  {id:'q6',meta:'Interakcionizam · Pygmalion',text:'Rosenthal i Jacobson (1968.) lazno su rekli nastavnicima da su odredeni ucenici "intelektualno briljantni". Koji je bio rezultat?',opts:[{t:'Ucenici nisu poboljsali uspjeh — ocekivanja ne utjecu',ok:false},{t:'Ucenici su poboljsali uspjeh jer su nastavnici promijenili ponasanje',ok:true},{t:'Ucenici su se bunili zbog nepravednog etiketiranja',ok:false},{t:'Nastavnici su dali svima vise ocjene',ok:false}],c:'Samoispunjavajuce prorostvo (Pygmalion efekt): nastavnici koji su vjerovali da su ucenici "briljantni" promijenili su ponasanje — vise ih dozivali, davali vise povratnih informacija. Rezultat: ti ucenici zaista postigli bolji uspjeh.',w:'Ocekivanja se ISPUNE — nastavnik mijenja ponasanje i ucenik napreduje.'},
  {id:'q7',meta:'Bernstein · Jezicni kodovi',text:'Basil Bernstein razlikuje razradeni i ograniceni jezicni kod. Koji kod koriste djeca iz srednje i vise klase?',opts:[{t:'Ograniceni — konekstualni i implicitan',ok:false},{t:'Razradeni — eksplicitno, jasno, neovisno od konteksta',ok:true},{t:'Oba jednako',ok:false},{t:'Niti jedan — imaju akademski kod',ok:false}],c:'Razradeni jezicni kod: eksplicitno izrazavanje, jasno i precizno, neovisno od zajednickog konteksta. Djeca srednje/vise klase. Skola nagraduje ovaj kod — djeca nize klase s ogranicenim kodom su u neravnopravnom polozaju.',w:'Razradeni = eksplicitno, srednja klasa, skola ga nagraduje. Ograniceni = kontekstualni, niza klasa.'},
  {id:'q8',meta:'Bourdieu · Kapital',text:'Zašto djeca iz vise klase postizu bolje rezultate u obrazovnom sustavu prema Bourdieuu?',opts:[{t:'Jer su sposobniji',ok:false},{t:'Jer imaju kulturni kapital slican nastavnicima',ok:true},{t:'Jer imaju vise novca za privatne sate',ok:false},{t:'Jer su nastavnici pristrrani',ok:false}],c:'Bourdieu: kulturni kapital (znanje, navike, stil, vrijednosti) djece vise klase je slicaniji onome nastavnika. Nastavnici prepoznaju i nagraduju taj kapital. Sustav reproducira nejednakost jer nagrađuje klasu, a ne sposobnost.',w:'Bourdieu = kulturni kapital, ne novac niti sposobnost. Kapital koji skola nagraduje nije neutralan.'},
  {id:'q9',meta:'Pozicijska teorija',text:'Što je "pozicijska teorija" u sociologiji obrazovanja?',opts:[{t:'Djeca više klase uvijek imaju bolji poloZaj',ok:false},{t:'Djeca procjenjuju prednosti i mane drukcijeg obrazovnog puta u kontekstu svog polozaja',ok:true},{t:'Nastavnici dodijeljuju polozaje na temelju sposobnosti',ok:false},{t:'Skola rasporeduje ucenike u razrede prema klasnoj poziciji',ok:false}],c:'Pozicijska teorija: djeca nize klase ne studiraju jer racunaju troskove: preseljenje, gubitak veza s obitelji i prijateljima. Racionalna odluka, ne nedostatak sposobnosti ili ambicije.',w:'Pozicijska teorija = djeca racunaju drustvene troskove promjene razine. Nije nesposobnost.'},
  {id:'q10',meta:'Kredencijalizam · Collins',text:'Randall Collins opisuje "kredencijalizam". Sto je to?',opts:[{t:'Zahtjev da diplome odgovaraju kompetencijama',ok:false},{t:'Vjerodajnice za akademski rad',ok:false},{t:'Diplome neophodne cak i za poslove koji ih ne zahtijevaju — inflacija diploma',ok:true},{t:'Obrazovanje za prakticne vjestine',ok:false}],c:'Kredencijalizam (Collins): poslodavci traze diplome kao signal statusne grupe, ne stvarnih kompetencija. Inflacija: sve je vise diplomiranih, pa se trazi sve vise diploma. Diploma signalizira klasnu pripadnost.',w:'Kredencijalizam = diplome kao signal statusa, ne kompetencija. Inflacija diploma.'},
  {id:'q11',meta:'Woods · Strategije',text:'Koji pojam Peter Woods koristi za ucenike koji prihvacaju školu kao neizbjezan zlo i pokusavaju proci uz minimalan napor?',opts:[{t:'Ulagivanje',ok:false},{t:'Poslušnost',ok:false},{t:'Kolonizacija',ok:true},{t:'Pobuna',ok:false}],c:'Kolonizacija (Woods): ucenik prihvaca skolu kao neizbjezan zlo i smislja strategije preziivljavanja — varanje, izbjegavanje, minimalni rad za prolaznu ocjenu.',w:'Kolonizacija = minimum rada. Ulagivanje = laska nastavniku. Pobuna = aktivni otpor.'},
  {id:'q12',meta:'Funkcionalizam · Parsons',text:'Talcott Parsons tvrdi da škola uvodi "univerzalisticka mjerila". Sto to znaci?',opts:[{t:'Skola selektira po prijateljstvima i poznanstvima',ok:false},{t:'Skola ocjenjuje prema sposobnostima, ne prema porijeklu',ok:true},{t:'Skola je jednaka za sve',ok:false},{t:'Skola uci opce vrijednosti humanizma',ok:false}],c:'Parsons: skola uvodi universalisticka mjerila (prema sposobnostima i postignucu) za razliku od particularistickih (tko si, odakle si, koga poznajes). Priprema za trziste rada gdje vrijede ista pravila.',w:'Universalisticka mjerila = sposobnosti i postignuca, ne porijeklo.'},
  {id:'q13',meta:'Etiketiranje · Tipiziranje',text:'Sto je "tipiziranje" u interakcionistickoj perspektivi obrazovanja?',opts:[{t:'Sluzbena klasifikacija ucenika',ok:false},{t:'Spekulacija, elaboracija i stabilizacija — nastavnik formira stabilnu sliku o uceniku',ok:true},{t:'Etiketiranje na temelju rase',ok:false},{t:'Samoispunjavajuce prorostvo',ok:false}],c:'Tipiziranje (Interakcionizam): nastavnik prolazi kroz tri faze: spekulira o uceniku (procjena), elaborira (trazi potvrdu) i stabilizira (slika postaje trajna). Jednom tipiziran — tesko se promijeniti.',w:'Tipiziranje = formiranje i stabilizacija slike. Ne nuzno negativno, ali utjece na ponasanje nastavnika.'},
  {id:'q14',meta:'Klasne subkulture',text:'Zasto djeca radnicke klase cesce odustaju od viseg obrazovanja prema sociologiji obrazovanja?',opts:[{t:'Jer su manje sposobni',ok:false},{t:'Jer nemaju dovoljno novca',ok:false},{t:'Jer klasna subkultura i pozicijska logika cine visi studij manje atraktivnim',ok:true},{t:'Jer nastavnici ih etiketiraju',ok:false}],c:'Kombinacija klasnih subkultura (srednja klasa vrednuje obraz. vise) i pozicijske logike (troskovi promjene: preseljenje, gubitak veza). Ne nedostatak sposobnosti ni novca, nego drustvena logika klasnog polozaja.',w:'Klasna subkultura + pozicijska logika — ne sposobnost ni novac.'},
  {id:'q15',meta:'Jednakost · Evetts',text:'Julia Evetts razlikuje tri koncepcije jednakosti u obrazovanju. Sto je "jednakost rezultata"?',opts:[{t:'Svi imaju pravo pristupa obrazovnom sustavu',ok:false},{t:'Napredniji moraju vise napraviti da bi svi postigli jednake ishode',ok:true},{t:'Pozitivna diskriminacija',ok:false},{t:'Jednaka utrka uz nejednak start',ok:false}],c:'Jednakost rezultata: napredniji (koji imaju vise resursa) moraju vise uloziti da bi svi postigli jednak rezultat. Kompenzacijska logika. Razlikuje se od jednakosti sanski (jednaka forma, nejednak start).',w:'Jednakost rezultata = kompenzacija — napredniji vise daju. Nije jednakost sanski ni diskriminacija.'},
  {id:'q16',meta:'Skriveni kurikulum',text:'Skola uci djecu da ce odrasli nastavnik uvijek imati autoritet, da se ne propituje hijerarhija i da se radi za nagradu (ocjenu). Koji pojam opisuje ovo?',opts:[{t:'Alokacijska funkcija',ok:false},{t:'Latentna funkcija',ok:false},{t:'Skriveni kurikulum',ok:true},{t:'Kredencijalizam',ok:false}],c:'Skriveni kurikulum = neformalni, nenamjerni sadrzaj koji skola prenosi: poslušnost autoritetu, prihvacanje hijerarhije, rad za nagradu. Poklapa se s Bowles/Gintis principom korespondencije.',w:'Skriveni kurikulum = neformalni sadrzaj koji skola prenosi. Latentna funkcija je sira kategorija (cuvanje djece itd.).'},
  {id:'q17',meta:'Willis · Ironija',text:'Paul Willis pratio je radnicke djecake koji su se bunili protiv skole. Koji je bio paradoksalni ishod?',opts:[{t:'Njihov uspjeh u skoli porastao',ok:false},{t:'Otpor ih je doveo do mobilnosti',ok:false},{t:'Bunt ih je zapravo zadrzao u radnickoj klasi',ok:true},{t:'Nastavnici su ih bolje etiketirali',ok:false}],c:'Willis (Learning to Labour): radnicki djecaci odbijaju skolu kao alijeniranu. Rezultat: sami sebe iskljucuju iz obrazovne mobilnosti i reproduciraju klasnu poziciju oceva. Ironija: subverzija potvrduje nejednakost.',w:'Willis = ironija otpora. Bunt nije put u mobilnost, nego u reprodukciju klase.'},
  {id:'q18',meta:'PISA · Medunarodno',text:'Sto mjeri PISA testiranje?',opts:[{t:'Nastavnicku kompetenciju u EU',ok:false},{t:'Pismenost 15-godisnjaka u matematici, jeziku i znanosti',ok:true},{t:'Stopu visokoskolovanog stanovnistva',ok:false},{t:'Kredencijalizam medu drzavama',ok:false}],c:'PISA (Programme for International Student Assessment, OECD): medunarodni test pismenosti 15-godisnjaka. Pokazuje nejednakosti u ishodima obrazovanja medu drzavama. Nordijske drzave i Azija konzistentno postizu visoke rezultate.',w:'PISA = medunarodni test pismenosti 15-godisnjaka. Nije nastavnicka kompetencija.'}
];
var answered={},correct=0,total=ALL_Q.length,quizRendered=false,wrongIds=[],retryMode=false,retryPool=[];
function renderQuiz(pool){var qs=pool||ALL_Q;if(!pool){answered={};correct=0;wrongIds=[];}var c=document.getElementById('quiz-container');c.innerHTML='';qs.forEach(function(q){var oh=q.opts.map(function(o,oi){return'<button class="qo" onclick="qa(\\''+q.id+'\\','+oi+','+o.ok+',\\''+q.id+'e\\')"><span class="qo-num">'+['A','B','C','D'][oi]+'</span>'+o.t+'</button>';}).join('');c.innerHTML+='<div class="qb" id="qb-'+q.id+'"><div class="qm">'+q.meta+'</div><div class="qq">'+q.text+'</div><div class="qb-opts">'+oh+'</div><div class="qe" id="'+q.id+'e"></div></div>';});}
function qa(qid,idx,ok,eid){if(answered[qid]!==undefined)return;var pool=retryMode?retryPool:ALL_Q;answered[qid]=ok;if(ok){correct++;soundOk();}else{soundNg();wrongIds.push(qid);}var qd=pool.find(function(q){return q.id===qid});document.querySelectorAll('#qb-'+qid+' .qo').forEach(function(o,i){o.classList.add('dis');if(i===idx)o.classList.add(ok?'ok':'ng');if(!ok&&qd.opts[i].ok)o.classList.add('ok');});var e=document.getElementById(eid);e.innerHTML='<div class="'+(ok?'qe-ok':'qe-no')+'">'+(ok?qd.c:qd.w)+'</div>';e.classList.add('show');var done=Object.keys(answered).length,curTotal=pool.length,pct=Math.round(done/curTotal*100);document.getElementById('quiz-prog-fill').style.width=pct+'%';document.getElementById('quiz-prog-txt').textContent=done+' / '+curTotal+' odgovoreno';var next=pool.slice(pool.indexOf(qd)+1).find(function(q){return answered[q.id]===undefined});if(next)setTimeout(function(){document.getElementById('qb-'+next.id).scrollIntoView({behavior:'smooth',block:'center'});},300);if(done===curTotal){var p=Math.round(correct/curTotal*100);document.getElementById('snum').textContent=correct+'/'+curTotal;document.getElementById('slbl2').textContent=p>=80?'Odlicno! Obrazovanje i skolstvo su ti jasni!':p>=60?'Dobro — ponovi slabije.':'Vrati se na Gradivo.';document.getElementById('score').classList.add('show');if(p===100)confetti();soundDone();markTab(6);saveHistory(correct,curTotal);loadHistory();if(!retryMode&&wrongIds.length>0)document.getElementById('retry-btn').style.display='inline-flex';if(retryMode)retryMode=false;}}
function restartQuiz(){answered={};correct=0;wrongIds=[];retryMode=false;retryPool=[];document.getElementById('score').classList.remove('show');document.getElementById('retry-btn').style.display='none';document.getElementById('quiz-prog-fill').style.width='0%';document.getElementById('quiz-prog-txt').textContent='0 / '+total+' odgovoreno';renderQuiz();window.scrollTo({top:document.getElementById('quiz-container').offsetTop-80,behavior:'smooth'});}
function startRetry(){retryPool=ALL_Q.filter(function(q){return wrongIds.indexOf(q.id)>=0});if(!retryPool.length)return;retryMode=true;answered={};correct=0;wrongIds=[];document.getElementById('score').classList.remove('show');document.getElementById('retry-btn').style.display='none';document.getElementById('quiz-prog-fill').style.width='0%';document.getElementById('quiz-prog-txt').textContent='0 / '+retryPool.length+' odgovoreno';renderQuiz(retryPool);window.scrollTo({top:document.getElementById('quiz-container').offsetTop-80,behavior:'smooth'});}
function shuffleQuiz(){shuffle(ALL_Q);restartQuiz();}
function saveHistory(c,t){var h=lsLoad('soc_s09_history',[]);var now=new Date();h.unshift({date:now.getDate()+'.'+(now.getMonth()+1)+'. '+now.getHours()+':'+String(now.getMinutes()).padStart(2,'0'),score:c,total:t,pct:Math.round(c/t*100)});if(h.length>5)h=h.slice(0,5);lsSave('soc_s09_history',h);}
function loadHistory(){var h=lsLoad('soc_s09_history',[]);var body=document.getElementById('qh-body'),empty=document.getElementById('qh-empty');if(!h||!h.length){if(empty)empty.style.display='block';return;}if(empty)empty.style.display='none';var html='';h.forEach(function(r){var cls=r.pct>=80?'great':r.pct>=60?'good':'poor';html+='<div class="qh-row"><span class="qh-date">'+r.date+'</span><div class="qh-bar-wrap"><div class="qh-bar '+cls+'" style="width:'+r.pct+'%"></div></div><span class="qh-pct '+cls+'">'+r.score+'/'+r.total+'</span></div>';});body.innerHTML=html;}
function clearHistory(){try{localStorage.removeItem('soc_s09_history')}catch(e){}document.getElementById('qh-body').innerHTML='<div style="font-family:var(--serif);font-size:12px;color:var(--t3);font-style:italic" id="qh-empty">Jos nema rezultata.</div>';}
function cpToggle(el){el.classList.toggle('done');saveCheckpoints();updateCpUI();}
function updateCpUI(){var done=document.querySelectorAll('.cp-item.done').length,tot=document.querySelectorAll('.cp-item').length,pct=Math.round(done/tot*100);document.getElementById('cp-pct').textContent=pct+'%';document.getElementById('cp-footer-txt').textContent=done+' / '+tot+' zavrseno';document.getElementById('cp-bar-fill').style.width=pct+'%';if(pct>=100)markTab(7);updateCombinedProgress();}
function saveCheckpoints(){var states=[];document.querySelectorAll('.cp-item').forEach(function(el){states.push(el.classList.contains('done'));});lsSave('soc_s09_cp',states);}
function loadCheckpoints(){var states=lsLoad('soc_s09_cp',[]);if(!states.length)return;document.querySelectorAll('.cp-item').forEach(function(el,i){if(states[i])el.classList.add('done');else el.classList.remove('done');});updateCpUI();}
function cpResetAll(){document.querySelectorAll('.cp-item').forEach(function(el){el.classList.remove('done');});saveCheckpoints();updateCpUI();}
function printZapamti(){document.getElementById('l0').classList.add('print-target');window.print();setTimeout(function(){document.getElementById('l0').classList.remove('print-target');},500);}
function updateCombinedProgress(){var completed=Object.keys(tabCompleted).filter(function(k){return tabCompleted[k];}).length,t=7,pct=Math.round(completed/t*100);var circle=document.getElementById('hero-ring-circle');if(circle){var circ=138.23;circle.setAttribute('stroke-dashoffset',String(circ-(pct/100*circ)));}var rt=document.getElementById('hero-ring-text');if(rt)rt.textContent=pct+'%';var hpb=document.getElementById('hero-pb');if(hpb)hpb.style.width=pct+'%';var hpl=document.getElementById('hero-prog-lbl');if(hpl)hpl.textContent=completed+' / '+t+' tabova zavrseno';var pp=document.getElementById('prog-pct');if(pp)pp.textContent=pct+'%';var pb=document.getElementById('prog-bar');if(pb)pb.style.width=pct+'%';}
function loadDrillBest(){var best=lsLoad('soc_s09_drill_best',null),el=document.getElementById('drill-best');if(best){el.innerHTML='Najbolje: <span>'+best.time+'</span> ('+best.score+'/'+best.total+')';el.style.display='block';}else el.style.display='none';}
function saveDrillBest(){var time=document.getElementById('drill-timer').textContent,best=lsLoad('soc_s09_drill_best',null);if(!best||dScore>best.score||(dScore===best.score&&dSeconds<best.seconds))lsSave('soc_s09_drill_best',{time:time,score:dScore,total:dTotal,seconds:dSeconds});loadDrillBest();}
function drillRetryWrong(){if(!drillWrongQ.length)return;var wrongCopy=drillWrongQ.slice();DRILL_MASTER=wrongCopy;DRILL=wrongCopy.slice();dTotal=DRILL.length;drillWrongQ=[];di=0;dScore=0;dSeconds=0;document.getElementById('drill-retry-wrong').style.display='none';updateDrillWrongBadge();clearInterval(dTimerInt);dTimerInt=setInterval(function(){dSeconds++;var m=Math.floor(dSeconds/60),s=dSeconds%60;document.getElementById('drill-timer').textContent=m+':'+(s<10?'0':'')+s;},1000);drillShow();}
window.addEventListener('scroll',function(){var btn=document.getElementById('scroll-top');if(window.scrollY>400)btn.classList.add('show');else btn.classList.remove('show');});
var tabCompleted=lsLoad('soc_s09_tabs',{});
function markTab(n){tabCompleted[n]=true;lsSave('soc_s09_tabs',tabCompleted);renderBadges();updateCombinedProgress();checkSessionComplete();}
function renderBadges(){Object.keys(tabCompleted).forEach(function(k){var t=document.getElementById('tab-'+k);if(t&&tabCompleted[k])t.classList.add('completed');});}
function updateTabScroll(){var tb=document.getElementById('tabbar'),wrap=document.getElementById('tabs-wrap');if(!tb||!wrap)return;var sl=tb.scrollLeft,sw2=tb.scrollWidth,cw=tb.clientWidth;wrap.classList.toggle('can-scroll-right',sl+cw<sw2-4);wrap.classList.toggle('can-scroll-left',sl>4);}
function scrollTabIntoView(n){var tab=document.getElementById('tab-'+n),tb=document.getElementById('tabbar');if(!tab||!tb)return;var tl=tab.offsetLeft,tw=tab.offsetWidth,cl=tb.scrollLeft,cw=tb.clientWidth;if(tl<cl)tb.scrollTo({left:tl-8,behavior:'smooth'});else if(tl+tw>cl+cw)tb.scrollTo({left:tl+tw-cw+8,behavior:'smooth'});setTimeout(updateTabScroll,350);}
document.addEventListener('keydown',function(e){if(e.key==='Escape'){hideSvgTt();closeSidebar();return;}var map={'a':0,'b':1,'c':2,'d':3};var k=e.key.toLowerCase();if(!(k in map))return;var idx=map[k];var active=document.querySelector('.layer.on');if(active&&active.id==='l5'){var pool=retryMode?retryPool:ALL_Q;var uq=pool.find(function(q){return answered[q.id]===undefined;});if(uq){var opts=document.querySelectorAll('#qb-'+uq.id+' .qo:not(.dis)');if(opts[idx])opts[idx].click();}}if(active&&active.id==='l3'){var dos=document.querySelectorAll('#drill-opts .drill-opt:not(.dis)');if(dos[idx])dos[idx].click();}});
(function(){
  loadCheckpoints();renderBadges();updateCombinedProgress();loadHistory();
  try{var params=new URLSearchParams(window.location.search);if(params.get('from')==='S08'){var b=document.getElementById('from-banner');if(b)b.style.display='flex';}}catch(e){}
  var tb=document.getElementById('tabbar');if(tb){tb.addEventListener('scroll',updateTabScroll);setTimeout(updateTabScroll,100);}
  window.addEventListener('resize',updateTabScroll);
})();

// ══ TRACKING + FEEDBACK (v1) ══
var CURRENT_CHAPTER={subject:'sociologija',code:'s09'};
var TRACK_SESSION_ID=null,TRACK_ANON_ID=null;
function _uuid(){return'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,function(c){var r=Math.random()*16|0,v=c==='x'?r:(r&0x3|0x8);return v.toString(16);});}
function _initTracking(){TRACK_SESSION_ID=sessionStorage.getItem('mt.session_id');if(!TRACK_SESSION_ID){TRACK_SESSION_ID=_uuid();try{sessionStorage.setItem('mt.session_id',TRACK_SESSION_ID);}catch(e){}}TRACK_ANON_ID=lsLoad('mt.anon_id',null);if(!TRACK_ANON_ID){TRACK_ANON_ID=_uuid();lsSave('mt.anon_id',TRACK_ANON_ID);}}
function track(){}
function openFeedbackModal(){var bd=document.getElementById('fb-modal-backdrop');if(!bd)return;var form=document.getElementById('fb-form');if(form){form.reset();form.style.display='flex';}var def=document.querySelector('input[name="fb-type"][value="content_error"]');if(def)def.checked=true;var msg=document.getElementById('fb-msg');if(msg){msg.className='modal-msg';msg.textContent='';}var c=document.getElementById('fb-char-count');if(c)c.textContent='0';var btn=document.getElementById('fb-submit');if(btn){btn.disabled=false;btn.textContent='Pošalji →';}bd.classList.add('show');setTimeout(function(){var ta=document.getElementById('fb-message');if(ta)ta.focus();},100);track('feedback_modal_open',{},'engagement');}
function closeFeedbackModal(){var bd=document.getElementById('fb-modal-backdrop');if(bd)bd.classList.remove('show');}
function submitFeedback(ev){ev.preventDefault();var g=function(i){return document.getElementById(i)},m=g('fb-msg'),t=(g('fb-message')&&g('fb-message').value||'').trim(),e=(g('fb-email')&&g('fb-email').value||'').trim(),k=document.querySelector('input[name="fb-type"]:checked');function p(c,x){if(m){m.className='modal-msg show '+c;m.textContent=x;}}if(t.length<3){p('error','✗ Poruka mora imati barem 3 znaka.');return false;}if(t.length>1500){p('error','✗ Poruka ne smije biti dulja od 1500 znakova.');return false;}window.location.href='mailto:maturirajgreske@gmail.com?subject='+encodeURIComponent('Skripta SOC S09 ('+(k&&k.value||'general')+')')+'&body='+encodeURIComponent(t+(e?'\\r\\n\\r\\nE-mail za odgovor: '+e:''));p('success','Pošalji poruku iz programa za e-poštu. Ako se nije otvorio, piši na maturirajgreske@gmail.com.');return false;}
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
