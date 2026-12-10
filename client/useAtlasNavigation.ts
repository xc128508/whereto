import {useCallback,useEffect,useRef,useState} from 'react';
import {createNavigationKey,formatRoute,parseRoute,type Route} from './navigation';
interface EntryState {key:string;parent?:string;scroll:number[]}
const entryState=():EntryState|undefined=>history.state?.wheretoNavigation;
const currentState=(extra:Partial<EntryState>={})=>({...history.state,wheretoNavigation:{key:entryState()?.key||createNavigationKey(),scroll:entryState()?.scroll||[0,0],...extra}});
export function useAtlasNavigation(){
 const [route,setRoute]=useState(()=>parseRoute(location.hash));
 const routeRef=useRef(route);routeRef.current=route;
 const scrollTarget=useRef(entryState()?.scroll||[0,0]);
 const navigate=useCallback((patch:Partial<Route>,options:{replace?:boolean}={})=>{
  const next=parseRoute(formatRoute({...routeRef.current,...patch}));const hash=formatRoute(next);
  if(hash===location.hash)return;
  const previous=routeRef.current,keepsPage=next.page===previous.page;
  const scroll=[window.scrollX,window.scrollY];
  history.replaceState(currentState({scroll}),'');
  // Only the first detail overlay adds a history entry. Switching activity inside it replaces it.
  const replace=options.replace||!!previous.activity&&!!next.activity;
  const parent=next.activity?(previous.activity?entryState()?.parent:location.hash):undefined;
  const target=keepsPage?scroll:[0,0];
  history[replace?'replaceState':'pushState'](currentState({key:replace?entryState()!.key:createNavigationKey(),parent,scroll:target}),'',hash);
  routeRef.current=next;scrollTarget.current=target;setRoute(next);
 },[]);
 const dismissActivity=useCallback(()=>{
  const parent=entryState()?.parent;
  if(parent&&parseRoute(parent).activity===null){history.back();return;}
  // Direct/bookmarked links have no in-app parent; closing must not leave the website.
  navigate({activity:null},{replace:true});
 },[navigate]);
 const restoreScroll=useCallback(()=>{window.scrollTo({left:scrollTarget.current[0],top:scrollTarget.current[1],behavior:'instant'});},[]);
 useEffect(()=>{
  const previousRestoration=history.scrollRestoration;history.scrollRestoration='manual';
  history.replaceState(currentState(),'',formatRoute(routeRef.current));
  let frame=0;
  const onScroll=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{history.replaceState(currentState({scroll:[window.scrollX,window.scrollY]}),'');});};
  const onPop=()=>{cancelAnimationFrame(frame);const next=parseRoute(location.hash);history.replaceState(currentState(),'',formatRoute(next));routeRef.current=next;scrollTarget.current=entryState()?.scroll||[0,0];setRoute(next);};
  window.addEventListener('popstate',onPop);window.addEventListener('hashchange',onPop);window.addEventListener('scroll',onScroll,{passive:true});
  return()=>{history.scrollRestoration=previousRestoration;cancelAnimationFrame(frame);window.removeEventListener('popstate',onPop);window.removeEventListener('hashchange',onPop);window.removeEventListener('scroll',onScroll);};
 },[]);
 return {route,navigate,dismissActivity,restoreScroll};
}
