
'use strict';
const $ = id=> document.getElementById(id);
const html = s=> String(s??'').replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'})[c]);
const icons={
  chevron:'M9 5l7 7-7 7',
  backArrow:'M15 5l-7 7 7 7',
  blocks:'M5 3h4q1 0 1 1v5q0 1-1 1H4q-1 0-1-1V5q0-2 2-2ZM17.5 3a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7ZM4 14h5q1 0 1 1v5q0 1-1 1H5q-2 0-2-2v-4q0-1 1-1ZM15 14h5q1 0 1 1v4q0 2-2 2h-4q-1 0-1-1v-5q0-1 1-1Z',
  lockSmall:'M6 10h12a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2ZM8 10V7a4 4 0 1 1 8 0v3M12 14v3',
  arrow:'M4 12h16 M14 6l6 6-6 6',
  clipboard:'M8 5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3 M8 3h8v5H8z M8 13h8m-8 4h5',
  eye:'M2 12Q12-4 22 12Q12 28 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
  eyeOff:'M2 2l20 20M7 6q9-4 15 6l-3 4m-3 2Q8 22 2 12l2-3',
  add:'M12 5v14M5 12h14',
  local:'M6 4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z M12 6v8 M9 11l3 3 3-3 M11 18h2',
  pip:'M9 19H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v3M12 12h10v8H12zM6 8l3 3m0-3v3H6',
  share:'M12 15V2m-5 5 5-5 5 5M6 10H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V11a1 1 0 0 0-1-1h-2',
  screen:'M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2 M10 9l5 3-5 3Z',
  home:'M3.3 10.1 10.7 4q1.3-1.1 2.6 0l7.4 6.1v9.1q0 1.6-1.6 1.6h-4.4v-6.2H9.3v6.2H4.9q-1.6 0-1.6-1.6z',
  search:'M18 10.6a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5',
  library:'M4 3.7v16.6M9 3.7v16.6M14 4.5l6.3 15.2',
  heart:'M12 20.6C8.5 18.1 2.2 14.1 2.2 8.9 2.2 3.3 8.6 1.4 12 6.1 15.4 1.4 21.8 3.3 21.8 8.9 21.8 14.1 15.5 18.1 12 20.6Z',
  plus:'M12 4v16M4 12h16', close:'M6 6l12 12M6 18 18 6',
  chart:'M4.5 20v-6.5m5 6.5V8m5 12V3.5m5 16.5V10',
  playlist:'M3 5h16M3 11h10M3 17h7m7 .5V9l4 1.4M17 17.5a3 2.5 0 1 1-6 0 3 2.5 0 1 1 6 0',
  queue:'M3 5h17M3 11h10M3 17h7m5-4v8l6-4z',
  file:'M2.5 7a2 2 0 0 1 2-2H10l2 2h7.5a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2ZM3 10h18',
  user:'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 20a8.6 6 0 0 1 16 0',
  support:'M3 7h14v6a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6zM17 9h1.7a3 3 0 0 1 0 6H17M7 2v1.7M12 2v1.7',
  stars:'M10 3c0 5.2 2.8 9 8 9-5.2 0-8 3.8-8 9 0-5.2-2.8-9-8-9 5.2 0 8-3.8 8-9Zm9-1v6m-3-3h6m-3 11v4m-2-2h4',
  settings:'M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2.4 2.4 0 1 1-4.8 0 2.4 2.4 0 1 1 4.8 0Zm6.8 10a2.4 2.4 0 1 1-4.8 0 2.4 2.4 0 1 1 4.8 0Z',
  time:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0Zm-9-5v5l3.5 2',
  link:'m9 15 6-6m-4-1.8 2.9-2.9a4.2 4.2 0 0 1 6 6L17 13.2M7 10.8l-2.9 2.9a4.2 4.2 0 0 0 6 6l2.9-2.9',
  more:'M5 12h.01M12 12h.01M19 12h.01',
  wave:'M2 10v4m4-8v12m4-15v18m4-14v10m4-12v14m4-9v4',
  play:'M7 4.7Q7 3 8.6 4l12 7q1.5 1 0 2l-12 7Q7 21 7 19z',
  pause:'M6 4h3.5v16H6zM14.5 4H18v16h-3.5z',
  prev:'M5 5h1.3v14H5zM19 5 8 12l11 7z',next:'M17.7 5H19v14h-1.3zM5 5l11 7-11 7z',
  shuffle:'M3 6h2c6 0 8 12 14 12h2m-3-3 3 3-3 3M3 18h2c2.2 0 3.8-1.5 5-3.2M14 9c1.4-2 3-3 5-3h2m-3 3 3-3-3-3',
  repeat:'M3 11V9c0-2 1.4-3 3-3h14m-3-3 3 3-3 3M21 13v2c0 2-1.4 3-3 3H4m3 3-3-3 3-3',
  speaker:'M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14',
  muted:'M3 9h4l5-4v14l-5-4H3zM16 10l5 5m0-5-5 5',
  expand:'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5',
  check:'m4 12 5 5L20 6',info:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 11v5m0-9v.4',
  note:'M9 17V5l11-2v12M9 17a3.3 2.7 0 1 1-6.6 0 3.3 2.7 0 1 1 6.6 0Zm11-2a3.3 2.7 0 1 1-6.6 0 3.3 2.7 0 1 1 6.6 0Z',
  tiktok:'M13 2h3.4a5.6 5.6 0 0 0 5.1 5.2v3.4a9 9 0 0 1-5.1-1.7v6.6a6.7 6.7 0 1 1-7.5-6.6v3.6a3.2 3.2 0 1 0 4.1 3z'
};
const icon=(name,size=21,fill=false)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${fill||['play','pause','prev','next','tiktok'].includes(name)?'currentColor':'none'}" stroke="currentColor" stroke-width="${name==='more'?3.2:name==='tiktok'?.5:1.75}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[name]}"/></svg>`;
const btn=(action,label,glyph='',style='',extra='')=>`<button type="button" class="${style}" data-act="${action}" ${extra}>${glyph?icon(glyph,20):''}${html(label)}</button>`;
const ib=(act,label,glyph,cls='',size=21,extra='')=>`<button type="button" class="ib ${cls}" data-act="${act}" title="${html(label)}" aria-label="${html(label)}" ${extra}>${icon(glyph,size)}</button>`;
const artwork=idx=>`art/cover-${idx}.webp`;
const cover=(idx,cls='')=>`<img class="cover ${cls}" src="${artwork(idx)}" alt="">`;
const brand=`<svg width="35" height="32" viewBox="0 0 37 32" fill="currentColor" aria-hidden="true"><path d="M7 2h30l-6.5 6.3H.5zm8 9h12L15 22H3zm-8 14h28l-6 6H.5z"/></svg>`;
let scope="";
const storage = {
  get(key,fallback=''){try{return localStorage.getItem(scope+key)??fallback}catch{return fallback}},
  json(key,fallback=[]){try{return JSON.parse(this.get(key))??fallback}catch{return fallback}},
  set(key,value){try{localStorage.setItem(scope+key,value);return true}catch{warn('Browser storage is blocked. Changes will last for this session only.');return false}}
};
const audio=$('audio'), modal=$('modal');
if(!modal.showModal){
  modal.showModal=()=>{modal.open=true;modal.setAttribute('open','')};
  modal.close=()=>{modal.open=false;modal.removeAttribute('open');modal.dispatchEvent(new Event('close'))};
}
let db, tracks=[], current=null, objectUrl='', currentView='home', group='all', query='', playingList=[], notifyTimer;
let lists=[], profile='', recent=[];
let shuffle=storage.get('zigs.shuffle')==='on', repeat=storage.get('zigs.repeat')==='on', bg=storage.get('background','low');
// Keep saved metadata and playlist IDs intact, but never offer preview players.
const available=t=>!!t.blob||!['Spotify','Apple Music'].includes(t.source);
let hiddenLinks=new Map();
const get=id=>tracks.find(t=>t.id===id);
const listById=id=>lists.find(l=>l.id===id);
const newId=()=>self.crypto?.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2);
const saveLists=()=>storage.set('zigs.playlists',JSON.stringify(lists));
const art=t=>{
 if(t.art!=null)return t.art;
 if(t.source==='TikTok'){
  const last=Number(tikLink(t.url)?.id?.slice(-4));
  return Number.isFinite(last)?last%6:Math.abs(t.imported||0)%6;
 }
 return t.source?5:3;
};
const idArg=t=>`data-id="${html(t.id)}"`;
function warn(msg){$('storageNotice').textContent=msg;$('storageNotice').hidden=false}
function toast(msg){
  clearTimeout(notifyTimer);$('notice').textContent=msg;$('notice').classList.add('show');
  notifyTimer=setTimeout(()=>$('notice').classList.remove('show'),3100);
}
function startDB(){
  return new Promise(resolve=>{
    let finished=false;
    const finish=(connection,data=[])=>{
      if(finished){connection?.close();return}
      finished=true;db=connection;hiddenLinks=new Map(data.filter(t=>!available(t)).map(t=>[t.id,t]));tracks=data.filter(available).sort(Library.byRecent);
      if(!db)warn('Storage is unavailable here. You can try the player, but this session won’t be saved.');
      resolve();
    };
    try{
      const req=indexedDB.open('zigs-music'+scope,1);
      req.onupgradeneeded=()=>req.result.createObjectStore('tracks',{keyPath:'id'});
      req.onsuccess=()=>{
        try{
          const load=req.result.transaction('tracks').objectStore('tracks').getAll();
          load.onsuccess=()=>finish(req.result,load.result);load.onerror=()=>finish();
        }catch{finish()}
      };
      req.onerror=req.onblocked=()=>finish();
      setTimeout(()=>finish(),4500);
    }catch{finish()}
  });
}
let ready;
function initLibrary(space){
  scope=space?'zigs.'+space+'.':'';
  lists=storage.json('zigs.playlists');recent=storage.json('zigs.recent');
  ready=startDB();
  ready.then(()=>{if(unlockKey?.cloud)syncLinks()});
  ready.then(()=>{if(unlockKey&&!modal.open&&currentView!=='search'){restoreTrack();if(currentView==='home')loadChart();render()}});
}
async function change(items,remove,remote=false){
  await ready;
  if(db)await new Promise((ok,fail)=>{
    const tx=db.transaction('tracks','readwrite'), store=tx.objectStore('tracks');
    tx.oncomplete=ok;tx.onabort=()=>fail(tx.error||new Error('Write failed'));
    try{if(remove)store.delete(remove); for(const t of items)store.put(t)}
    catch(e){tx.abort();fail(e)}
  });
  if(!remote&&unlockKey?.cloud){
    const modified=items.filter(t=>JSON.stringify(publicRow(t))!==JSON.stringify(publicRow(get(t.id))));
    logLinks(modified,remove&&get(remove));
  }
  const next=new Map(tracks.map(t=>[t.id,t]));
  if(remove)next.delete(remove);
  for(const t of items)next.set(t.id,t);
  tracks=[...next.values()].sort(Library.byRecent);
}
// Only canonical TikTok links and their titles and likes can enter the
// sync queue. Audio, lyrics, profile passwords and guest libraries stay out.
let syncing=null,writeTimer,lastPull=0,editSeq=0;
function publicRow(t){
 if(t?.source!=='TikTok')return null;
 const link=tikLink(t.url);
 if(!link?.embed||!/^tt:p:\d{10,24}$/.test(link.id))return null;
 return {post_id:link.id.slice(5),post_url:link.url,title:t.name.slice(0,100),liked:!!t.fav,added:Math.trunc(t.imported)};
}
function logLinks(items,removed){
 if(!unlockKey?.cloud)return;
 const queue=storage.json('edits',{});let changed=false;
 function put(t,del=false){
  const row=publicRow(t);if(!row)return;
  queue[row.post_id]=del?null:row;changed=true;
 }
 if(removed)put(removed,true);
 for(const item of items)put(item);
 if(!changed)return;
 editSeq++;
 storage.set('edits',JSON.stringify(queue));
 clearTimeout(writeTimer);writeTimer=setTimeout(()=>syncLinks(false),200);
}
async function syncLinks(pull=true,manual=false){
 if(!unlockKey?.cloud)return;
 if(navigator.onLine===false){if(manual)toast('Offline. Your changes will sync when you reconnect.');return}
 if(syncing){await syncing;if(!unlockKey?.cloud)return}
 const user=unlockKey.cloud,version=editSeq,batch=storage.json('edits',{});
 if(!pull&&!Object.keys(batch).length)return;
 const job=(async()=>{
  try{
   const rows=await Accounts.links(batch,pull);
   if(user!==unlockKey?.cloud)return;
   const pending=storage.json('edits',{});
   for(const [id,value] of Object.entries(batch))if(JSON.stringify(value)===JSON.stringify(pending[id]))delete pending[id];
   storage.set('edits',JSON.stringify(pending));
   if(rows&&version===editSeq){
    const previous=new Set(storage.json('synced',[])),seen=new Set(),updates=[];
    const existing=new Map(tracks.filter(t=>t.source==='TikTok').map(t=>[tikLink(t.url)?.id,t]));
    for(const row of rows){
     const post=tikLink(row.post_url);
     if(!post?.embed||post.id!=='tt:p:'+row.post_id||typeof row.title!=='string')continue;
     seen.add(post.id);
     const old=existing.get(post.id);
     if(old&&old.name===row.title&&old.fav===row.liked&&old.imported===row.added)continue;
     const t=old||Library.newLink(post,null,row.title,row.added);
     updates.push({...t,name:row.title,fav:row.liked,imported:row.added});
    }
    const deleted=[...previous].filter(id=>!seen.has(id)).map(id=>existing.get(id)).filter(t=>t&&!t.blob&&current!==t.id);
    if(updates.length)await change(updates,null,true);
    for(const t of deleted)if(version===editSeq)await change([],t.id,true);
    storage.set('synced',JSON.stringify([...seen]));
    lastPull=Date.now();
    if((updates.length||deleted.length)&&!modal.open&&!$('homeUrl')?.value&&currentView!=='search'){loadChart();render()}
   }else if(!rows){
    const synced=new Set(storage.json('synced',[]));
    for(const [id,value] of Object.entries(batch))value?synced.add('tt:p:'+id):synced.delete('tt:p:'+id);
    storage.set('synced',JSON.stringify([...synced]));
   }
   if(manual)toast('TikTok links synced');
  }catch(err){
   if(manual||Object.keys(batch).length)toast('Sync paused. Your library is still on this device.');
  }
 })();
 syncing=job;
 try{await job}finally{if(syncing===job)syncing=null}
}
window.addEventListener('online',()=>syncLinks());
document.addEventListener('visibilitychange',()=>{
 if(!document.hidden&&Date.now()-lastPull>60000)syncLinks();
});

const groups=[
  ['recent','Recently added','time',0], ['likes','Liked songs','heart',1], ['tiktok','TikTok imports','tiktok',2],
  ['files','Local files','file',3], ['playlists','Playlists','playlist',4]
];
function members(key){
  if(key==='likes')return tracks.filter(t=>t.fav);
  if(key==='files')return tracks.filter(t=>t.blob);
  if(key==='tiktok')return tracks.filter(t=>t.source==='TikTok');
  if(key==='music')return tracks.filter(t=>t.source&&t.source!=='TikTok');
  if(key==='history')return recent.map(get).filter(Boolean);
  if(listById(key))return listById(key).ids.map(get).filter(Boolean);
  return tracks;
}
function findResults(){
  const q=query.toLowerCase().trim();
  return tracks.filter(t=>[t.name,t.source,t.creator,t.url,t.ext].some(v=>v?.toLowerCase().includes(q)));
}
function enterPanel(el,y=10){
 if(!el||reduce.matches||document.hidden)return;
 el.getAnimations?.().filter(a=>a.id==='reveal').forEach(a=>a.cancel());
 el.animate?.([{opacity:.42,transform:'translateY('+y+'px)'},{opacity:1,transform:'translateY(0)'}],{id:'reveal',duration:330,easing:'cubic-bezier(.2,.82,.22,1)'});
}
function navigate(view,nextGroup='all'){
  if(modal.open)modal.close();
  currentView=view;group=nextGroup;query='';
  // A fresh content region avoids retaining an inert subtree after a modal
  // or third-party iframe closes. Keep the player and its media untouched.
  const page=$('page');
  if(page.replaceWith){
    const fresh=document.createElement('div');fresh.id='page';page.replaceWith(fresh);
  }
  if(view==='home')loadChart(false);
  render();window.scrollTo(0,0);
  enterPanel($('page').firstElementChild,7);
  if(view==='home'&&location.hash)offerConnection().catch(failed);
  if(view==='search')$('search').focus({preventScroll:true});
}
function navigation(){
  const lib=currentView==='library',list=lib&&listById(group);
  const items=[
   ['home','Home','home',currentView==='home'],
   ['search','Search','search',currentView==='search'],
   ['library','Your Library','library',lib&&!list&&!['likes','history'].includes(group)],
   ['likes','Liked songs','heart',lib&&group==='likes'],
   ['history','History','time',lib&&group==='history']
  ];
  const nav=([act,label,glyph,on])=>`<button type="button" class="navlink${on?' active':''}" data-act="${act}" ${on?'aria-current="page"':''} ${['menu','import'].includes(act)?'aria-haspopup="dialog"':''}>
    <span class="navGlyph">${icon(glyph,22)}</span><span>${label}</span></button>`;
  const rail=$('rail'),mobile=$('mobile');
  const index=items.findIndex(i=>i[3]);
  rail.style.setProperty('--route',Math.max(0,index));
  rail.classList.toggle('onList',index<0);
  rail.innerHTML=`<button class="brand" data-act="home" aria-label="Zigs Music home">${brand}<span>Zigs Music</span></button>
    <button class="addMusic" data-act="import" aria-haspopup="dialog">${icon('plus',20)}Import music</button>
    <nav aria-label="Main" class="railNav">${items.map(nav).join('')}</nav>
    <div class="railLists"><div class="spread">${btn('playlists','Playlists','','railTitle')}${ib('newList','New playlist','plus','',18)}</div>
      ${lists.length?lists.map(l=>`<button class="navlink ${list?.id===l.id?'active':''}" data-act="collection" ${list?.id===l.id?'aria-current="page"':''} ${idArg(l)}>${cover(l.art)}<span>${html(l.name)}</span></button>`).join(''):btn('newList','Create playlist','playlist','navlink')}
    </div>
    <div class="railEnd">
     <button class="railMenu" data-act="menu" aria-haspopup="dialog"><span class="railArt" aria-hidden="true">${cover(avatar||0)}<i></i></span>
       <span>Menu</span>${icon('blocks',18)}</button>
     ${btn('settings','Settings','settings','navlink')}
    </div>`;
  mobile.style.setProperty('--route',lib?3:currentView==='search'?1:0);
  mobile.innerHTML=[items[0],items[1],['import','Import','plus',false],['library','Library','library',lib],['menu','Menu','blocks',false]].map(nav).join('');
}
function openMenu(){
 const cards=[
  ['likes','Liked songs','heart',1,'255,159,153'],
  ['history','History','time',0,'130,178,255'],
  ['playlists','Playlists','playlist',4,'255,197,122'],
  ['tiktok','TikTok imports','tiktok',2,'136,213,225']
 ];
 const identity=unlockKey===true?'Sign in or create an account':unlockKey?.cloud?'View and edit profile':'Profile on this device';
 const quick=[['queue','Play queue','queue'],['appearance','Appearance','stars'],['settings','Settings','settings'],['support','Supporter Hub','support']];
 show('Menu',`<div class="menuSurface">
   <button class="menuProfile" data-act="profile"><span class="menuFace">${avatarContent(avatar,profile)}</span>
    <span class="title"><strong>${html(profile||'Profile')}</strong><small>${identity}</small></span>${icon('chevron',19)}</button>
   <div class="menuActions">${btn('import','Import music','plus','addMusic')}${btn('newList','New playlist','playlist','newMusic')}</div>
   <div class="albumMenu">${cards.map(([key,label,glyph,pic,tint],i)=>{
    const count=key==='playlists'?lists.length:members(key).length;
    return `<button data-act="${key}" class="albumJump" style="--ink:${tint};--delay:${i}" aria-label="${label}, ${count} ${key==='playlists'?'playlist':'track'}${count===1?'':'s'}">
     <span class="jumpCount">${icon(glyph,17)}${count}</span><strong>${label}</strong>
     <span class="jumpArt" aria-hidden="true"><i></i>${cover(pic)}</span></button>`;
   }).join('')}</div>
   <div class="menuTools">${quick.map(([act,title,glyph])=>btn(act,title,glyph,'toolJump')).join('')}</div>
  </div>`,'menu');
}
function closeMenu(){
 if(!modal.open||formAction!=='menu'||reduce.matches||!modal.animate)return modal.close();
 const exiting=modal.animate([{opacity:1,transform:'translateY(0)'},{opacity:0,transform:'translateY(24px)'}],{duration:135,easing:'ease-in',id:'exitMenu'});
 exiting.onfinish=()=>{if(modal.open&&formAction==='menu')modal.close()};
}
let menuSwipe;
modal.addEventListener('touchstart',event=>{
 menuSwipe=null;
 if(formAction!=='menu'||modal.scrollTop>0||event.touches.length!==1||event.target.closest('button'))return;
 const y=event.touches[0].clientY;
 if(y-modal.getBoundingClientRect().top<=72)menuSwipe={x:event.touches[0].clientX,y};
},{passive:true});
modal.addEventListener('touchend',event=>{
 const from=menuSwipe;menuSwipe=null;
 if(!from||formAction!=='menu')return;
 const end=event.changedTouches[0];
 if(end.clientY-from.y>44&&Math.abs(end.clientX-from.x)<70)closeMenu();
},{passive:true});
modal.addEventListener('touchcancel',()=>menuSwipe=null,{passive:true});

function render(){
  navigation();
  const home=currentView==='home',search=currentView==='search';
  const title=home?'Home':search?'Search':'Your Library';
  $('head').innerHTML=`<h1>${home?`<span class="mobileBrand">${brand} Zigs Music</span><span class="desktopTitle">Home</span>`:title}</h1>
   ${home?`<button class="find" data-act="search">${icon('search',19)}Search your library<kbd>/</kbd></button>`:''}
   ${currentView==='library'?btn('import','Import','plus','primary','id="import"'):''}
   ${ib('appearance','Appearance','stars','cosmic')}
   <button class="avatar" aria-label="Profile" title="${html(profile||'Profile')}" data-act="profile">${avatarContent(avatar,profile)}</button>`;
  if(home)homePage();else if(search)searchPage();else libraryPage();
  renderPlayer();
}
let sharedTop=[],chartError=false;
function loadChart(refresh=true){
  if(!unlockKey)return;
  sharedTop=tracks.filter(t=>t.source==='TikTok'&&t.plays>0)
    .sort((a,b)=>b.plays-a.plays||b.lastPlay-a.lastPlay).slice(0,10);
  if(refresh&&currentView==='home')homePage();
}
async function recordListen(t){
  if(!unlockKey||t?.source!=='TikTok')return;
  const item=get(t.id);if(!item)return;
  try{await change([{...item,plays:(item.plays||0)+1,lastPlay:Date.now()}]);loadChart()}
  catch{toast('Couldn’t save this play.')}
}
let localMeter,embedded;
audio.addEventListener('timeupdate',()=>{syncRun();localMeter?.(localPosition(),localDuration(),!audio.seeking&&!audio.muted&&audio.volume>0)});
audio.addEventListener('seeking',()=>{syncRun();localMeter?.(localPosition(),localDuration(),false)});
window.addEventListener('message',e=>{
  if(!embedded||e.origin!=='https://www.tiktok.com'||e.source!==embedded.frame.contentWindow)return;
  let m=e.data;
  if(typeof m==='string'){try{m=JSON.parse(m)}catch{return}}
  if(!m?.['x-tiktok-player'])return;
  tikEvent(m);
});
setInterval(()=>{if(!document.hidden&&currentView==='home')loadChart()},60000);
function chartRows(items){
  return '<div class="rows">'+items.map((post,i)=>{
    const mine=get(post.id), t=mine||post;
    return `<article class="track">
      <button class="openTrack" data-act="chartOpen" ${idArg(t)}>
        <span class="rank">${String(i+1).padStart(2,'0')}</span>
        <span class="thumb">${cover(mine?art(t):i%6)}<span>${icon('play',18)}</span></span>
        <span class="title"><strong>${html(t.name)}</strong><small>${html(post.creator||'TikTok')} · ${html(post.id.split(':').pop().slice(-6))}</small></span>
      </button>
      <span class="metric">${post.plays.toLocaleString()} ${post.plays===1?'play':'plays'}</span>
      ${mine?ib('more','Options for '+t.name,'more','',20,idArg(t)):ib('saveChart','Add to Your Library','plus','',20,idArg(t))}
    </article>`;
  }).join('')+'</div>';
}

const trackCover=t=>cover(art(t));
function lyricSearch(t){
 return `<a class="textbtn wide" href="https://genius.com/search?q=${encodeURIComponent([t.name,t.creator].filter(Boolean).join(' '))}" target="_blank" rel="noopener noreferrer">${icon('search',17)}Find lyrics online</a>`;
}
function lyricEditor(t){
 show('Import lyrics',`<strong>${html(t.name)}</strong><p>Choose an LRC file for timed lines or paste lyrics you have permission to use. Plain text scrolls manually.</p>
 <input id="lineFile" type="file" accept=".lrc,.txt,text/plain" aria-label="Choose a lyrics file">
 <textarea id="lineText" aria-label="Lyrics text" maxlength="100000" placeholder="Paste lyrics or timestamped LRC text">${html(t.lyrics||'')}</textarea>
 ${btn('storeLines','Save lyrics','','primary wide',idArg(t))}${lyricSearch(t)}
 ${t.lyrics?btn('clearLines','Remove lyrics','','danger wide',idArg(t)):''}`);
 const box=$('lineText');
 $('lineFile').onchange=async e=>{
   const f=e.target.files[0];if(!f)return;
   if(f.size>400000||!/[.](lrc|txt)$/i.test(f.name))return error('Choose a small .lrc or .txt file.');
   try{const value=await f.text();if(value.length>100000)return error('Limit lyrics to 100,000 characters.');box.value=value;error('')}
   catch{error('Couldn’t read this file. Try pasting the text.')}
 };
}
function parseLines(raw){
 const lines=[],plain=[];
 const offset=Number(raw.match(/\[offset:([+-]?\d+)\]/i)?.[1]||0)/1000;
 for(const row of raw.split(/\r?\n/)){
   const tags=[...row.matchAll(/\[(\d{1,3}):([0-5]\d)(?:[.:](\d{1,3}))?\]/g)];
   if(!tags.length){if(!/^\[[a-z]+:/i.test(row.trim()))plain.push(row);continue}
   const text=row.slice(tags.at(-1).index+tags.at(-1)[0].length).trim();
   if(text)for(const tag of tags)lines.push({at:Math.max(0,+tag[1]*60 + +tag[2]+Number('0.'+(tag[3]||0))-offset),text});
 }
 return {lines:lines.sort((a,b)=>a.at-b.at),plain:plain.join('\n').trim()};
}
let lyricState;
function showLines(t){
 if(!t.lyrics)return lyricEditor(t);
 const {lines,plain}=parseLines(t.lyrics);
 const active=t.blob&&current===t.id;
 const content=lines.length?lines.map(({text,at})=>active?`<button data-act="jumpLine" data-time="${at}">${html(text)}</button>`:`<div>${html(text)}</div>`).join(''):html(plain);
 show('Lyrics',`<div class="spread"><strong>${html(t.name)}</strong>${btn('editLines','Edit','','textbtn',idArg(t))}</div>
 <div id="lyricView" class="${active&&lines.length?'timed':''}" tabindex="0">${content}</div>
 ${active?timeline()+transport():t.blob?btn('startLines','Play with lyrics','play','primary wide',idArg(t)):''}
 ${lyricSearch(t)}`,'lyrics',t.id);
 lyricState={id:t.id,lines,last:-2};
 updateProgress();
}
function followLines(){
 const box=$('lyricView');
 if(!box||!lyricState||lyricState.id!==current||!lyricState.lines.length)return;
 let index=-1;
 for(const l of lyricState.lines){if(l.at>localPosition()+.03)break;index++}
 if(index===lyricState.last)return;
 box.children[lyricState.last]?.classList.remove('lit');
 lyricState.last=index;
 const line=box.children[index];
 line?.classList.add('lit');
 box.scrollTo({top:line?line.offsetTop-box.clientHeight/2+line.clientHeight/2:0,behavior:reduce.matches?'instant':'smooth'});
}

function homePage(){
  const top=sharedTop,history=members('history').slice(0,5);
  const old=$('homeUrl');
  if(old&&(document.activeElement===old||old.value))return;
  $('page').innerHTML=`<section class="quickImport" aria-label="TikTok import">
    <div class="heroCopy">
      <div class="heroKicker">${icon('tiktok',16)} TikTok</div>
      <h2>Import a sound</h2>
      <form class="instantForm">${linkBox('homeUrl')}</form>
      <button class="fileAction" data-act="audioImport">${icon('file',17)} Choose a file instead ${icon('arrow',15)}</button>
    </div>
    </section>
    ${history.length?`<section class="section recents"><div class="spread"><h2>Recently played</h2>${btn('history','View all','','textbtn')}</div>
     <div class="historyShelf">${history.map(t=>`<button type="button" class="historySong" data-act="pickHistory" ${idArg(t)}>${trackCover(t)}<span class="title"><strong>${html(t.name)}</strong><small>${t.blob?'On device':'Online'}</small></span>${icon('play',15)}</button>`).join('')}</div>
    </section>`:''}
    <section class="section collectionShelf"><div class="spread"><h2>Your library</h2>${btn('library','View all','arrow','textbtn allLink')}</div>
    <div class="grid shortcuts">${groups.map(([id,label,glyph,pic],i)=>{
     const n=id==='playlists'?lists.length:members(id).length;
     return `<button class="tile" data-act="${id}" style="--order:${i}"><span class="tilepic">${cover(pic)}</span><span class="badge">${icon(glyph,18)}</span><strong>${html(label)}</strong><small>${n} ${id==='playlists'?'playlist':'track'}${n===1?'':'s'}</small></button>`;
    }).join('')}</div></section>
    <section class="section ranking"><div class="spread"><h2>TikTok Top 10</h2>${ib('info','How the chart works','info','help',20)}</div>
     ${top.length?chartRows(top):`<div class="firstPlay"><span>${waveMark()}</span><div><strong>Start your chart</strong><small>Play a TikTok import and your most played sounds will appear here.</small></div>${btn('tikImport','Import','plus','secondary')}</div>`}
    </section>`;
  setupTikInput('homeUrl');
}
function waveMark(){
 return '<span class="waveMark" aria-hidden="true">'+[9,17,28,13,22,12,6].map((h,i)=>`<i style="--n:${i};height:${h}px"></i>`).join('')+'</span>';
}

function searchPage(){
 $('page').innerHTML=`<label class="searchbar">${icon('search',23)}<input type="search" autocapitalize="off" autocomplete="off" id="search" placeholder="Search songs, artists and playlists" aria-label="Search your library" maxlength="300" value="${html(query)}"></label><div id="results"></div>`;
 $('search').oninput=e=>{query=e.target.value;resultPage()};resultPage();
}
function resultPage(){
 const items=findResults(),matches=lists.filter(l=>l.name.toLowerCase().includes(query.trim().toLowerCase()));
 $('results').innerHTML=`${matches.length?playlistGrid(matches):''}
 ${items.length?`<section class="section"><h2>Your library</h2>${rows(items)}</section>`:matches.length?'':query.trim()?`<div class="empty">${icon('search',30)}<h2>No matches in your library</h2>${btn('audioImport','Import audio','plus','secondary')}</div>`:empty(false)}`;
}
function playlistGrid(items){
  return `<div class="grid">${items.map(l=>`<button class="tile" data-act="collection" ${idArg(l)}><span class="tilepic">${cover(l.art)}</span><strong>${html(l.name)}</strong><small>${members(l.id).length} items</small></button>`).join('')}</div>`;
}
function empty(library){
  const [glyph,label,sub,act,cta]=group==='likes'?['heart','No liked songs yet','Tap the heart next to a track or link to save it here.','library','All music']:
    group==='history'?['time','No recent plays','Play a file or open a link to see it here.','library','All music']:
    group==='playlists'?['playlist','Make your first playlist','Choose a name and a cover, then add tracks or links.','newList','Create playlist']:
    listById(group)?['playlist','This playlist is empty','Pick music from your library or import something new.',tracks.length?'pickSongs':'import',tracks.length?'Choose music':'Import music']:
    group==='tiktok'?['tiktok','No TikTok imports yet','Add a link and play it in Zigs to count toward your chart.','tikImport','Add a link']:
    group==='files'?['file','No audio files yet','Choose audio from this device to play it here.','audioImport','Choose audio']:
    group==='music'?['link','No music links yet','Pair a music link with your own audio file for full playback.','musicImport','Add a link']:
    ['wave','Your library is empty','Choose an audio file or paste a link to get started.',library?'import':'library',library?'Add music':'Open library'];
  return `<div class="empty"><span>${icon(glyph,34)}</span><h2>${label}</h2><p>${sub}</p>${btn(act,cta,'','secondary')}</div>`;
}
function libraryPage(){
  const list=listById(group),items=members(group);
  const label=list?.name||groups.find(([id])=>id===group)?.[1]||({history:'Recently played',music:'Music links',all:'All music'})[group];
  $('page').innerHTML=`<div class="chips">${[['all','All'],['likes','Liked'],['tiktok','TikTok'],['files','Local files'],['music','Music links'],['playlists','Playlists']].map(([key,l])=>btn(key,l,'',group===key?'chip chosen':'chip',`aria-pressed="${group===key}"`)).join('')}</div>
    ${modeChoice()}
    <div class="spread listHead"><h2>${html(label)}</h2><div class="line">
    ${group==='playlists'?btn('newList','New playlist','plus','textbtn'):''}
    ${list?ib('pickSongs','Choose music','plus')+ib('editList','Edit playlist','more'):''}
    ${group!=='playlists'&&items.some(canQueue)?btn('playAll','Play all','play','textbtn'):''}
    </div></div>
    ${group==='playlists'?(lists.length?playlistGrid(lists):empty(true)):items.length?rows(items):empty(true)}`;
}
function rows(items){
  return `<div class="rows">${items.map((t,i)=>{
    const src=t.source||t.ext?.toUpperCase()||'Audio';
    const extra=t.blob&&t.source==='TikTok'?' · On device':!t.blob&&t.url&&Library.parseLink(t.url)?.id.startsWith('tt:s:')?' · Tap to find':t.source==='TikTok'?' · Online':t.creator?' · '+t.creator:t.source&&t.blob?' · In Zigs':t.url?' · In-app player':' · Local file';
    return `<article class="track ${t.id===current?'current':''}" data-track="${html(t.id)}">
      <button class="openTrack" data-act="open" ${idArg(t)} aria-label="Play ${html(t.name)}">
      <span class="thumb">${trackCover(t)}<span>${icon('play',18)}</span>${waveMark()}</span>
      <span class="title"><strong>${html(t.name)}</strong><small>${html(src+extra)}</small></span></button>
      ${t.source==='TikTok'?`<span class="metric">${t.imports} ${t.imports===1?'import':'imports'}</span>`:''}
      ${ib('like',t.fav?'Unlike':'Like','heart',t.fav?'liked':'',19,idArg(t)+` aria-pressed="${!!t.fav}"`)}
      ${ib('more','Options for '+t.name,'more','',20,idArg(t))}
     </article>`;
  }).join('')}</div>`;
}


let dialogId, formAction;
function show(title,body,action='',id=''){
  const inMenu=modal.open&&(formAction==='menu'||modal.dataset.fromMenu==='yes');
  modal.dataset.fromMenu=inMenu&&action!=='menu'?'yes':'no';
  modal.dataset.panel=action;
  if(action!=='building')buildJob=null;
  if(action!=='prepared')preparedRun=null;
  modal.dataset.import=['tikImport','musicImport','audioImport','directImport','confirmTik'].includes(action)?'yes':'no';
  const back=modal.dataset.fromMenu==='yes'?ib('menu','Back to menu','backArrow','toMenu',18):'';
  dialogId=id;formAction=action;
  modal.innerHTML=`<div class="spread modalHead">${back}<h2 id="modalHeading">${html(title)}</h2>${ib('close','Close','close')}</div><div class="body">${body}</div><p id="error" role="alert"></p>`;
  if(!modal.open)modal.showModal();else enterPanel(modal.querySelector('.body'),6);
  modal.scrollTop=0;
}
function error(msg){if(modal.open)$('error').textContent=msg;else toast(msg)}
const para=msg=>`<p>${html(msg)}</p>`;
const field=(label,id,value='',placeholder='',opts='')=>`<label class="field">${label}<input id="${id}" value="${html(value)}" placeholder="${html(placeholder)}" ${opts}></label>`;
const submit=label=>`<button class="primary wide" type="submit">${html(label)}</button>`;
const choice=(act,glyph,label,sub='',extra='')=>`<button class="choice" data-act="${act}" ${extra}>${icon(glyph,22)}<span class="title"><strong>${html(label)}</strong>${sub?`<small>${html(sub)}</small>`:''}</span></button>`;
const fileTypes='audio/*,video/mp4,video/quicktime,video/webm,.mp4,.mov,.webm,.mp3,.m4a,.flac,.wav,.ogg,.aac,.opus';
const isAudio=f=>!!f&&(f.type.startsWith('audio/')||['video/mp4','video/quicktime','video/webm'].includes(f.type)||/\.(mp3|m4a|flac|wav|ogg|aac|opus|aiff|weba|mp4|mov|webm)$/i.test(f.name));
class SoundError extends Error{}
const directField=(required=false)=>`<label class="field">Direct audio or video URL ${required?'':'<span>(optional)</span>'}<input id="mediaUrl" type="url" ${required?'required':''} autocomplete="off" placeholder="https://example.org/video.mp4" maxlength="4096"></label>
<label class="trust" id="rightsRow" style="display:none"><input type="checkbox" id="rights"><span>This is my own recording or a public-domain sound.<small>Use a direct HTTPS file link that allows browser downloads. Up to 64 MB.</small></span></label>`;
function watchDirect(){
 const input=$('mediaUrl');if(!input)return;
 input.oninput=()=>{
  const shared=tikLink(input.value);
  if(shared&&formAction==='directImport'){
    importDialog('tikImport');$('url').value=shared.url;
    $('url').dispatchEvent(new Event('input'));
    return;
  }
  const active=!!input.value.trim();
  $('rightsRow').style.display=active?'flex':'none';
  $('rights').checked=false;$('rights').required=active;
  if($('attachment'))$('attachment').required=!active&&formAction==='attachSound';
 };
}
function asWave(buffer){
 const channels=Math.min(2,buffer.numberOfChannels),rate=buffer.sampleRate;
 const size=buffer.length*channels*2;
 if(!channels||!size||size>96*1024*1024)throw new SoundError('Choose a shorter clip with an audio track.');
 const data=new DataView(new ArrayBuffer(44+size));
 function tag(at,s){for(let i=0;i<s.length;i++)data.setUint8(at+i,s.charCodeAt(i))}
 tag(0,'RIFF');data.setUint32(4,size+36,true);tag(8,'WAVEfmt ');data.setUint32(16,16,true);
 data.setUint16(20,1,true);data.setUint16(22,channels,true);data.setUint32(24,rate,true);
 data.setUint32(28,rate*channels*2,true);data.setUint16(32,channels*2,true);data.setUint16(34,16,true);
 tag(36,'data');data.setUint32(40,size,true);
 for(let c=0;c<channels;c++){
  const samples=buffer.getChannelData(c);
  for(let i=0;i<samples.length;i++){
   const x=Math.max(-1,Math.min(1,samples[i]));
   data.setInt16(44+2*(i*channels+c),Math.round(x*(x<0?32768:32767)),true);
  }
 }
 return data.buffer;
}
const maxClip=64*1024*1024;
const isVideo=file=>!!file&&(file.type.startsWith('video/')||/\.(mp4|mov|webm)$/i.test(file.name));
async function soundFile(file,form,trim=false){
 if(!isVideo(file))return file;
 if(file.size>maxClip)throw new SoundError('Choose a video under 64 MB or import its audio file.');
 form.querySelector('[type=submit]').textContent=trim?'Removing gaps…':'Extracting audio…';
 try{
  const bytes=await file.arrayBuffer();
  const aac=Device.audioOnly(bytes);
  if(aac&&!trim)return new File([aac],file.name.replace(/\.[^.]+$/,'')+'.m4a',{type:'audio/mp4'});
  if(trim&&aac&&aac.size>12*1024*1024)throw new SoundError('Try a shorter recording or turn off gap removal.');
  const ctx=new OfflineAudioContext(2,1,44100);
  let buffer=await ctx.decodeAudioData(aac?await aac.arrayBuffer():bytes);
  if(trim){
   buffer=Device.trimRecording(buffer);
   if(!buffer)throw new SoundError('This recording is silent. Choose a clip that includes sound.');
  }
  return new File([asWave(buffer)],file.name.replace(/\.[^.]+$/,'')+'.wav',{type:'audio/wav'});
 }catch(e){
  if(e instanceof SoundError)throw e;
  throw new SoundError(trim?'Couldn’t remove the gaps. Turn off gap removal or choose an audio file.':'This browser could not extract the audio. Try an MP4 with AAC sound or an audio file.');
 }
}
async function downloadSound(value,form){
 if(!$('rights')?.checked)throw new SoundError('Confirm the recording is yours or in the public domain.');
 let url;try{url=new URL(value)}catch{}
 if(!url||url.protocol!=='https:'||url.username||url.password||Library.parseLink(value))throw new SoundError('Paste a direct HTTPS audio or video file URL, not a share page.');
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),45000);
 const cancel=()=>controller.abort();
 modal.addEventListener('close',cancel,{once:true});
 try{
  const label=form.querySelector('[type=submit]');label.textContent='Saving sound…';
  const r=await fetch(url,{credentials:'omit',referrerPolicy:'no-referrer',signal:controller.signal,cache:'no-store'});
  if(!r.ok||!r.body)throw new SoundError('The file is unavailable. Choose a file from your device.');
  const mime=(r.headers.get('content-type')||'').split(';')[0].toLowerCase();
  const ext=({'audio/mpeg':'mp3','audio/mp3':'mp3','audio/mp4':'m4a','audio/x-m4a':'m4a','audio/wav':'wav','audio/x-wav':'wav','audio/ogg':'ogg','audio/flac':'flac','audio/aac':'aac','video/mp4':'mp4','video/quicktime':'mov','video/webm':'webm','audio/webm':'weba'})[mime];
  if(typeof ext!=='string')throw new SoundError('This address did not return a supported media file. Choose the file from your device instead.');
  const length=Number(r.headers.get('content-length')),chunks=[];
  if(length>maxClip)throw new SoundError('This file exceeds 64 MB.');
  const reader=r.body.getReader();let total=0;
  while(true){
   const {done,value}=await reader.read();if(done)break;
   total+=value.length;
   if(total>maxClip)throw new SoundError('This file exceeds 64 MB.');
   chunks.push(value);
   label.textContent='Saving '+(total/1048576).toFixed(1)+' MB';
  }
  if(!total)throw new SoundError('This file is empty.');
  return new File(chunks,'Sound.'+ext,{type:mime});
 }catch(e){
  if(e instanceof SoundError)throw e;
  throw new SoundError('This site did not allow the download or the connection failed. Choose a file from your device.');
 }finally{clearTimeout(timer);controller.abort();modal.removeEventListener('close',cancel)}
}
async function attachment(form){
 const local=$('attachment')?.files[0],url=$('mediaUrl')?.value.trim();
 if(local&&url)throw new SoundError('Choose either a file or a direct URL.');
 const file=url?await downloadSound(url,form):local;
 if(!modal.open||!form.isConnected)throw new SoundError('Cancelled');
 if(file&&(!isAudio(file)||!file.size))throw new SoundError('Choose an audio or video file.');
 const result=await soundFile(file,form);
 if(!modal.open||!form.isConnected)throw new SoundError('Cancelled');
 return result;
}
function tikLink(value){
 const raw=String(value).trim();
 const url=raw.match(/https?:\/\/(?:vm\.|vt\.|m\.|www\.)?tiktok\.com\/[^\s<>"']+/i)?.[0].replace(/[),.!?]+$/,'')||raw;
 const parsed=Library.parseLink(url);
 return parsed?.source==='TikTok'?parsed:null;
}
function fullPost(value){
 const raw=String(value).trim();
 return /^\d{10,24}$/.test(raw)?tikLink('https://www.tiktok.com/video/'+raw):tikLink(raw);
}
async function offerConnection(){
 if(location.hash==='#import'&&unlockKey&&ready){
  const active=ready;await active;
  if(!unlockKey||active!==ready||modal.open||location.hash!=='#import')return;
  history.replaceState(null,'',location.pathname+location.search);
  importDialog('tikImport');return;
 }
 const local=location.hash.match(/^#local=(\d{6})$/);
 if(local&&unlockKey&&ready){
  const active=ready;
  await active;
  if(!unlockKey||active!==ready||modal.open||location.hash!==local[0])return;
  history.replaceState(null,'',location.pathname+location.search);
  navigate('library','tiktok');
  pendingTik=null;
  const code=local[1],label='TikTok · '+code;
  const matches=tracks.filter(t=>{
   if(t.source!=='TikTok')return false;
   const post=tikLink(t.url);
   return post?.embed?post.id.endsWith(code):!t.url&&t.name===label;
  });
  if(matches.length>1){
   return show('Choose the matching track',matches.map(t=>choice(t.blob?'open':'localTik',t.blob?'play':'local',t.name,t.url||'On device',idArg(t))).join(''));
  }
  const t=matches[0];
  if(t?.blob)return show('Already on this device',choice('open','play',t.name,'Play saved audio',idArg(t)));
  localTik(t);
  if(!t){
   $('offlineTitle').value=label;
   $('localHint').textContent='No matching post in this browser. Save a new sound here or open this link in your original browser and profile.';
  }
  return;
 }
 const link=location.hash.match(/^#connect=(vm|vt)\.([\w-]{3,80})\.(\d{10,24})$/);
 if(!link||!unlockKey||!ready)return;
 const active=ready;
 await active;
 if(!unlockKey||active!==ready||modal.open||location.hash!==link[0])return;
 const short=tikLink('https://'+link[1]+'.tiktok.com/'+link[2]+'/');
 const post=fullPost(link[3]);
 if(!short||!post?.embed)return;
 const item=tracks.find(t=>t.url===short.url||t.shortUrl===short.url);
 history.replaceState(null,'',location.pathname+location.search);
 if(item?.blob){navigate('library','tiktok');toast('Already on this device.');return}
 navigate('library','tiktok');previewPost(post,short);
}
window.addEventListener('hashchange',()=>offerConnection().catch(failed));
function postFromMetadata(meta){
 for(const candidate of [meta?.data?.url,meta?.url,meta?.data?.canonical,meta?.data?.canonicalUrl,meta?.data?.publisherUrl]){
  const url=tikLink(candidate||'');
  if(url?.embed)return url;
 }
 const product=typeof meta?.embed_product_id==='string'?meta.embed_product_id:'';
 if(/^\d{10,24}$/.test(product))return fullPost(product);
 const id=String(meta?.html||'').match(/data-video-id\s*=\s*["'](\d{10,24})["']/i)?.[1];
 if(id)return tikLink('https://www.tiktok.com/video/'+id);
 const cited=String(meta?.html||'').match(/cite=["'](https:\/\/[^"']+)["']/i)?.[1];
 const post=tikLink(cited||'');
 return post?.embed?post:null;
}
function showShort(track){
 const link=tikLink(track.url);
 if(link?.id.startsWith('tt:s:'))findShared(link.url);
}
function findShared(value){
 importDialog('tikImport');
 const input=$('url');input.value=value;
 input.form.requestSubmit();
}
function linkBox(id){
 return `<div class="linkBox">${icon('link',20)}
 <input id="${id}" aria-label="TikTok link" placeholder="Paste a TikTok link" inputmode="url" autocomplete="off" autocapitalize="off" maxlength="2400" spellcheck="false">
 <button type="submit" class="linkGo" aria-label="Paste TikTok link">${icon('clipboard',17)} Paste</button></div>`;
}
async function pasteLink(input){
 try{
  const value=await navigator.clipboard.readText();
  if(!input.isConnected||value.trim()==='')throw Error();
  input.value=value.trim();
  input.dispatchEvent(new Event('input'));
 }catch{
  if(!input.isConnected)return;
  input.focus();error('Press and hold in the link field and choose Paste.');
 }
}
function postFrame(post){
 return `<iframe title="TikTok player" class="tt" src="${html(post.embed)}" sandbox="allow-scripts allow-same-origin allow-presentation" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin"></iframe>`;
}
function resolvedPost(link){
 if(link?.embed)return link;
 if(link?.id.startsWith('tt:s:')&&typeof Device!=='undefined')return Device.recall(storage,link);
}
// Index once per queue construction. Do not retain local files across profiles.
function savedPosts(){
 const byPost=new Map(),byShare=new Map();
 for(const t of tracks){
  if(!t.blob||t.source!=='TikTok')continue;
  const link=tikLink(t.url),id=resolvedPost(link)?.id;
  if(id&&!byPost.has(id))byPost.set(id,t);
  const share=link?.id.startsWith('tt:s:')?link:tikLink(t.shortUrl);
  if(share?.id.startsWith('tt:s:')&&!byShare.has(share.url))byShare.set(share.url,{id,t});
 }
 return {byPost,byShare};
}
function savedTwin(link,short,index=savedPosts()){
 if(!link||link.source!=='TikTok')return;
 const full=resolvedPost(link)?.id;
 if(full&&index.byPost.has(full))return index.byPost.get(full);
 const shared=link.id.startsWith('tt:s:')?link.url:short?.url;
 const local=shared&&index.byShare.get(shared);
 if(local&&(!full||!local.id||local.id===full))return local.t;
}
function existingPost(post,short){
 const local=savedTwin(post,short);
 if(local)return local;
 const full=resolvedPost(post);
 const exact=short&&tracks.find(t=>{
  if(t.url!==short.url&&t.shortUrl!==short.url)return false;
  const other=resolvedPost(tikLink(t.url));
  return !full||!other||full.id===other.id;
 });
 if(!full)return exact;
 return get(full.id)||tracks.find(t=>t.source==='TikTok'&&tikLink(t.url)?.id===full.id)||exact;
}
function preferSaved(t,index){
 if(!t||t.blob||t.source!=='TikTok')return t;
 return savedTwin(tikLink(t.url),t.shortUrl?tikLink(t.shortUrl):null,index)||t;
}
function playbackOrder(items){
 const ids=new Set(),index=savedPosts();
 return items.map(t=>preferSaved(t,index)).filter(t=>{
  if(!canQueue(t)||ids.has(t.id))return false;
  ids.add(t.id);return true;
 });
}
let pendingTik=null;
function setupTikInput(id='url'){
 const input=$(id),form=input.form,button=form.querySelector('.linkGo');
 let timer;
 const run=()=>{
  if(form.isConnected&&!button.disabled&&(id==='homeUrl'||modal.open))form.requestSubmit();
 };
 form.addEventListener('submit',e=>{
  clearTimeout(timer);
  if(!input.value.trim()){e.preventDefault();e.stopPropagation();pasteLink(input);return}
  if(id==='homeUrl'){e.preventDefault();const url=input.value;input.value='';input.dispatchEvent(new Event('input'));findShared(url)}
 });
 input.oninput=e=>{
  clearTimeout(timer);
  if($('error'))$('error').textContent='';
  const present=!!input.value.trim();
  button.innerHTML=present?'Find '+icon('arrow',17):icon('clipboard',17)+' Paste';
  button.setAttribute('aria-label',present?'Find TikTok post':'Paste TikTok link');
  if(fullPost(input.value)&&(e.inputType==='insertFromPaste'||(e.data?.length||0)>8||!e.isTrusted))timer=setTimeout(run,140);
 };
}
async function previewTik(form){
 const input=$('url'),value=input.value,link=fullPost(value);
 if(!link)return error('Choose Share → Copy link on a TikTok video and paste it here.');
 const button=form.querySelector('[type=submit]');
 const active=()=>form.isConnected&&modal.open&&input.value===value;
 input.readOnly=true;
 try{
  button.textContent='Finding…';button.setAttribute('aria-label','Finding TikTok post');button.setAttribute('aria-busy','true');
  await ready;
  if(!active())return;
  const short=link.id.startsWith('tt:s:')?link:null;
  const known=existingPost(link,short);
  if(known?.blob){modal.close();return start(known,tracks)}
  let post=link;
  if(short){
   const saved=tikLink(known?.url||'');
   post=saved?.embed?saved:Device.recall(storage,short)||Device.fromShare(value);
   if(!post)post=await Device.resolve(storage,short,postFromMetadata,scope);
   if(!active())return;
   if(!post?.embed){
    pendingTik={short,savedId:known?.id};
    return error(navigator.onLine===false?'You’re offline. Reconnect and tap Retry.':'TikTok didn’t return a public post. Tap Retry to check this link again.');
   }
  }
  return previewPost(post,short);
 }finally{
  input.readOnly=false;button.removeAttribute?.('aria-busy');
  if(form.isConnected&&modal.open){
   button.setAttribute('aria-label','Retry this link');
   button.textContent='Retry';
  }
 }
}
function previewPost(post,short){
  if(!post?.embed)return error('Enter a full TikTok video link or post ID.');
  const saved=existingPost(post,short);
  if(saved?.blob){if(short)Device.remember(storage,short,post);modal.close();return start(saved,tracks)}
  pendingTik={post,short,savedId:saved?.id};
  if(navigator.onLine===false)return localTik(saved);
  if(embedded)controlTik(false);
  pauseLocal();
  show('Is this it?',`<div class="tikPreview">${postFrame(post)}</div>
   <div class="tikCaption">${html(saved?.name||post.creator||'TikTok video')} · ${html(post.id.split(':').pop().slice(-6))}</div>
   ${modeChoice()}
   <form>${submit(saved?'Play in Zigs':'Save and play')}
    ${btn('tikImport','Back','','textbtn wide')}
   </form>
   ${saved?.blob?'':`<small class="tikHint">TikTok may pause when you switch apps. Add the file for background playback.</small>
   ${btn('localTik','Save from Photos or Files','local','secondary wide',saved?idArg(saved):'')}`}`,'confirmTik');
}
async function saveTik(form){
 const draft=pendingTik;
 if(!draft||!form.isConnected)return;
 const {post,short,savedId}=draft;

 if(!form.isConnected||draft!==pendingTik||!modal.open)return;
 const old=get(savedId)||existingPost(post,short);
 const item=Library.newLink(post,old,'',Math.max(Date.now(),(tracks[0]?.imported||0)+1));
 if(old)item.id=old.id;
 if(short)item.shortUrl=short.url;
 // Ask the already-loaded preview to play during the confirmation gesture.
 const preview=!item.blob&&modal.querySelector('.tikPreview iframe');
 const collection=listById(group);
 const context=collection?members(group):tracks;
 const upcoming=playbackOrder([item,...context.filter(t=>t.id!==item.id)]);
 // Only send the playlist after confirmation. Create it inside the tap,
 // before waiting for IndexedDB, so the browser can grant playback.
 if(!item.blob&&tikBatch(item,upcoming).length>1){
  const writing=change([item]);
  if(preview)preview.contentWindow?.postMessage({'x-tiktok-player':true,type:'pause'},'https://www.tiktok.com');
  openSource(item,upcoming,true,preview);
  const started=embedded;
  try{await writing}catch(e){
   if(embedded===started){stop();render()}
   return toast('Couldn’t save the post. Check your browser storage.');
  }
  if(short)Device.remember(storage,short,post);
  if(embedded===started){
   if(collection){collection.ids=[...new Set([...collection.ids,item.id])];saveLists()}
   if(!modal.open)navigate('library',listById(group)?group:'tiktok');
   paintNow();toast('Saved for online playback');
  }
  return;
 }
 if(preview){
  requestPlayback();
  for(const type of ['unMute','play']){
   preview.contentWindow?.postMessage({'x-tiktok-player':true,type},'https://www.tiktok.com');
  }
 }
 try{await change([item])}catch(e){
  if(preview)preview.contentWindow?.postMessage({'x-tiktok-player':true,type:'pause'},'https://www.tiktok.com');
  throw e;
 }
 if(!form.isConnected||draft!==pendingTik)return;
 if(short)Device.remember(storage,short,post);
 pendingTik=null;
 libraryAfterImport([item],'tiktok',item.blob?'Sound saved on this device':'Post saved for online playback');
 if(item.blob)return start(item,tracks);
 return openSource(item,upcoming,true,preview);
}
function localTik(t){
 const link=tikLink(t?.url||'')||pendingTik?.post||pendingTik?.short||fullPost($('url')?.value||'');
 const short=pendingTik?.short||(link?.id.startsWith('tt:s:')?link:null);
 const target=t||(link&&existingPost(link,short));
 if(target?.blob){modal.close();return start(target,tracks)}
 if(embedded&&embedded.track.id===target?.id)controlTik(false);
 const draft=pendingTik={post:link,short,savedId:target?.id};
 show('Save on this device',`<form>
 <p id="localHint" class="localHint">${link?'TikTok can pause when you switch apps. Choose the matching file once to play its audio directly in Zigs.':'Add a recording for offline and background listening.'} Leave the browser tab open.</p>
 <label class="pick localPick">${icon('file',25)}<strong id="pickLabel">Choose from Photos or Files</strong>
 <small id="fileStatus" role="status">Video up to 64 MB or an audio file</small>
 <input id="attachment" type="file" accept="${fileTypes}" required></label>
 <label id="trimRow" class="trust" hidden><input type="checkbox" id="trimGaps"><span>Remove silent gaps<small>Trim silent ends and gaps of half a second or longer in screen recordings.</small></span></label>
 ${field('Sound name','offlineTitle',target?.name||'','Name this sound','maxlength="100"')}
 ${link?`<small class="linkedPost">${icon('link',16)}${html(link.url)}</small>`:
 field('TikTok link <span>(optional)</span>','localUrl','','No link needed','maxlength="2400" autocomplete="off"')}
 <small class="tikHint">Only the audio is saved in this browser. Clearing site data removes it.</small>
 ${submit('Save and play')}</form>`,'localTik',target?.id);
 const form=modal.querySelector('form'),submitBtn=form.querySelector('[type=submit]');
 const attachmentInput=$('attachment'),trim=$('trimGaps'),label=$('fileStatus');
 submitBtn.disabled=true;
 // Do the expensive extraction before the save tap so the audio element
 // can play synchronously in that gesture, including on iPhone.
 const prepare=async()=>{
  const f=attachmentInput.files[0],job=draft.job={};
  draft.prepared=null;
  submitBtn.disabled=true;submitBtn.textContent='Save and play';
  $('error').textContent='';
  $('trimRow').hidden=!isVideo(f);
  $('pickLabel').textContent=f?.name||'Choose from Photos or Files';
  label.textContent='Video up to 64 MB or an audio file';
  if(!f)return;
  if(!isAudio(f)||!f.size)return error('Choose an audio or video file.');
  if(!$('offlineTitle').value.trim())$('offlineTitle').value=f.name.replace(/\.[^.]+$/,'').slice(0,100);
  const active=()=>draft===pendingTik&&job===draft.job&&modal.open;
  label.textContent='Preparing audio…';
  try{
   const sound=await soundFile(f,form,trim.checked);
   await ready;
   if(!active())return;
   if(!db)throw new SoundError('Enable browser storage before saving for offline play.');
   draft.prepared={file:sound,source:f};
   const bytesPerSecond=sound.type==='audio/wav'&&isVideo(f)?new DataView(await sound.slice(0,44).arrayBuffer()).getUint32(28,true):0;
   if(!active())return;
   label.textContent=bytesPerSecond?'Ready · '+((sound.size-44)/bytesPerSecond).toFixed(1)+' seconds':'Ready for playback';
   submitBtn.disabled=false;
  }catch(e){
   if(active()){label.textContent='Choose a file or change the settings';error(e instanceof SoundError?e.message:'Couldn’t open this file. Try another recording.')}
  }finally{if(active())submitBtn.textContent='Save and play'}
 };
 attachmentInput.onchange=()=>{trim.checked=false;return prepare()};
 trim.onchange=prepare;
}
async function saveLocalTik(form){
 const draft=pendingTik;
 const title=$('offlineTitle').value.trim(),raw=$('localUrl')?.value.trim();
 const link=raw?fullPost(raw):draft?.post;
 if(raw&&!link)return error('Enter a TikTok link or leave the link blank.');
 const short=draft?.short||(link?.id.startsWith('tt:s:')?link:null);
 const prepared=draft?.prepared;
 const file=prepared&&prepared.source===$('attachment').files[0]?prepared.file:await attachment(form);
 if(!db)return error('Enable browser storage before saving for offline play.');
 if(!file||!file.size)return error('Choose a video or audio file.');
 if(!form.isConnected||draft!==pendingTik||!modal.open)return;
 const known=short&&Device.recall(storage,short);
 const old=get(draft?.savedId)||(link&&existingPost(known||link,short));
 if(old?.blob)return error('Already saved locally. Use Track options to replace the file.');
 const post=link?.embed?link:known;
 const previous=tikLink(old?.url||'');
 const ref=previous?.embed?previous:post||link;
 const id=old?.id||(ref&&!get(ref.id)?ref.id:newId());
 const item={...old,id,source:'TikTok',name:title||old?.name||file.name.replace(/\.[^.]+$/,'')||'TikTok sound',
  blob:file,ext:file.name.split('.').pop(),fav:!!old?.fav,imports:old?.imports||1,
  imported:Math.max(Date.now(),(tracks[0]?.imported||0)+1)};
 if(ref){item.url=ref.url;item.creator=ref.creator||old?.creator||''}
 if(short)item.shortUrl=short.url;
 const at=embedded?.track.id===id&&!embedded.ended&&embedded.position<embedded.duration-1?embedded.position:0;
 const sequence=current===id?queue():[item,...tracks.filter(t=>t.id!==id)];
 $('attachment').disabled=true;$('trimGaps').disabled=true;
 try{
  return await start(item,sequence,at,async()=>{
   await change([item]);
   if(short&&post)Device.remember(storage,short,post);
   if(!form.isConnected||draft!==pendingTik||!modal.open){render();return}
   libraryAfterImport([item],'tiktok','Saved on this device');
  });
 }finally{
  if(form.isConnected&&draft===pendingTik){$('attachment').disabled=false;$('trimGaps').disabled=false}
 }
}
function importDialog(kind='audioImport'){
  pendingTik=null;
  const local=kind==='audioImport',music=kind==='musicImport',direct=kind==='directImport';
  show('Import music',`<div class="chips tabs">${[['tikImport','TikTok'],['audioImport','Files'],['directImport','File URL'],['musicImport','Music']].map(([key,title])=>btn(key,title,'','chip'+(key===kind?' chosen':''),`aria-pressed="${key===kind}"`)).join('')}</div>
    <form>${kind==='tikImport'?`
      <div class="pasteGuide">Copy a video link from TikTok and paste it here.</div>
      ${linkBox('url')}
      <small class="tikHint">Short links open through Zigs. Online playback uses TikTok.</small>
      <div class="orLine">or</div>
      <button type="button" class="choice" data-act="localTik" id="fromDevice">${icon('local',22)}<span class="title"><strong>Save on this device</strong><small>Choose a video or audio file for background play</small></span></button>
`:direct?`
      ${directField(true)}
      ${field('Sound name <span>(optional)</span>','name','','Name this sound','maxlength="100"')}
      ${para('Paste a direct MP4, MOV, WebM or audio file link. Zigs saves only the sound on this device. Social media pages need a separate media file.')}
      ${submit('Save sound and play')}
      ${btn('exampleClip','Use sample video','wave','textbtn wide')}`:local?`<label class="pick">${icon('file',30)}<strong id="pickLabel">Choose audio or video</strong><small>MP3, M4A, WAV, MP4, MOV or WebM</small>
      <input id="files" type="file" accept="${fileTypes}" multiple required></label>
      ${para('Zigs extracts audio from supported videos up to 64 MB. Only the sound stays in this browser.')}${submit('Import and play')}${btn('testTone','Use 15-second test tone','wave','textbtn wide')}`:
    `${field('Spotify or Apple Music link','url','','Paste a track, album or playlist link','inputmode="url" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="2400" required')}
    ${field('Title <span>(optional)</span>','name','','Give it a name','maxlength="100"')}
    <label class="field">Your audio or video<input type="file" id="attachment" accept="${fileTypes}" required></label>
    ${para('Zigs plays your own file and keeps the music link for reference.')}
    ${submit('Import and play')}`}</form>`,kind);
  if(local)$('files').onchange=e=>{$('pickLabel').textContent=e.target.files.length===1?e.target.files[0].name:e.target.files.length+' files selected'};
  else if(kind==='tikImport')setupTikInput();
  else {$(direct?'mediaUrl':'url').focus();watchDirect()}
}
function libraryAfterImport(items,key,message){
  if(listById(group)){
    const list=listById(group); list.ids=[...new Set([...list.ids,...items.map(t=>t.id)])];saveLists();
  }else group=key;
  if(currentView!=='library')navigate('library',group);
  else{modal.close();render()}
  toast(message);
}
async function handleSubmit(form){
  const key=formAction,id=dialogId;
  const name=$('name')?.value.trim();

  if(key==='tikImport')return previewTik(form);
  if(key==='confirmTik')return saveTik(form);
  if(key==='localTik')return saveLocalTik(form);
  if(key==='directImport'){
    await ready;
    if(!db)return error('Storage is unavailable. Enable browser storage before saving a sound.');
    if(!form.isConnected)return;
    const audioFile=await attachment(form);
    if(!audioFile)return error('Paste a direct media file link.');
    const now=Date.now();
    const item={id:newId(),name:name||'Sound '+new Date(now).toLocaleString(),blob:audioFile,ext:audioFile.name.split('.').pop(),fav:false,art:tracks.length%6,imported:now};
    await change([item]);
    libraryAfterImport([item],'files','Sound saved on this device');
    return start(item,tracks);
  }else if(key==='attachSound'){
    const file=await attachment(form), saved=get(id);
    if(!saved||!isAudio(file)||!file.size)return error('Choose an audio or video file.');
    const updated={...saved,blob:file,ext:file.name.split('.').pop()};
    await change([updated]);
    const at=embedded?.track.id===id&&!embedded.ended?embedded.position:0;
    const sequence=current===id?queue():tracks;
    if(current===id)stop();
    modal.close();render();return start(updated,sequence,at);
  }else if(key==='audioImport'){
    const files=[...$('files').files];
    if(!files.length||files.some(f=>!isAudio(f)||!f.size))return error('Choose one or more nonempty audio or video files.');
    for(let i=0;i<files.length;i++){
      files[i]=await soundFile(files[i],form);
      if(!form.isConnected||!modal.open)return;
    }
    const now=Date.now();
    const added=files.map((f,i)=>({id:newId(),name:f.name.replace(/\.[^.]+$/,'')||f.name,blob:f,ext:f.name.split('.').pop(),fav:false,art:(i+tracks.length)%6,imported:now-i}));
    await change(added);
    libraryAfterImport(added,'files',added.length===1?'Audio imported':added.length+' files imported');
    return start(added[0],tracks);
  }else if(key==='musicImport'){
    const link=Library.parseLink($('url').value);
    if(!link||link.source==='TikTok')return error('Paste a Spotify or Apple Music link.');
    const file=await attachment(form);
    if(!file)return error('Choose your audio or video file.');
    await ready;
    const t=Library.newLink(link,get(link.id)||hiddenLinks.get(link.id),name,Math.max(Date.now(),(tracks[0]?.imported||0)+1),file);
    if(current===t.id)stop();
    await change([t]);hiddenLinks.delete(t.id);
    libraryAfterImport([t],'music','Saved to Your Library');
    return start(t,tracks);
  }else if(key==='profile'){
    try{await saveProfile(form)}catch(e){return error(e.message)}modal.close();render();toast('Profile updated');
  }else if(key==='editTrack'){
    if(!name)return error('Enter a title.');
    const file=await attachment(form);
    if(file&&(!isAudio(file)||!file.size))return error('Choose a nonempty audio or video file.');
    const t={...get(id),name,...(file?{blob:file,ext:file.name.split('.').pop()}:{})};
    await change([t]);if(current===t.id){if(file)stop();else mediaInfo(t)}
    modal.close();render();toast('Changes saved');
  }else if(key==='listForm'){
    if(!name)return error('Enter a playlist name.');
    const list=listById(id)||{id:newId(),ids:[]};
    list.name=name;list.art=Number(form.elements.art.value);
    if(!id)lists.push(list);
    if(form.dataset.add)list.ids.push(form.dataset.add);
    saveLists();navigate('library',list.id);toast(id?'Playlist updated':'Playlist created');
  }
}
function details(t){
  show('Track options',`<form>
    ${field('Title','name',t.name,'','maxlength="100" required')}
    ${t.url?`<details><summary>${t.blob?'Replace attached file':'Attach your audio or video'}</summary><input type="file" id="attachment" accept="${fileTypes}"></details>`:''}
    ${submit('Save changes')}</form>
    ${t.source==='TikTok'&&!t.blob?choice('localTik','file','Save on this device','Choose from Photos or Files for offline play',idArg(t)):''}
    ${t.url?choice('copy','link','Copy source link',t.url,idArg(t)):''}
    ${choice('lyrics','note','Lyrics',t.lyrics?'Open saved lyrics':'Find online or import LRC / TXT',idArg(t))}
    ${choice('toList','playlist','Add to playlist','',idArg(t))}
    ${listById(group)?choice('removeFrom','close','Remove from playlist','',idArg(t)):''}
    ${t.blob?choice('saveFile','file','Save audio file','Audio stored in this browser',idArg(t)):''}
    ${btn('delete','Delete from library','','danger',idArg(t))}`,'editTrack',t.id);
}
function listForm(id='',add=''){
  const l=listById(id);
  show(id?'Edit playlist':'New playlist',`<form data-add="${html(add)}">${field('Playlist name','name',l?.name||'','My playlist','maxlength="60" required')}
    <fieldset><legend>Cover</legend><div class="artSelect">${Array.from({length:6},(_,i)=>`<label><input type="radio" name="art" value="${i}" aria-label="Cover ${i+1}" ${i===(l?.art??lists.length%6)?'checked':''}>${cover(i)}</label>`).join('')}</div></fieldset>${submit(id?'Save':'Create playlist')}</form>
    ${id?btn('deleteList','Delete playlist','','danger'):''}`,'listForm',id);
  $('name').focus();
}
function pickSongs(){
  const l=listById(group);
  if(!tracks.length)return importDialog();
  show('Choose music',`<div class="choices">${tracks.map(t=>choice('toggleSong',l.ids.includes(t.id)?'check':'plus',t.name,t.source||'Local file',idArg(t)+` aria-pressed="${l.ids.includes(t.id)}"`)).join('')}</div>${btn('close','Done','','primary wide')}`);
}
function attachSound(t){
  if(embedded?.track.id===t.id&&(embedded.playing||embedded.wantsPlay))controlTik(false);
  show('Background playback',`<form><strong>${html(t.name)}</strong>
   ${para('TikTok can pause when you leave the app. Add your own matching file once and Zigs will play the audio directly in this browser. On iPhone, open Zigs in Safari first and leave the tab open.')}
   <label class="field">Audio or video<input type="file" id="attachment" accept="${fileTypes}" required></label>
   ${directField()}${submit('Save and play')}</form>`,'attachSound',t.id);watchDirect();
}
function mediaState(playing,position,duration){
 document.body.classList.toggle('isPlaying',!!(playing&&current));
 if(!('mediaSession' in navigator))return;
 try{
  const session=navigator.mediaSession;
  session.playbackState=current?(playing?'playing':'paused'):'none';
  if(Number.isFinite(duration)&&duration>0&&Number.isFinite(position)){
   session.setPositionState?.({duration,position:Math.max(0,Math.min(position,duration)),playbackRate:1});
  }else session.setPositionState?.();
 }catch{}
}
function requestPlayback(){
 try{if(navigator.audioSession&&navigator.audioSession.type!=='playback')navigator.audioSession.type='playback'}catch{}
}
// The top-level page can request a media session. Only TikTok can operate
// the actual cross-origin video, so use its public player commands.
requestPlayback();
function interrupted(){
 try{return navigator.audioSession?.state==='interrupted'}catch{return false}
}
// An OS app switch may deliver pause, blur and visibilitychange in
// different orders. Keep one short-lived record of the *active* source.
// Never continue a user pause, a changed source, an ended item or a call.
let localActive=null,localExit=null,blurMark=null;
function focusedAway(){
 return blurMark&&blurMark.id===current&&blurMark.frame===(embedded?.frame||null)&&
   blurMark.src===objectUrl&&Date.now()-blurMark.when<1100;
}
window.addEventListener('blur',()=>{
 if(!current||document.hidden||document.activeElement?.tagName==='IFRAME')return;
 if(embedded?!embedded.playing:audio.paused)return;
 blurMark={when:Date.now(),id:current,frame:embedded?.frame||null,src:objectUrl};
});
window.addEventListener('focus',()=>{blurMark=null});
function abandonLocalExit(){
 localActive=null;localExit=null;blurMark=null;
}
function pauseLocal(){
 abandonLocalExit();audio.pause();
}
function currentLocal(){
 return !embedded&&objectUrl&&current&&audio.src===objectUrl&&!audio.muted&&audio.volume>0&&
  !audio.ended&&!audio.error&&!audio.seeking&&audio.readyState>=2&&
  (!Number.isFinite(audio.duration)||audio.currentTime<audio.duration-.1);
}
function localBegan(){
 if(!current||embedded||!objectUrl||audio.paused)return;
 localActive={src:objectUrl,prePause:0};
 if(!document.hidden)localExit=null;
}
function resumeLocalOnSwitch(){
 const mark=localExit;
 if(!mark||mark.tried||!document.hidden||!currentLocal()||mark.src!==objectUrl||
   !audio.paused||Date.now()-mark.since>1550||interrupted())return;
 mark.tried=true;
 requestPlayback();
 // Reuse the same, user-started media element. A rejected request is final.
 try{
  const result=audio.play();
  result?.catch(()=>{
   if(localExit===mark&&objectUrl===mark.src&&audio.paused){
    abandonLocalExit();mediaState(false,localPosition(),localDuration());checkpoint(true);
   }
  });
 }catch{abandonLocalExit()}
}
function localPaused(){
 if(!audio.paused)return;
 checkpoint(true);
 const active=localActive;
 if(!active||active.src!==objectUrl||!currentLocal()||interrupted()){
  abandonLocalExit();return;
 }
 if(document.hidden){
  if(!localExit)return;
  resumeLocalOnSwitch();
  if(audio.paused)localActive=null;
  return;
 }
 active.prePause=Date.now();
}
function localVisibility(){
 if(!current||embedded)return;
 const active=localActive;
 if(!document.hidden){
  localExit=null;
  if(audio.paused){localActive=null;mediaState(false,localPosition(),localDuration())}
  else localBegan();
  return;
 }
 if(!localExit&&currentLocal()&&active?.src===objectUrl){
  const fresh=!active.prePause||Date.now()-active.prePause<(focusedAway()?850:280);
  if(fresh&&!interrupted()){
   localExit={src:objectUrl,since:Date.now(),tried:false};
   if(audio.paused)resumeLocalOnSwitch();
  }
 }
 if(!audio.paused){
  requestPlayback();mediaState(true,localPosition(),localDuration());
 }
}
function rememberProviderPause(p){
 if(!p.playing||!switchCandidate(p)||p.transition||p.pauseUntil>Date.now())return;
 if(document.hidden&&p.switchAt)return;
 // Taps inside the video are native controls. Do not reinterpret them as
 // an automatic pause. In audio view only Zigs and system controls are used.
 if(!$('player').classList.contains('soundOnly')&&document.activeElement===p.frame&&!focusedAway())return;
 p.beforeHide={time:Date.now(),position:p.position,blur:!!focusedAway()};
}
function recoverEarlyPause(p){
 const mark=p.beforeHide;p.beforeHide=null;
 if(!mark||p.playing||p.ended||p.userMuted||p.muted||p.silent||p.buffering||
    p.pauseUntil>Date.now()||interrupted()||document.pictureInPictureElement||
    p.position!==mark.position||Date.now()-mark.time>(mark.blur?850:300))return false;
 p.wantsPlay=true;
 p.away={since:Date.now(),position:p.position,tried:false};
 if(retryOnSwitch(p)){p.status='Resuming…';return true}
 p.wantsPlay=false;p.away=null;
 return false;
}


function switchCandidate(p){
 return p.wantsPlay&&!p.ended&&!p.userMuted&&!p.muted&&!p.silent&&!p.buffering&&
   !p.resume&&!interrupted()&&!document.pictureInPictureElement;
}
function retryOnSwitch(p){
 const away=p.away;
 if(!away||away.tried||!document.hidden||Date.now()-away.since>1600||!switchCandidate(p))return false;
 // At most one request at the app switch. Never loop or seek ahead to
 // imitate playback. Explicit pauses and media interruptions cancel it.
 away.tried=true;
 tikCommand('play');
 return true;
}
function tikVisibility(p){
 if(document.hidden){
  p.switchAt=Date.now();
  if(recoverEarlyPause(p))return;
  // Playback can finish starting just after the page loses visibility.
  p.startingAway=!p.playing&&p.wantsPlay&&!p.ended&&!interrupted()&&!p.away;
  if(!p.playing||!switchCandidate(p)||p.away)return;
  requestPlayback();
  mediaState(true,p.position,p.duration);
  const away=p.away={since:Date.now(),position:p.position,tried:false};
  // Some web views stall without sending a pause message.
  setTimeout(()=>{
   if(embedded===p&&p.away===away&&p.playing&&p.position===away.position)retryOnSwitch(p);
  },1100);
  return;
 }
 const away=p.away;
 p.beforeHide=null;p.switchAt=null;p.startingAway=false;p.away=null;p.fallback=null;
 tikControls();
 if(!away)return;
 if(!p.wantsPlay||p.ended||p.resume)return;
 // Give queued player messages a chance to arrive after a frozen tab wakes.
 // A stale Pause icon would make the first tap do the opposite of Play.
 const at=p.position,check=p.wakeCheck={};
 setTimeout(()=>{
  if(embedded!==p||p.wakeCheck!==check||document.hidden||!p.wantsPlay||p.ended||p.resume||
     p.position!==at||p.buffering||document.pictureInPictureElement)return;
  p.wantsPlay=false;p.playing=false;p.status='Tap Play to resume';
  tikControls();mediaState(false,p.position,p.duration);
 },2000);
}
function tikCommand(type,value){
 const player=embedded;
 if(!player)return;
 if(['pause','mute','play','seekTo'].includes(type))player.beforeHide=null;
 if(type==='seekTo')player.seekingUntil=Date.now()+1400;
 if(type==='play'||type==='pause'){
  player.wantsPlay=type==='play';
  player.pauseUntil=type==='pause'?Date.now()+1000:0;
 }
 if(type==='pause'||type==='mute'){player.startingAway=false;player.away=null;player.wakeCheck=null}
 if(type==='mute'||type==='unMute')player.userMuted=type==='mute';
 if(type==='play'){requestPlayback();if(recent[0]!==player.track.id)remember(player.track)}
 player.frame.contentWindow?.postMessage({'x-tiktok-player':true,type,value},'https://www.tiktok.com');
}
function showNativePlay(p){
 if(embedded!==p)return;
 p.resume=null;p.wantsPlay=false;p.playing=false;
 p.status='Tap Play in the video';
 switchDock('video',false);
 mediaState(false,p.position,p.duration);
}
function controlTik(play=!embedded.playing&&!embedded.resume&&!(embedded.transition&&embedded.wantsPlay)){
 const p=embedded;
 if(p.transition&&play)return reopenNext(p);
 p.beforeHide=null;p.resume=null;p.away=null;p.wakeCheck=null;p.fallback=null;
 if(!play){
  checkpoint(true);
  tikCommand('pause');
  p.playing=false;p.status='';
  mediaState(false,p.position,p.duration);
 }else{
  const request=p.resume={advances:0};
  p.status='Starting…';
  if(p.ended){tikCommand('seekTo',0);p.ended=false}
  tikCommand('play');
  if(!p.userMuted&&(p.muted||p.silent))tikCommand('unMute');
  const pending=()=>embedded===p&&p.resume===request&&p.wantsPlay;
  setTimeout(()=>{if(pending()&&!p.buffering)tikCommand('play')},650);
  setTimeout(()=>{if(pending())showNativePlay(p)},3500);
 }
 tikControls();
}
function setIcon(button,label,glyph,size){
 if(!button||button.title===label)return;
 button.title=label;button.setAttribute('aria-label',label);button.innerHTML=icon(glyph,size);
}
function jumpButton(forward){
 const label=forward?'Forward 30 seconds':'Back 30 seconds';
 return `<button class="ib jump30" data-act="${forward?'jumpAhead':'jumpBack'}" title="${label}" aria-label="${label}">
 <svg width="29" height="29" viewBox="0 0 32 32" aria-hidden="true">
 <path d="M17 5a12 12 0 1 0 10.8 7M17 1l4.5 4-4.5 4" transform="${forward?'':'translate(32 0) scale(-1 1)'}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
 <text x="16" y="21" fill="currentColor" font-size="11" text-anchor="middle" font-weight="700">30</text></svg></button>`;
}
function viewSwitch(){
 const mode=storage.get('playerView','video')==='audio'?'audio':'video';
 const option=(id,label,glyph)=>btn('setView',label,glyph,'',`data-view="${id}" aria-pressed="${mode===id}"`);
 return `<div class="views" role="group" aria-label="TikTok playback">${option('video','Video','screen')}${option('audio','Audio','wave')}</div>`;
}
function modeChoice(){
 return `<div class="modeChoice"><strong>${icon('wave',19)} TikTok player</strong>${viewSwitch()}</div>`;
}
function togglePipHelp(){
 if(!embedded)return;
 const player=$('player'),show=!player.classList.contains('pipHelp');
 if(show)switchDock('video',false);
 player.classList.toggle('pipHelp',show);
 player.querySelector('.pipSteps').hidden=!show;
 player.querySelector('.dockActions [data-act=pipHelp]').setAttribute('aria-expanded',String(show));
 if(show)enterPanel(player.querySelector('.pipSteps'),5);
}
function switchDock(view,persist=true){
 if(persist)storage.set('playerView',view);
 for(const b of document.querySelectorAll('[data-view]'))b.setAttribute('aria-pressed',String(b.dataset.view===view));
 if(!embedded)return;
 const player=$('player'),sound=view==='audio';
 if(sound&&player.classList.contains('pipHelp'))togglePipHelp();
 const changed=player.classList.contains('soundOnly')!==sound;
 player.classList.toggle('soundOnly',sound);
 document.body.classList.toggle('compactTik',sound);
 player.querySelector('.tikMount').inert=sound;
 if(changed)enterPanel(player.querySelector(sound?'.soundPanel':'.tikMount'),7);
 tikControls();
}
function jumpSeconds(seconds){
 const now=embedded?.position??localPosition();
 if(embedded&&!embedded.duration){
  if(seconds<0)tikCommand('seekTo',0);
  else tikCommand('seekTo',now+seconds);
  return;
 }
 seekPlayer(now+seconds);
}
function tickSound(){
 const player=$('player'),p=embedded;
 if(!p)return;
 const muted=p.muted||p.silent;
 const active=p.playing||p.resume||(p.transition&&p.wantsPlay);
 setIcon(player.querySelector('[data-act=play]'),active?'Pause':'Play',active?'pause':'play',23);
 setIcon(player.querySelector('[data-act=mute]'),muted?'Unmute':'Mute',muted?'muted':'speaker',18);
 const slider=player.querySelector('.seek');
 slider.disabled=!p.duration;
 slider.value=p.duration?1000*p.position/p.duration:0;
 slider.style.setProperty('--pos',slider.value/10+'%');
 player.querySelector('.elapsed').textContent=time(p.position);
 player.querySelector('.duration').textContent=time(p.duration);
}
function tikControls(){
 if(!embedded)return;
 tickSound();
 const player=$('player'),t=get(current)||embedded.track;
 player.querySelector('.title strong').textContent=t.name;
 player.querySelector('.title small').textContent=embedded.status||
  (embedded.muted||embedded.silent?'Muted':embedded.nextText||t.creator||'TikTok · Online');
}
// Pass consecutive online posts to TikTok's own playlist player. Its 20-post
// limit includes the ID in the path. A file in the queue is a hard boundary.
function queueFrom(items,id){
 const i=items.findIndex(t=>t.id===id);
 return i>0?[...items.slice(i),...items.slice(0,i)]:items.slice();
}
function tikBatch(t,items){
 const seen=new Set(),batch=[];
 for(const item of queueFrom(items,t.id)){
  if(batch.length===20||item.blob||item.source!=='TikTok')break;
  const post=tikLink(item.url)?.id?.match(/^tt:p:(\d{10,24})$/)?.[1];
  if(!post||seen.has(post))break;
  seen.add(post);batch.push({id:item.id,post});
  if(repeat||shuffle)break;
 }
 return batch[0]?.id===t.id?batch:[];
}
function nextInLine(){
 const items=queueFrom(queue(),current);
 if(!current)return items[0];
 if(repeat)return get(current);
 return shuffle?null:items[0]?.id===current?items[1]:items[0];
}
function nextLabel(){
 const t=nextInLine();
 if(repeat)return 'Repeating this track';
 if(shuffle)return 'Shuffle on';
 return t?'Next · '+t.name:'';
}
function paintNow(){
 const p=embedded;
 if(p){
  const player=$('player');
  const label=player.querySelector('.openTrack');
  if(label.dataset.id!==current){
   label.dataset.id=current;
   label.innerHTML=trackCover(p.track)+'<span class="title"><strong></strong><small></small></span>';
   player.querySelector('[data-act=localTik]').dataset.id=current;
  }
  p.nextText=nextLabel();tikControls();
 }
 document.querySelectorAll('[data-track]').forEach(row=>row.classList.toggle('current',row.dataset.track===current));
 if(modal.open&&formAction==='queue')queueDialog();
}
function canFollow(p,t){
 return !!t&&!t.blob&&!shuffle&&!repeat&&p.batch?.[1]?.id===t.id&&
   'tt:p:'+p.batch[1].post===tikLink(t.url)?.id;
}
function followingFile(items,id,exclude){
 return queueFrom(items,id).slice(1).find(x=>x.blob&&x.id!==exclude)?.id;
}
// Keep the active iframe, audio focus and any system video window alive.
// An ended message is an opportunity to advance, not proof the next post played.
function followPost(p,t,items){
 const next=embedded={
  track:t,frame:p.frame,batch:p.batch.slice(1),meter:listenMeter(()=>recordListen(t)),
  ready:true,position:0,duration:0,playing:false,started:false,wantsPlay:true,
  userMuted:p.userMuted,muted:p.muted,silent:p.silent,
  status:'Up next…',transition:true,
  fallback:document.hidden?followingFile(items,t.id,p.track.id):null
 };
 current=t.id;lastCheckpoint=0;
 storage.set('resume','null');
 mediaInfo(t);paintNow();
 // Older players sometimes end the first post without advancing. Give a
 // native transition priority and only open the next post once if necessary.
 const confirm=()=>{
  if(embedded!==next||!next.transition||next.started||!next.wantsPlay)return;
  if(interrupted()||navigator.onLine===false){
   next.wantsPlay=false;next.status='Tap Play to continue';tikControls();
   mediaState(false,next.position,next.duration);return;
  }
  if(next.buffering&&!next.waited){next.waited=true;setTimeout(confirm,4400);return}
  if(!get(t.id))return stop();
  reopenNext(next);
 };
 setTimeout(confirm,2600);
}
function reopenNext(p){
 if(embedded!==p)return;
 const target=get(p.track.id),items=queue(),fallback=p.fallback;
 if(!target)return stop();
 stop();
 if(target.blob)return start(target,items);
 openSource(target,items);
 if(embedded?.track.id===target.id)embedded.fallback=fallback;
}
function markPostStarted(p){
 if(p.startingAway){
  p.startingAway=false;
  if(document.hidden&&Date.now()-p.switchAt<1600&&!p.away&&switchCandidate(p)){
   p.away={since:p.switchAt,position:p.position,tried:false};
  }
 }
 if(p.transition){
  p.transition=false;p.fallback=null;remember(p.track);
  paintNow();
 }
 p.started=true;
}
function nativeBoundary(p,m){
 if(!p.started||!p.wantsPlay||!p.duration||p.position<p.duration-1.1||Date.now()<p.seekingUntil)return false;
 if(m.type==='onStateChange'&&m.value===-1)return true;
 if(m.type!=='onCurrentTime')return false;
 const pos=m.value?.currentTime,len=m.value?.duration;
 return Number.isFinite(pos)&&Number.isFinite(len)&&len>0&&pos>=0&&pos<1&&p.position>pos+1&&Math.abs(len-p.duration)>.05;
}


function tikEvent(m){
 let p=embedded;
 if(!p)return;
 // Some player versions signal a new post with init and a fresh timeline.
 if(p.batch?.length>1&&nativeBoundary(p,m)){
  const t=nextInLine();
  if(canFollow(p,t)){
   followPost(p,t,queue());
   if(m.type==='onStateChange')return;
   p=embedded;
  }
 }
 if(p.transition&&m.type==='onStateChange'){
  if(m.value===0||m.value===-1||m.value===2)return;
  if(m.value===1&&!p.wantsPlay){tikCommand('pause');return}
 }
 if(m.type==='onPlayerReady'){
  p.status='';p.ready=true;
  if(p.wantsPlay&&!p.transition){if(!p.userMuted)tikCommand('unMute');tikCommand('play')}
 }else if(m.type==='onMute')p.muted=!!m.value;
 else if(m.type==='onVolumeChange')p.silent=m.value===0;
 else if(m.type==='onPlayerError'){
  p.away=null;p.beforeHide=null;p.wakeCheck=null;
  if(p.resume&&m.value?.errorCode===3002)return showNativePlay(p);
  if(p.fallback&&document.hidden&&!p.started&&p.wantsPlay&&!interrupted()){
   const file=get(p.fallback);
   if(file?.blob)return start(file,queue());
  }
  p.resume=null;p.wantsPlay=false;p.playing=false;p.status=m.value?.errorCode===3002?'Tap Play':'Playback unavailable';
  if(m.value?.errorCode!==3002)toast('TikTok couldn’t play this post. You can attach your own audio in track options.');
 }else if(m.type==='onStateChange'){
  if(m.value===1&&document.hidden&&!p.wantsPlay&&p.pauseUntil>Date.now()){
   // A previous play request can complete just after a lock-screen pause.
   tikCommand('pause');p.pauseUntil=0;return;
  }
  if(m.value===2)rememberProviderPause(p);
  else if(m.value===0||m.value===1)p.beforeHide=null;
  p.buffering=m.value===3;
  if(m.value===2&&p.resume)return; // A pause acknowledgement can arrive after Resume.
  p.playing=m.value===1;
  if(m.value===1||m.value===0)p.resume=null;
  p.ended=m.value===0;
  p.status=m.value===3?'Loading…':'';
  if(m.value===1&&!p.wantsPlay){p.wantsPlay=true;remember(p.track)}
  if(m.value===2){
   checkpoint(true);
   if(retryOnSwitch(p))p.status='Resuming…';
   else {p.wantsPlay=false;p.away=null;p.wakeCheck=null}
  }
  if(m.value===1){
   if(!p.started&&p.wantsPlay&&!p.userMuted)tikCommand('unMute');
   markPostStarted(p);
  }
  if(m.value===0){
   if(p.pauseUntil>Date.now()||interrupted()){
    p.wantsPlay=false;p.away=null;p.wakeCheck=null;
    mediaState(false,p.position,p.duration);tikControls();return;
   }
   p.away=null;p.wakeCheck=null;p.wantsPlay=false;p.resumeAt=0;
   storage.set('resume','null');
   p.meter=listenMeter(()=>recordListen(p.track));
   if(repeat){tikCommand('seekTo',0);tikCommand('play')}
   else if(queue().length>1)return step(1,true);
  }
 }else if(m.type==='onCurrentTime'&&m.value){
  const pos=Number(m.value.currentTime),len=Number(m.value.duration);
  if(!Number.isFinite(pos)||!Number.isFinite(len)||len<=0||pos<0)return;
  // An old last-frame time can arrive after the ended notification.
  if(p.transition&&(pos>=len-.05||!p.wantsPlay))return;
  if(p.resumeAt&&p.wantsPlay&&(p.playing||pos>0)){
   const at=p.resumeAt;p.resumeAt=0;
   if(at<len-.25&&pos<at-.25){tikCommand('seekTo',at);return}
  }
  if(pos>p.position&&p.wantsPlay&&(!p.started||p.away?.tried||p.wakeCheck||(p.resume&&++p.resume.advances>=2))){
   p.playing=true;p.status='';p.resume=null;p.wakeCheck=null;markPostStarted(p);
  }
  p.position=pos;p.duration=len;
  p.meter(pos,len,p.playing&&!p.userMuted&&!p.muted&&!p.silent);
  if(p.playing)checkpoint();
 }else return;
 if(!document.hidden)tikControls();
 mediaState(p.playing,p.position,p.duration);
}
function openSource(t,sequence,play=true,preview=null){
 const local=preferSaved(t);
 if(local?.blob){if(modal.open)modal.close();return start(local,sequence||tracks)}
 sequence=playbackOrder(sequence||tracks);
 if(navigator.onLine===false&&t.source==='TikTok')return localTik(t);
 const parsed=Library.parseLink(t.url);
 if(parsed?.id.startsWith('tt:s:'))return showShort(t);
 if(!parsed?.embed||parsed.source!=='TikTok')return t.source==='TikTok'?localTik(t):attachSound(t);
 if(modal.open)modal.close();
 if(!preview&&embedded?.track.id===t.id){
  if(play)controlTik();
  return;
 }
 playingList=sequence.map(x=>x.id);
 const saved=!current&&!preview&&savedPost();
 const resumeAt=saved?.id===t.id?saved.at:0;
 stop();current=t.id;lastCheckpoint=0;
 storage.set('lastQueue',JSON.stringify(playingList));
 if(!resumeAt)storage.set('resume','null');
 if(play){requestPlayback();remember(t)}
 mediaInfo(t);
 const player=$('player');
 const src=new URL(parsed.embed);
 const batch=tikBatch(t,sequence);
 if(batch.length>1)src.searchParams.set('playlist',batch.slice(1).map(entry=>entry.post).join(','));
 src.searchParams.set('autoplay',play?'1':'0');
 for(const key of ['music_info','description','closed_caption','force_muted'])src.searchParams.set(key,'0');
 for(const key of ['controls','play_button','volume_control','progress_bar','fullscreen_button','native_context_menu'])src.searchParams.set(key,'1');
 player.classList.remove('idle');player.classList.add('tikDock');
 document.body.classList.add('hasTikDock');
 player.innerHTML=`<button class="openTrack" data-act="more" ${idArg(t)} aria-label="Track options">
 ${trackCover(t)}<span class="title"><strong></strong><small></small></span></button>
 ${viewSwitch()}
 <div class="tikMount"></div>
 <div class="soundPanel">
 <div class="transport">${ib('mute','Mute','speaker','',18)}${ib('prev','Previous track','prev','quickStep',17)}${jumpButton(false)}${ib('play','Play','play','mainPlay',23)}${jumpButton(true)}${ib('next','Next track','next','quickStep',17)}${ib('queue','Play queue','queue','',18)}</div>
 ${timeline()}
 <div class="soundActions">
  ${btn('localTik','Background audio','local','pipHint saveSound',idArg(t))}
  <button type="button" class="pipHint" data-act="pipHelp" aria-label="Picture in Picture help">${icon('pip',17)} Switch apps</button>
 </div></div>
 <div class="dockActions">${ib('prev','Previous track','prev')}${ib('next','Next track','next')}${ib('queue','Play queue','queue')}${ib('pipHelp','Picture in Picture help','pip','pipToggle',20,'aria-expanded="false"')}${ib('closeDock','Close player','close','endDock',18)}</div>
 <div class="pipSteps" role="status" hidden><span>For TikTok links, open the video full screen and tap Picture in Picture if available. Leave Zigs open in Safari. For lock-screen listening, use your own saved audio.</span>${btn('pipHelp','Got it','','textbtn')}</div>`;
 const mount=player.querySelector('.tikMount');
 let reused=false;
 if(batch.length<=1&&preview?.isConnected&&typeof mount.moveBefore==='function'){
  try{mount.moveBefore(preview,null);reused=true}catch{}
 }
 if(!reused)mount.innerHTML=postFrame({embed:src.href});
 const frame=mount.querySelector('iframe');
 const p=embedded={frame,batch,track:t,resumeAt,meter:listenMeter(()=>recordListen(t)),position:0,duration:0,playing:false,wantsPlay:play,status:'Loading…'};
 p.nextText=nextLabel();
 switchDock(storage.get('playerView','video')==='audio'?'audio':'video');
 if(reused&&play){
  tikCommand('unMute');tikCommand('play');
  p.status='Starting…';
 }
 frame.addEventListener('load',()=>{
  if(embedded!==p||p.ready||p.playing)return;
  p.status='';tikControls();
  if(p.wantsPlay){tikCommand('unMute');tikCommand('play')}
 },{once:true});
 tikControls();
 setTimeout(()=>{
  if(embedded===p&&!p.playing&&!p.started&&!p.position&&p.status!=='Playback unavailable'){
   p.status=$('player').classList.contains('soundOnly')?'Try Play in Video':'Tap Play inside TikTok';tikControls();
  }
 },4500);
 paintNow();
}
function seekPlayer(pos){
 const max=embedded?.duration||localDuration();
 if(!Number.isFinite(max)||!Number.isFinite(pos))return;
 const value=Math.min(max,Math.max(0,pos));
 if(embedded)tikCommand('seekTo',value);else audio.currentTime=(runAudio?.part.offset||0)+value;
}
function support(){
  show('Supporter Hub',`<p>Help fund Zigs Music and the iPhone app.</p>
    <a class="primary wide" target="_blank" rel="noopener noreferrer" href="https://buymeacoffee.com/itszigs">${icon('support')}Buy Me a Coffee</a>
    ${choice('feedback','plus','Draft a feature request')}${choice('bug','info','Draft a bug report')}`);
}
function draft(key){
  show(key==='feedback'?'Feature request':'Bug report',`<textarea id="draft" aria-label="Feedback" placeholder="Describe your idea or issue">${html(storage.get('draft-'+key))}</textarea>${para('Drafts stay on this device. Export a copy to share it yourself.')}${btn('exportDraft','Export draft','file','primary wide',`data-id="${key}"`)}${btn('close','Done','','textbtn wide')}`);
  $('draft').oninput=e=>storage.set('draft-'+key,e.target.value);
}
function download(blob,name){
  const u=URL.createObjectURL(blob),a=document.createElement('a');
  a.href=u;a.download=name.replace(/[/\\:*?"<>|]/g,'-');document.body.append(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(u),30000);
}
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let starFrame,starPoints=[],starSize='';
function background(){
  const canvas=$('stars'),ctx=canvas.getContext?.('2d');
  if(!ctx)return;
  cancelAnimationFrame(starFrame);
  if(document.hidden)return;
  const scale=Math.min(devicePixelRatio||1,2),size=[innerWidth,innerHeight,bg,scale].join('/');
  if(size!==starSize){
   starSize=size;starPoints=[];
   canvas.style.width=innerWidth+'px';canvas.style.height=innerHeight+'px';
   canvas.width=Math.round(innerWidth*scale);canvas.height=Math.round(innerHeight*scale);
   ctx.scale(scale,scale);
  }
  ctx.clearRect(0,0,innerWidth,innerHeight);
  if(bg==='off')return;
  const n=Math.max(26,Math.round(innerWidth*innerHeight/(bg==='high'?4900:13800)));
  const points=starPoints.length?starPoints:(starPoints=Array.from({length:n},()=>[Math.random()*innerWidth,Math.random()*innerHeight,.4+Math.random()*.95,Math.random()*12+5]));
  let last=0;
  function paint(time){
    const moving=!reduce.matches&&bg!=='static'&&!document.hidden;
    if(moving)starFrame=requestAnimationFrame(paint);
    if(last&&time-last<14)return;
    const elapsed=last?Math.min(50,time-last)*.001:0;last=time;
    ctx.clearRect(0,0,innerWidth,innerHeight);
    for(const p of points){
      p[1]=(p[1]+p[3]*elapsed)%innerHeight;
      ctx.fillStyle=`rgba(184,216,247,${p[2]*.33})`;ctx.beginPath();ctx.arc(p[0],p[1],p[2],0,2*Math.PI);ctx.fill();
    }
  }
  paint(performance.now());
}
function appearance(){
  show('Appearance', [['off','Plain charcoal'],['static','Static stars'],['low','Falling stars · subtle'],['high','Falling stars · dense']].map(([v,label])=>choice('bg',bg===v?'check':'stars',label,'',`data-id="${v}" aria-pressed="${bg===v}"`)).join('')+(reduce.matches?para('Motion is reduced on this device.'):''));
}
const avatarNames=['Night drive','Sunset','Jellyfish','Mountain','Desert','City'];
let avatar='';
if(!/^[0-5]$/.test(avatar))avatar='';
function avatarContent(value,name){
  return value!==''?cover(value):name?html(Array.from(name)[0].toUpperCase()):icon('user',30);
}

function profileFields(selected){
  return `<fieldset class="portraits"><legend>Choose an avatar</legend><div>${avatarNames.map((name,i)=>`<label><input type="radio" name="portrait" value="${i}" aria-label="${name}" ${String(i)===selected?'checked':''}>${cover(i)}<span>${icon('check',13)}</span></label>`).join('')}</div></fieldset>
  ${field('Display name','name',profile,'What should we call you?','maxlength="42" autocomplete="nickname" required')}
  <p class="privacy">${unlockKey?.cloud?'TikTok links and likes sync. Files and playlists stay in this browser.':'Your saved profile and music stay in this browser.'}</p>`;
}
let snapshot,unlockKey;
document.addEventListener('input',e=>{if(e.target.id==='name')e.target.setCustomValidity('')});
async function localProfile(payload){
  const key='zigs-music-v1.profile';
  const saved=JSON.parse(localStorage.getItem(key)||'null');
  if(!payload)return saved||{record:null};
  if((saved?.version||null)!==payload.version)throw Error('Profile changed. Reload to continue.');
  const space=saved?.record?.space||newId(), version=newId();
  localStorage.setItem(key,JSON.stringify({record:{...payload.record,space},version}));
  return {version,space};
}
function guest(){
  profile='Guest';avatar='';unlockKey=true;initLibrary('guest');
  document.body.classList.remove('setup');navigate('home');
}
function secretFields(existing=false){
  if(existing)return field('Zigs password','secret','','Your password','type="password" maxlength="256" autocomplete="current-password" required');
  return field('Create a Zigs password','secret','','At least 8 characters','type="password" minlength="8" maxlength="256" aria-describedby="strength" autocomplete="new-password" required')+
    '<div id="strength" data-level="0"><div class="scale" aria-hidden="true"><i></i><i></i><i></i><i></i></div><div class="spread"><span>Password strength</span><output for="secret" aria-live="polite">At least 8 characters</output></div></div>'+
    field('Confirm password','confirmPass','','Repeat your password','type="password" maxlength="256" autocomplete="new-password" required')+
    '<p class="privacy">Use a unique password and save it in your password manager. Forgotten passwords can’t be recovered.</p>';
}
function showStrength(event){
  const meter=$('strength');
  if(!meter||event.target.id!=='secret')return;
  const result=Strength.assess(event.target.value);
  meter.dataset.level=result.level;
  meter.querySelector('output').textContent=result.label;
  meter.querySelectorAll('i').forEach((bar,i)=>bar.classList.toggle('filled',i<result.level));
}
document.addEventListener('input',showStrength);
document.addEventListener('change',showStrength);
async function saveProfile(form,creating=false){
  const name=form.elements.namedItem('name'),value=name.value.trim();
  if(!value)throw Error('Enter a display name.');
  if(unlockKey?.cloud){
    const password=$('secret')?.value;
    if(password&&(!Strength.assess(password).valid||new TextEncoder().encode(password).byteLength>72))throw Error('Use 8 or more characters, up to 72 bytes.');
    if(password&&password!==$('confirmPass').value)throw Error('Passwords don’t match.');
    const updated=await Accounts.update(password?{password}:{data:{name:value,avatar:form.elements.portrait.value}});
    profile=updated.name;avatar=updated.avatar;return;
  }
  let key=unlockKey,salt=snapshot.record?.salt;
  if(creating||$('secret')?.value){
    const pass=$('secret').value;
    if(!Strength.assess(pass).valid)throw Error('Use at least 8 characters, excluding spaces at the ends.');
    if(pass!==$('confirmPass').value)throw Error('Passwords don’t match.');
    salt=Vault.salt();key=await Vault.derive(pass,salt);
  }
  const data={name:value,avatar:form.elements.portrait.value};
  const record=await Vault.seal(data,key,salt);
  const result=await localProfile({record,version:snapshot.version||null});
  if(!creating&&snapshot.record.salt!==salt){
    await Vault.forget().catch(()=>{});
    try{localStorage.setItem('zigs.locked',newId())}catch{}
  }
  if(creating)initLibrary(result.space);
  snapshot={record,version:result.version};unlockKey=key;profile=value;avatar=data.avatar;

}
let sleeveIndex=0;
function chooseSleeve(index){
 sleeveIndex=(index+avatarNames.length)%avatarNames.length;
 const root=$('previewArt');
 if(!root)return;
 const i=sleeveIndex;
 root.style.setProperty('--shot','url("'+artwork(i)+'")');
 root.innerHTML=`<div class="artRoom">
   <div class="artGlow"></div>
   <div class="vinylSet" aria-hidden="true">
    <div class="vinylDisc"><div></div></div>
    <div class="photoSleeve">${cover(i)}<div class="sleeveStamp">${brand}</div></div>
   </div>
   <div class="slideControl">
    <div class="slideTitle"><span class="counter">0${i+1} / 06</span><strong>${avatarNames[i]}</strong></div>
    <div class="artNav">${ib('artPrev','Previous cover','prev','',15)}${ib('artNext','Next cover','next','',15)}</div>
   </div>
  </div>`;
}
function passwordBox(creating){
 return `<label for="secret" class="authLabel">Password</label>
 <div class="authInput">${icon('lockSmall',19)}
  <input id="secret" name="password" type="password" required autocomplete="${creating?'new-password':'current-password'}" placeholder="${creating?'At least 8 characters':'Your password'}" maxlength="256" ${creating?'minlength="8" aria-describedby="strength"':''}>
  ${ib('revealSecret','Show password','eye','',19)}
 </div>${creating?`<div id="strength" data-level="0"><div class="scale"><i></i><i></i><i></i><i></i></div>
  <div class="spread"><span>Password strength</span><output for="secret" aria-live="polite">At least 8 characters</output></div></div>`:''}`;
}
function displayAuth(mode){
 const legacy=mode==='local'&&snapshot?.record,create=mode==='join';
 const root=$('signup'),name=$('username')?.value||'';
 root.innerHTML=`<form autocomplete="on">
  <h1>${legacy?'Unlock profile':create?'Create account':'Welcome back'}</h1>
  <p class="intro">${legacy?'Open the library saved in this browser.':create?'Keep your TikTok links and likes across devices.':'Sign in to your Zigs Music library.'}</p>
  ${legacy?'':`<label for="username" class="authLabel">Username</label>
  <div class="authInput">${icon('user',19)}
   <input id="username" name="username" value="${html(name)}" required autocomplete="username" autocorrect="off" autocapitalize="off" spellcheck="false" maxlength="24" placeholder="${create?'Choose a username':'Your username'}">
  </div>`}
  ${passwordBox(create)}
  <label class="trust"><input type="checkbox" id="trustDevice" checked><span>Stay signed in on this device</span></label>
  <p role="alert" id="problem"></p>
  <button type="submit" class="primary wide">${legacy?'Unlock':create?'Create account':'Sign in'}${icon('arrow',21)}</button>
  ${create?'<p class="saveHint">Save your password. There’s no email reset.</p>':''}
  <div class="otherAuth">${legacy?'Use an online account?':create?'Already have an account?':'New to Zigs?'}
  ${btn(create||legacy?'loginView':'joinView',create||legacy?'Sign in':'Create account','','plainAction')}</div>
  <div class="authFoot">${!legacy&&snapshot?.record?btn('localView','Open old profile','local','guestButton'):''}
   ${btn('guest','Continue as guest','','guestButton')}</div>
 </form>`;
 const form=root.querySelector('form');
 enterPanel(form,8);
 form.onsubmit=async e=>{
  e.preventDefault();
  const button=form.querySelector('button[type=submit]');
  if(button.disabled)return;
  const before=button.innerHTML,pass=$('secret').value,trust=$('trustDevice').checked;
  form.querySelectorAll('button,input').forEach(b=>b.disabled=true);
  $('problem').textContent='';button.setAttribute('aria-busy','true');
  button.innerHTML='<span class="spin"></span>'+(create?'Creating account…':'Signing in…');
  try{
   if(legacy){
    let result;
    try{result=await Vault.unlock(snapshot.record,pass)}
    catch{throw Error('Check the password for this device profile.')}
    unlockKey=result.key;profile=result.data.name;avatar=result.data.avatar;
    initLibrary(snapshot.record.space);
    try{if(trust)await Vault.trust(snapshot.record,unlockKey);else await Vault.forget()}catch{}
   }else{
    const user=await Accounts.signIn($('username').value,pass,create,trust);
    await Vault.forget().catch(()=>{});
    enterCloud(user);
   }
   $('secret').value='';
   document.body.classList.remove('setup');
   navigate('home');toast('Welcome, '+profile);
  }catch(err){
   if(!form.isConnected)return;
   $('problem').textContent=err.message;
   form.querySelectorAll('button,input').forEach(b=>b.disabled=false);
   button.innerHTML=before;button.removeAttribute('aria-busy');
  }
 };
}
function enterCloud(user){
 storage.set('returning','yes');
 profile=user.name;avatar=user.avatar;
 unlockKey={cloud:user.id};
 initLibrary('account.'+user.id);
}
async function firstRun(){
 document.body.classList.add('setup');
 $('page').innerHTML=`<section class="authScene">
   <div class="albumStage">
    <div class="wordmark">${brand} Zigs Music</div>
    <div id="previewArt"></div>
   </div>
   <div id="signup"><p role="status"><span class="spin"></span> Opening Zigs…</p></div>
 </section>`;
 chooseSleeve(0);
 let swipeX=0;
 $('previewArt').addEventListener('touchstart',e=>{swipeX=e.touches[0].clientX},{passive:true});
 $('previewArt').addEventListener('touchend',e=>{
  const dx=e.changedTouches[0].clientX-swipeX;
  if(Math.abs(dx)>50)chooseSleeve(sleeveIndex+(dx<0?1:-1));
 },{passive:true});
 try{snapshot=await localProfile()}catch{snapshot={record:null}}
 const user=await Accounts.restore().catch(()=>null);
 if(user){
  enterCloud(user);document.body.classList.remove('setup');navigate('home');return;
 }
 if(snapshot.record&&self.crypto?.subtle){
  const saved=await Vault.restore(snapshot.record).catch(()=>null);
  if(saved){
   unlockKey=saved.key;profile=saved.data.name;avatar=saved.data.avatar;
   initLibrary(snapshot.record.space);document.body.classList.remove('setup');navigate('home');return;
  }
 }
 displayAuth(snapshot.record?'local':storage.get('returning')?'login':'join');
}
window.addEventListener('storage',e=>{
 if(e.key==='zigs.locked'&&unlockKey){stop();unlockKey=null;location.reload();return}
 if(e.key===Accounts.key&&unlockKey?.cloud&&Accounts.saved()?.id!==unlockKey.cloud){
  stop();unlockKey=null;location.reload();
 }
});
function profileDialog(){
 if(unlockKey===true)return show('Guest mode',para('Your guest library stays in this browser. You can return to it anytime.')+btn('retry','Back to sign in','','primary wide'));
 const account=Accounts.current();
 show('Your profile',`${account?`<p class="accountHandle">@${html(account.handle)}</p>`:''}
  <form>${profileFields(avatar)}${submit('Save profile')}</form>
  ${account?btn('syncNow','Sync TikTok links','link','secondary wide'):''}
  ${btn('password','Change password','','textbtn wide')}
  ${btn('lock',account?'Sign out':'Lock and forget this device','','secondary wide')}`,'profile');
}

const time=s=>Number.isFinite(s)?`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`:'0:00';
const canQueue=t=>!!t&&(!!t.blob||t.source==='TikTok'&&!!tikLink(t.url)?.embed);
const playable=()=>playbackOrder(tracks);
function remember(t){
  recent=[t.id,...recent.filter(id=>id!==t.id)].slice(0,50);
  storage.set('zigs.recent',JSON.stringify(recent));
}
function transport(){
  return `<div class="transport">
    ${ib('shuffle','Shuffle','shuffle',shuffle?'enabled':'',19,`aria-pressed="${shuffle}"`)}
    ${ib('prev','Previous track','prev','',21)}${current?jumpButton(false):''}
    ${ib('play',audio.paused?'Play':'Pause',audio.paused?'play':'pause','mainPlay',23)}
    ${current?jumpButton(true):''}${ib('next','Next track','next','',21)}
    ${ib('repeat','Repeat track','repeat',repeat?'enabled':'',19,`aria-pressed="${repeat}"`)}
    </div>`;
}
function timeline(){
  return `<div class="timeline"><span class="elapsed">${time(localPosition())}</span><input type="range" class="seek" min="0" max="1000" value="0" aria-label="Seek" ${current?'':'disabled'}><span class="duration">${time(localDuration())}</span></div>`;
}
function renderPlayer(){
  if(embedded)return tikControls();
  restoreTrack();
  const saved=!current&&savedPost();
  if(saved){
    $('player').classList.remove('idle');
    const t=get(saved.id);
    // Don't load a third-party player or autoplay on a fresh page visit.
    $('player').innerHTML=`<div class="now"><button class="openTrack" data-act="resumePost">
     ${trackCover(t)}<span class="title"><strong>${html(t.name)}</strong><small>Resume at ${time(saved.at)}</small></span></button></div>
     <div class="console">${ib('resumePost','Resume TikTok','play','mainPlay',23)}</div>
     ${ib('closeDock','Dismiss saved position','close','dismissResume',18)}`;
    return;
  }

  const t=get(current);
  $('player').classList.toggle('idle',!t);
  if(!t){
    $('player').innerHTML=`<div class="idleState">${waveMark()}<span><strong>Ready to play</strong><small>${tracks.length?'Choose a track from your library':'Start with a link or a file'}</small></span></div>
     <button data-act="${tracks.length?'library':'tikImport'}" class="idleAction">${tracks.length?'Open library':'Add music'}${icon(tracks.length?'arrow':'plus',17)}</button>`;
    $('player').dataset.shown='';
    return;
  }
  const changed=$('player').dataset.shown!==(current||'');
  $('player').dataset.shown=current||'';
  $('player').innerHTML=`<div class="now"><button class="openTrack" data-act="${t?'expand':'library'}" aria-label="${t?'Now playing':'Choose from library'}">
    ${t?trackCover(t):`<span class="blankArt">${icon('wave',26)}</span>`}
    <span class="title"><strong>${html(t?.name||'Ready to play')}</strong><small>${html(runAudio?'Continuous play':t?.blob&&t.source==='TikTok'?'On device':t?.source||(t?'Local file':'Choose from library'))}</small></span></button>
    ${t?ib('like',t.fav?'Unlike':'Like','heart',t.fav?'liked':'',18,idArg(t)):''}</div>
    <div class="console${t?.blob&&t.source==='TikTok'?' savedTik':''}">${audio.muted||!audio.volume?ib('mute','Unmute audio','muted','mobileSound',18):''}${transport()}${timeline()}</div>
    <div class="tools">${ib('queue','Play queue','queue')}${ib('mute',audio.muted||!audio.volume?'Unmute':'Mute',audio.muted||!audio.volume?'muted':'speaker')}
    <input type="range" aria-label="Volume" id="volume" max="100" value="${audio.muted?0:audio.volume*100}">
    ${ib('expand','Now playing','expand','',19)}</div>`;
  if(changed&&t)enterPanel($('player').querySelector('.now'),6);
  updateProgress();
  if(modal.open&&formAction==='expand'&&t)expand();
  if(modal.open&&formAction==='lyrics'&&t&&lyricState?.id!==current){if(t.lyrics)showLines(t);else expand()}
}
function updateProgress(){
  if(embedded)return;
  mediaState(!audio.paused,localPosition(),localDuration());
  if(document.hidden)return;
  followLines();
  const ratio=localDuration()?localPosition()/localDuration():0;
  document.querySelectorAll('.seek').forEach(el=>{el.value=ratio*1000;el.style.setProperty('--pos',ratio*100+'%')});
  document.querySelectorAll('.elapsed').forEach(el=>el.textContent=time(localPosition()));
  document.querySelectorAll('.duration').forEach(el=>el.textContent=time(localDuration()));
  if($('volume'))$('volume').style.setProperty('--pos',$('volume').value+'%');
}
function shareTrack(t){
 if(!t?.blob||!navigator.canShare||!navigator.share)return null;
 try{
  const file=new File([t.blob],t.name.replace(/[^a-zA-Z0-9 _.-]/g,'_')+'.'+(t.ext||'mp3'),{type:t.blob.type||'audio/mpeg'});
  const data={files:[file]};
  return navigator.canShare(data)?data:null;
 }catch{return null}
}
function expand(){
  const t=get(current);
  if(!t)return tracks.length?queueDialog():importDialog('audioImport');
  show('Now playing',`<div class="full"><div class="playingArt" style="--art:url('${artwork(art(t))}')">${trackCover(t)}</div><h2>${html(t.name)}</h2>${timeline()}${transport()}${btn('lyrics','Lyrics','note','secondary wide',idArg(t))}
   ${t.blob?btn('outside',shareTrack(t)?'Share audio file':'Save audio file','share','textbtn wide',idArg(t)):''}</div>`,'expand');
  updateProgress();
}
function queueDialog(){
  const items=queue();
  const ordered=queueFrom(items,current),active=current&&ordered[0]?.id===current;
  const online=!!embedded;
  const notice=online?`<div class="queueNote">${icon('pip',21)}<div><strong>Listening outside Zigs</strong><small>Use Picture in Picture if available. TikTok can pause on lock.</small></div>
    ${btn('queuePip','How','','chip')}</div>`:'';
  const head=active?`<h3>Now playing</h3>${rows([ordered[0]])}`:'';
  const rest=active?ordered.slice(1):ordered;
  const list=rest.length?`<h3>${shuffle?'Shuffle on':repeat?'After repeat':'Up next'}</h3>${rows(rest)}`:'';
  show('Play queue',items.length?`<div class="plan">${head}${notice}${runBanner(items)}${list}</div>`:`${para('Add tracks to start your queue.')}${btn('import','Add music','plus','primary wide')}`,'queue');
}
// Optional continuous playback for the user's own on-device recordings.
// No network or background timer is involved in the transitions inside a run.
let runAudio=null,preparedRun=null,buildJob=null;
const runSeconds=360,runRate=44100;
function localPosition(){
 return runAudio?Math.max(0,Math.min(runAudio.part.duration,audio.currentTime-runAudio.part.offset)):audio.currentTime;
}
function localDuration(){return runAudio?.part.duration??audio.duration}
function fileGroup(items){
 const clips=[];
 for(const t of queueFrom(items,current)){
  if(!t.blob||clips.length===20||clips.some(x=>x.id===t.id))break;
  clips.push(t);
 }
 return clips;
}
function runBanner(items){
 if(runAudio)return `<div class="queueNote">${icon('wave',21)}<div><strong>Continuous play is on</strong><small>${runAudio.parts.length} tracks prepared on this device. Leave this tab open.</small></div>${btn('endRun','Off','','chip')}</div>`;
 if(shuffle||repeat||typeof OfflineAudioContext==='undefined'||fileGroup(items).length<2)return '';
 return `<div class="queueNote">${icon('wave',21)}<div><strong>Continuous play</strong><small>Prepare up to six minutes of saved audio for listening outside Zigs.</small></div>${btn('prepareRun','Prepare','','chip')}</div>`;
}
function inspectLength(blob){
 return new Promise(resolve=>{
  const test=new Audio(),url=URL.createObjectURL(blob);
  const done=()=>{
   const value=test.duration;
   clearTimeout(timer);
   test.onerror=test.onloadedmetadata=null;
   test.removeAttribute('src');test.load();URL.revokeObjectURL(url);
   resolve(Number.isFinite(value)&&value>0?value:Infinity);
  };
  const timer=setTimeout(done,4500);
  test.onloadedmetadata=test.onerror=done;
  test.preload='metadata';test.src=url;
 });
}
async function assembleClips(items,active,progress){
 const decoder=new OfflineAudioContext(2,1,runRate);
 const parts=[],blocks=[];
 let frames=0,header;
 for(const item of items){
  if(!active())return null;
  progress(parts.length+1);
  try{
   if(item.blob.size>maxClip||frames/runRate+await inspectLength(item.blob)>runSeconds+.1)break;
   if(!active())return null;
   const data=await decoder.decodeAudioData(await item.blob.arrayBuffer());
   if(!active())return null;
   if(data.sampleRate!==runRate||!data.length||data.length+frames>runSeconds*runRate)break;
   const bytes=asWave({length:data.length,sampleRate:runRate,numberOfChannels:2,
    getChannelData:c=>data.getChannelData(Math.min(c,data.numberOfChannels-1))});
   if(!header)header=new DataView(bytes.slice(0,44));
   blocks.push(new Blob([new Uint8Array(bytes,44)]));
   parts.push({id:item.id,blob:item.blob,offset:frames/runRate,duration:data.length/runRate});
   frames+=data.length;
  }catch{break}
 }
 if(parts.length<2)return null;
 header.setUint32(4,frames*4+36,true);header.setUint32(40,frames*4,true);
 return {parts,blob:new Blob([header,...blocks],{type:'audio/wav'}),duration:frames/runRate};
}
async function prepareRun(){
 const items=fileGroup(queue()),job=buildJob={};
 preparedRun=null;
 show('Continuous play',`<div class="runReady">${waveMark()}<strong id="runStatus" role="status">Preparing audio…</strong>
  <small>Only saved files are used. You can keep listening while Zigs prepares them.</small></div>${btn('queue','Back to queue','','textbtn wide')}`,'building');
 const active=()=>buildJob===job&&modal.open&&formAction==='building';
 let result;
 try{result=await assembleClips(items,active,n=>{$('runStatus').textContent='Preparing track '+n+'…'})}catch{}
 if(!active())return;
 buildJob=null;
 if(!result){
  $('runStatus').textContent='Couldn’t prepare this group';
  return error('Choose two consecutive saved tracks that fit within six minutes and can play in this browser.');
 }
 preparedRun=result;
 const first=get(result.parts[0].id);
 show('Continuous play',`<div class="runReady">${waveMark()}<strong>${result.parts.length} tracks · ${time(result.duration)}</strong>
 <small>Starting with ${html(first?.name)}. Leave the tab open when you switch apps. After this group, the regular queue continues.</small></div>
 ${btn('startRun','Play','play','primary wide')}${btn('queue','Back to queue','','textbtn wide')}`,'prepared');
}
function beginRun(){
 const result=preparedRun;
 if(!result||!unlockKey)return;
 const items=queue(),group=fileGroup(items);
 if(repeat||shuffle||result.parts.some((part,i)=>part.id!==group[i]?.id||part.blob!==group[i]?.blob)){
  preparedRun=null;queueDialog();return error('The queue changed. Prepare it again.');
 }
 const first=group[0],at=current===first.id?localPosition():0;
 preparedRun=null;modal.close();requestPlayback();
 playingList=items.map(t=>t.id);
 loadTrack({...first,blob:result.blob},at<result.parts[0].duration?at:0);
 runAudio={parts:result.parts,part:result.parts[0],order:playingList.slice()};
 storage.set('resume','null');
 return start(first);
}
function releaseRun(){
 if(!runAudio)return;
 const track=get(current),at=localPosition(),playing=!audio.paused;
 if(!track?.blob)return stop();
 loadTrack(track,at);
 if(playing)return start(track);
 renderPlayer();paintNow();
}
function syncRun(){
 if(!runAudio||embedded||audio.readyState<1)return;
 let part=runAudio.parts[0];
 for(const next of runAudio.parts){if(next.offset>audio.currentTime)break;part=next}
 if(part===runAudio.part)return;
 const t=get(part.id);
 if(!t?.blob||t.blob!==part.blob)return stop();
 runAudio.part=part;current=t.id;
 localMeter=t.source==='TikTok'?listenMeter(()=>recordListen(t)):null;
 lastCheckpoint=0;
 mediaInfo(t);remember(t);renderPlayer();paintNow();
}
function returnToPart(t){
 if(!runAudio||!t.blob||!runAudio.order.every((id,i)=>playingList[i]===id)||runAudio.order.length!==playingList.length)return false;
 const part=runAudio.parts.find(part=>part.id===t.id&&part.blob===t.blob);
 if(!part)return false;
 current=t.id;runAudio.part=part;
 audio.currentTime=part.offset;
 localMeter=t.source==='TikTok'?listenMeter(()=>recordListen(t)):null;
 mediaInfo(t);lastCheckpoint=0;return true;
}


function mediaInfo(t){
  try{
    if('mediaSession' in navigator)navigator.mediaSession.metadata=new MediaMetadata({title:t.name,artist:t.creator||'Zigs Music',artwork:[{src:new URL(artwork(art(t)),document.baseURI).href,type:'image/webp'}]});
  }catch{}
}
function queue(){
  const q=playbackOrder(playingList.map(id=>get(id)||(embedded?.track.id===id?embedded.track:null)));
  return q.length?q:playable();
}
// Save a checkpoint only for media owned by this profile.
function savedPost(){
 const resume=storage.json('resume',null);
 if(!resume?.post||!Number.isFinite(resume.at)||resume.at<=0)return null;
 const t=get(resume.id);
 return t&&!t.blob&&tikLink(t.url)?.id===resume.post?resume:null;
}
function resumePost(){
 const saved=savedPost();
 if(!saved||current)return;
 const list=storage.json('lastQueue',[]);
 const q=Array.isArray(list)&&list.includes(saved.id)?list.map(get).filter(canQueue):playable();
 return start(get(saved.id),q);
}
let lastCheckpoint=0;
function checkpoint(force=false){
 if(!unlockKey||!current)return;
 if(!force&&Date.now()-lastCheckpoint<2000)return;
 if(embedded){
  const p=embedded;
  if(p.ended||p.resumeAt||!p.position||!p.duration||p.position>=p.duration)return;
  lastCheckpoint=Date.now();
  storage.set('resume',JSON.stringify({id:current,post:tikLink(p.track.url)?.id,at:p.position}));
  return;
 }
 if(!objectUrl||!audio.readyState)return;
 lastCheckpoint=Date.now();
 storage.set('resume',JSON.stringify(audio.ended?null:{id:current,at:localPosition()}));
}
function restoreTrack(){
 if(current||!unlockKey)return;
 const resume=storage.json('resume',null),t=get(resume?.id);
 if(!t?.blob||!Number.isFinite(resume.at)||resume.at<0)return;
 const saved=storage.json('lastQueue',[]);
 if(Array.isArray(saved)&&saved.includes(t.id))playingList=saved;
 loadTrack(t,resume.at);
}
function loadTrack(t,at=0){
 abandonLocalExit();runAudio=null;
 audio.preload='auto';
 const previous=objectUrl;
 current=t.id;
 localMeter=t.source==='TikTok'?listenMeter(()=>recordListen(t)):null;
 objectUrl=URL.createObjectURL(t.blob);
 audio.src=objectUrl;
 if(previous)URL.revokeObjectURL(previous);
 if(at>0)audio.currentTime=at;
 mediaInfo(t);
}
audio.addEventListener('timeupdate',()=>checkpoint());
audio.addEventListener('pause',localPaused);
audio.addEventListener('seeked',()=>checkpoint(true));
document.addEventListener('freeze',()=>checkpoint(true));
audio.addEventListener('ended',()=>checkpoint(true));
audio.addEventListener('playing',()=>{
 if(!current||embedded||audio.paused)return;
 localBegan();
 requestPlayback();mediaState(true,localPosition(),localDuration());
 checkpoint(true);
});
window.addEventListener('pagehide',()=>checkpoint(true));
document.addEventListener('visibilitychange',()=>{
 if(!current)return;
 syncRun();checkpoint(true);
 if(embedded)return tikVisibility(embedded);
 localVisibility();
});
function stop(){
  if(embedded){
    embedded=null;document.body.classList.remove('hasTikDock','compactTik');
    $('player').replaceChildren();$('player').classList.remove('tikDock','soundOnly','pipHelp');
  }
  localMeter=null;runAudio=null;
  pauseLocal();audio.removeAttribute('src');audio.load();
  if(objectUrl)URL.revokeObjectURL(objectUrl);objectUrl='';current=null;
  mediaState(false);
  try{navigator.mediaSession.metadata=null}catch{}
}
async function start(t,sequence,at=0,save=null){
  if(!t)return importDialog('audioImport');
  t=preferSaved(t);
  if(!t.blob)return openSource(t,sequence);
  requestPlayback();
  if(sequence)playingList=playbackOrder(sequence).map(t=>t.id);
  storage.set('lastQueue',JSON.stringify(playingList));

  const differentOrder=sequence&&runAudio&&(playingList.length!==runAudio.order.length||playingList.some((id,i)=>id!==runAudio.order[i]));
  if((current!==t.id||embedded||differentOrder)&&!returnToPart(t)){
    if(embedded)stop();
    storage.set('resume','null');
    loadTrack(t,at);
    if(at>0){
      const src=audio.src;
      audio.addEventListener('loadedmetadata',()=>{
        if(audio.src===src&&at>=audio.duration)audio.currentTime=0;
      },{once:true});
    }
  }
  const src=audio.src;
  // Start during the tap. A slow storage write must not consume the gesture.
  const attempt=(async()=>{try{await audio.play();return null}catch(e){return e}})();
  if(save){
    try{await save()}catch(e){
      if(audio.src===src){stop();storage.set('resume','null');render()}
      throw e;
    }
  }
  const problem=await attempt;
  if(current!==t.id||embedded||src!==audio.src)return;
  if(!problem){
    localBegan();remember(t);if(currentView==='home')homePage();
  }else if(problem.name==='NotAllowedError')toast('Ready to play. Tap Play below.');
  else if(problem.name!=='AbortError')error('This file couldn’t play. Try an MP3 or M4A supported by your browser.');
  renderPlayer();
  paintNow();
}
function step(n,automatic=false){
  // Keep the user's order, including TikTok imports after a saved file.
  syncRun();
  const offline=navigator.onLine===false;
  const items=queue(),ordered=queueFrom(items,current);
  const q=offline?ordered.filter(t=>t.blob):items;
  if(offline&&automatic&&(!q.length||(q.length===1&&q[0].id===current)))return;
  if(!q.length)return tracks.length?queueDialog():importDialog('audioImport');
  const i=q.findIndex(t=>t.id===current);
  const delta=shuffle&&q.length>1?1+Math.floor(Math.random()*(q.length-1)):n;
  const j=i<0?(n>0?0:q.length-1):(i+delta+q.length)%q.length;
  if(q[j].id===current){if(embedded){tikCommand('seekTo',0);return controlTik(true)}else audio.currentTime=0}
  if(automatic&&embedded&&canFollow(embedded,q[j])){
    return followPost(embedded,q[j],q);
  }
  if(automatic&&document.hidden&&!q[j].blob){
    // Try the requested import first. If the provider rejects this automatic
    // start, continue to the next saved track without starting a retry loop.
    const file=followingFile(q,q[j].id,current);
    openSource(q[j],q);
    if(embedded?.track.id===q[j].id)embedded.fallback=file;
    return;
  }
  return start(q[j],offline?undefined:q);
}
async function handle(b){
  const {act,id}=b.dataset,t=get(id);
  switch(act){
    case 'lyrics':return showLines(t);
    case 'editLines':return lyricEditor(t);
    case 'startLines':await start(t);return showLines(t);
    case 'jumpLine':return seekPlayer(Number(b.dataset.time));
    case 'clearLines':await change([{...t,lyrics:''}]);modal.close();return toast('Lyrics removed');
    case 'storeLines':{
      const lyrics=$('lineText').value.trim(),parsed=parseLines(lyrics);
      if(!parsed.lines.length&&!parsed.plain)return error('Add some lyrics before saving.');
      if(lyrics.length>100000||parsed.lines.length>3000)return error('That file is too large.');
      const item={...t,lyrics};await change([item]);return showLines(item);
    }
    case 'home':case 'search':case 'library':return navigate(act);
    case 'recent':case 'likes':case 'tiktok':case 'files':case 'music':case 'history':case 'all':case 'playlists':return navigate('library',act);
    case 'collection':return navigate('library',id);
    case 'menu':return openMenu();
    case 'close':return formAction==='menu'?closeMenu():modal.close();
    case 'appearance':return appearance();
    case 'profile':return profileDialog();
    case 'artPrev':return chooseSleeve(sleeveIndex-1);
    case 'artNext':return chooseSleeve(sleeveIndex+1);
    case 'loginView':return displayAuth('login');
    case 'joinView':return displayAuth('join');
    case 'localView':return displayAuth('local');
    case 'revealSecret':{
      const input=$('secret'),showing=input.type==='password';
      input.type=showing?'text':'password';
      setIcon(b,showing?'Hide password':'Show password',showing?'eyeOff':'eye',19);return;
    }
    case 'syncNow':modal.close();return syncLinks(true,true);
    case 'retry':return location.reload();
    case 'guest':return guest();
    case 'lock':
      if(unlockKey?.cloud){
       b.disabled=true;b.textContent='Signing out…';stop();
       await syncLinks(false);unlockKey=null;
       await Accounts.signOut();return location.reload();
      }
      try{await Vault.forget()}catch{return error('Couldn’t remove the saved key. Clear site data before sharing this device.')}
      stop();unlockKey=null;
      try{localStorage.setItem('zigs.locked',newId())}catch{}

      return location.reload();
    case 'password':return show('Change password',`<form><div hidden>${profileFields(avatar)}</div>${secretFields()}${submit('Update password')}</form>`,'profile');
    case 'settings':return show('Settings',choice('profile','user','Profile',profile||'Local profile')+choice('appearance','stars','Appearance','Background and motion')+choice('support','support','Supporter Hub','Feedback and support')+choice('info','chart','Personal TikTok Top 10','How the chart works'));
    case 'bg':bg=id;storage.set('background',id);background();modal.close();return;
    case 'info':return show('Personal TikTok Top 10',para('Home ranks TikTok imports by total plays in this browser. A tie goes to the most recently played link.')+para('Listen for five seconds in Zigs, or finish a shorter clip. The TikTok player and attached audio both count. Imports, pauses and visits to the TikTok app don’t add plays.')+para('Play counts stay in this browser. Short links can rank separately.')+btn('library','Open library','library','primary wide'));
    case 'chartOpen':{
      const post=sharedTop.find(p=>p.id===id);
      if(t)return start(t,tracks);
      if(post)return openSource(post);
      return loadChart();
    }
    case 'saveChart':{
      const post=sharedTop.find(p=>p.id===id);
      if(!post||t)return loadChart();
      await change([Library.newLink(post,null,'',Date.now())]);render();return toast('Added to Your Library');
    }
    case 'import':return importDialog(group==='files'?'audioImport':group==='music'?'musicImport':'tikImport');
    case 'testTone':{
      const data=await fetch('test-tone.mp3');
      if(!data.ok)throw Error('Missing test sound');
      const blob=await data.blob();
      const sample=get('test-tone')||{name:'Playback test',ext:'mp3',blob,art:0,imported:Date.now(),id:'test-tone',fav:false};
      await change([sample]);libraryAfterImport([sample],'files','Test tone ready.');return start(sample,[sample]);
      return;
    }
    case 'exampleClip':{
      const input=$('mediaUrl');input.value=new URL('sound-check.mp4',document.baseURI).href;
      input.oninput();if(!$('name').value)$('name').value='Video sound check';
      return;
    }
    case 'localTik':return localTik(t);
    case 'directImport':case 'tikImport':case 'audioImport':case 'musicImport':return importDialog(act);
    case 'more':return details(t);

    case 'attachSound':return attachSound(t);
    case 'copy':
      try{await navigator.clipboard.writeText(t.url);b.textContent='Copied'}
      catch{b.outerHTML=field('Copy this link','copyText',t.url,'','readonly');$('copyText').select()}return;
    case 'like':
      await change([{...t,fav:!t.fav}]);render();
      if(modal.open&&formAction==='queue')queueDialog();
      return toast(t.fav?'Removed from liked songs':'Added to liked songs');
    case 'outside':{
      const data=shareTrack(t);
      if(!data)return download(t.blob,t.name+'.'+t.ext);
      try{await navigator.share(data)}catch(e){if(e.name!=='AbortError')error('Sharing failed. Use Save audio file in track options.')}
      return;
    }
    case 'saveFile':return download(t.blob,t.name+'.'+t.ext);
    case 'delete':return show('Delete from library?',para('Remove “'+t.name+'” from this device and all your playlists?')+btn('confirmDelete','Delete','','danger wide',idArg(t))+btn('close','Cancel','','textbtn wide'));
    case 'confirmDelete':
      await change([],id);loadChart();if(id===current)stop();
      else if(runAudio?.parts.some(part=>part.id===id))releaseRun();
      lists.forEach(l=>l.ids=l.ids.filter(k=>k!==id));saveLists();
      playingList=playingList.filter(k=>k!==id);recent=recent.filter(k=>k!==id);storage.set('zigs.recent',JSON.stringify(recent));
      modal.close();render();return toast('Removed from library');
    case 'newList':return listForm('',id);
    case 'editList':return listForm(group);
    case 'deleteList':return show('Delete playlist?',para('Your music will stay in Your Library.')+btn('confirmList','Delete playlist','','danger wide')+btn('close','Cancel','','textbtn wide'));
    case 'confirmList':lists=lists.filter(l=>l.id!==group);saveLists();return navigate('library','playlists');
    case 'pickSongs':return pickSongs();
    case 'toggleSong':case 'removeFrom':{
      const list=listById(group);
      list.ids=list.ids.includes(id)?list.ids.filter(k=>k!==id):[...list.ids,id];saveLists();render();
      if(act==='toggleSong'){const pos=modal.scrollTop;pickSongs();modal.scrollTop=pos}else modal.close();return;
    }
    case 'toList':return show('Add to playlist',lists.map(l=>choice('addSong',l.ids.includes(t.id)?'check':'playlist',l.name,'',`data-key="${html(l.id)}" ${idArg(t)}`)).join('')+btn('newList','New playlist','plus','secondary wide',idArg(t)));
    case 'addSong':{
      const l=listById(b.dataset.key);
      if(!l.ids.includes(id))l.ids.push(id);saveLists();modal.close();render();return toast('Saved in '+l.name)
    }
    case 'support':return support();
    case 'feedback':case 'bug':return draft(act);
    case 'exportDraft':if(!$('draft').value.trim())return error('Write a draft first.');return download(new Blob([$('draft').value],{type:'text/plain'}),id+'.txt');
    case 'pickHistory':return start(t,members('history'));
    case 'open':{
      const q=modal.open&&formAction==='queue'?queue():currentView==='search'?findResults():members(group);
      if(modal.open)modal.close();if(t.id===current&&!audio.paused)return pauseLocal();
      return start(t,q);
    }
    case 'playAll':{
      const q=playbackOrder(members(group)).filter(t=>navigator.onLine!==false||t.blob);
      if(!q.length)return toast('No audio saved on this device in this list.');
      if(!runAudio&&q.length&&q[0].id===current){
        playingList=q.map(t=>t.id);storage.set('lastQueue',JSON.stringify(playingList));
        if(embedded){
          const expected=tikBatch(q[0],q);
          if(expected.length!==embedded.batch.length||expected.some((value,i)=>value.id!==embedded.batch[i].id)){
            stop();return openSource(q[0],q);
          }
          embedded.nextText=nextLabel();return controlTik(true);
        }
      }
      return start(q[0],q);
    }
    case 'prepareRun':return prepareRun();
    case 'startRun':return beginRun();
    case 'endRun':modal.close();return releaseRun();
    case 'queuePip':modal.close();if(embedded&&!$('player').classList.contains('pipHelp'))togglePipHelp();return;
    case 'pipHelp':return togglePipHelp();
    case 'resumePost':return resumePost();
    case 'setView':return switchDock(b.dataset.view);
    case 'jumpAhead':return jumpSeconds(30);
    case 'jumpBack':return jumpSeconds(-30);
    case 'closeDock':storage.set('resume','null');stop();render();return;
    case 'play':if(embedded)return controlTik();
      if(!audio.paused)return pauseLocal();if(current)return start(get(current));
      if(savedPost())return resumePost();
      if(!tracks.length)return importDialog('audioImport');
      return start(playable()[0]||tracks[0]);
    case 'next':case 'prev':return step(act==='next'?1:-1);
    case 'shuffle':if(runAudio)releaseRun();shuffle=!shuffle;storage.set('zigs.shuffle',shuffle?'on':'off');renderPlayer();return toast(shuffle?'Shuffle on':'Shuffle off');
    case 'repeat':if(runAudio)releaseRun();repeat=!repeat;audio.loop=repeat;storage.set('zigs.repeat',repeat?'on':'off');renderPlayer();return toast(repeat?'Repeat on':'Repeat off');
    case 'mute':if(embedded)return tikCommand(embedded.muted||embedded.silent?'unMute':'mute');if(!audio.volume){audio.volume=.7;audio.muted=false}else audio.muted=!audio.muted;renderPlayer();return;
    case 'expand':return expand();
    case 'queue':return queueDialog();
  }
}
function failed(e){
  console.error(e);error(e?.name==='QuotaExceededError'?'Storage is full. Free up some space and try again.':'Couldn’t save that change. Try again in your browser.');
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button[data-act]');
  if(b&&!b.disabled)handle(b).catch(failed);
  if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}
});
modal.addEventListener('close',()=>{
 if(!modal.open){
  pendingTik=null;buildJob=null;preparedRun=null;modal.replaceChildren();formAction='';
  modal.dataset.panel='';modal.dataset.fromMenu='no';modal.dataset.import='no';
 }
});
modal.onsubmit=async e=>{
  e.preventDefault();const button=e.target.querySelector('button[type=submit]');
  if(button.disabled)return;button.disabled=true;
  const label=button.textContent;
  try{await handleSubmit(e.target)}catch(err){
    if(modal.open&&button.isConnected){if(err instanceof SoundError)error(err.message);else failed(err)}
  }finally{button.disabled=false;if(!button.classList.contains('linkGo'))button.textContent=label}
};
document.addEventListener('input',e=>{
  if(e.target.classList.contains('seek'))seekPlayer((embedded?.duration||localDuration())*e.target.value/1000);
  if(e.target.id==='volume'){audio.muted=false;audio.volume=e.target.value/100;updateProgress();const mute=document.querySelector('.tools [data-act=mute]');setIcon(mute,audio.volume?'Mute':'Unmute',audio.volume?'speaker':'muted',21);if(audio.volume)document.querySelector('.mobileSound')?.remove()}
});
document.addEventListener('keydown',e=>{
  if(!unlockKey||modal.open||e.altKey||e.ctrlKey||e.metaKey||e.target.matches('input,textarea,button:focus-visible'))return;
  if(e.key==='/'){e.preventDefault();navigate('search')}
  if(e.key===' '){e.preventDefault();if(embedded)controlTik();else document.querySelector('#player [data-act=play],#player [data-act=resumePost]')?.click()}
});
audio.loop=repeat;
audio.ontimeupdate=audio.ondurationchange=updateProgress;
audio.onplay=audio.onpause=()=>{
  if(embedded)return;
  mediaState(!audio.paused,localPosition(),localDuration());
  document.querySelectorAll('[data-act="play"]').forEach(el=>{
    el.title=audio.paused?'Play':'Pause';el.setAttribute('aria-label',el.title);
    el.innerHTML=icon(audio.paused?'play':'pause',23);
    enterPanel(el.firstElementChild,3);
  });
};
audio.onended=()=>{syncRun();if(current&&!embedded&&queue().length>1)return step(1,true)};
if('mediaSession' in navigator){
  for(const [key,fn] of Object.entries({
   play:()=>embedded?controlTik(true):current?start(get(current)):resumePost(),
   pause:()=>embedded?controlTik(false):pauseLocal(),
   previoustrack:()=>step(-1),nexttrack:()=>step(1),
   seekto:e=>seekPlayer(e.seekTime),
   seekbackward:e=>seekPlayer((embedded?.position??localPosition())-(e.seekOffset||30)),
   seekforward:e=>seekPlayer((embedded?.position??localPosition())+(e.seekOffset||30)),
   stop:()=>{storage.set('resume','null');stop();render()}
  })){
    try{navigator.mediaSession.setActionHandler(key,e=>unlockKey&&fn(e))}catch{}
  }
}
addEventListener('resize',background);
document.addEventListener('visibilitychange',()=>{
 background();
 if(!document.hidden&&current&&!embedded)updateProgress();
});
reduce.addEventListener?.('change',background);
background();firstRun();
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('./sw.js').catch(()=>{});


