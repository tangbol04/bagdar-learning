export const exercise={
 title:'Үш санның ең үлкені', level:'I деңгей · C++ негіздері',
 prompt:'a, b, c бүтін сандарының ең үлкенін қайтарыңыз. Енгізу мен шығару жазудың қажеті жоқ: тек maximum функциясын толтырыңыз.',
 starter:'int maximum(int a, int b, int c) {\n    // Шешіміңізді осы жерге жазыңыз.\n    return 0;\n}',
 samples:[[1,9,4],[5,5,5],[-4,-8,-2]],
 rubric:'Дұрыстық — тест нәтижесі; шешімді түсіндіру — оқытушының пікірі. Қорытынды бағаны оқытушы қояды.'
};
const hidden=[[10,4,7],[1,2,3],[-1,-7,-2],[-8,-1,-7],[4,11,11],[0,0,-9],[-6,0,0],[-1000,1000,999],[-200,-999,-500]];
class CodeIssue extends Error{}
function issue(msg){throw new CodeIssue(msg)}
function parse(code){
 if(typeof code!=='string'||!code.trim()||code.length>3000)issue('Код бос болмауы және 3000 таңбадан аспауы тиіс.');
 const clean=code.replace(/\/\/[^\n]*|\/\*[\s\S]*?\*\//g,' ');
 const re=/\s+|\d+|[A-Za-z_][A-Za-z0-9_]*|\+\+|--|==|!=|<=|>=|&&|\|\||[(){};=,?:+*/%<>!-]/gy;
 const t=[];let i=0;
 while(i<clean.length){re.lastIndex=i;const m=re.exec(clean);if(!m)issue('Бұл таңбаға рұқсат жоқ. Тек maximum функциясын жазыңыз.');i=re.lastIndex;if(!/^\s/.test(m[0]))t.push(m[0]);}
 if(t.length>280)issue('Бұл жаттығу үшін код тым күрделі.');
 let cursor=0,depth=0;
 const peek=()=>t[cursor], take=()=>t[cursor++];
 const eat=x=>peek()===x?(take(),true):false;
 const need=x=>{if(!eat(x))issue('Күтілген белгі: '+x+'.')};
 const nest=fn=>{if(++depth>30)issue('Өрнек тым күрделі.');try{return fn()}finally{depth--}};
 const keywords=new Set(['int','if','else','return','true','false','bool','while','for','break','switch','void','class','struct','auto','new','delete','using','include','const','long','short','unsigned','signed','char','double','float','do','continue','throw','try','catch','case','default','static','inline','namespace','goto','sizeof','and','or','not','nullptr']);
 const vars=new Set(['a','b','c']);
 const identifier=x=>/^[a-z][a-zA-Z0-9_]{0,19}$/.test(x??'')&&!keywords.has(x);
 const priorities={'||':1,'&&':2,'==':3,'!=':3,'<':4,'>':4,'<=':4,'>=':4,'+':5,'-':5,'*':6,'/':6,'%':6};
 function atom(){return nest(()=>{
  if(eat('(')){const x=expr();need(')');return x;}
  if(['-','+','!'].includes(peek()))return ['un',take(),atom()];
  const x=take();
  if(x==='true'||x==='false')return ['n',x==='true'?1:0];
  if(/^\d+$/.test(x??'')){if(!/^(?:0|[1-9]\d{0,8})$/.test(x))issue('Бүтін санды ондық түрде жазыңыз.');return ['n',Number(x)]}
  if(vars.has(x))return ['v',x];
  issue('Белгісіз өрнек немесе айнымалы: '+(x??'код соңы')+'.');
 })}
 function binary(min){return nest(()=>{let left=atom();while(Object.hasOwn(priorities,peek())&&priorities[peek()]>=min){const op=take();left=['bin',op,left,binary(priorities[op]+1)]}return left;})}
 function expr(){return nest(()=>{const p=binary(1);if(!eat('?'))return p;const a=expr();need(':');return ['tern',p,a,expr()]})}
 function block(){need('{');const old=[...vars],items=[];while(peek()&&peek()!=='}')items.push(stmt());need('}');vars.clear();old.forEach(x=>vars.add(x));return ['block',items];}
 function branch(){
  const old=[...vars];
  const node=stmt();
  vars.clear();old.forEach(x=>vars.add(x));
  return ['scope',node];
 }
 function stmt(){return nest(()=>{
  if(peek()==='{')return block();
  if(eat('return')){const v=expr();need(';');return ['ret',v];}
  if(eat('if')){need('(');const v=expr();need(')');const a=branch();return ['if',v,a,eat('else')?branch():null];}
  if(eat('int')){const x=take();if(!identifier(x)||vars.has(x))issue('Жаңа айнымалының атауы жарамсыз немесе қайталанған.');need('=');const v=expr();need(';');vars.add(x);return ['let',x,v];}
  const x=take();if(!vars.has(x))issue('Қолданылатын құрылымдар: int, if, else, return және бүтін өрнектер.');need('=');const v=expr();need(';');return ['set',x,v];
 })}
 for(const x of ['int','maximum','(','int','a',',','int','b',',','int','c',')'])need(x);
 const tree=block();if(peek())issue('maximum функциясынан кейін қосымша код болмауы тиіс.');
 function always(n){return n[0]==='ret'||(n[0]==='scope'&&always(n[1]))||(n[0]==='block'&&n[1].some(always))||(n[0]==='if'&&n[3]&&always(n[2])&&always(n[3]))}
 if(!always(tree))issue('Әр орындау жолы бүтін нәтиже қайтаруы тиіс.');
 return tree;
}
function runTree(tree,values){
 const frame=Object.assign(Object.create(null),{a:values[0],b:values[1],c:values[2]});
 const bounded=n=>{if(!Number.isSafeInteger(n)||n>2147483647||n< -2147483648)issue('int мәнінің шегінен шықты.');return n};
 function calc(n){
  const [k,o,x,y]=n;
  if(k==='n')return o;if(k==='v')return frame[o];if(k==='tern')return calc(o)?calc(x):calc(y);
  if(k==='un'){const a=calc(x);return o==='!'?Number(!a):bounded(o==='-'?-a:a)}
  const a=calc(x);if(o==='&&')return Number(Boolean(a)&&Boolean(calc(y)));if(o==='||')return Number(Boolean(a)||Boolean(calc(y)));const b=calc(y);
  switch(o){case '+':return bounded(a+b);case '-':return bounded(a-b);case '*':return bounded(a*b);case '/': if(!b)issue('Нөлге бөлуге болмайды.');return bounded(Math.trunc(a/b));case '%':if(!b)issue('Нөлге бөлуге болмайды.');return bounded(a%b);case '==':return Number(a===b);case '!=':return Number(a!==b);case '<':return Number(a<b);case '>':return Number(a>b);case '<=':return Number(a<=b);case '>=':return Number(a>=b);}
 }
 function scoped(work){const keys=Object.keys(frame);try{return work()}finally{for(const k of Object.keys(frame))if(!keys.includes(k))delete frame[k]}}
 function stmt(n){const [k,a,b,c]=n;if(k==='scope')return scoped(()=>stmt(a));if(k==='block')return scoped(()=>{for(const x of a){const r=stmt(x);if(r!==undefined)return r}});if(k==='ret')return bounded(calc(a));if(k==='if'){const x=calc(a)?b:c;return x?stmt(x):undefined};if(k==='let'||k==='set')frame[a]=bounded(calc(b));}
 return stmt(tree);
}
export function gradeCpp(source,final=false){
 let tree;try{tree=parse(source)}catch(e){if(!(e instanceof CodeIssue))throw e;return {valid:false,error:e.message,passed:0,total:0,score:null,tests:[]}}
 const tests=[...exercise.samples,...(final?hidden:[])].map((args,i)=>{
  const expected=Math.max(...args);let actual=null,error=null;
  try{actual=runTree(tree,args)}catch(e){if(!(e instanceof CodeIssue))throw e;error=e.message}
  const good=!error&&actual===expected;return {visible:i<exercise.samples.length,args,expected,actual,error,ok:good};
 });
 const passed=tests.filter(t=>t.ok).length;
 return {valid:true,passed,total:tests.length,score:Math.round(100*passed/tests.length),
 tests:tests.filter(t=>t.visible).map(({visible,...t})=>t),
 feedback:passed===tests.length?'Барлық тест өтті. Енді шешіміңізді түсіндіріңіз.':'Ең үлкен сан үшін бірінші, екінші және үшінші орындарды, сондай-ақ тең және теріс мәндерді тексеріңіз.'};
}
