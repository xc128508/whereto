import {spawn} from 'node:child_process';
const children=[spawn(process.execPath,['--watch','server/index.mjs'],{stdio:'inherit',env:process.env}),spawn(process.execPath,['node_modules/vite/bin/vite.js','--host','127.0.0.1'],{stdio:'inherit'})];
const stop=()=>children.forEach(p=>p.kill());for(const sig of ['SIGINT','SIGTERM'])process.on(sig,()=>{stop();process.exit(0);});children.forEach(p=>p.on('exit',code=>{if(code){stop();process.exit(code);}}));
