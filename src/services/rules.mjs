/** Demo rules: use existing IDs only. Unknown costs never qualify as verified free. */
export function filterActivities(items, {mode='discover', district='All neighbourhoods', budget='Any cost', query=''}={}) {
 const aliases={food:'food bakery pastries sweet taste',美食:'food bakery pastries taste',art:'art henna batik handmade creative',艺术:'art henna batik creative',adventure:'luge speed adventure',手工:'batik handmade henna',history:'history columns architecture',历史:'history columns architecture'};
 const words=query.toLowerCase().trim().split(/\s+/).filter(Boolean);
 return items.filter(a=>{
  if(mode==='discover'&&a.type!=='experience'||mode==='explore'&&a.type!=='quest')return false;
  if(district!=='All neighbourhoods'&&a.district!==district)return false;
  if(budget==='To be confirmed'&&a.cost.status==='VERIFIED')return false;
  if(['Free','Paid','Optional'].includes(budget)&&(a.cost.status!=='VERIFIED'||a.cost.category!==budget))return false;
  const hay=[a.title,a.description,a.district,a.location.name,a.theme,...a.tags].join(' ').toLowerCase();
  return words.every(w=>(aliases[w]||w).split(' ').some(x=>hay.includes(x)));
 });
}
export function levelFor(xp){const thresholds=[0,50,130,250,400,600],names=['Urban Rookie','Street Seeker','District Adventurer','Urban Pathfinder','City Vanguard','Singapore Trailblazer'];let i=0;thresholds.forEach((t,n)=>{if(xp>=t)i=n});return{level:i+1,name:names[i],base:thresholds[i],next:thresholds[i+1]??null};}
export function rewardFor(type){return type==='quest'?30:15;}
export function rewardKey(id){return 'rpg-demo-20261207:'+id;}
export function checkAnswer(quest,answer){return typeof answer==='string'&&quest.options.some(o=>o.id===answer)&&answer===quest.correctOptionId;}
