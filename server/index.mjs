import {createApp} from './app.mjs';
const app=createApp();const port=Number(process.env.PORT||3001),host=process.env.HOST||'127.0.0.1';
const server=app.listen(port,host,()=>console.log(`WhereTo API and built website: http://${host}:${port}`));
function close(){server.close(()=>{app.locals.store.close();process.exit(0);});}
process.on('SIGINT',close);process.on('SIGTERM',close);
