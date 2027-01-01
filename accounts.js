'use strict';
// Browser configuration contains only the project's public client key.
const Accounts=(()=>{
 const site='https://exznnfgaiqsleybvuzpc.supabase.co',apikey='sb_publishable_m4LWf3SBJZrDPbB6QLJJiQ_0FhgYyQc';
 const key='zigs.cloud.session.1',duration=30*24*3600000;
 let session=null,inflight=null;
 const current=()=>session;
 const timeout=12500;
 function saved(){
  try{
   const data=JSON.parse(localStorage.getItem(key));
   if(data?.until>Date.now()&&data.refresh&&data.id&&data.handle)return data;
  }catch{}
  return null;
 }
 function keep(next){
  session=next;
  try{
   if(next?.until)localStorage.setItem(key,JSON.stringify(next));
   else localStorage.removeItem(key);
  }catch{}
  return next;
 }
 function failure(status,body){
  const msg=status===429?'Too many attempts. Wait a minute and try again.':
    status===409?'That username is taken. Sign in or choose another.':
    body?.code==='name'?'Use 3–24 letters, numbers or underscores.':
    body?.code==='password'||body?.error_code==='weak_password'?'Choose a stronger password with at least 8 characters.':
    status>=500?'Zigs accounts are unavailable. Try again shortly.':
    'Check your username and password and try again.';
  return Object.assign(new Error(msg),{status});
 }
 async function request(path,method='GET',body,token,extra={}){
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),timeout);
  const headers={apikey,...extra};
  if(body!==undefined)headers['Content-Type']='application/json';
  if(token)headers.Authorization='Bearer '+token;
  try{
   const r=await fetch(site+path,{method,headers,cache:'no-store',credentials:'omit',
    signal:controller.signal,redirect:'error',referrerPolicy:'no-referrer',body:JSON.stringify(body)});
   const result=await r.json().catch(()=>null);
   if(!r.ok)throw failure(r.status,result);
   return result;
  }catch(err){
   if(err.status)throw err;
   throw new Error('Can’t reach Zigs. Check your connection or continue as guest.');
  }finally{clearTimeout(timer)}
 }
 function info(user){
  const handle=user?.app_metadata?.zigs_handle;
  if(!/^[a-z0-9_]{3,24}$/.test(handle||'')||!user.id)throw failure(400);
  const meta=user.user_metadata||{};
  return {id:user.id,handle,name:typeof meta.name==='string'&&meta.name.trim()?meta.name.trim().slice(0,42):handle,
   avatar:/^[0-5]$/.test(String(meta.avatar))?String(meta.avatar):'0'};
 }
 function fromToken(data,until){
  if(!data?.access_token||!data?.refresh_token)throw failure(401);
  return {...info(data.user),token:data.access_token,refresh:data.refresh_token,
   expires:Date.now()+1000*(Number(data.expires_in)||3600),until};
 }
 async function signIn(name,password,create,remember){
  const username=name.trim();
  if(!/^[a-zA-Z0-9_]{3,24}$/.test(username))throw failure(400,{code:'name'});
  if(create&&(!Strength.assess(password).valid||new TextEncoder().encode(password).byteLength>72))
    throw new Error('Use 8 or more characters, up to 72 bytes.');
  if(create)await request('/functions/v1/zigs-join','POST',{username,password});
  const handle=username.toLowerCase();
  const data=await request('/auth/v1/token?grant_type=password','POST',{email:'u.'+handle+'@zigs.invalid',password});
  const user=fromToken(data,remember?Date.now()+duration:0);
  if(user.handle!==handle)throw failure(400);
  return keep(user);
 }
 async function active(){
  const previous=session;
  if(!previous)throw failure(401);
  if(previous.expires>Date.now()+60000)return previous;
  if(inflight)return inflight;
  const refresh=async()=>{
   let local=previous;
   if(previous.until){
    const latest=saved();
    if(!latest||latest.id!==previous.id)throw failure(401);
    if(latest.expires>Date.now()+60000)return session=latest;
    local=latest;
   }
   const data=await request('/auth/v1/token?grant_type=refresh_token','POST',{refresh_token:local.refresh});
   const next=fromToken(data,local.until);
   if(next.id!==previous.id||session!==previous)throw failure(401);
   return keep(next);
  };
  inflight=(navigator.locks?.request?navigator.locks.request('zigs-account',refresh):refresh()).finally(()=>inflight=null);
  return inflight;
 }
 async function restore(){
  const local=saved();
  if(!local)return null;
  session=local;
  if(navigator.onLine===false)return local;
  try{
   const user=await active();
   const updated=await request('/auth/v1/user','GET',undefined,user.token);
   if(updated.id!==user.id)throw failure(401);
   return keep({...user,...info(updated)});
  }catch(err){
   if(!err.status||err.status>=500)return local;
   keep(null);return null;
  }
 }
 async function update(data){
  const user=await active();
  const result=await request('/auth/v1/user','PUT',data,user.token);
  return keep({...user,...info(result)});
 }
 async function signOut(){
  const user=session;
  keep(null);
  if(user)await request('/auth/v1/logout?scope=local','POST',undefined,user.token).catch(()=>{});
 }
 async function links(changes,read){
  const user=await active(),path='/rest/v1/zigs_links';
  const records=[],deleted=[];
  for(const [id,row] of Object.entries(changes)){
   if(!/^\d{10,24}$/.test(id))continue;
   if(!row)deleted.push(id);
   else records.push({user_id:user.id,post_id:id,post_url:row.post_url,title:row.title,liked:!!row.liked,added:row.added});
  }
  if(records.length)await request(path+'?on_conflict=user_id,post_id','POST',records,user.token,{Prefer:'resolution=merge-duplicates,return=minimal'});
  while(deleted.length){
   await request(path+'?user_id=eq.'+encodeURIComponent(user.id)+'&post_id=in.('+deleted.splice(0,60).join(',')+')','DELETE',undefined,user.token);
  }
  if(!read)return null;
  const all=[];
  for(let offset=0;;offset+=250){
   const rows=await request(path+'?select=post_id,post_url,title,liked,added&order=post_id&limit=250&offset='+offset,'GET',undefined,user.token);
   if(!Array.isArray(rows))throw failure(502);
   all.push(...rows);if(rows.length<250)break;
  }
  return all;
 }
 async function lookup(url){
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),7800);
  try{
   const r=await fetch(site+'/functions/v1/zigs-link',{method:'POST',headers:{apikey,'Content-Type':'text/plain'},
    signal:controller.signal,credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer',body:url});
   if([401,403,424,429].includes(r.status))return {limited:true};
   return r.ok?{post:(await r.json()).post}:{};
  }finally{clearTimeout(timer)}
 }
 return {key,current,saved,restore,signIn,update,signOut,links,lookup};
})();
if(typeof module!=='undefined')module.exports=Accounts;
