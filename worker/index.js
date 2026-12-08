import {course as rootCourse,lessons as rootLessons,teachers} from './course.js';
import {studyPoints as rootPoints,pointKinds} from './points.js';
import {extraLessons,extraPoints,extraQuestions} from './curriculum.js';
import {realAccess} from './real.js';
import {accountTab} from './account-tabs.js';
import {managedAuth} from './managed-auth.js';
import {examCatalog,formalExam} from './exams.js';
import {exercise,gradeCpp} from './practice.js';
import {page,css,client} from './ui.js';
import {policyPage} from './policies.js';
const lessons={...rootLessons,...extraLessons},studyPoints={...rootPoints,...extraPoints};
const course=rootCourse.map((b,i)=>({...b,groups:b.groups.map(g=>({...g,ids:[...g.ids,...(g.ids.includes('sql')?['integrity']:g.ids.includes('api')?['forms']:[])]})).concat(i===1?[{name:'Жобаны жүргізу және қалпына келтіру',ids:['git','recovery']}]:[])}));
const questionBank=examCatalog(lessons,extraQuestions);
const accounts={student:{name:'Аян Студент',password:'Bagdar-2026'},aida:{name:'Айда Серікқызы',password:'Bagdar-2026'},dan:{name:'Данияр Нұрланұлы',password:'Bagdar-2026'},admin:{name:'Әкімші',password:'Bagdar-2026'}};
const catalog=Object.fromEntries(Object.entries(lessons).map(([id,l])=>[id,{title:l.title,source:l.source,url:l.url,intro:l.intro,example:l.example,practice:l.practice,points:studyPoints[id]??[]}]));
catalog.final={title:'Қорытынды емтихан',intro:'Бірнеше оқу бағытын қамтитын уақытпен шектелген емтихан.',source:'',url:'',example:'',practice:'',points:[],final:true};
const pointLookup=new Map(Object.entries(studyPoints).flatMap(([lesson,items])=>items.map(p=>[p.id,{lesson,p}])));
const base={'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','X-Robots-Tag':'noindex','Content-Security-Policy':"default-src 'none'; script-src 'self'; style-src 'self'; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'"};
const json=(data,status=200,headers={})=>new Response(JSON.stringify(data),{status,headers:{...base,...headers,'Content-Type':'application/json; charset=utf-8'}});
const error=(msg,status)=>json({error:msg},status);
const valid=(source,key)=>typeof key==='string'&&Object.hasOwn(source,key);
const digest=async s=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s))),b=>b.toString(16).padStart(2,'0')).join('');
function guestCookie(token){return '__Host-bagdar-guest='+token+'; Path=/; HttpOnly; SameSite=Lax; Max-Age=604800; Secure'}
function cookie(token,age,local){return 'bagdar='+token+'; Path=/; HttpOnly; SameSite=Strict; Max-Age='+age+(local?'':'; Secure')}
export default {async fetch(req,env){
 try{
  const url=new URL(req.url), p=url.pathname, local=env.LOCAL_DEMO===true;
  const tab=accountTab(url);
  const platformIdentity=local&&tab==='1'?'local-demo':null;
  const cookieHeader=req.headers.get('cookie')||'';
  let guestKey=tab==='1'&&!platformIdentity?cookieHeader.match(/(?:^|;\s*)__Host-bagdar-guest=([a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12})(?:;|$)/)?.[1]:null;
  let owner=platformIdentity||null;
  if(!owner&&guestKey)owner='guest:'+await digest(guestKey);
  let guest=!platformIdentity;
  if(req.method==='GET'&&['/privacy','/terms'].includes(p)) return new Response(policyPage(p),{headers:{...base,'Content-Type':'text/html; charset=utf-8'}});
  if(req.method==='GET'&&['/','/style.css','/app.js'].includes(p)){
   const [body,type]=p==='/'?[page,'text/html']:p==='/style.css'?[css,'text/css']:[client,'application/javascript'];
   return new Response(body,{headers:{...base,'Content-Type':type+'; charset=utf-8'}});
  }
  if(req.method!=='GET'&&req.method!=='POST')return error('Әдіс қолжетімсіз.',405);
  if(req.method==='POST'&&(req.headers.get('sec-fetch-site')==='cross-site'||req.headers.get('origin')&&req.headers.get('origin')!==url.origin))return error('Рұқсат жоқ.',403);
  const db=env.DB, stmt=(sql,...args)=>db.prepare(sql).bind(...args);
  const get=(sql,...args)=>stmt(sql,...args).first(), all=async(sql,...args)=>(await stmt(sql,...args).all()).results, run=(sql,...args)=>stmt(sql,...args).run();
  const body=async()=>{const s=await req.text(); if(s.length>12000)throw new Error('body'); const d=JSON.parse(s);if(!d||Array.isArray(d)||typeof d!=='object')throw new Error('body');return d};
  const dataH={get,all,run,stmt,json,error,digest,body,db};
  const realTools=realAccess(req,env,dataH);
  const auth=await managedAuth(req,env,{json,error,start:realTools.start,revoke:i=>run('DELETE FROM real_sessions WHERE scope=?','account:'+i.id.toLowerCase())});
  if(auth)return auth;
  const real=await realTools.readReal(), user=real?.account;
  if(user) {owner=user.scope; guest=false;}
  if(p.startsWith('/api/admin/'))return realTools.adminApi(req,url,user);
  if(p.startsWith('/api/teacher/questions'))return realTools.questionApi(req,url,user,lessons);
  if(tab!=='1'&&!user)return error('Алдымен кіріңіз.',401);
  if(p==='/api/login'&&req.method==='POST'){
   if(tab!=='1')return error('Демо тек бірінші аккаунт бетінде қолжетімді.',403);
   if(!local&&env.BAGDAR_ALLOW_DEMO!=='true')return error('Демо режимі өшірулі.',403);
   const d=await body(); if(!valid(accounts,d.user)||d.password!==accounts[d.user].password)return error('Логин немесе құпиясөз қате.',401);
   let freshGuest=false;
   if(!owner){guestKey=crypto.randomUUID();owner='guest:'+await digest(guestKey);freshGuest=true;}
   const old=req.headers.get('cookie')?.match(/(?:^|; )bagdar=([a-f0-9-]{36})/)?.[1];
   if(old)await run('DELETE FROM sessions WHERE token=? AND scope=?',await digest(old),owner);
   const token=crypto.randomUUID(), now=Date.now();
   await run('DELETE FROM sessions WHERE scope=? AND expires<?',owner,now);
   await run('INSERT INTO sessions VALUES (?,?,?,?)',await digest(token),owner,d.user,now+86400000);
   const reply=json({ok:true},200,{'Set-Cookie':cookie(token,86400,local)});
   if(freshGuest)reply.headers.append('Set-Cookie',guestCookie(guestKey));
   return reply;
  }
  if(!owner||!user&&!local&&env.BAGDAR_ALLOW_DEMO!=='true')return error('Алдымен кіріңіз.',401);
  const raw=req.headers.get('cookie')?.match(/(?:^|; )bagdar=([a-f0-9-]{36})/)?.[1], token=raw?await digest(raw):null;
  const session=user?{role:user.role}:token?await get('SELECT role FROM sessions WHERE token=? AND scope=? AND expires>?',token,owner,Date.now()):null;
  if(!session)return error('Алдымен кіріңіз.',401);
  const role=session.role, student=role==='student', admin=role==='admin', teacher=role==='teacher'||valid(Object.fromEntries(teachers.map(t=>[t.id,t])),role);
  const limitGuest=async(table,max)=>guest&&(await get('SELECT COUNT(*) AS n FROM '+table+' WHERE scope=?',owner)).n>=max;
  const demoLimit=()=>error('Демо жазбаларының шегіне жеттіңіз. Сабақтарды әрі қарай оқуға болады.',429);
  const profile=()=>get('SELECT teacher FROM profiles WHERE scope=?',owner);
  const visited=()=>all('SELECT lesson, visited FROM visits WHERE scope=? ORDER BY visited DESC',owner);
  const attempts=()=>all('SELECT id, lesson, teacher,score,result, submitted FROM attempts WHERE scope=? ORDER BY submitted DESC LIMIT 100',owner);
  const stats=async()=>{
   const [v,rows,pr,agg,pv]=await Promise.all([visited(),attempts(),profile(),all('SELECT lesson, MAX(score) AS score FROM attempts WHERE scope=? GROUP BY lesson',owner),all('SELECT point,kind FROM point_visits WHERE scope=? ORDER BY opened DESC',owner)]);
   const list=rows.map(({result,...r})=>({...r,...JSON.parse(result),result:undefined}));
   return {teacher:pr?.teacher||null,visits:v,pointVisits:pv,attempts:list,best:Object.fromEntries(agg.map(r=>[r.lesson,r.score]))};
  };
  if(p==='/api/logout'&&req.method==='POST'){if(real)return realTools.logout(real);await run('DELETE FROM sessions WHERE token=? AND scope=?',token,owner);return json({ok:true},200,{'Set-Cookie':cookie('',0,local)});}
  if(p==='/api/state'&&req.method==='GET'){
   const common={role,name:user?.name??accounts[role]?.name,catalog:user?catalog:Object.fromEntries(Object.entries(catalog).filter(([k])=>k!=='final')),course,teachers:user?await realTools.roster():teachers,guest,real:!!user};
   if(student){
    const data=await stats();
    const tasks=user?await realTools.studentTasks(owner,data.teacher):data.teacher?await all('SELECT * FROM assignments WHERE scope=? AND teacher=? ORDER BY created DESC',owner,data.teacher):[];
    return json({...common,...data,assignments:tasks});
   }
   if(teacher){
    if(user)return json({...common,students:await realTools.students(owner),assignments:await realTools.teacherTasks(owner)});
    const pr=await profile(),taught=pr?.teacher===role;
    const tasks=await all('SELECT * FROM assignments WHERE scope=? AND teacher=? ORDER BY created DESC',owner,role);
    const data=taught?await stats():null;
    if(data)data.attempts=data.attempts.filter(r=>r.teacher===role).map(({reviews,...r})=>r);
    return json({...common,assignments:tasks,student:data});
   }
   if(admin){
    if(user)return json({...common,metrics:await realTools.metrics(),ok:true});
    const [v,a,t,pr]=await Promise.all([get('SELECT COUNT(*) n FROM visits WHERE scope=?',owner),get('SELECT COUNT(*) n, ROUND(AVG(score)) avg FROM attempts WHERE scope=?',owner),get('SELECT COUNT(*) n FROM assignments WHERE scope=?',owner),profile()]);
    return json({...common,metrics:{visits:v.n,attempts:a.n,avg:a.avg,tasks:t.n,enrolled:pr?1:0},ok:true});
   }
  }
  if(p==='/api/enroll'&&req.method==='POST'&&student){
   const d=await body();if(d.major!=='is'||typeof d.teacher!=='string'||!(user?await get("SELECT scope FROM real_accounts WHERE scope=? AND role='teacher'",d.teacher):teachers.some(t=>t.id===d.teacher)))return error('Бағдарлама мен оқытушыны таңдаңыз.',400);
   await run('INSERT INTO profiles VALUES (?,?) ON CONFLICT(scope) DO UPDATE SET teacher=excluded.teacher',owner,d.teacher);
   return json({ok:true});
  }
  if(p.startsWith('/resource/')&&req.method==='GET'&&student){
   const [, ,key,kind,extra]=p.split('/');
   const item=pointLookup.get(key);
   if(extra!==undefined||!item||!pointKinds.includes(kind))return error('Материал табылмады.',404);
   if(!user&&!await profile())return error('Алдымен оқытушыны таңдаңыз.',403);
   const now=Date.now();
   await db.batch([
    stmt('INSERT OR IGNORE INTO point_visits VALUES (?,?,?,?)',owner,key,kind,now),
    stmt('INSERT OR IGNORE INTO visits VALUES (?,?,?)',owner,item.lesson,now)
   ]);
   return new Response(null,{status:302,headers:{...base,Location:item.p.resources[kind].url}});
  }
  if(p.startsWith('/go/')&&req.method==='GET'&&student){
   const id=p.slice(4);if(!valid(lessons,id))return error('Сабақ табылмады.',404);
   if(!user&&!await profile())return error('Алдымен оқытушыны таңдаңыз.',403);
   await run('INSERT OR IGNORE INTO visits VALUES (?,?,?)',owner,id,Date.now());
   return new Response(null,{status:302,headers:{...base,Location:lessons[id].url}});
  }
  if(p.startsWith('/api/quiz/')&&student){
   const id=p.slice(10),pr=await profile();
   if(!valid(lessons,id)&&!(user&&id==='final'))return error('Сабақ табылмады.',404);
   if(!pr&&!user)return error('Алдымен оқытушыны таңдаңыз.',403);
   if(user)return formalExam(req,id,pr?.teacher??null,owner,questionBank,lessons,dataH);
   const qs=lessons[id].quiz;
   if(req.method==='GET')return json({title:lessons[id].title,quiz:qs.map(({text,options})=>({text,options})),attemptId:crypto.randomUUID()});
   if(await limitGuest('attempts',100))return demoLimit();
   const d=await body();
   if(typeof d.attemptId!=='string'||!/^[a-f0-9-]{36}$/.test(d.attemptId)||!Array.isArray(d.answers)||d.answers.length!==qs.length||!d.answers.every((v,i)=>Number.isInteger(v)&&v>=0&&v<qs[i].options.length))return error('Барлық сұраққа жауап беріңіз.',400);
   const reviews=qs.map((question,i)=>({text:question.text,selected:question.options[d.answers[i]],answer:question.options[Number(question.correct)],correct:d.answers[i]===Number(question.correct),why:question.why}));
   const weights=[20,30,50],score=reviews.reduce((n,r,i)=>n+(r.correct?weights[i]:0),0);
   const depth=score>=80?'Терең':score>=50?'Қолдану':'Бастапқы';
   const result={score,depth,reviews}; 
   await run('INSERT OR IGNORE INTO attempts VALUES (?,?,?,?,?,?,?)',owner+':'+d.attemptId,owner,id,pr.teacher,score,JSON.stringify(result),Date.now());
   const saved=await get('SELECT lesson, result FROM attempts WHERE scope=? AND id=?',owner,owner+':'+d.attemptId);
   if(saved.lesson!==id)return error('Бұл әрекет басқа емтиханға тиесілі.',409);
   return json(JSON.parse(saved.result));
  }
  const cppData=r=>({...r,report:JSON.parse(r.report)});
  if(p==='/api/cpp'&&req.method==='GET'){
   if(student){
    if(!await profile())return error('Алдымен оқытушыны таңдаңыз.',403);
    const [rows,latest]=await Promise.all([all('SELECT id,teacher,code,explanation,report,submitted,final_score,comment,reviewed FROM cpp_submissions WHERE scope=? ORDER BY submitted DESC LIMIT 20',owner),get('SELECT code FROM cpp_trace WHERE scope=? ORDER BY checked DESC LIMIT 1',owner)]);
    return json({exercise,submissions:rows.map(cppData),draft:latest?.code??null});
   }
   if(teacher){
    if(user){
     const [rows,trace]=await Promise.all([
      all('SELECT c.*,a.name AS student_name FROM cpp_submissions c JOIN real_accounts a ON a.scope=c.scope JOIN profiles p ON p.scope=c.scope AND p.teacher=? WHERE c.teacher=? ORDER BY c.submitted DESC LIMIT 50',owner,owner),
      all('SELECT c.id,c.code,c.event,c.checked,c.passed,c.total,c.submission_id,a.name AS student_name FROM cpp_trace c JOIN real_accounts a ON a.scope=c.scope JOIN profiles p ON p.scope=c.scope AND p.teacher=? WHERE c.teacher=? ORDER BY c.checked DESC LIMIT 60',owner,owner)
     ]);
     return json({exercise,submissions:rows.map(cppData),trace});
    }
    const rows=await all('SELECT id,teacher,code,explanation,report,submitted,final_score,comment,reviewed FROM cpp_submissions WHERE scope=? AND teacher=? ORDER BY submitted DESC LIMIT 20',owner,role);
    const trace=await all('SELECT id,code,event,checked,passed,total,submission_id FROM cpp_trace WHERE scope=? AND teacher=? ORDER BY checked DESC LIMIT 60',owner,role);
    return json({exercise,submissions:rows.map(cppData),trace});
   }
   if(admin){
    const row=user?await get('SELECT COUNT(*) AS sent, COUNT(c.final_score) AS reviewed FROM cpp_submissions c JOIN real_accounts a ON a.scope=c.scope'):await get('SELECT COUNT(*) AS sent, COUNT(final_score) AS reviewed FROM cpp_submissions WHERE scope=?',owner);
    return json(row);
   }
  }
  if((p==='/api/cpp/run'||p==='/api/cpp/submit')&&req.method==='POST'&&student){
   const pr=await profile();if(!pr)return error('Алдымен оқытушыны таңдаңыз.',403);
   const d=await body();
   if(typeof d.code!=='string'||d.code.length>3000) return error('Код 3000 таңбадан аспауы тиіс.',400);
   const submitted=p.endsWith('/submit'), now=Date.now();
   if(await limitGuest('cpp_trace',120)||submitted&&await limitGuest('cpp_submissions',40))return demoLimit();
   const report=gradeCpp(d.code,submitted);
   if(!submitted){
    await run('INSERT INTO cpp_trace VALUES (?,?,?,?,?,?,?,?,?)',crypto.randomUUID(),owner,pr.teacher,d.code,'run',now,report.valid?report.passed:null,report.valid?report.total:null,null);
    return json(report);
   }
   if(typeof d.explanation!=='string'||d.explanation.trim().length<5||d.explanation.length>1000)return error('Шешімді 5–1000 таңбамен түсіндіріңіз.',400);
   if(!report.valid)return error(report.error,400);
   const id=crypto.randomUUID();
   await db.batch([
    stmt('INSERT INTO cpp_submissions (id,scope,teacher,code,explanation,report,submitted) VALUES (?,?,?,?,?,?,?)',id,owner,pr.teacher,d.code,d.explanation.trim(),JSON.stringify(report),now),
    stmt('INSERT INTO cpp_trace VALUES (?,?,?,?,?,?,?,?,?)',crypto.randomUUID(),owner,pr.teacher,d.code,'submit',now,report.passed,report.total,id)
   ]);
   return json({id,report,pending:true},201);
  }
  if(p==='/api/cpp/review'&&req.method==='POST'&&teacher){
   const d=await body();
   if(typeof d.id!=='string'||!Number.isInteger(d.score)||d.score<0||d.score>100||typeof d.comment!=='string'||d.comment.trim().length<3||d.comment.length>800)return error('0–100 аралығында балл және қысқа пікір жазыңыз.',400);
   const found=user?await get('SELECT c.id,c.scope FROM cpp_submissions c JOIN profiles p ON p.scope=c.scope AND p.teacher=? WHERE c.id=? AND c.teacher=?',owner,d.id,owner):await get('SELECT id,scope FROM cpp_submissions WHERE id=? AND scope=? AND teacher=?',d.id,owner,role);
   if(!found)return error('Бұл жұмысқа рұқсат жоқ.',403);
   const saved=await run('UPDATE cpp_submissions SET final_score=?,comment=?,reviewed=? WHERE id=? AND scope=? AND teacher=? AND final_score IS NULL',d.score,d.comment.trim(),Date.now(),d.id,found.scope,user?owner:role);
   if(!(saved.meta?.changes??saved.changes))return error('Бұл жұмыс бұрын бағаланған.',409);
   return json({ok:true});
  }
  if(p==='/api/tasks'&&req.method==='POST'&&teacher){
   if(await limitGuest('assignments',40))return demoLimit();
   const d=await body();
   if(user)return realTools.assign(owner,d,valid(lessons,d.lesson)||d.lesson==='final'||d.lesson==='cpp');
   const title=typeof d.title==='string'?d.title.trim():'',note=typeof d.note==='string'?d.note.trim():'';

   if(!(valid(lessons,d.lesson)||d.lesson==='cpp')||!title||title.length>90||note.length>500)return error('Тапсырма атауын және сабақ таңдаңыз.',400);
   await run('INSERT INTO assignments VALUES (?,?,?,?,?,?,?)',crypto.randomUUID(),owner,role,d.lesson,title,note,Date.now());return json({ok:true},201);
  }
  return error('Бұл әрекетке рұқсат жоқ немесе бет табылмады.',403);
 }catch(e){if(e instanceof SyntaxError||e.message==='body')return error('Дерек дұрыс толтырылмады.',400);console.error('Bagdar request failed',e.message);return error('Қызмет уақытша қолжетімсіз. Қайта көріңіз.',500);}
}};
