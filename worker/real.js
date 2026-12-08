import {accountTab,accountHome} from './account-tabs.js';
const sessionName=tab=>'__Host-bagdar-account'+(tab==='1'?'':'-'+tab);
const sessionCookie=(tab,value,age)=>sessionName(tab)+'='+value+'; Path=/; Max-Age='+age+'; Secure; HttpOnly; SameSite=Lax';
const sessionSeconds=28800;
const tidy=(v,n)=>String(v??'').replace(/[\u0000-\u001f\u007f]/g,'').trim().slice(0,n);
export function realAccess(req,env,h){
 const {get,all,run,stmt,json,error,digest,body,db}=h;
 const requestTab=accountTab(new URL(req.url));
 async function readReal(tab=requestTab){
  const prefix=sessionName(tab)+'=';
  const raw=req.headers.get('cookie')?.split(';').map(x=>x.trim()).find(x=>x.startsWith(prefix))?.slice(prefix.length);
  if(!raw||!/^[a-f0-9-]{36}$/.test(raw))return null;
  const token=await digest(raw);
  const account=await get('SELECT a.* FROM real_sessions x JOIN real_accounts a ON a.scope=x.scope WHERE x.token=? AND x.expires>?',token,Date.now());
  return account?{account,token}:null;
 }
 async function start(i,{redirect=false,tab=requestTab}={}){
  if(!i||typeof i.id!=='string'||!/^[a-f0-9-]{36}$/i.test(i.id)||i.emailVerified!==true||typeof i.email!=='string'||!i.email.includes('@'))return error('Расталған электрондық пошта қажет.',403);
  const now=Date.now(),scope='account:'+i.id.toLowerCase(),email=tidy(i.email,255).toLowerCase(),name=tidy(i.name,80)||email.split('@')[0];
  const owner=String(env.BAGDAR_ADMIN_EMAIL??'').trim().toLowerCase();
  await run("INSERT INTO real_accounts (scope,email,name,role,created,last_seen) VALUES (?,?,?,'student',?,?) ON CONFLICT(scope) DO UPDATE SET email=excluded.email,last_seen=excluded.last_seen",scope,email,name,now,now);
  if(owner&&email===owner)await run("UPDATE real_accounts SET role='admin' WHERE scope=? AND NOT EXISTS (SELECT 1 FROM real_accounts WHERE role='admin')",scope);
  const old=await readReal(tab),raw=crypto.randomUUID();
  if(old)await run('DELETE FROM real_sessions WHERE token=?',old.token);
  await run('DELETE FROM real_sessions WHERE scope=? AND expires<?',scope,now);
  await run('INSERT INTO real_sessions VALUES (?,?,?)',await digest(raw),scope,now+sessionSeconds*1000);
  const cookie=sessionCookie(tab,raw,sessionSeconds);
  if(redirect)return new Response(null,{status:303,headers:{Location:accountHome(tab),'Set-Cookie':cookie,'Cache-Control':'no-store','Referrer-Policy':'no-referrer'}});
  return json({ok:true},200,{'Set-Cookie':cookie});
 }
 async function logout(real){
  await run('DELETE FROM real_sessions WHERE token=? AND scope=?',real.token,real.account.scope);
  const response=json({ok:true},200,{'Set-Cookie':sessionCookie(requestTab,'',0)});
  if(requestTab==='1')response.headers.append('Set-Cookie','bagdar=; Path=/; Max-Age=0; Secure; HttpOnly; SameSite=Strict');
  return response;
 }
 async function roster(){
  return all("SELECT scope id,name,'Ақпараттық жүйелер' area FROM real_accounts WHERE role='teacher' ORDER BY name LIMIT 500");
 }
 async function students(owner){
  const list=await all("SELECT a.scope,a.name FROM profiles p JOIN real_accounts a ON a.scope=p.scope AND a.role='student' WHERE p.teacher=? ORDER BY a.name LIMIT 60",owner);
  if(!list.length)return [];
  const marks=list.map(()=>'?').join(','),scopes=list.map(x=>x.scope);
  const [visits,attempts,pointVisits]=await Promise.all([
   all('SELECT scope,lesson,visited FROM visits WHERE scope IN ('+marks+') ORDER BY visited DESC',...scopes),
   all(`SELECT scope,lesson,score,submitted,result FROM (
    SELECT scope,lesson,score,submitted,result,ROW_NUMBER() OVER (PARTITION BY scope ORDER BY submitted DESC) AS rank
    FROM attempts WHERE teacher=? AND scope IN (`+marks+`)) WHERE rank<=30 ORDER BY submitted DESC`,owner,...scopes),
   all('SELECT scope,point,kind FROM point_visits WHERE scope IN ('+marks+')',...scopes)
  ]);
  const indexed=new Map(list.map(({scope,name})=>[scope,{scope,name,visits:[],best:{},pointVisits:[],attempts:[]}]));
  for(const {scope,...v} of visits)indexed.get(scope).visits.push(v);
  for(const {scope,...v} of pointVisits)indexed.get(scope).pointVisits.push(v);
  for(const {scope,result,...a} of attempts){const d=indexed.get(scope);d.best[a.lesson]=Math.max(d.best[a.lesson]??0,a.score);d.attempts.push({...a,depth:JSON.parse(result).depth});}
  return [...indexed.values()];
 }
 async function studentTasks(scope,teacher){
  if(!teacher)return [];
  return all(`SELECT t.*,
    CASE WHEN t.lesson='cpp' THEN EXISTS(SELECT 1 FROM cpp_submissions c WHERE c.scope=? AND c.teacher=t.teacher AND c.submitted>=t.created)
    ELSE EXISTS(SELECT 1 FROM attempts x WHERE x.scope=? AND x.teacher=t.teacher AND x.lesson=t.lesson AND x.submitted>=t.created) END AS completed
    FROM real_assignments t WHERE t.teacher=? AND (t.student IS NULL OR t.student=?) ORDER BY t.created DESC LIMIT 150`,scope,scope,teacher,scope);
 }
 function teacherTasks(owner){
  return all(`SELECT t.*,a.name AS recipient FROM real_assignments t
    LEFT JOIN real_accounts a ON a.scope=t.student
    WHERE t.teacher=? ORDER BY t.created DESC LIMIT 150`,owner);
 }
 async function assign(owner,d,lessonValid){
  const title=tidy(d.title,91),note=tidy(d.note,501),target=tidy(d.target,60)||null;
  const due=typeof d.dueAt==='number'&&Number.isSafeInteger(d.dueAt)&&d.dueAt>0?d.dueAt:null;
  if(!lessonValid||!title||title.length>90||note.length>500||d.dueAt!=null&&!due)
   return error('Тапсырма, сабақ және мерзім деректерін тексеріңіз.',400);
  if(target&&!await get("SELECT a.scope FROM profiles p JOIN real_accounts a ON a.scope=p.scope AND a.role='student' WHERE p.teacher=? AND a.scope=?",owner,target))
   return error('Бұл студент сіздің тізіміңізде жоқ.',403);
  await run('INSERT INTO real_assignments VALUES (?,?,?,?,?,?,?,?)',crypto.randomUUID(),owner,target,d.lesson,title,note,Date.now(),due);
  return json({ok:true},201);
 }
 async function metrics(){
  const [accounts,teachers,studentsCount,active,v,a,t]=await Promise.all([
   get('SELECT COUNT(*) n FROM real_accounts'),get("SELECT COUNT(*) n FROM real_accounts WHERE role='teacher'"),
   get("SELECT COUNT(*) n FROM real_accounts WHERE role='student'"),
   get("SELECT COUNT(*) n FROM profiles p JOIN real_accounts a ON a.scope=p.scope AND a.role='student'"),
   get("SELECT COUNT(*) n FROM visits x JOIN real_accounts a ON a.scope=x.scope"),
   get("SELECT COUNT(*) n, ROUND(AVG(score)) avg FROM attempts x JOIN real_accounts a ON a.scope=x.scope"),
   get('SELECT COUNT(*) n FROM real_assignments')
  ]);
  return {accounts:accounts.n,teachers:teachers.n,students:studentsCount.n,enrolled:active.n,visits:v.n,attempts:a.n,avg:a.avg,tasks:t.n};
 }
 async function adminApi(req,url,account){
  if(!url.pathname.startsWith('/api/admin/'))return null;
  if(!account||account.role!=='admin')return error('Әкімші рұқсаты қажет.',403);
  if(url.pathname==='/api/admin/accounts'&&req.method==='GET'){
   const offset=Number(url.searchParams.get('offset')||0);
   if(!Number.isSafeInteger(offset)||offset<0||offset>1000000)return error('Бет нөмірі жарамсыз.',400);
   const accounts=await all('SELECT scope,email,name,role,created,last_seen FROM real_accounts ORDER BY created DESC,scope LIMIT 31 OFFSET ?',offset);
   return json({accounts:accounts.slice(0,30),more:accounts.length>30});
  }
  if(req.method==='POST'&&['/api/admin/promote','/api/admin/demote'].includes(url.pathname)){
   const {scope}=await body();
   if(typeof scope!=='string'||!/^account:[a-f0-9-]{36}$/.test(scope))return error('Қолданушы табылмады.',400);
   const promote=url.pathname.endsWith('/promote');
   const from=promote?'student':'teacher',to=promote?'teacher':'student';
   // Both role changes are atomic; no work, grades, enrollments, or sessions are deleted.
   const [,change]=await db.batch([
    stmt("INSERT INTO role_log SELECT ?,?,?,?,? FROM real_accounts WHERE scope=? AND role=?",crypto.randomUUID(),account.scope,scope,to,Date.now(),scope,from),
    stmt("UPDATE real_accounts SET role=? WHERE scope=? AND role=?",to,scope,from)
   ]);
   return (change.meta?.changes??change.changes)===1?json({ok:true}):error('Қолданушы табылмады немесе рөл өзгермейді.',404);
  }
  return error('Әкімші беті табылмады.',404);
 }
 async function questionApi(req,url,account,lessons){
  if(!url.pathname.startsWith('/api/teacher/questions'))return null;
  if(!account||account.role!=='teacher')return error('Оқытушы рұқсаты қажет.',403);
  const owner=account.scope;
  if(url.pathname==='/api/teacher/questions'&&req.method==='GET'){
   const rows=await all('SELECT id,lesson,text,level FROM teacher_questions WHERE teacher=? AND archived=0 ORDER BY created DESC LIMIT 150',owner);
   return json({questions:rows});
  }
  if(url.pathname==='/api/teacher/questions/archive'&&req.method==='POST'){
   const {id}=await body();
   if(typeof id!=='string'||!/^[a-f0-9-]{36}$/.test(id))return error('Сұрақ табылмады.',400);
   const r=await run('UPDATE teacher_questions SET archived=1 WHERE id=? AND teacher=? AND archived=0',id,owner);
   return (r.meta?.changes??r.changes)?json({ok:true}):error('Сұрақ табылмады.',404);
  }
  if(url.pathname==='/api/teacher/questions'&&req.method==='POST'){
   const d=await body(),text=tidy(d.text,501),why=tidy(d.why,501),level=tidy(d.level,20);
   const options=Array.isArray(d.options)?d.options.map(o=>tidy(o,201)):[];
   if(typeof d.lesson!=='string'||!Object.hasOwn(lessons,d.lesson)||!text||text.length>500||!why||why.length>500||options.length!==3||options.some(o=>!o||o.length>200)||new Set(options.map(x=>x.toLowerCase())).size!==3||!Number.isInteger(d.correct)||d.correct<0||d.correct>2||!['Түсіну','Қолдану','Талдау'].includes(level))return error('Сұрақ пен үш түрлі жауапты толтырыңыз.',400);
   if((await get('SELECT COUNT(*) n FROM teacher_questions WHERE teacher=? AND lesson=? AND archived=0',owner,d.lesson)).n>=30)return error('Бір сабаққа 30 белсенді сұраққа дейін.',409);
   await run('INSERT INTO teacher_questions VALUES (?,?,?,?,?,?,?,?,0,?)',crypto.randomUUID(),owner,d.lesson,text,JSON.stringify(options),d.correct,why,level,Date.now());
   return json({ok:true},201);
  }
  return error('Бет табылмады.',404);
 }
 return {readReal,start,logout,roster,students,studentTasks,teacherTasks,assign,metrics,adminApi,questionApi};
}
