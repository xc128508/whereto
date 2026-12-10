export class ApiError extends Error {constructor(message:string,public status:number,public code:string){super(message)}}
export async function api<T>(path:string,method='GET',body?:unknown):Promise<T>{
 const response=await fetch('/api'+path,{method,credentials:'same-origin',headers:body===undefined?{}:{'Content-Type':'application/json'},body:body===undefined?undefined:JSON.stringify(body),signal:AbortSignal.timeout(15000)});
 const data=await response.json();if(!response.ok)throw new ApiError(data.error||'Request failed.',response.status,data.code);return data as T;
}
