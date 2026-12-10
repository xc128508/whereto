import test from 'node:test';
import assert from 'node:assert/strict';
import {createNavigationKey,parseRoute,formatRoute,normalizeRoute,guestEntryRoute,routeAfterEntry,recommendationKey} from '../client/navigation.ts';

test('public HTTP navigation works without crypto and rapid history entries keep distinct keys',t=>{
 const descriptor=Object.getOwnPropertyDescriptor(globalThis,'crypto');
 Object.defineProperty(globalThis,'crypto',{configurable:true,value:undefined});
 t.after(()=>{if(descriptor)Object.defineProperty(globalThis,'crypto',descriptor);else delete globalThis.crypto;});
 t.mock.method(Date,'now',()=>1700000000000);
 const keys=Array.from({length:1000},()=>createNavigationKey());
 assert.equal(new Set(keys).size,1000);
 assert.ok(keys.every(key=>typeof key==='string'&&key.length>0));
});

test('a bookmarked recommendation restores mode, scope, query, cost, map and activity without stored results',()=>{
 const wanted=normalizeRoute({page:'recommendations',mode:'explore',filter:'civic',district:'sentosa',query:'history & art / 历史? #1 + tea',cost:'Free',source:'match',activity:'CD-004',zoom:1.2});
 assert.deepEqual(parseRoute(formatRoute(wanted)),wanted);
});
test('unknown routes and invalid filters cannot create an empty page or invalid detail',()=>{
 const route=parseRoute('#/not-a-page?mode=admin&district=nowhere&map=unknown&cost=cheap&activity=../../private&zoom=999');
 assert.equal(route.page,'atlas');assert.equal(route.filter,'');assert.equal(route.district,'chinatown');assert.equal(route.mode,'discover');assert.equal(route.activity,null);assert.equal(route.cost,'');assert.equal(route.zoom,1.3);
 assert.equal(parseRoute('#journal').page,'journal');assert.equal(parseRoute('').page,'atlas');
});
test('new guests can resume an internal activity link after creating a character',()=>{
 const destination=parseRoute('#/recommendations?mode=explore&district=civic&activity=CD-004');
 const entry=parseRoute(formatRoute(guestEntryRoute(destination)));
 assert.equal(entry.page,'entry');assert.deepEqual(routeAfterEntry(entry),destination);
});
test('guest return destinations cannot redirect externally or recurse through character entry',()=>{
 for(const next of ['https://evil.example','//evil.example','javascript:alert(1)','#/entry?next=%23%2Fjournal']){
  const route=parseRoute('#/entry?next='+encodeURIComponent(next));assert.equal(routeAfterEntry(route).page,'atlas');
 }
 const nested=parseRoute('#/entry?next='+encodeURIComponent('#/profile?next=%23%2Fentry'));
 assert.equal(routeAfterEntry(nested).page,'profile');assert.equal(routeAfterEntry(nested).next,'');
});
test('history URLs only retain view preferences, never credentials, submitted answers or notes',()=>{
 const route=parseRoute('#/journal?guestId=secret&token=credential&answer=C&note=private&activity=LI-001');
 const url=formatRoute({...route,guestId:'secret',answer:'C',note:'private'});
 assert.ok(!url.includes('secret')&&!url.includes('credential')&&!url.includes('private')&&!url.includes('answer='));assert.equal(route.activity,'LI-001');
 assert.equal(parseRoute('#/discover?q='+('a'.repeat(700))).query.length,500);
});
test('opening detail or selecting a map district preserves the recommendation identity; changing filters does not',()=>{
 const route=parseRoute('#/recommendations?q=walk&source=match&district=sentosa');
 assert.equal(recommendationKey(route),recommendationKey({...route,activity:'SE-003',district:'civic',zoom:1.3}));
 assert.notEqual(recommendationKey(route),recommendationKey({...route,filter:'civic'}));
 assert.notEqual(recommendationKey(route),recommendationKey({...route,source:'browse'}));
});
