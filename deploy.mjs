import {spawnSync} from 'node:child_process';
import {existsSync,readFileSync,writeFileSync} from 'node:fs';

if(Number(process.versions.node.split('.')[0])<22){
 console.error('需要 Node.js 22 或更新的版本。请先更新 Node.js 后重试。');
 process.exit(1);
}
const name='bagdar-learning-demo';
const config='wrangler.json';
const base={name,main:'worker.mjs',compatibility_date:'2025-07-01',workers_dev:true,preview_urls:false};
function run(args,{capture=false}={}){
 const r=spawnSync('npx',['--yes','wrangler',...args],{
  env:{...process.env,WRANGLER_SEND_METRICS:'false'},
  encoding:'utf8',stdio:capture?['ignore','pipe','inherit']:'inherit'
 });
 if(r.error)throw r.error;
 if(r.status!==0)throw new Error('Wrangler 未能完成：'+args.join(' '));
 return r.stdout;
}
const save=o=>writeFileSync(config,JSON.stringify(o,null,2)+'\n',{mode:0o600});
try {
 await import('./build.mjs');
 if(!existsSync(config))save(base);
 const ch=JSON.parse(readFileSync(config,'utf8'));
 if(ch.name!==name||ch.main!==base.main)throw new Error('当前目录的 wrangler.json 不是本项目配置，已停止。');
 function databases(){
  const v=JSON.parse(run(['d1','list','--json'],{capture:true}));
  return Array.isArray(v)?v:Array.isArray(v.result)?v.result:[];
 }
 console.log('验证 Cloudflare 登录并查找独立演示数据库…');
 let rows=databases(), db=rows.find(row=>row.name===name);
 if(!db){
  run(['d1','create',name,'--update-config=false']);
  rows=databases();db=rows.find(row=>row.name===name);
 }
 const uuid=db?.uuid||db?.id;
 if(typeof uuid!=='string'||!/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(uuid))
  throw new Error('没有读到新数据库的 ID，没有继续发布。');
 save({...base,d1_databases:[{binding:'DB',database_name:name,database_id:uuid,migrations_dir:'drizzle'}]});
 console.log('初始化新演示数据库，不会搬运旧站的记录。');
 run(['d1','migrations','apply','DB','--remote']);
 console.log('部署公开演示站。如果询问 workers.dev，请选择设置免费的账号子域名。');
 run(['deploy']);
 console.log('请把终端显示的 .workers.dev 网址发给阿里检查即可。不要发密码、令牌或验证码。');
}catch(e){console.error(e.message);process.exitCode=1;}
