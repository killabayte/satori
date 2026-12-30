const $ = id=>document.getElementById(id);
let mode='child', attempts=[], step='start', branch='', verdict='', choicesOpen=false;
const btn=(a,t,c='primary')=>`<button class="${c}" data-action="${a}">${t}</button>`;
const tag=t=>`<div class="tag">${t}</div>`;
const top=(subtitle,title)=>`<div class="top"><div>${tag(subtitle)}<h1>${title}</h1></div>${btn('reset','Сначала','small')}</div>`;
const card=t=>`<section class="single">${t}</section>`;
const note=(who,body)=>`<aside class="footnote"><b>${who}</b><span>${body}</span></aside>`;
const actions=t=>`<div class="actions">${t}</div>`;
const nextButton=()=>btn('transfer','Дальше →');
const after=()=>actions(btn('reset','Начать заново','secondary')+btn('prompt',mode==='child'?'Новая игра с ИИ для взрослого':'Обсудить с ИИ'));

function hills(n, show) {
  function lamp(i,on) {
    const x=48+(i%5)*111;
    const y=44+Math.round(27*Math.sin((x/540)*Math.PI))+(i>=5?110:0);
    return `<g transform="translate(${x} ${y})">
    <path d="M0 -3V17" stroke="#394640" stroke-width="2"/>
    ${on?`<circle cy="41" r="52" fill="url(#glow)"/>
    <rect x="-14" y="9" width="28" height="9" rx="3" fill="#432d2b"/>
    <path d="M0 68v16m-5-3v7m10-7v7" stroke="#a83922" stroke-width="3"/>
    <rect x="-13" y="67" width="26" height="7" rx="3" fill="#432d2b"/>
    <rect x="-27" y="16" width="54" height="53" rx="20" fill="url(#silk)"/>
    <path d="M-23 27h46m-50 10h54m-54 10h54m-50 10h46" stroke="#852710" stroke-width="1" opacity=".38"/>
    <path d="M-9 22q-9 19 0 38" stroke="#ffe0a2" stroke-width="3" fill="none" opacity=".7"/>`:
    '<rect x="-24" y="16" width="48" height="53" rx="19" fill="#f3f2dd" stroke="#516257" stroke-dasharray="5 5" stroke-width="2"/>'}
    </g>`;
  }
  const lines=Array.from({length:2},(_,i)=>`<path d="M-5 ${41+i*110}q275 58 550 0" stroke="#455452" stroke-width="2.6" fill="none"/>`).join('');
  const count=show?10:n;
  const desc=show?'Семь зажжённых фонариков и пустые контуры до десяти':n+' красных фонариков над горами';
  return `<div class="left art"><svg viewBox="0 0 540 410" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${desc}">
  <defs>
   <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#cedfd9"/><stop offset=".69" stop-color="#ffe9c9"/><stop offset="1" stop-color="#e8c196"/></linearGradient>
   <radialGradient id="glow"><stop stop-color="#ffbb5b" stop-opacity=".85"/><stop offset="1" stop-color="#ffb74c" stop-opacity="0"/></radialGradient>
   <linearGradient id="silk" x2="1" y2=".1"><stop stop-color="#ad3022"/><stop offset=".48" stop-color="#ff9d49"/><stop offset="1" stop-color="#c53924"/></linearGradient>
   <g id="tree"><path d="M0 0l-6 15h3l-7 11h5l-8 12H13L5 26h5L3 15h3Z"/><rect x="-2" y="34" width="4" height="12"/></g>
  </defs>
  <rect width="540" height="410" fill="url(#sky)"/>
  <circle cx="424" cy="292" r="46" fill="#ef8660"/>
  <path d="M0 277L76 225L124 276L165 257L275 315L400 340L540 251V410H0" fill="#a0bcb2"/>
  <path d="M0 353L125 300L195 252L247 211L277 211L360 274L408 308L540 352V410H0" fill="#547d76"/>
  <path d="M196 252L247 211L277 211L345 263L295 242L311 270L267 239L241 260L245 242L209 268L221 246Z" fill="#fffae5"/>
  <path d="M0 251Q90 268 159 325T310 364L540 268V410H0" fill="#386760"/>
  <path d="M0 368L540 323V410H0" fill="#94b7a9"/>
  <path d="M0 367Q145 323 230 367L155 382L257 410H0M540 309Q445 307 342 386L540 407Z" fill="#204b44"/>
  <g fill="#204b44"><use href="#tree" transform="translate(46 283) scale(1.7)"/><use href="#tree" transform="translate(76 312)"/><use href="#tree" transform="translate(480 261) scale(1.9)"/><use href="#tree" transform="translate(440 304) scale(.8)"/></g>
  <path d="M254 381h53m-35 8h61m-128 8h86m25-25h20" stroke="#ffedc8" stroke-width="2"/>
  ${lines}${Array.from({length:count},(_,i)=>lamp(i,i<n)).join('')}</svg></div>`;
}
function family() {
  if(step==='done')return childSummary();
  if(step==='example')return top('Вместе · Разбор','Проверим на пальцах')+card(
    '<h2>Семь и ещё три — это десять.</h2><p>Поднимите семь пальцев. Посчитайте, сколько ещё нужно разогнуть, чтобы показать десять.</p><p class="hint">Пусть ребёнок покажет свой способ. Затем попробуйте другую задачу.</p>'+actions(nextButton()));
  const t=activities[step], fresh=step==='transfer';
  const picture=fresh?'<div class="left">'+tag('Без рисунка')+'<h2>А теперь представь коробку карандашей.</h2><p>Можно ответить вслух или показать пальцами.</p></div>':hills(step==='english'?8:7,step==='show');
  const controls=Array.from({length:11},(_,n)=>btn('n'+n,n,'num')).join('')+'<button class="num skip" data-action="skip" aria-label="Пока не знаю">?</button>';
  return top('С ребёнком · '+(fresh?'Проверка':'Игра на 5 минут'),fresh?'Новый пример':'Праздник фонариков')+
    `<div class="grid">${picture}<section class="right">
    ${t.tip?'<p class="tip">'+t.tip+'</p>':''}
    <p class="question" lang="${t.lang}">${t.q}</p>
    <div>${btn('listen','▷ &nbsp; Послушать','audio')}<div class="hint" id="voiceNotice" role="status"></div></div>
    <div class="nums">${controls}</div>
    <p class="hint">Выбери число или нажми «?», если пока не знаешь.</p></section></div>`+
    note('Взрослому',fresh?'Дайте время подумать. После ответа попросите показать, как получилось.':'Прочитайте вопрос вслух, если диктор недоступен. Пусть ребёнок сначала ответит сам. Можно остановиться в любой момент.');
}
function childSummary(){
  const initial=attempts[0].result==='hit', translation=attempts.find(a=>a.id==='home');
  const last=attempts[attempts.length-1];
  const story=initial?'Первый ответ совпал сразу. Спросите, как ребёнок проверил себя.':
    translation?.result==='hit'?'Ответ совпал после перевода. Возможно, дело в словах «how many more» или просто во второй попытке. Проверьте эту фразу на других предметах.':
    attempts.some(a=>a.id==='show'&&a.result==='hit')?'С рисунком получилось. Попробуйте раскладывать предметы в два ряда по пять, затем уберите один ряд.':
    'Попробуйте ещё раз в другой день с настоящими предметами. Причина затруднения пока неясна.';
  const correction=attempts.some(a=>a.id==='english'&&a.result!=='hit')?'<p>Во втором английском примере восьми фонарикам до десяти не хватает двух. Покажите это в конце игры.</p>':'';
  const rows=attempts.map(a=>`<div class="score"><span>${activities[a.id].label}</span><b>${{hit:'Верно',miss:'Другой ответ',skip:'Пропуск'}[a.result]}</b></div>`).join('');
  return top('Итог · Для взрослого','Что получилось')+card(
    `<p>${story}</p>${rows}${correction}<p>${last.result==='hit'?'С карандашами получилось без подсказки в этой задаче.':'В коробке оставалось четыре места. Покажите это на десяти предметах, если ребёнку интересно.'} Одного примера мало для вывода о навыке.</p>
    <div class="tip"><b>Завтра без экрана</b><p>Нужно десять салфеток, на столе пять. Сколько ещё принести? Пусть ребёнок объяснит ответ игрушке.</p></div>
    <p><b>Логика и творчество</b> · Нарисуйте цепочку «круг, звезда, круг, звезда». Попросите продолжить узор и придумать свой для вас.</p>`+after());
}
function adult(){
  if(step==='done')return adultSummary();
  if(step==='transfer')return top('CTO / MLOps · Проверка','Другой продукт, то же решение')+card(
    '<h2>Бот закрыл на 20% больше чатов. Расширяем запуск?</h2><p>Бот работает на 15% трафика два дня. Повторные обращения можно оценить только через неделю. Служба поддержки просит увеличить долю до 80% сегодня.</p><p>У тебя 30 секунд на ответ директору. Проговори его вслух до открытия критериев.</p>'+
    actions(btn('rubric','Я ответил. Сверить с критериями')));
  if(step==='rubric')return top('CTO / MLOps · Самопроверка','Что прозвучало в решении?')+card(
    '<fieldset><legend>Отметь только то, что сказал до открытия списка.</legend>'+
    rubric.map((s,i)=>`<label><input type="checkbox" value="${i}">${s}</label>`).join('')+'</fieldset>'+
    actions(btn('finish','Подвести итог')));
  if(step==='review') {
    const probe=cases[branch];
    return top('CTO / MLOps · Разбор','Как обосновать решение')+
      card(`<h2>${verdict==='covered'?'Ты выбрал обоснованный шаг.':'Осталась неопределённость.'}</h2><p>${probe.feedback}</p><p class="tip"><b>CFO спрашивает</b><br>«Кампания закончится сегодня. Почему твой вариант стоит потраченного времени?»</p><p>Назови решение и компромисс в двух фразах. После этого проверь тот же навык на другом продукте.</p>`+actions(btn('transfer','Перейти к новой задаче →')));
  }
  const task=cases[step];
  const options=task.choices.map(([label],i)=>btn('pick'+i,`<span class="index">0${i+1}</span>${label}`,'choice')).join('');
  return top('CTO / MLOps · '+(step==='launch'?'Кейс на 10 минут':'Уточнение'),task.title)+
    `<div class="grid"><section class="left">${tag('Вымышленный кейс · Поиск')}<h2>${task.body}</h2>${task.facts?'<div class="facts">'+task.facts.map(([k,v])=>`<div><span>${k}</span><b>${v}</b></div>`).join('')+'</div>':''}</section>
    <section class="right"><p class="question">${task.q}</p>
    ${choicesOpen?'<div class="box">'+options+'</div>':actions(btn('open','Ответил. Открыть варианты'))}</section></div>`+
    note('Как проходить','Сначала защити своё решение вслух, затем выбери ближайший вариант. Для открытого диалога с моделью воспользуйся инструкцией внизу.');
}
function adultSummary(){
  const marks=Array.from(document.querySelectorAll('input:checked'),el=>+el.value);
  const gap=rubric.findIndex((_,i)=>!marks.includes(i));
  const probes=['Какую метрику бот может улучшить, одновременно ухудшая опыт клиента?','Какие категории обращений попали в каждую группу?','Как ограничишь ущерб до получения данных? Когда остановишь эксперимент?','Кто принимает решение и когда пересматривает его?','Что поменяется, если стоимость живой поддержки завтра удвоится?'];
  return top('Итог · Самооценка','Записка для следующего занятия')+card(
    `<p><b>Навык для практики</b> · ${cases[branch].focus}. ${verdict==='covered'?'Ты выбрал подходящую проверку.':'К этому стоит вернуться с новым примером.'}</p>
    <p>В кейсе с ботом по твоей оценке прозвучало ${marks.length} из 4 пунктов. Само приложение речь не анализировало.</p><h2>${probes[gap<0?4:gap]}</h2>
    <p class="tip"><b>Повтори через два дня без подсказок</b><br>Модель автодополнения ускорила написание кода на 15%. Дефекты видны через месяц. Команда просит бюджет на все лицензии завтра. Что рекомендуешь?</p>
    <p class="hint">Для живого разбора скопируй сценарий в новый чат. Он начнётся с исходного кейса и не содержит твоих ответов.</p>`+after());
}
function draw(){
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  for(const id of ['child','adult'])$(id).setAttribute('aria-pressed',String(mode===id));
  $('promptButton').textContent=mode==='child'?'Взрослому · Как подготовить игру с ИИ':'Открыть инструкцию для ИИ-наставника';
  $('stage').innerHTML=mode==='child'?family():adult();
  $('stage').focus({preventScroll:true});
  window.scrollTo(0,0);
}
function listen(){
  const t=activities[step], el=$('voiceNotice');
  const fallback=()=>{el.textContent='Диктор недоступен. Попроси взрослого прочитать вопрос.'};
  if(!('speechSynthesis' in window && 'SpeechSynthesisUtterance' in window))return fallback();
  const voice=speechSynthesis.getVoices().find(v=>v.localService&&v.lang.toLowerCase().startsWith(t.lang));
  if(!voice)return fallback();
  speechSynthesis.cancel();
  const speech=new SpeechSynthesisUtterance(t.q);
  speech.voice=voice; speech.lang=voice.lang; speech.rate=0.86;
  speech.onerror=e=>{if(!['interrupted','canceled'].includes(e.error))fallback()};
  el.textContent='';speechSynthesis.speak(speech);
}
function openPrompt(){
  $('dialogTitle').textContent=mode==='child'?'Карточка для взрослого':'Живой разбор с ИИ';
  $('dialogText').textContent=mode==='child'?'Вставьте инструкцию в свой чат с моделью. Проверьте карточку заранее и проведите игру сами. Сведения о ребёнке и его ответы не нужны.':'Вставь инструкцию в новый чат с моделью. Отвечай своими словами на вопросы по вымышленному кейсу. Не указывай данные компании.';
  $('promptText').value=prompts[mode];$('status').textContent='';$('promptDialog').showModal();
}
async function copyPrompt(){
  try{await navigator.clipboard.writeText($('promptText').value);$('status').textContent='Скопировано'}
  catch{$('promptText').focus();$('promptText').select();$('status').textContent='Нажми ⌘C или Ctrl+C'}
}
function restart(){
  attempts=[];branch='';verdict='';choicesOpen=false;step=mode==='adult'?'launch':'start';
}
document.addEventListener('click',e=>{
  const action=e.target.closest('button')?.dataset.action;
  if(!action)return;
  if(action==='listen')return listen();
  if(action==='prompt')return openPrompt();
  if(action==='close')return $('promptDialog').close();
  if(action==='copy')return copyPrompt();
  if(action==='child'||action==='adult'){
    if(action===mode)return;
    mode=action;restart();
  } else if(action==='reset')restart();
  else if(action==='skip'||action.startsWith('n')){
    const attempt=childStep(step,action==='skip'?null:Number(action.slice(1)));
    attempts.push(attempt);step=attempt.next;
  } else if(action==='open')choicesOpen=true;
  else if(action.startsWith('pick')){
    const next=cases[step].choices[Number(action.slice(4))][1];
    if(step==='launch'){step=branch=next;choicesOpen=false}
    else {verdict=next;step='review'}
  } else if(action==='transfer'||action==='rubric')step=action;
  else if(action==='finish')step='done';
  draw();
});
if ('speechSynthesis' in window) speechSynthesis.getVoices();
draw();
