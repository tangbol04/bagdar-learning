import {readFileSync,writeFileSync} from 'node:fs';
const names=['course','points','practice','ui','index'];
const code=names.map(name=>readFileSync(new URL('./worker/'+name+'.js',import.meta.url),'utf8').replace(/^import .*\n/gm,'').replace(/^export (const|function) /gm,'$1 ')).join('\n');
writeFileSync(new URL('./worker.mjs',import.meta.url),code);
