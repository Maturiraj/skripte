// Preuzeto iz skripte Sociologija S01 (isti raspored i mehanizmi), u bojama geografije.
export const MOTOR = `
/* ══ UTILS ══ */
function lsSave(k,v){try{localStorage.setItem('geo_'+DATA.id+'_'+k,JSON.stringify(v))}catch(e){}}
function lsLoad(k,d){try{var v=localStorage.getItem('geo_'+DATA.id+'_'+k);return v?JSON.parse(v):d}catch(e){return d}}
/* U podacima je točan odgovor uvijek prvi; ovdje se ponuđeni odgovori miješaju. */
function promijesaj(z){var t=z.opts[0];z.opts=z.opts.slice();shuffle(z.opts);z.ok=z.opts.indexOf(t);return z}
/* Prijelaz na drugo poglavlje radi GeografijaViewer. */
function idiNa(id){window.parent.postMessage({tip:'geo-poglavlje',id:id},'*');return false}
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}}
function beep(f,d,v,t){try{var c=new(window.AudioContext||window.webkitAudioContext)(),o=c.createOscillator(),g=c.createGain();o.connect(g);g.connect(c.destination);o.frequency.value=f;o.type=t||'sine';g.gain.setValueAtTime(v||0.08,c.currentTime);g.gain.exponentialRampToValueAtTime(0.001,c.currentTime+d);o.start(c.currentTime);o.stop(c.currentTime+d)}catch(e){}}
function soundOk(){beep(660,.1,.08);setTimeout(function(){beep(880,.14,.07)},110)}
function soundNg(){beep(200,.18,.08,'sawtooth')}
function soundDone(){[440,550,660,880].forEach(function(f,i){setTimeout(function(){beep(f,.18,.07)},i*90)})}
function toggleSidebar(){document.getElementById('sidebar').classList.toggle('mobile-open');document.getElementById('overlay').classList.toggle('show')}
function closeSidebar(){document.getElementById('sidebar').classList.remove('mobile-open');document.getElementById('overlay').classList.remove('show')}

/* ══ CONFETTI ══ */
function confetti(){for(var i=0;i<40;i++){var el=document.createElement('div');el.className='confetti-piece';el.style.left=Math.random()*100+'vw';el.style.background=['#38BDF8','#7DD3FC','#2DD4BF','#27AE60','#9B59B6','#E74C3C','#2980B9'][Math.floor(Math.random()*7)];el.style.width=el.style.height=Math.random()*8+4+'px';el.style.borderRadius=Math.random()>.5?'50%':'2px';el.style.animationDuration=Math.random()*2+2+'s';el.style.animationDelay=Math.random()*.5+'s';document.body.appendChild(el);setTimeout(function(){el.remove()},4500)}}

/* ══ SVG TOOLTIP ══ */
var ttTimer;
function showSvgTt(e,title,body){clearTimeout(ttTimer);var tt=document.getElementById('svg-tt');document.getElementById('svg-tt-t').textContent=title;document.getElementById('svg-tt-b').innerHTML=body;var x=e.clientX+12,y=e.clientY+12;if(x+280>window.innerWidth)x=e.clientX-280;if(y+200>window.innerHeight)y=e.clientY-200;tt.style.left=x+'px';tt.style.top=y+'px';tt.classList.add('show');ttTimer=setTimeout(function(){tt.classList.remove('show')},5000)}
document.addEventListener('click',function(e){if(!e.target.closest('.svg-hotspot'))document.getElementById('svg-tt').classList.remove('show')});

/* ══ TAB SWITCH ══ */
function sw(n){
  document.querySelectorAll('.tab').forEach(function(t,i){t.classList.toggle('on',i===n)});
  document.querySelectorAll('.layer').forEach(function(l,i){l.classList.toggle('on',i===n)});
  window.scrollTo({top:0,behavior:'smooth'});
  scrollTabIntoView(n);
  if(n===2&&!fcInitDone){fcRender();fcInitDone=true;}
  if(n===3&&!scnInit)initScenarios();
  if(n===4)drillInit();
  if(n===5)matchInit();
  if(n===6&&!quizRendered){renderQuiz();quizRendered=true;loadHistory();}
  if(n===7)loadCheckpoints();
  if(n===1&&!pgInited)pgInit();
}

DATA.scenariji.forEach(promijesaj);DATA.drill.forEach(promijesaj);
DATA.kviz.forEach(function(q){var t=q.opts[0];q.opts=q.opts.map(function(o){return{t:o,ok:o===t}});shuffle(q.opts)});
/* ══ SCENARIOS ══ */
var SCENARIOS=DATA.scenariji;
var scnIdx=0,scnInit=false;
function initScenarios(){scnInit=true;scnIdx=0;scnScore=0;shuffle(SCENARIOS);showScenario();}
function scnAns(pick,ok){
  var btns=document.querySelectorAll('.sc-opt');btns.forEach(function(b,i){b.classList.add('dis');if(i===ok)b.classList.add('ok');if(i===pick&&i!==ok)b.classList.add('ng');});
  var fb=document.getElementById('scn-fb');
  if(pick===ok){fb.className='sc-fb show ok';fb.textContent='✓ Točno! '+SCENARIOS[scnIdx].fb;scnScore++;soundOk();}
  else{fb.className='sc-fb show ng';fb.textContent='✗ '+SCENARIOS[scnIdx].fb;soundNg();}
  document.getElementById('scn-next').style.display='inline-block';
}
function scnNext(){scnIdx++;showScenario();}
var scnScore=0;
function showScenario(){
  if(scnIdx>=SCENARIOS.length){
    document.getElementById('scn-text').innerHTML='';
    document.getElementById('scn-q').textContent='';
    document.getElementById('scn-opts').innerHTML='';
    document.getElementById('scn-fb').className='sc-fb';document.getElementById('scn-fb').style.display='none';
    document.getElementById('scn-next').style.display='none';
    document.getElementById('scn-counter').textContent='';
    var pct=Math.round(scnScore/SCENARIOS.length*100);
    var el=document.getElementById('scn-score');
    el.style.display='block';
    el.innerHTML='<div style="font-family:var(--display);font-size:36px;font-weight:900;background:linear-gradient(135deg,var(--amber-l),var(--honey));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text">'+scnScore+'/'+SCENARIOS.length+'</div><div style="font-family:var(--serif);font-size:14px;color:var(--t2);margin-top:8px">'+(pct>=80?'Odlično! Možeš primijeniti pojmove na stvarne situacije.':pct>=50?'Dobro — ponovi gradivo za teme koje si fulao/la.':'Vrati se na Gradivo tab i ponovi pojmove.')+'</div><button class="fc-btn" onclick="scnScore=0;scnIdx=0;document.getElementById(\\'scn-score\\').style.display=\\'none\\';initScenarios()" style="margin-top:12px;padding:8px 20px">🔄 Ponovi</button>';
    if(pct===100)confetti();
    soundDone();markTab(3);
    return;
  }
  var _origShow=arguments.callee;
  var s=SCENARIOS[scnIdx];
  document.getElementById('scn-text').textContent=s.text;
  document.getElementById('scn-q').textContent=s.q;
  document.getElementById('scn-fb').className='sc-fb';document.getElementById('scn-fb').style.display='none';
  document.getElementById('scn-next').style.display='none';
  document.getElementById('scn-counter').textContent=(scnIdx+1)+' / '+SCENARIOS.length;
  var h='';s.opts.forEach(function(o,i){h+='<button class="sc-opt" onclick="scnAns('+i+','+s.ok+')">'+o+'</button>';});
  document.getElementById('scn-opts').innerHTML=h;
}

/* ══ DRILL ══ */
var DRILL=DATA.drill;
var di=0,dScore=0,dTotal=DRILL.length,dTimerInt=null,dSeconds=0;
var DRILL_MASTER=DRILL.slice();
function drillInit(){di=0;dScore=0;dSeconds=0;drillWrongQ=[];DRILL=DRILL_MASTER.slice();dTotal=DRILL.length;document.getElementById('drill-retry-wrong').style.display='none';shuffle(DRILL);clearInterval(dTimerInt);dTimerInt=setInterval(function(){dSeconds++;var m=Math.floor(dSeconds/60);var s=dSeconds%60;document.getElementById('drill-timer').textContent=m+':'+(s<10?'0':'')+s},1000);loadDrillBest();drillShow();}
function drillShow(){
  if(di>=dTotal){clearInterval(dTimerInt);document.getElementById('drill-q').innerHTML='<span style="color:var(--amber-l)">Završeno! '+dScore+'/'+dTotal+' za '+document.getElementById('drill-timer').textContent+'</span>';document.getElementById('drill-opts').innerHTML='';document.getElementById('drill-fb').textContent='';document.getElementById('drill-next').style.display='none';saveDrillBest();markTab(4);if(drillWrongQ.length>0){document.getElementById('drill-retry-wrong').style.display='block';}soundDone();return;}
  var d=DRILL[di];document.getElementById('drill-q').textContent=d.q;document.getElementById('drill-fb').textContent='';document.getElementById('drill-fb').className='drill-fb';document.getElementById('drill-next').style.display='none';document.getElementById('drill-prog').textContent=(di+1)+'/'+dTotal;document.getElementById('drill-fill').style.width=Math.round(di/dTotal*100)+'%';
  var h='';d.opts.forEach(function(o,i){h+='<button class="drill-opt" onclick="drillAns('+i+','+d.ok+')">'+o+'</button>';});document.getElementById('drill-opts').innerHTML=h;
}
function drillAns(pick,ok){var btns=document.querySelectorAll('.drill-opt');btns.forEach(function(b,i){b.classList.add('dis');if(i===ok)b.classList.add('ok');if(i===pick&&i!==ok)b.classList.add('ng');});var fb=document.getElementById('drill-fb');if(pick===ok){dScore++;fb.textContent='✓ '+DRILL[di].fb;fb.className='drill-fb ok';soundOk();}else{fb.textContent='✗ '+DRILL[di].fb;fb.className='drill-fb ng';soundNg();drillWrongQ.push(DRILL[di]);}document.getElementById('drill-next').style.display='inline-block';}
function drillNext(){di++;drillShow();}

/* ══ MATCH ══ */
var PAIRS=DATA.parovi;
var mSel=null,mMatched=0,mTotal=6;
function matchInit(){mSel=null;mMatched=0;var usePairs=PAIRS.slice(0,matchDiff);mTotal=usePairs.length;document.getElementById('mg-sc').textContent='0 / '+mTotal;document.getElementById('mg-fb').textContent='Klikni pojam, pa opis.';document.getElementById('mg-reset').style.display='none';document.getElementById('mg-head').querySelector('.mg-title').textContent='🎯 Poveži — '+mTotal+' parova';var left=usePairs.map(function(p){return{id:p.id,text:p.left}});var right=usePairs.map(function(p){return{id:p.id,text:p.right}});shuffle(left);shuffle(right);var lh='',rh='';left.forEach(function(l){lh+='<button class="match-btn" data-pair="'+l.id+'" data-side="L" onclick="matchClick(this)">'+l.text+'</button>';});right.forEach(function(r){rh+='<button class="match-btn" data-pair="'+r.id+'" data-side="R" onclick="matchClick(this)">'+r.text+'</button>';});document.getElementById('mg-left').innerHTML=lh;document.getElementById('mg-right').innerHTML=rh;}
function matchClick(el){if(el.classList.contains('matched'))return;if(!mSel){el.classList.add('sel');mSel=el;return;}if(el.dataset.side===mSel.dataset.side){mSel.classList.remove('sel');el.classList.add('sel');mSel=el;return;}if(el.dataset.pair===mSel.dataset.pair){el.classList.add('matched');mSel.classList.remove('sel');mSel.classList.add('matched');mMatched++;soundOk();document.getElementById('mg-sc').textContent=mMatched+' / '+mTotal;document.getElementById('mg-fb').textContent='✓ '+mMatched+'/'+mTotal;if(mMatched===mTotal){document.getElementById('mg-fb').textContent='🎉 Sve spojeno!';document.getElementById('mg-reset').style.display='block';markTab(5);soundDone();confetti();}mSel=null;}else{el.classList.add('wrong');mSel.classList.add('wrong');soundNg();document.getElementById('mg-fb').textContent='✗ Pokušaj ponovo';var a=el,b=mSel;setTimeout(function(){a.classList.remove('wrong');b.classList.remove('sel','wrong');},600);mSel=null;}}
function matchReset(){matchInit();}

/* ══ QUIZ ══ */
var ALL_Q=DATA.kviz;
var answered={},correct=0,total=ALL_Q.length,quizRendered=false,wrongIds=[],retryMode=false,retryPool=[];
function renderQuiz(pool){var qs=pool||ALL_Q;if(!pool){answered={};correct=0;wrongIds=[];}var c=document.getElementById('quiz-container');c.innerHTML='';qs.forEach(function(q,qi){var oh=q.opts.map(function(o,oi){return '<button class="qo" onclick="qa(\\''+q.id+'\\','+oi+','+o.ok+',\\''+q.id+'e\\')"><span class="qo-num">'+['A','B','C','D'][oi]+'</span>'+o.t+'</button>';}).join('');c.innerHTML+='<div class="qb" id="qb-'+q.id+'"><div class="qm">'+q.meta+'</div><div class="qq">'+q.text+'</div><div class="qb-opts">'+oh+'</div><div class="qe" id="'+q.id+'e"></div></div>';});}
function qa(qid,idx,ok,eid){if(answered[qid]!==undefined)return;var pool=retryMode?retryPool:ALL_Q;answered[qid]=ok;if(ok){correct++;soundOk();}else{soundNg();wrongIds.push(qid);}var qd=pool.find(function(q){return q.id===qid});document.querySelectorAll('#qb-'+qid+' .qo').forEach(function(o,i){o.classList.add('dis');if(i===idx)o.classList.add(ok?'ok':'ng');if(!ok&&qd.opts[i].ok)o.classList.add('ok')});var e=document.getElementById(eid);e.innerHTML='<div class="'+(ok?'qe-ok':'qe-no')+'">'+(ok?qd.c:qd.w)+'</div>';e.classList.add('show');var done=Object.keys(answered).length;var curTotal=pool.length;var pct=Math.round(done/curTotal*100);document.getElementById('quiz-prog-fill').style.width=pct+'%';document.getElementById('quiz-prog-txt').textContent=done+' / '+curTotal+' odgovoreno';var next=pool.slice(pool.indexOf(qd)+1).find(function(q){return answered[q.id]===undefined});if(next)setTimeout(function(){document.getElementById('qb-'+next.id).scrollIntoView({behavior:'smooth',block:'center'})},300);if(done===curTotal){var p=Math.round(correct/curTotal*100);document.getElementById('snum').textContent=correct+'/'+curTotal;document.getElementById('slbl2').textContent=p>=80?'Odlično! Tema je svladana.':p>=60?'Dobro! Ponovi slabije teme.':'Vrati se na Gradivo pa pokušaj ponovo.';document.getElementById('score').classList.add('show');if(p===100)confetti();soundDone();markTab(6);if(!retryMode){saveHistory(correct,curTotal);loadHistory();if(wrongIds.length>0){document.getElementById('retry-btn').style.display='inline-flex';document.getElementById('retry-count').textContent=wrongIds.length;}}else{retryMode=false;}}}
function restartQuiz(){answered={};correct=0;wrongIds=[];retryMode=false;retryPool=[];document.getElementById('score').classList.remove('show');document.getElementById('retry-btn').style.display='none';document.getElementById('retry-banner').classList.remove('show');document.getElementById('quiz-prog-fill').style.width='0%';document.getElementById('quiz-prog-txt').textContent='0 / '+total+' odgovoreno';renderQuiz();window.scrollTo({top:document.getElementById('quiz-container').offsetTop-80,behavior:'smooth'});}
function startRetry(){retryPool=ALL_Q.filter(function(q){return wrongIds.indexOf(q.id)>=0});if(!retryPool.length)return;retryMode=true;answered={};correct=0;wrongIds=[];document.getElementById('score').classList.remove('show');document.getElementById('retry-btn').style.display='none';document.getElementById('retry-count').textContent=retryPool.length;document.getElementById('retry-banner').classList.add('show');document.getElementById('quiz-prog-fill').style.width='0%';document.getElementById('quiz-prog-txt').textContent='0 / '+retryPool.length+' odgovoreno';renderQuiz(retryPool);window.scrollTo({top:document.getElementById('quiz-container').offsetTop-80,behavior:'smooth'});}

/* ══ SCORE HISTORY ══ */
function saveHistory(c,t){var h=lsLoad('history',[]);var now=new Date();h.unshift({date:now.getDate()+'.'+(now.getMonth()+1)+'. '+now.getHours()+':'+String(now.getMinutes()).padStart(2,'0'),score:c,total:t,pct:Math.round(c/t*100)});if(h.length>5)h=h.slice(0,5);lsSave('history',h);}
function loadHistory(){var h=lsLoad('history',[]);var body=document.getElementById('qh-body');var empty=document.getElementById('qh-empty');if(!h||!h.length){if(empty)empty.style.display='block';return;}if(empty)empty.style.display='none';var html='';h.forEach(function(r){var cls=r.pct>=80?'great':r.pct>=60?'good':'poor';html+='<div class="qh-row"><span class="qh-date">'+r.date+'</span><div class="qh-bar-wrap"><div class="qh-bar '+cls+'" style="width:'+r.pct+'%"></div></div><span class="qh-pct '+cls+'">'+r.score+'/'+r.total+'</span></div>';});body.innerHTML=html;}
function clearHistory(){try{localStorage.removeItem('geo_'+DATA.id+'_history')}catch(e){}document.getElementById('qh-body').innerHTML='<div class="qh-empty" id="qh-empty">Još nema rezultata.</div>';}

/* ══ FLASHCARD SYSTEM ══ */
var FC_DATA=DATA.kartice;
var fcKnew=0,fcDidnt=0,fcRated={},fcPool=[];
function fcRender(pool){
  var p=pool||FC_DATA;fcPool=p;fcRated={};fcKnew=0;fcDidnt=0;
  document.getElementById('fc-knew-n').textContent='0';
  document.getElementById('fc-didnt-n').textContent='0';
  document.getElementById('fc-remaining').textContent='/ '+p.length;
  document.getElementById('fc-done').classList.remove('show');
  var c=document.getElementById('fc-container');c.innerHTML='';
  p.forEach(function(f,i){
    c.innerHTML+='<div class="fc" id="fc-'+i+'" onclick="this.classList.toggle(\\'flipped\\')"><div class="fc-inner"><div class="fc-front"><div class="fc-emoji">'+f.e+'</div><div class="fc-term">'+f.term+'</div><div class="fc-hint">Klikni za odgovor</div></div><div class="fc-back"><div class="fc-def">'+f.def+'</div><div class="fc-author">'+f.author+'</div><div class="fc-rate-row"><button class="fc-rate knew" onclick="event.stopPropagation();fcRate('+i+',true)">✓ Znao/la</button><button class="fc-rate didnt" onclick="event.stopPropagation();fcRate('+i+',false)">✗ Ne znam</button></div></div></div></div>';
  });
}
function fcRate(idx,knew){
  if(fcRated[idx]!==undefined)return;fcRated[idx]=knew;
  if(knew)fcKnew++;else fcDidnt++;
  document.getElementById('fc-knew-n').textContent=fcKnew;
  document.getElementById('fc-didnt-n').textContent=fcDidnt;
  var btns=document.querySelectorAll('#fc-'+idx+' .fc-rate');btns.forEach(function(b){b.classList.add('rated')});
  if(knew){document.getElementById('fc-'+idx).style.borderColor='rgba(39,174,96,.3)';soundOk();}
  else{document.getElementById('fc-'+idx).style.borderColor='rgba(192,57,43,.3)';soundNg();}
  var totalRated=fcKnew+fcDidnt;
  if(totalRated>=fcPool.length){
    var pct=Math.round(fcKnew/fcPool.length*100);
    document.getElementById('fc-done-num').textContent=fcKnew+'/'+fcPool.length;
    document.getElementById('fc-done-txt').textContent=pct>=80?'Odlično! Pojmovi su ti jasni.':pct>=50?'Ponovi kartice koje nisi znao/la.':'Vrati se na gradivo pa pokušaj ponovo.';
    document.getElementById('fc-done').classList.add('show');
    if(pct===100)confetti();soundDone();markTab(2);
  }
}
function fcShuffle(){var p=FC_DATA.slice();shuffle(p);fcRender(p);}
function fcReset(){
  // If there were "didnt know" cards, filter to only those
  var unknowns=[];
  fcPool.forEach(function(f,i){if(fcRated[i]===false)unknowns.push(f)});
  if(unknowns.length>0){shuffle(unknowns);fcRender(unknowns);}
  else{fcRender(fcPool);}
}
function fcShowAll(){document.querySelectorAll('.fc').forEach(function(f){f.classList.add('flipped')});}
var fcInitDone=false;

/* ══ PERSPEKTIVE GAME ══ */
var PG_DATA=DATA.razvrstaj;
var pgIdx=0,pgScore=0,pgTotal=PG_DATA.length,pgInited=false;
function pgInit(){pgInited=true;pgIdx=0;pgScore=0;shuffle(PG_DATA);pgShow();}
function pgShow(){
  if(pgIdx>=pgTotal){document.getElementById('pg-ex').innerHTML='<span style="color:var(--amber-l);font-weight:700">🎉 Gotovo! '+pgScore+'/'+pgTotal+' točno</span>';document.getElementById('pg-opts').innerHTML='';document.getElementById('pg-fb').textContent='';document.getElementById('pg-next').style.display='none';document.getElementById('pg-fill').style.width='100%';if(pgScore===pgTotal)confetti();soundDone();markTab(1);return;}
  var p=PG_DATA[pgIdx];
  document.getElementById('pg-ex').innerHTML=p.ex;
  document.getElementById('pg-fb').textContent='';document.getElementById('pg-fb').className='pg-fb';
  document.getElementById('pg-next').style.display='none';
  document.getElementById('pg-sc').textContent=pgScore+' / '+pgTotal;
  document.getElementById('pg-fill').style.width=Math.round(pgIdx/pgTotal*100)+'%';
  document.getElementById('pg-opts').innerHTML=DATA.kategorije.map(function(k){return '<button class=\\"pg-opt\\" onclick=\\"pgAns(this,\\''+k+'\\')\\">'+k+'</button>'}).join('');
}
function pgAns(el,pick){
  var p=PG_DATA[pgIdx];
  document.querySelectorAll('.pg-opt').forEach(function(b){b.classList.add('dis');if(b.textContent.indexOf(p.ok)>-1)b.classList.add('ok')});
  if(pick===p.ok){el.classList.add('ok');pgScore++;soundOk();document.getElementById('pg-fb').textContent='✓ '+p.fb;document.getElementById('pg-fb').className='pg-fb ok';}
  else{el.classList.add('ng');soundNg();document.getElementById('pg-fb').textContent='✗ '+p.fb;document.getElementById('pg-fb').className='pg-fb ng';}
  document.getElementById('pg-sc').textContent=pgScore+' / '+pgTotal;
  document.getElementById('pg-next').style.display='inline-block';
}
function pgNext(){pgIdx++;pgShow();}

/* ══ QUIZ SHUFFLE ══ */
function shuffleQuiz(){
  shuffle(ALL_Q);answered={};correct=0;wrongIds=[];retryMode=false;retryPool=[];
  document.getElementById('score').classList.remove('show');
  document.getElementById('retry-btn').style.display='none';
  document.getElementById('retry-banner').classList.remove('show');
  document.getElementById('quiz-prog-fill').style.width='0%';
  document.getElementById('quiz-prog-txt').textContent='0 / '+total+' odgovoreno';
  renderQuiz();
  window.scrollTo({top:document.getElementById('quiz-container').offsetTop-80,behavior:'smooth'});
}

/* ══ CHECKPOINT ══ */
function cpToggle(el){el.classList.toggle('done');saveCheckpoints();updateCpUI();}
function updateCpUI(){var done=document.querySelectorAll('.cp-item.done').length;var tot=document.querySelectorAll('.cp-item').length;var pct=Math.round(done/tot*100);document.getElementById('cp-pct').textContent=pct+'%';document.getElementById('cp-footer-txt').textContent=done+' / '+tot+' završeno';document.getElementById('cp-bar-fill').style.width=pct+'%';updateProgress(pct);if(pct>=100)markTab(7);}
function saveCheckpoints(){var states=[];document.querySelectorAll('.cp-item').forEach(function(el){states.push(el.classList.contains('done'));});lsSave('cp',states);}
function loadCheckpoints(){var states=lsLoad('cp',[]);if(!states.length)return;document.querySelectorAll('.cp-item').forEach(function(el,i){if(states[i])el.classList.add('done');else el.classList.remove('done');});updateCpUI();}
function updateProgress(pct){
  // Checkpoint-driven progress feeds into combined
  updateCombinedProgress();
  if(pct>=100){var h01=document.querySelector('.sb-item.active');if(h01)h01.classList.add('done-chapter');}
}
function cpResetAll(){document.querySelectorAll('.cp-item').forEach(function(el){el.classList.remove('done')});saveCheckpoints();updateCpUI();}

/* ══ PRINT MODE ══ */
function printZapamti(){
  document.getElementById('l0').classList.add('print-target');
  window.print();
  setTimeout(function(){document.getElementById('l0').classList.remove('print-target')},500);
}

/* ══ COMBINED PROGRESS ══ */
function updateCombinedProgress(){
  var completed=Object.keys(tabCompleted).filter(function(k){return tabCompleted[k]}).length;
  var total=7;
  var pct=Math.round(completed/total*100);
  var circle=document.getElementById('hero-ring-circle');
  if(circle){var circ=138.23;circle.setAttribute('stroke-dashoffset',String(circ-(pct/100*circ)));}
  var rt=document.getElementById('hero-ring-text');if(rt)rt.textContent=pct+'%';
  var hpb=document.getElementById('hero-pb');if(hpb)hpb.style.width=pct+'%';
  var hpl=document.getElementById('hero-prog-lbl');if(hpl)hpl.textContent=completed+' / '+total+' tabova završeno';
  var pp=document.getElementById('prog-pct');if(pp)pp.textContent=pct+'%';
  var pb=document.getElementById('prog-bar');if(pb)pb.style.width=pct+'%';
  if(pct>=100){var h01=document.querySelector('.sb-item.active');if(h01)h01.classList.add('done-chapter');}
}

/* ══ SCROLL TO TOP ══ */
window.addEventListener('scroll',function(){var btn=document.getElementById('scroll-top');if(window.scrollY>400)btn.classList.add('show');else btn.classList.remove('show');});

/* ══ TAB COMPLETION BADGES ══ */
var tabCompleted=lsLoad('tabs',{});
function markTab(n){tabCompleted[n]=true;lsSave('tabs',tabCompleted);renderBadges();updateCombinedProgress();}
function renderBadges(){Object.keys(tabCompleted).forEach(function(k){var t=document.getElementById('tab-'+k);if(t&&tabCompleted[k])t.classList.add('completed');});}

/* ══ MATCH DIFFICULTY ══ */
var matchDiff=6;
function setMatchDiff(n){matchDiff=n;document.querySelectorAll('.mg-diff-btn').forEach(function(b){b.classList.remove('active')});document.getElementById('md-'+n).classList.add('active');matchInit();}

/* ══ DRILL BEST TIME + RETRY WRONG ══ */
var drillWrongQ=[];
function loadDrillBest(){var best=lsLoad('drill_best',null);var el=document.getElementById('drill-best');if(best){el.innerHTML='Najbolje: <span>'+best.time+'</span> ('+best.score+'/'+best.total+')';el.style.display='block';}else{el.style.display='none';}}
function saveDrillBest(){var time=document.getElementById('drill-timer').textContent;var best=lsLoad('drill_best',null);if(!best||dScore>best.score||(dScore===best.score&&dSeconds<best.seconds)){lsSave('drill_best',{time:time,score:dScore,total:dTotal,seconds:dSeconds});}loadDrillBest();}
function drillRetryWrong(){if(!drillWrongQ.length)return;DRILL=drillWrongQ.slice();dTotal=DRILL.length;drillWrongQ=[];di=0;dScore=0;dSeconds=0;document.getElementById('drill-retry-wrong').style.display='none';clearInterval(dTimerInt);dTimerInt=setInterval(function(){dSeconds++;var m=Math.floor(dSeconds/60);var s=dSeconds%60;document.getElementById('drill-timer').textContent=m+':'+(s<10?'0':'')+s},1000);drillShow();}

/* ══ KEYBOARD ══ */
document.addEventListener('keydown',function(e){if(e.key==='Escape'){closeSidebar();return;}var map={'1':0,'2':1,'3':2,'4':3,'a':0,'b':1,'c':2,'d':3};var k=e.key.toLowerCase();if(!(k in map))return;var idx=map[k];var active=document.querySelector('.layer.on');if(active&&active.id==='l6'){var pool=retryMode?retryPool:ALL_Q;var uq=pool.find(function(q){return answered[q.id]===undefined});if(uq){var opts=document.querySelectorAll('#qb-'+uq.id+' .qo:not(.dis)');if(opts[idx])opts[idx].click();}}if(active&&active.id==='l4'){var dos=document.querySelectorAll('#drill-opts .drill-opt:not(.dis)');if(dos[idx])dos[idx].click();}});

/* ══ TAB SCROLL INDICATORS ══ */
function updateTabScroll(){
  var tb=document.getElementById('tabbar');
  var wrap=document.getElementById('tabs-wrap');
  if(!tb||!wrap)return;
  var sl=tb.scrollLeft,sw=tb.scrollWidth,cw=tb.clientWidth;
  wrap.classList.toggle('can-scroll-right',sl+cw<sw-4);
  wrap.classList.toggle('can-scroll-left',sl>4);
}
function scrollTabIntoView(n){
  var tab=document.getElementById('tab-'+n);
  var tb=document.getElementById('tabbar');
  if(!tab||!tb)return;
  var tl=tab.offsetLeft;var tw=tab.offsetWidth;var cl=tb.scrollLeft;var cw=tb.clientWidth;
  if(tl<cl){tb.scrollTo({left:tl-8,behavior:'smooth'});}
  else if(tl+tw>cl+cw){tb.scrollTo({left:tl+tw-cw+8,behavior:'smooth'});}
  setTimeout(updateTabScroll,350);
}

/* ══ INIT ══ */
(function(){
  loadCheckpoints();renderBadges();updateCombinedProgress();
  // Tab scroll indicators
  var tb=document.getElementById('tabbar');
  if(tb){tb.addEventListener('scroll',updateTabScroll);setTimeout(updateTabScroll,100);}
  window.addEventListener('resize',updateTabScroll);
})();
`
