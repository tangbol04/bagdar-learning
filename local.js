import {DatabaseSync} from 'node:sqlite';
import {createServer} from 'node:http';
import {readFileSync} from 'node:fs';
import app from './worker/index.js';
export function database(path=':memory:'){
 const db=new DatabaseSync(path);
 for(const f of ['0000_bagdar.sql','0001_cpp.sql','0002_point_visits.sql','0003_accounts.sql','0004_exam_sessions.sql','0005_teacher_questions.sql'])db.exec(readFileSync(new URL('./drizzle/'+f,import.meta.url),'utf8'));
 return {async batch(stmts){db.exec('BEGIN');try{const out=[];for(const stmt of stmts)out.push(stmt.localRun());db.exec('COMMIT');return out}catch(e){db.exec('ROLLBACK');throw e}},prepare(sql){return {bind(...args){const st=db.prepare(sql);return {first:async()=>st.get(...args)||null,all:async()=>({results:st.all(...args)}),run:async()=>st.run(...args),localRun:()=>st.run(...args)};}};}};
}
if(process.argv[1]&&import.meta.url===new URL(process.argv[1],'file:').href){
 const env={DB:database(process.env.BAGDAR_DB||'.bagdar.sqlite'),LOCAL_DEMO:true};
 const arg=(k)=>{const i=process.argv.indexOf(k);return i<0?null:process.argv[i+1]};
 const port=Number(arg('--port')||process.env.PORT||5173);
 createServer(async (req,res)=>{
  try{const chunks=[];let size=0;for await(const chunk of req){size+=chunk.length;if(size>16000){res.writeHead(413);res.end();return}chunks.push(chunk)}
  const r=new Request('http://'+req.headers.host+req.url,{method:req.method,headers:req.headers,...(req.method==='POST'?{body:Buffer.concat(chunks)}:{})});
  const out=await app.fetch(r,env);const oh=Object.fromEntries(out.headers);const cookies=out.headers.getSetCookie();if(cookies.length)oh['set-cookie']=cookies;res.writeHead(out.status,oh);res.end(Buffer.from(await out.arrayBuffer()));}
  catch{res.writeHead(400);res.end();}
 }).listen(port,arg('--host')||process.env.HOST||'127.0.0.1',()=>console.log('Bagdar ready on '+port));
}
