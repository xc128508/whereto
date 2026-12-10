/** URL navigation contract. Only view preferences and an activity ID belong here;
 * guest credentials, answers, notes and completion requests never enter history. */
export const pages=['entry','atlas','modes','discover','recommendations','collection','journal','profile','badges'] as const;
export type Page=typeof pages[number];
let navigationSequence=0;
// History keys are local UI identifiers, not credentials. Public HTTP pages do
// not expose crypto.randomUUID(), so navigation must not depend on that API.
export function createNavigationKey():string {
 return 'nav-'+Date.now().toString(36)+'-'+(++navigationSequence).toString(36);
}
export interface Route {
 page:Page; district:string; filter:string; mode:'discover'|'explore'; query:string;
 cost:string; source:'browse'|'match'; activity:string|null; zoom:number; next:string;
}
const districtIds=['chinatown','little-india','kampong-glam','civic','sentosa'];
const costs=['','Free','Paid','Optional','Unknown'];
export function normalizeRoute(input:Partial<Route>):Route {
 const n=Number(input.zoom);
 return {page:pages.includes(input.page as Page)?input.page!:'atlas',
  district:districtIds.includes(input.district||'')?input.district!:'chinatown',
  filter:districtIds.includes(input.filter||'')?input.filter!:'',
  mode:input.mode==='explore'?'explore':'discover',query:typeof input.query==='string'?input.query.slice(0,500):'',
  cost:costs.includes(input.cost||'')?input.cost||'':'',source:input.source==='match'?'match':'browse',
  activity:typeof input.activity==='string'&&/^(LI|CT|KG|SE|CD)-\d{3}$/.test(input.activity)?input.activity:null,
  zoom:Number.isFinite(n)?Math.round(Math.min(1.3,Math.max(1,n))*10)/10:1,
  next:typeof input.next==='string'&&input.next.startsWith('#/')&&input.next.length<=2500?input.next:'',
 };
}
export function parseRoute(hash:string,allowNext=true):Route {
 const raw=hash.replace(/^#\/?/,'');const separator=raw.indexOf('?');
 const page=separator<0?raw:raw.slice(0,separator),params=new URLSearchParams(separator<0?'':raw.slice(separator+1));
 const route=normalizeRoute({page:page as Page,district:params.get('map')||undefined,filter:params.get('district')||undefined,
  mode:params.get('mode') as Route['mode'],query:params.get('q')||'',cost:params.get('cost')||'',source:params.get('source') as Route['source'],
  activity:params.get('activity'),zoom:Number(params.get('zoom')||1),next:allowNext?params.get('next')||'':''});
 if(route.next){const destination=parseRoute(route.next,false);route.next=destination.page==='entry'?'':formatRoute(destination);}
 return route;
}
export function formatRoute(input:Partial<Route>):string {
 const r=normalizeRoute(input),p=new URLSearchParams();
 if(r.district!=='chinatown')p.set('map',r.district);
 if(r.filter)p.set('district',r.filter);
 if(r.mode!=='discover')p.set('mode',r.mode);
 if(r.query)p.set('q',r.query);
 if(r.cost)p.set('cost',r.cost);
 if(r.source==='match')p.set('source',r.source);
 if(r.activity)p.set('activity',r.activity);
 if(r.zoom!==1)p.set('zoom',String(r.zoom));
 if(r.page==='entry'&&r.next)p.set('next',r.next);
 return '#/'+r.page+(p.size?'?'+p.toString():'');
}
export function guestEntryRoute(route:Route):Route {
 return normalizeRoute({page:'entry',next:formatRoute({...route,next:''})});
}
export function routeAfterEntry(route:Route):Route {
 return route.next?parseRoute(route.next,false):normalizeRoute({page:'atlas'});
}
export function recommendationKey(r:Route):string {
 return JSON.stringify([r.mode,r.filter,r.query,r.cost,r.source]);
}
