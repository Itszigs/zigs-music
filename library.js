'use strict';
// Keep only canonical public URLs. A share link is a bookmark, never an audio download.
const Library = (() => {
  function parseLink(input) {
    const raw = String(input).trim();
    if (!raw || raw.length > 2400 || /[\s\\]/.test(raw)) return null;
    let u;
    try { u = new URL(/^https?:\/\//i.test(raw) ? raw : 'https://' + raw) }
    catch {return null}
    if (!['http:','https:'].includes(u.protocol) || u.username || u.password || u.port) return null;
    const host = u.hostname, p = u.pathname.replace(/\/+$/,'');
    if (['www.tiktok.com','m.tiktok.com','tiktok.com','vm.tiktok.com','vt.tiktok.com'].includes(host)) {
      const shortHost = host === 'vm.tiktok.com' || host === 'vt.tiktok.com';
      const share = p.match(shortHost ? /^\/([a-zA-Z0-9_-]{3,80})$/ : /^\/t\/([a-zA-Z0-9_-]{3,80})$/);
      if (share) return {source:'TikTok',id:'tt:s:' + share[1],url:'https://' + (shortHost ? host : 'www.tiktok.com') + p + '/',title:'TikTok ' + share[1]};
      if (shortHost) return null;
      const post = p.match(/^\/(?:@([a-z0-9._]{1,48})\/)?(video|photo|v|share\/video|player\/v1)\/(\d{1,24})(?:\.html)?$/i);
      if (post) {
        const creator = post[1] ? '@' + post[1] : '';
        const url = 'https://www.tiktok.com' + p;
        return {source:'TikTok',id:'tt:p:' + post[3],url,creator,title:(creator||'TikTok') + ' · ' + post[3].slice(-6),embed:'https://www.tiktok.com/player/v1/' + post[3] + '?music_info=1&controls=1&autoplay=0'};
      }
      const sound = p.match(/^\/music\/([^/]+-)?(\d{1,24})$/);
      if (sound) return {source:'TikTok',id:'tt:m:' + sound[2],url:'https://www.tiktok.com' + p,title:cleanSlug(sound[1]) || 'TikTok sound ' + sound[2].slice(-6)};
    }
    if (host === 'open.spotify.com') {
      const item = p.match(/^\/(?:intl-[a-zA-Z-]+\/)?(track|album|playlist|show|episode|artist)\/([a-zA-Z0-9]{10,40})$/);
      if (item) {
        const key=item[1] + '/' + item[2];
        return {source:'Spotify',id:'sp:' + key,url:'https://open.spotify.com/' + key,title:'Spotify ' + item[1] + ' · ' + item[2].slice(-5),embed:'https://open.spotify.com/embed/' + key};
      }
    }
    if (host === 'music.apple.com') {
      const a = p.match(/^\/[a-z]{2}\/(album|song|playlist|music-video)\/(?:([^/]+)\/)?([a-zA-Z0-9.-]+)$/i);
      if(a) {
        const song = u.searchParams.get('i');
        const q = song && /^\d+$/.test(song) ? '?i='+song : '';
        return {source:'Apple Music',id:'am:'+a[3]+q,url:'https://music.apple.com'+p+q,title: cleanSlug(a[2]) || 'Apple Music ' + a[1],embed:'https://embed.music.apple.com'+p+q};
      }
    }
    return null;
  }
  function cleanSlug(s=''){
    try {return decodeURIComponent(s).replace(/-/g,' ').trim().slice(0,100)}catch{return ''}
  }
  function newLink(parsed, old, name, when, file) {
    return {...old,id:parsed.id,source:parsed.source,creator:parsed.creator||old?.creator||'',url:parsed.url,
      name:name.trim().slice(0,100)||old?.name||parsed.title, imported:when, imports:(old?.imports||0)+1,
      fav:old?.fav||false,...(file? {blob:file,ext:file.name.split('.').pop()} : {})};
  }
  const byRecent = (a,b) => (b.imported||0)-(a.imported||0) || a.id.localeCompare(b.id);
  return {parseLink,newLink,byRecent};
})();
if(typeof module!=='undefined') module.exports=Library;
