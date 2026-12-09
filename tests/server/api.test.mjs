import test from 'node:test';
import assert from 'node:assert/strict';
import {createApp} from '../../server/app.mjs';
import {Store} from '../../server/store.mjs';
test('HTTP guest ownership, server judging, parallel completion idempotency, notes and reset',async t=>{
 const store=new Store();const app=createApp({store,secure:false,staticDir:'/does-not-exist'});const server=app.listen(0,'127.0.0.1');await new Promise(r=>server.once('listening',r));t.after(()=>new Promise(r=>server.close(()=>{store.close();r();})));const root='http://127.0.0.1:'+server.address().port;
 async function request(path,{method='GET',body,cookie,origin}={}){const response=await fetch(root+'/api'+path,{method,headers:{...(body?{'Content-Type':'application/json'}:{}),...(cookie?{Cookie:cookie}:{}),...(origin?{Origin:origin}:{})},body:body?JSON.stringify(body):undefined});return {status:response.status,data:await response.json(),cookie:response.headers.get('set-cookie')?.split(';')[0]};}
 const guest=await request('/guests',{method:'POST',body:{name:'QA Explorer',avatar:1,xp:9999}});assert.equal(guest.status,201);assert.equal(guest.data.xp,0);const id=guest.data.guestId,cookie=guest.cookie,base='/guests/'+id;
 assert.equal((await request(base)).status,401);const other=await request('/guests',{method:'POST',body:{name:'Another'}});assert.equal((await request(base,{cookie:other.cookie})).status,401);
 const catalog=await request('/activities');assert.equal(catalog.data.items.length,20);assert.ok(catalog.data.items.filter(a=>a.quest).every(a=>!('answer' in a.quest)&&!('accepted' in a.quest)));
 assert.equal((await request(base+'/reset',{method:'POST',body:{confirm:true},cookie,origin:'https://other.example'})).status,403);
 assert.equal((await request(base+'/session/start',{method:'POST',body:{activityId:'CD-004'},cookie})).status,200);
 assert.equal((await request(base+'/session/start',{method:'POST',body:{activityId:'LI-001'},cookie})).status,409);
 let snapshot=(await request(base,{cookie})).data;const runId=snapshot.active.id;
 assert.equal((await request(base+'/activities/CD-004/complete',{method:'POST',body:{runId,solved:true,xp:9999},cookie})).status,409);
 assert.equal((await request(base+'/session/answer',{method:'POST',body:{answer:'A'},cookie})).data.correct,false);
 assert.equal((await request(base+'/session/answer',{method:'POST',body:{answer:'C'},cookie})).data.correct,true);
 const results=await Promise.all(Array.from({length:5},()=>request(base+'/activities/CD-004/complete',{method:'POST',body:{runId},cookie})));assert.ok(results.every(r=>r.status===200));snapshot=(await request(base,{cookie})).data;assert.equal(snapshot.records.length,1);assert.equal(snapshot.xp,30);
 assert.equal((await request(base+'/journal/'+runId,{method:'PATCH',body:{note:'Saved from HTTP'},cookie})).data.records[0].note,'Saved from HTTP');
 assert.equal((await request(base+'/reset',{method:'POST',body:{},cookie})).status,400);snapshot=(await request(base+'/reset',{method:'POST',body:{confirm:true},cookie})).data;assert.equal(snapshot.records.length,0);assert.equal(snapshot.xp,0);
});
