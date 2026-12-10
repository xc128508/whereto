import reference from './data/reference.json' with {type:'json'};
import proposal from './data/proposal-table.json' with {type:'json'};
export const {districts,themes,levels,outfits,avatars}=reference;
const locations={
 'LI-001':['Gooday Beautie Parlour','101 Serangoon Rd, Singapore 218006'],
 'LI-002':['The Banana Leaf Apolo','48 Serangoon Road'],
 'LI-003':['Dakshaini Silks','121A Serangoon Rd, Singapore 218026'],
 'CT-001':['Leung Sang Hong Kong Pastries','18 Jln Membina #01-06, Singapore 164018'],
 'CT-002':['Tea Chapter','9 Neil Rd, Singapore 088808'],
 'CT-003':['Chinatown Heritage Centre','48 Pagoda St, Singapore 059207'],
 'KG-001':['Sifr Aromatics','42 Arab St, Singapore 199741'],
 'KG-002':['Jamal Kazura Aromatics','728 N Bridge Rd, Singapore 198696'],
 'KG-003':['OZEL Batik Workshop','390 Victoria St #03-20, Singapore 188061'],
 'SE-001':['Skyline Luge Singapore','1 Imbiah Rd, Singapore 099692'],
 'SE-002':['Sentosa Sensoryscape','3 Siloso Road, Singapore 098977'],
 'SE-003':['Fort Siloso Skywalk','Siloso Rd, Singapore 099981'],
 'CD-001':['National Gallery Singapore','Singapore 178957'],
 'CD-002':['Asian Civilisations Museum','1 Empress Pl, Singapore 179555'],
 'CD-003':['Cavenagh Bridge & Singapore River','1 Fullerton Sq, Singapore 049178'],
 'LI-004':['Little India Heritage Trail','Belilios Lane · Exact mural observation point pending verification'],
 'CT-004':['Telok Ayer Green','186 Telok Ayer St, Singapore 068632'],
 'KG-004':['Sultan Mosque','3 Muscat St, Singapore 198833'],
 'SE-004':['Fort Siloso','Siloso Point, Singapore 099981'],
 'CD-004':['National Gallery Singapore','City Hall Steps · Padang-facing facade, Singapore 178957'],
};
const hours={
 'LI-001':'10:30–21:00', 'LI-002':'11:00–22:00', 'LI-003':'Tue–Sat 10:00–20:00; Sun 10:00–19:00; Mon closed',
 'CT-001':'Mon–Fri 07:00–19:00; Sat–Sun 08:00–19:00','CT-002':'Sun–Thu 11:00–21:00; Fri–Sat 11:00–22:30','CT-003':'Daily 10:00–20:00; last admission 18:00',
 'KG-001':'10:00–17:00','KG-002':'Mon–Fri 09:30–18:00; Sat 09:30–15:00; Sun closed','KG-003':'Advance booking; proposed sessions 12:00–14:00 / 16:00–18:00',
 'SE-001':'Sun–Thu 10:00–20:00; Fri–Sat 10:00–21:30','SE-002':'Open 24 hours; proposed ImagiNite 19:30–21:15','SE-003':'Skywalk 09:00–22:00; fort exhibitions 10:00–18:00; last entry 17:30',
 'CD-001':'Daily 10:00–19:00; last admission 18:30','CD-002':'Daily 10:00–19:00; Fri until 21:00; last admission 30 minutes before closing','CD-003':'Public area; generally accessible all day',
 'LI-004':'Public area; exact observation point pending verification','CT-004':'Public area, 24 hours','KG-004':'Visitor hours pending review: proposal contains conflicting Sunday information; confirm before visiting','SE-004':'Daily 10:00–18:00; last admission 17:30','CD-004':'Exterior public observation area; daylight recommended',
};
const fees={
 'CT-001':['Paid','Reference: egg tart S$1.80; pineapple bun S$2.50'],
 'CT-002':['Paid','Reference minimum S$5++ per person; final taxes and service charges unverified'],
 'CT-003':['Paid','Reference: resident adult S$15 / non-resident adult S$25; verify official ticket price'],
 'KG-001':['Paid','Reference S$100; exact package and inclusions pending verification'],
 'KG-003':['Paid','Reference S$55/person; groups 5–10: S$50; 11+: S$45. Booking required.'],
 'SE-001':['Paid','Reference from S$33 for 3 Luge + 3 Skyride; package and transport fees require confirmation'],
 'CD-001':['Paid','Reference other adult S$20. Citizens/PRs and students studying in Singapore may qualify for free admission.'],
 'CD-002':['Paid','Reference other adult S$15 / concession S$10. Citizens/PRs and students studying in Singapore may qualify for free admission.'],
};
const questions={
 'LI-004':{kind:'short_answer',question:'What is the title of the mural depicting traditional trades?',accepted:['traditional trades of little india','traditional trades'],explanation:'The candidate mural is Traditional Trades of Little India. The exact observation point still requires field verification.'},
 'CT-004':{kind:'short_answer',question:'What kind of traditional wooden boat is depicted at Telok Ayer Green?',accepted:['sampan','a sampan'],explanation:'The proposed answer is sampan.'},
 'KG-004':{kind:'short_answer',question:'What reused material forms the decorative ring at the base of the dome?',accepted:['glass bottle bottoms','bottoms of glass bottles','glass bottle bases','bottle bottoms'],explanation:'The proposed answer is glass bottle bottoms.'},
 'SE-004':{kind:'short_answer',question:'What coastal defence equipment should you look for at Fort Siloso?',accepted:['coastal guns','coastal gun','coastal artillery','coastal defence guns'],explanation:'The proposed target is the coastal guns displayed at Fort Siloso.'},
};
export const seeds=reference.entries.map(([id,district,title,_venue,_address,description,theme,tags,cost,conditions,quest])=>({
 id,district,title,venue:locations[id][0],address:locations[id][1],description,theme:themes[theme],tags,
 type:quest?'quest':'experience',mode:quest?'explore':'discover',cost:fees[id]?.[0]||cost,
 costDetail:fees[id]?.[1]||(cost==='Free'?'No activity admission fee proposed; access conditions require verification.':cost==='Optional'?'Purchases are optional; browsing permission requires verification.':'Price to be confirmed with the venue.'),
 hours:hours[id],conditions:conditions||'',transport:'Transport is separate; check current fares.',
 area:id==='KG-003'?'Extended Area':id==='CT-001'?'District assignment pending address review':'Core / associated area',
 version:1,status:'Active',verification:'Pending Verification',demo:true,
 image:`activity-${id.toLowerCase()}.jpg`,sourceDocument:'Proposal 2, section 3 (12.8 content table)',
 quest:quest?{...quest,...(questions[id]||{}),kind:questions[id]?.kind||'multiple_choice',options:id==='CD-004'?['16','17','18']:undefined,answer:id==='CD-004'?'C':undefined}:null,
 sourceNotes:proposal[id]?.[6]||'',
}));
export function levelFor(xp){const i=levels.findLastIndex(([n])=>xp>=n);return {level:i+1,name:levels[i][1],base:levels[i][0],next:levels[i+1]?.[0]??null};}
export const normalizeAnswer=s=>String(s).normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}\s]/gu,' ').replace(/\s+/g,' ').trim();
export function checkAnswer(a,answer){if(!a.quest)return false;if(a.quest.kind==='multiple_choice')return answer==='C';return a.quest.accepted.some(x=>normalizeAnswer(x)===normalizeAnswer(answer));}
export function publicActivity(a){const {theme,sourceNotes,...safe}=a;return {...safe,quest:a.quest?{kind:a.quest.kind,question:a.quest.question,options:a.quest.options}:null};}
