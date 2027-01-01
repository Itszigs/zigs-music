
'use strict';
const $ = id=> document.getElementById(id);
const html = s=> String(s??'').replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'})[c]);
const icons={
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
const get=id=>tracks.find(t=>t.id===id);
const listById=id=>lists.find(l=>l.id===id);
const newId=()=>self.crypto?.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2);
const saveLists=()=>storage.set('zigs.playlists',JSON.stringify(lists));
const art=t=>t.art??(t.source==='TikTok'?2:t.source?5:3);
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
      finished=true;db=connection;tracks=data.sort(Library.byRecent);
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
  ready.then(()=>{if(unlockKey&&!modal.open&&currentView!=='search'){if(currentView==='home')loadChart();render()}});
}
async function change(items,remove){
  await ready;
  if(db)await new Promise((ok,fail)=>{
    const tx=db.transaction('tracks','readwrite'), store=tx.objectStore('tracks');
    tx.oncomplete=ok;tx.onabort=()=>fail(tx.error||new Error('Write failed'));
    try{if(remove)store.delete(remove); for(const t of items)store.put(t)}
    catch(e){tx.abort();fail(e)}
  });
  const next=new Map(tracks.map(t=>[t.id,t]));
  if(remove)next.delete(remove);
  for(const t of items)next.set(t.id,t);
  tracks=[...next.values()].sort(Library.byRecent);
}
const groups=[
  ['recent','Recently added','time',0], ['likes','Liked songs','heart',1], ['tiktok','TikTok links','tiktok',2],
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
function navigate(view,nextGroup='all'){
  if(modal.open)modal.close();
  currentView=view;group=nextGroup;query='';
  render();if(view==='home')loadChart();window.scrollTo(0,0);
  $('page').animate?.([{opacity:0.65,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:reduce.matches?0:170});
  if(view==='search')$('search').focus({preventScroll:true});
}
function navigation(){
  const isLib=currentView==='library';
  const nav=(act,label,glyph,on)=>btn(act,label,glyph,'navlink'+(on?' active':''),on?'aria-current="page"':'');
  const home=nav('home','Home','home',currentView==='home'),search=nav('search','Search','search',currentView==='search');
  $('rail').innerHTML=`<button class="brand" data-act="home" aria-label="Zigs Music home">${brand}<span>Zigs Music</span></button>
    <nav aria-label="Main">${home}${search}${nav('library','Your Library','library',isLib&&group!=='likes'&&!listById(group))}${nav('likes','Liked songs','heart',isLib&&group==='likes')}</nav>
    <div class="railLists"><div class="spread">${btn('playlists','Playlists','','railTitle')}${ib('newList','New playlist','plus','',18)}</div>
      ${lists.length?lists.map(l=>`<button class="navlink ${group===l.id?'active':''}" data-act="collection" ${idArg(l)}>${cover(l.art)}<span>${html(l.name)}</span></button>`).join(''):btn('newList','Create playlist','playlist','navlink')}
    </div>
    <div class="railEnd">${btn('support','Supporter Hub','support','navlink')}${btn('settings','Settings','settings','navlink')}</div>`;
  $('mobile').innerHTML=home+search+nav('library','Your Library','library',isLib)+nav('settings','Settings','settings',false);
}
function render(){
  navigation();
  const home=currentView==='home',search=currentView==='search';
  const title=home?'Home':search?'Search':'Your Library';
  $('head').innerHTML=`<h1>${title}</h1>
   ${home?`<button class="find" data-act="search">${icon('search',19)}Search Spotify<kbd>/</kbd></button>`:''}
   ${currentView==='library'?btn('import','Import','plus','primary','id="import"'):''}
   ${ib('appearance','Appearance','stars','cosmic')}
   <button class="avatar" aria-label="Profile" title="${html(profile||'Profile')}" data-act="profile">${avatarContent(avatar,profile)}</button>`;
  if(home)homePage();else if(search)searchPage();else libraryPage();
  renderPlayer();
}
let sharedTop=[],chartError=false;
function loadChart(){
  if(!unlockKey)return;
  sharedTop=tracks.filter(t=>t.source==='TikTok'&&t.plays>0)
    .sort((a,b)=>b.plays-a.plays||b.lastPlay-a.lastPlay).slice(0,10);
  if(currentView==='home')homePage();
}
async function recordListen(t){
  if(!unlockKey||t?.source!=='TikTok')return;
  const item=get(t.id);if(!item)return;
  try{await change([{...item,plays:(item.plays||0)+1,lastPlay:Date.now()}]);loadChart()}
  catch{toast('Couldn’t save this play.')}
}
let localMeter,embedded;
audio.addEventListener('timeupdate',()=>localMeter?.(audio.currentTime,audio.duration,!audio.seeking&&!audio.muted&&audio.volume>0));
audio.addEventListener('seeking',()=>localMeter?.(audio.currentTime,audio.duration,false));
window.addEventListener('message',e=>{
  if(!embedded||!modal.open||e.origin!=='https://www.tiktok.com'||e.source!==embedded.frame.contentWindow)return;
  let m=e.data;
  if(typeof m==='string'){try{m=JSON.parse(m)}catch{return}}
  if(!m?.['x-tiktok-player'])return;
  if(m.type==='onMute')embedded.muted=!!m.value;
  if(m.type==='onVolumeChange')embedded.silent=m.value===0;
  if(m.type==='onStateChange'&&m.value===0)embedded.meter=listenMeter(()=>recordListen(embedded.track));
  if(m.type==='onCurrentTime'&&m.value)embedded.meter(Number(m.value.currentTime),Number(m.value.duration),!embedded.muted&&!embedded.silent);
});
modal.addEventListener('close',()=>{if(!modal.open)embedded=null});
setInterval(()=>{if(!document.hidden&&currentView==='home')loadChart()},60000);
function chartRows(items){
  return '<div class="rows">'+items.map((post,i)=>{
    const mine=get(post.id), t=mine||post;
    return `<article class="track">
      <button class="openTrack" data-act="chartOpen" ${idArg(t)}>
        <span class="rank">${String(i+1).padStart(2,'0')}</span>
        <span class="thumb">${cover(mine?art(t):i%6)}<span>${icon(t.blob?'play':'link',18)}</span></span>
        <span class="title"><strong>${html(t.name)}</strong><small>${html(post.creator||'TikTok')} · ${html(post.id.split(':').pop().slice(-6))}</small></span>
      </button>
      <span class="metric">${post.plays.toLocaleString()} ${post.plays===1?'play':'plays'}</span>
      ${mine?ib('more','Options for '+t.name,'more','',20,idArg(t)):ib('saveChart','Add to Your Library','plus','',20,idArg(t))}
    </article>`;
  }).join('')+'</div>';
}

const picks=[
 ['Blinding Lights','The Weeknd','5s2wmSjCSk9MD2Yvh8v33r',0],
 ['One More Time','Daft Punk','3GLXe8LSB7LsTxZToOQ23G',1],
 ['Midnight City','M83','1eyzqe2QqGZUmfcPZtrIyt',5],
 ['Runaway','AURORA','1KmjP9oTcQd08zQDWKXQQt',3],
 ['The Nights','Avicii','2EVackTHZNT88v6EIzW5NO',4]
].map(([name,creator,code,art])=>({...Library.parseLink('https://open.spotify.com/track/'+code),name,creator,art}));
const albums=["release-group/78570bea-2a26-467c-a3db-c52723ceb394","release-group/48117b90-a16e-34ca-a514-19c702df1158","release-group/5f898a60-acc5-48fc-a11b-2926084c0924","release/b786bc27-0767-476b-a5da-6e24c8423c69","release-group/5385dbd6-4731-46a7-97f0-89433b397018"];
const spotifyImages=['8863bc11d2aa12b54f5aeb36','1e81bff9807a9e629fce5ade',null,'c379325088c2845fe85cd70a','0ae4f4d42e4a09f3a29f64ad'];
function trackCover(t){
 const i=picks.findIndex(p=>p.id===t.id);
 if(i<0)return cover(art(t));
 const archive='https://coverartarchive.org/'+albums[i]+'/front-500';
 const src=spotifyImages[i]?'https://i.scdn.co/image/ab67616d0000b273'+spotifyImages[i]:archive;
 return `<img class="cover albumArt" src="${src}" alt="" referrerpolicy="no-referrer" data-backup="${src===archive?'':archive}" data-local="${artwork(picks[i].art)}">`;
}
document.addEventListener('error',e=>{
 const img=e.target;
 if(!img.matches?.('img.albumArt[data-local]'))return;
 if(img.dataset.backup){img.src=img.dataset.backup;delete img.dataset.backup}
 else{img.src=img.dataset.local;delete img.dataset.local}
},true);
function spotifyShelf(){
 return `<section class="section"><div class="spread"><h2>Spotify picks</h2>${btn('savePicks',picks.every(p=>get(p.id))?'View saved':'Save all','','textbtn')}</div>
 <div class="grid">${picks.map((t,i)=>`<div class="tile pickCard tone${i}"><button class="pickOpen" data-act="pick" ${idArg(t)} aria-label="Play ${html(t.name)} in Zigs"><span class="tilepic">${trackCover(t)}</span><strong>${html(t.name)}</strong><small>${html(t.creator)}</small></button>
 ${get(t.id)?ib('more','Options for '+t.name,'more','pickSave',18,idArg(t)):ib('savePick','Save '+t.name,'plus','pickSave',18,idArg(t))}</div>`).join('')}</div></section>`;
}
async function savePicks(id){
 await ready;
 const items=(id?[candidates.get(id)].filter(Boolean):picks).filter(p=>(!id||p.id===id)&&!get(p.id)).map((p,i)=>({...p,imported:Date.now()-i,imports:1,fav:false}));
 if(!items.length)return navigate('library','music');
 await change(items);render();toast(items.length===1?'Saved to Music links':'Saved '+items.length+' Spotify links');
}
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
 for(const l of lyricState.lines){if(l.at>audio.currentTime+.03)break;index++}
 if(index===lyricState.last)return;
 box.children[lyricState.last]?.classList.remove('lit');
 lyricState.last=index;
 const line=box.children[index];
 line?.classList.add('lit');
 box.scrollTo({top:line?line.offsetTop-box.clientHeight/2+line.clientHeight/2:0,behavior:reduce.matches?'instant':'smooth'});
}

function homePage(){
  const top=sharedTop;
  const history=members('history').slice(0,5);
  $('page').innerHTML=`<section class="banner" aria-label="Personal TikTok chart">
    <div class="eyebrow">${icon('chart',18)} Your chart · All time</div>
    <h2>TikTok Top 10</h2>
    <p>${chartError?'Chart unavailable. Reopen Home to retry.':top.length?'Your most played TikTok imports in this browser.':'Listen to a TikTok import in Zigs to start your chart.'}</p>
    <div class="line">${top.length?btn('tiktok','All TikTok links','library','primary'):btn('library','Open library','library','primary')}${ib('info','How the chart works','info','help',22)}</div>
    </section>
    ${top.length?`<section class="ranking">${chartRows(top)}</section>`:''}
    ${spotifyShelf()}
    <section class="section"><div class="spread"><h2>Quick access</h2>${btn('library','View library','','textbtn')}</div>
    <div class="grid">${groups.map(([id,label,glyph,pic])=>`<button class="tile" data-act="${id}"><span class="tilepic">${cover(pic)}</span><strong>${html(label)}</strong></button>`).join('')}</div></section>
    ${history.length?`<section class="section"><div class="spread"><h2>Recently played</h2>${btn('history','View all','','textbtn')}</div>${rows(history)}</section>`:''}`;
}
const fold=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
let directory, pending, searchTimer, directoryError=false;
const candidates=new Map(picks.map(t=>[t.id,t]));
function readIndex(csv){
 const index=[],seen=new Set();
 const lines=csv.split('\n'),cols=lines.shift().split(',').map(s=>s.trim().replaceAll('"',''));
 const id=cols.indexOf('track_id'),artist=cols.includes('artists')?cols.indexOf('artists'):cols.indexOf('track_artist'),title=cols.indexOf('track_name'),pop=cols.indexOf('popularity');
 if(Math.min(id,artist,title)<0)throw Error('Missing columns');
 for(const line of lines){
  const cells=[];let field='',quoted=false;
  for(let i=0;i<line.length&&cells.length<=Math.max(id,artist,title,pop);i++){
   const c=line[i];
   if(c==='"'){if(quoted&&line[i+1]==='"'){field+=c;i++}else quoted=!quoted}
   else if(c===','&&!quoted){cells.push(field);field=''}else field+=c;
  }
  cells.push(field);
  const code=cells[id],name=cells[title],creator=cells[artist]?.replaceAll(';',', ');
  if(!/^[a-zA-Z0-9]{22}$/.test(code)||!name||!creator||seen.has(code))continue;
  seen.add(code);index.push({code,name,creator,key:fold(name+' '+creator),score:+cells[pop]||0});
 }
 if(!index.length)throw Error('Empty directory');
 return index.sort((a,b)=>b.score-a.score);
}
async function loadDirectory(){
 if(pending||directory)return;
 pending=true;directoryError=false;
 for(const path of ['alma-frankenstein/spotify_dataset/511a936e5ba6cc65e80544900b8b58014c817cc7/dataset.csv','rfordatascience/tidytuesday/main/data/2020/2020-01-21/spotify_songs.csv']){
  const abort=new AbortController(),timer=setTimeout(()=>abort.abort(),18000);
  try{
   const r=await fetch('https://raw.githubusercontent.com/'+path,{referrerPolicy:'no-referrer',credentials:'omit',cache:'force-cache',signal:abort.signal});
   if(!r.ok)continue;
   directory=readIndex(await r.text());break;
  }catch{}finally{clearTimeout(timer)}
 }
 pending=false;directoryError=!directory;
 if(unlockKey&&currentView==='search'&&$('results'))resultPage();
}
function musicMatches(q){
 const key=fold(q),terms=key.split(' '),found=[],seen=new Set(tracks.filter(t=>t.source==='Spotify').map(t=>fold(t.name+' '+t.creator)));
 const add=t=>{
  const k=fold(t.name+' '+t.creator);
  if(seen.has(k)||get(t.id)||found.some(x=>x.id===t.id))return;
  seen.add(k);found.push(t);candidates.set(t.id,t);
 };
 const direct=Library.parseLink(q);
 if(direct?.source==='Spotify'){
  add(picks.find(p=>p.id===direct.id)||{...direct,name:direct.title,creator:''});return found;
 }
 for(const t of picks)if(!q||terms.every(w=>fold(t.name+' '+t.creator+' spotify').includes(w)))add(t);
 if(key.length>=2&&directory){
  const exact=[],prefix=[],other=[];
  for(const entry of directory){
   if(!terms.every(w=>entry.key.includes(w)))continue;
   const dest=fold(entry.name)===key?exact:entry.key.startsWith(key)?prefix:other;
   if(dest.length<40)dest.push(entry);
  }
  for(const {code,name,creator} of [...exact,...prefix,...other]){
   if(found.length>=12)break;
   add({...Library.parseLink('https://open.spotify.com/track/'+code),name,creator});
  }
 }
 return found;
}
function searchPage(){
 $('page').innerHTML=`<label class="searchbar">${icon('search',23)}<input type="search" autocapitalize="off" autocomplete="off" id="search" placeholder="Search Spotify or your library" aria-label="Search Spotify or your library" maxlength="300" value="${html(query)}"></label><div id="results"></div>`;
 $('search').oninput=e=>{query=e.target.value;clearTimeout(searchTimer);searchTimer=setTimeout(()=>{if($('results')&&currentView==='search')resultPage()},140)};resultPage();
}
function resultPage(){
 const q=query.trim(),items=findResults(), matches=lists.filter(l=>l.name.toLowerCase().includes(q.toLowerCase()));
 const lookup=fold(q).length>=2&&!Library.parseLink(q);
 if(lookup&&!directory&&!directoryError)loadDirectory();
 const hits=musicMatches(q);
 const more=lookup&&!hits.length&&!items.length?`<a class="fullCatalog" target="_blank" rel="noopener noreferrer" href="https://open.spotify.com/search/${encodeURIComponent(q)}">${icon('search',17)}Search on Spotify (external)</a>`:'';
 const status=lookup&&pending?'Searching Spotify listings…':lookup&&directoryError?'Listings unavailable. Try the full Spotify search.':lookup&&!hits.length?'No more matches in the index. Try the full Spotify search.':'';
 $('results').innerHTML=`${matches.length?playlistGrid(matches):''}
 ${items.length?`<section class="section"><h2>Your library</h2>${rows(items)}</section>`:''}
 <section class="section"><div class="spread"><h2>${q?'Spotify':'Spotify picks'}</h2>${more}</div>
 <div class="rows">${hits.map(t=>`<article class="track"><button class="openTrack" data-act="pick" ${idArg(t)} aria-label="Play ${html(t.name)} in Zigs">
 ${picks.some(p=>p.id===t.id)?`<span class="thumb">${trackCover(t)}</span>`:`<span class="musicNote">${icon('note',21)}</span>`}
 <span class="title"><strong>${html(t.name)}</strong><small>${html(t.creator||'Spotify')}</small></span></button>
 ${ib('savePick','Save '+t.name,'plus','',20,idArg(t))}</article>`).join('')}</div>
 <p class="muted" role="status">${status}</p>
 ${lookup&&directoryError?btn('retrySearch','Retry','','textbtn'):''}
 <p class="muted">${!q?'Search by title or artist, or paste a Spotify link.':lookup?'Results from a public track index. Paste a Spotify link to add missing songs.':''}</p></section>`;
}
function playlistGrid(items){
  return `<div class="grid">${items.map(l=>`<button class="tile" data-act="collection" ${idArg(l)}><span class="tilepic">${cover(l.art)}</span><strong>${html(l.name)}</strong><small>${members(l.id).length} items</small></button>`).join('')}</div>`;
}
function empty(library){
  const [glyph,label,sub,act,cta]=group==='likes'?['heart','No liked songs yet','Tap the heart next to a track or link to save it here.','library','All music']:
    group==='history'?['time','No recent plays','Play a file or open a link to see it here.','library','All music']:
    group==='playlists'?['playlist','Make your first playlist','Choose a name and a cover, then add tracks or links.','newList','Create playlist']:
    listById(group)?['playlist','This playlist is empty','Pick music from your library or import something new.',tracks.length?'pickSongs':'import',tracks.length?'Choose music':'Import music']:
    group==='tiktok'?['tiktok','No TikTok links yet','Add a link and play it in Zigs to count toward your chart.','tikImport','Add a link']:
    group==='files'?['file','No audio files yet','Choose audio from this device to play it here.','audioImport','Choose audio']:
    group==='music'?['link','No music links yet','Save links from Spotify or Apple Music.','musicImport','Add a link']:
    ['wave','Your library is empty','Choose an audio file or paste a link to get started.',library?'import':'library',library?'Add music':'Open library'];
  return `<div class="empty"><span>${icon(glyph,34)}</span><h2>${label}</h2><p>${sub}</p>${btn(act,cta,'','secondary')}</div>`;
}
function libraryPage(){
  const list=listById(group),items=members(group);
  const label=list?.name||groups.find(([id])=>id===group)?.[1]||({history:'Recently played',music:'Music links',all:'All music'})[group];
  $('page').innerHTML=`<div class="chips">${[['all','All'],['likes','Liked'],['tiktok','TikTok'],['files','Local files'],['music','Music links'],['playlists','Playlists']].map(([key,l])=>btn(key,l,'',group===key?'chip chosen':'chip',`aria-pressed="${group===key}"`)).join('')}</div>
    <div class="spread listHead"><h2>${html(label)}</h2><div class="line">
    ${group==='playlists'?btn('newList','New playlist','plus','textbtn'):''}
    ${list?ib('pickSongs','Choose music','plus')+ib('editList','Edit playlist','more'):''}
    ${group!=='playlists'&&items.some(t=>t.blob)?btn('playAll','Play files','play','textbtn'):''}
    </div></div>
    ${group==='playlists'?(lists.length?playlistGrid(lists):empty(true)):items.length?rows(items):empty(true)}`;
}
function rows(items){
  return `<div class="rows">${items.map((t,i)=>{
    const src=t.source||t.ext?.toUpperCase()||'Audio';
    const extra=t.creator?' · '+t.creator:t.source&&t.blob?' · Audio attached':t.url?' · '+t.url.replace(/^https:\/\/(www\.)?/,''):' · Local file';
    return `<article class="track ${t.id===current?'current':''}" data-track="${html(t.id)}">
      <button class="openTrack" data-act="open" ${idArg(t)} aria-label="${t.blob||t.source==='Spotify'?'Play':'Open'} ${html(t.name)}">
      <span class="thumb">${trackCover(t)}<span>${icon(t.blob?'play':'link',18)}</span></span>
      <span class="title"><strong>${html(t.name)}</strong><small>${html(src+extra)}</small></span></button>
      ${t.source==='TikTok'?`<span class="metric">${t.imports} ${t.imports===1?'import':'imports'}</span>`:''}
      ${t.blob&&t.url?ib('source','Open original link','link','source',19,idArg(t)):''}
      ${ib('like',t.fav?'Unlike':'Like','heart',t.fav?'liked':'',19,idArg(t)+` aria-pressed="${!!t.fav}"`)}
      ${ib('more','Options for '+t.name,'more','',20,idArg(t))}
     </article>`;
  }).join('')}</div>`;
}


let dialogId, formAction;
function show(title,body,action='',id=''){
  dialogId=id;formAction=action;
  modal.innerHTML=`<div class="spread modalHead"><h2 id="modalHeading">${html(title)}</h2>${ib('close','Close','close')}</div><div class="body">${body}</div><p id="error" role="alert"></p>`;
  if(!modal.open)modal.showModal();
  modal.scrollTop=0;
}
function error(msg){if(modal.open)$('error').textContent=msg;else toast(msg)}
const para=msg=>`<p>${html(msg)}</p>`;
const field=(label,id,value='',placeholder='',opts='')=>`<label class="field">${label}<input id="${id}" value="${html(value)}" placeholder="${html(placeholder)}" ${opts}></label>`;
const submit=label=>`<button class="primary wide" type="submit">${html(label)}</button>`;
const choice=(act,glyph,label,sub='',extra='')=>`<button class="choice" data-act="${act}" ${extra}>${icon(glyph,22)}<span class="title"><strong>${html(label)}</strong>${sub?`<small>${html(sub)}</small>`:''}</span></button>`;
const fileTypes='audio/*,.mp3,.m4a,.flac,.wav,.ogg,.aac,.opus';
const isAudio=f=>!!f&&(f.type.startsWith('audio/')||/\.(mp3|m4a|flac|wav|ogg|aac|opus|aiff|weba)$/i.test(f.name));
function importDialog(kind='tikImport'){
  const local=kind==='audioImport',music=kind==='musicImport';
  if(currentView!=='library')navigate('library');
  show('Import music',`<div class="chips tabs">${[['tikImport','TikTok'],['audioImport','Audio files'],['musicImport','Music links']].map(([key,title])=>btn(key,title,'','chip'+(key===kind?' chosen':''),`aria-pressed="${key===kind}"`)).join('')}</div>
    <form>${local?`<label class="pick">${icon('file',30)}<strong id="pickLabel">Choose audio files</strong><small>MP3, M4A, WAV and more</small>
      <input id="files" type="file" accept="${fileTypes}" multiple required></label>
      ${para('Files stay in this browser on this device. Choose files you have permission to use.')}${submit('Import files')}${btn('testTone','Use 15-second test tone','wave','textbtn wide')}`:
    `${field(music?'Spotify or Apple Music link':'TikTok link','url','',music?'Paste a track, album or playlist link':'Paste a TikTok share link','inputmode="url" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="2400" required')}
    ${field('Title <span>(optional)</span>','name','','Give it a name','maxlength="100"')}
    ${music?para('Save a link and use the service’s player where available.'):`
    <details><summary>Attach your own audio file</summary><input type="file" id="attachment" accept="${fileTypes}"></details>
    ${para('Play an import in Zigs to add it to your chart. No audio is downloaded from TikTok.')}`}
    ${submit('Import link')}`}</form>`,kind);
  if(local)$('files').onchange=e=>{$('pickLabel').textContent=e.target.files.length===1?e.target.files[0].name:e.target.files.length+' files selected'};
  else $('url').focus();
}
function libraryAfterImport(items,key,message){
  if(listById(group)){
    const list=listById(group); list.ids=[...new Set([...list.ids,...items.map(t=>t.id)])];saveLists();
  }else group=key;
  modal.close();render();toast(message);
}
async function handleSubmit(form){
  const key=formAction,id=dialogId;
  const name=$('name')?.value.trim();
  if(key==='audioImport'){
    const files=[...$('files').files];
    if(!files.length||files.some(f=>!isAudio(f)||!f.size))return error('Choose one or more nonempty audio files.');
    const now=Date.now();
    const added=files.map((f,i)=>({id:newId(),name:f.name.replace(/\.[^.]+$/,'')||f.name,blob:f,ext:f.name.split('.').pop(),fav:false,art:(i+tracks.length)%6,imported:now-i}));
    await change(added);
    libraryAfterImport(added,'files',added.length===1?'Audio imported':added.length+' files imported');
  }else if(key==='tikImport'||key==='musicImport'){
    const link=Library.parseLink($('url').value);
    if(!link||((key==='tikImport')!==(link.source==='TikTok')))return error(key==='tikImport'?'Paste a TikTok video, photo, sound or share link.':'Paste a link from open.spotify.com or music.apple.com.');
    const file=$('attachment')?.files[0];
    if(file&&(!isAudio(file)||!file.size))return error('Choose a nonempty audio file.');
    await ready;
    const old=get(link.id), when=Math.max(Date.now(),(tracks[0]?.imported||0)+1);
    const t=Library.newLink(link,old,name,when,file);
    await change([t]);
    libraryAfterImport([t],key==='tikImport'?'tiktok':'music',old&&key==='tikImport'?`Library updated · ${t.imports} imports`:'Link saved to Your Library');
  }else if(key==='profile'){
    try{await saveProfile(form)}catch(e){return error(e.message)}modal.close();render();toast('Profile updated');
  }else if(key==='editTrack'){
    if(!name)return error('Enter a title.');
    const file=$('attachment')?.files[0];
    if(file&&(!isAudio(file)||!file.size))return error('Choose a nonempty audio file.');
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
    ${t.source==='TikTok'?`<details><summary>${t.blob?'Replace attached audio':'Attach your own audio'}</summary><input type="file" id="attachment" accept="${fileTypes}"></details>`:''}
    ${submit('Save changes')}</form>
    ${t.url?choice('source','link','Open '+t.source+' link',t.url,idArg(t)):''}
    ${choice('lyrics','note','Lyrics',t.lyrics?'Open saved lyrics':'Find online or import LRC / TXT',idArg(t))}
    ${choice('toList','playlist','Add to playlist','',idArg(t))}
    ${listById(group)?choice('removeFrom','close','Remove from playlist','',idArg(t)):''}
    ${t.blob?choice('saveFile','file','Save audio file','Your original file',idArg(t)):''}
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
let inApp=null;
function refreshDock(){
 const t=inApp, saved=get(t.id);
 $('dockActions').innerHTML=(saved?ib('lyrics','Lyrics','note','',18,idArg(saved)):btn('savePick','Save','plus','textbtn',idArg(t)))+ib('dismissMusic','Close Spotify player','close','',19);
}
function closeMusic(){
 if(!inApp)return;
 inApp=null;
 document.body.classList.remove('spotifyMode');
 $('player').replaceChildren();
 renderPlayer();
}
function playInside(t,parsed){
 if(modal.open)modal.close();
 if(inApp?.id===t.id){$('player').querySelector('iframe').focus();return}
 stop();
 inApp=t;
 if(get(t.id))remember(t);
 document.body.classList.add('spotifyMode');
 document.querySelectorAll('.track.current').forEach(el=>el.classList.remove('current'));
 $('player').innerHTML=`<div class="dockLabel">${icon('wave',18)}<span>Spotify</span></div>
 <iframe title="Spotify player" src="${html(parsed.embed)}?theme=0" width="100%" height="80" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" referrerpolicy="strict-origin"></iframe>
 <div id="dockActions"></div>`;
 refreshDock();
}
function openSource(t){
  const parsed=Library.parseLink(t.url);
  if(!parsed)return error('This link is unavailable.');
  if(parsed.source==='Spotify')return playInside(t,parsed);
  closeMusic();audio.pause();if(get(t.id))remember(t);
  const external=`<a class="primary wide" href="${html(parsed.url)}" target="_blank" rel="noopener noreferrer">Open in ${parsed.source}</a>`;
  const frame=parsed.embed?`<iframe title="${html(parsed.source)} player" class="${parsed.source==='TikTok'?'tt':'service'}" src="${html(parsed.embed)}" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin"></iframe>`:para('Use the original link to open this post or sound on TikTok.');
  show(t.name,`${frame}${external}${lyricSearch(t)}${get(t.id)?btn('lyrics',t.lyrics?'Saved lyrics':'Import lyrics','note','secondary wide',idArg(t)):btn('saveFromPlayer','Save to library','plus','secondary wide',idArg(t))}${get(t.id)?btn('copy','Copy link','link','textbtn wide',idArg(t)):''}`);
  const frameEl=modal.querySelector('iframe.tt');
  embedded=frameEl?{track:t,frame:frameEl,meter:listenMeter(()=>recordListen(t))}:null;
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
let starFrame;
function background(){
  const canvas=$('stars'),ctx=canvas.getContext?.('2d');
  if(!ctx)return;
  cancelAnimationFrame(starFrame);
  canvas.width=innerWidth;canvas.height=innerHeight;
  if(bg==='off')return;
  const n=Math.max(26,Math.round(innerWidth*innerHeight/(bg==='high'?4900:13800)));
  const points=Array.from({length:n},()=>[Math.random()*innerWidth,Math.random()*innerHeight,.4+Math.random()*.95,Math.random()*12+5]);
  let last=0;
  function paint(time){
    const moving=!reduce.matches&&bg!=='static'&&!document.hidden;
    if(moving)starFrame=requestAnimationFrame(paint);
    if(last&&time-last<32)return;
    const elapsed=Math.min(100,time-last)*.001;last=time;
    ctx.clearRect(0,0,canvas.width,canvas.height);
    for(const p of points){
      p[1]=(p[1]+p[3]*elapsed)%canvas.height;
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
  <p class="privacy">Your profile and music stay in this browser. Clearing site data removes them.</p>`;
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
async function firstRun(){
  document.body.classList.add('setup');
  $('page').innerHTML=`<section class="welcome"><div class="wordmark">${brand} Zigs Music</div><div id="signup"><p role="status">Loading your profile…</p></div></section>`;
  if(!self.crypto?.subtle){guest();warn('Local profile locks need HTTPS. Guest playback is available.');return}
  try{snapshot=await localProfile()}
  catch{guest();warn('Browser storage is unavailable. Changes may not be saved.');return}
  const login=!!snapshot.record;
  if(login){
    initLibrary(snapshot.record.space);
    const saved=await Vault.restore(snapshot.record).catch(()=>null);
    if(saved){
      unlockKey=saved.key;profile=saved.data.name;avatar=saved.data.avatar;
      document.body.classList.remove('setup');
      navigate('home');return;
    }
  }
  const prev=avatar||'0';
  $('signup').innerHTML=`<form>
    <div class="portrait">${login?icon('user',48):cover(prev)}</div>
    <h1>${login?'Welcome back':profile?'Secure your profile':'Create your profile'}</h1>
    ${login?'<p class="privacy">Enter your Zigs password to unlock your profile.</p>':profileFields(prev)}
    ${secretFields(login)}
    <label class="trust"><input type="checkbox" id="trustDevice" checked><span>Remember this device for 30 days<small>Turn this off on a shared device.</small></span></label>
    <p role="alert" id="problem"></p>
    ${submit(login?'Unlock profile':profile?'Save profile':'Create profile')}
    ${btn('guest','Continue as guest','','textbtn wide')}
  </form>`;
  const form=$('signup').querySelector('form');
  form.onchange=e=>{if(e.target.name==='portrait')document.querySelector('.portrait').innerHTML=cover(e.target.value)};
  form.onsubmit=async e=>{
    e.preventDefault();
    const button=form.querySelector('button');if(button.disabled)return;
    button.disabled=true;$('problem').textContent='';
    try{
      if(login){
        let result;
        try{result=await Vault.unlock(snapshot.record,$('secret').value)}
        catch{throw Error('Couldn’t unlock your profile. Check your password.')}
        unlockKey=result.key;profile=result.data.name;avatar=result.data.avatar;
      }else await saveProfile(form,true);
      try{
        if($('trustDevice').checked)await Vault.trust(snapshot.record,unlockKey);
        else await Vault.forget();
      }catch{warn('This browser couldn’t save your preference. You may need to enter your password next time.')}
      document.body.classList.remove('setup');
      navigate('home');toast('Welcome, '+profile);
    }catch(err){$('problem').textContent=err.message;button.disabled=false}
  };
}
window.addEventListener('storage',e=>{
  if(e.key==='zigs.locked'&&unlockKey){stop();unlockKey=null;location.reload()}
});
function profileDialog(){
  if(unlockKey===true)return show('Guest mode',para('Guest music is saved separately in this browser.')+btn('retry','Return to profile setup','','primary wide'));
  show('Your profile',`<form>${profileFields(avatar)}${submit('Save profile')}</form>${btn('password','Change password','','textbtn wide')}${btn('lock','Lock and forget this device','','secondary wide')}`,'profile');
}
const time=s=>Number.isFinite(s)?`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`:'0:00';
const playable=()=>tracks.filter(t=>t.blob);
function remember(t){
  recent=[t.id,...recent.filter(id=>id!==t.id)].slice(0,50);
  storage.set('zigs.recent',JSON.stringify(recent));
}
function transport(){
  return `<div class="transport">
    ${ib('shuffle','Shuffle','shuffle',shuffle?'enabled':'',19,`aria-pressed="${shuffle}"`)}
    ${ib('prev','Previous track','prev','',21)}
    ${ib('play',audio.paused?'Play':'Pause',audio.paused?'play':'pause','mainPlay',23)}
    ${ib('next','Next track','next','',21)}
    ${ib('repeat','Repeat track','repeat',repeat?'enabled':'',19,`aria-pressed="${repeat}"`)}
    </div>`;
}
function timeline(){
  return `<div class="timeline"><span class="elapsed">${time(audio.currentTime)}</span><input type="range" class="seek" min="0" max="1000" value="0" aria-label="Seek" ${current?'':'disabled'}><span class="duration">${time(audio.duration)}</span></div>`;
}
function renderPlayer(){
  if(inApp)return refreshDock();
  const t=get(current);
  $('player').innerHTML=`<div class="now"><button class="openTrack" data-act="${t?'expand':'library'}" aria-label="${t?'Now playing':'Choose from library'}">
    ${t?trackCover(t):`<span class="blankArt">${icon('wave',26)}</span>`}
    <span class="title"><strong>${html(t?.name||'Nothing playing')}</strong><small>${html(t?.source|| (t?'Local file':'Choose from library'))}</small></span></button>
    ${t?ib('like',t.fav?'Unlike':'Like','heart',t.fav?'liked':'',18,idArg(t)):''}</div>
    <div class="console">${transport()}${timeline()}</div>
    <div class="tools">${ib('queue','Play queue','queue')}${ib('mute',audio.muted?'Unmute':'Mute',audio.muted?'muted':'speaker')}
    <input type="range" aria-label="Volume" id="volume" max="100" value="${audio.muted?0:audio.volume*100}">
    ${ib('expand','Now playing','expand','',19)}</div>`;
  updateProgress();
  if(modal.open&&formAction==='expand'&&t)expand();
  if(modal.open&&formAction==='lyrics'&&t&&lyricState?.id!==current){if(t.lyrics)showLines(t);else expand()}
}
function updateProgress(){
  followLines();
  const ratio=audio.duration?audio.currentTime/audio.duration:0;
  document.querySelectorAll('.seek').forEach(el=>{el.value=ratio*1000;el.style.setProperty('--pos',ratio*100+'%')});
  document.querySelectorAll('.elapsed').forEach(el=>el.textContent=time(audio.currentTime));
  document.querySelectorAll('.duration').forEach(el=>el.textContent=time(audio.duration));
  if($('volume'))$('volume').style.setProperty('--pos',$('volume').value+'%');
}
function expand(){
  const t=get(current);
  if(!t)return tracks.length?queueDialog():importDialog('audioImport');
  show('Now playing',`<div class="full">${trackCover(t)}<h2>${html(t.name)}</h2>${timeline()}${transport()}${btn('lyrics','Lyrics','note','secondary wide',idArg(t))}</div>`,'expand');
  updateProgress();
}
function queueDialog(){
  const items=queue();
  show('Play queue',items.length?rows(items):`${para('Add audio files to start your queue.')}${btn('audioImport','Choose audio','file','primary wide')}`,'queue');
}
function mediaInfo(t){
  try{
    if('mediaSession' in navigator)navigator.mediaSession.metadata=new MediaMetadata({title:t.name,artist:t.creator||'Zigs Music',artwork:[{src:new URL(artwork(art(t)),document.baseURI).href,type:'image/webp'}]});
  }catch{}
}
function queue(){
  const q=playingList.map(get).filter(t=>t?.blob);
  return q.length?q:playable();
}
function stop(){
  localMeter=null;
  audio.pause();audio.removeAttribute('src');audio.load();
  if(objectUrl)URL.revokeObjectURL(objectUrl);objectUrl='';current=null;
  try{navigator.mediaSession.metadata=null}catch{}
}
async function start(t,sequence){
  if(!t)return importDialog('audioImport');
  if(!t.blob)return openSource(t);
  closeMusic();
  if(sequence)playingList=sequence.filter(t=>t.blob).map(t=>t.id);
  if(current!==t.id){
    stop();current=t.id;if(t.source==='TikTok')localMeter=listenMeter(()=>recordListen(t));objectUrl=URL.createObjectURL(t.blob);audio.src=objectUrl;mediaInfo(t);
  }
  try{
    await audio.play();remember(t);
    if(currentView==='home')homePage();
  }catch(e){if(e.name!=='AbortError')error('This file couldn’t play. Try an MP3 or M4A supported by your browser.')}
  renderPlayer();
  document.querySelectorAll('[data-track]').forEach(row=>row.classList.toggle('current',row.dataset.track===current));
}
function step(n){
  const q=queue();
  if(!q.length)return tracks.length?queueDialog():importDialog('audioImport');
  const i=q.findIndex(t=>t.id===current);
  const delta=shuffle&&q.length>1?1+Math.floor(Math.random()*(q.length-1)):n;
  const j=i<0?(n>0?0:q.length-1):(i+delta+q.length)%q.length;
  if(current)audio.currentTime=0;if(q[j].id===current)stop();return start(q[j]);
}
async function handle(b){
  const {act,id}=b.dataset,t=get(id);
  switch(act){
    case 'retrySearch':directoryError=false;return resultPage();
    case 'dismissMusic':return closeMusic();
    case 'pick':return openSource(t||candidates.get(id));
    case 'saveFromPlayer':await savePicks(id);return openSource(get(id));
    case 'savePick':return savePicks(id);
    case 'savePicks':return savePicks();
    case 'lyrics':return showLines(t);
    case 'editLines':return lyricEditor(t);
    case 'startLines':await start(t);return showLines(t);
    case 'jumpLine':if(Number.isFinite(audio.duration))audio.currentTime=Math.min(audio.duration,Number(b.dataset.time));return;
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
    case 'close':return modal.close();
    case 'appearance':return appearance();
    case 'profile':return profileDialog();
    case 'retry':return location.reload();
    case 'guest':return guest();
    case 'lock':
      try{await Vault.forget()}catch{return error('Couldn’t remove the saved key. Clear site data before sharing this device.')}
      stop();unlockKey=null;
      try{localStorage.setItem('zigs.locked',newId())}catch{}

      return location.reload();
    case 'password':return show('Change password',`<form><div hidden>${profileFields(avatar)}</div>${secretFields()}${submit('Update password')}</form>`,'profile');
    case 'settings':return show('Settings',choice('profile','user','Profile',profile||'Local profile')+choice('appearance','stars','Appearance','Background and motion')+choice('support','support','Supporter Hub','Feedback and support')+choice('info','chart','Personal TikTok Top 10','How the chart works'));
    case 'bg':bg=id;storage.set('background',id);background();modal.close();return;
    case 'info':return show('Personal TikTok Top 10',para('Home ranks TikTok links by total plays in this browser. A tie goes to the most recently played link.')+para('Listen for five seconds in Zigs, or finish a shorter clip. The TikTok player and attached audio both count. Imports, pauses and visits to the TikTok app don’t add plays.')+para('Play counts stay in this browser. Short links can rank separately.')+btn('library','Open library','library','primary wide'));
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
      await change([sample]);libraryAfterImport([sample],'files','Test tone ready. Tap Play.');
      return;
    }
    case 'tikImport':case 'audioImport':case 'musicImport':return importDialog(act);
    case 'more':return details(t);
    case 'source':return openSource(t);
    case 'copy':
      try{await navigator.clipboard.writeText(t.url);b.textContent='Copied'}
      catch{b.outerHTML=field('Copy this link','copyText',t.url,'','readonly');$('copyText').select()}return;
    case 'like':
      await change([{...t,fav:!t.fav}]);render();
      if(modal.open&&formAction==='queue')queueDialog();
      return toast(t.fav?'Removed from liked songs':'Added to liked songs');
    case 'saveFile':return download(t.blob,t.name+'.'+t.ext);
    case 'delete':return show('Delete from library?',para('Remove “'+t.name+'” from this device and all your playlists?')+btn('confirmDelete','Delete','','danger wide',idArg(t))+btn('close','Cancel','','textbtn wide'));
    case 'confirmDelete':
      await change([],id);loadChart();if(id===current)stop();if(id===inApp?.id)closeMusic();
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
    case 'open':{
      const q=modal.open&&formAction==='queue'?queue():currentView==='search'?findResults():members(group);
      if(modal.open)modal.close();if(t.id===current&&!audio.paused)return audio.pause();
      return start(t,q);
    }
    case 'playAll':{const q=members(group).filter(t=>t.blob);return start(q[0],q)}
    case 'play':if(!audio.paused)return audio.pause();if(current)return start(get(current));
      if(!tracks.length)return importDialog('audioImport');
      return start(playable()[0]||tracks[0]);
    case 'next':case 'prev':return step(act==='next'?1:-1);
    case 'shuffle':shuffle=!shuffle;storage.set('zigs.shuffle',shuffle?'on':'off');renderPlayer();return toast(shuffle?'Shuffle on':'Shuffle off');
    case 'repeat':repeat=!repeat;audio.loop=repeat;storage.set('zigs.repeat',repeat?'on':'off');renderPlayer();return toast(repeat?'Repeat on':'Repeat off');
    case 'mute':audio.muted=!audio.muted;if(!audio.muted&&!audio.volume)audio.volume=.7;renderPlayer();return;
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
modal.addEventListener('close',()=>{if(!modal.open){modal.replaceChildren();formAction=''}});
modal.onsubmit=async e=>{
  e.preventDefault();const button=e.target.querySelector('button[type=submit]');
  if(button.disabled)return;button.disabled=true;
  try{await handleSubmit(e.target)}catch(err){failed(err)}finally{button.disabled=false}
};
document.addEventListener('input',e=>{
  if(e.target.classList.contains('seek')&&Number.isFinite(audio.duration))audio.currentTime=audio.duration*e.target.value/1000;
  if(e.target.id==='volume'){audio.muted=false;audio.volume=e.target.value/100;updateProgress();const mute=document.querySelector('[data-act=mute]');mute.innerHTML=icon(audio.volume?'speaker':'muted')}
});
document.addEventListener('keydown',e=>{
  if(!unlockKey||modal.open||e.altKey||e.ctrlKey||e.metaKey||e.target.matches('input,textarea,button:focus-visible'))return;
  if(e.key==='/'){e.preventDefault();navigate('search')}
  if(e.key===' '&&!inApp){e.preventDefault();document.querySelector('[data-act=play]').click()}
});
audio.loop=repeat;
audio.ontimeupdate=audio.ondurationchange=updateProgress;
audio.onplay=audio.onpause=()=>{
  document.querySelectorAll('[data-act="play"]').forEach(el=>{
    el.title=audio.paused?'Play':'Pause';el.setAttribute('aria-label',el.title);
    el.innerHTML=icon(audio.paused?'play':'pause',23);
  });
};
audio.onended=()=>{if(queue().length>1)step(1)};
if('mediaSession' in navigator){
  for(const [key,fn] of Object.entries({play:()=>current&&start(get(current)),pause:()=>audio.pause(),previoustrack:()=>step(-1),nexttrack:()=>step(1),seekto:e=>{audio.currentTime=e.seekTime}})){
    try{navigator.mediaSession.setActionHandler(key,e=>unlockKey&&fn(e))}catch{}
  }
}
addEventListener('resize',background);
document.addEventListener('visibilitychange',background);
reduce.addEventListener?.('change',background);
background();firstRun();
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('./sw.js').catch(()=>{});


