const randomIndex=n=>crypto.getRandomValues(new Uint32Array(1))[0]%n;
function shuffled(arr){
 const a=[...arr];
 for(let i=a.length-1;i>0;i--){const j=randomIndex(i+1);[a[i],a[j]]=[a[j],a[i]]}
 return a;
}
const labelsByDepth=['Түсіну','Қолдану','Талдау'];
export function examCatalog(lessons,extras){
 const questions={};
 for(const [id,l] of Object.entries(lessons)){
  const list=[...l.quiz,...(extras[id]??[])];
  questions[id]=list.map((q,i)=>({...q,label:q.label||labelsByDepth[i===0?0:i===1||i===3?1:2],weight:i===0?1:i===1||i===3?2:3}));
 }
 return questions;
}
export async function formalExam(req,id,teacher,owner,questions,lessons,h){
 const {get,run,stmt,body,db,json,error}=h;
 const isFinal=id==='final',now=Date.now();
 const title=isFinal?'Қорытынды емтихан':lessons[id].title;
 const current=()=>get('SELECT * FROM exam_sessions WHERE scope=? AND lesson=?',owner,id);
 async function bankLayout(){
  const keys=isFinal?Object.keys(questions):[id], selected=[], levels={'Түсіну':1,'Қолдану':2,'Талдау':3};
  const custom=teacher?await h.all('SELECT lesson,text,options,correct,why,level FROM teacher_questions WHERE teacher=? AND archived=0 ORDER BY created DESC LIMIT 360',teacher):[];
  for(const key of keys){
   const customFor=custom.filter(x=>x.lesson===key).map(x=>({...x,options:JSON.parse(x.options),label:x.level,weight:levels[x.level]||1,private:true}));
   const bank=customFor.length>=3?customFor:questions[key];
   const chosen=isFinal?(customFor.length>=3?shuffled(bank).slice(0,1):[bank[1+randomIndex(bank.length-1)]]):shuffled(bank).slice(0,6);
   for(const q of chosen){
    const order=shuffled(q.options.map((_,i)=>i));
    selected.push({lesson:key,text:q.text,label:q.label,weight:q.weight,private:!!q.private,why:q.why,options:order.map(k=>q.options[k]),correct:order.indexOf(Number(q.correct))});
   }
  }
  return shuffled(selected);
 }
 function renderQuiz(row){
  return json({title,attemptId:row.id,expiresAt:row.expires,serverTime:Date.now(),
   quiz:JSON.parse(row.layout).map(({text,label,options})=>({text,label,options}))});
 }
 if(req.method==='GET'){
  const old=await current();
  if(teacher&&await get("SELECT id FROM attempts WHERE scope=? AND teacher=? AND lesson=? AND json_extract(result,'$.closed')=1 LIMIT 1",owner,teacher,id))return error('Оқытушының жабық емтиханы бұрын тапсырылды.',409);
  if(old&&old.expires>now&&old.submitted==null&&old.teacher===teacher)return renderQuiz(old);
  const duration=isFinal?30:12;
  await run(`INSERT INTO exam_sessions (id,scope,lesson,teacher,layout,started,expires,submitted) VALUES (?,?,?,?,?,?,?,NULL)
   ON CONFLICT(scope,lesson) DO UPDATE SET id=excluded.id,teacher=excluded.teacher,layout=excluded.layout,started=excluded.started,expires=excluded.expires,submitted=NULL
   WHERE exam_sessions.expires<=? OR exam_sessions.submitted IS NOT NULL OR exam_sessions.teacher IS NOT excluded.teacher`,crypto.randomUUID(),owner,id,teacher,JSON.stringify(await bankLayout()),now,now+duration*60000,now);
  return renderQuiz(await current());
 }
 const d=await body();
 if(typeof d.attemptId!=='string'||!/^[a-f0-9-]{36}$/.test(d.attemptId))return error('Емтиханды қайта ашыңыз.',400);
 const fullId=owner+':'+d.attemptId, saved=await get('SELECT lesson,result FROM attempts WHERE id=? AND scope=?',fullId,owner);
 if(saved)return saved.lesson===id?json(JSON.parse(saved.result)):error('Бұл басқа емтиханның жауабы.',409);
 const cur=await current();
 if(!cur||cur.id!==d.attemptId||cur.teacher!==teacher)return error('Бұл емтихан сессиясы жарамсыз.',409);
 if(cur.expires<=now||cur.submitted!=null)return error('Уақыт аяқталды. Емтиханды қайта бастаңыз.',409);
 const layout=JSON.parse(cur.layout);
 if(!Array.isArray(d.answers)||d.answers.length!==layout.length||!d.answers.every((x,i)=>Number.isInteger(x)&&x>=0&&x<layout[i].options.length))
  return error('Барлық сұраққа жауап беріңіз.',400);
 let possible=0,actual=0;const topics={};
 const reviews=layout.map((q,i)=>{
  const selected=d.answers[i],expected=q.correct,correct=selected===expected;
  possible+=q.weight;actual+=correct?q.weight:0;
  const score=topics[q.lesson]||={title:lessons[q.lesson].title,correct:0,total:0};score.total++;score.correct+=Number(correct);
  return {text:q.text,selected:q.options[selected],answer:q.options[expected],correct,why:q.why,label:q.label,private:q.private};
 });
 const score=Math.round(100*actual/possible),depth=score>=80?'Терең':score>=50?'Қолдану':'Бастапқы';
 const closed=reviews.some(x=>x.private),result={score,depth,closed,reviews:reviews.filter(x=>!x.private).map(({private:_,...q})=>q),topics:Object.values(topics),correct:reviews.filter(x=>x.correct).length,total:reviews.length,pass:score>=70};
 await db.batch([
  stmt('INSERT OR IGNORE INTO attempts VALUES (?,?,?,?,?,?,?)',fullId,owner,id,teacher,score,JSON.stringify(result),now),
  stmt('UPDATE exam_sessions SET submitted=? WHERE id=? AND scope=?',now,d.attemptId,owner)
 ]);
 const row=await get('SELECT result FROM attempts WHERE id=? AND scope=?',fullId,owner);
 return json(JSON.parse(row.result));
}
