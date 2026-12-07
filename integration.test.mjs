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
