// ChapterWrapper izvršava ovaj dodatak u istome opsegu kao DIAG0_Q i sw.
export const DIJAGNOSTIKA = `
let d0idx=0, d0score=0, d0items=[];
const d0el=id=>document.getElementById(id);
function diag0Skip(){d0el('diag0').dataset.state='dismissed';}
function diag0Reset(){d0el('diag0').dataset.state='intro';}
function diag0Start(){
  d0idx=0;
  d0score=0;
  d0items=DIAG0_Q.slice();
  for(let i=d0items.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [d0items[i],d0items[j]]=[d0items[j],d0items[i]];
  }
  d0items=d0items.slice(0,5);
  d0el('diag0').dataset.state='quiz';
  d0Show();
}
function d0Progress(done){
  d0el('diag0-correct').textContent=d0score;
  d0el('diag0-bar').style.width=(done/d0items.length*100)+'%';
}
function d0Show(){
  const q=d0items[d0idx], opts=d0el('diag0-opts');
  d0Progress(d0idx);
  d0el('diag0-idx').textContent=d0idx+1;
  const title=d0el('diag0-q');
  title.textContent=q.q;
  title.tabIndex=-1;
  title.focus();
  opts.replaceChildren();
  q.o.forEach((value,i)=>{
    const choice=document.createElement('button');
    choice.className='diag-opt';
    choice.textContent=value;
    choice.onclick=()=>{
      for(const b of opts.children)b.disabled=true;
      opts.children[q.t].classList.add('correct');
      if(i===q.t)d0score++;
      else choice.classList.add('wrong');
      d0Progress(d0idx+1);
      const note=document.createElement('p');
      note.setAttribute('role','status');
      note.textContent=(i===q.t?'Točno! ':'Točan odgovor je „'+q.o[q.t]+'”. ')+(q.e||'');
      const next=document.createElement('button');
      next.className='diag-btn diag-btn-primary';
      next.textContent=d0idx+1===d0items.length?'Prikaži rezultat':'Sljedeće pitanje';
      next.onclick=()=>{
        next.disabled=true;
        if(++d0idx===d0items.length)diag0End();
        else d0Show();
      };
      opts.append(note,next);
      next.focus({preventScroll:true});
    };
    opts.appendChild(choice);
  });
}
function diag0End(){
  d0el('diag0').dataset.state='result';
  const pct=Math.round(d0score/d0items.length*100);
  const title=d0el('d0rtitle');
  title.textContent=d0score+' / '+d0items.length+' — '+pct+'%';
  title.tabIndex=-1;
  title.focus();
  const tab=pct>=80?6:1;
  const label=d0el('tab'+tab).firstChild.textContent.trim();
  d0el('d0rdesc').textContent=pct>=80?'Odlično! Provjeri znanje u kvizu cijelog poglavlja.':'Za ponavljanje otvori karticu „'+label+'”.';
  const btn=d0el('d0rbtn');
  btn.textContent=label+' →';
  btn.onclick=()=>sw(tab);
}
`;
