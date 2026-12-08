export const page = `<!doctype html><html lang="kk"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><meta name="theme-color" content="#ffffff"><title>Бағдар | Ақпараттық жүйелер</title><link rel="stylesheet" href="/style.css"><script defer src="/app.js"></script></head><body><div id="app"></div><noscript>Сайтты пайдалану үшін JavaScript қосыңыз.</noscript><footer class="wrap"><p><a href="/privacy">Құпиялық саясаты</a> · <a href="/terms">Қолдану шарттары</a></p></footer></body></html>`;
export const css = `
:root{color-scheme:light;--bg:#fff;--panel:#fff;--soft:#f2f7ff;--edge:#d7e3f3;--control:#9db5d5;--ink:#152842;--muted:#455b75;--blue:#1657bb;--blue-strong:#123d80;--warn:#a82420;--ok:#176150;font:100%/1.55 system-ui,sans-serif}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);min-width:0}a{color:var(--blue);text-underline-offset:4px}button,input,select,textarea{font:inherit}button,a.btn{border:1px solid transparent;background:var(--blue);color:#fff;padding:.62rem .95rem;border-radius:.7rem;font-weight:700;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;min-height:44px;max-width:100%}button.secondary,.btn.secondary{background:white;border-color:var(--control);color:var(--blue-strong)}button:hover,a.btn:hover{background:#10499f}button.secondary:hover,.btn.secondary:hover{background:#e9f2ff}button:disabled{opacity:.58;cursor:wait}:focus-visible{outline:3px solid #2170de;outline-offset:3px}.wrap{width:min(1150px,100% - 2.5rem);margin-inline:auto}header{background:white;border-bottom:1px solid var(--edge);padding:1rem 0}.head,.row,.actions{display:flex;align-items:center;gap:.65rem;flex-wrap:wrap}.head,.between{justify-content:space-between}.brand{display:flex;align-items:center;gap:.75rem;font-size:1.35rem;font-weight:790;color:var(--blue-strong)}.mark{display:grid;place-items:center;border-radius:.75rem;background:var(--blue);color:#fff;width:2.5rem;height:2.5rem}.kicker{color:var(--blue-strong);letter-spacing:.08em;text-transform:uppercase;font-size:.82rem;font-weight:750}.muted{color:var(--muted)}h1,h2,h3,p{margin:0 0 .65rem}h1{font-size:clamp(1.95rem,5vw,3.5rem);letter-spacing:-.046em;line-height:1.08}h2{font-size:1.35rem;line-height:1.25}h3{font-size:1.08rem;line-height:1.3}.hero{margin:1.5rem 0;padding:clamp(1.2rem,4vw,2.5rem);border:1px solid #c7daf7;border-radius:1.15rem;background:linear-gradient(125deg,#f9fbff 18%,#e9f3ff 100%)}.hero p{max-width:64ch}.tag{background:#eaf2ff;border:1px solid #c7daf7;border-radius:2rem;padding:.16rem .6rem;display:inline-block;font-size:.88rem;color:var(--blue-strong)}main{padding-bottom:3rem}.columns{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1rem}.login{display:grid;grid-template-columns:1.2fr 1fr;gap:1.25rem;margin:2rem auto}.login .hero{margin:0;min-height:26rem}.panel,.branch,.question{background:var(--panel);border:1px solid var(--edge);border-radius:1rem;padding:1.1rem;min-width:0;overflow-wrap:anywhere;box-shadow:0 2px 8px #173a6c08}.panel+ .panel,.question+.question{margin-top:.8rem}.branch{background:var(--soft)}.branch .panel{margin-top:.8rem}.section{margin-top:1.7rem}.stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.65rem;margin:1rem 0}.stats .panel{margin:0}.num{font-size:clamp(1.25rem,3vw,2rem);line-height:1.2;color:var(--blue-strong);font-weight:800;display:block}.nav{margin:1rem 0}.nav button[aria-current="page"],.nav button[aria-current="page"]:hover{background:var(--blue);border-color:var(--blue);color:white}.tile{display:flex;width:100%;text-align:left;justify-content:space-between;gap:.55rem;margin-top:.45rem}.tile span:last-child{color:var(--blue-strong);font-size:.9rem}form{display:grid;gap:.7rem}label{display:grid;gap:.3rem}input:not([type=radio]),select,textarea{width:100%;background:white;color:var(--ink);border:1px solid var(--control);border-radius:.55rem;padding:.58rem;min-height:44px}select{appearance:none;padding-right:2rem;background:linear-gradient(45deg,transparent 50%,#245391 50%) calc(100% - 18px) 50%/6px 6px no-repeat,linear-gradient(135deg,#245391 50%,transparent 50%) calc(100% - 12px) 50%/6px 6px no-repeat,#fff}fieldset{min-width:0}legend{font-weight:730;padding:0 .4rem}.option{display:flex;gap:.65rem;align-items:center;border:1px solid var(--edge);border-radius:.55rem;margin:.4rem 0;padding:.55rem;cursor:pointer}.option:has(:checked){border-color:var(--blue);background:#ebf3ff}.option input{accent-color:var(--blue);width:1.15rem;height:1.15rem;flex:none}.err{color:var(--warn);margin:.4rem 0}.ok{color:var(--ok)}.notice{border-left:3px solid var(--blue);padding:.2rem 0 .2rem .8rem;color:var(--muted)}.linear{height:.55rem;width:100%;accent-color:var(--blue)}details{margin-top:.65rem}summary{cursor:pointer}.demo{margin-top:1rem}.demo button{font-size:.9rem}.login form input{font-size:16px}.history{display:grid;gap:.65rem}.history details{margin:0}.badge{font-size:1.1rem}.skip{position:absolute;left:-300vw}.skip:focus{left:1rem;top:1rem;background:white;z-index:5;padding:.7rem}
pre{background:#f0f6ff;border:1px solid var(--edge);border-radius:.6rem;padding:.75rem;white-space:pre-wrap;overflow-wrap:anywhere;color:var(--ink)}textarea.code{font:1rem/1.55 ui-monospace,SFMono-Regular,Consolas,monospace;tab-size:4;min-height:13rem;background:#f7faff}dl.checks{margin:0}dl.checks div{display:flex;justify-content:space-between;gap:.6rem;align-items:center;border-bottom:1px solid var(--edge);padding:.4rem 0}dl.checks dd{margin:0}.practiceform button{justify-self:start}.trace{max-height:26rem;overflow:auto}
.points-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1rem}.points-grid>.panel{margin:0;scroll-margin-top:1rem}.points-grid h3{font-size:1.2rem}.point-actions{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.42rem}.point-actions a{padding:.5rem .36rem;white-space:nowrap;font-size:.91rem}.point-actions a.opened{background:#edf5ff;border-color:#4e78ba}.point-meta{font-size:.9rem;margin-top:.75rem}.point-detail-list{list-style:none;padding:0;margin:.45rem 0}.point-detail-list li{margin:.5rem 0}.point-detail-list a{overflow-wrap:anywhere}.resource-count{margin-top:.55rem}.point-actions a:focus-visible{position:relative;z-index:1}
.auth-nav,.oauth{margin:.9rem 0}.auth-nav button[aria-current="page"]{border-color:var(--blue);background:var(--soft)}.accounts td,.accounts th{padding:.55rem .65rem;text-align:left;border-bottom:1px solid var(--edge);vertical-align:top}.accounts{border-collapse:collapse;min-width:100%;font-size:.92rem}.table-wrap{overflow:auto}.student-list>.panel+.panel{margin-top:.65rem}.assign-note{margin:.7rem 0}
@media(max-width:700px){.points-grid{grid-template-columns:1fr}}
@media(max-width:390px){.point-actions{grid-template-columns:repeat(3,minmax(0,1fr))}.point-actions a{font-size:.83rem;white-space:normal;overflow-wrap:anywhere;padding:.45rem .2rem;text-align:center}}
@media(max-width:700px){.columns,.login{grid-template-columns:1fr}.login .hero{min-height:0}.login{margin-top:1rem}.wrap{width:calc(100% - 1.5rem)}.stats .panel{padding:.6rem}.stats .muted{font-size:.86rem}}
.tab-accounts{display:flex;align-items:center;gap:.4rem;flex-wrap:wrap;margin-top:.75rem}.tab-accounts .btn{font-size:.85rem;padding:.35rem .65rem}
.mail-notice{margin:1rem 0;padding:.9rem 1rem;border:1px solid #8ec7aa;border-radius:.75rem;background:#edf9f2;color:#194b32;overflow-wrap:anywhere}.mail-notice p{margin:.35rem 0 0}
@media(prefers-reduced-motion:no-preference){button{transition:background-color .15s ease}}
`;
export const client = String.raw`
const app=document.getElementById('app');
const requestedTab=new URLSearchParams(location.search).get('account');
const accountTab=requestedTab==='2'||requestedTab==='3'?requestedTab:'1';
const tabURL=(path,tab=accountTab)=>tab==='1'?path:path+(path.includes('?')?'&':'?')+'account='+tab;
const accountNav=()=>'<nav class="tab-accounts" aria-label="Бөлек кіру қойындылары">'+['1','2','3'].map(t=>t===accountTab?'<span class="tag" aria-current="page">Аккаунт '+t+'</span>':'<a class="btn secondary" target="_blank" rel="noopener" href="'+tabURL('/',t)+'">Аккаунт '+t+' ↗</a>').join(' ')+'</nav>';
let teacherQuestions=[];
let s=null, view='home', lesson=null, quiz=null, result=null, msg='', err='', signupMail='', cpp=null, cppReport=null, cppDraft=null, cppExplanation='', providers={}, authView='login', accounts=[], accountsMore=false, accountsOffset=0;
const esc=x=>String(x??'').replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[k]));
const fmt=x=>new Date(x).toLocaleString('kk-KZ',{dateStyle:'short',timeStyle:'short',timeZone:'Asia/Almaty'});
const labels={student:'Студент',teacher:'Оқытушы',aida:'Оқытушы',dan:'Оқытушы',admin:'Әкімші'};
const route=(id,title,active=false)=>'<button type="button" class="secondary" data-do="'+id+'" '+(active?'aria-current="page"':'')+'>'+title+'</button>';
const tag=x=>'<span class="tag">'+esc(x)+'</span>';
const signupNotice=()=>signupMail?'<section class="mail-notice"><strong>Растау хаты жіберілді</strong><p><b>'+esc(signupMail)+'</b> поштаңызды ашып, хаттағы растау сілтемесін басыңыз. Хат көрінбесе, «Спам» қалтасын тексеріңіз. Растағаннан кейін осы бетке оралып, жүйеге кіріңіз.</p></section>':'';
const flash=()=>'<div role="status">'+signupNotice()+(msg?'<p class="ok">'+esc(msg)+'</p>':'')+(err?'<p class="err">'+esc(err)+'</p>':'')+'</div>';
const stat=(v,n)=>'<div class="panel"><strong class="num">'+esc(v)+'</strong><span class="muted">'+esc(n)+'</span></div>';
const pick=(name,list,selected)=>'<select name="'+name+'" required><option value="">Таңдаңыз</option>'+list.map(([id,x])=>'<option value="'+esc(id)+'" '+(id===selected?'selected':'')+'>'+esc(x)+'</option>').join('')+'</select>';
const title=(k,t,p='')=>'<section class="hero"><p class="kicker">'+k+'</p><h1>'+t+'</h1>'+(p?'<p class="muted">'+p+'</p>':'')+'</section>';
const shell=x=>'<a class="skip" href="#main">Мазмұнға өту</a><header><div class="wrap head"><div class="brand"><span class="mark" aria-hidden="true">◇</span>Бағдар</div><div class="row">'+(s?tag(labels[s.role]+(s.guest?' · Демо':''))+'<span class="muted">'+esc(s.name)+'</span>'+route('logout','Шығу'):tag('Ақпараттық жүйелер'))+'</div></div></header><main class="wrap" id="main" tabindex="-1">'+x+'</main>';
async function api(path,data){
 const r=await fetch(tabURL('/api/'+path),{...(data!==undefined?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}:{}),cache:'no-store'});
 const j=await r.json();if(!r.ok){const e=new Error(j.error||'Қате');e.status=r.status;throw e}return j;
}
const get=async()=>{s=await api('state')};
let clockOffset=0, examInterval=null;
async function openExam(id){
 const next=await api('quiz/'+id);
 clockOffset=Number.isFinite(next.serverTime)?next.serverTime-Date.now():0;
 return next;
}
const examDraftPrefix='bagdar-exam-draft:'+accountTab+':';
const examDraftKey=()=>examDraftPrefix+lesson;
function readExamDraft(){
 if(!quiz?.expiresAt)return [];
 try{
  const saved=JSON.parse(sessionStorage.getItem(examDraftKey())||'null');
  return saved?.attemptId===quiz.attemptId&&Array.isArray(saved.answers)?saved.answers:[];
 }catch{return [];}
}
function clearExamDraft(all=false){
 try{
  if(!all){sessionStorage.removeItem(examDraftKey());return;}
  for(let i=sessionStorage.length-1;i>=0;i--){
   const k=sessionStorage.key(i);if(k?.startsWith(examDraftPrefix))sessionStorage.removeItem(k);
  }
 }catch{}
}
const remainingExamMs=()=>quiz?.expiresAt-Date.now()-clockOffset;
function updateExamClock(){
 if(view!=='exam'||!quiz?.expiresAt)return;
 const timer=app.querySelector('[data-exam-clock]');
 if(!timer)return;
 const seconds=Math.max(0,Math.ceil(remainingExamMs()/1000));
 timer.textContent=String(Math.floor(seconds/60)).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0');
 if(seconds===0){
  clearInterval(examInterval);examInterval=null;
  const submit=app.querySelector('[data-exam-submit]');
  if(submit)submit.disabled=true;
  const status=app.querySelector('[data-exam-status]');
  if(status)status.textContent='Уақыт аяқталды. Жауап жіберілмеді.';
 }
}
app.addEventListener('change',e=>{
 const f=e.target.closest('[data-form="exam"]');
 if(!f||!quiz?.expiresAt||remainingExamMs()<=0)return;
 try{
  const answers=new FormData(f);
  sessionStorage.setItem(examDraftKey(),JSON.stringify({attemptId:quiz.attemptId,answers:quiz.quiz.map((_,i)=>answers.get('q'+i))}));
 }catch{}
});
async function restoreEntry(){
 if(!s||s.role!=='student'||(!s.teacher&&!s.real))return;
 const query=new URLSearchParams(location.search), id=query.get('exam')||query.get('lesson');
 if(!id||!Object.hasOwn(s.catalog,id))return;
 lesson=id;view='lesson';
 if(query.has('exam')){
  try{quiz=await openExam(id);view='exam';}
  catch(e){err='Емтихан ашылмады. '+e.message;}
 }
}
function updateEntry(action,id){
 const next=tabURL(action==='lesson'||action==='exam'?'/?'+action+'='+encodeURIComponent(id):'/');
 try{if(location.pathname+location.search!==next)history.replaceState(null,'',next)}catch{}
}
function login(){
 const email='<label>Электрондық пошта<input name="email" type="email" maxlength="254" required autocomplete="email" autocapitalize="none"></label>';
 const pass=(fresh=false)=>'<label>Құпиясөз<input name="password" type="password" '+(fresh?'minlength="10" ':'')+'maxlength="128" required autocomplete="'+(fresh?'new-password':'current-password')+'"></label>';
 const methods=(providers.google?'<a class="btn secondary" href="'+tabURL('/auth/google')+'">Google арқылы жалғастыру</a>':'')+(providers.apple?'<a class="btn secondary" href="'+tabURL('/auth/apple')+'">Apple арқылы кіру</a>':'');
 const mode=authView;
 let form='';
 if(mode==='demo'&&providers.demo){
  form='<p class="muted">Демо рөлді таңдаңыз. Нақты жеке деректеріңізді енгізбеңіз.</p><form data-form="login"><label>Логин<input name="user" required autocomplete="username" autocapitalize="none"></label>'+pass()+'<button>Кіру</button></form><div class="demo actions">'+route('demo:student','Студент')+route('demo:aida','Оқытушы')+route('demo:admin','Әкімші')+'</div>';
 }else if(providers.email&&mode==='register'){
  form=providers.registrationPaused?'<p class="muted">Растау хаттары әлі бапталуда. Тіркелу әзірге ашық емес.</p>':'<p class="muted">Жаңа аккаунт студент ретінде ашылады. Құпиясөз кемінде 10 таңбадан тұрсын.</p><form data-form="register"><label>Аты-жөніңіз<input name="name" required maxlength="80" autocomplete="name"></label>'+email+pass(true)+'<button>Тіркелу</button></form>';
 }else if(providers.email&&mode==='recover'){
  form=(providers.registrationPaused||providers.recoveryPaused)?'<p class="muted">Құпиясөзді қалпына келтіру әзірге қолжетімді емес.</p>':'<p class="muted">Электрондық поштаңызды жазыңыз. Тіркелген болсаңыз, құпиясөзді жаңарту сілтемесі жіберіледі.</p><form data-form="recover">'+email+'<button>Сілтеме сұрау</button></form>';
 }else{
  form=(providers.email?'<form data-form="account-login">'+email+pass()+'<button>Кіру</button></form><div class="nav">'+route('auth:recover','Құпиясөзді ұмыттыңыз ба?')+'</div>':'')+
  (methods?'<div class="oauth actions">'+methods+'</div>':'')+
  (providers.demo&&!providers.email&&!methods?'<p class="muted">Әзірше тек демо қолжетімді. Жеке деректеріңізді енгізбеңіз.</p>':'')+
  (!providers.demo&&!providers.email&&!methods?'<p class="muted">Кіру тәсілдері қазір қолжетімді емес.</p>':'');
 }
 const nav=route('auth:login','Кіру',mode==='login')+(providers.email?route('auth:register','Тіркелу',mode==='register'):'')+(providers.demo?route('auth:demo','Демо',mode==='demo'):'');
 if(mode==='register'&&methods)form='<div class="oauth actions">'+methods+'</div>'+form;
 return '<div class="login">'+title('Ақпараттық жүйелер • 3-курс','Ақпараттық жүйелерді үйреніңіз','Талаптарды талдаудан бастап деректер қорына, веб-жүйелерге және тестілеуге дейін. Ресурсты ашып, білімді осы сайтта тексеріңіз.')+'<section class="panel"><h2>'+({register:'Аккаунт ашу',recover:'Құпиясөзді қалпына келтіру',demo:'Демо режимі'}[mode]||'Жүйеге кіру')+'</h2><nav class="auth-nav row" aria-label="Кіру тәсілдері">'+nav+'</nav>'+flash()+form+'</section></div>';
}
function progress(d){
 const keys=Object.keys(s.catalog).filter(k=>!s.catalog[k].final&&k!=='final');
 const total=keys.length, points=keys.reduce((n,k)=>n+(s.catalog[k].points||[]).length*3,0);
 const n=new Set((d.visits||[]).filter(v=>keys.includes(v.lesson)).map(v=>v.lesson)).size;
 const b=keys.filter(k=>d.best?.[k]!=null).length,p=keys.filter(k=>d.best?.[k]>=70).length;
 return '<div class="stats">'+stat(n+' / '+total,'Ресурсы ашылған сабақ')+stat(b+' / '+total,'Тапсырылған емтихан')+stat(p+' / '+total,'Өту шегіне жеткен емтихан')+'</div><progress class="linear" value="'+n+'" max="'+Math.max(1,total)+'" aria-label="Ресурсы ашылған сабақтар үлесі"></progress><p class="muted">Сілтемені ашу оқу барысын көрсетеді. Білім деңгейі тек емтихан бойынша бағаланады.</p>'+(points?'<p class="muted resource-count">Оқу тармақтары бойынша ашылған ресурстар: <strong>'+(d.pointVisits?.length||0)+' / '+points+'</strong></p>':'');
}
function enroll(){
 if(s.real&&!s.teachers?.length)return '<section class="panel"><h2>Оқытушыны таңдау</h2><p>Әзірге тіркелген оқытушы жоқ. Сабақтарды оқып, емтиханды өз бетіңізше тапсыра аласыз.</p>'+route('home','Оқу картасына өту')+'</section>';
 return '<section class="panel"><h2>Бағдарлама мен оқытушы</h2><form data-form="enroll"><label>Мамандық'+pick('major',[['is','Ақпараттық жүйелер']],(s.teacher||s.real)?'is':'')+'</label><label>Оқытушы'+pick('teacher',s.teachers.map(t=>[t.id,t.name+' · '+t.area]),s.teacher)+'</label><button>Таңдауды сақтау</button></form></section>';
}
function map(){
 return '<div class="columns">'+s.course.map(b=>'<section class="branch"><p class="kicker">'+b.icon+' Оқу бағыты</p><h2>'+esc(b.name)+'</h2>'+b.groups.map(g=>'<div class="panel"><h3>'+esc(g.name)+'</h3>'+g.ids.map(id=>'<button class="secondary tile" data-do="lesson:'+id+'"><span>'+esc(s.catalog[id].title)+'</span><span>'+ (s.best[id]!==undefined?s.best[id]+' / 100':s.visits.some(v=>v.lesson===id)?'Ашылды':'Сабақ')+'</span></button>').join('')+'</div>').join('')+'</section>').join('')+'</div>';
}
const resourceNames={video:'Бейне',wiki:'Энциклопедия',book:'Кітап'};
function pointCard(p){
 const opened=new Set((s.pointVisits||[]).filter(x=>x.point===p.id).map(x=>x.kind));
 const keys=Object.keys(resourceNames);
 return '<article class="panel" id="point-'+esc(p.id)+'"><div class="row between"><p class="kicker">Оқу тармағы</p>'+tag(opened.size+' / 3 ашылды')+'</div><h3>'+esc(p.title)+'</h3><p>'+esc(p.summary)+'</p><p><strong>Мысал:</strong> '+esc(p.example)+'</p><p class="notice"><strong>Өзіңіз байқап көріңіз:</strong> '+esc(p.prompt)+'</p>'+
 '<div class="point-actions">'+keys.map(k=>'<a class="btn secondary'+(opened.has(k)?' opened':'')+'" href="'+tabURL('/resource/'+esc(p.id)+'/'+k)+'" aria-label="'+esc(resourceNames[k]+': '+p.resources[k].title+(opened.has(k)?' · ашылды':''))+'">'+resourceNames[k]+'</a>').join('')+'</div>'+
 '<details><summary>Дереккөздер мен тікелей сілтемелер</summary><ul class="point-detail-list">'+keys.map(k=>'<li><strong>'+resourceNames[k]+':</strong> <a href="'+esc(p.resources[k].url)+'">'+esc(p.resources[k].title)+'</a></li>').join('')+'</ul></details></article>';
}
function lessonPoints(l){
 if(!l.points?.length)return '';
 return '<section class="section" aria-label="Оқу тармақтары"><h2>Оқу тармақтары</h2><p class="muted">Әр тармақта қысқа түсіндірме, мысал және үш ресурс бар. «Кітап» батырмасы ашық кітаптың тарауына немесе ресми нұсқаулыққа апарады. Сыртқы материалдар ағылшын тілінде болуы мүмкін.</p><div class="points-grid">'+l.points.map(pointCard).join('')+'</div></section>';
}
function library(){
 const l=s.catalog[lesson],v=s.visits.some(x=>x.lesson===lesson);
 if(l.final||lesson==='final')return '<div class="nav">'+route('home','Оқу картасы')+'</div>'+title('Қорытынды емтихан',esc(l.title),esc(l.intro))+'<section class="panel"><p>Сұрақтар бірнеше тақырыпты қамтиды. Өту шегі: 70 балл.</p>'+'<a class="btn" href="'+tabURL('/?exam='+encodeURIComponent(lesson))+'">Емтиханды бастау</a></section>';
 return '<div class="nav">'+route('home','Оқу картасы')+'</div>'+title('Сабақ',esc(l.title),'Алдымен қысқаша мәтінді оқыңыз. Содан кейін ресурс пен тәжірибелік тапсырманы қараңыз.')+
 '<div class="columns"><section class="panel"><h2>Негізгі ой</h2><p>'+esc(l.intro)+'</p><h3>Мысал</h3><p>'+esc(l.example)+'</p><h3>Өзіңіз жасап көріңіз</h3><p>'+esc(l.practice)+'</p></section><section class="panel"><h2>Материал және емтихан</h2><p class="muted">Материал осы бетте ашылады. Сабаққа браузердің артқа батырмасымен ораласыз.</p><a class="btn secondary" href="'+tabURL('/go/'+encodeURIComponent(lesson))+'">'+esc(l.source)+'</a> '+tag(v?'Ресурс ашылған':'Ресурс әлі ашылмаған')+
 '<details><summary>Материал ашылмаса: тікелей сілтеме</summary><label class="muted">Мекенжайды көшіріп, браузерден ашыңыз<input class="resource-url" readonly aria-label="Материалдың тікелей мекенжайы" value="'+esc(l.url)+'"></label><div class="actions"><button type="button" class="secondary" data-do="copy-resource">Сілтемені көшіру</button><a class="btn secondary" href="'+esc(l.url)+'">Тікелей ашу</a></div><p role="status" class="muted copy-status"></p></details>'+
 '<p class="section">Емтихан 100 балмен бағаланады. Өту шегі: 70 балл.</p><a class="btn" href="'+tabURL('/?exam='+encodeURIComponent(lesson))+'">Емтиханды бастау</a>'+(err?'<p role="alert" class="err">'+esc(err)+'</p>':'')+'</section></div>'+lessonPoints(l);
}
function exam(){
 const draft=readExamDraft();
 const due=quiz.expiresAt?'<div class="notice"><p>Қалған уақыт: <strong role="timer" data-exam-clock>—</strong> · Тапсыру мерзімі: '+esc(fmt(quiz.expiresAt))+'</p><p class="muted">Жауаптар осы қойындыда сақталады. Уақыт біткенше өзіңіз жіберіңіз.</p><p role="status" data-exam-status></p></div>':'';
 return '<div class="nav">'+route('lesson:'+lesson,'Сабаққа қайту')+'</div>'+title('Емтихан',esc(quiz.title),'Әр сұраққа бір жауап таңдаңыз. Барлығына жауап берген соң нәтижені бірден көресіз.')+
 due+'<p class="muted">'+quiz.quiz.length+' сұрақ · 100 балл</p><form data-form="exam">'+quiz.quiz.map((q,i)=>'<fieldset class="question"><legend>'+ (i+1)+'. '+esc(q.text)+ '</legend>'+(q.label?'<p class="kicker">'+esc(q.label)+'</p>':'')+q.options.map((o,j)=>'<label class="option"><input required type="radio" value="'+j+'" name="q'+i+'"'+(draft[i]===String(j)?' checked':'')+'><span>'+esc(o)+'</span></label>').join('')+'</fieldset>').join('')+'<button data-exam-submit>Жауапты жіберу</button></form>';
}
function reviews(r){return (r.reviews||[]).map(q=>'<div class="panel"><h3>'+esc(q.text)+'</h3><p class="'+(q.correct?'ok':'err')+'">'+(q.correct?'Дұрыс: ':'Сіздің жауабыңыз: ')+esc(q.selected)+'</p>'+(!q.correct?'<p>Дұрыс жауап: '+esc(q.answer)+'</p>':'')+'<p class="muted">'+esc(q.why)+'</p></div>').join('')}
function scoreBreakdown(r){
 const total=r.total!=null?'<p class="muted">Дұрыс жауап: '+esc(r.correct)+' / '+esc(r.total)+'</p>':'';
 const sections=r.topics?.length?'<section class="panel"><h3>Тақырыптар бойынша</h3><dl class="checks">'+r.topics.map(p=>'<div><dt>'+esc(p.title)+'</dt><dd>'+esc(p.correct)+' / '+esc(p.total)+'</dd></div>').join('')+'</dl></section>':'';
 return total+sections;
}
function score(){
 return title('Сақталған нәтиже',result.score+' / 100','Деңгей: '+esc(result.depth)+' • '+((result.pass??result.score>=70)?'Өттіңіз':'Өту шегіне жетпедіңіз'))+
 '<div class="actions nav">'+(result.closed?tag('Жабық емтихан тапсырылды'):'<button data-do="exam:'+lesson+'">Қайта тапсыру</button>')+route('history','Нәтижелерім')+route('home','Оқу картасы')+'</div>'+scoreBreakdown(result)+reviews(result);
}
function tasks(student=false){
 if(!s.assignments?.length)return '<p class="muted">Тапсырма әзірше жоқ.</p>';
 return s.assignments.map(a=>{
  const deadline=a.due||a.dueAt||a.due_at;
  const target=a.recipient||a.target_name||a.targetName||(s.students||[]).find(x=>x.scope===a.target)?.name;
  return '<section class="panel"><div class="row between"><h3>'+esc(a.title)+'</h3>'+(student&&s.real?tag(a.completed?'Орындалды':'Орындалмаған'):'')+'</div><p class="muted">'+esc(a.lesson==='cpp'?'C++ практикасы':s.catalog[a.lesson]?.title||a.lesson)+' · '+esc(fmt(a.created))+'</p>'+(deadline?'<p class="muted">Мерзімі: '+esc(fmt(deadline))+'</p>':'')+(!student&&s.real?'<p class="muted">Кімге: '+esc(target||((a.target||a.student)?'Жеке тапсырма':'Барлық студентке'))+'</p>':'')+(a.note?'<p class="assign-note">'+esc(a.note)+'</p>':'')+(student?route(a.lesson==='cpp'?'cpp':'lesson:'+a.lesson,a.lesson==='cpp'?'Практиканы ашу':a.lesson==='final'?'Емтиханды ашу':'Сабақты ашу'):'')+'</section>';
 }).join('');
}
function student(){
 const nav='<nav class="nav row" aria-label="Студент бөлімі">'+route('home','Оқу картасы',view==='home')+route('tasks','Тапсырмалар',view==='tasks')+route('history','Нәтижелерім',view==='history')+route('cpp','C++ практикасы',view==='cpp')+route('enroll','Оқытушыны таңдау',view==='enroll')+'</nav>';
 if((!s.teacher&&!s.real)||view==='enroll')return nav+title('Оқу бағытын таңдау','Ақпараттық жүйелер',s.real?'Оқытушыны таңдасаңыз, тапсырма алып, кері байланыс көре аласыз. Өз бетіңізше де оқуға болады.':'Мамандық пен оқытушыны таңдаған соң оқу картасы ашылады.')+enroll();
 if(view==='cpp')return nav+practice();
 if(view==='lesson')return library();
 if(view==='exam')return exam();
 if(view==='score')return score();
 if(view==='tasks')return nav+title('Оқытушы тапсырмалары','Тапсырмалар')+tasks(true);
 if(view==='history')return nav+title('Емтихан журналы','Нәтижелерім')+(s.attempts.length?'<div class="history">'+s.attempts.map(r=>'<details class="panel"><summary>'+esc(s.catalog[r.lesson]?.title||r.lesson)+' · <strong>'+r.score+' / 100</strong> · '+fmt(r.submitted)+'</summary><p>'+esc(r.depth)+' · '+(r.score>=70?'Өтті':'Өтпеді')+'</p>'+scoreBreakdown(r)+reviews(r)+'</details>').join('')+'</div>':'<p class="muted">Емтихан нәтижесі әзірше жоқ.</p>');
 const t=s.teachers.find(x=>x.id===s.teacher);
 return nav+title('Студент кабинеті','Ақпараттық жүйелер',t?'Оқытушы: '+esc(t.name):'Өз бетіңізше оқу · Оқытушыны кейін таңдауға болады.')+progress(s)+'<section class="section"><h2>Оқу картасы</h2>'+map()+'</section>'+(s.catalog.final?'<section class="section panel"><h2>'+esc(s.catalog.final.title)+'</h2><p>'+esc(s.catalog.final.intro)+'</p>'+route('lesson:final','Қорытынды емтиханға өту')+'</section>':'');
}
function questionBankView(){
 const list=teacherQuestions.map(q=>'<li><strong>'+esc(s.catalog[q.lesson]?.title||q.lesson)+'</strong>: '+esc(q.text)+' <form data-form="archive-question"><input type="hidden" name="id" value="'+esc(q.id)+'"><button class="secondary">Мұрағатқа жіберу</button></form></li>').join('');
 const unitList=Object.entries(s.catalog).filter(([,x])=>!x.final).map(([k,x])=>[k,x.title]);
 return title('Оқытушы кабинеті','Жабық сұрақтар банкі','Бір сабаққа кемінде үш сұрақ қоссаңыз, сізге тіркелген студенттерге сол сабақтың жабық емтиханы ашылады. Тапсырған соң дұрыс жауаптар жарияланбайды.')+
 '<div class="columns"><section class="panel"><h2>Сұрақ қосу</h2><form data-form="teacher-question"><label>Сабақ'+pick('lesson',unitList)+'</label><label>Сұрақ<textarea name="text" required maxlength="500"></textarea></label><label>A жауабы<input name="a" required maxlength="200"></label><label>B жауабы<input name="b" required maxlength="200"></label><label>C жауабы<input name="c" required maxlength="200"></label><label>Дұрыс жауап'+pick('correct',[['0','A'],['1','B'],['2','C']])+'</label><label>Деңгей'+pick('level',[['Түсіну','Түсіну'],['Қолдану','Қолдану'],['Талдау','Талдау']])+'</label><label>Оқытушыға түсініктеме<textarea name="why" required maxlength="500"></textarea></label><button>Сұрақты сақтау</button></form></section>'+
 '<section class="panel"><h2>Белсенді сұрақтар</h2>'+(list?'<ul class="point-detail-list">'+list+'</ul>':'<p class="muted">Сұрақ әзірше жоқ.</p>')+'</section></div>';
}
async function getTeacherQuestions(){teacherQuestions=(await api('teacher/questions')).questions||[];}
function teacher(){
 const students=s.real?(s.students||[]):(s.student?[{...s.student,name:'Аян Студент'}]:[]);
 const studentCards=students.map(d=>'<details class="panel"><summary>'+esc(d.name)+'</summary>'+progress(d)+'<h3>Емтихан нәтижелері</h3>'+((d.attempts||[]).length?d.attempts.map(r=>'<p>'+esc(s.catalog[r.lesson]?.title||r.lesson)+' · '+esc(r.score)+' / 100 · '+esc(r.depth)+'</p>').join(''):'<p class="muted">Нәтиже жоқ.</p>')+'</details>').join('');
 const recipients=s.real?'<label>Кімге<select name="target"><option value="">Барлық тіркелген студентке</option>'+students.map(d=>'<option value="'+esc(d.scope)+'">'+esc(d.name)+'</option>').join('')+'</select></label><label>Тапсыру мерзімі (құрылғы уақыты)<input type="datetime-local" name="dueAt"></label>':'';
 return title('Оқытушы кабинеті','Тапсырма және оқу барысы',s.real?'Сізді оқытушы ретінде таңдаған студенттер ғана көрінеді.':'Өзіңізге тіркелген демо студентті ғана көресіз.')+
 '<div class="columns"><section class="branch student-list"><h2>Студенттердің оқу барысы</h2>'+(studentCards||'<p class="muted">Бұл оқытушыны таңдаған студент әзірше жоқ.</p>')+'</section>'+
 '<section class="branch"><h2>Жаңа тапсырма</h2><form data-form="task"><label>Атауы<input name="title" required maxlength="90"></label><label>Сабақ'+pick('lesson',[['cpp','C++ практикасы: үш санның ең үлкені'],...Object.entries(s.catalog).map(([k,l])=>[k,l.title])])+'</label>'+recipients+'<label>Нұсқаулық<textarea name="note" rows="3" maxlength="500"></textarea></label><button>Тапсырманы жариялау</button></form></section></div><section class="section"><h2>Берілген тапсырмалар</h2>'+tasks()+'</section>';
}
function admin(){
 const m=s.metrics;
 return title('Әкімші кабинеті','Сайт көрсеткіштері',s.real?'Аккаунттар тізімі мен сайттың жиынтық көрсеткіштері. Құпиясөздер мен жеке жауаптар көрсетілмейді.':'Демо ортаның жиынтық деректері. Жеке жауаптар әкімшіге көрсетілмейді.')+
 '<div class="stats">'+stat(m.enrolled??0,'Оқытушы таңдаған студент')+stat(m.attempts??0,'Емтихан әрекеті')+stat(m.avg==null?'—':m.avg+' / 100','Орташа балл')+stat(m.visits??0,'Ашылған ресурс')+stat(m.tasks??0,'Тапсырма')+(s.real?stat(m.accounts??'—','Аккаунттардың жалпы саны')+stat(m.teachers??0,'Оқытушылар')+stat(m.students??0,'Студенттер'):stat('2','Демо оқытушы'))+'</div>'+(s.real?'<section class="section panel"><h2>Бөлек кіру қойындылары</h2><p class="muted">Басқа аккаунтпен кіру үшін жаңа қойынды ашыңыз. Нөмір аккаунттың рөлін өзгертпейді.</p>'+accountNav()+'</section><section class="section panel"><h2>Аккаунттар</h2><p class="muted">Жаңадан тіркелген адам студент болады. Оқытушы рөлін тек әкімші береді.</p><div class="table-wrap"><table class="accounts"><thead><tr><th>Аты-жөні</th><th>Электрондық пошта</th><th>Рөлі</th><th>Тіркелген</th><th>Соңғы белсенділік</th><th>Әрекет</th></tr></thead><tbody>'+accounts.map(a=>'<tr><td>'+esc(a.name)+'</td><td>'+esc(a.email||'—')+'</td><td>'+esc(labels[a.role]||a.role)+'</td><td>'+esc(a.created?fmt(a.created):'—')+'</td><td>'+esc(a.last_seen?fmt(a.last_seen):'—')+'</td><td>'+(a.role==='student'?'<form data-form="promote"><input type="hidden" name="scope" value="'+esc(a.scope)+'"><button class="secondary">Оқытушы ету</button></form>':a.role==='teacher'?'<form data-form="demote"><input type="hidden" name="scope" value="'+esc(a.scope)+'"><button class="secondary">Студентке қайтару</button></form>':'—')+'</td></tr>').join('')+'</tbody></table></div>'+(!accounts.length?'<p class="muted">Бұл бетте аккаунт жоқ.</p>':'')+'<div class="nav actions">'+(accountsOffset>0?route('accounts:'+Math.max(0,accountsOffset-30),'Алдыңғы бет'):'')+(accountsMore?route('accounts:'+(accountsOffset+accounts.length),'Келесі бет'):'')+'</div></section>':'');
}
async function getAccounts(offset=0){
 const data=await api('admin/accounts?offset='+offset);
 accounts=data.accounts||[];accountsMore=!!data.more;accountsOffset=offset;
}
const practiceNav=()=>'<nav class="nav row" aria-label="Кабинет бөлімі">'+route('home','Кабинет',view==='home')+route('cpp','C++ практикасы',view==='cpp')+(s.real&&s.role==='teacher'?route('question-bank','Сұрақтар банкі',view==='question-bank'):'')+'</nav>';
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
 return '<section class="panel"><h3>'+(!reviewer?'Тапсырылған шешім':esc(r.student_name||(s.real?'Студент':'Аян Студент'))+' · Тапсырылған шешім')+'</h3>'+record+review+'</section>';
}
function practice(){
 if(s.real&&s.role==='student'&&!s.teacher)return title('C++ практикасы','Оқытушыны таңдаңыз','Автотексеру мен қорытынды бағаға жұмыс жіберу үшін оқытушы керек.')+route('enroll','Оқытушыны таңдау');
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
 app.innerHTML=shell(!s?login():flash()+(s.role==='student'?student():practiceNav()+(view==='cpp'?practice():view==='question-bank'&&s.role==='teacher'?questionBankView():s.role==='admin'?admin():teacher())));
 if(examInterval!==null){clearInterval(examInterval);examInterval=null;}
 if(view==='exam'&&quiz?.expiresAt&&s?.role==='student'){
  updateExamClock();
  if(remainingExamMs()>0)examInterval=setInterval(updateExamClock,250);
 }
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
 if(action==='auth'){signupMail='';authView=id;render(true);return}
 if(action==='demo'){const f=app.querySelector('[data-form="login"]');f.elements.user.value=id;f.elements.password.value='Bagdar-2026';f.querySelector('button').focus();return}
 el.disabled=true;
 try{
  if(action==='logout'){await api('logout',{});clearExamDraft(true);s=null;authView=providers.demo&&!providers.email&&!providers.google&&!providers.apple?'demo':'login';accounts=[];accountsOffset=0;accountsMore=false;view='home';lesson=null;quiz=null;result=null;cpp=null;cppReport=null;cppDraft=null;cppExplanation='';}
  else if(action==='question-bank'){await getTeacherQuestions();view='question-bank';}
  else if(action==='accounts'){await getAccounts(Number(id));view='home';}
  else if(action==='cpp'){cpp=s.real&&s.role==='student'&&!s.teacher?null:await api('cpp');view='cpp';}
  else if(action==='exam'){lesson=id;quiz=await openExam(id);view='exam';}
  else if(action==='lesson'){lesson=id;await get();view='lesson';}
  else{await get();if(action==='home'&&s.real&&s.role==='admin')await getAccounts();view=action;}
  updateEntry(action,id);
  render(true);window.scrollTo(0,0);
 }catch(x){err=x.message;if(x.status===401)s=null;render(true)}
});
app.addEventListener('submit',async e=>{
 const f=e.target.closest('[data-form]');if(!f)return;e.preventDefault();
 const data=Object.fromEntries(new FormData(f));const b=e.submitter||f.querySelector('button');for(const button of f.querySelectorAll('button'))button.disabled=true;err='';msg='';signupMail='';
 try{
  if(f.dataset.form==='login'){await api('login',data);await get();view='home';await restoreEntry();}
  if(f.dataset.form==='account-login'){await api('account/login',data);await get();view='home';if(s.role==='admin'&&s.real)await getAccounts();await restoreEntry();}
  if(f.dataset.form==='register'){const r=await api('account/register',data);if(r.ok&&!r.checkEmail){try{await get();}catch(x){if(x.status!==401)throw x}}if(s){view='home';await restoreEntry();}else{authView='login';if(r.checkEmail)signupMail=String(data.email||'').trim();}}
  if(f.dataset.form==='recover'){await api('account/recover',data);authView='login';msg='Бұл мекенжай тіркелген болса, оған қалпына келтіру сілтемесі жіберіледі.';}
  if(f.dataset.form==='promote'){if(!window.confirm('Осы студентке оқытушы рөлін бересіз бе?')){for(const button of f.querySelectorAll('button'))button.disabled=false;return;}await api('admin/promote',data);await get();await getAccounts(accountsOffset);msg='Оқытушы рөлі берілді.';}
  if(f.dataset.form==='demote'){if(!window.confirm('Оқытушыны студент рөліне қайтарасыз ба? Оқытушы рұқсаты тоқтатылады, бұрынғы тапсырмалар мен бағалар сақталады.')){for(const button of f.querySelectorAll('button'))button.disabled=false;return;}await api('admin/demote',data);await get();await getAccounts(accountsOffset);msg='Студент рөлі қайтарылды.';}
  if(f.dataset.form==='enroll'){await api('enroll',data);await get();view='home';msg='Таңдау сақталды.';await restoreEntry();}
  if(f.dataset.form==='exam'){
   if(quiz.expiresAt&&remainingExamMs()<=0)throw new Error('Уақыт аяқталды. Жауап жіберілмеді.');
   result=await api('quiz/'+lesson,{attemptId:quiz.attemptId,answers:quiz.quiz.map((_,i)=>data['q'+i]==null?-1:Number(data['q'+i]))});
   clearExamDraft();view='score';updateEntry('lesson',lesson);
  }
  if(f.dataset.form==='teacher-question'){await api('teacher/questions',{lesson:data.lesson,text:data.text,options:[data.a,data.b,data.c],correct:Number(data.correct),why:data.why,level:data.level});await getTeacherQuestions();msg='Сұрақ сақталды.';}
  if(f.dataset.form==='archive-question'){await api('teacher/questions/archive',data);await getTeacherQuestions();msg='Сұрақ мұрағатқа жіберілді.';}
  if(f.dataset.form==='task'){if(data.dueAt)data.dueAt=new Date(data.dueAt).getTime();else delete data.dueAt;if(!data.target)delete data.target;await api('tasks',data);await get();msg='Тапсырма студентке берілді.';}
  if(f.dataset.form==='cpp-work'){
   cppDraft=data.code;cppExplanation=data.explanation;
   if(b.value==='submit'){const reply=await api('cpp/submit',data);cppReport=reply.report;cpp=await api('cpp');msg='Жұмыс жіберілді. Қорытынды бағаны оқытушы растайды.';}
   else{cppReport=await api('cpp/run',data);msg='Ашық тесттер тексерілді.';}
  }
  if(f.dataset.form==='cpp-review'){await api('cpp/review',{...data,score:Number(data.score)});cpp=await api('cpp');msg='Қорытынды баға сақталды.';}
  render(true);if(!f.dataset.form.startsWith('cpp-'))window.scrollTo(0,0);
 }catch(x){err=x.message;for(const button of f.querySelectorAll('button'))button.disabled=false;const status=app.querySelector('[role="status"]');if(status)status.innerHTML='<p class="err">'+esc(err)+'</p>';if(f.dataset.form==='exam')updateExamClock();}
});
let updating=false;
async function refreshLesson(){
 if(updating||view!=='lesson'||!s||document.visibilityState==='hidden')return;
 const here=lesson, prev=s.visits.some(x=>x.lesson===here), pointsBefore=s.pointVisits?.length||0;updating=true;
 try{await get();if(view==='lesson'&&here===lesson&&(s.visits.some(x=>x.lesson===here)!==prev||(s.pointVisits?.length||0)!==pointsBefore))render()}catch{}finally{updating=false}
}
window.addEventListener('focus',refreshLesson);document.addEventListener('visibilitychange',refreshLesson);
async function init(){
 try{providers=await api('account/providers');}catch(x){if(x.status===404)providers={demo:true};else err=x.message;}
 authView=providers.demo&&!providers.email&&!providers.google&&!providers.apple?'demo':'login';
 const q=new URLSearchParams(location.search);
 if(q.get('email')==='confirmed'){msg='Электрондық пошта расталды. Өз аккаунтыңыздың қойындысына оралып, қайта кіріңіз.';updateEntry('home');}
 if(q.get('password')==='changed'){msg='Құпиясөз жаңартылды. Енді жүйеге кіре аласыз.';updateEntry('home');}
 try{await get();await restoreEntry();if(s?.role==='admin'&&s.real)await getAccounts();}catch(x){if(x.status!==401)err=x.message;}
 render();
}
init();
window.addEventListener('pageshow',e=>{if(e.persisted){updateExamClock();refreshLesson()}});
`;
