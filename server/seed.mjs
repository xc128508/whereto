import {Store} from './store.mjs';
const db=new Store(process.env.DB_PATH||'.data/whereto.sqlite',{demo:process.env.DEMO_MODE!=='false'});
console.log(`Database ready: ${db.all().length} candidates. Demo: ${db.demo}. Existing data is preserved.`);db.close();
