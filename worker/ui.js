export const page = `<!doctype html><html lang="kk"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><meta name="theme-color" content="#ffffff"><title>Бағдар | Ақпараттық жүйелер</title><link rel="stylesheet" href="/style.css"><script defer src="/app.js"></script></head><body><div id="app"></div><noscript>Сайтты пайдалану үшін JavaScript қосыңыз.</noscript></body></html>`;
export const css = `
:root{color-scheme:light;--bg:#fff;--panel:#fff;--soft:#f2f7ff;--edge:#d7e3f3;--control:#9db5d5;--ink:#152842;--muted:#455b75;--blue:#1657bb;--blue-strong:#123d80;--warn:#a82420;--ok:#176150;font:100%/1.55 system-ui,sans-serif}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);min-width:0}a{color:var(--blue);text-underline-offset:4px}button,input,select,textarea{font:inherit}button,a.btn{border:1px solid transparent;background:var(--blue);color:#fff;padding:.62rem .95rem;border-radius:.7rem;font-weight:700;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;min-height:44px;max-width:100%}button.secondary,.btn.secondary{background:white;border-color:var(--control);color:var(--blue-strong)}button:hover,a.btn:hover{background:#10499f}button.secondary:hover,.btn.secondary:hover{background:#e9f2ff}button:disabled{opacity:.58;cursor:wait}:focus-visible{outline:3px solid #2170de;outline-offset:3px}.wrap{width:min(1150px,100% - 2.5rem);margin-inline:auto}header{background:white;border-bottom:1px solid var(--edge);padding:1rem 0}.head,.row,.actions{display:flex;align-items:center;gap:.65rem;flex-wrap:wrap}.head,.between{justify-content:space-between}.brand{display:flex;align-items:center;gap:.75rem;font-size:1.35rem;font-weight:790;color:var(--blue-strong)}.mark{display:grid;place-items:center;border-radius:.75rem;background:var(--blue);color:#fff;width:2.5rem;height:2.5rem}.kicker{color:var(--blue-strong);letter-spacing:.08em;text-transform:uppercase;font-size:.82rem;font-weight:750}.muted{color:var(--muted)}h1,h2,h3,p{margin:0 0 .65rem}h1{font-size:clamp(1.95rem,5vw,3.5rem);letter-spacing:-.046em;line-height:1.08}h2{font-size:1.35rem;line-height:1.25}h3{font-size:1.08rem;line-height:1.3}.hero{margin:1.5rem 0;padding:clamp(1.2rem,4vw,2.5rem);border:1px solid #c7daf7;border-radius:1.15rem;background:linear-gradient(125deg,#f9fbff 18%,#e9f3ff 100%)}.hero p{max-width:64ch}.tag{background:#eaf2ff;border:1px solid #c7daf7;border-radius:2rem;padding:.16rem .6rem;display:inline-block;font-size:.88rem;color:var(--blue-strong)}main{padding-bottom:3rem}.columns{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1rem}.login{display:grid;grid-template-columns:1.2fr 1fr;gap:1.25rem;margin:2rem auto}.login .hero{margin:0;min-height:26rem}.panel,.branch,.question{background:var(--panel);border:1px solid var(--edge);border-radius:1rem;padding:1.1rem;min-width:0;overflow-wrap:anywhere;box-shadow:0 2px 8px #173a6c08}.panel+ .panel,.question+.question{margin-top:.8rem}.branch{background:var(--soft)}.branch .panel{margin-top:.8rem}.section{margin-top:1.7rem}.stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.65rem;margin:1rem 0}.stats .panel{margin:0}.num{font-size:clamp(1.25rem,3vw,2rem);line-height:1.2;color:var(--blue-strong);font-weight:800;display:block}.nav{margin:1rem 0}.nav button[aria-current="page"],.nav button[aria-current="page"]:hover{background:var(--blue);border-color:var(--blue);color:white}.tile{display:flex;width:100%;text-align:left;justify-content:space-between;gap:.55rem;margin-top:.45rem}.tile span:last-child{color:var(--blue-strong);font-size:.9rem}form{display:grid;gap:.7rem}label{display:grid;gap:.3rem}input:not([type=radio]),select,textarea{width:100%;background:white;color:var(--ink);border:1px solid var(--control);border-radius:.55rem;padding:.58rem;min-height:44px}select{appearance:none;padding-right:2rem;background:linear-gradient(45deg,transparent 50%,#245391 50%) calc(100% - 18px) 50%/6px 6px no-repeat,linear-gradient(135deg,#245391 50%,transparent 50%) calc(100% - 12px) 50%/6px 6px no-repeat,#fff}fieldset{min-width:0}legend{font-weight:730;padding:0 .4rem}.option{display:flex;gap:.65rem;align-items:center;border:1px solid var(--edge);border-radius:.55rem;margin:.4rem 0;padding:.55rem;cursor:pointer}.option:has(:checked){border-color:var(--blue);background:#ebf3ff}.option input{accent-color:var(--blue);width:1.15rem;height:1.15rem;flex:none}.err{color:var(--warn);margin:.4rem 0}.ok{color:var(--ok)}.notice{border-left:3px solid var(--blue);padding:.2rem 0 .2rem .8rem;color:var(--muted)}.linear{height:.55rem;width:100%;accent-color:var(--blue)}details{margin-top:.65rem}summary{cursor:pointer}.demo{margin-top:1rem}.demo button{font-size:.9rem}.login form input{font-size:16px}.history{display:grid;gap:.65rem}.history details{margin:0}.badge{font-size:1.1rem}.skip{position:absolute;left:-300vw}.skip:focus{left:1rem;top:1rem;background:white;z-index:5;padding:.7rem}
pre{background:#f0f6ff;border:1px solid var(--edge);border-radius:.6rem;padding:.75rem;white-space:pre-wrap;overflow-wrap:anywhere;color:var(--ink)}textarea.code{font:1rem/1.55 ui-monospace,SFMono-Regular,Consolas,monospace;tab-size:4;min-height:13rem;background:#f7faff}dl.checks{margin:0}dl.checks div{display:flex;justify-content:space-between;gap:.6rem;align-items:center;border-bottom:1px solid var(--edge);padding:.4rem 0}dl.checks dd{margin:0}.practiceform button{justify-self:start}.trace{max-height:26rem;overflow:auto}
.points-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1rem}.points-grid>.panel{margin:0;scroll-margin-top:1rem}.points-grid h3{font-size:1.2rem}.point-actions{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.42rem}.point-actions a{padding:.5rem .36rem;white-space:nowrap;font-size:.91rem}.point-actions a.opened{background:#edf5ff;border-color:#4e78ba}.point-meta{font-size:.9rem;margin-top:.75rem}.point-detail-list{list-style:none;padding:0;margin:.45rem 0}.point-detail-list li{margin:.5rem 0}.point-detail-list a{overflow-wrap:anywhere}.resource-count{margin-top:.55rem}.point-actions a:focus-visible{position:relative;z-index:1}
@media(max-width:700px){.points-grid{grid-template-columns:1fr}}
@media(max-width:390px){.point-actions{grid-template-columns:repeat(3,minmax(0,1fr))}.point-actions a{font-size:.83rem;white-space:normal;overflow-wrap:anywhere;padding:.45rem .2rem;text-align:center}}
@media(max-width:700px){.columns,.login{grid-template-columns:1fr}.login .hero{min-height:0}.login{margin-top:1rem}.wrap{width:calc(100% - 1.5rem)}.stats .panel{padding:.6rem}.stats .muted{font-size:.86rem}}
@media(prefers-reduced-motion:no-preference){button{transition:background-color .15s ease}}
`;
export const client = String.raw`
const app=document.getElementById('app');
let s=null, view='home', lesson=null, quiz=null, result=null, msg='', err='', cpp=null, cppReport=null, cppDraft=null, cppExplanation='';
const esc=x=>String(x??'').replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[k]));
const fmt=x=>new Date(x).toLocaleString('kk-KZ',{dateStyle:'short',timeStyle:'short',timeZone:'Asia/Almaty'});
const labels={student:'Студент',aida:'Оқытушы',dan:'Оқытушы',admin:'Әкімші'};
const route=(id,title,active=false)=>'<button type="button" class="secondary" data-do="'+id+'" '+(active?'aria-current="page"':'')+'>'+title+'</button>';
const tag=x=>'<span class="tag">'+esc(x)+'</span>';
const flash=()=>'<div role="status">'+(msg?'<p class="ok">'+esc(msg)+'</p>':'')+(err?'<p class="err">'+esc(err)+'</p>':'')+'</div>';
const stat=(v,n)=>'<div class="panel"><strong class="num">'+esc(v)+'</strong><span class="muted">'+esc(n)+'</span></div>';
const pick=(name,list,selected)=>'<select name="'+name+'" required><option value="">Таңдаңыз</option>'+list.map(([id,x])=>'<option value="'+esc(id)+'" '+(id===selected?'selected':'')+'>'+esc(x)+'</option>').join('')+'</select>';
const title=(k,t,p='')=>'<section class="hero"><p class="kicker">'+k+'</p><h1>'+t+'</h1>'+(p?'<p class="muted">'+p+'</p>':'')+'</section>';
const shell=x=>'<a class="skip" href="#main">Мазмұнға өту</a><header><div class="wrap head"><div class="brand"><span class="mark" aria-hidden="true">◇</span>Бағдар</div><div class="row">'+(s?tag(labels[s.role]+(s.guest?' · Демо':''))+'<span class="muted">'+esc(s.name)+'</span>'+route('logout','Шығу'):tag('Оқу платформасының демосы'))+'</div></div></header><main class="wrap" id="main" tabindex="-1">'+x+'</main>';
async function api(path,data){
 const r=await fetch('/api/'+path,{...(data!==undefined?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}:{}),cache:'no-store'});
 const j=await r.json();if(!r.ok){const e=new Error(j.error||'Қате');e.status=r.status;throw e}return j;
}
const get=async()=>{s=await api('state')};
async function restoreEntry(){
 if(!s||s.role!=='student'||!s.teacher)return;
 const query=new URLSearchParams(location.search), id=query.get('exam')||query.get('lesson');
 if(!id||!Object.hasOwn(s.catalog,id))return;
 lesson=id;view='lesson';
 if(query.has('exam')){
  try{quiz=await api('quiz/'+id);view='exam';}
  catch(e){err='Емтихан ашылмады. '+e.message;}
 }
}
function updateEntry(action,id){
 const next=action==='lesson'||action==='exam'?'/?'+action+'='+encodeURIComponent(id):'/';
 try{if(location.pathname+location.search!==next)history.replaceState(null,'',next)}catch{}
}
function login(){
 return '<div class="login">'+title('Ақпараттық жүйелер • 3-курс','Ақпараттық жүйелерді үйреніңіз','Талаптарды талдаудан бастап деректер қорына, веб-жүйелерге және тестілеуге дейін. Ресурсты ашып, білімді осы сайтта тексеріңіз.')+'<section class="panel"><h2>Жүйеге кіру</h2><p class="muted">Демо рөлді таңдап, «Кіру» батырмасын басыңыз. Тіркелу қажет емес. Нақты жеке деректерді енгізбеңіз.</p>'+flash()+'<form data-form="login">'+
 '<label>Логин<input name="user" required autocomplete="username" autocapitalize="none"></label><label>Құпиясөз<input name="password" type="password" required autocomplete="current-password"></label><button>Кіру</button></form>'+
 '<div class="demo"><p class="muted">Демо аккаунтты толтыру</p><div class="actions">'+route('demo:student','Студент')+route('demo:aida','Оқытушы')+route('demo:admin','Әкімші')+'</div></div></section></div>';
}
function progress(d){
 const n=d.visits.length,b=Object.keys(d.best).length,p=Object.values(d.best).filter(x=>x>=70).length;
 return '<div class="stats">'+stat(n+' / 8','Ресурс ашылды')+stat(b+' / 8','Емтихан тапсырылды')+stat(p+' / 8','Өту шегіне жетті')+'</div><progress class="linear" value="'+n+'" max="8" aria-label="Ашылған ресурстар үлесі"></progress><p class="muted">Сілтемені ашу оқу барысын көрсетеді. Білім деңгейі тек емтихан бойынша бағаланады.</p>'+(d.pointVisits?.length?'<p class="muted resource-count">Жеке тармақ бойынша ашылған ресурстар: <strong>'+d.pointVisits.length+' / 48</strong></p>':'');
}
function enroll(){
 return '<section class="panel"><h2>Бағдарлама мен оқытушы</h2><form data-form="enroll"><label>Мамандық'+pick('major',[['is','Ақпараттық жүйелер']],s.teacher?'is':'')+'</label><label>Оқытушы'+pick('teacher',s.teachers.map(t=>[t.id,t.name+' · '+t.area]),s.teacher)+'</label><button>Таңдауды сақтау</button></form></section>';
}
function map(){
 return '<div class="columns">'+s.course.map(b=>'<section class="branch"><p class="kicker">'+b.icon+' Оқу бағыты</p><h2>'+esc(b.name)+'</h2>'+b.groups.map(g=>'<div class="panel"><h3>'+esc(g.name)+'</h3>'+g.ids.map(id=>'<button class="secondary tile" data-do="lesson:'+id+'"><span>'+esc(s.catalog[id].title)+'</span><span>'+ (s.best[id]!==undefined?s.best[id]+' / 100':s.visits.some(v=>v.lesson===id)?'Ашылды':'Сабақ')+'</span></button>').join('')+'</div>').join('')+'</section>').join('')+'</div>';
}
const resourceNames={video:'Бейне',wiki:'Энциклопедия',book:'Кітап'};
function pointCard(p){
 const opened=new Set((s.pointVisits||[]).filter(x=>x.point===p.id).map(x=>x.kind));
 const keys=Object.keys(resourceNames);
 return '<article class="panel" id="point-'+esc(p.id)+'"><div class="row between"><p class="kicker">Оқу тармағы</p>'+tag(opened.size+' / 3 ашылды')+'</div><h3>'+esc(p.title)+'</h3><p>'+esc(p.summary)+'</p><p><strong>Мысал:</strong> '+esc(p.example)+'</p><p class="notice"><strong>Өзіңіз байқап көріңіз:</strong> '+esc(p.prompt)+'</p>'+
 '<div class="point-actions">'+keys.map(k=>'<a class="btn secondary'+(opened.has(k)?' opened':'')+'" href="/resource/'+esc(p.id)+'/'+k+'" aria-label="'+esc(resourceNames[k]+': '+p.resources[k].title+(opened.has(k)?' · ашылды':''))+'">'+resourceNames[k]+'</a>').join('')+'</div>'+
 '<details><summary>Дереккөздер мен тікелей сілтемелер</summary><ul class="point-detail-list">'+keys.map(k=>'<li><strong>'+resourceNames[k]+':</strong> <a href="'+esc(p.resources[k].url)+'">'+esc(p.resources[k].title)+'</a></li>').join('')+'</ul></details></article>';
}
function lessonPoints(l){
 if(!l.points?.length)return '';
 return '<section class="section" aria-label="Оқу тармақтары"><h2>Оқу тармақтары</h2><p class="muted">Әр тармақта қысқа түсіндірме, мысал және үш ресурс бар. «Кітап» батырмасы ашық кітаптың тарауына немесе ресми нұсқаулыққа апарады. Сыртқы материалдар ағылшын тілінде болуы мүмкін.</p><div class="points-grid">'+l.points.map(pointCard).join('')+'</div></section>';
}
function library(){
 const l=s.catalog[lesson],v=s.visits.some(x=>x.lesson===lesson);
 return '<div class="nav">'+route('home','Оқу картасы')+'</div>'+title('Сабақ',esc(l.title),'Алдымен қысқаша мәтінді оқыңыз. Содан кейін ресурс пен тәжірибелік тапсырманы қараңыз.')+
 '<div class="columns"><section class="panel"><h2>Негізгі ой</h2><p>'+esc(l.intro)+'</p><h3>Мысал</h3><p>'+esc(l.example)+'</p><h3>Өзіңіз жасап көріңіз</h3><p>'+esc(l.practice)+'</p></section><section class="panel"><h2>Материал және емтихан</h2><p class="muted">Материал осы бетте ашылады. Сабаққа браузердің артқа батырмасымен ораласыз.</p><a class="btn secondary" href="/go/'+lesson+'">'+esc(l.source)+'</a> '+tag(v?'Ресурс ашылған':'Ресурс әлі ашылмаған')+
 '<details><summary>Материал ашылмаса: тікелей сілтеме</summary><label class="muted">Мекенжайды көшіріп, браузерден ашыңыз<input class="resource-url" readonly aria-label="Материалдың тікелей мекенжайы" value="'+esc(l.url)+'"></label><div class="actions"><button type="button" class="secondary" data-do="copy-resource">Сілтемені көшіру</button><a class="btn secondary" href="'+esc(l.url)+'">Тікелей ашу</a></div><p role="status" class="muted copy-status"></p></details>'+
 '<p class="section">3 сұрақ, 100 балл. Өту шегі: 70 балл. Қайта тапсыруға болады.</p><a class="btn" href="/?exam='+lesson+'">Емтиханды бастау</a>'+(err?'<p role="alert" class="err">'+esc(err)+'</p>':'')+'</section></div>'+lessonPoints(l);
}
function exam(){
 const weights=[20,30,50], levels=['Түсіну','Қолдану','Талдау'];
 return '<div class="nav">'+route('lesson:'+lesson,'Сабаққа қайту')+'</div>'+title('Емтихан',esc(quiz.title),'Әр сұраққа бір жауап таңдаңыз. Барлығына жауап берген соң нәтижені бірден көресіз.')+
 '<form data-form="exam">'+quiz.quiz.map((q,i)=>'<fieldset class="question"><legend>'+ (i+1)+'. '+esc(q.text)+'</legend><p class="kicker">'+levels[i]+' · '+weights[i]+' балл</p>'+q.options.map((o,j)=>'<label class="option"><input required type="radio" value="'+j+'" name="q'+i+'"><span>'+esc(o)+'</span></label>').join('')+'</fieldset>').join('')+'<button>Жауапты жіберу</button></form>';
}
function reviews(r){return r.reviews.map(q=>'<div class="panel"><h3>'+esc(q.text)+'</h3><p class="'+(q.correct?'ok':'err')+'">'+(q.correct?'Дұрыс: ':'Сіздің жауабыңыз: ')+esc(q.selected)+'</p>'+(!q.correct?'<p>Дұрыс жауап: '+esc(q.answer)+'</p>':'')+'<p class="muted">'+esc(q.why)+'</p></div>').join('')}
function score(){
 return title('Сақталған нәтиже',result.score+' / 100','Деңгей: '+esc(result.depth)+' • '+(result.score>=70?'Өттіңіз':'Өту шегіне жетпедіңіз'))+
 '<div class="actions nav"><button data-do="exam:'+lesson+'">Қайта тапсыру</button>'+route('history','Нәтижелерім')+route('home','Оқу картасы')+'</div>'+reviews(result);
}
function tasks(student=false){
 if(!s.assignments.length)return '<p class="muted">Тапсырма әзірше жоқ.</p>';
 return s.assignments.map(a=>'<section class="panel"><h3>'+esc(a.title)+'</h3><p class="muted">'+esc(a.lesson==='cpp'?'C++ практикасы':s.catalog[a.lesson].title)+' · '+fmt(a.created)+'</p>'+(a.note?'<p>'+esc(a.note)+'</p>':'')+(student?route(a.lesson==='cpp'?'cpp':'lesson:'+a.lesson,a.lesson==='cpp'?'Практиканы ашу':'Сабақты ашу'):'')+'</section>').join('');
}
function student(){
 const nav='<nav class="nav row" aria-label="Студент бөлімі">'+route('home','Оқу картасы',view==='home')+route('tasks','Тапсырмалар',view==='tasks')+route('history','Нәтижелерім',view==='history')+route('cpp','C++ практикасы',view==='cpp')+route('enroll','Оқытушыны таңдау',view==='enroll')+'</nav>';
 if(!s.teacher||view==='enroll')return nav+title('Оқу бағытын таңдау','Ақпараттық жүйелер','Мамандық пен оқытушыны таңдаған соң оқу картасы ашылады.')+enroll();
 if(view==='cpp')return nav+practice();
 if(view==='lesson')return library();
 if(view==='exam')return exam();
 if(view==='score')return score();
 if(view==='tasks')return nav+title('Оқытушы тапсырмалары','Тапсырмалар')+tasks(true);
 if(view==='history')return nav+title('Емтихан журналы','Нәтижелерім')+(s.attempts.length?'<div class="history">'+s.attempts.map(r=>'<details class="panel"><summary>'+esc(s.catalog[r.lesson].title)+' · <strong>'+r.score+' / 100</strong> · '+fmt(r.submitted)+'</summary><p>'+esc(r.depth)+' · '+(r.score>=70?'Өтті':'Өтпеді')+'</p>'+reviews(r)+'</details>').join('')+'</div>':'<p class="muted">Емтихан нәтижесі әзірше жоқ.</p>');
 const t=s.teachers.find(x=>x.id===s.teacher);
 return nav+title('Студент кабинеті','Ақпараттық жүйелер','Оқытушы: '+esc(t.name))+progress(s)+'<section class="section"><h2>Оқу картасы</h2>'+map()+'</section>';
}
function teacher(){
 const d=s.student;
 return title('Оқытушы кабинеті','Тапсырма және оқу барысы','Өзіңізге тіркелген демо студентті ғана көресіз.')+
 '<div class="columns"><section class="branch"><h2>Студенттің оқу барысы</h2>'+(d?'<h3>Аян Студент</h3>'+progress(d)+'<h3>Сізге тіркелген кездегі нәтижелер</h3>'+(d.attempts.length?d.attempts.map(r=>'<p>'+esc(s.catalog[r.lesson].title)+' · '+r.score+' / 100 · '+esc(r.depth)+'</p>').join(''):'<p class="muted">Нәтиже жоқ.</p>'):'<p class="muted">Бұл оқытушыны таңдаған студент әзірше жоқ.</p>')+'</section>'+
 '<section class="branch"><h2>Жаңа тапсырма</h2><form data-form="task"><label>Атауы<input name="title" required maxlength="90"></label><label>Сабақ'+pick('lesson',[['cpp','C++ практикасы: үш санның ең үлкені'],...Object.entries(s.catalog).map(([k,l])=>[k,l.title])])+'</label><label>Нұсқаулық<textarea name="note" rows="3" maxlength="500"></textarea></label><button>Тапсырманы жариялау</button></form></section></div><section class="section"><h2>Берілген тапсырмалар</h2>'+tasks()+'</section>';
}
function admin(){
 const m=s.metrics;
 return title('Әкімші кабинеті','Сайт көрсеткіштері','Демо ортаның жиынтық деректері. Жеке жауаптар әкімшіге көрсетілмейді.')+
 '<p class="ok">Қызмет пен деректер қоры жұмыс істеп тұр.</p><div class="stats">'+stat(m.enrolled,'Тіркелген студент')+stat(m.attempts,'Емтихан әрекеті')+stat(m.avg==null?'—':m.avg+' / 100','Орташа балл')+stat(m.visits,'Ашылған ресурс')+stat(m.tasks,'Тапсырма')+stat('2','Демо оқытушы')+'</div>';
}
const practiceNav=()=>'<nav class="nav row" aria-label="Кабинет бөлімі">'+route('home','Кабинет',view==='home')+route('cpp','C++ практикасы',view==='cpp')+'</nav>';
function checkReport(r){
 if(!r.valid)return '<p class="err">'+esc(r.error)+'</p>';
 return '<p class="kicker">'+r.passed+' / '+r.total+' тест өтті · '+r.score+' / 100</p>'+
 '<dl class="checks">'+r.tests.map((x,i)=>'<div><dt>'+esc(x.args.join(', '))+'</dt><dd class="'+(x.ok?'ok':'err')+'">'+(x.ok?'Өтті':'Қате')+' · '+esc(x.error||String(x.actual)+' / '+x.expected)+'</dd></div>').join('')+'</dl><p class="muted">'+esc(r.feedback)+'</p>';
}
function cppSubmission(r,reviewer){
 const record='<p class="muted">'+fmt(r.submitted)+' · '+(r.final_score==null?'Тексеруді күтуде':'Оқытушы растады')+'</p><p>Автотексеру: <strong>'+r.report.score+' / 100</strong> · '+r.report.passed+' / '+r.report.total+' тест</p>'+
 (r.final_score==null?'':'<p class="ok">Қорытынды баға: <strong>'+r.final_score+' / 100</strong></p><p>'+esc(r.comment)+'</p>')+
 '<details><summary>Код және ашық тесттер</summary><pre>'+esc(r.code)+'</pre><p>'+esc(r.explanation)+'</p>'+checkReport(r.report)+'</details>';
 const review=reviewer&&r.final_score==null?'<form class="section" data-form="cpp-review"><input type="hidden" name="id" value="'+esc(r.id)+'"><label>Қорытынды балл<input type="number" name="score" min="0" max="100" step="1" required value="'+r.report.score+'"></label><label>Оқытушының пікірі<textarea name="comment" rows="2" minlength="3" maxlength="800" required></textarea></label><button>Бағаны растау</button></form>':'';
 return '<section class="panel"><h3>'+(!reviewer?'Тапсырылған шешім':'Аян Студент · Тапсырылған шешім')+'</h3>'+record+review+'</section>';
}
function practice(){
 if(!cpp)return '<p class="muted">Деректер жүктелмеді.</p>';
 if(s.role==='admin')return title('Әкімші кабинеті','C++ практикасының көрсеткіштері','Жеке код пен түсіндірме көрсетілмейді.')+'<div class="stats">'+stat(cpp.sent,'Тапсырылды')+stat(cpp.reviewed,'Баға расталды')+stat(cpp.sent-cpp.reviewed,'Тексеруді күтуде')+'</div>';
 const ex=cpp.exercise,isStudent=s.role==='student';
 const heading=title('C++ практикасы',esc(ex.title),esc(ex.level)+' · '+esc(ex.prompt));
 if(!isStudent)return heading+'<div class="columns"><section class="branch"><h2>Жіберілген жұмыстар</h2>'+(cpp.submissions.length?cpp.submissions.map(x=>cppSubmission(x,true)).join(''):'<p class="muted">Сізге жұмыс әлі жіберілмеді.</p>')+'</section><section class="branch"><h2>Код нұсқалары</h2><p class="muted">Тест іске қосылған және жұмыс жіберілген сәттегі нұсқалар.</p><div class="trace">'+(cpp.trace.length?cpp.trace.map(x=>'<details class="panel"><summary>'+fmt(x.checked)+' · '+(x.event==='submit'?'Тапсырылды':'Тест')+(x.total==null?' · Синтаксис':' · '+x.passed+' / '+x.total)+'</summary><pre>'+esc(x.code)+'</pre></details>').join(''):'<p class="muted">Із әзірше жоқ.</p>')+'</div></section></div>';
 return heading+'<div class="columns"><section class="panel"><h2>Код редакторы</h2><p class="notice">Бұл оқу тексергіші C++ тілінің шектеулі бөлігін қолдайды: int, if/else, return және бүтін өрнектер. Толық C++ компиляторы емес.</p>'+
 '<form class="practiceform" data-form="cpp-work"><label>maximum функциясы<textarea class="code" name="code" maxlength="3000" spellcheck="false" autocapitalize="none" required>'+esc(cppDraft??cpp.draft??ex.starter)+'</textarea></label>'+
 '<label>Шешімді қысқаша түсіндіріңіз<textarea name="explanation" maxlength="1000" rows="3" placeholder="Мысалы, сандарды бір-бірімен қалай салыстырдым?">'+esc(cppExplanation)+'</textarea></label>'+
 '<div class="actions"><button type="submit" class="secondary" name="mode" value="run">Ашық тесттерді іске қосу</button><button type="submit" name="mode" value="submit">Оқытушыға жіберу</button></div></form></section>'+
 '<section class="panel"><h2>Тест нәтижесі</h2><p class="muted">'+esc(ex.rubric)+'</p>'+(cppReport?checkReport(cppReport):'<p>Ашық тесттерді кез келген уақытта іске қосуға болады. Тапсырғанда қосымша жасырын тесттер тексеріледі.</p>')+
 '<details><summary>Мысалдар</summary><pre>'+esc(ex.samples.map(a=>a.join(', ')+' → '+Math.max(...a)).join(String.fromCharCode(10)))+'</pre></details></section></div>'+
 '<section class="section"><div class="row between"><h2>Тапсыру тарихы</h2>'+route('cpp','Нәтижені жаңарту')+'</div>'+(cpp.submissions.length?cpp.submissions.map(x=>cppSubmission(x,false)).join(''):'<p class="muted">Әзірше тапсырылған шешім жоқ.</p>')+'</section>';
}
function render(focus=false){
 app.innerHTML=shell(!s?login():flash()+(s.role==='student'?student():practiceNav()+(view==='cpp'?practice():s.role==='admin'?admin():teacher())));
 if(focus)document.getElementById('main').focus();
}
app.addEventListener('click',async e=>{
 const el=e.target.closest('[data-do]');if(!el)return;
 const [action,id]=el.dataset.do.split(':');err='';msg='';
 if(action==='copy-resource'){
  const field=app.querySelector('.resource-url'),status=app.querySelector('.copy-status');
  try{await navigator.clipboard.writeText(field.value);status.textContent='Сілтеме көшірілді.';}
  catch{field.focus();field.select();status.textContent='Мекенжай таңдалды. Cmd+C немесе Ctrl+C басыңыз.';}
  return;
 }
 if(action==='demo'){const f=app.querySelector('form');f.elements.user.value=id;f.elements.password.value='Bagdar-2026';f.querySelector('button').focus();return}
 el.disabled=true;
 try{
  if(action==='logout'){await api('logout',{});s=null;view='home';lesson=null;quiz=null;result=null;cpp=null;cppReport=null;cppDraft=null;cppExplanation='';}
  else if(action==='cpp'){cpp=await api('cpp');view='cpp';}
  else if(action==='exam'){lesson=id;quiz=await api('quiz/'+id);view='exam';}
  else if(action==='lesson'){lesson=id;await get();view='lesson';}
  else{await get();view=action;}
  updateEntry(action,id);
  render(true);window.scrollTo(0,0);
 }catch(x){err=x.message;if(x.status===401)s=null;render(true)}
});
app.addEventListener('submit',async e=>{
 const f=e.target.closest('[data-form]');if(!f)return;e.preventDefault();
 const data=Object.fromEntries(new FormData(f));const b=e.submitter||f.querySelector('button');for(const button of f.querySelectorAll('button'))button.disabled=true;err='';msg='';
 try{
  if(f.dataset.form==='login'){await api('login',data);await get();view='home';await restoreEntry();}
  if(f.dataset.form==='enroll'){await api('enroll',data);await get();view='home';msg='Таңдау сақталды.';await restoreEntry();}
  if(f.dataset.form==='exam'){result=await api('quiz/'+lesson,{attemptId:quiz.attemptId,answers:quiz.quiz.map((_,i)=>Number(data['q'+i]))});view='score';}
  if(f.dataset.form==='task'){await api('tasks',data);await get();msg='Тапсырма студентке берілді.';}
  if(f.dataset.form==='cpp-work'){
   cppDraft=data.code;cppExplanation=data.explanation;
   if(b.value==='submit'){const reply=await api('cpp/submit',data);cppReport=reply.report;cpp=await api('cpp');msg='Жұмыс жіберілді. Қорытынды бағаны оқытушы растайды.';}
   else{cppReport=await api('cpp/run',data);msg='Ашық тесттер тексерілді.';}
  }
  if(f.dataset.form==='cpp-review'){await api('cpp/review',{...data,score:Number(data.score)});cpp=await api('cpp');msg='Қорытынды баға сақталды.';}
  render(true);if(!f.dataset.form.startsWith('cpp-'))window.scrollTo(0,0);
 }catch(x){err=x.message;for(const button of f.querySelectorAll('button'))button.disabled=false;const status=app.querySelector('[role="status"]');if(status)status.innerHTML='<p class="err">'+esc(err)+'</p>';}
});
let updating=false;
async function refreshLesson(){
 if(updating||view!=='lesson'||!s||document.visibilityState==='hidden')return;
 const here=lesson, prev=s.visits.some(x=>x.lesson===here), pointsBefore=s.pointVisits?.length||0;updating=true;
 try{await get();if(view==='lesson'&&here===lesson&&(s.visits.some(x=>x.lesson===here)!==prev||(s.pointVisits?.length||0)!==pointsBefore))render()}catch{}finally{updating=false}
}
window.addEventListener('focus',refreshLesson);document.addEventListener('visibilitychange',refreshLesson);
get().then(restoreEntry).catch(x=>{if(x.status!==401)err=x.message}).finally(()=>render());
window.addEventListener('pageshow',e=>{if(e.persisted)refreshLesson()});
`;
