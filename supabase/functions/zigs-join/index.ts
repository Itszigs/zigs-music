// Narrow registration endpoint for Zigs usernames. No mailbox, verification
// message or privileged credential is returned to the browser.
const origin='https://itszigs.github.io';
const headers={
 'Access-Control-Allow-Origin':origin,
 'Access-Control-Allow-Headers':'apikey, content-type',
 'Access-Control-Allow-Methods':'POST, OPTIONS',
 'Access-Control-Max-Age':'3600','Cache-Control':'no-store',
 'Content-Type':'application/json','Vary':'Origin'
};
const send=(status:number,code:string)=>new Response(JSON.stringify({code}),{status,headers});
const recent=new Map<string,number>();
let start=0,count=0;
Deno.serve(async(req:Request)=>{
 if(req.headers.get('origin')!==origin)return send(403,'origin');
 if(req.method==='OPTIONS')return new Response(null,{status:204,headers});
 if(req.method!=='POST')return send(405,'method');
 const keys=JSON.parse(Deno.env.get('SUPABASE_PUBLISHABLE_KEYS')||'{}');
 if(!keys.default||req.headers.get('apikey')!==keys.default)return send(401,'key');
 if(!req.body||Number(req.headers.get('content-length'))>1024||!req.headers.get('content-type')?.startsWith('application/json'))return send(400,'input');
 let username,password;
 try{
  const reader=req.body.getReader(),decoder=new TextDecoder();
  let total=0,text='';
  while(true){
   const {done,value}=await reader.read();
   if(done)break;
   total+=value.byteLength;
   if(total>1024){await reader.cancel();return send(400,'input')}
   text+=decoder.decode(value,{stream:true});
  }
  ({username,password}=JSON.parse(text+decoder.decode()));
 }catch{return send(400,'input')}
 if(typeof username!=='string'||!/^[a-zA-Z0-9_]{3,24}$/.test(username))return send(400,'name');
 if(typeof password!=='string'||Array.from(password.trim()).length<8||
    new TextEncoder().encode(password).byteLength>72)return send(400,'password');
 const now=Date.now();
 if(now-start>=60000){recent.clear();start=now;count=0}
 const client=req.headers.get('x-forwarded-for')?.split(',').at(-1)?.trim()||'shared';
 const attempts=recent.get(client)||0;
 if(attempts>=6||count>=40)return send(429,'slow');
 recent.set(client,attempts+1);count++;
 const admin=Deno.env.get('SUPABASE_SERVICE_ROLE_KEY'), base=Deno.env.get('SUPABASE_URL');
 if(!admin||!base)return send(503,'unavailable');
 // A reserved, non-deliverable identifier for password auth. Never accept
 // an email, URL, roles, user id or metadata supplied by the caller.
 const handle=username.toLowerCase();
 try{
  const r=await fetch(base+'/auth/v1/admin/users',{
   method:'POST',redirect:'error',signal:AbortSignal.timeout(8500),
   headers:{'Content-Type':'application/json',apikey:admin,Authorization:'Bearer '+admin},
   body:JSON.stringify({email:'u.'+handle+'@zigs.invalid',email_confirm:true,password,
    app_metadata:{zigs_handle:handle},user_metadata:{name:username,avatar:'0'}})
  });
  const result=await r.json().catch(()=>({}));
  if(r.ok&&result.id)return send(201,'created');
  if(['email_exists','user_already_exists'].includes(result.error_code)||r.status===409||/already.*(registered|exists)/i.test(result.msg||''))return send(409,'taken');
  if(r.status===429)return send(429,'slow');
  if(result.error_code==='weak_password')return send(400,'password');
  return send(503,'unavailable');
 }catch{return send(503,'unavailable')}
});
