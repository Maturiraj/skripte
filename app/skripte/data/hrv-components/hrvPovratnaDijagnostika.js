// ChapterWrapper izvršava dodatak uz postojeće stanje i završetak dijagnostike.
export const DIAG0_FEEDBACK_SCRIPT = `
function d0RenderChoices(q, opts){
  opts.replaceChildren();
  const buttons = q.o.map((option, i)=>{
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'diag-opt';
    button.textContent = option;
    button.onclick = ()=>{
      if(button.disabled) return;
      const correct = i === q.t;
      buttons.forEach(choice=>{ choice.disabled = true; });
      buttons[q.t].classList.add('correct');
      if(correct) d0score++;
      else button.classList.add('wrong');
      document.getElementById('d0correct').textContent = d0score + ' točno';

      const status = correct ? 'Točno.' : 'Točan odgovor je „' + q.o[q.t] + '”.';
      feedback.textContent = status + (q.e ? ' ' + q.e : '');
      const last = d0idx + 1 === DIAG0_Q.length;
      const next = document.createElement('button');
      next.type = 'button';
      next.className = 'nb-btn primary';
      next.textContent = last ? 'Prikaži rezultat' : 'Sljedeće pitanje';
      next.onclick = ()=>{
        if(next.disabled) return;
        next.disabled = true;
        d0idx++;
        d0Show();
        if(last){
          const result = document.getElementById('d0rtitle');
          result.tabIndex = -1;
          result.focus();
        }
      };
      opts.appendChild(next);
      next.focus();
    };
    return button;
  });
  const feedback = document.createElement('div');
  feedback.className = 'prose';
  feedback.setAttribute('role','status');
  opts.append(...buttons, feedback);
  const title = document.getElementById('d0text');
  title.tabIndex = -1;
  title.focus();
}
`;
