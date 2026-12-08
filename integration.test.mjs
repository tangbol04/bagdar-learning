import assert from 'node:assert/strict';
import {test} from 'node:test';
import {database} from './local.js';
import app from './worker/index.js';
import {lessons as original} from './worker/course.js';
import {extraLessons,extraQuestions} from './worker/curriculum.js';

test('real users, cross-device assignments and access, persistent exam, detailed results',async()=>{
 const origin='https://bagdar-v2.example', service='https://mock-project.supabase.co', db=database();
 const identities=Object.fromEntries(['admin','t1','t2','s1','s2'].map((n,i)=>[n,{id:'11111111-1111-4111-8111-11111111111'+i,email:n+'@example.org',email_confirmed_at:'2026-01-01',user_metadata:{name:n,role:'admin'}}]));
 const prior=globalThis.fetch;
 globalThis.fetch=async (x,o={})=>{
  const u=new URL(typeof x==='string'?x:x.url);
  assert.equal(u.origin,service);
  let email; if(u.pathname==='/auth/v1/token'){email=JSON.parse(o.body).email;let who=email.split('@')[0];return Response.json({access_token:'test-'+who})}
  if(u.pathname==='/auth/v1/user'){
   const h=new Headers(o.headers);return Response.json(identities[h.get('Authorization').slice('Bearer test-'.length)]);
  }
  throw Error('Unexpected provider call '+u.pathname);
 };
 try{
 const env={DB:db,SUPABASE_URL:service,SUPABASE_PUBLISHABLE_KEY:'sb_publishable_example1234567890',BAGDAR_ADMIN_EMAIL:'admin@example.org',APP_ORIGIN:origin};
 async function req(path,data,cookie){
  const headers={...(cookie?{Cookie:cookie}:{}),...(data?{Origin:origin,'Content-Type':'application/json'}:{})};
  const r=await app.fetch(new Request(origin+path,{method:data?'POST':'GET',headers,...(data?{body:JSON.stringify(data)}:{})}),env);
  return {code:r.status,body:r.headers.get('Content-Type')?.includes('json')?await r.json():null,cookie:r.headers.getSetCookie().at(0)?.split(';')[0]};
 }
 async function signin(who){const r=await req('/api/account/login',{email:identities[who].email,password:'test-password-only'});assert.equal(r.code,200,JSON.stringify(r.body));assert.ok(r.cookie);return r.cookie;}
 const admin=await signin('admin'),t1=await signin('t1'),t2=await signin('t2'),s1=await signin('s1'),s2=await signin('s2'),s1other=await signin('s1');
 assert.notEqual(s1,s1other);
 assert.equal((await req('/api/state',null,s1)).body.role,'student');
 assert.equal((await req('/api/admin/accounts',null,s1)).code,403);
 assert.equal((await req('/api/state',null,admin)).body.metrics.accounts,5);
 const list=(await req('/api/admin/accounts',null,admin)).body.accounts;
 assert.equal(list.length,5);assert.ok(list.find(x=>x.email==='admin@example.org'&&x.role==='admin'));
 const scope=(n)=>'account:'+identities[n].id;
 assert.equal((await req('/api/admin/promote',{scope:scope('t1')},s1)).code,403);
 for(const t of ['t1','t2'])assert.equal((await req('/api/admin/promote',{scope:scope(t)},admin)).code,200);
 assert.equal((await req('/api/state',null,t1)).body.role,'teacher');
 assert.equal((await req('/api/enroll',{major:'is',teacher:scope('s2')},s1)).code,400);
 assert.equal((await req('/api/quiz/sql',null,s2)).code,200);
 assert.equal((await req('/api/enroll',{major:'is',teacher:scope('t1')},s1)).code,200);
 assert.equal((await req('/api/enroll',{major:'is',teacher:scope('t2')},s2)).code,200);
 const dueAt=Date.now()+3600000;
 assert.equal((await req('/api/tasks',{title:'SQL test',note:'Read then solve',lesson:'sql',target:scope('s2'),dueAt},t1)).code,403);
 assert.equal((await req('/api/tasks',{title:'SQL test',note:'Read then solve',lesson:'sql',target:scope('s1'),dueAt},t1)).code,201);
 assert.equal((await req('/api/state',null,s1other)).body.assignments[0].due,dueAt);
 assert.equal((await req('/api/state',null,s2)).body.assignments.length,0);
 assert.equal((await req('/resource/sql-left/book',null,s1)).code,302);
 const q=(await req('/api/quiz/sql',null,s1)).body,q2=(await req('/api/quiz/sql',null,s1other)).body;
 assert.equal(q.attemptId,q2.attemptId);
 assert.equal(q.quiz.length,5);
 assert.ok(q.expiresAt>Date.now());
 assert.equal(q.quiz.some(x=>Object.hasOwn(x,'correct')),false);
 const source=[...original.sql.quiz,...extraQuestions.sql];
 const answers=q.quiz.map(x=>{const ref=source.find(y=>y.text===x.text);return x.options.indexOf(ref.options[Number(ref.correct)]);});
 assert.equal((await req('/api/quiz/sql',{attemptId:q.attemptId,answers},s2)).code,409);
 const result=(await req('/api/quiz/sql',{attemptId:q.attemptId,answers},s1other)).body;
 assert.equal(result.score,100);assert.equal(result.topics[0].correct,5);
 assert.equal((await req('/api/state',null,s1)).body.assignments[0].completed,1);
 assert.equal((await req('/api/state',null,t1)).body.students[0].attempts[0].score,100);
 assert.equal((await req('/api/state',null,t2)).body.students[0].attempts.length,0);
 const final=(await req('/api/quiz/final',null,s1)).body;
 assert.equal(final.quiz.length,Object.keys(original).length+Object.keys(extraLessons).length);
 const nxt=(await req('/api/quiz/sql',null,s1)).body;
 await db.prepare('UPDATE exam_sessions SET expires=? WHERE id=?').bind(Date.now()-100,nxt.attemptId).run();
 assert.equal((await req('/api/quiz/sql',{attemptId:nxt.attemptId,answers},s1)).code,409);
 const code='int maximum(int a, int b, int c) {int m=a;if(b>m)m=b;if(c>m)m=c;return m;}';
 const sub=await req('/api/cpp/submit',{code,explanation:'Үш санды бір-бірімен салыстырдым.'},s1);
 assert.equal(sub.code,201,JSON.stringify(sub.body));assert.equal((await req('/api/cpp',null,t1)).body.submissions[0].student_name,'s1');
 assert.equal((await req('/api/cpp/review',{id:sub.body.id,score:96,comment:'Түсінікті жауап.'},t2)).code,403);
 assert.equal((await req('/api/cpp/review',{id:sub.body.id,score:96,comment:'Түсінікті жауап.'},t1)).code,200);
 assert.equal((await req('/api/cpp',null,s1other)).body.submissions[0].final_score,96);
 const hidden='Teacher-private test explanation';
 for(let n=0;n<3;n++)assert.equal((await req('/api/teacher/questions',{lesson:'model',text:'Private prompt '+n,options:['Right '+n,'Wrong '+n,'Other '+n],correct:0,why:hidden,level:'Талдау'},t1)).code,201);
 assert.equal((await req('/api/teacher/questions',null,s1)).code,403);
 assert.equal((await req('/api/teacher/questions',null,t2)).body.questions.length,0);
 const privateQ=(await req('/api/quiz/model',null,s1other)).body;
 assert.equal(privateQ.quiz.length,3);
 assert.doesNotMatch(JSON.stringify(privateQ),/Teacher-private/);
 assert.equal((await req('/api/quiz/model',null,s2)).body.quiz.some(q=>q.text.includes('Private prompt')),false);
 const privateR=(await req('/api/quiz/model',{attemptId:privateQ.attemptId,answers:privateQ.quiz.map(q=>q.options.findIndex(a=>a.startsWith('Right ')))},s1other)).body;
 assert.equal(privateR.score,100);assert.equal(privateR.closed,true);assert.deepEqual(privateR.reviews,[]);
 assert.equal((await req('/api/quiz/model',null,s1)).code,409);
 const record=(await req('/api/state',null,s1)).body.attempts.find(r=>r.lesson==='model');
 assert.deepEqual(record.reviews,[]);assert.doesNotMatch(JSON.stringify(record),/Teacher-private/);
 assert.equal((await req('/api/admin/demote',{scope:scope('t1')},s1)).code,403);
 assert.equal((await req('/api/admin/demote',{scope:scope('t1')},t2)).code,403);
 assert.equal((await req('/api/admin/demote',{scope:scope('admin')},admin)).code,404);
 assert.equal((await req('/api/admin/demote',{scope:scope('t1')},admin)).code,200);
 assert.equal((await req('/api/admin/demote',{scope:scope('t1')},admin)).code,404);
 assert.equal((await req('/api/state',null,t1)).body.role,'student');
 assert.equal((await req('/api/teacher/questions',null,t1)).code,403);
 assert.equal((await req('/api/tasks',{title:'No longer allowed',note:'Test',lesson:'sql'},t1)).code,403);
 assert.equal((await req('/api/enroll',{major:'is',teacher:scope('t1')},s2)).code,400);
 const preserved=(await req('/api/state',null,s1)).body;
 assert.equal(preserved.assignments[0].title,'SQL test');
 assert.equal(preserved.attempts.find(x=>x.lesson==='sql').score,100);
 assert.equal((await req('/api/cpp',null,s1other)).body.submissions[0].final_score,96);
 assert.equal((await db.prepare("SELECT COUNT(*) AS n FROM role_log WHERE account=? AND new_role='student'").bind(scope('t1')).first()).n,1);
 assert.equal((await req('/api/admin/promote',{scope:scope('t1')},admin)).code,200);
 assert.equal((await req('/api/state',null,t1)).body.role,'teacher');
 assert.equal((await req('/api/logout',{},s1)).code,200);
 assert.equal((await req('/api/state',null,s1)).code,401);
 assert.equal((await req('/api/state',null,s1other)).code,200);
 }finally{globalThis.fetch=prior;}
});

test('three real accounts share a browser but never authentication, role or logout',async()=>{
 const origin='https://bagdar.example',service='https://mock-project.supabase.co',db=database();
 const identities=Object.fromEntries(['admin','teacher','student'].map((name,i)=>[name,{id:'c55f861e-1111-4b11-8111-11111111111'+i,email:name+'@example.org',email_confirmed_at:'2026-01-01',user_metadata:{name,role:'admin'}}]));
 const env={DB:db,SUPABASE_URL:service,SUPABASE_PUBLISHABLE_KEY:'sb_publishable_test',BAGDAR_ADMIN_EMAIL:'admin@example.org',APP_ORIGIN:origin,ENABLE_GOOGLE:'true',BAGDAR_ALLOW_DEMO:'true'};
 const external=globalThis.fetch,jar=new Map(), pending=new Map();
 const b64url=bytes=>Buffer.from(bytes).toString('base64url');
 globalThis.fetch=async (x,o)=>{
  const u=new URL(x),v=o.body?JSON.parse(o.body):{};
  assert.equal(u.origin,service);
  if(u.pathname.endsWith('/token')){
   if(u.searchParams.get('grant_type')==='pkce'){
    const stored=pending.get(v.auth_code), challenge=b64url(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(v.code_verifier)));
    if(!stored||stored.challenge!==challenge)return Response.json({error:'wrong flow'},{status:400});
    pending.delete(v.auth_code);return Response.json({access_token:stored.who});
   }
   return Response.json({access_token:v.email.split('@')[0]});
  }
  if(u.pathname.endsWith('/verify'))return Response.json({access_token:'student'});
  if(u.pathname.endsWith('/user'))return Response.json(identities[new Headers(o.headers).get('authorization').slice(7)]);
  throw Error('Unexpected upstream');
 };
 async function send(path,data,form=false){
  const headers={Cookie:[...jar].map(([k,v])=>k+'='+v).join('; '),...(data?{Origin:origin,'Content-Type':form?'application/x-www-form-urlencoded':'application/json'}:{})};
  const r=await app.fetch(new Request(origin+path,{headers,method:data?'POST':'GET',...(data?{body:form?new URLSearchParams(data):JSON.stringify(data)}:{})}),env);
  for(const value of r.headers.getSetCookie()){
   const [keyPart,...attrs]=value.split(';'), i=keyPart.indexOf('='), key=keyPart.slice(0,i), val=keyPart.slice(i+1);
   if(attrs.some(a=>a.trim()==='Max-Age=0'))jar.delete(key);else jar.set(key,val);
  }
  return {status:r.status, location:r.headers.get('location'), cookies:r.headers.getSetCookie(), data:r.headers.get('content-type')?.includes('json')?await r.json():null};
 }
 const login=(who,tab='')=>send('/api/account/login'+tab,{email:identities[who].email,password:'test-only-password'});
 const state=tab=>send('/api/state'+tab);
 try{
  assert.equal((await login('admin')).status,200);
  assert.equal((await state('?account=2')).status,401);
  const p=await send('/api/account/providers?account=2');
  assert.deepEqual(p.data,{email:true,google:true,apple:false,demo:false});
  assert.equal((await login('teacher','?account=2')).status,200);
  assert.equal((await send('/api/admin/promote',{scope:'account:'+identities.teacher.id})).status,200);
  const start=await send('/auth/google?account=3');
  const url=new URL(start.location);
  assert.equal(url.searchParams.get('redirect_to'),origin+'/auth/callback');
  assert.equal(url.searchParams.get('prompt'),'select_account');
  const expected='third_slot_code_1111111111';
  pending.set(expected,{who:'student',challenge:url.searchParams.get('code_challenge')});
  assert.equal((await send('/auth/callback?code=unrelated_code_111111111')).status,401);
  // A callback's account query is not trusted; only the PKCE-bound initiating tab is used.
  const callback=await send('/auth/callback?account=2&code='+expected);
  assert.equal(callback.status,303);assert.equal(callback.location,'/?account=3');
  assert.ok(callback.cookies.some(c=>c.startsWith('__Host-bagdar-account-3=')&&c.includes('HttpOnly')));
  assert.deepEqual(await Promise.all(['','?account=2','?account=3'].map(async q=>(await state(q)).data.role)),['admin','teacher','student']);
  assert.equal((await send('/api/admin/accounts?account=2')).status,403);
  assert.equal((await send('/api/admin/accounts?account=3')).status,403);
  assert.equal((await send('/resource/sql-left/book?account=3')).status,302);
  const verify=await send('/auth/confirm',{token_hash:'verified_hash_111111111111'},true);
  assert.equal(verify.location,'/?email=confirmed');assert.deepEqual(verify.cookies,[]);
  assert.equal((await state('')).data.role,'admin');
  assert.equal((await send('/api/logout?account=2',{})).status,200);
  assert.equal((await state('?account=2')).status,401);
  assert.equal((await state('')).data.role,'admin');
  assert.equal((await state('?account=3')).data.role,'student');
 }finally{globalThis.fetch=external;}
});

test('account-tab links and site totals render only in the real administrator dashboard',async()=>{
 const {runInNewContext}=await import('node:vm'),{client}=await import('./worker/ui.js');
 for(const role of ['student','teacher','guest-admin','signed-out','admin']){
  const s={role:role==='guest-admin'?'admin':role,real:role!=='guest-admin',name:'Test',course:[],teachers:[],visits:[],best:{},catalog:{},students:[],assignments:[],metrics:{accounts:5}};
  const root={innerHTML:'',addEventListener(){}};
  const doc={getElementById:()=>root,addEventListener(){}};
  const mock=path=>Promise.resolve(path.includes('/providers')?Response.json({email:true,google:true}):path.includes('/admin/accounts')?Response.json({accounts:[]}):role==='signed-out'?Response.json({error:'login required'},{status:401}):Response.json(s));
  runInNewContext(client,{document:doc,window:{addEventListener(){}},location:{search:''},URLSearchParams,fetch:mock});
  await new Promise(resolve=>setTimeout(resolve,10));
  assert.ok(root.innerHTML.length>200,role);
  assert.equal(root.innerHTML.includes('Бөлек кіру қойындылары'),role==='admin',role);
  assert.equal(root.innerHTML.includes('Аккаунттардың жалпы саны'),role==='admin',role);
  if(role==='admin'){assert.match(root.innerHTML,/target="_blank" rel="noopener" href="\/\?account=2"/);assert.match(root.innerHTML,/target="_blank" rel="noopener" href="\/\?account=3"/);}
 }
});

test('exam countdown and same-tab answer draft survive reload without carrying into another attempt',async()=>{
 const {runInNewContext}=await import('node:vm'),{client}=await import('./worker/ui.js');
 const s={role:'student',real:true,name:'Test',course:[],teachers:[],visits:[],best:{},catalog:{sql:{title:'SQL'}},assignments:[]};
 const data=new Map(),storage={getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)};
 const epoch=Date.now();
 let now=epoch+700000;
 let attemptId='account-three-attempt-A',serverTime=epoch;
 const expiresAt=epoch+62050;
 let posts=0;
 class FakeDate extends Date {static now(){return now;}}
 class FakeData { constructor(f){this.fields=new Map(f.answers);} get(k){return this.fields.get(k)??null;} [Symbol.iterator](){return this.fields[Symbol.iterator]();} }
 const quiz=()=>({attemptId,serverTime,expiresAt,title:'SQL',quiz:[{text:'Question',options:['A','B','C']}]});
 async function start(account){
  const handlers={},clock={textContent:''},button={disabled:false},status={textContent:''};
  const root={innerHTML:'',addEventListener(k,v){handlers[k]=v;},querySelector(sel){return {'[data-exam-clock]':clock,'[data-exam-submit]':button,'[data-exam-status]':status}[sel];}};
  const doc={getElementById:id=>id==='main'?{focus(){}}:root,addEventListener(){}};
  let tick;
  runInNewContext(client,{document:doc,window:{addEventListener(){},scrollTo(){}},location:{search:'?exam=sql&account='+account},URLSearchParams,Date:FakeDate,FormData:FakeData,sessionStorage:storage,setInterval(cb){tick=cb;return 1;},clearInterval(){},
   fetch:async(path,opts)=>path.includes('/providers')?Response.json({email:true}):path.includes('/quiz/')?opts.method==='POST'?(posts++,Response.json({score:100,pass:true,depth:'Deep'})):Response.json(quiz()):Response.json(s)});
  await new Promise(resolve=>setTimeout(resolve,8));
  const f={answers:[['q0','1']],dataset:{form:'exam'},querySelector(){return button;},querySelectorAll(){return [button];}};
  return {root,clock,button,status,tick,change:()=>handlers.change({target:{closest:()=>f}}),submit:()=>handlers.submit({preventDefault(){},target:{closest:()=>f}})};
 }
 const first=await start(3);
 assert.equal(first.clock.textContent,'01:03');
 assert.doesNotMatch(first.root.innerHTML,/value="1" name="q0" checked/);
 first.change();
 assert.equal(JSON.parse(data.get('bagdar-exam-draft:3:sql')).answers[0],'1');
 now+=1500;serverTime+=1500;
 const reload=await start(3);
 assert.equal(reload.clock.textContent,'01:01');
 assert.match(reload.root.innerHTML,/value="1" name="q0" checked/);
 assert.doesNotMatch((await start(2)).root.innerHTML,/value="1" name="q0" checked/);
 attemptId='account-three-attempt-B';
 assert.doesNotMatch((await start(3)).root.innerHTML,/value="1" name="q0" checked/);
 attemptId='account-three-attempt-A';
 await reload.submit();
 assert.equal(posts,1);
 assert.equal(data.has('bagdar-exam-draft:3:sql'),false);
 const expired=await start(3);
 now+=65000;expired.tick();
 assert.equal(expired.clock.textContent,'00:00');
 assert.equal(expired.button.disabled,true);
 assert.match(expired.status.textContent,/Уақыт аяқталды/);
 await expired.submit();
 assert.equal(posts,1);
});
