import {writeFileSync} from 'node:fs';
// Wrangler resolves and bundles the ESM dependencies from the entry module.
writeFileSync(new URL('./worker.mjs',import.meta.url),"export {default} from './worker/index.js';\n");
