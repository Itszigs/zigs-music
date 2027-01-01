'use strict';
// The app sends only a canonical public short link for redirect lookup.
// Local audio and video processing never sends file contents.
const Device=(()=>{
 const pending=new Map();
 function fromShare(text){
  const token=String(text).match(/https?:\/\/(?:vm\.|vt\.|m\.|www\.)?tiktok\.com\/[^\s<>"']+/i)?.[0];
  if(!token)return null;
  try{
   const url=new URL(token),link=Library.parseLink(token);
   if(!link?.id.startsWith('tt:s:'))return null;
   for(const name of ['share_item_id','item_id']){
    const value=url.searchParams.get(name);
    if(/^\d{10,24}$/.test(value))return Library.parseLink('https://www.tiktok.com/video/'+value);
   }
  }catch{}
  return null;
 }
 function postOnly(url){
  const t=Library.parseLink(url||'');
  return t?.source==='TikTok'&&t.embed?t:null;
 }
 function entries(store){
  const rows=store.json('shortPosts',[]);
  return Array.isArray(rows)?rows.filter(row=>row&&typeof row.short==='string'&&typeof row.url==='string').slice(0,100):[];
 }
 function recall(store,short){
  return postOnly(entries(store).find(x=>x.short===short.url)?.url);
 }
 function remember(store,short,post){
  if(!short?.id.startsWith('tt:s:')||!postOnly(post?.url))return;
  const rows=entries(store).filter(x=>x.short!==short.url);
  store.set('shortPosts',JSON.stringify([{short:short.url,url:post.url},...rows].slice(0,100)));
 }
 async function request(url,head,metadata){
  const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),3500);
  try{
   const endpoint=head?url:'https://www.tiktok.com/oembed?url='+encodeURIComponent(url);
   const r=await fetch(endpoint,{method:head?'HEAD':'GET',credentials:'omit',referrerPolicy:'no-referrer',signal:ctrl.signal});
   if(r.status===429||r.status===403)return {stop:true};
   if(!r.ok)return {};
   return {post:head?postOnly(r.url):postOnly(metadata(await r.json())?.url)};
  }catch{return {}}
  finally{clearTimeout(timer)}
 }
 async function resolve(store,short,metadata,scope){
  if(!short?.id.startsWith('tt:s:')||Library.parseLink(short.url)?.id!==short.id||Library.parseLink(short.url)?.url!==short.url)return null;
  const known=recall(store,short);
  if(known||navigator.onLine===false)return known;
  const key=scope+'|'+short.url;
  if(!pending.has(key)){
   const run=async()=>{
    if(typeof Accounts!=='undefined'&&Accounts.lookup){
     try{
      const answer=await Accounts.lookup(short.url);
      if(answer.limited)return null;
      const post=postOnly(answer.post);
      if(post)return post;
     }catch{}
    }
    for(const head of [true,false]){
     const result=await request(short.url,head,metadata);
     if(result.stop)break;
     if(result.post)return result.post;
    }
    return null;
   };
   pending.set(key,run().finally(()=>pending.delete(key)));
  }
  return pending.get(key);
 }
 // Copy AAC packets from a local MP4/MOV into an audio-only M4A. Keep the
 // movie timescale and audio edit list, discard other tracks and tags.
 function audioOnly(buffer){
  const view=new DataView(buffer);
  const bytes=new Uint8Array(buffer);
  const u32=at=>view.getUint32(at);
  const tag=at=>String.fromCharCode(...bytes.subarray(at,at+4));
  function boxes(start,end){
   const out=[];
   for(let p=start;p+8<=end;){
    const type=tag(p+4);
    let len=u32(p),header=8;
    if(len===1){if(u32(p+8)!==0)throw Error();len=u32(p+12);header=16}
    else if(!len)len=end-p;
    if(len<header||p+len>end||out.length>=4096)throw Error();
    out.push({type,start:p,data:p+header,end:p+len});
    p+=len;
   }
   return out;
  }
  const children=b=>boxes(b.data,b.end);
  const find=(boxes,type)=>boxes.find(b=>b.type===type);
  const child=(b,type)=>find(children(b),type);
  const range=b=>bytes.subarray(b.start,b.end);
  function header(name,size){
   const out=new Uint8Array(8);
   new DataView(out.buffer).setUint32(0,size+8);
   out.set(new TextEncoder().encode(name),4);
   return out;
  }
  function box(type,parts){
   return new Blob([header(type,parts.reduce((s,v)=>s+(v.size??v.length),0)),...parts]);
  }
  try{
   const roots=boxes(0,buffer.byteLength),moov=find(roots,'moov');
   const mdats=roots.filter(b=>b.type==='mdat');
   if(!moov||!mdats.length||find(roots,'moof')||child(moov,'mvex'))return null;
   const tr=children(moov).find(t=>t.type==='trak'&&tag(child(child(t,'mdia'),'hdlr').data+8)==='soun');
   if(!tr)return null;
   const table=child(child(child(tr,'mdia'),'minf'),'stbl');
   const desc=child(table,'stsd'),sizes=child(table,'stsz'),chunks=child(table,'stsc');
   const offsets=child(table,'stco')||child(table,'co64');
   if(u32(desc.data+4)!==1||tag(desc.data+12)!=='mp4a'||child(table,'senc'))return null;
   const stride=offsets.type==='stco'?4:8;
   const count=u32(offsets.data+4),runs=u32(chunks.data+4),fixed=u32(sizes.data+4),samples=u32(sizes.data+8);
   if(!count||count>100000||!runs||runs>count||!samples||samples>2000000||mdats.length>64||
      offsets.data+8+stride*count>offsets.end||chunks.data+8+12*runs>chunks.end||
      (!fixed&&sizes.data+12+4*samples>sizes.end)||u32(chunks.data+8)!==1)return null;
   const mvhd=range(child(moov,'mvhd')),track=range(tr).slice(),patch=new DataView(track.buffer);
   const text=new TextEncoder();
   const ftyp=box('ftyp',[text.encode('M4A '),new Uint8Array(4),text.encode('M4A isommp42')]);
   const base=ftyp.size+8+mvhd.length+track.length+8;
   const packets=[];
   let run=0,sample=0,total=0;
   for(let i=0;i<count;i++){
    const at=offsets.data+8+i*stride;
    if(stride===8&&u32(at))return null;
    const pos=u32(at+stride-4);
    if(run+1<runs&&u32(chunks.data+8+12*(run+1))===i+1)run++;
    const n=u32(chunks.data+12+run*12);
    if(!n||sample+n>samples||u32(chunks.data+16+run*12)!==1)return null;
    let length=fixed*n;
    if(!fixed)for(let k=sample;k<sample+n;k++)length+=u32(sizes.data+12+k*4);
    if(!length||total+length>bytes.length||!mdats.some(m=>pos>=m.data&&pos+length<=m.end))return null;
    patch.setUint32(at+stride-4-tr.start,base+total);
    packets.push(bytes.subarray(pos,pos+length));
    total+=length;sample+=n;
   }
   if(sample!==samples||run+1!==runs)return null;
   return new Blob([ftyp,box('moov',[mvhd,track]),box('mdat',packets)],{type:'audio/mp4'});
  }catch{return null}
 }
 // Opt-in repair for screen recordings. Only remove digital silence in
 // both channels, preserving quiet passages and a tiny margin at each cut.
 function trimRecording(buffer){
  const rate=buffer.sampleRate,n=buffer.length;
  const left=buffer.getChannelData(0),right=buffer.numberOfChannels>1?buffer.getChannelData(1):left;
  const pad=Math.ceil(rate*.003),edge=Math.ceil(rate*.08),gap=Math.ceil(rate*.5);
  let last=-1,from=0;
  const spans=[];
  for(let i=0;i<n;i++){
   if(Math.abs(left[i])<.00012&&Math.abs(right[i])<.00012)continue;
   if(last<0)from=i>=edge?i-pad:0;
   else if(i-last-1>=gap){
    spans.push([from,last+1+pad]);
    from=i-pad;
   }
   last=i;
  }
  if(last<0)return null;
  spans.push([from,n-last-1>=edge?last+1+pad:n]);
  // This buffer was decoded solely for this conversion. Compact in place
  // to avoid another full copy of the recording on mobile.
  const channels=left===right?[left]:[left,right];
  let length=0;
  for(const [a,b] of spans){
   for(const data of channels)data.copyWithin(length,a,b);
   length+=b-a;
  }
  return {sampleRate:rate,numberOfChannels:channels.length,length,getChannelData:i=>channels[i].subarray(0,length)};
 }
 return {resolve,fromShare,remember,recall,audioOnly,trimRecording};
})();
if(typeof module!=='undefined')module.exports=Device;
