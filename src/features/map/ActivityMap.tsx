import {useEffect,useMemo,useRef,useState} from 'react';
import type {Map as LibreMap,Marker as LibreMarker} from 'maplibre-gl';
import {Map,Marker,NavigationControl,AttributionControl,setWorkerUrl,LngLatBounds} from 'maplibre-gl';
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';
import 'maplibre-gl/dist/maplibre-gl.css';
import '../../styles/activity-map.css';
import type {DemoActivity} from '../../data/demo';
import {demoMapPoints,mappedActivities} from '../../data/map-points.mjs';
import {Art,Icon} from '../../components/Art';
setWorkerUrl(workerUrl);
type Props={items:DemoActivity[];onOpen:(id:string)=>void;completedIds:string[];focusRequest:{id:string;serial:number}|null;onClearFilters:()=>void};
export default function ActivityMap({items,onOpen,completedIds,focusRequest,onClearFilters}:Props){
 const host=useRef<HTMLDivElement>(null),map=useRef<LibreMap|null>(null),pins=useRef<LibreMarker[]>([]),[ready,setReady]=useState(false),[state,setState]=useState<'loading'|'ready'|'error'>('loading'),[retry,setRetry]=useState(0),[kind,setKind]=useState('all'),[choice,setChoice]=useState('LI-001');
 const all=mappedActivities(items) as DemoActivity[];
 const visible=useMemo(()=>all.filter(a=>kind==='all'||a.type===kind),[items,kind]);
 const selected=visible.find(a=>a.id===choice)||visible[0];
 const fit=()=>{const m=map.current;if(!m||!visible.length)return;const bounds=new LngLatBounds();visible.forEach(a=>bounds.extend(demoMapPoints[a.id].coordinates as [number,number]));m.fitBounds(bounds,{padding:{top:70,bottom:65,left:55,right:55},maxZoom:visible.length===1?15:13,duration:550});};
 useEffect(()=>{
  if(!host.current)return;setReady(false);setState('loading');let m:LibreMap;let loaded=false;
  try{
   m=new Map({container:host.current,style:'https://tiles.openfreemap.org/styles/positron',center:[103.840,1.282],zoom:12,cooperativeGestures:true,attributionControl:false,dragRotate:false,pitchWithRotate:false,renderWorldCopies:false});map.current=m;
   m.addControl(new NavigationControl({showCompass:false}),'top-right');m.addControl(new AttributionControl({compact:false}),'bottom-right');m.scrollZoom.disable();
   m.on('load',()=>{loaded=true;setReady(true);setState('ready')});
   m.on('error',()=>{if(!loaded)setState('error')});
  }catch{setState('error');return}
  const timer=setTimeout(()=>{if(!loaded)setState('error')},18000);
  const resize=new ResizeObserver(()=>m.resize());resize.observe(host.current);
  return()=>{clearTimeout(timer);resize.disconnect();pins.current.forEach(p=>p.remove());pins.current=[];m.remove();map.current=null};
 },[retry]);
 useEffect(()=>{
  if(!ready||!map.current)return;pins.current.forEach(p=>p.remove());
  pins.current=visible.map(a=>{
   const el=document.createElement('button');el.type='button';el.className=`activity-map-pin ${a.type==='quest'?'quest-pin':''} ${selected?.id===a.id?'pin-selected':''}`;
   el.setAttribute('aria-label',`Map marker: ${a.title}`);el.setAttribute('aria-pressed',String(selected?.id===a.id));el.title=a.title;
   const face=document.createElement('span');face.className='pin-face';const symbol=document.createElement('span');symbol.className='pin-symbol';symbol.textContent=completedIds.includes(a.id)?'✓':a.type==='quest'?'✦':'✳';face.append(symbol);el.append(face);
   const label=document.createElement('span');label.className='pin-tooltip';label.textContent=a.title;el.append(label);
   el.addEventListener('click',()=>{setChoice(a.id);map.current?.easeTo({center:demoMapPoints[a.id].coordinates as [number,number],duration:450})});
   return new Marker({element:el,anchor:'bottom'}).setLngLat(demoMapPoints[a.id].coordinates as [number,number]).addTo(map.current!);
  });return()=>{pins.current.forEach(p=>p.remove());pins.current=[]};
 },[ready,visible.map(a=>a.id).join(','),selected?.id,completedIds.join(',')]);
 useEffect(()=>{if(ready)fit()},[ready,kind,items.map(a=>a.id).join(',')]);
 useEffect(()=>{if(!focusRequest)return;setKind('all');setChoice(focusRequest.id);const point=demoMapPoints[focusRequest.id];if(ready&&point)map.current?.easeTo({center:point.coordinates as [number,number],zoom:14.5,duration:600});},[focusRequest?.serial,ready]);
 return <section className="home-map" id="activity-map" aria-label="Activity map"><div className="map-section-heading"><div><div className="eyebrow">YOUR POCKET ATLAS · SINGAPORE</div><h1>Your next adventure,<br/><em>on the map.</em></h1><p>Pick a pin. Find a little wonder. Make it your own.</p></div><a className="map-list-link" href="#adventures" onClick={e=>{e.preventDefault();document.getElementById('adventures')?.scrollIntoView({behavior:'smooth'})}}><Icon name="book" size={17}/>Browse activity cards</a></div>
 <div className="map-toolbar"><div className="map-kind-tabs" role="group" aria-label="Map activity types">{[['all','All adventures'],['experience','Experiences'],['quest','Quests']].map(([key,label])=><button key={key} className={kind===key?'active':''} aria-pressed={kind===key} onClick={()=>setKind(key)}>{label}</button>)}</div><span className="map-count" aria-live="polite">{visible.length} {visible.length===1?'activity':'activities'} on the map</span></div>
 <div className="map-layout"><div className="map-canvas-wrap"><div ref={host} className="live-map" aria-label="Interactive Singapore map"/><div className="map-badge"><Icon name="pin" size={14}/>Approximate demo positions</div>{state==='loading'&&<div className="map-loading" role="status">Opening your atlas…</div>}{state==='error'&&<div className="map-error" role="status"><Icon name="map" size={32}/><strong>The basemap is unavailable.</strong><p>You can still choose activities from the list beside the map.</p><button className="outline-button" onClick={()=>setRetry(n=>n+1)}>Reload map</button></div>}<button className="fit-map" disabled={!ready||!visible.length} onClick={fit} aria-label="Fit all visible activities"><Icon name="compass" size={17}/>Show all pins</button></div>
 <aside className="map-selection" aria-label="Selected map activity">{selected?<><div className="map-selection-cover"><Art kind={selected.art}/><span>{selected.type==='quest'?'✦ Quest':'✳ Experience'}</span></div><div className="map-selection-body"><div className="district">{selected.district}</div><h2>{selected.title}</h2><p>{selected.teaser}</p><div className="map-place"><Icon name="pin" size={16}/><span>{selected.location.name}</span></div><div className="map-selection-meta"><span>Location to verify</span><strong>+{selected.xp} XP</strong></div><button className="primary-button full" onClick={()=>onOpen(selected.id)}>{completedIds.includes(selected.id)?'View completed adventure':'View activity & start'}</button></div></>:<div className="map-no-results"><Icon name="search" size={30}/><h2>No matching pins.</h2><p>Try another activity type or clear the filters below.</p><button className="outline-button" onClick={()=>{setKind('all');onClearFilters()}}>Show all activities</button></div>}</aside></div>
 <div className="map-bottom"><p><strong>Demo locations.</strong> Pins show approximate venue areas, not verified entrances or observation points. No navigation or attendance verification.</p><div className="map-legend"><span><i/>Experience</span><span><i className="quest-key"/>Quest</span></div></div>
 <div className="map-accessible-list" aria-label="Choose an activity on the map">{visible.map(a=><button key={a.id} onClick={()=>{setChoice(a.id);map.current?.easeTo({center:demoMapPoints[a.id].coordinates as [number,number],duration:450})}} className={selected?.id===a.id?'active':''} aria-pressed={selected?.id===a.id}><span>{a.type==='quest'?'✦':'✳'}</span>{a.title}</button>)}</div>
 </section>
}
