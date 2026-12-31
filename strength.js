'use strict';
// This local estimate is advisory. Only the length rule gates new passwords.
const Strength=(()=>{
  const min=8;
  function assess(value){
    const text=value.trim(), chars=Array.from(text), n=chars.length;
    const valid=n>=min;
    if(!n)return {valid,level:0,label:'At least 8 characters'};
    if(!valid)return {valid,level:1,label:'Too short · '+n+'/8'};
    const lower=text.toLowerCase();
    const common=/(password|passw[o0]rd|qwerty|letmein|123456|iloveyou|welcome|admin|zigsmusic|abcdefgh)/i.test(text);
    const repeated=/^(.+)\1+$/u.test(lower)||/(.)\1{3}/u.test(lower);
    const simple=new Set(lower).size<5||/^[0-9]+$/.test(text);
    const groups=[/\p{Ll}/u,/\p{Lu}/u,/\p{N}/u,/[^\p{L}\p{N}\s]/u].filter(re=>re.test(text)).length;
    let level=n>=20||n>=16&&groups>=3?4:n>=15||n>=12&&groups>=3?3:n>=10||groups>=3?2:1;
    if(common||repeated||simple)level=1;
    return {valid,level,label:['','Weak','Fair','Good','Strong'][level]};
  }
  return {min,assess};
})();
if(typeof module!=='undefined')module.exports=Strength;
