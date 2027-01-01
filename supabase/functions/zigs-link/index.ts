// Look up a public TikTok short code. No user identity, database or media access.
const origin = 'https://itszigs.github.io';
const headers = {
  'Access-Control-Allow-Origin': origin,
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'apikey, content-type',
  'Access-Control-Max-Age': '86400',
  'Cache-Control': 'no-store',
  'Content-Type': 'application/json',
  'Vary': 'Origin',
};
const send = (status: number, post: string | null = null) =>
  new Response(JSON.stringify({post}), {status, headers});
const codePath = /^https:\/\/(?:(?:vm|vt)\.tiktok\.com\/|(?:www\.)?tiktok\.com\/t\/)[a-zA-Z0-9_-]{3,80}\/?$/;
const postPath = /^\/(?:@[a-zA-Z0-9._]{1,48}\/)?(?:video|photo|v|share\/video|player\/v1)\/(\d{10,24})(?:\.html)?\/?$/;
const hosts = new Set(['www.tiktok.com','m.tiktok.com','tiktok.com','vm.tiktok.com','vt.tiktok.com']);
// Ask TikTok only for public embed metadata when a short code opens
// a normal landing page. Ignore media, HTML markup and third-party URLs.
async function embedPost(start: string, signal: AbortSignal): Promise<string | null> {
  const r=await fetch('https://www.tiktok.com/oembed?url='+encodeURIComponent(start),{
    signal,redirect:'error',credentials:'omit',headers:{Accept:'application/json'}
  });
  if(!r.ok||!r.body||!r.headers.get('content-type')?.includes('application/json')){
    await r.body?.cancel();
    if(r.status===429)throw new Error('rate');
    if(r.status===403||r.status===401)throw new Error('unavailable');
    console.info('No public embed. HTTP '+r.status);
    return null;
  }
  const reader=r.body.getReader(),decoder=new TextDecoder();
  let total=0,text='';
  while(true){
    const chunk=await reader.read();
    if(chunk.done)break;
    total+=chunk.value.byteLength;
    if(total>65536){await reader.cancel();return null}
    text+=decoder.decode(chunk.value,{stream:true});
  }
  let meta;
  try{meta=JSON.parse(text+decoder.decode())}catch{return null}
  const html=typeof meta?.html==='string'?meta.html:'';
  const id=[meta?.embed_product_id,html.match(/data-video-id\s*=\s*["'](\d{10,24})["']/i)?.[1],
    html.match(/cite=["']https:\/\/(?:www\.)?tiktok\.com\/@[\w.]{1,48}\/(?:video|photo)\/(\d{10,24})(?:["'?/])/i)?.[1]]
    .find(value=>typeof value==='string'&&/^\d{10,24}$/.test(value));
  return id?'https://www.tiktok.com/video/'+id:null;
}
async function lookup(start: string): Promise<string | null> {
  let link=start;
  const seen=new Set<string>();
  const signal=AbortSignal.timeout(6500);
  for(let i=0;i<3;i++){
    if(!codePath.test(link)||seen.has(link))return null;
    seen.add(link);
    const r=await fetch(link,{signal,redirect:'manual',credentials:'omit',headers:{Accept:'text/html'}});
    const location=r.headers.get('location');
    await r.body?.cancel();
    if(r.status===429)throw new Error('rate');
    if(r.status===403||r.status===401)throw new Error('unavailable');
    if(r.ok)return embedPost(start,signal);
    if(!location||![301,302,303,307,308].includes(r.status)){
      console.info('No public redirect. HTTP '+r.status);
      return null;
    }
    const url=new URL(location,link);
    if(url.protocol!=='https:'||!hosts.has(url.hostname)||url.port||url.username||url.password)return null;
    // Never request the destination post or pass on tracking parameters.
    const dest='https://'+url.hostname+url.pathname;
    if(postPath.test(url.pathname))return dest;
    for(const k of ['share_item_id','item_id','video_id']){
      const id=url.searchParams.get(k)||'';
      if(/^\d{10,24}$/.test(id))return 'https://www.tiktok.com/video/'+id;
    }
    if(!codePath.test(dest))return embedPost(start,signal);
    link=dest;
  }
  return null;
}
let windowStart=0,used=0;
const recent=new Map<string,{url:string,until:number}>();
const active=new Map<string,Promise<string|null>>();
Deno.serve(async (req:Request)=>{
  if(req.headers.get('origin')!==origin)return send(403);
  if(req.method==='OPTIONS')return new Response(null,{status:204,headers});
  if(req.method!=='POST')return send(405);
  const apiKey=req.headers.get('apikey');
  const keys=JSON.parse(Deno.env.get('SUPABASE_PUBLISHABLE_KEYS')||'{}');
  if(!apiKey?.startsWith('sb_publishable_')||apiKey!==keys.default)return send(401);
  if(!req.body||Number(req.headers.get('content-length'))>150)return send(400);
  const reader=req.body.getReader(), decoder=new TextDecoder();
  let total=0,input='';
  while(true){
    const chunk=await reader.read();
    if(chunk.done)break;
    total+=chunk.value.byteLength;
    if(total>150){await reader.cancel();return send(400)}
    input+=decoder.decode(chunk.value,{stream:true});
  }
  input+=decoder.decode();
  if(input.length>150||!codePath.test(input))return send(400);
  const hit=recent.get(input);
  if(hit&&Date.now()<hit.until)return send(200,hit.url);
  try{
    let job=active.get(input);
    if(!job){
      if(Date.now()-windowStart>=60000){windowStart=Date.now();used=0}
      if(active.size>=8||++used>80)return send(429);
      job=lookup(input).finally(()=>active.delete(input));
      active.set(input,job);
    }
    const post=await job;
    if(!post)return send(404);
    if(recent.size>=256)recent.delete(recent.keys().next().value!);
    recent.set(input,{url:post,until:Date.now()+3600000});
    return send(200,post);
  }catch(e){return send(e instanceof Error&&e.message==='rate'?429:e instanceof Error&&e.message==='unavailable'?424:502)}
});
