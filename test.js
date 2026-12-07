import assert from 'node:assert/strict';
import app from './worker/index.js';
import {database} from './local.js';
import {client} from './worker/ui.js';
import {course,lessons} from './worker/course.js';
new Function(client);
const db=database(), env={DB:db,BAGDAR_ALLOW_DEMO:'true'};
const site='https://test.example', owner='demo-owner';
async function req(path,{method='GET',data,cookie,identity=owner,header={}}={}){
 const r=new Request(site+path,{method,headers:{...(identity?{'oai-authenticated-user-id':identity}:{}),...(cookie?{Cookie:cookie}:{}),...header},...(data!==undefined?{body:JSON.stringify(data)}:{})});
 return app.fetch(r, identity===owner ? {...env,LOCAL_DEMO:true} : env);
}
async function call(path,{data,...opt}={}){
 const r=await req('/api/'+path,{method:data!==undefined?'POST':'GET',data,...opt});
 const j=await r.json();return [r.status,j,r.headers];
}
async function login(user){const [code,,h]=await call('login',{data:{user,password:'Bagdar-2026'}});assert.equal(code,200);assert.match(h.get('set-cookie'),/HttpOnly; SameSite=Strict/);return h.get('set-cookie').split(';')[0]}
assert.equal((await req('/',{identity:null})).status,200);
assert.equal((await call('state',{identity:null}))[0],401);
assert.equal((await req('/')).status,200);
assert.equal((await call('login',{data:{user:'student',password:'bad'}}))[0],401);
assert.equal((await call('login',{data:{user:'toString',password:'bad'}}))[0],401);
assert.equal((await call('state'))[0],401);
assert.equal(course.flatMap(x=>x.groups.flatMap(y=>y.ids)).length,8);
const student=await login('student');
assert.equal((await call('state',{cookie:student,identity:'other'}))[0],401);
assert.equal((await call('quiz/sql',{cookie:student}))[0],403);
assert.equal((await call('enroll',{cookie:student,data:{major:'is',teacher:'aida'},header:{origin:'https://outside.example'}}))[0],403);
assert.equal((await call('enroll',{cookie:student,data:{major:'is',teacher:'aida'}}))[0],200);
for(let n=0;n<2;n++){const jump=await req('/go/sql',{cookie:student}); assert.equal(jump.status,302);assert.match(jump.headers.get('location'),/^https:\/\/www.postgresql.org/);}
let [,state]=await call('state',{cookie:student});assert.equal(state.visits.length,1);assert.equal(state.attempts.length,0);assert.equal(state.teacher,'aida');assert.doesNotMatch(JSON.stringify(state),/"correct"/);
for(const [id,lesson] of Object.entries(lessons)){
 const [code,q]=await call('quiz/'+id,{cookie:student});assert.equal(code,200);assert.equal(q.quiz.length,3);assert.doesNotMatch(JSON.stringify(q),/"correct"|"why"/);
 assert.equal((await call('quiz/'+id,{cookie:student,data:{attemptId:q.attemptId,answers:[1,2]}}))[0],400);
 const answers=lesson.quiz.map(a=>Number(a.correct));
 const [,result]=await call('quiz/'+id,{cookie:student,data:{attemptId:q.attemptId,answers}});
 assert.equal(result.score,100);assert.equal(result.depth,'Терең');
 const replay=await call('quiz/'+id,{cookie:student,data:{attemptId:q.attemptId,answers:answers.map(a=>(a+1)%3)}});
 assert.equal(replay[1].score,100);
}
const [,retry]=await call('quiz/sql',{cookie:student});const [,some]=await call('quiz/sql',{cookie:student,data:{attemptId:retry.attemptId,answers:[1,1,0]}});assert.equal(some.score,20);
[,state]=await call('state',{cookie:student});assert.equal(state.attempts.length,9);assert.equal(state.best.sql,100);
assert.equal((await call('tasks',{cookie:student,data:{title:'invalid'}}))[0],403);
const aida=await login('aida'), dan=await login('dan'), admin=await login('admin');
assert.equal((await call('state',{cookie:dan}))[1].student,null);assert.equal((await call('state',{cookie:aida}))[1].student.attempts.length,9);
assert.equal((await call('tasks',{cookie:aida,data:{title:'JOIN жаттығуы',lesson:'sql',note:'LEFT JOIN жазыңыз.'}}))[0],201);
assert.equal((await call('state',{cookie:student}))[1].assignments[0].title,'JOIN жаттығуы');assert.equal((await call('state',{cookie:dan}))[1].assignments.length,0);
const metrics=(await call('state',{cookie:admin}))[1].metrics;assert.deepEqual(metrics,{visits:1,attempts:9,avg:91,tasks:1,enrolled:1});
assert.equal((await call('quiz/sql',{cookie:admin}))[0],403);
assert.equal((await call('logout',{cookie:student,data:{}}))[0],200);
assert.equal((await call('state',{cookie:student}))[0],401);
const student2=await login('student');assert.equal((await call('state',{cookie:student2}))[1].attempts.length,9);
console.log('PASS: private boundary, login & role isolation, enrollment, deduplicated external progress, eight quizzes, weighted scoring, saved result, teacher assignment, administrative statistics, logout.');
const work='int maximum(int a, int b, int c) { int m=a; if(b>m) m=b; if(c>m) m=c; return m; }';
const templ='int maximum(int a, int b, int c) { return c; }';
assert.equal((await call('tasks',{cookie:aida,data:{lesson:'cpp',title:'C++ практика',note:'Өзіңіз жазыңыз'}}))[0],201);
assert.equal((await call('state',{cookie:student2}))[1].assignments.some(x=>x.lesson==='cpp'),true);
assert.equal((await call('cpp',{cookie:student2}))[1].exercise.title,'Үш санның ең үлкені');
let [,wrong]=await call('cpp/run',{cookie:student2,data:{code:templ}});assert.equal(wrong.passed,2);
let [,invalid]=await call('cpp/run',{cookie:student2,data:{code:'int maximum(int a, int b, int c) { return x; }'}});assert.equal(invalid.valid,false);
assert.equal((await call('cpp/submit',{cookie:student2,data:{code:work,explanation:'  '}}))[0],400);
let [submissionCode,submission]=await call('cpp/submit',{cookie:student2,data:{code:work,explanation:'Екі рет салыстырып, максимумды қайтардым.'}});
assert.equal(submissionCode,201);assert.equal(submission.report.passed,12);assert.equal(submission.report.total,12);assert.equal(submission.report.tests.length,3);
assert.equal((await call('cpp',{cookie:student2}))[1].submissions[0].final_score,null);
assert.equal((await call('cpp',{cookie:dan}))[1].trace.length,0);
assert.equal((await call('cpp',{cookie:aida}))[1].trace.length,3);
const review={id:submission.id,score:95,comment:'Түсіндірме дұрыс.'};
assert.equal((await call('cpp/review',{cookie:dan,data:review}))[0],403);
assert.equal((await call('cpp/review',{cookie:student2,data:review}))[0],403);
assert.equal((await call('cpp/review',{cookie:aida,data:review}))[0],200);
assert.equal((await call('cpp/review',{cookie:aida,data:review}))[0],409);
assert.equal((await call('cpp',{cookie:student2}))[1].submissions[0].final_score,95);
assert.deepEqual((await call('cpp',{cookie:admin}))[1],{sent:1,reviewed:1});
let [,nested]=await call('cpp/run',{cookie:student2,data:{code:'int maximum(int a,int b,int c) { if (a>=b && a>=c) { return a; } else if (b>=c) return b; else return c; }'}});assert.equal(nested.score,100);
let [,expr]=await call('cpp/run',{cookie:student2,data:{code:'int maximum(int a,int b,int c) { return a>=b ? (a>=c ? a:c) : (b>=c ? b:c); }'}});assert.equal(expr.score,100);
console.log('PASS: C++ assignment, public tests, invalid source, hidden tests, saved snapshots, assigned teacher review, final student grade, administrator aggregates.');
let freshVisiting=(await call('state',{cookie:student2}))[1];
assert.equal(freshVisiting.visits.length,1);
const urls=new Set();
for(const [id,record] of Object.entries(lessons)){
 assert.ok(record.intro.length>60&&record.example.length>28&&record.practice.length>25);
 const r=await req('/go/'+id,{cookie:student2});assert.equal(r.status,302);assert.equal(r.headers.get('location'),record.url);assert.equal(new URL(record.url).protocol,'https:');urls.add(record.url);
 assert.equal((await req('/go/'+id,{cookie:student2})).status,302);
}
freshVisiting=(await call('state',{cookie:student2}))[1];
assert.equal(urls.size,8);assert.equal(freshVisiting.visits.length,8);assert.equal(freshVisiting.attempts.length,9);
assert.equal((await req('/go/sql',{cookie:aida})).status,403);
console.log('PASS: all eight lesson and resource records, 8 distinct URLs, unique progress on repeat visits, quiz history preserved.');

const {studyPoints,pointKinds}=await import('./worker/points.js');
const points=Object.values(studyPoints).flat();
assert.equal(points.length,16);
assert.equal(new Set(points.map(p=>p.id)).size,16);
for(const p of points){
 assert.ok(p.summary.length>45&&p.example.length>28&&p.prompt.length>25);
 for(const k of pointKinds){
  const u=p.resources[k].url;
  const target='/resource/'+p.id+'/'+k;
  assert.equal(new URL(u).protocol,'https:');
  const link=await req(target,{cookie:student2});
  assert.equal(link.status,302);assert.equal(link.headers.get('location'),u);
  assert.equal((await req(target,{cookie:student2})).status,302);
 }
}
const [,afterPoints]=await call('state',{cookie:student2});
assert.equal(afterPoints.pointVisits.length,48);
assert.equal(afterPoints.visits.length,8);
assert.equal(afterPoints.attempts.length,9);
assert.equal(afterPoints.catalog.sql.points.length,2);
assert.equal((await req('/resource/sql-left/video',{cookie:aida})).status,403);
assert.equal((await req('/resource/sql-left/book',{cookie:student2,identity:'different-owner'})).status,401);
assert.equal((await req('/resource/sql-left/other',{cookie:student2})).status,404);
console.log('PASS: 16 study points and 48 protected resource routes, stable deduplicated progress and preserved grades.');

async function guestSignIn(user, prior=''){
 const [code,,h]=await call('login',{identity:null,cookie:prior,data:{user,password:'Bagdar-2026'}});
 assert.equal(code,200);
 return h.getSetCookie();
}
const anon1=await guestSignIn('student');
const anon2=await guestSignIn('student');
assert.equal(anon1.length,2);assert.equal(anon2.length,2);
assert.match(anon1[1],/__Host-bagdar-guest=.*Path=\/; HttpOnly; SameSite=Lax; .*; Secure/);
const cookies1=anon1.map(c=>c.split(';')[0]),cookies2=anon2.map(c=>c.split(';')[0]);
assert.notEqual(cookies1[1],cookies2[1]);
const jar1=cookies1.join('; '),jar2=cookies2.join('; ');
assert.equal((await call('state',{identity:null,cookie:jar1}))[1].guest,true);
assert.equal((await call('state',{identity:null,cookie:jar1}))[1].teacher,null);
assert.equal((await call('state',{identity:null,cookie:cookies1[0]+'; '+cookies2[1]}))[0],401);
assert.equal((await call('state',{identity:null,cookie:student2+'; '+cookies2[1]}))[0],401);
assert.equal((await call('state',{identity:owner,cookie:jar1}))[0],401);
assert.equal((await call('enroll',{identity:null,cookie:jar1,data:{major:'is',teacher:'aida'}}))[0],200);
assert.equal((await req('/resource/sql-left/wiki',{identity:null,cookie:jar1})).status,302);
assert.equal((await call('state',{identity:null,cookie:jar1}))[1].pointVisits.length,1);
assert.equal((await call('state',{identity:null,cookie:jar2}))[1].pointVisits.length,0);
assert.equal((await call('state',{identity:owner,cookie:student2}))[1].pointVisits.length,48);
assert.equal((await call('logout',{identity:null,cookie:jar1,data:{}}))[0],200);
const anonTeacher=await guestSignIn('aida',cookies1[1]);
assert.equal(anonTeacher.length,1);assert.equal((await call('state',{identity:null,cookie:anonTeacher[0].split(';')[0]+'; '+cookies1[1]}))[1].student.visits.length,1);
const noindex=await req('/',{identity:null});assert.equal(noindex.headers.get('x-robots-tag'),'noindex');assert.match(await noindex.text(),/name="robots" content="noindex"/);
console.log('PASS: guest access; separate visitors and owner records; guest role switching; noindex.');
