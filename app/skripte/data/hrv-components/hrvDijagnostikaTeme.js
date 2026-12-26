export const DIAG_TEMA_PRESKOK = `
        <div class="diag-skip-q-row">
          <button type="button" class="diag-btn diag-btn-ghost" id="diag-skip-answer">Ne znam</button>
        </div>`;

export const DIAG_TEMA_OBRAZLOZENJE = `
        <div role="status">
          <p class="diag-res-rec" id="diag-feedback" hidden></p>
        </div>
        <button type="button" class="diag-btn diag-btn-primary" id="diag-next" hidden></button>`;

// ChapterWrapper pokreće skriptu u opsegu poglavlja, uz DIAG_QUESTIONS i diagState.
export const DIAG_TEMA_SCRIPT = `
function diagRender(){
  var q = DIAG_QUESTIONS[diagState.idx];
  var title = document.getElementById('diag-q');
  var opts = document.getElementById('diag-opts');
  var feedback = document.getElementById('diag-feedback');
  var next = document.getElementById('diag-next');
  var skip = document.getElementById('diag-skip-answer');
  document.getElementById('diag-idx').textContent = diagState.idx + 1;
  document.getElementById('diag-topic').textContent = q.topic;
  var bar = document.getElementById('diag-prog-bar');
  if(bar) bar.style.width = (diagState.idx / DIAG_QUESTIONS.length * 100) + '%';

  feedback.hidden = true;
  feedback.textContent = '';
  next.hidden = true;
  skip.hidden = false;
  skip.onclick = function(){ diagAnswer(null); };
  title.textContent = q.q;
  opts.replaceChildren();
  q.opts.forEach(function(option, i){
    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'diag-opt';
    button.textContent = option;
    button.onclick = function(){ diagAnswer(i); };
    opts.appendChild(button);
  });
  title.focus();
}

function diagAnswer(answerIdx){
  var q = DIAG_QUESTIONS[diagState.idx];
  if(!q || diagState.answered.length !== diagState.idx) return;
  var isCorrect = answerIdx === q.correct;
  diagState.answered.push({ topic: q.topic, correct: isCorrect, skipped: answerIdx === null });
  if(isCorrect) diagState.correct++;
  document.getElementById('diag-correct').textContent = diagState.correct;

  document.querySelectorAll('#diag-opts .diag-opt').forEach(function(button, i){
    button.disabled = true;
    if(i === q.correct) button.classList.add('diag-correct');
    else if(i === answerIdx) button.classList.add('diag-wrong');
  });
  if(isCorrect) soundOk();
  else if(answerIdx !== null) soundNg();

  var feedback = document.getElementById('diag-feedback');
  var status = isCorrect ? 'Točno. ' : 'Točan odgovor je „' + q.opts[q.correct] + '”. ';
  feedback.hidden = false;
  feedback.textContent = status + q.exp;
  document.getElementById('diag-skip-answer').hidden = true;
  var next = document.getElementById('diag-next');
  next.textContent = diagState.idx + 1 === DIAG_QUESTIONS.length ? 'Prikaži rezultat' : 'Sljedeće pitanje';
  next.hidden = false;
  next.onclick = diagNext;
  next.focus();
}

function diagNext(){
  if(diagState.answered.length !== diagState.idx + 1) return;
  diagState.idx++;
  if(diagState.idx === DIAG_QUESTIONS.length){
    diagFinish();
    document.getElementById('diag-res-msg').focus();
  } else {
    diagRender();
  }
}
`;
