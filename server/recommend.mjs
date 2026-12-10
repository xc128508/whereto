import {publicActivity} from './catalog.mjs';
import {Problem} from './store.mjs';
const aliases={food:['food','bakery','meal','pastries','taste'],art:['art','henna','batik','gallery','creative'],history:['history','heritage','architecture','museum'],walk:['walk','walking','riverside','skywalk'],手工:['batik','handmade','creative'],美食:['food','bakery','meal'],历史:['history','heritage'],散步:['walk','walking','riverside']};
export function recommendations(store,{query='',mode='discover',district=null,cost=null}={}){
 if(typeof query!=='string'||query.length>500)throw new Problem(400,'Describe your exploration in at most 500 characters.');
 if(!['discover','explore'].includes(mode))throw new Problem(400,'Choose Discover or Explore.');
 if(cost&&!['Free','Paid','Optional','Unknown'].includes(cost))throw new Problem(400,'Invalid cost preference.');
 const q=query.toLowerCase(),free=cost==='Free'||/\b(free|no cost|zero budget)\b|免费/.test(q)&&!q.includes('free time');
 // These need verified structured data; do not pretend a text match proves the constraint.
 if(/\b(open now|wheelchair|accessible|no stairs|under\s*\$?\d|below\s*\$?\d|avoid|without|not interested|don.t want)\b/.test(q))return {items:[],status:'These access, budget or exclusion requirements cannot yet be verified. Try a simpler interest or browse the activity library.',degraded:true};
 const tokens=q.match(/[\p{L}\p{N}]+/gu)||[];const ignored=new Set(['i','a','the','to','want','some','something','for','in','an','and','find','me','free','please','would','like','activity','activities','with']);
 const relevant=tokens.filter(t=>!ignored.has(t));
 const list=store.all().filter(a=>store.visible(a)&&a.status==='Active'&&a.mode===mode&&(!district||a.district===district)&&(!free||a.cost==='Free')&&(!cost||a.cost===cost));
 const rows=list.map(a=>{const hay=[a.title,a.description,a.venue,a.theme,...a.tags].join(' ').toLowerCase();const matched=relevant.filter(t=>(aliases[t]||[t]).some(w=>hay.includes(w)));return {a,matched,score:matched.length*10+(a.cost==='Free'?3:0)};}).filter(r=>!relevant.length||r.matched.length>0||query.trim()==='');
 rows.sort((a,b)=>b.score-a.score||a.a.id.localeCompare(b.a.id));
 return {items:rows.slice(0,15).map(({a,matched})=>({...publicActivity(a),matchReasons:[...(matched.length?['Matches your interest: '+matched.join(', ')]:[]),...(free?['No activity admission fee proposed']:[]),...(district?['In your selected district']:[]),...(a.demo?['Demo candidate · details need verification']:[])]})),status:rows.length?'Matches from the curated demo library · no live AI or venue verification.':'No matching activity. Try another interest or broaden the district filter.',degraded:false};
}
