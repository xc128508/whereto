import Dexie, {type Table} from 'dexie';
import {rewardFor,rewardKey} from '../services/rules.mjs';
export interface Progress {id:string;status:'active'|'paused';answer:string;hints:number}
export interface Completion {id:string;date:string;version:number;xp:number}
export interface Journal {id:string;note:string}
interface Reward {id:string;activityId:string;xp:number}
interface Favorite {id:string}
class DemoDB extends Dexie {
 progress!:Table<Progress,string>; completions!:Table<Completion,string>; rewards!:Table<Reward,string>;favorites!:Table<Favorite,string>;journal!:Table<Journal,string>;
 constructor(){super('whereto-rpg-demo-v1');this.version(1).stores({progress:'id,status',completions:'id',rewards:'id,activityId',favorites:'id',journal:'id'});}
}
export const db=new DemoDB();
// One transaction covers the completion, unique reward, journal and progress removal.
// IndexedDB serializes competing writes, including separate tabs. Progress is a singleton.
export async function startProgress(id:string){return db.transaction('rw',db.progress,async()=>{const rows=await db.progress.toArray();const other=rows.find(p=>p.id!==id);if(other)return{blocked:other.id};const old=rows.find(p=>p.id===id);await db.progress.put(old?{...old,status:'active'}:{id,status:'active',answer:'',hints:0});return{blocked:null};});}
export async function completeDemo(id:string,type:string,version:number){return db.transaction('rw',[db.progress,db.completions,db.rewards,db.journal],async()=>{if(await db.rewards.get(rewardKey(id)))return false;const xp=rewardFor(type);await db.rewards.add({id:rewardKey(id),activityId:id,xp});await db.completions.put({id,date:new Date().toISOString(),version,xp});await db.journal.put({id,note:''});await db.progress.delete(id);return true;});}
export async function resetDemo(){await db.transaction('rw',db.tables,async()=>{for(const table of db.tables)await table.clear();});}
